// Keep authored Japanese line breaks without changing the translated copy.
function phrase33(ja,en,zh){
 if(language!==0)return t('',en,zh)
 return ja.split('\n').map(line=>line.split('|').map(s=>`<span class="phrase14">${s}</span>`).join('')).join('<br>')
}
function producing20(){
 return `<article class="edition33 produce33">
  <section class="pair33 first33">
   <div>
    <h1 lang="en">MORIO<br>Producing</h1>
    <p class="lead33">${t('相場の外へ。','Beyond the going rate.','超越市场行情。')}</p>
    <p>${phrase33('プロデュースとは、|情報の編集である。','Producing is the art of editing information.','策划的本质，是对信息的编辑。')}</p>
    <p>${phrase33('東京にひと月滞在する|世界の超富裕層は、|住まいにいくら支払っているのか。','What do the world’s wealthiest travellers spend on a place to live for a month in Tokyo?','全球超高净值人士在东京住一个月，愿意为住所支付多少费用？')}</p>
    <p>${phrase33('私たちが最初に調べるのは、|五つ星ホテルのスイートの|宿泊料金です。','We start with the rate for a suite at a five-star hotel.','我们首先查的是五星级酒店的套房价格。')}</p>
   </div>
   ${picture('plate-tree',t('公園の木を望む大きな窓','A window framing a tree in the park','窗外的公园树木'),true)}
  </section>
  <section class="ny33">
   <div class="mast33" lang="en"><h2>New York</h2><span>14 ft &nbsp; / &nbsp; 4.27 m</span></div>
      <figure>
        <picture>
          <source media="(max-width: 680px)" srcset="media/steinway-ph82-tall.jpg" width="2000" height="2998">
          <img src="media/steinway-ph82.jpg" width="2000" height="1334" alt="${t(["スタインウェイ・タワー、ペントハウス82。天井まで続く窓とソファ越しにセントラルパークを望むリビング", "A view across the seating area to the full-height windows of the Great Room in Penthouse 82, Steinway Tower", "施坦威大厦82号顶层住宅，客厅沙发与通高落地窗"])}" loading="lazy" decoding="async">
        </picture>
        <figcaption lang="en"><a href="https://111w57.com/availability/penthouse-82/" target="_blank" rel="noopener noreferrer">111 West 57th Street · Penthouse 82</a><small>Source · 111 West 57th Street</small></figcaption>
      </figure>
   <div class="question33">
    <p>${phrase33('スタインウェイ・タワー。|このリビングの天井高は約4.27m。','The Great Room in this Steinway Tower penthouse has a ceiling height of 14 feet.','施坦威大厦。这间客厅的净高约为4.27米。')}</p>
    <p class="lead33">${phrase33('この空間を日常とする人に、|東京では何を用意するか。','For someone who lives like this at home, what would we offer in Tokyo?','当这样的空间已是日常，到了东京，我们能为他准备什么？')}</p>
   </div>
  </section>
  <section class="pair33 tokyo33">
   <div>
    <h2 lang="en">Tokyo</h2>
    <p class="lead33">${phrase33('「金曜、六人来るよ」','“Six guests on Friday.”','“周五有六位朋友来。”')}</p>
    <p>${phrase33('コンシェルジュにそう伝える。|いつものシェフを呼んで、|食事のあとは、|好きなレコードをかける。','A word to the concierge brings your favourite chef to the kitchen. After dinner, you put on a record.','跟礼宾说一声，请熟悉的厨师来掌勺。晚饭后，放一张喜欢的唱片。')}</p>
    <p>${phrase33('誰を招いたか、何時に帰ったか。|それを知るのは、|この家にいた人だけでいい。','Who came to dinner and when they left is nobody’s business but yours.','谁来了，几点离开，只有屋里的人知道就好。')}</p>
   </div>
   ${picture('counter',t('食卓と石のアイランドキッチン','Dining table and stone kitchen island','餐桌与石材厨房岛台'))}
  </section>
  <section class="night33">
   <div>
    <h2 lang="en">Convergence</h2>
    <p class="lead33">${phrase33('最上階の一戸だけに|許されていた空間を、全戸に。','Give every home the space once reserved for the penthouse.','让每一户都拥有曾经只属于顶层住宅的空间。')}</p>
    <p>${phrase33('建築、インテリア、アート、|ホスピタリティ。|そのすべてを、|一人の顧客のために編集する。','We bring architecture, interiors, art and hospitality together around one person.','建筑、室内、艺术与待客之道。围绕一位住客，重新编排这一切。')}</p>
    <p>${phrase33('ある地点を境に、競合が変わる。\nその人が東京でいつも泊まる、|五つ星ホテルのスイートになる。','At some point, the competition changes. It becomes the suite our guest always books in Tokyo.','到了某个时刻，竞争对手变了。它成了这位客人每次来东京都会预订的五星级酒店套房。')}</p>
   </div>
  </section>
  <section class="coda33">
   <p class="lead33">${phrase33('それが、相場の外へ出る|ということです。','That is what it means to move beyond the going rate.','这就是我们所说的超越市场行情。')}</p>
   <p>${phrase33('MORIOは、デベロッパーや|土地オーナーとともに、|その土地でしか実現できない|一棟を企画し、|生涯にわたる収益の最大化を|目指します。','We work with developers and landowners to conceive a building particular to its site and maximise the income it earns over its lifetime.','MORIO 与开发商和土地业主一起，为这一方土地策划独有的建筑，力求实现其终身收益最大化。')}</p>
   ${link('contact','Discuss a Project')}
  </section>
  <nav class="turn5" lang="en">${link('philosophy','Philosophy')}<a href="#economics"><span class="eyebrow">Next</span><strong>The Economics<br>of Beauty</strong></a></nav>
 </article>`
}
