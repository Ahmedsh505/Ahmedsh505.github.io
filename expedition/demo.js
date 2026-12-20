// Small local examples use fictional data. No client services are called.
(() => {
 const root = document.querySelector('.demo')
 const el = selector => root.querySelector(selector)
 const screen=el('.screen')
 const defaults=screen.innerHTML
 const initial=[el('.feedback strong').textContent,el('.feedback p').textContent]
 const buttons=[...root.querySelectorAll('[data-action]')]
 let state={}
 const show=(title,text,stage=0)=>{
  el('.feedback strong').textContent=title
  el('.feedback p').textContent=text
  screen.dataset.stage=stage
  const feedback=el('.feedback')
  reveal(feedback,4)
  if(feedback.getBoundingClientRect().bottom>innerHeight-8) {
   feedback.scrollIntoView({block:'nearest',behavior:quiet.matches?'instant':'smooth'})
  }
 }
 const put=(key,text)=>{el('[data-'+key+']').textContent=text}
 const handlers={
  yathrib(i){
   if(i===2){
    state={changed:true}
    put('price','EGP 900')
    put('count',1)
    put('orders',0)
    return show('Review the new price','A fresh example starts with an EGP 850 quote. The price rose before submission, so checkout pauses for a new quote.')
   }
   if(state.changed && i===1){
    put('count',Number(el('[data-count]').textContent)+1)
    return show('Old quote rejected','Retrying the old quote still creates no order. Choose Place order to accept the new quote in this example.')
   }
   if(i===1 && !state.placed)return show('Place an order first','Choose Place order to send the first request, then try it again.')
   const retry=state.placed
   state.n=(state.n||Number(el('[data-count]').textContent))+1
   state.placed=true
   state.changed=false
   put('count',state.n)
   put('orders',1)
   if(retry)return show('Same receipt · Order 104','The same request key brings back the original receipt. The store still has just one order.')
   show('Order 104 saved','The store saved the order, but the reply was lost. Try sending the request again.')
  },
  daftar(i){
   if(i===2)state.published=true
   const family=i===1
   put('person',family?'Family view':'Teacher view')
   put('pub',state.published?'Published':family?'No results':'Draft')
   put('mark',family&&!state.published?'—':'18 / 20')
   put('note',family?(state.published?'Shared result · Maths':'No published grade for this quiz.'):'Private note · Review fractions in the next lesson.')
   if(i===2) return show('Quiz published','Open the family view to see which details were shared.')
   if(family)return state.published?show('One result shared','The family sees the mark. The teacher’s private note stays out of the report.'):show('No grade yet','This result is a draft. Publish the sample quiz to share it with the family.')
   show(state.published?'Teacher record':'Teacher draft','The teacher sees the mark and the private note in either state.')
  },
  'smart-parking'(i){
   put('meter',['Too far','Match','Review'][i])
   show(...[
    ['Wait for a closer frame','The vehicle is still too small in the image. No comparison runs yet.',0],
    ['Session matched','A clear image matches the driver on the entry record. The dashboard shows a match.',1],
    ['Guard alerted','The vehicle matches its entry session, but the driver differs. The guard receives a live alert for review.',2]
   ][i])
  },
  taqwa(i){
   put('time',['11:59 pm','12:03 am','11:59 pm'][i])
   show(...[
    ['Synced today','It’s still the original day in Cairo. The app saves the checkmark for that day.'],
    ['Yesterday’s update expired','The day has changed. The queued checkmark expires, leaving today’s record untouched.'],
    ['Already complete','The first write succeeded but its reply never arrived. The phone sees the saved value and skips a second change.']
   ][i])
  },
  entertainia(i){
   put('sum',i===1?'EGP 0':'EGP 400')
   show(...[
    ['EGP 400 pending approval','A confirmed, paid ticket qualifies. The request is recorded and awaits approval.'],
    ['No refund available','The ticket has no completed payment, so there is nothing to refund.'],
    ['Existing request found','This booking already has a pending EGP 400 request. A second one is blocked.']
   ][i])
  },
  retail(i){
   if(i<3){
    state.stage=0
    put('route',['Card payment','Bank transfer','Sales desk'][i])
    put('invoice','Invoice unavailable')
    return show(['Payment received','Transfer verified','Sales draft complete'][i],'This starts a fresh example. Send the order to staff for review before approval.')
   }
   if(state.stage===2)return show('Order confirmed','The invoice and packing slip are already available.',2)
   if(i===3){
    state.stage=1
    return show('Awaiting approval','The order has reached the staff review step. An invoice is still unavailable.',1)
   }
   if(!state.stage)return show('Approval blocked','This order has not reached staff review. Choose Send for review first.')
   state.stage=2
   put('invoice','Invoice available')
   show('Order confirmed','Staff approved the order. Its invoice and packing slip are now available.',2)
  }
 }
 buttons.forEach((button,i)=>{
  button.onclick=()=>{
   buttons.forEach(b=>{
    if(document.body.dataset.demo==='retail' && i>=3 && Number(b.dataset.action)<3)return
    b.classList.toggle('chosen',b===button)
   })
   handlers[document.body.dataset.demo](i)
  }
 })
 el('.restart').onclick=()=>{
  state={}
  screen.innerHTML=defaults
  buttons.forEach(b=>b.classList.remove('chosen'))
  show(...initial)
 }
 el('.actions').hidden=false
})()
