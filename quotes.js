// The Quote bank window, opened from the button in the top right corner (it stays there on every page).
// Views: theme, person, and "My quotes" (the ones starred). "Hide key words" blanks the bold words so they can be practised.
addEventListener('DOMContentLoaded',()=>{
const d=document.createElement('dialog'); d.id='qb'; d.setAttribute('aria-labelledby','qb-h');
d.innerHTML=`<header><h2 id="qb-h">Quote bank</h2><div class="seg" id="qb-v" role="group" aria-label="List by">${[['theme','By theme'],['person','By person'],['mine','My quotes']].map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div><button id="qb-x" aria-label="Close the quote bank" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button></header>
<div class="qb-ctl"><input id="qb-q" type="search" placeholder="Search words, people or references" aria-label="Search the quote bank" autocomplete="off" spellcheck="false"><div id="qb-k" class="qb-k" role="group" aria-label="What to show">${Object.entries({q:'Quotes',a:'Arguments',t:'Church teaching',e:'Examples'}).map(([k,t])=>`<button data-k="${k}" aria-pressed="true">${t}</button>`).join('')}</div><label class="qb-hide"><input type="checkbox" id="qb-hide"> Hide key words</label></div>
<div class="qb-in"><nav id="qb-n" aria-label="Themes or people"></nav><select id="qb-m" aria-label="Themes or people"></select><div id="qb-b" tabindex="-1"></div></div>`;
const bar=document.createElement('div'); bar.id='ptbar'; bar.innerHTML='<div><button id="pt-open" aria-haspopup="dialog" aria-label="Quote bank" title="Quote bank"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5H20V16H11L6 20V16H4z"/><path d="M8 9H16M8 12H13"/></svg><span>Quote bank</span></button></div>';
document.body.append(bar,d);
const $=s=>d.querySelector(s), $$=s=>[...d.querySelectorAll(s)], open=bar.querySelector('button');
let view='theme', pick={theme:'god',person:'Jesus'}, q='', from=null, off=new Set(), topic='';
const stars=()=>Store.data.stars||{}, starred=e=>!!stars()[e.id];
const kinds=e=>!off.has(e.kind), txt=e=>[e.t,e.n,e.who,e.src,e.u,e.r].join(' ').replace(/\*\*/g,'').toLowerCase();
const people=Object.entries(PERSON).filter(([n])=>BANK.some(e=>e.who===n));
const subs=SPEC.flatMap(s=>s.subs);
const words=t=>inline(t).replace(/<b>(.+?)<\/b>/g,'<span class="kw">$1</span>');
const card=(e,who)=>`<article class="qe" data-id="${e.id}" data-kind="${e.kind}">${e.n?`<h4>${e.n}</h4>`:''}<p class="qt">${e.kind==='q'?`“${words(e.t.replace(/^(\*\*)?“|”(\*\*)?$/g,'$1$2'))}”`:words(e.t)}</p><p class="by"><span class="kd">${KIND[e.kind]}</span>${who?`<button class="wh" data-who="${e.who}">${e.who}</button>, `:''}${e.src}</p><p class="us"><b>Use it:</b> ${inline(e.u)}</p>${e.r?`<p class="us re"><b>Other side:</b> ${inline(e.r)}</p>`:''}<p class="ln">${e.topics.filter(t=>TOPICS[t]).map(t=>`<a href="#${t}-learn">${subs.find(s=>s.id===t).name}</a>`).join('')}</p><button class="star" aria-pressed="${starred(e)}" aria-label="${starred(e)?'Remove from':'Add to'} My quotes" title="${starred(e)?'Remove from':'Add to'} My quotes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 16.800 6.400 20l1.300-6.200L3 9.500l6.300-.7z"/></svg></button></article>`;
const order={q:0,a:1,t:2,e:3};
const groups=L=>{const G={};for(const e of L)(G[e.kind]??=[]).push(e);return Object.keys(G).sort((a,b)=>order[a]-order[b]).map(k=>[{q:'Quotes: exact words',a:'Arguments, in our own words',t:'Church teaching, in our own words',e:'Examples and facts'}[k],G[k]]);};
function list(){
 let L=BANK.filter(kinds), head='', sub='';
 if(q){ L=L.filter(e=>q.split(/\s+/).every(w=>txt(e).includes(w))); head=`${L.length} ${L.length===1?'result':'results'}`; sub='Searching the whole bank.'; }
 else if(view==='theme'){ L=L.filter(e=>e.themes.includes(pick.theme)); L.sort((a,b)=>(a.themes[0]!==pick.theme)-(b.themes[0]!==pick.theme)); head=THEMES[pick.theme]; sub=`${L.length} entries, the most useful ones first.`; }
 else if(view==='person'){ L=L.filter(e=>e.who===pick.person); head=pick.person; sub=PERSON[pick.person].about; }
 else { L=L.filter(starred); head='My quotes'; sub=L.length?`${L.length} starred. Aim for two or three on each theme.`:'Nothing here yet. Press the star on any quote to keep it here.'; }
 $('#qb-b').innerHTML=`<h3>${head}</h3><p class="sb">${sub}${$('#qb-hide').checked?' Tap a gap to check it.':''}</p>${groups(L).map(([h,E])=>`<section><h5>${h}</h5><div class="qg">${E.map(e=>card(e,view!=='person'||q)).join('')}</div></section>`).join('')||(q||off.size?'<p>Nothing matches. Clear the search or switch a type back on.</p>':'')}`;
 gaps();
}
const gaps=()=>{const on=$('#qb-hide').checked;$('#qb-b').classList.toggle('hidekw',on);$$('.kw').forEach(k=>{k.tabIndex=on?0:-1;k.classList.remove('show');on?k.setAttribute('aria-label','Hidden, press to reveal'):k.removeAttribute('aria-label');});};
function draw(){
 $$('#qb-v button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===view)); $$('#qb-k button').forEach(b=>b.setAttribute('aria-pressed',!off.has(b.dataset.k)));
 const its=view==='theme'?[['Themes',Object.entries(THEMES)]]:view==='person'?Object.keys(WHO).map(g=>[g,people.filter(([,p])=>p.group===g).map(([n])=>[n,n])]):[], n=k=>BANK.filter(e=>view==='theme'?e.themes.includes(k):e.who===k).length;
 $('#qb-n').innerHTML=its.map(([g,L])=>`<h4>${g}</h4>${L.map(([k,t])=>`<button data-k="${k}"${!q&&pick[view]===k?' aria-current="true"':''}>${t}<small>${n(k)}</small></button>`).join('')}`).join('');
 $('#qb-m').innerHTML=its.map(([g,L])=>`<optgroup label="${g}">${L.map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</optgroup>`).join(''); $('#qb-m').value=pick[view]||''; $('#qb-n').hidden=$('#qb-m').hidden=view==='mine'; d.dataset.view=view;
 list();
}
const go=(v,k)=>{ view=v; if(k) pick[v]=k; q=''; $('#qb-q').value=''; draw(); $('#qb-b').scrollTop=0; };
$('#qb-v').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.k);};
$('#qb-n').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;go(view,k);$$('#qb-n button').find(x=>x.dataset.k===k)?.focus({preventScroll:true});};
$('#qb-m').onchange=e=>go(view,e.target.value);
$('#qb-k').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;off.has(k)?off.delete(k):off.add(k);if(off.size===4)off.clear();$$('#qb-k button').forEach(x=>x.setAttribute('aria-pressed',!off.has(x.dataset.k)));list();};
$('#qb-q').oninput=e=>{q=e.target.value.trim().toLowerCase();draw();$('#qb-b').scrollTop=0;};
$('#qb-hide').onchange=list;
$('#qb-b').onclick=e=>{
 const s=e.target.closest('.star'); if(s){const id=s.closest('.qe').dataset.id,on=!stars()[id];Store.save('stars',{[id]:on});if(view==='mine'&&!q){list();$('#qb-b').focus({preventScroll:true});}else{s.setAttribute('aria-pressed',on);s.title=(on?'Remove from':'Add to')+' My quotes';s.setAttribute('aria-label',s.title);}return;}
 const w=e.target.closest('.wh'); if(w){go('person',w.dataset.who);return;}
 const k=e.target.closest('.kw'); if(k&&$('#qb-hide').checked){k.classList.toggle('show');k.classList.contains('show')?k.removeAttribute('aria-label'):k.setAttribute('aria-label','Hidden, press to reveal');}
};
// Opening and closing never moves the page underneath, and hands the keyboard back. On a topic page it opens at the theme that topic uses most.
open.addEventListener('pointerdown',()=>{ from=document.activeElement; });
const best=()=>{const m=location.hash.match(/^#(.+)-(learn|recap|test)$/),t=m&&m[1];if(!t||t===topic||!subs.some(s=>s.id===t))return '';topic=t;const c={};BANK.filter(e=>e.topics.includes(t)).forEach(e=>e.themes.forEach((x,i)=>c[x]=(c[x]||0)+(i?1:2)));return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]||'';};
const show=t=>{ const b=t||best(); if(b) go('theme',b); else draw(); if(!d.open) d.showModal(); $('#qb-x').focus({preventScroll:true}); };
open.onclick=()=>{ const f=document.activeElement; if(f!==open) from=f; show(); };
document.addEventListener('click',e=>{const b=e.target.closest('[data-bank]');if(b){from=b;show(b.dataset.bank);}});
$('#qb-x').onclick=()=>d.close(); d.addEventListener('mousedown',e=>{ if(e.target===d) d.close(); });
d.addEventListener('close',()=>{ (from&&from!==document.body&&from.isConnected?from:open).focus({preventScroll:true}); from=null; });
d.addEventListener('click',e=>{ if(e.target.closest('.ln a')) d.close(); }); addEventListener('hashchange',()=>{ if(d.open) d.close(); });
});
