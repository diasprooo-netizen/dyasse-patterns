-- Match the existing production checkout_clicks source constraint to organic campaign channels.
-- All previous labels, existing rows, RLS policies, and privileges remain unchanged.
ALTER TABLE public.checkout_clicks DROP CONSTRAINT checkout_clicks_source_allowed,
  ADD CONSTRAINT checkout_clicks_source_allowed CHECK (source = ANY (ARRAY['facebook','instagram','tiktok','pinterest','google','direct','other','youtube','reddit','bing']::text[]));
