const $=s=>document.querySelector(s)
const page=$('#page'), menu=$('#menu'),viewer=$('#viewer'),bar=$('#bar')
const langs=['ja','en','zh'],codes=['JP','EN','中文']
history.scrollRestoration="manual"
let language=0,slide=0,current='',openWork=null,photoIndex=0
try{language=Math.max(0,langs.indexOf(localStorage.morioLang))}catch{}
const t=(...a)=>Array.isArray(a[0])?a[0][language]:a[language]
const dimensions={"above":[1536,1274],"arch-window":[1318,1648],"arcway":[1200,903],"cinema":[1536,1040],"corridor":[1058,1493],"counter":[1217,861],"desk12":[1152,1536],"evening":[1672,941],"fold":[1083,1452],"gallery-light":[1536,1416],"gate":[1536,1152],"greenwall":[1280,720],"gym12":[1200,818],"hours-tall":[810,1440],"hours":[1920,1080],"kitchen12":[1536,1024],"kyoto":[1024,1536],"library":[1200,709],"linen":[1200,1800],"linework":[1200,1800],"lounge":[1055,1493],"lower":[1672,941],"mezzanine":[1164,1552],"morita":[1122,1402],"nanpeidai":[1536,1152],"park":[1672,941],"passing":[1536,727],"plate-height":[1536,1024],"plate-kiyomizu":[1536,1024],"plate-listening":[1536,1024],"plate-sculpture":[1536,1024],"plate-tree":[1254,1254],"pour":[1200,1800],"quiet":[1672,941],"rest12":[1200,800],"roof":[1686,933],"salon":[1672,941],"salontree":[1280,720],"section":[1382,1138],"shop":[1672,941],"street12":[1536,1152],"study12":[1536,925],"sunroom":[1280,720],"table12":[1152,1536],"theater":[2400,1340],"twilight":[1216,861],"vertical":[1545,941]}
const platesJPG=new Set(["above", "arch-window", "arcway", "corridor", "counter", "evening", "greenwall", "gym12", "hours-tall", "hours", "lounge", "lower", "mezzanine", "quiet", "rest12", "roof", "salon", "salontree", "shop", "street12", "sunroom", "twilight", "vertical"])
Object.assign(dimensions,{"coat":[1536,1024],"vein":[912,1800],"roadster":[1122,1402],"edge":[1320,1628],"stair":[1260,1492],"bronze":[1260,1233],"brush":[1212,1500],"late":[1320,1746]})
for(const imageName of ['vein','roadster','edge','stair','bronze','brush','late'])platesJPG.add(imageName)
const picture=(name,alt='',fast=false)=>`<img class="${name}" width="${dimensions[name][0]}" height="${dimensions[name][1]}" src="media/${name}.${platesJPG.has(name)?"jpg":"webp"}" alt="${alt}" ${fast?'fetchpriority="high"':'loading="lazy"'}>`
const link=(href,label)=>`<a class="line" href="#${href}">${label}</a>`
const info='info@morio-realestate.com'
const mail=(subject='MORIO')=>`mailto:${info}?subject=${encodeURIComponent(subject+' — '+t('お問い合わせ','Enquiry','咨询'))}`
const full=(path,label)=>`<a class="line" href="https://morio-realestate.com/${path}" target="_blank" rel="noopener">${label}</a>`
function frame(){
 document.documentElement.lang=langs[language]
 bar.innerHTML=`<nav><button data-menu aria-label="Menu" aria-haspopup="dialog"><i></i><span>Menu</span></button><a href="#philosophy">Philosophy</a><a href="#collection">Collection</a></nav><a href="#home" class="logo" aria-label="MORIO"><span></span></a><nav>${score.button()}<a href="#contact">Contact</a><button data-language aria-label="Language">${codes[language]}</button></nav>`
 menu.innerHTML=`<div class="mhead"><button data-close>Close</button><a class="logo" href="#home" aria-label="MORIO"><span></span></a>${score.button()}</div>${houseMenu20()}<div class="languages">${codes.map((l,i)=>`<button data-lang="${i}" aria-pressed="${i===language}">${l}</button>`).join('')}</div>`
 $('footer').innerHTML=`<div id="contact"><span class="eyebrow">Contact</span><a class="email" href="${mail()}">${info}</a><a href="tel:+81364279185">+81 3 6427 9185</a><small>${t('平日 10:30–18:00（土日祝を除く）','Weekdays 10:30–18:00 JST, excluding holidays','工作日 10:30–18:00 日本时间，节假日除外')}</small></div><div class="foot"><a href="#home" class="logo" aria-label="MORIO"><span></span></a><a href="#company">Company</a><button data-language>${codes[language]}</button><a href="#home">Back to top</a></div>`
}
const covers=works
function cover(w,i){
 const vis=slide===i
 const visual=picture(w.cover,w.title,vis)
 const action=i===1?'Explore section':w.study?'View concept':'View gallery'
 return `<div data-cover="${w.id}" class="cover ${vis?'active':''}" ${vis?'':'inert'}>${visual}<div class="title"><span class="eyebrow">${projectStatus()}</span><h1>${w.title}</h1>${link(w.id,action)}</div></div>`
}
function showcase(){
 return works.map(w=>`<a href="#${w.id}" class="item"><div class="crop">${picture(w.cover,w.cover==='section'?sectionCaption13():'')}</div><h3>${w.title}</h3><span class="eyebrow">${projectStatus()}</span></a>`).join('')
}

function stills7(){
 return `<section class="hero" aria-label="MORIO — Selected works" aria-roledescription="carousel">${covers.map((w,i)=>cover(w,i)).join('')}
 <div class="transport"><div class="pager">${covers.map((w,i)=>`<button data-slide="${i}" aria-label="${w.title}" aria-pressed="${i===slide}">0${i+1}</button>`).join('')}</div>${score.button()}</div></section>
`
}
const producerName='Natsuhiko Morita'
const credit8=()=>`<div class="credit"><span class="eyebrow">Producer</span><a class="signature" href="#producer">${producerName}</a></div>`
function colophon(){
 return `<section id="producer" aria-labelledby="producer-title">
 <div class="producer8"><div><span class="eyebrow">Producer</span>
 <h2 id="producer-title"><a href="#message">${producerName}</a></h2>
 <a class="line" href="#message">Message</a></div>
 <a class="portraiture" href="#message" aria-label="${t('森田夏光のメッセージ','Message from Natsuhiko Morita','森田夏光寄语')}">${picture('morita',t('森田夏光','Natsuhiko Morita','森田夏光'))}</a></div></section>`
}
function company(){
 let rows=[
 ['Name','株式会社MORIO  /  MORIO Co., Ltd.'],['Producer',producerName+'  /  森田 夏光'],
 ['Established',t('2011年1月','January 2011','2011年1月')],['Capital',t('5,000万円','JPY 50,000,000','5,000万日元')],
 ['Business',t('不動産プロデュース事業','Real estate producing','不动产策划')],
 ['License',t('宅地建物取引業　東京都知事（3）第93117号','Real estate brokerage, Governor of Tokyo (3) No. 93117','房地产经纪执照　东京都知事（3）第93117号')],
 ['Administrative HQ',t('東京都港区南青山 5-11-23 STUMP BASE ANNEX','STUMP BASE ANNEX, 5-11-23 Minami-Aoyama, Minato, Tokyo','东京都港区南青山 5-11-23 STUMP BASE ANNEX')],
 ['Registered HQ',t('東京都港区南青山 6-8-6 テロワール南青山 103','Terroir Minami-Aoyama 103, 6-8-6 Minami-Aoyama, Minato, Tokyo','东京都港区南青山 6-8-6 テロワール南青山 103')],
 ['Office',t('東京都港区南青山 5-10-6 テラアシオス表参道ビル 9階','9F, 5-10-6 Minami-Aoyama, Minato, Tokyo','东京都港区南青山 5-10-6 テラアシオス表参道ビル 9楼')]]
 return `<details><summary>Company profile</summary><dl>${rows.map(([k,v])=>`<div><dt class="eyebrow">${k}</dt><dd>${v}</dd></div>`).join('')}</dl></details>`
}
const levelNames=[
 ['RF','Roof Garden','',5],
 ['2F','Grand Salon','4.00 m',4],
 ['1F','Shop & Residence','3.75 m',3],
 ['B1','Shop B · Plan','2.55 m',2],
 ['B2','Shop C','2.55 – 4.40 m',1]
]
const sectionCaption13=()=>t('家具ショールーム想定','Furniture showroom study','家具展厅构想')
function stack(w){
 return `<section class="hero sectional">
 <div class="cut"><button data-image="0" aria-label="${t('断面図を拡大','Enlarge section','放大剖面图')}">${picture('section',t('屋上庭園とサロン、植栽に沿って地下二階まで続く家具ショールームの断面イメージ','Section through the roof garden, salon and proposed furniture showroom down to B2','从屋顶花园、沙龙到地下二层家具展厅的剖面构想'),true)}</button>
 <div><span aria-live="polite" id="level-caption">${sectionCaption13()}</span><button data-image="0" class="enlarge line">${t('拡大する','Enlarge','放大')}</button></div></div>
 <div class="stack-index"><span class="eyebrow">${projectStatus()}</span><h1>${w.title}</h1>
 <div class="levels" aria-label="Floors"><button data-level="0" aria-pressed="true">Section<span>B2 – RF</span></button>
 ${levelNames.map(([floor,title,size,k])=>`<button data-level="${k}" aria-pressed="false"><span>${floor}</span><span>${title}</span><span>${size}</span></button>`).join('')}</div>
 <small>${t('各階を選択して表示　／　寸法は天井高','Select a floor　/　Ceiling heights','选择楼层　/　净高')}</small></div>
 </section>`
}
function switchFloor(k){
 const cut=$('.cut'),w=openWork
 if(!cut||!w)return
 const img=cut.querySelector('button')
 cut.querySelectorAll('[data-image]').forEach(btn=>btn.dataset.image=k)
 img.innerHTML=picture(w.photos[k],w.captions[k],true)
 img.setAttribute('aria-label',w.captions[k]+' · Zoom')
 $('#level-caption').textContent=k===0?sectionCaption13():w.captions[k]
 document.querySelectorAll('[data-level]').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.level)===k))
}
function project(w){
 const n=works[(works.indexOf(w)+1)%works.length]
 const fg=i=>plate12(w,i)
 const intro=()=>`<section class="intro"><div><h2 lang="en" class="serif">${w.lead[1]}</h2><p>${t(w.story)}</p></div></section>`
 const prose=()=>`<div class="interlude"><p>${t(w.note)}</p></div>`
 let body
 if(w.study)body=study12(w)
 else if(w.id==='project-04')body=residencePlates(w)
 else if(w.id==='project-01')body=reel7(true)+`<div class="imprint"><h1>${w.title}</h1><span class="eyebrow">${projectStatus()}</span></div>
 ${intro()}
 <div class="facade19">${fg(0)}</div>
 <div class="park19">${fg(1)}${fg(2)}</div>
 <div class="basement"><span class="eyebrow">Cinema & Bar</span>${fg(3)}${prose()}${fg(4)}</div>`
 else body=stack(w)+intro()+`<div class="spread vertical-pair">${fg(6)}${fg(3)}</div>${prose()}<div class="upper">${fg(7)}${fg(5)}</div>`
 return `<article class="work ${w.id}">${body}
 <div class="enquire">${credit8()}${link('collection','Collection')}</div>
 </article><a href="#${n.id}" class="next">${picture(n.nextImage)}<div><span class="eyebrow">${projectStatus()}</span><h2>${n.title}</h2></div></a>`
}
function essay(e){
 let w=works[e.work]
 const pause=e.id==='listening'?`<div class="interval9">
 ${picture('linen',t('窓辺に残るソファのくぼみ','An empty seat by the window','窗边空着的沙发'))}
 ${picture('pour',t('暗がりのグラスに注ぐ一杯','A glass being filled in the dark','在暗处斟满一杯'))}</div>`:''
 return `<article class="reading"><section class="hero plate6">${picture(e.img,e.tag,true)}<div><span class="eyebrow">Journal &nbsp; / &nbsp; ${e.tag}</span><h1 lang="en" class="serif">${e.title}</h1></div></section><div>${e.body.map((p,i)=>`<p>${t(p)}</p>${i===1?pause:""}`).join('')}<nav>${link('journal' ,'Journal')}${w?link(w.id,w.title):link('in-passing','In Passing')}</nav></div></article>`
}
function move(n){
 const els=document.querySelectorAll('.cover')
 if(els.length!==covers.length)return
 slide=(n+covers.length)%covers.length
 els.forEach((el,i)=>{el.classList.toggle('active',slide===i);el.inert=i!==slide;$(`[data-slide="${i}"]`).setAttribute('aria-pressed',i===slide)})
}
function view(n){
 const {photos,captions}=current==='in-passing'?sequence:current==='project-archive'?archive12:openWork
 photoIndex=(n+photos.length)%photos.length
 const caption=current==='project-02'&&photoIndex===0?sectionCaption13():captions[photoIndex]
 viewer.classList.toggle('archive-colour',current==='in-passing'||current==='project-archive')
 viewer.innerHTML=`<button class="exit" data-close>Close</button>${picture(photos[photoIndex],caption,true)}<div><button data-dir="-1">Prev</button><span aria-live="polite">${caption} &nbsp; ${photoIndex+1} / ${photos.length}</span><button data-dir="1">Next</button></div>`
 if(!viewer.open)viewer.showModal()
 else viewer.querySelector('button.exit').focus({preventScroll:true})
}
let routeId=()=>location.hash.slice(1)||'home'
function render(force=false,restore=null){
 const requestedRoute=routeId()
 // Keep earlier links to the business introduction and the design process working.
 // Journal is paused. Retain drafts and direct old bookmarks to active sections.
 const paused={journal:'home','in-passing':'collection',kiyomizu:'altv','altv-kyoto':'altv',height:'economics',listening:'home',sculpture:'home'}
 const raw=Object.hasOwn(paused,requestedRoute)?paused[requestedRoute]:
  ['approach','what-we-do'].includes(requestedRoute)?'producing':requestedRoute
 const scale=raw==='altv-scale'
 // Previously shared chapter links now open the film.
 const dest=raw.startsWith('the-stump/')?'the-stump':scale?'altv':raw
 const feature={producing:producing20,economics:economics20,timeless:timeless20}
 const subtitle={producing:'MORIO Producing',economics:'The Economics of Beauty',timeless:'Timeless Modern'}
 const hasFeature=Object.hasOwn(feature,dest)
 const w=works.find(w=>w.id===dest),e=essays.find(e=>e.id===dest)
 const extra=special.indexOf(dest),ci=isBook(dest)?Number(dest.slice(-1)):-1
 document.body.classList.toggle('book-open',ci>=0)
 document.body.classList.toggle('ink',dest==='the-stump')
 let path=extra>=0||ci>=0?dest:w||e||hasFeature?dest:'home'
 const fresh=force||path!==current||scale||(path==='home'&&!!page.querySelector('.cover')!==(raw==='stills'))
 if(fresh){
 if(stop7)stop7()
 if(w)slide=covers.indexOf(w)
 if(dest==='home')slide=restore?.slide??0
 current=path;openWork=w
 document.title=(ci>=0?manuscript[ci].heads.at(-1)+' — ':extra>=0?titles()[extra]+' — ':w?w.title+' — In progress — ':e?e.title+' — ':hasFeature?subtitle[dest]+' — ':'')+(w?'MORIO':'MORIO · Tokyo')
 page.innerHTML=ci>=0?chapter(ci):extra>=0?[book,mission20,kyoto,plates,altv,archivePage,message14][extra]():w?project(w):e?essay(e):hasFeature?feature[dest]():home()
 typeset(page)
 page.focus({preventScroll:true})
 }
 bar.classList.toggle('solid',extra>=0&&!['altv','the-stump'].includes(dest)||ci>=0||['producing','economics','project-03','project-04'].includes(dest))
 if(fresh&&restore?.opened)page.querySelectorAll('details').forEach((d,i)=>d.open=restore.opened.includes(i))
 if(dest==='company'||restore?.company)$('#company details').open=true
 const target=document.getElementById(scale?'altv-scale':dest)
 if(restore?.y!=null)window.scrollTo(0,restore.y)
 else if(target&&(scale||['collection','contact','philosophy','producer','company','vision'].includes(dest)))target.scrollIntoView({behavior:fresh||matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 else window.scrollTo(0,0)
 lastScroll=scrollY
 bar.classList.remove('away')
 scrollHeader()
 if(fresh){
  stage();attach7()
  if(path==='home')initHouse20()
  if(path==='the-stump')attachPassage()
  if(path==='economics')initEconomics20()
  if(path==='timeless')initTimeless20()
  if(restore?.toggles){
   for(const [selector,i] of Object.entries(restore.toggles)){
    if(i>=0)page.querySelectorAll(selector)[i]?.click()
   }
   if(restore.y!=null)window.scrollTo(0,restore.y)
  }
 }
 if(ci>=0)readProgress()
 score.route(path==='home')
}
let lastScroll=0
function scrollHeader(){
 const y=Math.max(0,scrollY),hero=$('.hero')
 const threshold=hero?hero.offsetHeight-82:60
 const inImage=hero&&y<threshold
 bar.classList.toggle('scrolled',!inImage&&y>60)
 if(Math.abs(y-lastScroll)>5||y<10){
 bar.classList.toggle('away',y>80&&y>lastScroll&&!bar.matches(':focus-within'))
 lastScroll=y
 }
}
let observer
function stage(){
 if(observer)observer.disconnect()
 if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 observer=new IntersectionObserver(records=>records.forEach(entry=>{
 if(!entry.isIntersecting)return
 entry.target.classList.add('seen')
 observer.unobserve(entry.target)
 }),{rootMargin:'0px 0px 5% 0px'})
 page.querySelectorAll('[data-print20],.grid .item,.spread figure,.notes .item,.portraiture,.panorama,.intro,.interlude,.history12 figure,.project-03 figure,.project-04 figure').forEach(el=>{
 el.classList.add('reveal')
 observer.observe(el)
 })
}
function pageState20(){
 const toggles={}
 for(const selector of ['[data-stamp]']){
  const options=Array.from(page.querySelectorAll(selector))
  const i=options.findIndex(x=>x.getAttribute('aria-pressed')==='true')
  if(i>0)toggles[selector]=i
 }
 const opened=Array.from(page.querySelectorAll('details')).flatMap((x,i)=>x.open?[i]:[])
 return {opened,toggles}
}
function navigate(url,resume=false){
 const oldPath=current,target=url.slice(1)
 history.replaceState({...pageState20(),y:scrollY,slide,company:!!$('#company details[open]')},'',location.href)
 history.pushState({},'',url)
 document.querySelectorAll('dialog[open]').forEach(el=>el.close())
 const draw=()=>{render();if(resume&&mark)jump(mark.at)}
 const sceneChange=(special.includes(target)||oldPath!=='home'||['producing','economics','timeless'].includes(target)||works.some(w=>w.id===target)||essays.some(e=>e.id===target))
 if(sceneChange&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(draw)
 else draw()
}
window.addEventListener('scroll',scrollHeader,{passive:true})
window.addEventListener('popstate',e=>{
 document.querySelectorAll('dialog[open]').forEach(el=>el.close())
 if(e.state?.slide!=null)slide=e.state.slide
 render(true,e.state)
})
document.addEventListener('click',e=>{
 let a=e.target.closest('button,a')
 if(!a){
  const item=e.target.closest('[data-cover].active')
  if(item&&!window.getSelection()?.toString()&&performance.now()>suppressClick)navigate('#'+item.dataset.cover)
  return
 }
 let d=a.dataset
 if(a.tagName==='A'&&a.getAttribute('href')?.startsWith('#')&&!e.metaKey&&!e.shiftKey&&!e.ctrlKey&&!e.altKey){
  e.preventDefault()
  if(performance.now()<suppressClick)return
  if(a.hash===location.hash){document.querySelectorAll('dialog[open]').forEach(el=>el.close());render()}else navigate(a.hash,"resume"in d)
  return
 }
 if('screen21'in d)showCinema21()
 if('close'in d)a.closest('dialog').close()
 if('menu'in d||'language'in d){menu.showModal();if('language'in d)menu.querySelector('[data-lang]').focus()}
 if('lang'in d){language=Number(d.lang);try{localStorage.morioLang=langs[language]}catch{}menu.close();frame();render(true,{...pageState20(),y:scrollY,slide,company:!!$('#company details[open]')})}
 if('level'in d)switchFloor(Number(d.level))
 if('slide'in d)move(Number(d.slide))
 if('image'in d&&performance.now()>suppressClick)view(Number(d.image))
 if('dir'in d){view(photoIndex+Number(d.dir));viewer.querySelector('[data-dir="'+d.dir+'"]').focus({preventScroll:true})}
 if('audio'in d)score.toggle()
})
function advance(delta){if($('#cinema21[open]'))return;if(viewer.open)view(photoIndex+delta);else if(!menu.open&&window.scrollY<innerHeight*.7)move(slide+delta)}
document.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))advance(e.key==='ArrowRight'?1:-1)})
let start,suppressClick=0
document.addEventListener('touchstart',e=>{start=e.target.closest('.hero,#viewer')?e.touches[0]:null},{passive:true})
document.addEventListener('touchend',e=>{if(!start)return;const end=e.changedTouches[0],dx=end.clientX-start.clientX;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.5){suppressClick=performance.now()+400;advance(dx<0?1:-1)}start=null},{passive:true})
frame()
render()
