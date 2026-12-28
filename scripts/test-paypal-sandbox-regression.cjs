const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto'), ts=require('typescript'), Module=require('node:module');
const {NextRequest,NextResponse}=require('next/server');
const root=process.cwd(), base='http://localhost:3000', ids=['e42f00a6-12fe-4e3c-83c0-9dfdfc36cd3d','6f4e60e6-9fb7-4e5e-87c4-d8f858302eed','f46d9f4d-1b7c-4e72-9d4d-e6cfea991bc2'];
const slugs=['baby-mary-jane-espadrille-booties-crochet-pattern-pdf-summer-baby-shoes-heart-charm-0-6m','crochet-baby-mary-jane-shoes-pattern-pdf-flower-baby-booties-tutorial','watermelon-baby-mary-jane-crochet-pattern-03-month-prewalker-shoes-pdf'];
const paths=['DYS-0177/Pattern.pdf','DYS-0072/Pattern.pdf','DYS-0115/Pattern.pdf'];
const buyer={id:'buyer-1',email:'buyer@example.invalid',name:'Test Buyer'}, stranger={id:'buyer-2',email:'stranger@example.invalid',name:'Other'};
const heldIds=['471b42c2-df2b-4a5e-8b73-8b27f4613191','39542692-9631-478b-9129-d5aceb975ee4', 'c6686789-8d07-4da1-b820-26e1cf670fe4', '2b8e8884-3383-484f-81c2-93c8fc59b97b'];
const heldSlugs=['crochet-baby-beanie-pattern-pdf-pink-ribbed-pom-baby-hat-newborn-winter-cap-tutorial','pearl-beaded-clutch-pattern-pdf-bridal-wedding-purse-kiss-lock-evening-bag-tutorial', 'crochet-baby-sandals-pattern-pdf-criss-cross-double-sole-tutorial', 'pearl-beaded-clutch-pattern-pdf-bridal-wedding-purse-right-angle-weave-evening-bag-tutorial'];
const heldPaths=['DYS-0050/Pattern.pdf','DYS-0076/Pattern.pdf', 'DYS-0004/Pattern.pdf', 'DYS-0142/Pattern.pdf'];
let me=buyer, mode='success', unavailable=false, remote=new Map(), remoteCalls=[], signed=[], seq=0;
let data={products:ids.map((id,i)=>({id,slug:slugs[i],title:'Test product '+i,paypal_price_usd_cents:489,digital_file_path:paths[i],is_published:true,qa_verified:true,paypal_checkout_enabled:true})),paypal_orders:[],paypal_cart_orders:[],paypal_cart_order_items:[],checkout_clicks:[]};
data.products.push(...heldIds.map((id,i)=>({id,slug:heldSlugs[i],title:'Held pattern '+i,paypal_price_usd_cents:489,digital_file_path:heldPaths[i],is_published:true,qa_verified:true,paypal_checkout_enabled:true,gumroad_link:'https://dyasseshop.gumroad.com/l/mock-'+i,gumroad_is_published:true,gumroad_checkout_verified:true})));
data.products[0].gumroad_link='https://dyasseshop.gumroad.com/l/test';data.products[0].gumroad_is_published=true;data.products[0].gumroad_checkout_verified=true;
class Query {
 constructor(table){this.table=table;this.pred=[];this.action='select';}
 select(){return this} eq(k,v){this.pred.push(r=>r[k]===v);return this} in(k,vs){this.pred.push(r=>vs.includes(r[k]));return this}
 insert(rows){this.action='insert';this.rows=Array.isArray(rows)?rows:[rows];return this} update(row){this.action='update';this.rows=row;return this}
 result(single=false){const t=data[this.table];if(this.action==='insert'){for(const r of this.rows)t.push({id:crypto.randomUUID(),...r});return {data:null,error:null}}let matches=t.filter(r=>this.pred.every(p=>p(r)));if(this.action==='update')matches.forEach(r=>Object.assign(r,this.rows));return {data:single?(matches[0]||null):matches,error:null}}
 maybeSingle(){return Promise.resolve(this.result(true))} then(resolve,reject){return Promise.resolve(this.result()).then(resolve,reject)}
}
const db={from:n=>new Query(n),storage:{from:b=>({list:async(folder)=>({data:unavailable?[]:[...paths,...heldPaths].some(p=>p.startsWith(folder+'/'))?[{name:'Pattern.pdf'}]:[],error:null}),createSignedUrl:async(p,t,o)=>{assert.equal(b,'dyasse-paid-patterns');signed.push({p,t,o});return {data:{signedUrl:'https://storage.example.invalid/'+p},error:null}}})}};
const oldLoad=Module._load;
Module._extensions['.ts']=(m,filename)=>m._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
Module._load=function(request,parent,isMain){if(request==='server-only')return {};if(request==='@/lib/supabase/server')return {hasSupabaseConfig:()=>true,createClient:async()=>db};if(request==='@/lib/supabase/service')return {createServiceClient:()=>db};if(request==='@/lib/customer')return {customerIdentity:async()=>me,originMatches:r=>{try{return new URL(r.headers.get('origin')).origin===new URL(r.url).origin}catch{return false}}};if(request.startsWith('@/'))return oldLoad.call(this,path.join(root,request.slice(2)+'.ts'),parent,isMain);return oldLoad.call(this,request,parent,isMain)};
process.env.PAYPAL_ENVIRONMENT='sandbox';process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID='fake-sandbox-id';process.env.PAYPAL_CLIENT_SECRET='fake-sandbox-secret';delete process.env.RESEND_API_KEY;delete process.env.DYASSE_RECEIPT_FROM_EMAIL;
const completed=(r,id)=>({id,status:mode==='pending'?'APPROVED':'COMPLETED',payer:{email_address:'sandbox@example.invalid'},purchase_units:[{reference_id:r.purchase_units[0].reference_id,payments:{captures:[{custom_id:mode==='wrong-product'?'wrong':r.purchase_units[0].custom_id,id:'CAPTURE-'+id,status:mode==='declined'?'DECLINED':'COMPLETED',amount:{currency_code:mode==='wrong-currency'?'EUR':'USD',value:mode==='wrong-price'?'0.01':r.purchase_units[0].amount.value}}]}}]});
global.fetch=async(u,opt={})=>{const url=new URL(u);assert.equal(url.hostname,'api-m.sandbox.paypal.com');remoteCalls.push({path:url.pathname,method:opt.method});if(url.pathname==='/v1/oauth2/token')return Response.json({access_token:'fake-token'});if(url.pathname==='/v2/checkout/orders'&&opt.method==='POST'){const r=JSON.parse(opt.body);assert.equal(r.intent,'CAPTURE');assert.equal(r.application_context.shipping_preference,'NO_SHIPPING');assert.equal(r.purchase_units[0].amount.currency_code,'USD');const id='SANDBOXORDER'+String(++seq).padStart(4,'0');remote.set(id,r);return Response.json({id,status:'CREATED'})}const id=url.pathname.split('/')[4], order=remote.get(id);assert.ok(order,'order must exist inside mock');if(mode==='network-recovery'&&opt.method==='POST')return Response.json({error:'lost response'},{status:500});return Response.json(completed(order,id))};
const load=p=>require(path.join(root,p));
const singleOrder=load('app/api/paypal/order/route.ts').POST,singleCapture=load('app/api/paypal/capture/route.ts').POST,singleDownload=load('app/api/download/[token]/route.ts').GET,cartOrder=load('app/api/cart/order/route.ts').POST,cartCapture=load('app/api/cart/capture/route.ts').POST,cartDownload=load('app/api/cart/download/[orderId]/[productId]/route.ts').GET,accountDownload=load('app/api/account/orders/[id]/download/route.ts').GET;
const go=load('app/go/[slug]/route.ts').GET;const {purchasePause}=load('lib/purchase-pause.ts');
const req=(route,body,cookie,origin=base)=>new NextRequest(base+route,{method:body===undefined?'GET':'POST',headers:{origin,'content-type':'application/json',...(cookie?{cookie}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
const call=(f,r,b,c,o)=>f(req(r,b,c,o));let n=0;function check(label,actual,expected){assert.deepEqual(actual,expected,label);console.log('PASS',++n,label)}
async function start(i=0){let resp=await call(singleOrder,'/api/paypal/order',{slug:slugs[i]});check('single create status '+i,resp.status,200);let j=await resp.json(),cookie=resp.cookies.get('dyasse_paypal_claim');assert.ok(cookie);check('server price '+i,remote.get(j.id).purchase_units[0].amount.value,'4.89');return {id:j.id,cookie:cookie.name+'='+cookie.value}}
async function cap(s){return call(singleCapture,'/api/paypal/capture',{orderId:s.id},s.cookie)}
(async()=>{
 me=null;let x=await call(singleOrder,'/api/paypal/order',{slug:slugs[0]});check('guest cannot create order',x.status,401);
 me=buyer;check('cross-origin rejected',(await call(singleOrder,'/api/paypal/order',{slug:slugs[0]},null,'https://evil.example')).status,403);
 unavailable=true;check('missing PDF blocks payment before order',(await call(singleOrder,'/api/paypal/order',{slug:slugs[0]})).status,503);unavailable=false;
 check('unknown slug rejected',(await call(singleOrder,'/api/paypal/order',{slug:'not-a-product'})).status,404);
 let s=await start(0);check('capture without claim rejected',(await call(singleCapture,'/api/paypal/capture',{orderId:s.id})).status,403);me=stranger;check('other account cannot capture',(await cap(s)).status,403);me=buyer;
 for(const m of ['declined','pending','wrong-price','wrong-currency','wrong-product']){mode=m;let r=await cap(s);check('reject '+m,r.status,409);check('order remains unfulfilled '+m,data.paypal_orders.at(-1).status,'created')}
 mode='success';x=await cap(s);check('capture completed',x.status,200);let body=await x.json();check('single stored completed',data.paypal_orders.at(-1).status,'completed');let token=body.downloadUrl.split('/').at(-1);check('download token hash',data.paypal_orders.at(-1).download_token_hash,crypto.createHash('sha256').update(token).digest('hex'));x=await singleDownload(req('/api/download/'+token),{params:Promise.resolve({token})});check('paid PDF redirect',x.status,302);check('correct single PDF path',signed.at(-1).p,paths[0]);check('signed URL lifetime',signed.at(-1).t,60);check('replay capture rejected',(await cap(s)).status,409);
 check('invalid token rejected',(await singleDownload(req('/api/download/invalid'),{params:Promise.resolve({token:'invalid'})})).status,404);check('unknown token rejected',(await singleDownload(req('/api/download/'+'a'.repeat(64)),{params:Promise.resolve({token:'a'.repeat(64)})})).status,410);
 let row=data.paypal_orders.at(-1);me=stranger;check('other account cannot download',(await accountDownload(req('/account/orders'),{params:Promise.resolve({id:row.id})})).status,404);me=buyer;check('owner account PDF available',(await accountDownload(req('/account/orders'),{params:Promise.resolve({id:row.id})})).status,302);
 data.paypal_orders.at(-1).download_token_expires_at=new Date(0).toISOString();check('expired bearer token rejected',(await singleDownload(req('/api/download/'+token),{params:Promise.resolve({token})})).status,410);
 s=await start(1);mode='network-recovery';check('recover capture after lost response',(await cap(s)).status,200);check('recovery queried PayPal order',remoteCalls.at(-1).method,'GET');
 mode='success';check('duplicate cart entries rejected',(await call(cartOrder,'/api/cart/order',{productIds:[ids[0],ids[0]]})).status,400);
 x=await call(cartOrder,'/api/cart/order',{productIds:ids.slice(1)});check('two-PDF cart created',x.status,200);body=await x.json();check('cart total server computed',body.amountCents,978);check('PayPal cart amount',remote.get(body.id).purchase_units[0].amount.value,'9.78');let cartCookie=x.cookies.get('dyasse_cart_claim');let cart={id:body.id,cookie:cartCookie.name+'='+cartCookie.value,row:data.paypal_cart_orders.at(-1)};
 check('unpaid cart PDF refused',(await cartDownload(req('/api/cart/download'),{params:Promise.resolve({orderId:cart.row.id,productId:ids[1]})})).status,404);
 mode='wrong-price';check('wrong cart amount refused',(await call(cartCapture,'/api/cart/capture', {orderId:cart.id},cart.cookie)).status,409);mode='success';
 x=await call(cartCapture,'/api/cart/capture',{orderId:cart.id},cart.cookie);check('cart capture completed',x.status,200);body=await x.json();check('cart returns two PDFs',body.itemCount,2);check('cart account route',body.accountUrl,'/account/orders');
 for(let i=1;i<3;i++){x=await cartDownload(req('/api/cart/download'),{params:Promise.resolve({orderId:cart.row.id,productId:ids[i]})});check('cart purchased PDF '+i,x.status,302);check('cart path '+i,signed.at(-1).p,paths[i])}
 me=stranger;check('cart other buyer forbidden',(await cartDownload(req('/api/cart/download'),{params:Promise.resolve({orderId:cart.row.id,productId:ids[1]})})).status,404);me=buyer;
 check('cart repeat capture idempotent',(await call(cartCapture,'/api/cart/capture',{orderId:cart.id},cart.cookie)).status,200);check('no real network requests',remoteCalls.every(r=>r.path.startsWith('/v1/oauth2/')||r.path.startsWith('/v2/checkout/')),true);
 // Four exact purchase holds; fixture has no payment network.
 for(let i=0;i<heldIds.length;i++){
   check('hold by canonical slug '+i,!!purchasePause({slug:heldSlugs[i]}),true);
   check('hold by row ID '+i,!!purchasePause({id:heldIds[i]}),true);
   check('hold by file path '+i,!!purchasePause({digital_file_path:heldPaths[i]}),true);
   const calls=remoteCalls.length, directRows=data.paypal_orders.length, cartRows=data.paypal_cart_orders.length, clickRows=data.checkout_clicks.length;
   check('direct held order rejected '+i,(await call(singleOrder,'/api/paypal/order',{slug:heldSlugs[i]})).status,409);
   check('held standalone cart rejected '+i,(await call(cartOrder,'/api/cart/order',{productIds:[heldIds[i]]})).status,409);
   check('held mixed cart rejected '+i,(await call(cartOrder,'/api/cart/order',{productIds:[ids[0],heldIds[i]]})).status,409);
   const guest=await go(req('/go/'+heldSlugs[i]+'?utm_source=pinterest'),{params:Promise.resolve({slug:heldSlugs[i]})});
   check('held guest handoff rejected '+i,guest.status,409);check('no guest redirect '+i,guest.headers.get('location'),null);
   check('no attribution write '+i,data.checkout_clicks.length,clickRows);
   check('no provider calls for held create/handoff '+i,remoteCalls.length,calls);
   check('no direct order writes '+i,data.paypal_orders.length,directRows);
   check('no cart order writes '+i,data.paypal_cart_orders.length,cartRows);
 }
 check('normal product handoff still redirects',(await go(req('/go/'+slugs[0]),{params:Promise.resolve({slug:slugs[0]})})).status,302);
 for (let i=0;i<171;i++) check('unrelated synthetic SKU not held '+i,!!purchasePause({id:'unrelated-'+i,slug:'unrelated-pattern-'+i,digital_file_path:'DYS-'+String(i+300).padStart(4,'0')+'/Pattern.pdf'}),false);
 // A changed slug/path cannot bypass the held immutable ID, and an
 // unexpected row using a held PDF or slug is blocked before provider calls.
 const alias='held-alias-for-test';
 data.products.push({...data.products.find(p=>p.id===heldIds[0]),id:'aa000000-0000-4000-8000-000000000001',slug:alias});
 let calls=remoteCalls.length;
 check('alias resolves held PDF, rejects direct create',(await call(singleOrder,'/api/paypal/order',{slug:alias})).status,409);
 check('alias cart resolves held PDF, rejects whole order',(await call(cartOrder,'/api/cart/order',{productIds:[ids[0],'aa000000-0000-4000-8000-000000000001']})).status,409);
 check('alias guest resolves hold, no redirect',(await go(req('/go/'+alias),{params:Promise.resolve({slug:alias})})).status,409);
 check('alias no payment calls',remoteCalls.length,calls);
 // Seed an order recorded before the pause, without calling create.
 const oldClaim='a'.repeat(64),oldHash=crypto.createHash('sha256').update(oldClaim).digest('hex');
 for(let i=0;i<heldIds.length;i++){
   const id='OLDHELDORDER'+i+'0000', row={id:crypto.randomUUID(),product_id:heldIds[i],customer_user_id:buyer.id,checkout_claim_hash:oldHash,paypal_order_id:id,amount_cents:489,status:'created'};
   data.paypal_orders.push(row);
   remote.set(id,{purchase_units:[{reference_id:heldIds[i],custom_id:heldIds[i],amount:{currency_code:'USD',value:'4.89'}}]});
   const session={id,cookie:'dyasse_paypal_claim='+oldClaim};
   mode='pending';calls=remoteCalls.length;check('held pre-existing unpaid single refused '+i,(await cap(session)).status,409);
   check('held unpaid single remains unfulfilled '+i,row.status,'created');
   check('held single no capture POST '+i,remoteCalls.slice(calls).filter(r=>/\/capture$/.test(r.path)).length,0);
   me=stranger;calls=remoteCalls.length;check('held other buyer refused '+i,(await cap(session)).status,403);check('held other buyer no remote calls '+i,remoteCalls.length,calls);me=buyer;
   mode='wrong-price';calls=remoteCalls.length;check('held pre-existing wrong amount refused '+i,(await cap(session)).status,409);check('held wrong amount no capture POST '+i,remoteCalls.slice(calls).filter(r=>/\/capture$/.test(r.path)).length,0);
   mode='success';calls=remoteCalls.length;const recovered=await cap(session);check('held already completed single recovered '+i,recovered.status,200);check('held recovery persists '+i,row.status,'completed');check('held single recovery GET only '+i,remoteCalls.slice(calls).filter(r=>r.path.startsWith('/v2/checkout/orders')).map(r=>r.method),['GET']);
   const dl=(await recovered.json()).downloadUrl.split('/').at(-1);check('held existing download entitlement '+i,(await singleDownload(req('/api/download/'+dl),{params:Promise.resolve({token:dl})})).status,302);check('held correct old PDF '+i,signed.at(-1).p,heldPaths[i]);
   check('held owner account re-download '+i,(await accountDownload(req('/account/orders'),{params:Promise.resolve({id:row.id})})).status,302);
 }
 for(let h=0;h<heldIds.length;h++){
 const oldCartId='OLDHELDCART'+String(h).padStart(4,'0'), oldCart={id:crypto.randomUUID(),customer_user_id:buyer.id,checkout_claim_hash:oldHash,paypal_order_id:oldCartId,amount_cents:978,status:'created'};
 data.paypal_cart_orders.push(oldCart);
 data.paypal_cart_order_items.push({cart_order_id:oldCart.id,product_id:heldIds[h],price_cents:489,digital_file_path:heldPaths[h]},{cart_order_id:oldCart.id,product_id:ids[0],price_cents:489,digital_file_path:paths[0]});
 remote.set(oldCartId,{purchase_units:[{reference_id:oldCart.id,custom_id:oldCart.id,amount:{currency_code:'USD',value:'9.78'}}]});
 const cartCap=()=>call(cartCapture,'/api/cart/capture',{orderId:oldCartId},'dyasse_cart_claim='+oldClaim);
 mode='pending';calls=remoteCalls.length;check('old held mixed cart not captured',(await cartCap()).status,409);check('old mixed cart remains unfulfilled',oldCart.status,'created');check('old mixed cart no capture POST',remoteCalls.slice(calls).filter(r=>/\/capture$/.test(r.path)).length,0);
 mode='success';calls=remoteCalls.length;check('already paid old mixed cart recovered',(await cartCap()).status,200);check('old mixed recovered status',oldCart.status,'completed');check('old mixed recovery GET only',remoteCalls.slice(calls).filter(r=>r.path.startsWith('/v2/checkout/orders')).map(r=>r.method),['GET']);
 calls=remoteCalls.length;check('completed held cart retry idempotent',(await cartCap()).status,200);check('completed held cart retry no remote call',remoteCalls.length,calls);
 for (const [id,path] of [[heldIds[h],heldPaths[h]],[ids[0],paths[0]]]){
  check('old paid mixed cart entitlement '+id,(await cartDownload(req('/api/cart/download'),{params:Promise.resolve({orderId:oldCart.id,productId:id})})).status,302);check('old paid mixed cart PDF path '+id,signed.at(-1).p,path);
 }
 }
 console.log('TOTAL',n,'PASS; all PayPal responses, Supabase rows and signed download links simulated; no real charge or production writes.');
})().catch(e=>{console.error(e);process.exitCode=1});
