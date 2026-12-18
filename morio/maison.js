// The cover is a table of contents. Full essays live on their own routes.
function houseMenu20(){
 const groups=[
 [['producing','MORIO Producing'],['the-stump','The Stump'],['economics','The Economics of Beauty'],['timeless','Timeless Modern'],['altv','ALTV']],
 [['collection','Collection'],['project-archive','Project Archive']],
 [['message','Producer’s Message'],['manifesto','Manifesto 2017'],['company','Company'],['contact','Contact']]
 ]
 return `<nav>${groups.map(g=>`<div>${g.map(([route,txt])=>`<a href="#${route}">${txt}</a>`).join('')}</div>`).join('')}</nav>`
}
function register20(){
 const leaves=[
 ['producing','MORIO Producing',picture('plate-tree')],
 ['economics','The Economics of Beauty',picture('plate-height')],
 ['timeless','Timeless Modern',picture('coat')],
 ['altv','ALTV',giza()]
 ]
 return `<section id="philosophy" class="folios20"><a class="leaf-photo" href="#producing" aria-label="MORIO Producing">${leaves.map(([,,img],i)=>`<div class="${i?'':'on'}">${img}</div>`).join('')}</a>
 <div class="leaf-text"><h2 class="rubric20">Philosophy</h2>
 ${leaves.map(([id,title,img],i)=>`<a href="#${id}" data-leaf="${i}"><span class="mobile-leaf">${img}</span><span><strong lang="en">${title}</strong></span></a>`).join('')}</div></section>`
}
function home(){
 return `${routeId()==='stills'?stills7():reel7()}
 <section id="vision" class="premiere20"><div class="spread21">
 <a href="#the-stump" class="plate20">${study()}</a><div class="nameplate20"><h2>${watchFilm21()}</h2></div></div></section>
 ${register20()}
 <section id="collection" class="wrap"><h2>Collection</h2><div class="grid">${showcase()}</div><div class="index12">${link('project-archive','Project Archive')}</div></section>
 <a href="#manifesto" class="archive"><span class="eyebrow">Manifesto &nbsp; / &nbsp; 2017</span><h2 lang="en" class="serif">A Declaration of<br>Real Estate Innovation</h2><span class="line">Read the original</span></a>
 ${colophon()}<section id="company">${company()}</section>`
}
function initHouse20(){
 const anchors=Array.from(document.querySelectorAll('[data-leaf]')),plates=document.querySelectorAll('.leaf-photo > div')
 function choose(n){
  const plate=$('.leaf-photo')
  plate.href=anchors[n].getAttribute('href')
  plate.setAttribute('aria-label',anchors[n].querySelector('strong').textContent)
  plates.forEach((item,i)=>item.classList.toggle('on',i===n))
  anchors.forEach((item,i)=>item.classList.toggle('chosen',i===n))
 }
 anchors.forEach((item,i)=>{
  item.addEventListener('pointerenter',()=>choose(i))
  item.addEventListener('focus',()=>choose(i))
 })
 if(anchors.length)choose(0)
}

