const works=[
 {id:'project-01',title:'PROJECT 01',cover:'park',nextImage:'salontree',
 photos:['fold','park','salontree','theater','greenwall'],
 captions:['Façade at dusk','Grand Salon','Park light','Private cinema','Garden bar'],
 lead:['窓と同じ高さに、木の枝がある。','At eye level with the trees.','窗前的树枝与视线齐平。'],
 story:['公園に面した吹抜けのサロン。','A double-height salon overlooking the park.','面向公园的双层挑空客厅。'],
 note:['地下のシアターとバー','Cinema and bar, basement level','地下影院与酒吧']},
 {id:'project-02',title:'PROJECT 02',cover:'section',nextImage:'lower',
 photos:['section','lower','mezzanine','shop','salon','roof','vertical','evening'],
 captions:['Showroom study','B2 · Shell','B1 · Plan','1F · Shell','2F · Grand Salon','Roof Garden','Façade','Grand Salon at night'],
 lead:['地下へ続く庭。','A garden below the street.','通往地下的花园。'],
 story:["通りから地下二階まで、吹抜けに沿って続くショールーム。", "A showroom spanning three levels, from the street down to B2.", "沿挑空空间从街面延伸至地下二层的展厅。"],
 note:["二階のサロンと屋上庭園", "Second-floor salon and roof garden", "二层客厅与屋顶花园"]},
 {id:'project-03',title:'PROJECT 03',study:true,cover:'arch-window',nextImage:'gallery-light',
 photos:['arch-window','gallery-light','cinema','above'],
 captions:['A pair of arches','Double-height living','Screening at home','The view from the bath'],
 lead:["全戸ペントハウス。", "A penthouse on every floor.", "每一户都是顶层公寓。"],
 story:["アーチの窓ひとつが、一戸のリビングにあたる。", "Each arched window frames the living room of a single home.", "每一扇拱窗对应一户的客厅。"],
 note:["浴室から見下ろすリビング", "The living room seen from the bath", "从浴室俯瞰客厅"]},
 {id:'project-04',title:'PROJECT 04',cover:'arcway',nextImage:'counter',
 photos:['corridor','lounge','twilight','counter','quiet'],
 captions:['Corridor','Entrance lounge','Grand salon','Kitchen','Bedroom']}
]
const essays=[
 {id:'height',tag:'Architecture',img:'plate-height',work:1,title:'The Missing Metre',
 body:[
 ["天井を一メートル高くしたい。設計図にそう書くのは簡単で、僕の仕事は、その一メートルをいくらで買うかを決めることだ。", "It takes a moment to draw a ceiling a metre higher. My job is to decide how much I am prepared to pay for that metre.", "把图纸上的天花板抬高一米很容易。我的工作，是决定愿意为这一米付多少钱。"],
 ["建物の高さが決まっていると、一階分を丸ごと諦めることだってある。失う賃料はすぐに計算できる。", "With a fixed height limit, that can cost us an entire floor. The rent we give up is easy enough to calculate.", "建筑限高时，可能要为此舍弃整整一层。少收多少租金，一算便知。"],
 ["厄介なのは、その部屋を一度見てしまうと、ほかを借りる気がしなくなるような、あの感じだ。これがいくらかは、竣工前に僕が決めるしかない。", "The awkward part is pricing the feeling you get when you walk into a room and lose all interest in renting anywhere else. I have to put a figure on it before the room exists.", "难的是给另一种感受定价。有的房间看过一次，就再也不想租别处了。房子还没建好，我就得为这种感受开个价。"]]},
 {id:'sculpture',tag:'Art',img:'plate-sculpture',work:-1,title:'Approaching Sculpture',
 body:[
 ["彫刻を置く場所を決めるとき、玄関まで戻ってみる。", "When choosing a place for a sculpture I walk back to the front door.", "决定雕塑放在哪里时，我会走回玄关。"],
 ["回廊の突き当たりに置けば、入った瞬間に全身が見える。少し横にずらすと、手前の柱で半分ほど隠れる。僕はたいてい、そっちのほうが好きだ。", "At the end of a gallery the whole figure is visible the instant the door opens. Move it a little to one side and a column hides half of it. I usually prefer it there.", "摆在回廊尽头，开门就能看见全貌。往旁边挪一点，柱子遮住了一半。我通常更喜欢后者。"],
 ["家に帰るたび、ほんの数歩のあいだに彫刻がこちらを向く。", "On the short walk in, the figure turns to face you. It happens every evening, on your way home.", "每天回家，短短几步之间，雕塑便转过身来，面向自己。"]]},
 {id:'listening',tag:'Music',img:'plate-listening',work:0,title:'After the Bass Note',
 body:[
 ["オーディオの試聴に、キッチンの隅が案外いい。", "A good place to audition a sound system is the far corner of the kitchen.", "试听音响，厨房角落倒是个好地方。"],
 ["ソファで聴いていたベースが、グラスを取りに立った途端にすっと消えることがある。逆に、そこだけやけに鳴る部屋もある。", "Sometimes the bass I could hear from the sofa drops away as I get up for a glass. In other rooms the kitchen gets all of it.", "有时坐在沙发上听得清清楚楚的贝斯，起身去拿杯子就消失了。有的房间却偏偏只有那里低音特别重。"],
 ["一曲を最初から最後まで、スピーカーの正面に座って聴く。家でそんな時間が一日にどれくらいあるだろう。", "How much of the day do I spend sitting exactly between two speakers, listening to a record from beginning to end?", "在家里，一天有多少时间会正对着两只音箱，把一首曲子从头听到尾？"],
 ["料理をしながら、人と喋りながら、何時間もかけていたい。", "I want to leave it playing for hours while I cook and talk to friends.", "我想一边做饭，一边聊天，让音乐一直放上几个小时。"]]}
]
