import assert from 'node:assert/strict'
import { test } from 'node:test'
import { publicAnalyticsPath, publicAnalyticsUrl, publicGaPage, analyticsReferrerOrigin, filterPublicAnalyticsEvent } from '../lib/public-analytics.ts'
import { dyasseSecurityHeaders } from '../lib/security-headers.mjs'

const official = 'https://dyasse.com'
const valid = ['/', '/patterns', '/product/crochet-test', '/collections/baby-shoes', '/guides/yarn-weight', '/academy/knitting/lessons/cast-on-basics', '/christmas-ornaments', '/search']
for (const p of valid) test('public path ' + p, () => {
  assert.equal(publicAnalyticsPath(p), p)
  assert.equal(publicAnalyticsUrl(official + p + '?email=someone%40example.com&token=fake#secret'), official + p)
})
const invalid = ['/account','/account/orders','/account/login','/auth/callback','/auth/recovery-callback','/support','/support/chat','/cart','/checkout','/admin','/api/download/fake','/download/fake','/favorites','/academy/join','/academy/starter-kit/patterns','/academy/crochet/lessons/private-lesson','/go/product','/product/user%40example.com','/product/a%2fb','/product/a/b','/product/'+ 'x'.repeat(181)]
for (const p of invalid) test('no analytics for ' + p, () => {
  assert.equal(publicAnalyticsPath(p), null)
  assert.equal(publicAnalyticsUrl(official + p + '?order=private'), null)
  assert.equal(publicGaPage(official + p), null)
  assert.equal(filterPublicAnalyticsEvent({type:'pageview', url:official + p}), null)
})
for (const u of ['http://dyasse.com/','https://dyasse.com.evil.example/','https://dyasse.com:2222/','https://a:b@dyasse.com/','https://preview.vercel.app/product/test','https://evil.example/product/test','not a url']) test('reject foreign or malformed URL', () => assert.equal(publicAnalyticsUrl(u), null))

test('removes arbitrary campaign and referrer identifiers, retains only known source and medium', () => {
  const page = publicGaPage(official + '/product/test?utm_source=pinterest&utm_medium=organic_social&utm_campaign=person-name&email=me%40example.com&order=secret#token','https://www.pinterest.com/user/private?token=test')
  assert.deepEqual(page,{page_location:official+'/product/test',page_path:'/product/test',page_title:'product / test',page_referrer:'https://pinterest.com/',campaign_source:'pinterest',campaign_medium:'organic_social'})
  assert.equal(analyticsReferrerOrigin('https://dyasse.com/account/orders?order=secret'),'')
  assert.equal(analyticsReferrerOrigin('https://person-name.example.com/private'),'')
  assert.equal(analyticsReferrerOrigin('https://pinterest.com.evil.example/'),'')
  assert.equal(publicGaPage(official+'/search?q=me%40example.com&utm_source=me%40example.com').campaign_source,undefined)
})

test('only public pageview events survive, query-free and canonical', () => {
  assert.deepEqual(filterPublicAnalyticsEvent({type:'pageview',url:'https://www.dyasse.com/product/rose?order=secret#hidden'}),{type:'pageview',url:official+'/product/rose'})
  assert.equal(filterPublicAnalyticsEvent({type:'event',url:official+'/product/rose'}),null)
})

test('headers restrict framing and referrer; CSP remains report-only; no payment restriction', () => {
  const rules=dyasseSecurityHeaders()
  const global=Object.fromEntries(rules[0].headers.map(x=>[x.key,x.value]))
  assert.equal(global['X-Content-Type-Options'],'nosniff')
  assert.equal(global['X-Frame-Options'],'DENY')
  assert.equal(global['Referrer-Policy'],'strict-origin')
  assert.match(global['Permissions-Policy'],/camera=\(\)/)
  assert.doesNotMatch(global['Permissions-Policy'],/payment=/)
  assert.match(global['Content-Security-Policy-Report-Only'],/frame-ancestors 'none'/)
  assert.match(global['Content-Security-Policy-Report-Only'],/https:\/\/\*\.paypal\.com/)
  assert.equal(global['Content-Security-Policy'],undefined)
  assert.doesNotMatch(global['Content-Security-Policy-Report-Only'],/report-uri|report-to/)
  for (const prefix of ['account','auth','api','admin','support','cart','checkout','download','favorites','go']) {
    assert.equal(rules.find(r=>r.source==='/' + prefix + '/:path*').headers[0].value,'no-referrer')
  }
})
