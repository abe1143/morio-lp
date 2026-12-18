// Sections drawn at a shared scale.
function building33(levels){
 const floor=(18/levels).toFixed(1)
 return `<figure>${ecoSection20(levels,levels===6?'a':'b')}
 <figcaption><strong>${levels} ${t('層','floors','层')}</strong><span>${t('階高','Floor to floor','层高')} ${floor} m</span></figcaption>
 </figure>`
}

function economics20(){
 return `<article class="edition33 economics33">
  <section class="first33 section33">
   <div>
    <h1 lang="en">The Economics<br>of Beauty</h1>
    <p class="lead33">${phrase33('同じ土地。同じ高さ18m。\n6層を建てるか、4層を建てるか。','One site. Eighteen metres.<br>Six floors or four?','同一块地，同样的18米。<br>建六层，还是四层？')}</p>
    <p>${phrase33('各階の貸床面積が同じなら、|4層案で失う貸床は3分の1。|その代わり、|すべての階で|階高を1.5m上げられる。','With the same lettable area on each floor, four floors cost a third of the building’s rental space. In exchange, every floor gains a metre and a half in height.','假设每层可出租面积相同，建四层就要放弃三分之一的出租面积。换来的是每一层都多出1.5米的高度。')}</p>
   </div>
   <div class="buildings33">${building33(6)}${building33(4)}</div>
  </section>
  <section class="volume33">
   <div>
    <h2 lang="en">Volume</h2>
    <p class="lead33">${phrase33('同じ100㎡。\n天井を50cm上げると、|部屋は50㎥広くなる。','The floor area stays at 100 m².<br>Raise the ceiling by 50 cm and the room gains 50 m³.','同样是100平方米。<br>天花板升高50厘米，室内容积就增加50立方米。')}</p>
    <p>${phrase33('窓の上端をどこまで上げられるか。|午後の光はどこまで届くか。|壁に掛けた絵の上に、|どれだけ余白が残るか。','How high can the windows reach? How far will the afternoon sun fall into the room? How much wall can we leave above a painting?','窗户能开到多高？午后的阳光能照到房间多深？画的上方又能留下多少空白？')}</p>
   </div>
   <figure>
    <div class="drawing33">${section28(3)}</div>
    <figcaption class="room33" aria-live="polite">100 m² × 3.0 m = 300 m³</figcaption>
    <div class="choose33" role="group" aria-label="${t('天井高を選ぶ','Choose ceiling height','选择净高')}">
     ${[2.5,3,3.5,4].map(h=>`<button type="button" data-ceiling="${h}" aria-pressed="${h===3}">${h.toFixed(1)} m</button>`).join('')}
    </div>
    <div class="key33">${t('天井高を比較。破線は2.5mの位置。','Compare ceiling heights. The dashed line marks 2.5 m.','比较室内净高。虚线表示2.5米。')}</div>
   </figure>
  </section>
  <section class="scarcity33">
   <div>
    ${picture('plate-height',t('天井高と光の関係を描いた図版','A study of height and light','净高与光影的示意图'))}
    <div>
     <h2 lang="en">Scarcity</h2>
     <p>${phrase33('国内の分譲マンションで、|住戸全体の平均天井高が|3mに届く例は、|私たちが見る限りごく少ない。','In our experience, few condominiums in Japan reach an average ceiling height of three metres across the entire home.','据我们的观察，在日本的分售公寓中，整户平均净高能达到3米的很少。')}</p>
     <p class="lead33">${phrase33('それを一棟の全住戸で|3.5m、あるいは4mにしたら。','What if every home in the building averaged 3.5 metres, or even four?','如果整栋楼的每一户，平均净高都达到3.5米，甚至4米呢？')}</p>
     <p>${phrase33('この街に、|比較できる物件が|いくつ残るだろう。','How many comparable homes would be left in the neighbourhood?','这座城市里，还剩多少可以相提并论的住宅？')}</p>
    </div>
   </div>
  </section>
  <section class="coda33">
   <p class="lead33">${phrase33('階数を決める前に、|飾る絵の話をする。','Before we settle on the number of floors, we ask about the painting.','决定楼层数之前，先谈谈要挂的画。')}</p>
   <p>${phrase33('縦3mの絵を、|いつも座るソファから眺めたい。|その人にとって、|この一枚が掛かるかどうかで、|住まいの候補は決まる。','A collector wants to see a three-metre painting from a favourite sofa. The shortlist starts with the rooms where it will fit.','藏家想坐在惯用的沙发上，欣赏一幅高三米的画。单是能否挂下这幅画，就决定了哪些住宅值得看。')}</p>
  </section>
  <nav class="turn5" lang="en">${link('producing','MORIO Producing')}<a href="#timeless"><span class="eyebrow">Next</span><strong>Timeless Modern</strong></a></nav>
 </article>`
}
function initEconomics20(){
 const volume=document.querySelector('.volume33')
 const options=volume.querySelectorAll('[data-ceiling]')
 const choose=h=>{
  selectedCeiling28=h
  options.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.ceiling)===h)))
  volume.querySelector('.room33').textContent='100 m² × '+h.toFixed(1)+' m = '+h*100+' m³'
  volume.querySelector('.drawing33').innerHTML=section28(h)
  volume.querySelector('.key33').textContent=h===2.5?t('基準の天井高は2.5m。','Reference ceiling height of 2.5 m.','基准净高为2.5米。'):t('破線は天井高2.5mの位置。','The dashed line marks 2.5 m.','虚线表示2.5米。')
 }
 options.forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.ceiling))))
 choose(selectedCeiling28)
}

function ecoSection20(count, scheme) {
  const step = 324 / count, warm = scheme === 'b', id = 'ecoSun20' + scheme
  const figure = `<g fill="currentColor" opacity=".88"><circle cx="0" cy="-28.4" r="2.05"/><path d="M-1.1-26.8v1.9l-2.1 1.2-.9 10 1 .2 1.3-8-.35 9L-3 0h2.6L.2-11 1 0h3l-1-1.5-.7-10.2-.3-10.4 1.4 6.4 1 .5-1.2-8.5-2-1.1v-2z"/></g>`
  const room = (floor) => {
    const light = floor % 3 === 1
    const left = light ? 70 : 116
    return `<g transform="translate(0 ${351-floor*step})">
      <rect x="43" y="-${step}" width="174" height="${step}" fill="url(#${id})" />
      <path d="M45 -${step-5}h172v${step-5}l-52 0z" fill="currentColor" opacity=".042"/>
      <g fill="none" stroke="currentColor" stroke-width=".75">
        <path opacity=".5" d="M54 0v-${step}m3 0V0m127 0v-${step}m10 0V0m-80 0v-${step}m-19 0V0"/>
        <path opacity=".36" d="M51 -2v-${step-9}m156 0V-2m-4 0v-${step-9}m-4 0V-2"/>
        <path d="M${left+12} -${step}V-23m-7 0h14"/>
        <path d="M35 0h-9v-19h14m182 19h11v-19h-11" opacity=".7"/>
      </g>
      <g fill="currentColor">
        <path d="M${left} -15h24v1.7h-11V0h-2v-13.3h-11zM${left-9} -17v17h1v-7h5v7h1v-9h-6v-8zM${left+33} -17v17h-1v-7h-5v7h-1v-9h6v-8z"/>
        <path transform="translate(${light?131:64} 0)" d="M0 -13q-2 0-2 4l1 8h34v-6H12q-4 0-5-3t-7-3zM36 -6h11v1H36zM41 -5h1v5h-1z" opacity=".8"/>
        ${floor % 2 === 0 ? `<g transform="translate(${light?114:172} 0)">${figure}</g>` : ''}
        <path d="M23 0h214v4H23zM39 0v-${step}h4V0zm178 0v-${step}h4V0z"/>
      </g>
    </g>`
  }
  return `<svg viewBox="0 0 260 375" aria-hidden="true" class="ec20-section ${warm?'ec20-change':''}">
    <defs><linearGradient id="${id}"><stop stop-color="${warm?'#e9d9bd':'#dad6cd'}"/><stop offset="1" stop-color="${warm?'#f8f2e5':'#f3f1ec'}"/></linearGradient></defs>
    <g fill="none" stroke="currentColor" opacity=".55" stroke-width=".65">
      <path d="M6 27h248m-248 324h248M15 17v344m-5-5 10-10m-10-314 10-10M34 6v363m192-363v363"/>
      <path d="${Array.from({length:count+1},(_,k)=>'M239 '+(351-k*step)+'h12l-4-4m4 4-4 4').join(' ')}"/>
      <path d="M20 357h220m-214 3h206m-192 3h178m-153 3h140" opacity=".42"/>
    </g>
    ${Array.from({length:count},(_,i)=>room(i)).join('')}
    <path d="M23 27h214v4H23zM39 22h4v5h-4zm178 0h4v5h-4z" fill="currentColor"/>
    <path d="M54 26v-6h152v6m-153-4h152" fill="none" stroke="currentColor" stroke-width=".9"/>
  </svg>`
}

// Each half-metre is 40 drawing units. The room, furniture and person share a fixed datum.
let selectedCeiling28=3
function section28(h){
 const top=434-h*80, y=top+13, delta=100*h-250
 const slats=Array.from({length:13},(_,n)=>`M${67+n*5} ${y}V434`).join('')
 return `<svg viewBox="0 0 724 465" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <linearGradient id="sun28" x1="0" x2="1" y1="0" y2=".28"><stop stop-color="#fffefb"/><stop offset="1" stop-color="#d5cfc2"/></linearGradient>
   <pattern id="grain28" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#807670" stroke-width=".5"/></pattern>
  </defs>
  <path d="M24 434H606V${top}H24Z" fill="url(#sun28)"/>
  <path d="M25 ${y}H204V434H25Z" fill="#fdfcf9"/>
  <path d="M204 ${y}L${204+h*71} 434H204Z" fill="#faf8ef" opacity=".66"/>
  <path d="M25 ${y}H204V434M134 ${y}V434M${67} ${y}V434" fill="none" stroke="#5a564e" stroke-width="2.5"/>
  <path d="${slats}" fill="none" stroke="#aaa499" opacity=".44"/>
  <path d="M20 ${top-7}H610V434H602V${top}H25V434H17V${top-7}ZM5 434H620V441H5Z" fill="#302e29"/>
  <path d="M21 442H607V451H21Z" fill="url(#grain28)"/>
  <g stroke="#443f36" fill="none" stroke-width="1.2">
   <path d="M617 ${top}H668M617 434H668M648 ${top}V434M641 ${top+7}l14 -14M641 441l14 -14"/>
   <path d="M235 ${top}V343"/>
   <path d="M214 353Q235 328 256 353Z" fill="#38342d"/>
  </g>
  <g stroke="#3f3b35" stroke-width="1.4">
   <rect x="301" y="270" width="132" height="96" fill="#eeeae0"/>
   <path d="M309 320L347 280L385 311L350 352Z" fill="#9a9183" stroke="none"/>
   <path d="M423 357H350L401 285Z" fill="#554e44" stroke="none"/>
   <path d="M320 358Q349 293 424 294" fill="none"/>
   <path d="M221 434V409H251V434M214 408H258" fill="#8c8275"/>
   <path d="M271 425V389Q271 377 282 377H430Q443 377 443 389V425Z" fill="#c7bfb0"/>
   <path d="M355 377V405M274 425h165v8H274Z" fill="#403e39"/>
   <rect x="282" y="401" width="150" height="23" rx="5" fill="#e5dfd3"/>
   <path d="M355 402V424" fill="none"/>
   <rect x="261" y="392" width="23" height="34" rx="5" fill="#d5cfc3"/>
   <rect x="429" y="392" width="23" height="34" rx="5" fill="#d5cfc3"/>
  </g>
  <g fill="#37342f">
   <path d="M520 316q-4 -1 -5 -7l-3 -1 3 -6q0 -9 10 -8 10 1 8 12l-4 9 3 5q10 2 11 19l-1 36 -4 3 -2 19 3 32 2 5h-15l1 -4 -1 -29 -4 -21 -6 21 -4 33h-19q1 -3 10 -7l1 -32 6 -26 1 -22 -1 -18q0 -8 10 -10z"/>
  </g>
  ${delta?`<path d="M25 234H635" stroke="#665d4d" stroke-width="1.3" stroke-dasharray="7 6" fill="none"/>
   <text x="581" y="225" text-anchor="end" font-size="23" fill="#514b42">2.5 m</text>`:''}
  <text x="688" y="${(top+434)/2}" font-size="28" text-anchor="middle" fill="#302d28" transform="rotate(-90 688 ${(top+434)/2})">${h.toFixed(1)} m</text>
 </svg>`
}
