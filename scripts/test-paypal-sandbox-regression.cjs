// Local isolated handler tests. All PayPal, Supabase, mail and signed URL
// responses are synthetic; fetch rejects ANY unrecognized host/path.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),ts=require('typescript'),Module=require('node:module')
const {NextRequest}=require('next/server')
const root=process.cwd(),base='http://localhost:3000',merchant='FAKESELLER123'
const ids=['e42f00a6-12fe-4e3c-83c0-9dfdfc36cd3d','6f4e60e6-9fb7-4e5e-87c4-d8f858302eed','f46d9f4d-1b7c-4e72-9d4d-e6cfea991bc2']
const slugs=['baby-mary-jane-espadrille-booties-crochet-pattern-pdf-summer-baby-shoes-heart-charm-0-6m','crochet-baby-mary-jane-shoes-pattern-pdf-flower-baby-booties-tutorial','watermelon-baby-mary-jane-crochet-pattern-03-month-prewalker-shoes-pdf']
const paths=['DYS-0177/Pattern.pdf','DYS-0072/Pattern.pdf','DYS-0115/Pattern.pdf']
const buyer={id:'buyer-1',email:'buyer@example.invalid',name:'Test Buyer'},stranger={id:'buyer-2',email:'stranger@example.invalid',name:'Other'}
let me=buyer, unavailable=false, writeFailure=0, lostWrite=0, signatureValid=true, mailFail=false, mode='success', remote=new Map(),remoteCalls=[],signed=[],seq=0,mail=[],updates=0
const data={products:ids.map((id,i)=>({id,slug:slugs[i],title:'Test product '+i,paypal_price_usd_cents:489,digital_file_path:paths[i],is_published:true,qa_verified:true,paypal_checkout_enabled:true})),paypal_orders:[],paypal_cart_orders:[],paypal_cart_order_items:[]}
class Query {
 constructor(table){this.table=table;this.pred=[];this.action='select'}
 select(){return this} eq(k,v){this.pred.push(r=>r[k]===v);return this} in(k,vs){this.pred.push(r=>vs.includes(r[k]));return this}
 insert(rows){this.action='insert';this.rows=Array.isArray(rows)?rows:[rows];return this} update(row){this.action='update';this.rows=row;return this}
 result(single=false){
  const t=data[this.table]
  if(this.action==='insert'){for(const r of this.rows)t.push({id:crypto.randomUUID(),paypal_capture_id:null,...r});return {data:null,error:null}}
  const matches=t.filter(r=>this.pred.every(p=>p(r)))
  if(this.action==='update'){
   if(this.rows.status==='completed'&&writeFailure>0){writeFailure--;return {data:null,error:{message:'Synthetic DB before-commit failure'}}}
   matches.forEach(r=>Object.assign(r,this.rows));updates+=matches.length
   if(this.rows.status==='completed'&&lostWrite>0){lostWrite--;return {data:null,error:{message:'Synthetic lost DB response'}}}
  }
  if(single&&matches.length>1)return {data:null,error:{message:'Ambiguous mock row'}}
  return {data:single?structuredClone(matches[0]||null):structuredClone(matches),error:null}
 }
 maybeSingle(){return Promise.resolve(this.result(true))} then(resolve,reject){return Promise.resolve(this.result()).then(resolve,reject)}
}
const db={from:n=>new Query(n),storage:{from:b=>({list:async(folder)=>({data:unavailable?[]:paths.some(p=>p.startsWith(folder+'/'))?[{name:'Pattern.pdf'}]:[],error:null}),createSignedUrl:async(p,t,o)=>{assert.equal(b,'dyasse-paid-patterns');signed.push({p,t,o});return {data:{signedUrl:'https://storage.example.invalid/'+p},error:null}}})}}
const oldLoad=Module._load
Module._extensions['.ts']=(m,filename)=>m._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename)
Module._load=function(request,parent,isMain){if(request==='server-only')return {};if(request==='@/lib/supabase/service')return {createServiceClient:()=>db};if(request==='@/lib/customer')return {customerIdentity:async()=>me,originMatches:r=>{try{return new URL(r.headers.get('origin')).origin===new URL(r.url).origin}catch{return false}}};if(request.startsWith('@/'))return oldLoad.call(this,path.join(root,request.slice(2)+'.ts'),parent,isMain);return oldLoad.call(this,request,parent,isMain)}
process.env.PAYPAL_ENVIRONMENT='sandbox';process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID='fake-sandbox-id';process.env.PAYPAL_CLIENT_SECRET='fake-sandbox-secret';process.env.PAYPAL_MERCHANT_ID=merchant;process.env.PAYPAL_WEBHOOK_ID='fake-webhook'
delete process.env.RESEND_API_KEY;delete process.env.DYASSE_RECEIPT_FROM_EMAIL
const captureId=id=>'CAPTURE-'+id
function providerCapture(id,r) {
 const unit=r.request.purchase_units[0]
 return {id:captureId(id),status:r.captureStatus,final_capture:true,custom_id:unit.custom_id,
  amount:structuredClone(unit.amount),payee:{merchant_id:merchant},supplementary_data:{related_ids:{order_id:id}}}
}
function providerOrder(id,r){
 const unit=structuredClone(r.request.purchase_units[0]);unit.payee={merchant_id:merchant}
 let status=r.state
 if(mode==='pending'&&status==='APPROVED')status='CREATED'
 if(mode==='wrong-price')unit.amount.value='0.01'
 if(mode==='wrong-currency')unit.amount.currency_code='EUR'
 if(mode==='wrong-product')unit.custom_id='wrong'
 if(mode==='wrong-seller')unit.payee.merchant_id='WRONGSELLER12'
 if(status==='COMPLETED')unit.payments={captures:[providerCapture(id,r)]}
 return {id:mode==='wrong-order'?'ANOTHERORDER12345':id,intent:'CAPTURE',status,payer:{email_address:'sandbox@example.invalid'},purchase_units:[unit]}
}
function settle(id,status='COMPLETED'){const r=remote.get(id);r.state='COMPLETED';r.captureStatus=status;r.charges++}
global.fetch=async(u,opt={})=>{
 const url=new URL(u)
 if(url.hostname==='api.resend.com'){
   assert.equal(url.pathname,'/emails');mail.push({body:JSON.parse(opt.body),key:opt.headers['Idempotency-Key']})
   return Response.json(mailFail?{error:'simulated mail rejection'}:{id:'mock-mail'}, {status:mailFail?400:200})
 }
 assert.equal(url.hostname,'api-m.sandbox.paypal.com')
 remoteCalls.push({path:url.pathname,method:opt.method,key:opt.headers?.['PayPal-Request-Id']})
 if(url.pathname==='/v1/oauth2/token')return Response.json({access_token:'fake-token'})
 if(url.pathname==='/v1/notifications/verify-webhook-signature'){
  assert.equal(JSON.parse(opt.body).webhook_id,'fake-webhook')
  return Response.json({verification_status:signatureValid?'SUCCESS':'FAILURE'})
 }
 if(url.pathname==='/v2/checkout/orders'&&opt.method==='POST'){
  const request=JSON.parse(opt.body);assert.equal(request.intent,'CAPTURE');assert.equal(request.application_context.shipping_preference,'NO_SHIPPING')
  assert.equal(request.purchase_units[0].amount.currency_code,'USD')
  const id='SANDBOXORDER'+String(++seq).padStart(4,'0')
  remote.set(id,{request,state:'APPROVED',captureStatus:'COMPLETED',charges:0,posts:0})
  return Response.json({id,status:'CREATED'})
 }
 if(url.pathname.startsWith('/v2/payments/captures/')&&opt.method==='GET'){
  const id=url.pathname.split('/')[4].slice('CAPTURE-'.length),r=remote.get(id);assert.ok(r)
  const result=providerCapture(id,r)
  if(mode==='wrong-capture-details')result.supplementary_data.related_ids.order_id='ANOTHERORDER12345'
  return Response.json(result)
 }
 const m=/^\/v2\/checkout\/orders\/([A-Z0-9]+)(\/capture)?$/.exec(url.pathname)
 assert.ok(m,'No unrecognized PayPal API path')
 const [,id,capture]=m,r=remote.get(id);assert.ok(r,'order exists in mock')
 if(capture){
  assert.equal(opt.method,'POST');assert.equal(opt.headers['PayPal-Request-Id'],id.slice(0,36))
  r.posts++
  if(r.state!=='COMPLETED'){
   if(mode==='declined'){r.state='COMPLETED';r.captureStatus='DECLINED'}
   else settle(id)
  }
  if(mode==='network-recovery')return Response.json({error:'lost response'},{status:500})
 }else assert.equal(opt.method,'GET')
 return Response.json(providerOrder(id,r))
}
const load=p=>require(path.join(root,p))
const singleOrder=load('app/api/paypal/order/route.ts').POST,singleCapture=load('app/api/paypal/capture/route.ts').POST,singleDownload=load('app/api/download/[token]/route.ts').GET,cartOrder=load('app/api/cart/order/route.ts').POST,cartCapture=load('app/api/cart/capture/route.ts').POST,cartDownload=load('app/api/cart/download/[orderId]/[productId]/route.ts').GET,accountDownload=load('app/api/account/orders/[id]/download/route.ts').GET,webhook=load('app/api/paypal/webhook/route.ts').POST,reconcile=load('app/api/paypal/reconcile/route.ts').POST
const req=(route,body,cookie,origin=base)=>new NextRequest(base+route,{method:body===undefined?'GET':'POST',headers:{origin,'content-type':'application/json',...(cookie?{cookie}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})})
const call=(f,r,b,c,o)=>f(req(r,b,c,o))
let n=0;function check(label,actual,expected){assert.deepEqual(actual,expected,label);console.log('PASS',++n,label)}
const posts=id=>remote.get(id).posts,charges=id=>remote.get(id).charges
async function start(i=0){
 let resp=await call(singleOrder,'/api/paypal/order',{slug:slugs[i]});check('single create status '+i,resp.status,200)
 let j=await resp.json(),cookie=resp.cookies.get('dyasse_paypal_claim');assert.ok(cookie)
 check('server price '+i,remote.get(j.id).request.purchase_units[0].amount.value,'4.89')
 return {id:j.id,cookie:cookie.name+'='+cookie.value,row:data.paypal_orders.at(-1)}
}
async function cap(s){return call(singleCapture,'/api/paypal/capture',{orderId:s.id},s.cookie)}
async function startCart(){
 let x=await call(cartOrder,'/api/cart/order',{productIds:ids.slice(1)});check('two-PDF cart created',x.status,200)
 const body=await x.json();check('cart total server computed',body.amountCents,978)
 check('PayPal cart amount',remote.get(body.id).request.purchase_units[0].amount.value,'9.78')
 const cookie=x.cookies.get('dyasse_cart_claim')
 return {id:body.id,cookie:cookie.name+'='+cookie.value,row:data.paypal_cart_orders.at(-1)}
}
const ccap=s=>call(cartCapture,'/api/cart/capture',{orderId:s.id},s.cookie)
const recover=id=>call(reconcile,'/api/paypal/reconcile',{orderId:id})
function hook(id,type='PAYMENT.CAPTURE.COMPLETED',mutate,withSignature=true){
 const resource=type==='PAYMENT.CAPTURE.REFUNDED'
  ?{id:'REFUND-12345',supplementary_data:{related_ids:{capture_id:captureId(id),order_id:id}}}
  :{id:captureId(id),supplementary_data:{related_ids:{order_id:id}}}
 const event={id:'MOCKEVENT123',event_type:type,resource}
 if(mutate)mutate(event)
 const h=withSignature?{'paypal-transmission-id':'fake-id','paypal-transmission-time':'fake-time','paypal-cert-url':'https://api-m.sandbox.paypal.com/fake-cert','paypal-auth-algo':'SHA256withRSA','paypal-transmission-sig':'fake-signature'}:{}
 return webhook(new NextRequest(base+'/api/paypal/webhook',{method:'POST',headers:{'content-type':'application/json',...h},body:JSON.stringify(event)}))
}
;(async()=>{
 const calls=remoteCalls.length;delete process.env.PAYPAL_MERCHANT_ID
 check('missing merchant fails closed before create',(await call(singleOrder,'/api/paypal/order',{slug:slugs[0]})).status,503)
 check('no PayPal calls without merchant config',remoteCalls.length,calls);process.env.PAYPAL_MERCHANT_ID=merchant
 me=null;check('guest cannot create order',(await call(singleOrder,'/api/paypal/order',{slug:slugs[0]})).status,401)
 me=buyer;check('cross-origin rejected',(await call(singleOrder,'/api/paypal/order',{slug:slugs[0]},null,'https://evil.example')).status,403)
 unavailable=true;check('missing PDF blocks create',(await call(singleOrder,'/api/paypal/order',{slug:slugs[0]})).status,503);unavailable=false
 check('unknown slug rejected',(await call(singleOrder,'/api/paypal/order',{slug:'not-a-product'})).status,404)
 let s=await start()
 check('capture without claim rejected',(await call(singleCapture,'/api/paypal/capture',{orderId:s.id})).status,403)
 me=stranger;check('other account cannot capture',(await cap(s)).status,403);me=buyer
 for(const m of ['pending','wrong-price','wrong-currency','wrong-product','wrong-seller','wrong-order']){
  mode=m;const r=await cap(s);check('reject '+m,r.status,409);check('unfulfilled '+m,s.row.status,'created');check('never POST capture '+m,posts(s.id),0)
 }
 mode='success';let x=await cap(s);check('capture completed',x.status,200);let body=await x.json()
 check('single stored completed',s.row.status,'completed');let token=body.downloadUrl.split('/').at(-1)
 check('download token hash',s.row.download_token_hash,crypto.createHash('sha256').update(token).digest('hex'))
 x=await singleDownload(req('/api/download/'+token),{params:Promise.resolve({token})});check('paid PDF redirect',x.status,302)
 check('correct single PDF path',signed.at(-1).p,paths[0]);check('signed URL lifetime',signed.at(-1).t,60)
 const existingTokenHash=s.row.download_token_hash
 x=await cap(s);check('replay capture idempotent',x.status,200);body=await x.json()
 check('replay uses owner account download',body.downloadUrl,'/api/account/orders/'+s.row.id+'/download');check('no bearer rotation',s.row.download_token_hash,existingTokenHash);check('single capture only once',posts(s.id),1)
 check('invalid token rejected',(await singleDownload(req('/api/download/invalid'),{params:Promise.resolve({token:'invalid'})})).status,404)
 check('unknown token rejected',(await singleDownload(req('/api/download/'+'a'.repeat(64)),{params:Promise.resolve({token:'a'.repeat(64)})})).status,410)
 me=stranger;check('other account cannot download',(await accountDownload(req('/account/orders'),{params:Promise.resolve({id:s.row.id})})).status,404);me=buyer
 check('owner account PDF available',(await accountDownload(req('/account/orders'),{params:Promise.resolve({id:s.row.id})})).status,302)
 s.row.download_token_expires_at=new Date(0).toISOString();check('expired bearer token rejected',(await singleDownload(req('/api/download/'+token),{params:Promise.resolve({token})})).status,410)
 // Refunded after successful order, old account and bearer no longer work.
 check('valid refund event revokes single',(await hook(s.id,'PAYMENT.CAPTURE.REFUNDED')).status,200)
 check('single refunded status',s.row.status,'refunded')
 check('refunded owner download refused',(await accountDownload(req('/account/orders'),{params:Promise.resolve({id:s.row.id})})).status,404)
 check('refunded bearer revoked',s.row.download_token_hash,null)
 check('repeat signed refund idempotent',(await hook(s.id,'PAYMENT.CAPTURE.REFUNDED')).status,200)
 check('late completed webhook never resurrects',(await hook(s.id)).status,200);check('still refunded',s.row.status,'refunded')
 // Decline; then separate successful provider response loss.
 s=await start();mode='declined';check('declined capture rejected',(await cap(s)).status,409);check('declined row unchanged',s.row.status,'created');mode='success'
 s=await start(1);mode='network-recovery';check('recover capture after lost response',(await cap(s)).status,200)
 check('recovery queried PayPal captured payment',remoteCalls.at(-1).method,'GET');check('one charge on lost response',charges(s.id),1);mode='success'
 // Captured provider / failed DB persistence. Webhook 503 is retryable, then
 // succeeds using provider GET only. Browser retry after webhook gets account link.
 s=await start();writeFailure=2
 check('browser DB write failure surfaces recovery',(await cap(s)).status,503);check('provider captured, DB still created',s.row.status,'created');check('captured once despite DB failure',charges(s.id),1)
 check('webhook DB failure is not acknowledged',(await hook(s.id)).status,503)
 check('webhook retry persists capture',(await hook(s.id)).status,200);check('webhook persisted completed',s.row.status,'completed')
 check('webhook has no bearer secret',s.row.download_token_hash??null,null);check('webhook recovery never charged',posts(s.id),1)
 check('browser retry after webhook',(await cap(s)).status,200)
 check('recovered account PDF available',(await accountDownload(req('/account/orders'),{params:Promise.resolve({id:s.row.id})})).status,302)
 const upd=updates;check('duplicate completed webhook ack',(await hook(s.id)).status,200);check('duplicate no further DB update',updates,upd)
 // Commit occurred but response lost.
 s=await start();lostWrite=1;x=await cap(s);check('lost DB write response recovered by reread',x.status,200)
 check('lost DB response uses account route',(await x.json()).downloadUrl,'/api/account/orders/'+s.row.id+'/download')
 // Owner payment-check after expired/missing claim, without charging an approved order.
 s=await start()
 me=null;check('guest payment check rejected',(await recover(s.id)).status,401)
 me=stranger;check('foreign payment check rejected',(await recover(s.id)).status,404)
 me=buyer;check('cross-origin reconcile rejected',(await call(reconcile,'/api/paypal/reconcile',{orderId:s.id},null,'https://evil.example')).status,403)
 check('approved unpaid payment check pending',(await (await recover(s.id)).json()).status,'pending')
 check('account check never charges',posts(s.id),0)
 settle(s.id);check('owner recovers already captured without claim',(await (await recover(s.id)).json()).status,'completed');check('account recovery never POSTs capture',posts(s.id),0)
 // Signed webhooks are not accepted purely by claimed payload.
 s=await start();settle(s.id);signatureValid=false
 check('invalid signature rejected',(await hook(s.id)).status,403);check('invalid signature cannot deliver',s.row.status,'created');signatureValid=true
 check('missing signature rejected',(await hook(s.id,'PAYMENT.CAPTURE.COMPLETED',null,false)).status,400)
 check('wrong event capture ID/related order rejected',(await hook(s.id,'PAYMENT.CAPTURE.COMPLETED',e=>e.resource.id=captureId([...remote.keys()][0]))).status,503)
 check('wrong event cannot deliver',s.row.status,'created')
 mode='wrong-capture-details';check('mismatching provider relationship rejected',(await hook(s.id)).status,503);mode='success'
 mode='wrong-seller';check('wrong provider seller webhook rejected',(await hook(s.id)).status,503);mode='success'
 check('webhook cannot grant invalid amounts',s.row.status,'created')
 check('valid signed completed webhook delivers',(await hook(s.id)).status,200);check('valid event completed',s.row.status,'completed')
 // Out-of-order refund with missing local capture ID: refund event links identify
 // original captured payment, verified order and seller; terminal created->refunded.
 s=await start();settle(s.id,'REFUNDED')
 check('out-of-order refund / up link accepted',(await hook(s.id,'PAYMENT.CAPTURE.REFUNDED',e=>{
   delete e.resource.supplementary_data
   e.resource.links=[{rel:'up',href:'https://api-m.sandbox.paypal.com/v2/payments/captures/'+captureId(s.id)}]
 })).status,200)
 check('created row revoked before completion',s.row.status,'refunded')
 check('late completed cannot resurrect',(await hook(s.id)).status,200);check('still refunded after late complete',s.row.status,'refunded')
 check('browser cannot recapture refunded',(await cap(s)).status,409);check('refund no extra charge',posts(s.id),0)
 // Direct provider says refunded but signed refund event has not arrived: account
 // recovery must not grant file solely from completed order status.
 s=await start();settle(s.id,'REFUNDED')
 check('provider refunded cannot complete via account',(await (await recover(s.id)).json()).status,'pending');check('unfulfilled refunded capture',s.row.status,'created')
 // Concurrent browser and webhook callbacks: one CAS, one captured payment.
 s=await start();settle(s.id);const u=updates
 const race=await Promise.all([cap(s),hook(s.id),recover(s.id)])
 check('concurrent browser/webhook/account responses',race.map(x=>x.status),[200,200,200])
 check('one database completion in race',updates-u,1);check('no re-capture in race',posts(s.id),0);check('one settled charge in race',charges(s.id),1)
 // Optional receipt may fail without preventing delivery or duplicate sends.
 process.env.RESEND_API_KEY='fake-resend';process.env.DYASSE_RECEIPT_FROM_EMAIL='fake@example.invalid';mailFail=true
 s=await start();const mailBefore=mail.length;check('receipt provider failure does not block payment',(await cap(s)).status,200)
 check('optional mail attempted once',mail.length,mailBefore+1);check('receipt routing canonical',mail.at(-1).body.text.includes('https://dyasse.com/account/orders'),true)
 check('receipt idempotency key','paypal-receipt-'+s.id,mail.at(-1).key)
 check('receipt retry returns existing delivery',(await cap(s)).status,200);check('duplicate no new receipt',mail.length,mailBefore+1)
 delete process.env.RESEND_API_KEY;delete process.env.DYASSE_RECEIPT_FROM_EMAIL;mailFail=false
 // Cart protection, recovery, separate downloads and signed reversal.
 check('duplicate cart entries rejected',(await call(cartOrder,'/api/cart/order',{productIds:[ids[0],ids[0]]})).status,400)
 let cart=await startCart()
 check('unpaid cart PDF refused',(await cartDownload(req('/api/cart/download'),{params:Promise.resolve({orderId:cart.row.id,productId:ids[1]})})).status,404)
 mode='wrong-price';check('wrong cart amount refused',(await ccap(cart)).status,409);mode='success'
 const item=data.paypal_cart_order_items.find(r=>r.cart_order_id===cart.row.id);item.price_cents=1
 check('cart tampered local items rejected before capture',(await ccap(cart)).status,503);check('tampered cart no charge',posts(cart.id),0);item.price_cents=489
 writeFailure=1;check('cart DB write failure surfaces recovery',(await ccap(cart)).status,503)
 check('cart provider captured',charges(cart.id),1);check('cart still unfulfilled',cart.row.status,'created')
 check('cart completed webhook recovers',(await hook(cart.id)).status,200);check('cart row completed',cart.row.status,'completed')
 x=await ccap(cart);check('cart repeat returns completed',x.status,200);body=await x.json();check('cart returns two PDFs',body.itemCount,2)
 check('cart account route',body.accountUrl,'/account/orders');check('cart no second capture',posts(cart.id),1)
 for(let i=1;i<3;i++){x=await cartDownload(req('/api/cart/download'),{params:Promise.resolve({orderId:cart.row.id,productId:ids[i]})});check('cart purchased PDF '+i,x.status,302);check('cart path '+i,signed.at(-1).p,paths[i])}
 me=stranger;check('cart other buyer forbidden',(await cartDownload(req('/api/cart/download'),{params:Promise.resolve({orderId:cart.row.id,productId:ids[1]})})).status,404);me=buyer
 check('signed cart reversal revokes',(await hook(cart.id,'PAYMENT.CAPTURE.REVERSED')).status,200)
 check('cart revoked status',cart.row.status,'refunded');check('cart late completed ack but stays terminal',(await hook(cart.id)).status,200);check('cart still refunded',cart.row.status,'refunded')
 check('cart revoked PDF forbidden',(await cartDownload(req('/api/cart/download'),{params:Promise.resolve({orderId:cart.row.id,productId:ids[1]})})).status,404)
 cart=await startCart();settle(cart.id);check('cart account recovery works with no capture',(await (await recover(cart.id)).json()).status,'completed');check('cart account recovery never charges',posts(cart.id),0)
 check('no real network requests',remoteCalls.every(r=>r.path.startsWith('/v1/oauth2/')||r.path.startsWith('/v2/checkout/')||r.path.startsWith('/v2/payments/captures/')||r.path==='/v1/notifications/verify-webhook-signature'),true)
 console.log('TOTAL',n,'PASS; every payment, DB row, signed PDF & receipt simulated; no real charge or production writes.')
})().catch(e=>{console.error(e);process.exitCode=1})
