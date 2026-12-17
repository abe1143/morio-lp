// Signed Japanese text. The bars mark optional typographic breaks only.
const producerLetter = {
 title: '時を超える、|マスターピースの創造へ',
 paragraphs: [
  '人類は文明の黎明以来、|ピラミッド、|万里の長城、|ノートルダム大聖堂、|法隆寺といった、|時を超えて輝き続ける|金字塔を生み出してきました。',
  'その荘厳な存在を前に、|私たちは言葉を失い、|畏敬の念を抱きます。',
  'それらは、|国家や民族の|アイデンティティを形づくり、|文化や思想の礎となってきました。',
  '翻って、二十世紀以降、|スクラップ＆ビルドを|前提とする|刹那的な価値観のもとで、|私たちは多くのものを|つくり、壊してきました。',
  '私たちの時代に生み出したものは|一体何が残るのか。',
  '私は、遥かな未来にも|魂の痕跡が残るものにこそ、|真にサステナブルな創造の|答えがあると確信しています。',
  'それは、エモーショナルで|タイムレスな、|唯一のアートであるはずです。',
  '私たちは感性の深淵へと向かい、\n時を超える|マスターピースを創造します。'
 ]
}
function message14(){
 const set=s=>s.split('\n').map(line=>line.split('|').map(x=>`<m-phrase class="phrase14">${x}</m-phrase>`).join('')).join('<br>')
 return `<article class="letter14" lang="ja">
 <div class="heading14"><span class="eyebrow" lang="en">Producer’s Message</span>
 <h1 class="serif">${set(producerLetter.title)}</h1></div>
 <div class="body14">${producerLetter.paragraphs.map(s=>`<p>${set(s)}</p>`).join('')}
 <div class="signed14" lang="en">${producerName}</div></div>
 </article><nav class="turn5"><a href="#producer" class="line">Producer</a><a href="#manifesto"><span class="eyebrow">2017</span><strong>Manifesto</strong><small lang="ja">不動産イノベーション宣言</small></a></nav>`
}
