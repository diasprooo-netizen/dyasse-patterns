// Run: node scripts/test-paypal-capture.cjs
// No network or credentials. Sandbox response shape with fictional IDs.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
const vm = require('node:vm')
const path = require('node:path')
const source = fs.readFileSync(path.join(__dirname, '../lib/paypal-server.ts'), 'utf8')
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
const exportsObject = {}
vm.runInNewContext(code, { exports: exportsObject, require: name => { if (name === 'server-only') return {}; throw Error('Unexpected dependency: ' + name) } })
const { completedCapture } = exportsObject
const productId = '00000000-0000-4000-8000-000000000001'
const cartId = '00000000-0000-4000-8000-000000000002'
function captureResponse(id = productId, amount = '4.89') {
  return { id: 'SANDBOXORDERTEST01', status: 'COMPLETED', purchase_units: [{ reference_id: id, payments: { captures: [{ id: 'SANDBOXCAPTURETEST01', status: 'COMPLETED', amount: { currency_code: 'USD', value: amount }, final_capture: true, custom_id: id }] } }] }
}
let passed = 0
function check(label, order, id, cents, accepted) {
  assert.equal(!!completedCapture(order, id, cents), accepted, label)
  passed++
}
const mutate = (label, edit, accepted = false) => {
  const order = captureResponse()
  const unit = order.purchase_units[0]
  edit(order, unit, unit.payments.captures[0])
  check(label, order, productId, 489, accepted)
}
check('capture-level custom_id', captureResponse(), productId, 489, true)
check('cart-level ID and amount', captureResponse(cartId, '9.78'), cartId, 978, true)
mutate('both custom IDs match', (o,u) => u.custom_id = productId, true)
mutate('legacy unit custom ID only', (o,u,c) => { u.custom_id = productId; delete c.custom_id }, true)
mutate('missing both custom IDs', (o,u,c) => delete c.custom_id)
mutate('wrong capture custom ID', (o,u,c) => c.custom_id = 'wrong')
mutate('wrong unit custom ID', (o,u) => u.custom_id = 'wrong')
mutate('wrong reference ID', (o,u) => u.reference_id = 'wrong')
mutate('wrong currency', (o,u,c) => c.amount.currency_code = 'EUR')
mutate('wrong amount', (o,u,c) => c.amount.value = '4.88')
mutate('incorrect decimal format', (o,u,c) => c.amount.value = '4.890')
mutate('pending capture', (o,u,c) => c.status = 'PENDING')
mutate('declined capture', (o,u,c) => c.status = 'DECLINED')
mutate('uncompleted order', o => o.status = 'APPROVED')
mutate('missing capture ID', (o,u,c) => delete c.id)
mutate('multiple purchase units', (o,u) => o.purchase_units.push(structuredClone(u)))
mutate('missing captures', (o,u) => u.payments.captures = [])
console.log('PASS: ' + passed + ' PayPal capture validation assertions')
