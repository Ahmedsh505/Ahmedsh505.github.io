const scene = document.querySelector('.scene')
const toggle = scene.querySelector('.weather')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const canvas = scene.querySelector('canvas')
const context = canvas.getContext('2d')
let width = 0, height = 0, last = 0, frame = 0
let flakes = [], visible = false, snow = !reduced.matches
function resize(){
 width = scene.clientWidth
 height = scene.clientHeight
 const ratio = Math.min(2,window.devicePixelRatio)
 canvas.width = width*ratio
 canvas.height = height*ratio
 context.setTransform(ratio,0,0,ratio,0,0)
 const depth = Math.round(Math.min(112,width*height/11500))
 flakes = Array.from({length:depth},()=>({
   x:Math.random()*width, y:Math.random()*height,
   rate: .32+Math.random()*.68,
   phase: Math.random()*Math.PI*2
 }))
}
function draw(now){
 frame=requestAnimationFrame(draw)
 const dt=Math.min(.08,(now-last)/1000)
 if(dt < 1/35) return
 last=now
 context.clearRect(0,0,width,height)
 context.fillStyle='#eafaff'
 for(const flake of flakes){
  const strength=flake.rate
  const drift=Math.sin(flake.phase+now*.0006)*10
  flake.x=(width+flake.x+dt*(drift-10*strength))%width
  flake.y=(flake.y+dt*28*strength)%height
  if(flake.y>height*.685 || Math.abs(flake.x/width-.5)>.42)continue
  context.globalAlpha=strength*.76
  const size=strength>.78?3:2
  context.fillRect(Math.floor(flake.x),Math.floor(flake.y),size,size)
 }
}
function sync(){
 cancelAnimationFrame(frame)
 toggle.setAttribute('aria-pressed',String(snow))
 toggle.querySelector('span').textContent=snow?'on':'off'
 canvas.hidden=!snow
 if(snow && visible && !document.hidden) frame=requestAnimationFrame(draw)
}
toggle.onclick=()=>{snow=!snow;sync()}
toggle.hidden=false
reduced.addEventListener('change',()=>{snow=!reduced.matches;sync()})
document.addEventListener('visibilitychange',sync)
new ResizeObserver(resize).observe(scene)
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()}).observe(scene)
resize()
sync()

function enableCat(){
 const desk = scene.querySelector('.window')
 const pet = scene.querySelector('.cat')
 const heart = pet.querySelector('svg')
 let clearHeart
 // Keep the target on the cat when only a crop of the desk is visible.
 function positionCat(){
  const style = getComputedStyle(desk)
  const cropped = style.backgroundSize==='cover'
  const scale = Math.max(desk.clientWidth/1586,desk.clientHeight/992)
  const w = cropped ? scale*1586 : desk.clientWidth
  const h = cropped ? scale*992 : desk.clientHeight
  const offset = (desk.clientWidth-w)*parseFloat(style.backgroundPositionX)/100
  const cx = offset+w*.693
  pet.style.left = cx+'px'
  pet.style.top = (desk.offsetTop+desk.clientHeight-h*.134)+'px'
  pet.style.width = (w*.11)+'px'
  pet.style.height = (h*.093)+'px'
  pet.hidden = cx>desk.clientWidth-15
 }
 new ResizeObserver(positionCat).observe(desk)
 positionCat()
 pet.addEventListener('click',()=>{
  clearTimeout(clearHeart)
  pet.classList.add('happy')
  if(!reduced.matches){
   heart.getAnimations().forEach(animation=>animation.cancel())
   heart.animate([{transform:'translateY(7px) scale(.6)'},{transform:'translateY(-4px) scale(1.08)',offset:.28},{transform:'translateY(-13px)',opacity:1,offset:.8},{transform:'translateY(-18px)',opacity:0}],{duration:980,easing:'ease-out'})
  }
  clearHeart=setTimeout(()=>pet.classList.remove('happy'),970)
 })
}
enableCat()
