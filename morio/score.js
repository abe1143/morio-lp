// All cuts are already excerpted. File offsets are zero. The visitor opts in per visit.
let playing=false
const score=(()=>{
 const cuts={home:24,stills:24,'jingumae-4':12,'the-vertical':8,'concept':20,'project-archive':1,'in-passing':1,
  message:12,approach:12,kiyomizu:25,'the-stump':24,height:9,sculpture:17,listening:19,manifesto:21}
 const retain=new Set(['collection','journal','philosophy','producer','vision'])
 const loudness={1:-17,8:-16.3,9:-16.3,12:-15.4,17:-15.5,19:-15.8,20:-14.8,21:-15.9,24:-14.7,25:-16.3,27:-16.7}
 const cache=new Map()
 let context,voice,request,revision=0,cut=0,section='',observer,upstairs=false,failed=false
 function button(){return '<button type="button" data-audio aria-pressed="'+playing+'">Sound '+(playing?'on':'off')+'</button>'}
 function display(){
  for(const el of document.querySelectorAll('[data-audio]')){
   el.setAttribute('aria-pressed',String(playing))
   el.lastChild.textContent=failed?'Retry sound':playing?'Sound on':'Sound off'
   el.title=failed?'Retry sound':playing?'Turn sound off':'Turn sound on'
  }
 }
 function adjust(param,target,seconds){
  const now=context.currentTime
  param.cancelScheduledValues(now)
  param.setTargetAtTime(target,now,seconds)
 }
 function tone(){
  if(!voice)return
  const enlarged=viewer.open
  if(voice.id===8){
   const level=enlarged?photoIndex:Number(document.querySelector('[data-level][aria-pressed=true]')?.dataset.level)
   const bass=[0,0,-1.5,-3,-4.5,-6,0,-4.5][level]??0
   adjust(voice.low.gain,bass,.32)
  }
  if(voice.id===20)adjust(voice.space.gain,(enlarged?photoIndex===3:upstairs)?0.48:1,.38)
 }
 function stop(seconds){
  const previous=voice
  voice=null
  if(!previous)return
  const now=context.currentTime,vol=previous.env.gain
  if(vol.cancelAndHoldAtTime)vol.cancelAndHoldAtTime(now)
  else{
   const level=vol.value
   vol.cancelScheduledValues(now)
   vol.setValueAtTime(level,now)
  }
  vol.linearRampToValueAtTime(0,now+seconds)
  previous.src.stop(now+seconds+.02)
 }
 function start(id,buffer){
  stop(1.25)
  const src=context.createBufferSource(),env=context.createGain(),space=context.createGain(),low=context.createBiquadFilter()
  src.buffer=buffer
  low.type='lowshelf';low.frequency.value=145;low.gain.value=0
  src.connect(low).connect(space).connect(env).connect(context.destination)
  const film=section==='home'&&document.querySelector('.hours9 video')
  const sync=film&&!film.paused&&film.getBoundingClientRect().bottom>innerHeight*.6
  if(sync)film.currentTime=0
  const at=context.currentTime,end=at+Math.min(buffer.duration,sync?18:20)
  const peak=10**((-22-loudness[id])/20)
  env.gain.setValueAtTime(0,at)
  env.gain.linearRampToValueAtTime(peak,at+1.1)
  env.gain.setValueAtTime(peak,end-(sync?1.5:.85))
  env.gain.linearRampToValueAtTime(0,end)
  voice={id,env,space,low,src}
  src.onended=()=>{
   if(voice?.src===src)voice=null
   for(const node of [src,low,space,env])node.disconnect()
  }
  tone()
  src.start(at,0,end-at)
 }
 function fail(){
  playing=false;failed=true;revision++;request?.abort();stop(.22);display()
 }
 async function cue(){
  const token=++revision,id=cut
  request?.abort()
  if(!playing||!id){stop(playing?.85:.25);return}
  try{
   let data=cache.get(id)
   if(!data){
    request=new AbortController()
    const url='audio/MTM001_'+String(id).padStart(2,'0')+'.mp3'
    const response=await fetch(url,{signal:request.signal})
    if(!response.ok)throw Error('Cue unavailable')
    data=await context.decodeAudioData(await response.arrayBuffer())
    if(token!==revision)return
    if(cache.size>=3)cache.delete(cache.keys().next().value)
    cache.set(id,data)
   }
   if(token===revision&&playing)start(id,data)
  }catch(error){if(token===revision)fail()}
 }
 function route(raw){
  const before=cut,oldSection=section
  section=raw
  if(['altv','altv-scale','altv-kyoto'].includes(raw))cut=scene6.place===1?27:25
  else if(retain.has(raw))cut=(playing&&before)?before:24
  else cut=cuts[raw]||0
  observer?.disconnect()
  upstairs=false
  const bathView=document.querySelector('.concept [data-image="3"]')
  if(bathView){
   observer=new IntersectionObserver(([e])=>{upstairs=e.isIntersecting;tone()},{rootMargin:'-18% 0px'})
   observer.observe(bathView)
  }
  display()
  if(playing&&(before!==cut||(!retain.has(raw)&&raw!==oldSection&&['home','the-stump','approach','jingumae-4'].includes(raw)&&!voice)))cue()
  else tone()
 }
 function toggle(){
  failed=false
  playing=!playing
  if(playing){
   try{
    context??=new (window.AudioContext||window.webkitAudioContext)()
    context.resume().catch(fail)
   }catch(error){fail();return}
  }
  display()
  cue()
 }
 document.addEventListener('visibilitychange',()=>{
  if(!context)return
  if(document.hidden)context.suspend().catch(()=>{})
  else if(playing)context.resume().catch(fail)
 })
 return {button,route,toggle,tone}
})()
