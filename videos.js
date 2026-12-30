// The videos page: a tile for each line in video-list.js. Nothing loads from TikTok or Instagram until a visitor taps a tile.
{
const $=s=>document.querySelector(s),dlg=$('#player'),box=$('#vBox');
const COLOURS=['#bee5fc','#d9e1fd','#c6ddfc','#ceeff9','#e6e4fe','#d6eafd'];
// the site's own player address for a link, or none if it can only be opened in a new tab
const read=link=>{let u;try{u=new URL(link)}catch{return}if(u.protocol!=='https:')return;const on=d=>u.hostname===d||u.hostname.endsWith('.'+d);let m;
  if(on('tiktok.com'))return{name:'TikTok',src:(m=u.pathname.match(/\/(?:video|v)\/(\d+)/))&&`https://www.tiktok.com/player/v1/${m[1]}?autoplay=1&rel=0`};
  if(on('instagram.com'))return{name:'Instagram',src:(m=u.pathname.match(/\/(p|reels?|tv)\/([\w-]+)/))&&`https://www.instagram.com/${m[1]==='p'?'p':'reel'}/${m[2]}/embed/`}};
const list=(window.VIDEOS||[]).map(v=>({...v,...read(v.link)})).filter(v=>v.name);
$('#vempty').hidden=list.length>0;
$('#vids').append(...list.map((v,i)=>{const a=document.createElement('a');a.className='vid';a.href=v.link;a.target='_blank';a.rel='noopener';a.style.setProperty('--c',COLOURS[i%COLOURS.length]);
  a.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><b></b><span></span>';
  a.children[1].textContent=v.title;a.children[2].textContent=(v.src?'From ':'Opens ')+v.name;
  if(v.src)a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
    const f=document.createElement('iframe');f.src=v.src;f.title=v.title;f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;box.replaceChildren(f);
    $('#vTitle').textContent=v.title;$('#vLink').href=v.link;$('#vLink').textContent='Open in '+v.name;dlg.showModal()});
  return a}));
dlg.addEventListener('close',()=>box.replaceChildren());
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.x'))dlg.close()});
}
