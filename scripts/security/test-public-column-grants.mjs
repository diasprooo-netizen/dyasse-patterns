// Local synthetic PostgreSQL fixture only. Install PGlite in a disposable dir,
// and pass the absolute entry point in PGLITE_MODULE. No Supabase connection.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const modulePath = process.env.PGLITE_MODULE;
if (!modulePath) throw new Error('Set PGLITE_MODULE to local @electric-sql/pglite dist/index.js');
const { PGlite } = await import(pathToFileURL(modulePath).href);
const read = (path) => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const source = read('lib/products.ts');
const projection = source.match(/publicProductSelect = '([^']+)'/)[1];
const card = source.match(/productCardSelect = '([^']+)'/)[1];
const sql = read('scripts/security/public-column-grants.sql');
const grant = sql.match(/GRANT SELECT \(([\s\S]+?)\) ON public\.products TO anon, authenticated;/)[1].replace(/\s/g,'');
assert.deepEqual(grant.split(','), projection.split(','));
assert.ok(card.split(',').every(col => projection.split(',').includes(col)));
assert.ok(!read('components/product-funnel.tsx').includes('digitalFilePath='));
assert.ok(!read('components/buy-buttons.tsx').includes('digitalFilePath'));
assert.ok(!read('app/product/[slug]/page.tsx').includes('digital_file_path'));
assert.match(source, /digital_file_path: null/);
assert.match(source, /test_evidence_url: null/);
const admin = read('lib/admin-products.ts');
assert.match(admin, /const state = await requireAdmin\(\)\s+if \(!state.isAdmin\) return \[\][\s\S]*?const supabase = createServiceClient\(\)/);
assert.match(admin, /update\(payload\)\.eq\('id', productId\)\.select\('id'\)/);
const db = new PGlite();
let passed=0;
const success = async (query, count) => {
  const result = await db.query(query);
  if (count!==undefined) assert.equal(result.rows.length,count);
  passed++;
};
const denied = async query => {
  await assert.rejects(()=>db.query(query), /permission denied|violates row-level security/);
  passed++;
};
const cols = projection.split(',').map(name=>{
  const type = ['is_published','qa_verified','paypal_checkout_enabled'].includes(name) ? 'boolean'
    : name==='paypal_price_usd_cents' ? 'integer' : 'text';
  return name+' '+type;
}).join(',');
await db.exec(`
CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
CREATE SCHEMA auth;
CREATE FUNCTION auth.uid() RETURNS text LANGUAGE SQL STABLE AS
  'SELECT current_setting(''app.test_user'', true)';
GRANT USAGE ON SCHEMA public,auth TO anon,authenticated,service_role;
CREATE TABLE admin_users (user_id text);
INSERT INTO admin_users VALUES ('admin');
GRANT SELECT ON admin_users TO anon,authenticated;
CREATE TABLE products (${cols}, digital_file_path text,test_evidence_url text,
  CONSTRAINT paypal_file_path_safe CHECK (digital_file_path IS NULL OR digital_file_path ~ '^DYS-[0-9]{4}/Pattern[.]pdf$'),
  CONSTRAINT paypal_setup_complete CHECK (NOT paypal_checkout_enabled OR (paypal_price_usd_cents > 0 AND digital_file_path IS NOT NULL)),
  CONSTRAINT paypal_price_positive CHECK (paypal_price_usd_cents > 0),
  CONSTRAINT publish_requires_qa_and_checkout CHECK (NOT is_published OR qa_verified));
CREATE TABLE product_reviews (id text,product_id text,user_id text,order_id text,cart_order_id text,rating int,title text,body text,status text,created_at text,updated_at text);
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public view verified products" ON products FOR SELECT TO anon,authenticated
  USING ((is_published AND qa_verified) OR EXISTS (SELECT 1 FROM admin_users WHERE user_id=auth.uid()));
CREATE POLICY "admins create products" ON products FOR INSERT TO authenticated
  WITH CHECK (EXISTS(SELECT 1 FROM admin_users WHERE user_id=auth.uid()));
CREATE POLICY "admins update products" ON products FOR UPDATE TO authenticated
  USING (EXISTS(SELECT 1 FROM admin_users WHERE user_id=auth.uid()))
  WITH CHECK (EXISTS(SELECT 1 FROM admin_users WHERE user_id=auth.uid()));
CREATE POLICY "admins delete products" ON products FOR DELETE TO authenticated
  USING (EXISTS(SELECT 1 FROM admin_users WHERE user_id=auth.uid()));
CREATE POLICY "public approved reviews" ON product_reviews FOR SELECT TO anon,authenticated USING (status='approved');
GRANT ALL ON products,product_reviews TO anon,authenticated,service_role;
INSERT INTO products(id,slug,is_published,qa_verified,paypal_checkout_enabled,paypal_price_usd_cents,digital_file_path,test_evidence_url)
 VALUES ('public','sample',true,true,true,489,'DYS-0001/Pattern.pdf','fixture-private-evidence'),
 ('draft','draft',false,false,false,null,null,'fixture-draft-evidence');
INSERT INTO product_reviews(id,product_id,user_id,order_id,cart_order_id,rating,status)
 VALUES ('approved','public','private-user','private-order','private-cart',5,'approved'),
 ('pending','public','private-user2','private-order2','private-cart2',4,'pending');
`);
// Compatibility code works on old privileges before migration.
for(const role of ['anon','authenticated']) {
  await db.exec(`SET ROLE ${role}; SET app.test_user = 'customer';`);
  await success('SELECT '+projection+' FROM products WHERE is_published AND qa_verified',1);
  await success('SELECT '+card+' FROM products WHERE is_published AND qa_verified',1);
  await db.exec('RESET ROLE');
}
await db.exec(sql);
for(const role of ['anon','authenticated']) {
  await db.exec(`SET ROLE ${role}; SET app.test_user = 'customer';`);
  await success('SELECT '+projection+' FROM products',1);
  await success('SELECT '+card+' FROM products',1);
  await success("SELECT id,gumroad_link,gumroad_checkout_verified,gumroad_is_published FROM products WHERE slug='sample' AND is_published AND qa_verified",1);
  await success("SELECT id FROM products WHERE id='public' AND is_published AND qa_verified",1);
  await success("SELECT id,rating,title,body,created_at FROM product_reviews WHERE product_id='public' AND status='approved' ORDER BY created_at",1);
  for (const c of ['digital_file_path','test_evidence_url']) {
    await denied('SELECT '+c+' FROM products');
    await denied('SELECT id FROM products WHERE '+c+' IS NOT NULL');
  }
  for (const c of ['user_id','order_id','cart_order_id']) {
    await denied('SELECT '+c+' FROM product_reviews');
    await denied('SELECT id FROM product_reviews WHERE '+c+' IS NOT NULL');
  }
  await denied('SELECT * FROM products'); await denied('SELECT * FROM product_reviews');
  await denied("INSERT INTO product_reviews(id,status) VALUES ('forbidden','approved')");
  await denied("INSERT INTO products(id,is_published,qa_verified) VALUES ('forbidden',true,true)");
  await db.exec('RESET ROLE');
}
await db.exec("SET ROLE authenticated; SET app.test_user='admin';");
await success('SELECT '+projection+' FROM products',2);
await success("UPDATE products SET test_evidence_url='new-fixture' WHERE id='draft' RETURNING id",1);
await success("INSERT INTO products(id,is_published,qa_verified) VALUES ('admin-draft',false,false) RETURNING id",1);
await success("DELETE FROM products WHERE id='admin-draft' RETURNING id",1);
await denied('SELECT digital_file_path FROM products');
await db.exec("RESET ROLE; SET ROLE service_role;");
await success("SELECT id,digital_file_path,test_evidence_url FROM products WHERE id='public'",1);
await success('SELECT user_id,order_id,cart_order_id FROM product_reviews',2);
await success("UPDATE product_reviews SET status='approved' WHERE id='pending' RETURNING id",1);
await db.exec('RESET ROLE');
await db.exec(sql); // assertion of safe re-run on same synthetic DB.
await db.close();
console.log('PASS: static projection checks + '+passed+' synthetic PostgreSQL role/operation checks, re-run successful.');
