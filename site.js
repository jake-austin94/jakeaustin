{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const S=window.SITE||{},gbp=n=>'£'+Math.round(n).toLocaleString('en-GB');
const num=id=>Math.max(0,parseFloat($('#'+id).value)||0);
// menu
const menu=$('#menu'),nav=$('#nav');
const shut=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
// socials
const LOGOS={linkedin:'M4 9h4v12H4zM6 3a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 6 3zM10 9h3.8v1.7C14.4 9.600 15.700 8.700 17.500 8.700c3.300 0 4.500 2.100 4.500 5.400V21h-4v-6.300c0-1.700-.5-2.700-1.900-2.700-1.500 0-2.100 1.100-2.100 2.700V21h-4z',instagram:'M8 2h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6zm0 2a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4zm4 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',tiktok:'M13 2h3.300a5 5 0 0 0 4.700 4.500V10a8.500 8.500 0 0 1-4.700-1.500V15.500A6.500 6.500 0 1 1 9.800 9v3.600a3 3 0 1 0 3.200 2.900z',x:'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',youtube:'M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zm5 3.500v7l6-3.500z',threads:'M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z'};
for(const box of $$('.social'))for(const [k,name] of [['linkedin','LinkedIn'],['instagram','Instagram'],['tiktok','TikTok'],['x','X'],['youtube','YouTube'],['threads','Threads']]){
  const el=document.createElement(S[k]?'a':'span');el.innerHTML=`<svg viewBox="0 0 24 24" fill-rule="evenodd" aria-hidden="true"><path d="${LOGOS[k]}"/></svg>`;
  el.title=S[k]?name:name+', coming soon';el.setAttribute('aria-label',el.title);if(S[k]){el.href=S[k];el.rel='me noopener'}else el.setAttribute('role','img');box.append(el)}
// Ask Jake box on the home page: type a question, show Jake's dots, then the tick, then the next question
const box=$('.f1');
if(box&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const qs=$$('.ask b',box),wait=ms=>new Promise(r=>setTimeout(r,ms));
  // each question stays in the page in full, with the untyped part hidden, so the box never changes size
  const parts=qs.map(b=>{const text=b.textContent,on=document.createElement('u'),off=document.createElement('s');b.replaceChildren(on,off);
    return{b,on,len:text.length,to(n){on.textContent=text.slice(0,n);off.textContent=text.slice(n)}}});
  (async()=>{for(let i=0;;i=(i+1)%parts.length){const q=parts[i];
    box.dataset.s='ask';q.to(0);parts.forEach(x=>x.b.style.visibility=x===q?'visible':'hidden');q.on.className='caret';await wait(600);
    for(let n=1;n<=q.len;n++){q.to(n);await wait(45+Math.random()*50)}
    await wait(350);q.on.className='';box.dataset.s='typing';await wait(2000);box.dataset.s='done';await wait(3000)}})()}
// prompts
const ICON=n=>$('#i-'+n)?.innerHTML||'',esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PR=window.PROMPTS||[],dlg=$('#prompt');
for(const g of $$('.tiles'))g.innerHTML=PR.slice(0,+g.dataset.max||99).map((p,i)=>`<button class="tile" type="button" data-p="${i}" style="--c:${esc(p.colour)}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON(p.icon)}</svg><b>${esc(p.title)}</b><span>${esc(p.about)}</span></button>`).join('');
document.addEventListener('click',e=>{const t=e.target.closest('[data-p]');if(t){const p=PR[t.dataset.p];$('#pTitle').textContent=p.title;$('#pText').textContent=p.text;const v=$('#pVideo');v.hidden=!p.video;if(p.video)v.href=p.video;dlg.showModal()}
  if(e.target===dlg||e.target.closest('.x'))dlg?.close()});
const find=$('#find');if(find)find.addEventListener('input',()=>{const q=find.value.toLowerCase().trim();let n=0;
  $$('.three .tile').forEach((t,i)=>{const p=PR[i];t.hidden=!q.split(/\s+/).every(w=>(p.title+p.about+p.text).toLowerCase().includes(w));n+=!t.hidden});$('#none').hidden=n>0});
// tool filter
for(const b of $$('[data-filter]'))b.addEventListener('click',()=>{$$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.apps a').forEach(a=>a.hidden=b.dataset.filter!=='all'&&a.dataset.kind!==b.dataset.filter)});
// form switches
const swap=()=>{const sug=$('#kSug')?.checked,br=$('#tBrand')?.checked;
  if($('#aQ')){$('#aLabel').textContent=sug?'What should I make next?':'Your question';$('#aQ').placeholder=sug?'A prompt that turns my receipts into a list for my accountant.':'I spend every Sunday doing invoices. Can AI help with that?';$('#aBtn').textContent=sug?'Send my idea':'Send my question'}
  if($('#wMore')){$('#s1').textContent=br?'What do you have in mind?':'What would you hand over first?';$('#s1h').textContent=br?'Your product, and how you see us working together.':'The job you dread, or the one that keeps getting missed.';$$('.biz').forEach(x=>x.hidden=br)}};
document.addEventListener('change',swap);
const deep=()=>{const h=location.hash;if(h==='#brand'&&$('#tBrand'))$('#tBrand').checked=true;if(h==='#suggest'&&$('#kSug'))$('#kSug').checked=true;swap()};
// tools
const live=(ids,fn)=>{if(!$('#'+ids[0]))return;ids.forEach(i=>$('#'+i).addEventListener('input',fn));fn()};
live(['mcCalls','mcNew','mcWin','mcJob'],()=>{
  const m=num('mcCalls')*52/12*Math.min(100,num('mcNew'))/100*Math.min(100,num('mcWin'))/100*num('mcJob');
  $('#mcOut').textContent=gbp(m);$('#mcYear').textContent=gbp(m*12)+' over a year'});
live(['prDay','prDays','prMat','prOther'],()=>{
  const d=num('prDays'),cost=num('prMat')+num('prOther'),p=num('prDay')*d+cost;
  $('#prOut').textContent=gbp(p);const after=d?(p*.9-cost)/d:0;
  $('#prCut').textContent=d?`Knock 10% off and you take home ${after<0?'-':''}${gbp(Math.abs(after))} a day, not ${gbp(num('prDay'))}.`:'Add how many days the job takes.'});
live(['auHours','auRate','auCost','auSave'],()=>{
  const m=num('auHours')*52/12*Math.min(100,num('auSave'))/100*num('auRate'),c=num('auCost');
  $('#auOut').textContent=m?(c/m<1?'Under 1 month':(Math.ceil(c/m*10)/10)+' months'):'Never';
  $('#auSay').textContent=m?`It frees up about ${gbp(m)} of your time a month.`:'Add the hours it takes you now.'});
live(['qcName','qcJob','qcStage'],()=>{
  const n=$('#qcName').value.trim(),j=$('#qcJob').value.trim()||'work',hi=n?`Hi ${n},`:'Hi,';
  $('#qcOut').textContent={
   first:`${hi}\n\nJust checking my quote for the ${j} reached you OK. If anything in it isn't clear, ask me and I'll explain it.\n\nThanks`,
   second:`${hi}\n\nI'm planning my diary for the next few weeks. Would you like me to pencil in the ${j}? If the timing or the price isn't right, tell me and I'll see what I can do.\n\nThanks`,
   last:`${hi}\n\nI haven't heard back about the ${j}, so I'll close the quote for now. No hard feelings. If you want it done later on, message me and I'll pick it straight back up.\n\nThanks`}[$('#qcStage').value]});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;
  const t=$('#'+b.dataset.copy);let ok=true;try{await navigator.clipboard.writeText(t.textContent)}catch{ok=false;getSelection().selectAllChildren(t)}
  const was=b.dataset.was??=b.textContent;b.textContent=ok?'Copied':'Selected, now copy';setTimeout(()=>b.textContent=was,2000)});
// forms
for(const f of $$('form[data-form]'))f.addEventListener('submit',async e=>{e.preventDefault();
  const msg=$('.msg',f),btn=$('button',f),d=Object.fromEntries(new FormData(f));if(d.company_url)return;delete d.company_url;
  if(!S.formEndpoint){msg.textContent="This form isn't connected yet, so nothing was sent.";return}
  btn.disabled=true;msg.textContent='Sending…';
  try{const x=await fetch(S.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({form:f.dataset.form,...d})});if(!x.ok)throw 0;
    f.reset();swap();msg.textContent='Got it, thanks. I\'ll reply by email.'}
  catch{msg.textContent="That didn't send. Your message is still here, so please try again."}btn.disabled=false});
// preview only: every page in one file, switched by the hash
const views=$$('[data-view]');
if(views.length>1){const show=()=>{const h=location.hash.slice(1),v=views.find(x=>x.dataset.view===h)||(h&&document.getElementById(h)?.closest('[data-view]'))||views[0];
  views.forEach(x=>x.hidden=x!==v);$$('#nav a').forEach(a=>a.getAttribute('href')==='#'+v.dataset.view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const t=h&&h!==v.dataset.view&&document.getElementById(h);t&&h!=='brand'&&h!=='suggest'?t.scrollIntoView():scrollTo(0,0)};
  addEventListener('hashchange',show);show()}
addEventListener('hashchange',deep);deep();
}
