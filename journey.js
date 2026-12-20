const copyButton = document.querySelector("[data-copy]");
const feedback = document.querySelector(".copy-feedback");

if (copyButton && feedback && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      feedback.textContent = "Email address copied.";
    } catch {
      feedback.textContent = "Select the email address above to copy it manually.";
    }
  });
}


const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const quiet = matchMedia('(prefers-reduced-motion: reduce)')
function reveal(node,offset=6){
 if(quiet.matches || !node.animate) return
 node.getAnimations().forEach(anim=>anim.cancel())
 node.animate([{opacity:.35,transform:'translateY('+offset+'px)'},{opacity:1,transform:'none'}],{duration:245,easing:'cubic-bezier(.17,.86,.27,1)'})
}
function openPhoto(button){
 const dialog=$('#picture')
 const img=dialog.querySelector('img')
 img.src=button.dataset.zoom
 img.alt=button.querySelector('img').alt
 dialog.showModal()
 reveal(img)
}
if($('#picture')){
 all('[data-zoom]').forEach(btn=>btn.onclick=()=>openPhoto(btn))
 $('#picture button').onclick=()=>$('#picture').close()
 $('#picture').onclick=e=>{if(e.target===$('#picture')) $('#picture').close()}
}
function selection(buttons,pages,prev,next,show){
 let selected=0
 const change=(index,focus=false,animate=true)=>{
  selected=(index+buttons.length)%buttons.length
  buttons.forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===selected))
   b.tabIndex=i===selected?0:-1
   pages[i].hidden=i!==selected
  })
  if(focus) buttons[selected].focus({preventScroll:true})
  if(animate) reveal(pages[selected])
  show(selected,animate)
 }
 buttons.forEach((btn,i)=>{
  btn.onclick=()=>change(i)
  btn.onkeydown=event=>{
   const key=event.key
   const index={ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i-1,ArrowDown:i+1,Home:0,End:buttons.length-1}[key]
   if(index===undefined) return
   event.preventDefault()
   change(index,true)
  }
 })
 prev.onclick=()=>change(selected-1)
 next.onclick=()=>change(selected+1)
 return change
}
if($('.scene')){
 const skills=selection(all('.skill'),all('.example'),$('.pad'),$('.keys'),(i,animate)=>{
  const arts=all('.display-art')
  arts.forEach((el,j)=>el.hidden=i!==j)
  if(animate)reveal(arts[i],-5)
 })
 skills(0,false,false)
 $('.console').onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault()
   $(e.key==='ArrowLeft'?'.pad':'.keys').click()
  }
 }
 const projects=selection(all('.tile'),all('.cover'),$('.turn button:first-child'),$('.turn button:last-child'),(i,animate)=>{
  $('#count').textContent='0'+(i+1)+' / 06'
  const item=all('.tile')[i]
  if(animate){
   // Keep the chosen project when returning from a case study.
   try{history.replaceState({project:item.dataset.id},'','#work')}catch{}
  }
 })
 const listToggle=$('.list-toggle')
 listToggle.hidden=false
 function listMode(on){
  listToggle.setAttribute('aria-pressed',String(on))
  $('.turn').hidden=on
  $('.catalog').hidden=!on
  $('.shelf').hidden=on
  $('.showcase').hidden=on
 }
 listToggle.onclick=()=>{
  const on=$('.catalog').hidden
  listMode(on)
  reveal($(on?'.catalog':'.showcase'))
 }
 function pickFromAddress(){
  const id=location.hash.slice(1)
  const key=id==='work'?history.state?.project:id.replace('project-','')
  const n=all('.tile').findIndex(t=>t.dataset.id===key)
  if(n<0)return
  listMode(false)
  projects(n,false,false)
  if(id.startsWith('project-'))$('#work').scrollIntoView({behavior:'instant'})
 }
 projects(0,false,false)
 $('.shelf').hidden=false
 $('.turn').hidden=false
 pickFromAddress()
 window.addEventListener('hashchange',pickFromAddress)
 const regions=['about','skills','work','contact'].map(id=>$('#'+id))
 let previous=null
 function mark(){
  const end=scrollY+innerHeight>=document.documentElement.scrollHeight-4
  const current=end?'contact':regions.filter(e=>e.getBoundingClientRect().top<=Math.min(innerHeight*.4,300)).pop()?.id
  if(current===previous)return
  for(const a of all('.trail a')){
   if(a.hash==='#'+current) a.setAttribute('aria-current','location')
   else a.removeAttribute('aria-current')
  }
  previous=current
 }
 addEventListener('scroll',mark,{passive:true})
 mark()
}
