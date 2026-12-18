// Independent essays. The 2017 manuscript is loaded separately and remains read-only.
const giza=(fast=false)=>`<img src="media/plate-giza.webp" width="1672" height="941" class="giza" alt="${t('砂漠に立つピラミッドのイメージ','A pyramid in the desert, an imagined view','沙漠中的金字塔意象')}" ${fast?'fetchpriority="high"':'loading="lazy"'}>`
function journey(){
 return `<nav class="turn5" lang="en"><a href="#philosophy" class="line">Philosophy</a><a href="#the-stump"><span class="eyebrow">Next</span><strong>The Stump</strong></a></nav>`
}

function altv(){
 return `<article class="a5 giza32">
 <section class="hero desert5">${giza(true)}
  <div class="mast5" lang="en"><h1>ALTV</h1><span>Asset Lifetime Value</span></div>
  <div class="formula32">ALTV = ${t('時間 × 収益','Time × Annual Income','时间 × 年收益')}</div>
 </section>
 <section class="essay32" id="altv-scale">
  <div class="opening32">
   <h2 lang="en" class="eyebrow">Giza, Egypt</h2>
   <div class="years32">4,500 <span lang="en">Years</span></div>
   <p>${phrase33('王の墓として築かれたピラミッドは、|ローマ時代にはすでに|人々をギザに呼び寄せていた。','Built as royal tombs, the pyramids were already drawing visitors to Giza in Roman times.','为安葬法老而建的金字塔，早在古罗马时期就已吸引人们前往吉萨。')}</p>
   <p class="lead32">${phrase33('ピラミッドを見るために、|エジプトへ行く。\nその人が支払うのは、|入場料だけだろうか。','You travel to Egypt to see the pyramids.<br>How much of that journey is the price of admission?','为了看金字塔，去一趟埃及。<br>这趟旅程，花的只有门票钱吗？')}</p>
  </div>
  ${pyramid32()}
 </section>
 <section class="identity32">
  <h2 lang="en">Identity</h2>
  <p class="lead32">${phrase33('エジプトと聞いて、|何を思い浮かべるだろう。','When you hear “Egypt”, what do you picture?','说起埃及，你首先想到什么？')}</p>
  <p>${phrase33('一つの建築が、|国のアイデンティティになる。','A work of architecture becomes part of a nation’s identity.','一座建筑，成为国家认同的一部分。')}</p>
  <p class="horizon32">${phrase33('経済圏が広がるごとに、|生み出す価値の桁が変わる。\nそして、その時間軸は|数百年、数千年に及ぶ。','As its reach grows, the value it creates can rise by orders of magnitude.<br>Its lifetime spans centuries, even millennia.','经济圈每扩大一层，创造的价值便可能跨越一个数量级。<br>而它的时间跨度，长达数百年，甚至数千年。')}</p>
  <p class="closing32">${phrase33('ギザのピラミッドは、|究極のALTVプロダクトである。','For MORIO, the pyramids of Giza are the ultimate expression of Asset Lifetime Value.','在 MORIO 看来，吉萨金字塔是资产终身价值的极致体现。')}</p>
 </section>
 ${journey()}</article>`
}
