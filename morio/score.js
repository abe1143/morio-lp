// One player persists across the homepage, its anchors and language changes.
const score=(()=>{
 const audio=document.getElementById('soundtrack')
 let home=false, screeningNow=false, enabled=false, audible=false, failed=false
 let generation=0
 const canPlay=()=>enabled&&home&&!screeningNow&&!document.hidden
 function button(){
  return '<button type="button" data-audio hidden aria-pressed="false">Sound off</button>'
 }
 function display(){
  for(const el of document.querySelectorAll('[data-audio]')){
   el.hidden=!home
   el.setAttribute('aria-pressed',String(audible))
   el.textContent=failed?'Retry sound':audible?'Sound on':enabled?'Loading…':'Sound off'
   el.title=failed?'Retry sound':enabled?'Turn sound off':'Turn sound on'
  }
 }
 function fail(){
  enabled=false
  failed=true
  sync()
 }
 function sync(){
  if(!canPlay()){
   generation++
   audio.pause()
   audible=false
  }else if(audio.paused){
   const token=++generation
   // On the initial tap call play directly, before any asynchronous work.
   if(!audio.hasAttribute('src')||audio.error)audio.src='audio/smoke-test.mp3'
   audio.play().catch(()=>{
    if(token===generation&&canPlay()&&audio.paused)fail()
   })
  }
  display()
 }
 audio.addEventListener('playing',()=>{
  if(!canPlay()){audio.pause();return}
  audible=!audio.paused
  display()
 })
 audio.addEventListener('waiting',()=>{audible=false;display()})
 audio.addEventListener('pause',()=>{
  if(!audio.paused)return
  audible=false
  if(canPlay())enabled=false
  display()
 })
 audio.addEventListener('error',()=>{if(enabled&&audio.error)fail()})
 function toggle(){
  if(!home||screeningNow)return
  failed=false
  enabled=!enabled
  sync()
 }
 function route(isHome){
  home=isHome
  sync()
 }
 function screening(active){
  screeningNow=active
  sync()
 }
 document.addEventListener('visibilitychange',sync)
 return {button,route,toggle,screening}
})()
