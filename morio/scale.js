// Five spheres of influence. The geometry expresses reach, not monetary estimates.
function pyramid32(){
 const names=['Architecture','City','Culture','Tourism','Nation']
 const layers=names.map((name,i)=>{
  const y=18+76*i, left=260-50*i, right=260+50*i, ridge=260+18*i
  return `<g>
   <path d="M${left},${y} H${ridge} l18,76 H${left-50}Z" fill="url(#stone33)"/>
   <path d="M${ridge},${y} H${right} l50,76 H${ridge+18}Z" fill="#35322c"/>
   <path d="M${left-50},${y+76} H${right+50}" stroke="#f9f8f5" stroke-width="3"/>
   <path d="M${right+39},${y+39} H556" fill="none" stroke="#9f9789" stroke-width="1"/>
   <text x="578" y="${y+46}" font-family="Maison,serif" font-size="23" letter-spacing="1">${name.toUpperCase()}</text>
  </g>`
 }).join('')
 return `<figure class="gizaChart33" lang="en">
 <svg viewBox="0 0 835 418" role="img" aria-label="${names.join(', ')}">
 <defs>
  <linearGradient id="dune33" x1="0" y1="0" x2="1" y2=".3" gradientUnits="objectBoundingBox"><stop stop-color="#d1c6b4"/><stop offset="1" stop-color="#95866e"/></linearGradient>
  <pattern id="stone33" width="520" height="420" patternUnits="userSpaceOnUse">
    <rect width="520" height="420" fill="url(#dune33)"/>
    ${Array.from({length:94},(_,i)=>`<path d="M0 ${4.5*i}h520" stroke="#625541" opacity=".26" stroke-width=".8"/>`).join('')}
  </pattern>
 </defs>${layers}
 </svg>
 <ol>${names.map(n=>`<li>${n}</li>`).join('')}</ol></figure>`
}
