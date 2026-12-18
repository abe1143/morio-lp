const sequence={photos:['gate','desk12','table12','library','passing'],captions:['Threshold','Garden','Table','Study','Passage']}
const special=['manifesto','the-stump','kiyomizu','in-passing','altv','project-archive','message']
const isBook=x=>/^manifesto-[0-6]$/.test(x)
const kyotoTitle="Who Collects the Rent on Kiyomizu?"
const titles=()=>['不動産イノベーション宣言','THE STUMP',kyotoTitle,'In Passing','ALTV · Asset Lifetime Value','Project Archive','Producer’s Message']
const numeral=['序','一','二','三','四','五','結']
let mark,large=false
try{mark=JSON.parse(localStorage.morioReading||'null');large=localStorage.morioSize==='large'}catch{}
const cid=i=>'manifesto-'+i
const pText=(...ps)=>ps.map(a=>`<p>${t(a)}</p>`).join('')
const study=()=>`<img src="media/study.webp" alt="${t('THE STUMP｜連なるアーチと裾の広がりを描いた塔の原画','THE STUMP — Original drawing of the tower with stacked arches and a flared base','THE STUMP｜连续拱形与外展塔基的塔楼原画')}" width="1122" height="1402">`
function book(){
 const resume=mark&&manuscript[mark.ch]?.paras[mark.at]?`<a href="#${cid(mark.ch)}" data-resume class="line">${t('続きから読む','Resume','继续阅读')}　${numeral[mark.ch]}</a>`:''
 return `<article class="titlepage"><div class="volume" lang="ja"><span class="eyebrow">MMXVII</span><h1>不動産イノベーション宣言</h1><p>森田夏光</p></div>
 <div class="inventory"><span class="eyebrow">Archive &nbsp; / &nbsp; 2017</span><h2>A Declaration of<br>Real Estate Innovation</h2><p>${t('森田夏光　原著・全73頁','Natsuhiko Morita · 73 pages in Japanese','森田夏光　日文原著 · 全73页')}</p>
 <nav class="contents" lang="ja">${manuscript.map((c,i)=>`<a href="#${cid(i)}"><small>${numeral[i]}</small><span>${c.heads.at(-1)}</span></a>`).join('')}</nav>
 <div class="shelf">${resume}<a class="line" href="media/manifesto-2017.pdf" target="_blank" rel="noopener">${t('原本 PDF','Original PDF','原件 PDF')}</a>${full('不動産イノベーション宣言.html',t('2026年序文','2026 Foreword','2026 年序言'))}</div></div></article>`
}
function chapter(i){
 const c=manuscript[i],format=([style,line],k)=>{
 const txt=line.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 if(style==='image')return `<a href="media/figure-6.webp" target="_blank" rel="noopener" data-para="${k}"><img src="media/figure-6.webp" width="1128" height="1254" alt="図表６"></a>`
 const el=style==='h2'?'h2':'p'
 return `<${el} data-para="${k}" class="${style}">${txt}</${el}>`
 }
 return `<article lang="ja" class="reader ${large?'large':''}" data-chapter="${i}"><div class="chapter-head"><span>${c.heads.length>1?c.heads[0]:'森田夏光　　2017'}</span><h1>${c.heads.at(-1)}</h1></div>
 <div class="readbar"><a href="#manifesto">目次</a><button data-index>この章の見出し</button><button data-size aria-pressed="${large}">文字 ${large?'大':'標準'}</button><i></i></div>
 <div class="copy">${c.paras.map(format).join('')}</div>
 <nav class="endnav">${link('manifesto','目次')}${i<6?link(cid(i+1),manuscript[i+1].heads[0]):link('producing','MORIO Producing')}</nav></article>`
}
function headings(){
 const c=manuscript[Number($('.reader').dataset.chapter)]
 let idx=c.paras.map(([k,s],i)=>k==='h2'?`<button data-go="${i}">${s}</button>`:'').join('')
 if(!idx)idx=c.paras.map(([k,s],i)=>`<button data-go="${i}">${s.slice(0,24)}…</button>`).join('')
 const modal=$('#outline')
 modal.innerHTML=`<button data-close>閉じる</button><div>${idx}</div>`
 modal.showModal()
}
function jump(i){$('[data-para="'+i+'"]')?.scrollIntoView({block:'start'})}
let readerWatch
function readProgress(){
 const root=$('.reader')
 if(!root)return
 const body=$('.copy'),box=body.getBoundingClientRect()
 const progress=Math.min(1,Math.max(0,(innerHeight-box.top)/box.height))
 $('.readbar i').style.transform=`scaleX(${progress})`
 clearTimeout(readerWatch)
 if(box.top<innerHeight*.43&&box.bottom>0)readerWatch=setTimeout(()=>{
 if(!root.isConnected)return
 let at=0
 for(const p of body.children){if(p.getBoundingClientRect().top>innerHeight*.36)break;at=Number(p.dataset.para)}
 mark={ch:Number(root.dataset.chapter),at}
 try{localStorage.morioReading=JSON.stringify(mark)}catch{}
 },160)
}
window.addEventListener('scroll',readProgress,{passive:true})
document.addEventListener('click',event=>{
 const el=event.target.closest('button')
 if(!el)return
 if('size'in el.dataset){
 const target=[...document.querySelectorAll('[data-para]')].find(e=>e.getBoundingClientRect().bottom>130),before=target?.getBoundingClientRect().top
 large=!large;$('.reader').classList.toggle('large',large);el.textContent=large?'文字 大':'文字 標準';el.setAttribute('aria-pressed',large)
 if(target)window.scrollBy(0,target.getBoundingClientRect().top-before)
 try{localStorage.morioSize=large?'large':'normal'}catch{}
 }
 if('index'in el.dataset)headings()
 if('go'in el.dataset){$('#outline').close();jump(el.dataset.go)}
})
function plates(){
 const frame=i=>`<button class="frame" data-image="${i}" aria-label="${sequence.captions[i]}">${picture(sequence.photos[i],sequence.captions[i],i===0)}</button>`
 return `<article class="photobook"><div class="f-head"><span class="eyebrow">Visual Essay</span><h1>In Passing</h1></div>
 ${frame(0)}
 <div class="f-pair">${frame(1)}${frame(2)}</div>
 <div class="f-last">${frame(3)}${frame(4)}</div><div class="f-end">${link('collection','Collection')}</div></article>`
}
function temple(hero=false){
 const name=kyotoTitle
 const inner=`<div class="crop">${picture('plate-kiyomizu',t('清水寺のイメージ','Kiyomizu, imagined','清水寺意象'),hero)}</div><div><span class="eyebrow">Journal &nbsp; / &nbsp; Kyoto</span>${hero?`<h1 class="serif" lang="en">${name}</h1>`:`<h3 class="serif" lang="en">${name}</h3><span class="line">Read the essay</span>`}</div>`
 return hero?`<section class="feature">${inner}</section>`:`<a class="feature" href="#kiyomizu">${inner}</a>`
}
function ending(id,title){return `<div class="close-essay"><nav>${link('journal','Journal')}${link(id,title)}</nav></div>`}
function kyoto(){
 return `<article class="kyoto-essay">${temple(true)}<div class="longform">${pText(
 ["清水寺のすぐそばで店を借りるとする。賃料に、清水寺の分がいくらか乗っていることに、たぶん異論はないと思う。", "Rent a shop near Kiyomizu and you can be fairly sure some part of the rent is for the temple.", "在清水寺附近租一间店铺，租金里有一部分是为清水寺付的。这一点大概没人反对。"],
 ["ところが、そのお金を受け取るのは坂の途中の大家さんだ。", "The cheque goes to a landlord halfway up the hill.", "收这笔钱的，却是半山腰的房东。"],
 ["不動産をやっていると、つい大家の側から考える。駅から何分、一日に何人通る、坪いくらなら貸せる。僕も土地を買うときには同じ計算をする。", "In property we tend to take the landlord’s view. Minutes from the station, people passing each day, rent per square metre. I do the same sums when I buy land.", "做房地产，习惯站在房东那边想。离车站几分钟，每天多少人经过，每坪能收多少租金。我买地时也算这笔账。"],
 ["でも、僕が一棟つくったあと、隣の大家さんまで賃料を上げられたとしたら。その分は、うちの事業収支には一行も出てこない。", "Suppose I put up a building and the owner next door can raise the rent. There is no line for that on my project’s accounts.", "可要是我盖了一栋楼，隔壁的房东也能因此提高租金，这笔收益在我的项目账上却一行都找不到。"],
 ["そこを一度、勘定に入れてみたい。", "I would like to see the accounts with that line in them.", "我想试着把这笔账也算进去。"])}
 <div class="post5"><nav>${link('altv-kyoto','ALTV in Kyoto')}${link('the-stump','The Stump')}</nav></div></div></article>`
}
