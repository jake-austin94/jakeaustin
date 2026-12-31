/* Oscar, the little blue character. Hops across the bottom of the screen, watches the pointer and dances when clicked.
   Everything it needs is in this file: to remove it, delete the buddy.js script tag from the pages. */
{
const TRIP_EVERY=22000   // ms between trips across the screen
const HOP=[118,74]       // hop length and height in px on a computer; phones use 70% of it
const still=matchMedia('(prefers-reduced-motion:reduce)')
start()

function start(){
const css=document.createElement('style')
css.textContent=`
.bot{position:fixed;left:0;bottom:0;z-index:9;width:var(--w);height:calc(var(--w)*1.2);--w:92px;pointer-events:none;will-change:transform}
@media(max-width:700px){.bot{--w:66px}}
.bot button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.bot .body{position:absolute;inset:0;pointer-events:auto;transition:translate .35s cubic-bezier(.3,1.4,.5,1)}
.bot.pass .body,.bot.pass .bye{pointer-events:none}
.bot.peek .body{translate:0 56%}.bot.duck .body{translate:0 130%;pointer-events:none;transition:translate .14s ease-in}.bot.duck .shade,.bot.duck .bye{opacity:0!important}.bot.peek .shade{opacity:0!important}
.bot .body:focus-visible,.bot .bye:focus-visible{outline:2px solid var(--accent,#0976db);outline-offset:2px;border-radius:16px}
.bot svg{display:block;width:100%;height:100%;overflow:visible;transform-origin:50% 97%}
.bot .shade{position:absolute;left:4%;right:4%;bottom:-3px;height:15px;border-radius:50%;background:radial-gradient(closest-side,light-dark(#04285fb3,#000c),light-dark(#04285f59,#0007) 55%,#0000)}
.bot .skin{filter:drop-shadow(0 5px 5px #04285f40)}
.bot .bye{position:absolute;right:-12px;top:-14px;width:28px;height:28px;border-radius:50%;background:var(--card,#fff);color:var(--text,#111);border:1px solid var(--line,#ccc);display:grid;place-items:center;opacity:0;transition:opacity .2s}
.bot .bye::after{content:"";position:absolute;inset:-8px -8px 0 0}
.bot-back{position:fixed;right:12px;bottom:12px;z-index:9;min-height:44px;padding:8px 18px;border-radius:980px;border:1px solid var(--line,#ccc);background:var(--card,#fff);color:var(--text,#111);font-family:inherit;font-weight:600;font-size:1rem;cursor:pointer;box-shadow:0 10px 24px -14px #0006}
.bot .bye svg{width:12px;height:12px}
.bot:hover .bye,.bot:focus-within .bye,.bot.ask .bye{opacity:1;pointer-events:auto}
.bot.move .bye,.bot.peek .bye,.bot.dance .bye{opacity:0;pointer-events:none}
.bot .face,.bot .glint{transition:transform .12s ease-out}
.bot .armL,.bot .armR{transition:transform .16s ease-out}.bot .armL{transform-origin:17px 74px}.bot .armR{transform-origin:83px 74px}
.bot .all{transform-origin:50px 116px}
.bot .joy,.bot .note{opacity:0}.bot .lid{transform-origin:50px 43px;animation:bot-blink 4.6s infinite}
.bot.fly .armL{transform:rotate(75deg)}.bot.fly .armR{transform:rotate(-75deg)}
.bot:not(.move):not(.dance) .all{animation:bot-wobble 2.4s ease-in-out infinite}
.bot.dance .lid{opacity:0}.bot.dance .joy{opacity:1}
.bot.dance .note{animation:bot-note 1.2s ease-out infinite}.bot.dance .note+.note{animation-delay:.6s}
.bot.d0 .all{animation:bot-sway .7s ease-in-out infinite}.bot.d0 .armL{animation:bot-armL .7s ease-in-out infinite}.bot.d0 .armR{animation:bot-armR .7s ease-in-out infinite}
.bot.d1 .all{animation:bot-spin 1s cubic-bezier(.45,0,.4,1) infinite}.bot.d1 .armL{transform:rotate(75deg)}.bot.d1 .armR{transform:rotate(-75deg)}
.bot.d2 .all{animation:bot-jig .5s ease-in-out infinite}.bot.d2 .armL{animation:bot-wave .25s ease-in-out infinite alternate}.bot.d2 .armR{animation:bot-wave2 .25s ease-in-out infinite alternate}
@keyframes bot-blink{0%,95%,100%{transform:none}97.500%{transform:scaleY(.08)}}
@keyframes bot-wobble{0%,100%{transform:none}20%{transform:skewX(-3.500deg) scale(1.025,.975)}45%{transform:scale(.98,1.025)}70%{transform:skewX(3.500deg) scale(1.025,.975)}88%{transform:scale(.99,1.012)}}
@keyframes bot-sway{0%,100%{transform:rotate(-10deg) skewX(-7deg)}25%,75%{transform:translateY(-8px) scale(.95,1.06)}50%{transform:rotate(10deg) skewX(7deg)}}
@keyframes bot-armL{0%,100%{transform:rotate(95deg)}50%{transform:rotate(-5deg)}}
@keyframes bot-armR{0%,100%{transform:rotate(5deg)}50%{transform:rotate(-95deg)}}
@keyframes bot-spin{0%{transform:none}15%{transform:scale(1.14,.82)}32%{transform:translateY(-40px) scaleX(.1)}50%{transform:translateY(-46px) scaleX(-1)}68%{transform:translateY(-36px) scaleX(.1)}86%{transform:scale(1.16,.8)}100%{transform:none}}
@keyframes bot-jig{0%,100%{transform:translateX(-8px) scale(1.09,.9)}25%,75%{transform:translateY(-12px) scale(.93,1.09)}50%{transform:translateX(8px) scale(1.09,.9)}}
@keyframes bot-wave{from{transform:rotate(60deg)}to{transform:rotate(110deg)}}
@keyframes bot-wave2{from{transform:rotate(-110deg)}to{transform:rotate(-60deg)}}
@keyframes bot-note{0%{opacity:0;transform:translateY(8px) scale(.6)}30%{opacity:1}100%{opacity:0;transform:translateY(-22px) rotate(14deg)}}`
document.head.append(css)

const el=document.createElement('div');el.className='bot'
el.innerHTML=`<span class="shade"></span><button class="body" type="button" aria-label="Make Oscar dance"><svg viewBox="0 0 100 120" aria-hidden="true">
<defs><radialGradient id="botA" gradientUnits="userSpaceOnUse" cx="33" cy="36" r="92"><stop stop-color="#72cffa"/><stop offset=".28" stop-color="#4abafa"/><stop offset=".55" stop-color="#2da7fa"/><stop offset=".8" stop-color="#148fed"/><stop offset="1" stop-color="#047de6"/></radialGradient>
<linearGradient id="botB" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="botS" filterUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="160"><feGaussianBlur stdDeviation="3.200"/></filter><filter id="botT" filterUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="160"><feGaussianBlur stdDeviation=".7"/></filter>
<path id="botP" d="M50 8C70 8 80 24 82 44 84 61 96 73 96 92 96 108 85 116 68 116H32C15 116 4 108 4 92 4 73 16 61 18 44 20 24 30 8 50 8Z"/><clipPath id="botC"><use href="#botP"/></clipPath></defs>
<path class="note" d="M4 36v-13l9-2v13M4 36a2 1.500 0 1 1-1-1M13 34a2 1.500 0 1 1-1-1" fill="none" stroke="#0985e5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path class="note" d="M90 28v-14q6 1 6 7M90 28a2 1.500 0 1 1-1-1" fill="none" stroke="#2da7fa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<g class="all"><g class="skin">
<g class="armL"><path d="M22 68C8 70-4 82-1 91 3 99 16 95 24 86Z" fill="#33acfb"/><path d="M12 76Q5 80 4 87" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.600" stroke-linecap="round"/></g>
<g class="armR"><path d="M78 68C92 70 104 82 101 91 97 99 84 95 76 86Z" fill="#0a84e6"/><path d="M90 75Q96 80 97 86" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.200" stroke-linecap="round"/></g>
<use href="#botP" fill="url(#botA)"/></g>
<g clip-path="url(#botC)"><path d="M90 40C98 70 100 88 88 104 76 119 40 119 20 113L20 130H110V40Z" fill="#0263c4" opacity=".55" filter="url(#botS)"/>
<use href="#botP" fill="none" stroke="#d6f1ff" stroke-width="3" opacity=".7" filter="url(#botT)"/>
<path d="M26 110Q50 116 74 110" fill="none" stroke="#9adcff" stroke-width="5" opacity=".7" filter="url(#botS)"/>
<path d="M32 22Q40 12 54 13 67 14 72 25 62 19 50 20 40 20 32 22Z" fill="url(#botB)" filter="url(#botT)"/>
<path d="M20 66C13 76 11 86 13 97 15 103 21 102 20 96 19 86 21 78 26 70 28 64 23 61 20 66Z" fill="#fff" opacity=".6" filter="url(#botT)"/></g>
<g class="face"><g class="lid"><g fill="#0b0f18"><ellipse cx="36" cy="43" rx="7" ry="7.600"/><ellipse cx="64" cy="43" rx="7" ry="7.600"/></g><g class="glint" fill="#fff"><circle cx="36" cy="42" r="2.900"/><circle cx="64" cy="42" r="2.900"/></g></g>
<g class="joy" fill="none" stroke="#0b0f18" stroke-width="3.600" stroke-linecap="round"><path d="M29 46q7-10 14 0"/><path d="M57 46q7-10 14 0"/></g><path d="M44 50.500Q50 57 56 50.500" fill="none" stroke="#0b0f18" stroke-width="2.800" stroke-linecap="round"/></g></g></svg></button>
<button class="bye" type="button" aria-label="Hide Oscar"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/></svg></button>`
document.body.append(el)

const body=el.querySelector('.body'),art=body.querySelector('svg'),shade=el.querySelector('.shade'),face=el.querySelector('.face'),glint=el.querySelector('.glint')
const wait=ms=>new Promise(r=>setTimeout(r,ms))
let x=-120,y=0,busy=false,dive=false,scrolled=0,off=new AbortController(),dancing=0,n=0,side=1,mouse=null,gone=false,askTimer
const w=()=>el.offsetWidth,vw=()=>document.documentElement.clientWidth
const edge=s=>s>0?vw()-w()-12:12

function place(){el.style.transform=`translate(${x}px,${-y-6}px)`;shade.style.transform=`translateY(${y}px) scale(${1-Math.min(y/160,.6)})`;shade.style.opacity=1-Math.min(y/130,.7);look()}
function look(){
  const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*(el.classList.contains('peek')?.9:.36)
  const dx=mouse?mouse[0]-cx:side*60,dy=mouse?mouse[1]-cy:10,d=Math.hypot(dx,dy)||1,m=Math.min(1,d/90)
  face.style.transform=`translate(${dx/d*m*7}px,${dy/d*m*6}px)`;glint.style.transform=`translate(${dx/d*m*3.4}px,${dy/d*m*3.8}px)`
}

// What would he cover if he stood at px? 2 = a link, button or field, 1 = words, 0 = nothing that matters
const CONTROL='a,button,input,select,textarea,label,summary,dialog'
function covers(px,peek){
  const W=w(),H=W*1.2,top=innerHeight-(peek?H*.44:H)-6;let worst=0
  for(let i=0;i<=3;i++)for(let j=0;j<=3;j++){
    const e=document.elementsFromPoint(px+W*i/3,Math.min(innerHeight-2,top+(innerHeight-top)*j/3)).find(e=>!el.contains(e))
    if(!e)continue
    if(e.closest(CONTROL))return 2
    for(const t of e.childNodes)if(t.nodeType===3&&t.data.trim()){
      const g=document.createRange();g.selectNodeContents(t)
      for(const b of g.getClientRects())if(b.right>px&&b.left<px+W&&b.bottom>top)worst=1
    }
  }
  return worst
}
// standing over a small control, clicks go through him to it; a big card has room left, and mid-hop people are aiming at him, so there he takes the click
function pass(){
  if(el.classList.contains('move'))return el.classList.remove('pass')
  const r=el.getBoundingClientRect(),W=w(),top=el.classList.contains('peek')?innerHeight-W*.53:r.top
  let through=false
  for(let i=0;i<=3;i++)for(let j=0;j<=3;j++){
    const c=document.elementsFromPoint(r.left+W*i/3,Math.min(innerHeight-2,top+(r.bottom-top)*j/3)).find(e=>!el.contains(e))?.closest(CONTROL)
    if(c&&c.offsetHeight<130)through=true
  }
  el.classList.toggle('pass',through)
}
// The strip of screen that the social icons take up near the bottom, with room for his arms, or null when none are showing there.
// He never stands in it or hops through it.
function icons(){
  const W=w(),top=innerHeight-W*2.3
  let a=1/0,b=-1/0
  for(const i of document.querySelectorAll('.social>*')){
    const r=i.getBoundingClientRect()
    if(!r.width||r.bottom<top||r.top>innerHeight)continue
    // one that a sliding card has covered doesn't count
    const e=document.elementsFromPoint(r.left+r.width/2,Math.max(1,Math.min(innerHeight-2,r.top+r.height/2))).find(e=>!el.contains(e))
    if(e&&!i.contains(e))continue
    a=Math.min(a,r.left);b=Math.max(b,r.right)
  }
  const pad=W*(W<70?.2:.32)
  return b>a?[a-pad,b+pad]:null
}
const crosses=(z,a,b)=>z&&Math.min(a,b)<z[1]-1&&Math.max(a,b)+w()>z[0]+1
// how far he can roam: all the way across, or the room on his side of the icons, or null when there is none
function range(z){
  if(!z)return[12,edge(1)]
  const l=[4,z[0]-w()],r=[z[1],vw()-w()-4]
  return(x+w()/2<(z[0]+z[1])/2?[l,r]:[r,l]).find(q=>q[1]>=q[0])||null
}
// the clear spot nearest to the side he is heading for, or null when there is none
function spot(s,[lo,hi]){
  const a=s>0?hi:lo,span=Math.min(hi-lo,520)
  for(let d=0;d<=span;d+=24)if(!covers(a-s*d))return a-s*d
  return null
}

function tween(ms,f){return new Promise(done=>{const t0=performance.now();const go=t=>{const p=Math.max(0,Math.min(1,(t-t0)/ms));f(p);p<1&&!gone?requestAnimationFrame(go):done()};requestAnimationFrame(go)})}
const squash=(a,b,lean=0)=>art.style.transform=`skewX(${lean}deg) scale(${a},${b})`
// settles like jelly after the last landing
const jiggle=()=>tween(850,p=>{const k=Math.sin(p*Math.PI*6)*(1-p)**2;squash(1+.13*k,1-.13*k,5*Math.cos(p*Math.PI*5)*p*(1-p)**2*4)})
async function hop(to,h){
  const from=x
  await tween(90,p=>squash(1+.14*p,1-.18*p))
  el.classList.add('fly')
  await tween(430,p=>{x=from+(to-from)*p;y=4*h*p*(1-p);const v=Math.abs(1-2*p);squash(1-.09*v,1+.12*v,side*8*(2*p-1));place()})
  el.classList.remove('fly');y=0;place();pass()
  await tween(120,p=>{const k=Math.sin(p*Math.PI);squash(1+.18*k,1-.2*k)})
}
async function travel(to){
  if(Math.abs(to-x)<4)return
  el.classList.remove('peek','ask');el.classList.add('move')
  const k=w()<70?.7:1
  while(Math.abs(to-x)>4&&!dancing&&!gone&&!dive){
    side=Math.sign(to-x)
    const left=Math.ceil(Math.abs(to-x)/(HOP[0]*k)-.15),near=Math.max(1,left)
    await hop(x+(to-x)/near,HOP[1]*k*(.8+Math.random()*.4))
  }
  if(!dancing&&!gone&&!dive)await jiggle()
  el.classList.remove('move');squash(1,1)
}
// go to a side, then stand in a clear spot or duck down and peek over the edge
async function settle(s,move=true){
  const z=icons(),r=range(z),to=r&&(spot(s,r)??(s>0?r[1]:r[0]))
  if(!r||dive||el.classList.contains('duck')||crosses(z,x,to))return resurface(s)
  if(still.matches||!move){x=to}else await travel(to)
  if(dancing||gone)return
  if(dive)return resurface(s)
  stand()
}
function stand(){el.classList.toggle('peek',covers(x)>0);place();pass()}
// the icons are in his way: he drops out of sight and pops up somewhere clear of them, once the page is still
async function resurface(s){
  dancing||el.classList.remove('peek','ask')
  el.classList.add('duck');await wait(220)
  while(!gone&&performance.now()-scrolled<300)await wait(60)
  if(gone)return
  dive=false;squash(1,1);y=0
  const r=range(icons())
  if(!r)return            // no room yet, so he stays down until the page moves again
  x=spot(s,r)??(s>0?r[1]:r[0]);stand();el.classList.remove('duck')
}
async function run(f){if(busy||gone)return;busy=true;try{await f()}finally{busy=false}}

async function dance(){
  if(dancing||gone)return
  dancing=1;const peeking=el.classList.contains('peek')
  while(busy&&!gone)await wait(30)
  await run(async()=>{
    el.classList.remove('peek','ask');if(peeking)await wait(250)
    el.classList.add('dance','d'+n%3)
    await wait(3000)
    el.classList.remove('dance','d'+n%3);n++;dancing=0
    await settle(x+w()/2>vw()/2?1:-1)
    el.classList.add('ask');clearTimeout(askTimer);askTimer=setTimeout(()=>el.classList.remove('ask'),4000)
  })
  last=performance.now()
}
// pointerdown, because he may have moved on by the time the button comes back up
body.addEventListener('pointerdown',e=>{if(e.button===0&&e.pointerType!=='touch')dance()})
body.addEventListener('click',dance)
// hiding lasts until the page is next loaded, and nothing is stored. A small button offers him back straight away.
el.querySelector('.bye').addEventListener('click',()=>{
  gone=true;off.abort();el.remove()
  const back=document.createElement('button');back.type='button';back.className='bot-back';back.textContent='Bring Oscar back'
  document.body.append(back);back.focus({preventScroll:true})
  const t=setTimeout(()=>{back.remove();css.remove()},10000)
  back.addEventListener('click',()=>{clearTimeout(t);back.remove();css.remove();start()})
})

for(const t of['pointermove','pointerdown'])addEventListener(t,e=>{mouse=[e.clientX,e.clientY];if(!busy||dancing)look()},{passive:true,signal:off.signal})
let scroller
addEventListener('scroll',()=>{if(gone)return;scrolled=performance.now();if(!dive&&crosses(icons(),x,x)){dive=true;el.classList.add('duck')}pass();clearTimeout(scroller);scroller=setTimeout(()=>run(async()=>{
  if(!dive&&!el.matches('.peek,.duck')&&!covers(x)&&!crosses(icons(),x,x))return
  await settle(x+w()/2>vw()/2?1:-1)
}),350)},{passive:true,signal:off.signal})
addEventListener('resize',()=>{clearTimeout(scroller);scroller=setTimeout(()=>run(()=>settle(x+w()/2>vw()/2?1:-1,false)),200)},{signal:off.signal})

let last=performance.now()
const timer=setInterval(()=>{
  if(gone)return clearInterval(timer)
  if(still.matches||document.hidden||busy||performance.now()-last<TRIP_EVERY)return
  if(document.activeElement?.matches('input,textarea,select')||document.querySelector('dialog[open]')||el.matches(':hover,:focus-within'))return
  last=performance.now();run(()=>settle(x+w()/2>vw()/2?-1:1))
},1000)

if(still.matches)settle(1);else{
  x=-w()-10;place()
  // he comes in from the left, or from the right when the icons are in the way
  setTimeout(()=>run(()=>{const z=icons();if(!z)return settle(1);x=vw()+10;place();return settle(-1)}),900)
}
}
}
