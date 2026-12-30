/* The home page's sliding sections: each one holds still while the next slides over it like a card.
   Everything it needs is in this file: to remove it, delete the cards.js script tag from index.html.
   Visitors with reduced motion turned on get the normal page. */
{
const root=document.documentElement,main=document.querySelector('main'),head=document.querySelector('header')
const parts=[...main.children],wraps=parts.map(p=>p.querySelector(':scope>.wrap'))
const still=matchMedia('(prefers-reduced-motion:reduce)')
const css=document.createElement('style')
css.textContent=`
.cards main>*{position:sticky;top:var(--stick,0px);isolation:isolate;background:var(--bg)}
.cards main>*+*{background:radial-gradient(46% 60% at 88% 22%,var(--glow),transparent 75%),radial-gradient(44% 56% at 4% 88%,light-dark(#d3e0fd,#14265a),transparent 75%),var(--bg)}
.cards main>:nth-child(even){background:radial-gradient(46% 60% at 10% 24%,var(--glow),transparent 75%),radial-gradient(44% 56% at 96% 86%,light-dark(#d3e0fd,#14265a),transparent 75%),var(--alt)}
.cards main>*::after{content:"";position:absolute;inset:0;z-index:2;border-radius:inherit;background:var(--bg);opacity:var(--dim,0);pointer-events:none}
.cards main{margin-top:calc(var(--head,72px)*-1)}.cards main>:first-child{padding-top:var(--head,72px)}
.cards main>*+*{border-radius:36px 36px 0 0;box-shadow:0 -1px 0 var(--line),0 -26px 50px -24px light-dark(#0a3a7052,#000c)}
.cards main>*>.wrap{transform-origin:50% calc(100% - var(--half,50vh))}
.cards footer{margin-top:0;position:relative}
@media(max-width:700px){.cards main>*+*{border-radius:26px 26px 0 0}}`
document.head.append(css)

let on=false,vw=0,vh=0,top=0,pos=[],queued=false
const clamp=n=>Math.min(1,Math.max(0,n))
function measure(){
  if(!on)return
  // phones change the window height as the address bar hides, which would make everything jump, so only a new width or a big change counts
  if(innerWidth!==vw||Math.abs(innerHeight-vh)>160){vw=innerWidth;vh=innerHeight}
  top=head.offsetHeight
  root.style.setProperty('--head',top+'px')   // the first section runs up behind the see-through navbar
  let y=main.offsetTop
  pos=parts.map((p,i)=>{const h=p.offsetHeight,o={y,h};o.stick=Math.min(i?top:0,vh-h);y+=h;return o})
  root.style.setProperty('--half',vh/2+'px')
  // a section taller than the screen scrolls to its end before it holds still
  parts.forEach((p,i)=>p.style.setProperty('--stick',pos[i].stick+'px'))
  draw()
}
// the section being covered shrinks a little and fades
function draw(){
  queued=false
  if(!on)return
  for(let i=0;i<parts.length-1;i++){
    const c=clamp((vh-(pos[i+1].y-scrollY))/(vh-top)),dim=clamp((c-.3)/.7)
    // a veil over the section does the fading, because fading the glass itself would switch off its blur
    wraps[i].style.scale=1-(vw<700?.05:.08)*c;parts[i].style.setProperty('--dim',dim)
  }
}
function apply(){
  on=!still.matches;root.classList.toggle('cards',on)
  if(on)measure();else for(const w of wraps)w.style.scale=''
}
addEventListener('scroll',()=>{if(on&&!queued){queued=true;requestAnimationFrame(draw)}},{passive:true})
addEventListener('resize',measure)
const sizes=new ResizeObserver(measure);sizes.observe(main)
still.addEventListener('change',apply)
// tabbing back to a link that a later card has slid over: bring its section back into view
const pageTop=e=>{let y=0;for(;e;e=e.offsetParent)y+=e.offsetTop;return y}
main.addEventListener('focusin',e=>{
  if(on&&e.target.matches(':focus-visible'))requestAnimationFrame(()=>requestAnimationFrame(()=>uncover(e.target)))   // after the browser's own scroll
})
function uncover(el){
  const i=parts.findIndex(p=>p.contains(el)),next=pos[i+1];if(!next)return
  if(el.getBoundingClientRect().bottom<next.y-scrollY-12)return
  const inside=pageTop(el)-pageTop(parts[i])
  scrollTo({top:Math.max(0,Math.min(pos[i].y+inside-Math.max(top+40,vh*.35),next.y-pos[i].stick-inside-el.offsetHeight-40))})
}
apply()
}
