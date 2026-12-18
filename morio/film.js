// One silent cover and a separate project film, with an interior shot for both project formats.
const upright7=matchMedia('(max-aspect-ratio: 4/5)')
const gentle7=matchMedia('(prefers-reduced-motion: reduce)')
let stop7=null,manual7=null
function reel7(work=false){
 return `<section class="hero film7 ${work?'opening':'hours9'}" aria-label="${work?'Project 01':'MORIO'}">
 <video muted playsinline loop disablepictureinpicture preload="none" aria-hidden="true"></video>
 ${work?'':'<div class="motto7"><h1 lang="en">Time is my <em>canvas.</em></h1></div>'}
 <div class="edge7">
 ${work?'':score.button()}
 ${work?'<a href="#collection">Collection</a>':'<a href="#producing">MORIO Producing</a>'}
 ${work?'<button class="gallery9" data-image="0">Gallery</button>':''}
 <button type="button" data-play7 aria-label="${t('映像を再生','Play film','播放影片')}"><span aria-hidden="true"></span></button>
 </div></section>`
}
function attach7(){
 const video=page.querySelector('.film7 video')
 if(!video)return
 const button=page.querySelector('[data-play7]')
 const root=video.parentElement
 const cover=root.classList.contains('hours9')
 let visible=root.getBoundingClientRect().bottom>0, retired=false
 let paused=manual7??(gentle7.matches||Boolean(navigator.connection?.saveData))
 const display=()=>{
  const on=!video.paused&&!video.ended
  button.classList.toggle('runs',on)
  if(cover)root.classList.toggle('still9',!on&&video.currentTime<.15)
  button.setAttribute('aria-label',on?t('映像を一時停止','Pause film','暂停影片'):t('映像を再生','Play film','播放影片'))
 }
 const updateMotto=()=>{
  if(cover)root.classList.toggle('last9',video.currentTime>=14.95&&video.currentTime<17.71)
 }
 const sync=()=>{
  if(retired||!visible||paused||document.hidden||document.querySelector('#cinema21[open]')){video.pause();display();return}
  video.muted=true
  video.play().catch(()=>{if(!retired)display()})
 }
 const select=()=>{
  const film=cover?(upright7.matches?'hours-tall':'hours'):'sunroom'
  video.poster='media/'+film+'.jpg'
  video.src='media/'+film+'.mp4'
  video.muted=true
  video.defaultMuted=true
  button.hidden=false
  updateMotto()
  sync()
 }
 const preference=()=>{paused=gentle7.matches;manual7=null;sync()}
 const watch=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 button.onclick=()=>{manual7=paused=!video.paused;sync()}
 video.onplay=video.onpause=video.onplaying=display
 if(cover)video.ontimeupdate=updateMotto
 video.onerror=()=>{if(!retired){button.hidden=true;root.classList.add("still9")}}
 watch.observe(root)
 document.addEventListener('visibilitychange',sync)
 upright7.addEventListener('change',select)
 gentle7.addEventListener('change',preference)
 select()
 stop7=()=>{
  retired=true
  watch.disconnect()
  document.removeEventListener('visibilitychange',sync)
  upright7.removeEventListener('change',select)
  gentle7.removeEventListener('change',preference)
  video.pause()
  video.removeAttribute('src')
  video.load()
  stop7=null
 }
}
