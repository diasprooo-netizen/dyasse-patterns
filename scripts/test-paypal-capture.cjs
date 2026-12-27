// No network or real credentials; full Show Order / Capture fixtures.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
const vm = require('node:vm')
const path = require('node:path')
const source = fs.readFileSync(path.join(__dirname, '../lib/paypal-server.ts'), 'utf8')
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
const exportsObject = {}
vm.runInNewContext(code, { exports: exportsObject, require: name => { if (name === 'server-only') return {}; throw Error('Unexpected dependency: ' + name) } })
const { completedCapture, matchingCaptureDetails, matchingUnit } = exportsObject
const productId = '00000000-0000-4000-8000-000000000001'
const cartId = '00000000-0000-4000-8000-000000000002'
const merchantId = 'FAKESELLER123'
const orderId = 'SANDBOXORDERTEST01'
const captureId = 'SANDBOXCAPTURETEST01'
function captureResponse(id = productId, amount = '4.89') {
  return { id: orderId, intent:'CAPTURE', status: 'COMPLETED', purchase_units: [{
    reference_id: id, custom_id:id, payee:{merchant_id:merchantId}, amount:{currency_code:'USD',value:amount},
    payments: { captures: [{ id:captureId, status:'COMPLETED', final_capture:true,
      amount:{currency_code:'USD',value:amount}, custom_id:id }] },
  }] }
}
let passed = 0
const expectation=(referenceId=productId,amountCents=489)=>({orderId,referenceId,amountCents,merchantId})
function check(label, order, id, cents, accepted) {
  assert.equal(!!completedCapture(order, expectation(id,cents)), accepted, label)
  passed++
}
const mutate = (label, edit, accepted = false) => {
  const order = captureResponse()
  const unit = order.purchase_units[0]
  edit(order, unit, unit.payments.captures[0])
  check(label, order, productId, 489, accepted)
}
check('verified full representation', captureResponse(), productId, 489, true)
check('cart-level ID and amount', captureResponse(cartId, '9.78'), cartId, 978, true)
mutate('missing capture custom allowed with verified unit custom', (o,u,c)=>delete c.custom_id,true)
mutate('wrong order id', o=>o.id='WRONGORDER123')
mutate('wrong intent', o=>o.intent='AUTHORIZE')
mutate('wrong seller', (o,u)=>u.payee.merchant_id='WRONGSELLER12')
mutate('missing seller', (o,u)=>delete u.payee)
mutate('capture payee conflicting', (o,u,c)=>c.payee={merchant_id:'WRONGSELLER12'})
mutate('wrong unit amount', (o,u)=>u.amount.value='4.88')
mutate('wrong unit currency', (o,u)=>u.amount.currency_code='EUR')
mutate('missing unit custom', (o,u)=>delete u.custom_id)
mutate('wrong capture custom ID', (o,u,c)=>c.custom_id='wrong')
mutate('wrong unit custom ID', (o,u)=>u.custom_id='wrong')
mutate('wrong reference ID', (o,u)=>u.reference_id='wrong')
mutate('wrong capture currency', (o,u,c)=>c.amount.currency_code='EUR')
mutate('wrong capture amount', (o,u,c)=>c.amount.value='4.88')
mutate('incorrect decimal format', (o,u,c)=>c.amount.value='4.890')
mutate('pending capture', (o,u,c)=>c.status='PENDING')
mutate('declined capture', (o,u,c)=>c.status='DECLINED')
mutate('refunded capture', (o,u,c)=>c.status='REFUNDED')
mutate('uncompleted order', o=>o.status='APPROVED')
mutate('not final capture', (o,u,c)=>c.final_capture=false)
mutate('missing final_capture', (o,u,c)=>delete c.final_capture)
mutate('missing capture ID', (o,u,c)=>delete c.id)
mutate('malformed capture ID', (o,u,c)=>c.id='../../bad')
mutate('multiple purchase units', (o,u)=>o.purchase_units.push(structuredClone(u)))
mutate('missing captures', (o,u)=>u.payments.captures=[])
mutate('multiple captures', (o,u,c)=>u.payments.captures.push(structuredClone(c)))
const approved=captureResponse();approved.status='APPROVED';delete approved.purchase_units[0].payments
assert.ok(matchingUnit(approved,expectation()),'approved order identity checked before charging');passed++
const validDetails={id:captureId,payee:{merchant_id:merchantId},amount:{currency_code:'USD',value:'4.89'},
  supplementary_data:{related_ids:{order_id:orderId}},status:'COMPLETED',final_capture:true}
assert.ok(matchingCaptureDetails(validDetails,expectation(),captureId));passed++
for(const [label,edit] of [
 ['unrelated capture',d=>d.id='ANOTHERCAPTURE12'],
 ['unrelated order',d=>d.supplementary_data.related_ids.order_id='ANOTHERORDER123'],
 ['missing related order',d=>delete d.supplementary_data],
 ['wrong capture seller',d=>d.payee.merchant_id='WRONGSELLER12'],
 ['wrong capture amount',d=>d.amount.value='0.01'],
 ['wrong capture currency',d=>d.amount.currency_code='EUR'],
 ['wrong capture custom',d=>d.custom_id='wrong'],
]) {
 const d=structuredClone(validDetails);edit(d);assert.equal(matchingCaptureDetails(d,expectation(),captureId),false,label);passed++
}
console.log('PASS: '+passed+' PayPal full-order/payment validation assertions')
