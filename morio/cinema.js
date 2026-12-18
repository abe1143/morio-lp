// THE STUMP. The long film is only requested in response to a viewer's action.
const playGlyph = '<svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18"><path fill="currentColor" d="M2 1L15 9L2 17Z"/></svg>'
function watchFilm21(){
 return `<button class="screen21" type="button" data-screen21 aria-haspopup="dialog" aria-controls="cinema21" aria-label="${t('THE STUMP を再生','Play THE STUMP','播放 THE STUMP')}"><span lang="en">The Stump</span>${playGlyph}</button>`
}
function attachPassage(){
 const v=page.querySelector('.ms-open video')
 if(!v||gentle7.matches||navigator.connection?.saveData)return
 let observer=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting||document.hidden||document.querySelector('#cinema21[open]'))v.pause()
  else if(!v.ended){
   if(!v.hasAttribute('src'))v.src='media/passage.mp4'
   v.muted=true
   v.play().catch(()=>{})
  }
 })
 observer.observe(v)
 stop7=()=>{
  observer.disconnect()
  v.pause()
  v.removeAttribute('src')
  v.load()
  stop7=null
 }
}
function showCinema21(){
 const box=document.querySelector('#cinema21')
 if(box.open)return
 const ambient=page.querySelector('.hero video')
 const resume=ambient&&!ambient.paused
 const close=t('閉じる','Close','关闭')
 box.innerHTML=`<button class="cin-exit" data-close aria-label="${close}" autofocus><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1L15 15M15 1L1 15" stroke="currentColor"/></svg></button>
 <video controls playsinline preload="none" disablepictureinpicture aria-label="THE STUMP — ${t('東京に、千年建築を。','A building for a thousand years, in Tokyo.','在东京，建一座千年建筑。')}"></video>
 <div class="cin-note" aria-live="polite" hidden></div>
 <div class="cin-after" hidden><p aria-live="polite"></p><button data-again aria-label="${t('もう一度再生','Replay','重新播放')}">${playGlyph}</button></div>`
 const movie=box.querySelector('video'),note=box.querySelector('.cin-note'),after=box.querySelector('.cin-after')
 box.showModal()
 ambient?.pause()
 score.screening(true)
 const report=()=>{
  if(!box.open||!movie.isConnected)return
  note.innerHTML=`<a class="line" href="media/the-stump.mp4" target="_blank" rel="noopener">${t('映像を別画面で開く','Open film in a new tab','在新窗口播放')}</a>`
  note.hidden=false
 }
 function start(){
  movie.controls=true
  after.hidden=true
  note.hidden=true
  movie.play().catch(e=>{
   if(e.name==='NotAllowedError'){
    note.textContent=t('再生ボタンを押してください。','Press play to start.','请按播放键。')
    note.hidden=false
   }else if(e.name!=='AbortError')report()
  })
 }
 movie.onplaying=()=>{note.hidden=true;after.hidden=true}
 movie.onended=()=>{
  movie.controls=false
  after.hidden=false
  after.querySelector('p').textContent=t('千年後、ここで待ち合わせよう。','A thousand years from now, meet me here.','千年以后，我们在这里见。')
  after.querySelector('button').focus({preventScroll:true})
 }
 movie.onerror=report
 after.querySelector('button').onclick=()=>{movie.currentTime=0;start()}
 movie.src='media/the-stump.mp4'
 start()
 const hide=()=>{if(document.hidden)movie.pause()}
 document.addEventListener('visibilitychange',hide)
 box.onclose=()=>{
  movie.pause()
  movie.onerror=null
  movie.removeAttribute('src')
  movie.load()
  box.replaceChildren()
  document.removeEventListener('visibilitychange',hide)
  score.screening(false)
  if(resume&&ambient.isConnected&&!document.hidden&&ambient.getBoundingClientRect().bottom>0)ambient.play().catch(()=>{})
  box.onclose=null
 }
}

