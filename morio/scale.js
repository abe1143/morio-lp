// The two fictional economies are only illustrations of orders of magnitude.
// Counts and unit benefits are independent assumptions, expressed in events and JPY.
const cases6=()=>[
 [
 [50000,200,t('舞台に立つ','On the stage','登上舞台'),t('舞台に立った人の満足と、寺に残る分。拝観料は両者のあいだを移るので、一度だけ数える。','Count the visitor’s benefit and the temple’s net return. The admission fee changes hands only once.','游客的体验与寺院的净收益。门票是双方之间的转移，只计一次。')],
 [180000,600,t('坂の茶店に寄る','A stop for tea','在坡道上喝茶'),t('「清水の帰りに、あの店で」。その名に引かれて増えた一服だけを拾う。別の店から移った客は除く。','Count only extra stops for tea prompted by the name. Leave out customers diverted from another shop.','只计因清水之名额外产生的茶歇，扣除从别处转来的顾客。')],
 [600000,2000,t('器をつくる人に習う','A lesson at the kiln','向陶艺师学艺'),t('茶店で手にした器が気になって、後日、窯を訪ねる。ここで加えるのは、新たに生まれた作陶体験の分だ。','A cup at the tea house prompts a later visit to the kiln. Only the extra pottery lesson enters here.','因茶杯而在日后造访窑场。这里只加上新增陶艺课的价值。')],
 [1200000,11000,t('京都に、もう一泊する','One more night in Kyoto','在京都多住一晚'),t('明け方の坂を歩くために、帰る日をずらす。もともと泊まる予定だった夜も、すでに数えた茶や器の分も入れない。','A dawn walk moves the return trip back a day. Exclude stays already planned, tea and pottery.','为了在拂晓走过坡道而推迟返程。剔除原定住宿、茶和陶艺。')],
 [70000000,2000,t('海の向こうで、舞台を描く','A stage drawn overseas','在海外画下舞台'),t('京都を訪れたことのない人が、あの舞台を手がかりに建築を学び、設計する。旅費とは別に、各地で生まれた学びや創作を数える。','Someone who has never been to Kyoto studies the stage and designs a space. Count new learning and creative work abroad, outside the trip.','从未到过京都的人由此学习建筑、动手设计。单独计算海外的学习与创作。')]
 ],
 [
 [100000,500,t('石の前に立つ','Before the stones','站在巨石之前'),t('ギザで石を見上げる人の体験と、現地の運営に残る分。入場料を両側で重ねて数えない。','Combine the visitor’s experience and the site’s net benefit. Do not count the ticket on both sides.','参观者的体验与现场运营的净收益。门票不重复计入。')],
 [1200000,500,t('三角形を持ち帰る','Taking the outline home','带走一个三角形'),t('一枚の版画を買う。あの輪郭が選ばれたことで増えた分だけを取る。紙や額の価値は、ほかの絵にもある。','A traveller buys a print. Isolate what the silhouette adds over an alternative print on the same paper.','买一幅版画。只计算这一轮廓相对同样纸张和装裱的其他作品带来的增量。')],
 [4500000,2000,t('石の積み方を、展示する','An exhibition on building','石块如何堆叠'),t('どうやって石を積んだのか。その問いから展示が生まれる。会場に足を運んだ人と、展示をつくった人に残る分を加える。','How were the stones laid? That question inspires an exhibition. Count new benefits for its audience and producers.','巨石如何垒起？问题催生展览。计算观众与策展人的新增收益。')],
 [6000000,20000,t('旅先が、エジプトになる','A journey to Egypt','因为它而去埃及'),t('ギザを目当てに国境を越える。ほかの旅先で失われた分を引き、移動や宿泊から新たに生まれた分だけを加える。','A visit to Giza prompts an international trip. Deduct activity lost at other destinations before adding transport and lodging gains.','为吉萨而跨越国境。扣除其他目的地的损失，只加上交通与住宿的新增收益。')],
 [400000000,3000,t('行ったことのない人が、つくる','Made by people who never went','未曾去过的人也在创作'),t('遠い国で子どもが三角形を描く。その子がいつか映画を撮る。ギザに一度も来ない人たちのあいだに生まれる、映像や教育の価値まで視野に入れる。','A child abroad sketches a triangle and later makes a film. Include the new value of films and education among people who never set foot in Giza.','远方的孩子画下三角形，长大后拍了电影。把从未到过吉萨的人之间产生的影像与教育价值也纳入视野。')]
 ]
]
const names6=()=>[t('建築','Asset','建筑'),t('ブランド','Brand','品牌'),t('文化','Culture','文化'),t('都市・国家','City / Nation','城市与国家'),t('文明','Civilisation','文明')]
const places6=()=>[t('清水寺','Kiyomizu','清水寺'),t('ギザのピラミッド','Pyramids of Giza','吉萨金字塔')]
const seed6=(place=1)=>({place,level:4,weighted:false,years:20,rate:4,volume:[[100,100,100,100,100],[100,100,100,100,100]]})
let scene6=seed6()
const q6=[1,.6,.25,.1,.01],share6=[.50,.1,.02,.005,0]
function model6(s){
 const r=s.rate/100, pv=r?(1-(1+r)**-s.years)/r:s.years
 let gross=0,captured=0,base=0,prob=1
 return cases6()[s.place].map(([n,u,title,copy],i)=>{
  prob*=q6[i]
  const count=n*s.volume[s.place][i]/100, annual=count*u, delta=annual*pv*(s.weighted?prob:1)
  gross+=delta;captured+=delta*share6[i]
  if(i===0)base=gross
  return {title,copy,count,u,annual,prob,delta,gross,captured,ratio:gross/base}
 })
}
const num6=(x,d=2)=>x.toLocaleString('en-US',{maximumFractionDigits:d})
function money6(v){
 const scales=language===1?[[1e12,'tn'],[1e9,'bn'],[1e6,'m'],[1e3,'k']]:[[1e12,'兆'],[1e8,t('億','','亿')],[1e4,'万']]
 const [b,suffix]=scales.find(([n])=>v>=n)||[1,'']
 return t('','¥','')+num6(v/b,v/b>=100?0:v/b>=10?1:2)+suffix+t('円','','日元')
}
const multiples6=v=>num6(v,v>=100?0:v>=10?1:2)+'×'
function print6(rows){
 const {level,weighted,years,rate}=scene6,a=rows[level],d=Math.floor(Math.log10(a.ratio)+1e-10)
 return `<span>${names6()[level]}　/　${t('建築単体比','vs asset','建筑比')} ${multiples6(a.ratio)}</span>
 <strong>${money6(a.gross)}</strong>
 <span>${weighted?t('期待現在価値','Expected PV','预期现值'):t('現在価値','Present value','现值')}　·　${years}${t('年',' yr','年')}　/　${rate}%${d?'　·　'+t('＋'+d+'桁','+'+d+' orders','+'+d+'个数量级'):''}</span>`
}
function chart6(rows){
 return rows.map(({gross,ratio},i)=>`<button type="button" data-sphere="${i}" aria-pressed="${scene6.level===i}"><span>${names6()[i]}</span><span>${money6(gross)}</span><span>${multiples6(ratio)}</span><i style="--length:${100*Math.log10(ratio)/Math.max(5,Math.ceil(Math.log10(rows[4].ratio)))}%;--tick:${100/Math.max(5,Math.ceil(Math.log10(rows[4].ratio)))}%"></i></button>`).join('')
}
function caption6(rows){
 const {level:i,weighted}=scene6,a=rows[i]
 return `<div><span class="eyebrow">0${i+1}　/　${['Asset','Brand','Culture','City & Nation','Civilisation'][i]}</span><h3 class="serif">${a.title}</h3><p>${a.copy}</p></div>
 <dl><div><dt>${t('年間の追加件数 × 1件の純増価値','Extra events per year × net gain per event','每年新增次数 × 每次净增价值')}</dt><dd>${num6(a.count)} × <span>${money6(a.u)}</span> <span>= ${money6(a.annual)}</span></dd></div>
 <div><dt>${t('この段階の加算額','Added at this stage','本阶段增量')}${weighted?'　('+num6(100*a.prob,3)+'%)':''}</dt><dd>${money6(a.delta)}</dd></div>
 <div><dt>${t('社会全体の累計','Society, cumulative','社会累计')} · Gross ALTV</dt><dd>${money6(a.gross)}</dd></div>
 <div><dt>${t('うち運営者の取り分','Of which, operator','其中运营方所得')} · Captured ALTV</dt><dd>${money6(a.captured)}</dd></div></dl>`
}
function knobs6(){
 const s=scene6
 return [['volume',t(names6()[s.level]+'の件数（初期値比）',names6()[s.level]+' volume vs default',names6()[s.level]+'次数相对初值'),s.level?0:50,200,5,s.volume[s.place][s.level],'%'],['years',t('評価期間','Horizon','期间'),1,100,1,s.years,t('年',' yr','年')],['rate',t('年割引率','Annual discount rate','年折现率'),0,10,.5,s.rate,'%']].map(([key,label,min,max,step,v,unit])=>`<label for="k6-${key}">${label}<output for="k6-${key}">${v}${unit}</output><input aria-label="${label}" id="k6-${key}" type="range" data-k6="${key}" data-u6="${unit}" value="${v}" min="${min}" max="${max}" step="${step}"></label>`).join('')
}
const coda6=()=>scene6.place?t('ギザを訪れずに映画を観た人も、この試算の対象に含める。','The model includes audiences who see a film without ever visiting Giza.','模型也计入从未到过吉萨的电影观众。'):t('清水寺を目当てに延ばした一泊分は、宿の売上に記録される。','An extra night spent in Kyoto for Kiyomizu appears on the hotel’s books.','为参观清水寺多住的一晚，记在旅馆账上。')
function test6(){
 const s=scene6,rows=model6(s)
 return `<section id="altv-scale" aria-labelledby="sim6">
 <div class="lead6"><div><span class="eyebrow">Gross ALTV　 /　 Simulation</span><h2 class="serif" id="sim6">${t('五つの経済圏','Five economic spheres','五个经济圈')}</h2></div>
 <p>${t('経済圏が広がるごとに、価値が一桁変わると仮定。数値は試算用で、両史跡の実績や評価額ではありません。','A model of tenfold steps in value as the economic sphere expands. The figures are hypothetical and do not represent the actual value of either site.','假设经济圈每扩大一级，价值提高一个数量级。数字仅供演示，并非两处遗址的实测数据或估值。')}</p></div>
 <div class="compare6"><div class="image6"><div class="switch6">${places6().map((name,i)=>`<button data-case6="${i}" aria-pressed="${i===s.place}">${name}</button>`).join('')}</div>
 ${picture('plate-kiyomizu','',true)}${giza(true)}
 <div id="print6" aria-live="polite" aria-atomic="true">${print6(rows)}</div></div>
 <div class="chart6"><div class="switch6">${[t('到達した場合','If reached','若已达到'),t('確率を加味','Probability weighted','考虑概率')].map((n,i)=>`<button data-weight6="${i}" aria-pressed="${i===+s.weighted}">${n}</button>`).join('')}</div>
 <div class="legend6"><span>${t('経済圏を選択','Select a sphere','选择经济圈')}</span><span>${t('累計現在価値','Total PV','累计现值')}</span><span>${t('単体比','vs Asset','与建筑比')}</span></div>
 <div id="rows6">${chart6(rows)}</div>
 <p>${t('線は対数目盛。一区間で10倍。倍率は丸める前の金額から計算。','Log scale. One interval equals 10×. Ratios use unrounded values.','对数标尺，每格为十倍。倍数按未舍入金额计算。')}</p></div></div>
 <div class="why6">${caption6(rows)}</div>
 <aside class="coda6">${coda6()}</aside>
 <div class="adjust6"><div id="knobs6">${knobs6()}</div><button class="line" data-reset6>${t('初期値に戻す','Reset','重置')}</button></div>
 <details class="key6"><summary>${t('数字の読み方と、試算の前提','How to read the model','如何解读假设与数字')}</summary>
 ${pText(
 ['建築だけの世界と、そこから生まれた活動が文明にまで届く世界を、同じ年数で比べる。五段階は同時に始まると仮定し、過去の何千年分も足していない。','Each scenario starts today and runs over the same horizon. All included activities begin together. No past centuries are added.','各情境从今天同时开始，期限相同，不累加过去数千年。'],
 ['各段階の年額は、追加件数 × 一件あたりの純増価値。架空の件数と単価は、初期設定で桁の違いが見えるように選んだ。実際に一段ごとに十倍になる根拠はない。','Each annual addition is extra events times net benefit per event. The fictional inputs were chosen to show orders of magnitude. No evidence of a tenfold rule is implied.','年增量为新增次数乘以每次净增价值。虚构数据为展示量级而设，没有逐层十倍的实证依据。'],
 ['その場所がなければ起こらなかったことだけを拾う。費用、ほかの場所からの移転、近隣の負担、既出の便益は控除済みとした。建設費は過去に支払い済みとし、今後の年末の純増分だけを割り引く。','Assume costs, displacement, local burdens and overlaps are removed. Construction is sunk. Discount only future, additional year-end benefits relative to a world without the site.','假定已扣除成本、转移、社区负担及重复收益。建造费已支出，只折现未来每年末相对该地不存在时的净增量。'],
 ['確率を加味する場合、次の段階へ進む条件付き確率を順に60%、25%、10%、1%と仮定。各段階の到達確率は100%、60%、15%、1.5%、0.015%。各純増分にだけ、その確率を掛ける。','Assume successive conditional chances of 60%, 25%, 10% and 1%. Weight only each new increment by its own reach probability of 100%, 60%, 15%, 1.5% or 0.015%.','逐层条件概率设为60%、25%、10%、1%，各增量只乘自身累计到达概率100%、60%、15%、1.5%、0.015%。'],
 ['運営者が受け取る割合は順に50%、10%、2%、0.5%、0%と仮定。各段階の取り分を合計したものが Captured ALTV。これは Gross ALTV に含まれる。＋n桁は建築単体の10のn乗倍以上、次の桁未満を表す。','The operator retains 50%, 10%, 2%, 0.5% and 0% of successive increments. Their sum is Captured ALTV, included in Gross ALTV. Orders count full powers of ten relative to the asset alone.','运营方依次保留各层增量的50%、10%、2%、0.5%、0%。合计为 Captured ALTV，包含于 Gross ALTV。数量级为相对建筑本身的完整十次幂数。'])}
 </details></section>`
}
function paint6(sliding=false){
 const s=scene6,rows=model6(s)
 for(const b of page.querySelectorAll('[data-case6]'))b.setAttribute('aria-pressed',+b.dataset.case6===s.place)
 for(const b of page.querySelectorAll('[data-weight6]'))b.setAttribute('aria-pressed',+b.dataset.weight6===+s.weighted)
 const active=document.activeElement?.dataset.sphere
 $('#rows6').innerHTML=chart6(rows)
 if(active!==undefined)page.querySelector('[data-sphere="'+active+'"]').focus({preventScroll:true})
 $('#print6').innerHTML=print6(rows)
 $('.why6').innerHTML=caption6(rows)
 $('.coda6').textContent=coda6()
 typeset($("#altv-scale"))
 if(!sliding)$('#knobs6').innerHTML=knobs6()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('#altv-scale button')
 if(!b)return
 const d=b.dataset
 if('case6'in d){scene6.place=+d.case6;score.route(routeId())}
 if('weight6'in d)scene6.weighted=!!+d.weight6
 if('sphere'in d)scene6.level=+d.sphere
 if('reset6'in d)scene6=seed6(scene6.place)
 paint6()
})
document.addEventListener('input',e=>{
 const u=e.target,k=u.dataset.k6
 if(!k)return
 if(k==='volume')scene6.volume[scene6.place][scene6.level]=+u.value
 else scene6[k]=+u.value
 u.previousElementSibling.textContent=u.value+u.dataset.u6
 paint6(true)
})
