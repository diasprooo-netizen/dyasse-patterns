-- APPROVAL REQUIRED: run only after compatible application code is deployed and
-- checked. Do not use this file as an automatic migration or run it on production
-- without separate authorization. PostgreSQL transactional, no row changes.
BEGIN;
SET LOCAL lock_timeout = '5s';

DO $preflight$
BEGIN
  IF (SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'public' AND c.relname IN ('products','product_reviews') AND c.relrowsecurity) <> 2
  THEN RAISE EXCEPTION 'Both tables must have RLS enabled'; END IF;
  IF (SELECT count(*) FROM pg_constraint
      WHERE conrelid = 'public.products'::regclass AND convalidated
        AND conname IN ('paypal_file_path_safe','paypal_setup_complete','paypal_price_positive','publish_requires_qa_and_checkout')) <> 4
  THEN RAISE EXCEPTION 'Expected validated catalog constraints are missing'; END IF;
  IF EXISTS (SELECT 1 FROM public.products WHERE paypal_checkout_enabled
     AND (digital_file_path IS NULL OR digital_file_path !~ '^DYS-[0-9]{4}/Pattern[.]pdf$'
          OR paypal_price_usd_cents IS NULL OR paypal_price_usd_cents <= 0))
  THEN RAISE EXCEPTION 'PayPal-enabled records do not satisfy delivery readiness'; END IF;
END
$preflight$;

-- Preserve the existing role-scoped RLS policies and service_role privileges.
-- Remove table-level access first, then any pre-existing column-level SELECT ACL.
REVOKE ALL PRIVILEGES ON TABLE public.products, public.product_reviews FROM PUBLIC, anon, authenticated;
DO $revoke_columns$
DECLARE col record;
BEGIN
  FOR col IN SELECT c.relname, a.attname FROM pg_attribute a
    JOIN pg_class c ON c.oid = a.attrelid
    WHERE c.oid IN ('public.products'::regclass,'public.product_reviews'::regclass)
      AND a.attnum > 0 AND NOT a.attisdropped
  LOOP
    EXECUTE format('REVOKE SELECT (%I) ON public.%I FROM PUBLIC, anon, authenticated', col.attname, col.relname);
  END LOOP;
END
$revoke_columns$;
GRANT SELECT (
  id,created_at,updated_at,title,slug,description,price,sale_price,currency,image_url,gallery_images,
  gumroad_link,paypal_link,features,materials,what_you_will_learn,tags,category,is_published,is_featured,
  is_on_sale,sale_badge,upsell_product_ids,cross_sell_product_ids,seo_title,seo_description,qa_verified,
  lemon_checkout_url,paypal_price_usd_cents,paypal_checkout_enabled,gumroad_is_published,gumroad_checkout_verified
) ON public.products TO anon, authenticated;
-- Existing authenticated admin write policies limit all mutations by RLS.
GRANT INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT SELECT (id,product_id,rating,title,body,status,created_at,updated_at)
  ON public.product_reviews TO anon, authenticated;

DO $verify$
DECLARE role_name text;
DECLARE col record;
BEGIN
  FOREACH role_name IN ARRAY ARRAY['anon','authenticated'] LOOP
    IF has_table_privilege(role_name,'public.products','SELECT') OR
       has_table_privilege(role_name,'public.product_reviews','SELECT')
    THEN RAISE EXCEPTION 'Broad SELECT remains for %',role_name; END IF;
    FOR col IN SELECT * FROM (VALUES ('products','digital_file_path'),('products','test_evidence_url'),
      ('product_reviews','user_id'),('product_reviews','order_id'),('product_reviews','cart_order_id')) AS t(tbl,field)
    LOOP
      IF has_column_privilege(role_name,'public.'||col.tbl,col.field,'SELECT')
      THEN RAISE EXCEPTION 'Private column remains readable by %',role_name; END IF;
      IF NOT has_column_privilege('service_role','public.'||col.tbl,col.field,'SELECT')
      THEN RAISE EXCEPTION 'Service delivery/review privileges missing'; END IF;
    END LOOP;
    IF NOT has_column_privilege(role_name,'public.products','id','SELECT') OR
       NOT has_column_privilege(role_name,'public.product_reviews','rating','SELECT')
    THEN RAISE EXCEPTION 'Public read privilege missing for %',role_name; END IF;
  END LOOP;
  IF NOT has_table_privilege('authenticated','public.products','INSERT') OR
     NOT has_table_privilege('authenticated','public.products','UPDATE') OR
     NOT has_table_privilege('authenticated','public.products','DELETE')
  THEN RAISE EXCEPTION 'Authenticated admin write grants missing'; END IF;
END
$verify$;

COMMIT;
