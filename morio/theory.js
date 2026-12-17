// Independent essays. The 2017 manuscript is loaded separately and remains read-only.
const folios=()=>[
 ['message','Message','Natsuhiko Morita'],
 ['manifesto','Manifesto',t('不動産イノベーション宣言','The original declaration, 2017','不动产创新宣言')],
 ['approach','The Essence of Producing',t('プロデュースの本質','On the work of a producer','策划的本质')],
 ['altv','ALTV','Asset Lifetime Value'],
 ['kiyomizu','Kiyomizu',t('清水寺の家賃は、誰が受け取るのか。','Who collects the rent on Kiyomizu?','谁在收取清水寺的租金？')],
 ['the-stump','The Stump',t('東京構想','Tokyo study','东京构想')],
]
const giza=(fast=false)=>`<img src="media/plate-giza.webp" width="1672" height="941" class="giza" alt="${t('砂漠に立つピラミッドのイメージ','A pyramid in the desert, an imagined view','沙漠中的金字塔意象')}" ${fast?'fetchpriority="high"':'loading="lazy"'}>`
function philosophy(){
 return `<section id="philosophy" class="dark">
 <div class="index5"><div><span class="eyebrow">Philosophy</span>
 <h2>Real estate is<br>my medium.<br>Time is<br>my canvas.</h2></div>
 <nav aria-label="Philosophy">${folios().map(([id,en,local])=>`<a href="#${id}"><span>${en}</span><small>${local}</small></a>`).join('')}</nav></div>
 <a class="inv5" href="#altv">${giza()}<div><span class="eyebrow">Asset Lifetime Value</span><h2>ALTV</h2><span class="line">${t('論考を読む','Read the essay','阅读文章')}</span></div></a></section>`
}
function journey(id){
 const [target,name,sub]=folios().find(([slug])=>slug===id)
 return `<nav class="turn5"><a href="#philosophy" class="line">Philosophy</a><a href="#${target}"><span class="eyebrow">Next</span><strong>${name}</strong><small>${sub}</small></a></nav>`
}
function approach(){
 return `<article class="essence5">
 <div class="front5"><div><span class="eyebrow">Philosophy</span><h1>The Essence<br>of Producing</h1></div>${picture('plate-tree',t('部屋を横切るひとりの人','A figure crossing the room','走过房间的人'),true)}</div>
 <section class="prose5">
${pText(
 ["神宮前の土地を見ていて、いちばん欲しかったのは、隣の公園の木だった。", "Of everything I could see from the plot in Jingumae, what I wanted most was a tree in the park next door.", "看神宫前这块地时，我最想要的是隔壁公园里的一棵树。"],
 ["二階のソファに座ると、ちょうど目の高さに枝がくるようにしたい。そのために、どこに床を張るか。", "I wanted the branches at eye level when I sat on the sofa upstairs. That gave us a starting point for the height of the floor.", "我想坐在二楼的沙发上，视线正好落在树枝上。楼板的位置，便从这里开始考虑。"])}
 </section>
 <a class="land5" href="#jingumae-4">${picture('park','Jingumae 4')}<span class="eyebrow">Jingumae 4 &nbsp; / &nbsp; ${projectStatus(works[0])}</span></a>
 <section class="prose5">${pText(
 ["床を上げると、上の階の天井が低くなる。一層減らせば話は早い。その分の売上を事業計画から消せるかどうかは、僕が引き受ける話だ。", "Raise that floor and you take height away from the rooms above. Dropping a storey would settle it. I have to decide whether the project can carry the loss of that income.", "抬高楼板，上层的净高就会减少。少建一层，问题便解决了。能不能从项目预算里划掉这一层的收入，由我来承担。"],
 ["僕にとって、あの木をどうしても手に入れたいと思うことと、収支を合わせることは、ひとつの仕事だ。", "For me, finding a way to have that tree and making the figures work are the same job.", "对我来说，想方设法把那棵树留在眼前，和把账算平，是同一件事。"])}</section>${journey('altv')}</article>`
}
const initial5={years:20,rate:4,repeat:50,share:20}
let vars5={...initial5}
function economic5({years,rate,repeat,share}){
 const p=.6*repeat/100
 let base=-1000,reach=0
 for(let year=1;year<=years;year++){
  const discount=(1+rate/100)**(-year)
  base+=60*discount
  if(year>=4)reach+=p*240*discount
 }
 return {p,base,reach,gross:base+reach,captured:base+reach*share/100}
}
function sliders5(){
 const rows=[
 ['years',t('期間','Horizon','期间'),5,50,1,t('年',' yr','年')],
 ['rate',t('年割引率','Annual discount rate','年折现率'),0,10,.5,'%'],
 ['repeat',t('認知を得た後、定着する確率','Chance of lasting once known','获得认知后延续的概率'),0,100,5,'%'],
 ['share',t('波及分のうち主催者が受け取る割合','Organiser’s share of spillovers','主办方获得的外溢收益比例'),0,100,5,'%']]
 return rows.map(([id,label,min,max,step,unit])=>`<div><label for="s-${id}">${label} <output id="o-${id}" for="s-${id}">${vars5[id]}${unit}</output></label><input id="s-${id}" data-param="${id}" data-unit="${unit}" type="range" min="${min}" max="${max}" step="${step}" value="${vars5[id]}"></div>`).join('')
}
function numbers5(){
 const {p,gross,captured}=economic5(vars5)
 const amount=v=>(Math.round(v)<0?'−':'')+Math.abs(Math.round(v)).toLocaleString('en-US')
 return `<div><span>Gross ALTV</span><strong>${amount(gross)}</strong></div><div><span>Captured ALTV</span><strong>${amount(captured)}</strong></div>
 <small>${t('期待現在価値　／　万円','Expected present value · JPY 10,000s','预期现值　／　万日元')}</small><p class="chance14">${t('展覧会が定着する確率','Probability the show takes root','展览持续举办的概率')} <b>${Math.round(p*100)}%</b></p>
 <p>${gross<0?t('この条件では、社会全体でも追加費用をまかなえない。','Even the wider gains fall short of the additional costs.','在这些条件下，社会整体的收益仍不足以弥补追加成本。'):captured<0?t('街全体ではプラスでも、主催者には持ち出しが残る。','The wider gain is positive, yet the organiser still bears a loss.','整体价值为正，主办方却依然亏损。'):t('波及分の配分だけを変えてみる。街全体の価値は変わらず、主催者の取り分が動く。','Change only the share. The organiser’s return moves while the total stays the same.','只改变分配比例，整体价值保持不变，主办方的收益随之改变。')}</p>`
}
function experiment5(){
 return `<section class="test5">
 <div class="test-intro"><span class="eyebrow">A thought experiment</span>
 <h2 class="serif">${t('一階を貸すか、展覧会を開くか。','A tenant or an exhibition?','一楼出租，还是办展？')}</h2>
 <p>${t('一階をそのまま貸す案と、建物のオーナーが展覧会を開く案を比べる。展示に合わせて壁と照明をつくり直す。最初に余計にかかるのは、1,000万円。','Compare an ordinary lease with an owner-run exhibition space. Rebuilding the walls and lighting costs an extra ¥10 million up front.','将普通出租与业主自行办展的方案做比较。改造墙面和照明，需先多投入1,000万日元。')}</p>
 <p>${t('通常の賃料を手放しても、経費を引いた手元には毎年60万円多く残るとする。もし展覧会が街の恒例行事になれば、4年目から、作家や近隣の店にも合わせて年240万円の純益が新たに生まれる。','Suppose the owner earns ¥600,000 more each year after costs and forgone rent. If the show becomes an annual fixture, artists and local shops together earn an extra ¥2.4 million net per year from year four, before sharing proceeds.','假设扣除运营费用和放弃的租金后，业主每年多得60万日元。若展览成为当地惯例，自第四年起，艺术家和周边商家合计每年新增240万日元净收益，尚未分成。')}</p>
 <p>${t('3年目までに展覧会が知られる確率は60％と仮定。開催が定着する確率と、主催者が受け取る割合は下で調整できる。','Put the chance of recognition by year three at 60%. Change the odds of becoming a fixture and the share returned to the organiser. Whose balance changes?','假设第三年末展览获得认知的概率为60%。改变此后持续举办的概率和主办方分成，谁的收支发生变化？')}</p>
 </div>
 <div class="desk5"><div class="params5">${sliders5()}<button class="line" data-restart>${t('初期値に戻す','Reset','重置')}</button></div>
 <div class="numbers5" aria-live="polite" aria-atomic="true">${numbers5()}</div></div>
 <p class="fine5">${t('架空の比較例。全額を年末に計上し、初期費用は開始時に控除。実在する計画の実績や予測は含みません。','Fictional example. Annual amounts at year-end, initial outlay at inception. No project data or forecasts.','假设案例。各年收支按年末计，初始费用在期初扣除。并非实际项目业绩或预测。')}</p>
 <details class="math5"><summary>${t('計算の前提と式','Model and assumptions','计算方法与假设')}</summary>
 <p>${t('期間を T 年、一定の年割引率を r、認知後の定着確率を q、主催者の分配率を s とする。率は小数で表す。定着確率 p = 0.60 × q。以下の単位は万円。','T is the number of years, r the annual discount rate, q the probability of persistence given recognition, and s the organiser’s share. Rates are decimals. The joint probability p = 0.60 × q. Units are tens of thousands of yen.','T 为年数，r 为年折现率，q 为获得认知后持续举办的条件概率，s 为主办方分成比例。概率、比率以小数表示。持续举办的概率 p = 0.60 × q。单位为万日元。')}</p>
 <div class="equation5">B = −1,000 + ∑<sub>t=1…T</sub> 60 / (1 + r)<sup>t</sup><br>E = ∑<sub>t=4…T</sub> 240p / (1 + r)<sup>t</sup><br>Gross ALTV = B + E<br>Captured ALTV = B + sE</div>
 <p>${t('B は主催者の直接分、E は分配前の波及分。分配は当事者間の移転として扱い、総額には加えない。初期費用はどちらの指標でも一度だけ引く。年ごとの純増額は一定とし、期間末の売却や残存価値は置かない。','B is the direct increment and E the spillover before sharing. The split transfers value between parties. It creates no additional total. Each measure deducts the initial outlay once. Annual increments are flat with no terminal sale or residual value.','B 为直接增量，E 为分成前的外溢价值。分成只改变分配，不增加总额。两项指标各扣除一次初始投入。年度净增量固定，期末无出售或残值。')}</p>
 <p>${t('この例では、他店から移っただけの利益や、周辺に生じる負担はすでに除いたと仮定した。現実には、その切り分けがいちばん難しい。分配の条件自体が参加者の意欲を変える場合も、別に検証する必要がある。','The example assumes displaced business and local costs have already been removed. In practice this is the hardest step. The terms of sharing may themselves change participation, an effect to test separately.','假设已扣除从别处转移的利润及周边负担。实际操作中，区分这些因素最难。分成条件也可能影响参与意愿，需要另行验证。')}</p></details>
 <details class="math5"><summary>${t('五つの経済圏へ広げると','Extending the model to five spheres','扩展至五个经济圈')}</summary>
 <div class="equation5">ALTV(T) = ∑<sub>t=0…T</sub> D(t) × ∑<sub>i=1…5</sub> p(i,t) × E[ΔV(i,t) | ${t('到達','reached','达到')}]</div>
 <p>${t('各年の五つの経済圏について、その年にその段階へ到達している確率 p と、到達した場合の純増分の期待値を掛ける。各年の合計を割引係数 D で現在価値に換算し、初期費用を含む全期間で足し合わせる。','For each year and sphere, multiply the probability of having reached it by the expected net increment conditional on reaching it. Apply the discount factor D to each year and sum from the initial outlay through year T.','对各年、各经济圈，将该年已达到这个阶段的概率与达到条件下的预期净增量相乘。以折现系数 D 折算为现值，从初始投入到第 T 年累加。')}</p>
 <p>${t('上の例で数えたのは直接分と文化活動からの波及分だけだ。名前が知られただけの段階には金額を置かず、都市や文明への寄与も算入していない。同じ収益を別の段階でも数えないよう、一つずつ帰属先を決める。','The example counts direct and cultural gains only. Recognition carries no separate cash flow here, and no city or civilisation effects are assumed. Assign each gain to one sphere to prevent double counting.','上例只计入直接价值及文化活动的外溢价值。知名度不另计收益，城市和文明的贡献也未计入。每笔增量只归入一个阶段，避免重复计算。')}</p></details></section>`
}
function refresh5(){
 for(const el of page.querySelectorAll('[data-param]')){
  const key=el.dataset.param
  el.value=vars5[key]
  const value=vars5[key]+el.dataset.unit
  $('#o-'+key).textContent=value
  el.setAttribute('aria-valuetext',value)
 }
 $('.numbers5').innerHTML=numbers5()
 typeset($(".numbers5"))
}
document.addEventListener('input',e=>{
 const k=e.target.dataset.param
 if(!k||!(k in initial5))return
 vars5[k]=Number(e.target.value);refresh5()
})
document.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 if(btn.hasAttribute('data-restart')){vars5={...initial5};refresh5()}
 if(btn.hasAttribute('data-begin'))$('#al-opening').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
})

function altv(){
 return `<article class="a5">
 <section class="hero desert5">${giza(true)}<div class="mast5"><h1>ALTV</h1><span>Asset Lifetime Value</span></div>

 <div class="foot5">${link('altv-scale',t('試算へ','Simulation','模拟'))}<button class="line" data-begin>${t('本文へ','Read','阅读')}</button></div></section>
 <section id="al-opening" class="prose5">
 <span class="eyebrow">Giza　/　Tokyo</span>${pText(
 ["東京の映画館で、ギザのピラミッドを観る。チケット代のうち、ギザに届くお金はいくらあるだろう。", "I buy a ticket in Tokyo to see a film about the pyramids. How much of that money reaches Giza?", "在东京买票看一部关于金字塔的电影，票款中有多少会流到吉萨？"],
 ["仮に一円も届かないとして、あの建築が映画に何の価値ももたらさなかったとは考えにくい。", "Even if not a single yen gets there, I find it hard to argue that the architecture contributed nothing to the film.", "即使一分钱也没到吉萨，也很难说这座建筑对电影毫无贡献。"])}
 </section>
 <section class="definition5"><div><span class="eyebrow">Asset Lifetime Value</span><h2 class="serif">${t('建築の生涯価値','The life of a building','建筑的终身价值')}</h2></div>
 <div>${pText(
 ["ある建築が生涯に生み出す価値を考えるとき、僕は敷地の外まで含めたい。これをALTVと呼んでいる。", "When I add up the value a building creates over its lifetime, I want to include what happens beyond its boundaries. I call that sum ALTV.", "计算一座建筑一生创造的价值时，我想把用地之外发生的事也算进去。我称之为 ALTV。"],
 ["映画なら、チケット代の全額を足すわけにはいかない。ピラミッドがなくても別の映画を観たかもしれない。勘定に入れるのは、それでも残る差額だ。", "I cannot count the entire ticket. I might have gone to another film. What interests me is the difference that remains after allowing for that alternative.", "电影票不能全额计入。没有金字塔，我可能会去看另一部电影。真正要算的是两者之间的差额。"])}</div></section>
 ${test6()}
 <section class="prose5 related14"><span class="eyebrow">Journal　/　Kyoto</span>
 ${link('kiyomizu',t('清水寺の家賃は、誰が受け取るのか。','Who collects the rent on Kiyomizu?','谁在收取清水寺的租金？'))}</section>
 <figure class="vista5">${picture('plate-kiyomizu',t('霧に立つ清水の舞台','The stage in the mist','雾中的清水舞台'))}</figure>
 <section class="prose5"><span class="eyebrow">Creation &amp; capture</span>
${pText(
 ["事業収支と並べて、もう一枚、街の側から見た収支をつくる。", "I keep two figures for each project. They describe the same activity from different points of view.", "我用两个数字，从不同角度观察同一项目。"],
 ["Gross ALTV は、その建築がなかった場合に比べて社会全体で増えた分。よそから移っただけの売上や、近隣が負担した費用は差し引く。", "Gross ALTV is the net gain to society compared with a world without the building. It excludes displaced sales and deducts costs borne by neighbours.", "Gross ALTV 是与没有这座建筑相比，社会整体增加的净价值。转移来的销售额和邻里承担的成本均须扣除。"],
 ["Captured ALTV は、そのうち事業者の手元に残る分。次の一棟をつくれるだけの資金が残るなら、僕は街に多く残る案を選びたい。", "Captured ALTV is the part the developer retains. As long as there is enough to build again, I would choose the scheme with the higher Gross ALTV.", "Captured ALTV 是其中由开发者获得的部分。只要资金足够再建一栋，我愿意选择 Gross ALTV 较高的方案。"])}</section>
 ${experiment5()}
 <section class="prose5 end5"><span class="eyebrow">A working theory</span>
 ${pText(
 ["竣工後に家賃が一割上がった。同じ時期に隣も一割上がっていたら、うちの石の選び方がよかったとはまだ言えない。", "Suppose our rents rise ten per cent after completion. If rents next door rose by as much, it is too early to give the credit to our choice of stone.", "假设竣工后租金上涨了一成。如果隔壁同期也涨了一成，还不能说是我们选对了石材。"],
 ["何と比べるかは、着工前に決めておきたい。出来上がったものに惚れ込んでしまうと、僕はきっと、都合のいい相手を選ぶ。", "I want to choose the comparison before we break ground. Once I have fallen for the finished building, I know how tempted I will be to pick a flattering one.", "我想在动工前就选定比较对象。等到爱上了建成的房子，我多半会挑一个对自己有利的例子。"])}<small>${t('ALTVはMORIOの仮説です。試算には仮定の数値を使用しています。','ALTV is a hypothesis proposed by MORIO. All calculations use illustrative figures.','ALTV 是 MORIO 提出的假设。测算采用假设数值。')}</small></section>
 ${journey('the-stump')}</article>`
}
