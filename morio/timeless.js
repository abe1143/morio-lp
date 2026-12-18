function timeless20(){
 const details=[
 ['vein','Stone',t('石目と光','Stone in sunlight','阳光与石纹'),t('壁一面を石で張る予算がない。だったら、朝、両手をつく洗面台の一枚に、いちばん好きな石を使いたい。','If stone for a whole wall is beyond the budget, I know where I would put the single slab I love. On the basin where I rest both hands every morning.','预算不够铺满整面墙，那我愿意把最喜欢的那一块石头，留给清早双手撑着的洗面台。')],
 ['edge','Upholstery',t('布の縫い目','The seam of a cushion','坐垫的缝线'),t('シャツをきっちり着て、袖を無造作にまくる。端正な部屋に、少し座りぐせのついたソファが欲しくなるのも、たぶん同じ理由だ。','A shirt buttoned carefully, the sleeves rolled up without a thought. I think that is why I like a sofa with a slight hollow in the seat in an otherwise immaculate room.','把衬衫一丝不苟地扣好，随手挽起袖口。也许出于同一个原因，我喜欢在一间端正的屋子里放一张微微坐出凹痕的沙发。')],
 ['stair','Shadow',t('階段の陰影','A staircase in shadow','楼梯的明暗'),t('階段の照明を決める前に、いちど全部消してみる。奥の窓から差すわずかな光が、段鼻を一段ずつ拾っている。夜もこの感じが残ればいい。','Before placing a light on the stair, turn them all off. See how a little daylight from the far window finds the edge of each tread. I would keep that feeling after dark.','决定楼梯照明之前，先关掉所有的灯。远处窗户透进的一点光，把每一级台阶的边缘照亮。希望入夜以后也能留住这种感觉。')],
 ['late','Threshold',t('扉の向こう','Beyond the door','门外'),t('帰宅して扉を開けたとき、奥にもう一枚、扉が見える。ほんの少し軸をずらすと、向こうの庭が細く見えてくる。その細さを決める。','Open the front door and there is a second door beyond. Move it a little off axis and a sliver of garden appears. How wide should that sliver be?','推开家门，尽头还有一扇门。把轴线稍稍错开，庭院就露出一线。我们要决定的，是这一线有多宽。')],
 ['brush','Art',t('壁と絵','A canvas and its wall','画与墙'),t('大きな絵を掛ける壁には、何年も何も掛からないかもしれない。その白い壁のままで美しいか。図面に絵を描き込む前に考える。','The wall intended for a large painting might stand empty for years. Is it beautiful in white, all on its own? I want to know before we draw in the painting.','留给大画的墙，可能好几年都空着。只是一面白墙，也美吗？把画添进图纸之前，我想先知道答案。')]
 ]
 return `<article class="tm20"><div class="hero tm-lead">${picture('coat',t('深いオリーブのコートに革の手袋','An olive coat and leather gloves','深橄榄色外套与皮手套'),true)}
 <div class="tm-legend"><span class="rubric20">Design Notes</span><h1>Timeless<br><i>Modern</i></h1></div></div>
 <section class="tm-essay" data-print20><h2 lang="en">A Room Begins at the Cuff</h2>
 ${pText(['コートの袖から、革の手袋がのぞいている。その茶色が、あと五センチ長く見えたら、たぶん野暮ったい。','A brown leather glove shows beneath the sleeve of a coat. Another two inches of that brown and the whole thing would look wrong.','一只棕色皮手套从大衣袖口露出来。那一抹棕色再多露五厘米，恐怕就显得笨拙。'],['色見本をいくら並べても、この加減はわからない。僕が建築を考えるとき、最初に見るのは、たいてい服だ。','No arrangement of colour swatches can tell me that. When I start thinking about a building, the first thing I look at is usually a piece of clothing.','再多的色卡也说不清这个分寸。构思一座建筑时，我最先看的往往是衣服。'])}</section>
 <div class="tm-pair"><figure data-print20>${picture('roadster',t('深いグリーンのロードスター','A roadster in deep green','墨绿色敞篷跑车'))}<figcaption>Olive &amp; Tan</figcaption></figure>
 <figure data-print20>${picture('bronze',t('ブロンズの扉と引手','A bronze door and pull','青铜门与拉手'))}<figcaption>Bronze</figcaption></figure></div>
 <section class="tm-essay tm-seam" data-print20>
 ${pText(['深いグリーンのクルマに、タンの革を合わせる。幌を閉じたとき、窓越しに少しだけ見えていたタンが、幌を開けると一気に主役になる。','Pair a deep green car with tan leather. Through the glass, with the roof up, there is just a hint of tan. Fold the roof away and suddenly the tan is everything.','墨绿色的车配棕褐色皮革。合上车篷，透过玻璃只隐约看见一抹棕色。敞开车篷，棕色一下子成了主角。'],['建築にも、歩くたびに色の分量が変わる面白さがある。遠くからは暗い壁に一本、細く光る引手だけ。手を伸ばす頃、扉一枚がブロンズだったことに気づく。','Architecture has the same pleasure. The proportions change as you walk. A fine line of light on a dark wall resolves into a handle. By the time you reach for it, you realise the whole door is bronze.','建筑也有这样的乐趣。人在走，颜色的比例也在变。远看暗墙上只有拉手泛着一线光，伸手时才发现整扇门都是青铜。'],['古典的な素材を、いまの感覚で、どれだけ見せるか。僕の言う Timeless Modern は、このさじ加減に宿っている。','How much of a classic material should a contemporary eye reveal? That judgement, to me, is the heart of Timeless Modern.','用今天的眼光，让古典的材料显露多少？我所说的 Timeless Modern，就在这个分寸里。'])}</section>
 <section class="tm-book"><div class="tm-sample" id="tm-detail">
 ${details.map(([im,,alt],i)=>`<div class="${i?'':'exposed'}" aria-hidden="${i!==0}">${picture(im,alt)}</div>`).join('')}</div>
 <div class="tm-notes"><h2 lang="en">Material Studies</h2>
 <p>${t('面積を減らしてでも、本物を使う。','Less of the real thing.','面积可以减，材料要用真的。')}</p>
 <div class="tm-slips">${details.map(([im,name,alt],i)=>`<button data-stamp="${i}" aria-label="${name} · ${alt}" aria-controls="tm-detail tm-legend" aria-pressed="${i===0}">${picture(im)}</button>`).join('')}</div>
 <div id="tm-legend" aria-live="polite">${details.map(([,name,,note],i)=>`<div ${i?'hidden':''}><h3>${name}</h3><p>${note}</p></div>`).join('')}</div></div></section>
 <nav class="tm-tail">${link('collection','Collection')}${link('altv','ALTV')}</nav></article>`
}
function initTimeless20(){
 const buttons=document.querySelectorAll('[data-stamp]')
 const panels=document.querySelectorAll('.tm-sample>div')
 const legends=document.querySelectorAll('#tm-legend>div')
 buttons.forEach((b,n)=>b.addEventListener('click',()=>{
  buttons.forEach((e,i)=>{
   e.setAttribute('aria-pressed',n===i)
   panels[i].classList.toggle('exposed',n===i)
   panels[i].setAttribute('aria-hidden',n!==i)
   legends[i].hidden=n!==i
  })
 }))
}
