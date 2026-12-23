import assert from 'node:assert/strict'
import { checkoutAttribution, checkoutRequestAttribution, gumroadHandoffPath, applyGumroadAttribution } from '../lib/checkout-attribution.ts'

const slug = 'mini-crochet-heart-ring-keychain-pdf-pattern-tiny-bag-charm'
const landing = 'https://dyasse.com/product/' + slug
const redirect = 'https://dyasse.com/go/' + slug
const tags = '?utm_source=pinterest&utm_medium=organic_social&utm_campaign=keychain14&gclid=private&email=a%40b.com'
const parse = (query, referrer='') => checkoutAttribution(new URLSearchParams(query), referrer)
const pinterest = { source: 'pinterest', medium: 'organic_social', campaign: 'keychain14' }
assert.deepEqual(parse(tags), pinterest)
const href = gumroadHandoffPath(slug, parse(tags))
assert.equal(href, '/go/' + slug + '?utm_source=pinterest&utm_medium=organic_social&utm_campaign=keychain14')
assert.deepEqual(checkoutRequestAttribution(new URL('https://dyasse.com' + href), '', slug), pinterest)
// Static HTML before hydration, when the browser sends a same-origin referrer.
assert.deepEqual(checkoutRequestAttribution(new URL(redirect), landing + tags, slug), pinterest)
// Unrelated same-origin and foreign referrers cannot inject a tagged query.
assert.deepEqual(checkoutRequestAttribution(new URL(redirect), 'https://dyasse.com/product/different' + tags, slug), {source:'direct'})
assert.deepEqual(checkoutRequestAttribution(new URL(redirect), 'https://evil.example/product/' + slug + tags, slug), {source:'direct'})
assert.deepEqual(parse('utm_source=YouTube&utm_medium=organic_social&utm_campaign=video_1'), {source:'youtube',medium:'organic_social',campaign:'video_1'})
assert.deepEqual(parse('utm_source=bing&utm_medium=organic&utm_campaign=keychain14'), {source:'bing',medium:'organic',campaign:'keychain14'})
assert.deepEqual(parse('utm_source=google&utm_medium=organic&utm_campaign=keychain14'), {source:'google',medium:'organic',campaign:'keychain14'})
assert.deepEqual(parse('utm_source=google&utm_campaign=rose_bag_search'), {source:'google',medium:'cpc',campaign:'rose_bag_search'})
assert.deepEqual(parse('utm_source=google&utm_medium=cpc&utm_campaign=legacy_ad'), {source:'google',medium:'cpc',campaign:'legacy_ad'})
assert.deepEqual(parse('', 'https://www.google.fr/search?q=secret'), {source:'google',medium:'organic',campaign:'dyasse_shop'})
assert.deepEqual(parse('', 'https://www.bing.com/search?q=secret'), {source:'bing',medium:'organic',campaign:'dyasse_shop'})
assert.deepEqual(parse('', 'https://l.facebook.com/l.php?u=secret'), {source:'facebook',medium:'organic_social',campaign:'dyasse_shop'})
assert.deepEqual(parse('', 'https://youtu.be/secret'), {source:'youtube',medium:'organic_social',campaign:'dyasse_shop'})
assert.deepEqual(parse('', 'https://www.youtube.com.bad.example/'), {source:'direct'})
assert.deepEqual(parse('utm_source=pinterest&utm_medium=bad%40example.com&utm_campaign=user%40example.com'), {source:'pinterest',medium:'social',campaign:'dyasse_shop'})
assert.deepEqual(parse('utm_source=pinterest&utm_campaign=123456789012'), {source:'pinterest',medium:'social',campaign:'dyasse_shop'})
assert.deepEqual(parse('utm_source=pinterest&utm_campaign=12345678-1234-1234-1234-123456789abc'), {source:'pinterest',medium:'social',campaign:'dyasse_shop'})
assert.deepEqual(parse('utm_source=user%40example.com'), {source:'other'})
assert.equal(gumroadHandoffPath(slug, parse('utm_source=user%40example.com')), '/go/' + slug + '?utm_source=other')
assert.equal(gumroadHandoffPath(slug, parse('')), '/go/' + slug)
assert.deepEqual(parse('utm_source=direct','https://google.com/'), {source:'direct'})
const target = new URL('https://dyasse.gumroad.com/l/product?variant=blue&coupon=valid&wanted=true')
applyGumroadAttribution(target, pinterest)
assert.equal(target.hostname,'dyasse.gumroad.com')
assert.deepEqual(Object.fromEntries(target.searchParams), {variant:'blue',coupon:'valid',wanted:'true',utm_source:'pinterest',utm_medium:'organic_social',utm_campaign:'keychain14'})
assert.equal(target.searchParams.has('gclid'), false)
assert.equal(target.searchParams.has('email'), false)
console.log('PASS: 27 attribution/handoff assertions (including organic sources, same-origin fallback, privacy and legacy campaign labels)')

// Christmas sales landing: all sponsored labels remain safe and organic.
const christmasSlug = 'christmas-crochet-ornament-patterns-pdf-bundle'
const christmasLanding = 'https://dyasse.com/christmas-ornaments'
const christmasRedirect = 'https://dyasse.com/go/' + christmasSlug
for (const source of ['facebook','x','pinterest','tiktok']) {
  const query = '?utm_source=' + source + '&utm_medium=organic_social&utm_campaign=christmas_ornaments_2026'
  const expected = {source, medium:'organic_social', campaign:'christmas_ornaments_2026'}
  assert.deepEqual(parse(query), expected)
  assert.equal(gumroadHandoffPath(christmasSlug, parse(query)), '/go/' + christmasSlug + query)
  assert.deepEqual(checkoutRequestAttribution(new URL(christmasRedirect), christmasLanding + query, christmasSlug), expected)
  const checkout = new URL('https://dyasseshop.gumroad.com/l/astflkv?wanted=true')
  applyGumroadAttribution(checkout, expected)
  assert.deepEqual(Object.fromEntries(checkout.searchParams), {wanted:'true',utm_source:source,utm_medium:'organic_social',utm_campaign:'christmas_ornaments_2026'})
}
assert.deepEqual(parse('', 'https://t.co/demo'), {source:'x',medium:'organic_social',campaign:'dyasse_shop'})
assert.deepEqual(checkoutRequestAttribution(new URL(redirect), christmasLanding + '?utm_source=x', slug), {source:'direct'})
console.log('PASS: 18 Christmas landing campaign and X attribution assertions')
