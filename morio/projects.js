const archive12={
 photos:['nanpeidai','street12','passing','kitchen12','table12','desk12','study12','gym12','rest12'],
 captions:['Façade','Street view','Living','Kitchen','Dining','Garden window','Office','Private gym','Bedroom']
}
function plate12(series,i,fast=false){
 const name=series.photos[i],text=series.captions[i]
 return `<figure><button data-image="${i}" aria-label="${text}">${picture(name,text,fast)}</button><figcaption>${text}</figcaption></figure>`
}
function archivePage(){
 const fig=i=>plate12(archive12,i,i===0)
 return `<article class="work history12">
 <div class="hd12"><h1>Project Archive</h1><button class="line" data-image="0">Gallery &nbsp; / &nbsp; 09</button></div>
 <div class="front12">${fig(0)}</div>
 <div class="street12pair">${fig(1)}</div>
 <div class="living12">${fig(2)}</div>
 <div class="pair12">${fig(3)}${fig(4)}</div>
 <div class="night12"><div class="pair12">${fig(5)}${fig(6)}</div></div>
 <div class="private12">${fig(7)}${fig(8)}</div>
 <div class="end12">${link('collection','Collection')}</div></article>`
}
function projectStatus(){
 return `<span class="project-status" lang="en">In progress</span>`
}
function residencePlates(w){
 const fig=i=>plate12(w,i,i===0)
 return `<section class="folio12 passage19">
 <div class="name12"><div class="eyebrow">${projectStatus()}</div><h1>${w.title}</h1>
 <button class="line" data-image="0">Gallery &nbsp; / &nbsp; 0${w.photos.length}</button></div>
 <div class="elevation12">${fig(0)}</div>
 </section>
 <div class="salon19">${fig(1)}${fig(2)}</div>
 <div class="evening19">${fig(3)}${fig(4)}</div>`
}
function study12(w){
 const fig=i=>plate12(w,i)
 return `<section class="folio12">
 <div class="name12"><div class="eyebrow">${projectStatus()}</div>
 <h1>${w.title}</h1><p lang="en">${w.lead[1]}</p>
 <button class="line" data-image="0">Gallery &nbsp; / &nbsp; 04</button></div>
 <button class="elevation12" data-image="0" aria-label="${w.captions[0]}">${picture(w.photos[0],w.captions[0],true)}</button>
 </section>
 <div class="window12">${fig(1)}<div><p>${t(w.story)}</p></div></div>
 <div class="screen12">${fig(2)}<div class="interlude"><p>${t(w.note)}</p></div>${fig(3)}</div>`
}
