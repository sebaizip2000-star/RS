{
const app=document.getElementById('app'), $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const f=chem;
const subs=SPEC.flatMap(s=>s.subs.map(x=>({...x,sec:s})));
const total=subs.reduce((a,s)=>a+s.pts.length,0), ready=subs.filter(s=>TOPICS[s.id]);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};

// ---- Saved progress lives in store.js
const {data,save,local}=Store, note=t=>$('#saved').textContent=t;
Store.start(['confidence','prefs','emergency','facts','cards','gym','stars',...subs.map(s=>s.id)],note,()=>{ if(!busy()) route(); });
const busy=()=>/-(test|learn)$|^#emergency-/.test(location.hash)&&scrollY>200||document.activeElement?.matches('textarea,input');

// ---- Pages
let cells=[];
const status=s=>{ const d=data[s.id]||{}; if(d.quiz!=null) return `Quiz best: ${d.quiz}%`; if(d.recap||d.learn) return 'Read, not tested'; return 'Ready to start'; };
const tag=()=>'';

const flow=COURSE.flatMap(c=>c[2]).map(id=>subs.find(s=>s.id===id)), after=s=>flow.slice(flow.indexOf(s)+1).find(x=>TOPICS[x.id]);
const started=s=>{const d=data[s.id]||{};return d.quiz!=null||d.recap||d.learn;};
const tile=(x,no)=>{const on=TOPICS[x.id];return `<${on?`a href="#${x.id}-learn"`:'div'} class="tile" data-sec="${x.sec.n}"><span class="no">${no}</span><span class="sy">${x.sym}</span><span class="nm">${x.name}</span><span class="st">${on?status(x):'Not written yet'}</span></${on?'a':'div'}>`;};
// Pearson’s own number for the topic.
const range=x=>x.sym;

const openSets=new Set([]); // which groups of Quick learn pages are open on the home page
function map(){
 const learn=data.prefs.order!=='spec', list=learn?flow:subs, up=list.filter(s=>TOPICS[s.id]), go=up.find(s=>!started(s))||up.find(s=>data[s.id].quiz==null)||up[0], any=up.some(started);
 let n=0; const secs=learn?COURSE.map(([y,why,ids])=>[y,why,ids.map(id=>{const s=subs.find(x=>x.id===id);n++;return tile(s,`${n}`);}),'']):SPEC.map(s=>[s.name,`${s.full}. ${s.paper}.`,s.subs.map(x=>tile(subs.find(y=>y.id===x.id),s.paper)),s.n]);
 const T=Object.entries(THEMES);
 app.innerHTML=`<div class="band"><div><h1>RS revision</h1><p>Learn it, recap it, then test yourself.${ready.length<subs.length?` ${ready.length} of ${subs.length} topics are ready.`:''}</p>${go?`<p class="next"><a href="#${go.id}-learn">${any?'Next up':'Start with'}: ${go.name}</a><a class="alt" href="#emergency">Short on time? Emergency course</a></p>`:''}${ART.home}</div></div>
 <div class="wrap home"><aside class="heart"><a class="gymb" href="#gym"><b>Quote gym</b><span>${Gym.due()?`${Gym.due()} to review today`:"Learn quotes four at a time"}</span></a><h2>Quick learn</h2><p>Short lists, each with a self-test.</p><ul>${FACTS.map(x=>`<li><details data-f="${x.id}"${openSets.has(x.id)?' open':''}><summary><b>${x.short}</b></summary>${x.pages.map(y=>{const b=data.facts?.[y.id]?.best;return `<a href="#facts-${y.id}-learn">${y.name}${b!=null?`<small>Best: ${b}%</small>`:''}</a>`;}).join('')}</details></li>`).join('')}</ul><p class="game"><a href="#quickfire">Play: ten quick-fire questions</a></p><p class="game"><a href="#who">Play: who said it?</a></p></aside><div>${dueBox()}<div class="mode order" id="order"><div class="pick" role="group" aria-label="Order of topics"><button data-o="" aria-pressed="${learn}">Learning order</button><button data-o="spec" aria-pressed="${!learn}">Spec order</button></div><p>${learn?'Each topic builds on the ones before it.':'Grouped as in the exam.'}</p></div>${learn?`<p class="key2">${SPEC.map(S=>`<span data-sec="${S.n}"><i></i>${S.name}</span>`).join('')}</p>`:''}${secs.map(([h,w,t,n])=>`<section class="sec"${n?` data-sec="${n}"`:''}><h2>${h}</h2>${w?`<p>${w}</p>`:''}<div class="tiles">${t.join('')}</div>${n?`<p class="tlink"><a href="#essays-${SPEC[n-1].key}">Essay plans for this section</a></p>`:''}</section>`).join('')}</div></div>`;
 $('#order').onclick=e=>{const b=e.target.closest('button');if(!b)return;save('prefs',{order:b.dataset.o});map();$(`#order [data-o="${b.dataset.o}"]`).focus({preventScroll:true});};
 $$('.heart details').forEach(d=>d.ontoggle=()=>d.open?openSets.add(d.dataset.f):openSets.delete(d.dataset.f));
}

// ---- The specification, with a red, amber or green rating for every point
const RAG=[[1,'Red','Not confident'],[2,'Amber','Nearly there'],[3,'Green','Confident']];
let cq='',cf='all';
const rag=n=>`<div class="rag" data-n="${n}" role="group" aria-label="How confident you are with ${n}">${RAG.map(([v,c,t])=>`<button data-v="${v}" aria-label="${c}: ${t.toLowerCase()}" title="${c}: ${t.toLowerCase()}" aria-pressed="${data.confidence[n]===v}"><i></i></button>`).join('')}</div>`;
const rate=e=>{const b=e.target.closest('.rag button');if(!b)return false;const n=b.parentNode.dataset.n,v=+b.dataset.v,now=data.confidence[n]===v?0:v;save('confidence',{[n]:now});$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.v===now));return true;};
const row=(s,p,link)=>{const T=TOPICS[s.id],at=link&&T&&T.sections.find(x=>x.spec.includes(p[0])&&x.id!=='summary'),t=tag(p),
 body=`<span class="n">${p[0]}</span><span class="tx">${p[1]}${t?` <small>${t}</small>`:''}</span>`;return `<div class="pt">${at?`<a class="go" href="#${s.id}-learn" data-to="${at.id}">${body}</a>`:`<div class="go">${body}</div>`}${rag(p[0])}</div>`;};
const tally=ps=>{const c=[0,0,0,0];ps.forEach(p=>c[data.confidence[p[0]]||0]++);return c;};
const meter=ps=>{const c=tally(ps);return `<span class="meter" role="img" aria-label="${c[3]} green, ${c[2]} amber, ${c[1]} red, ${c[0]} not rated">${[3,2,1].map(v=>`<i data-v="${v}" style="width:${c[v]/ps.length*100}%"></i>`).join('')}</span>`;};
const everyPt=subs.flatMap(s=>s.pts);
function checklist(){
 app.innerHTML=`<div class="band"><div><h1>Specification</h1><p>All ${total} points you can be examined on. Choose a point to open its notes. Use the circles to rate how confident you are. The numbers are Pearson’s. The letters are ours. B is Beliefs and Values (Paper 1) and C is the Religious Community (Paper 2).</p></div></div>
 <div class="wrap cl"><div id="sum"></div><div class="filters tbar2"><input id="find" type="search" placeholder="Search, e.g. forgiveness or 3.2" aria-label="Search the specification"><div class="pick" id="cf">${[['all','All'],['1','Red'],['2','Amber'],['3','Green'],['0','Not rated'],['p1','Paper 1'],['p2','Paper 2']].map(([v,t])=>`<button data-v="${v}" aria-pressed="${v===cf}">${t}</button>`).join('')}</div></div><p id="count" role="status"></p><div class="spec"><nav class="toc" aria-label="Sections">${SPEC.map(S=>`<button data-s="${S.n}" data-sec="${S.n}">${S.name}</button>`).join('')}</nav><div id="list"></div></div></div>`;
 $('#find').value=cq; $('#find').oninput=e=>{cq=e.target.value;list();up();};
 $('#cf').onclick=e=>{const b=e.target.closest('button');if(!b)return;cf=b.dataset.v;$$('#cf button').forEach(x=>x.setAttribute('aria-pressed',x===b));list();up();};
 const up=()=>{const t=$('#count').getBoundingClientRect().top,h=$('.filters').offsetHeight;if(t<h)scrollBy(0,t-h);};
 $('.spec .toc').onclick=e=>{const b=e.target.closest('button');if(b)$('#sec-'+b.dataset.s)?.scrollIntoView({behavior:calm?'auto':'smooth'});};
 $('#list').onclick=e=>{if(rate(e)){sum();$$('#list .group').forEach(g=>$('.meter',g).outerHTML=meter(subs.find(s=>s.id===g.dataset.id).pts));}};
 sum(); list();
}
const sum=()=>{const c=tally(everyPt);$('#sum').innerHTML=`${meter(everyPt)}<p class="key">${[3,2,1].map(v=>`<span><i class="dot" data-v="${v}"></i>${c[v]} ${RAG[v-1][2].toLowerCase()}</span>`).join('')}<span>${c[0]} not rated</span></p>`;};
function list(){
 const q=cq.trim().toLowerCase(), ok=(s,p)=>(!q||(p[0]+' '+p[1]+' '+s.name).toLowerCase().includes(q))&&(cf==='all'||cf==='p1'&&/^B/.test(p[0])||cf==='p2'&&/^C/.test(p[0])||/^\d$/.test(cf)&&(data.confidence[p[0]]||0)===+cf);
 let n=0; const h=SPEC.map(S=>{const b=S.subs.map(s=>{const ps=s.pts.filter(p=>ok(s,p));n+=ps.length;return ps.length?`<section class="group" data-id="${s.id}" data-sec="${S.n}"><h3>${TOPICS[s.id]?`<a href="#${s.id}-learn">${s.name}</a>`:`${s.name} <small>Notes not written yet</small>`}${meter(s.pts)}</h3>${ps.map(p=>row(s,p,true)).join('')}</section>`:'';}).join('');return b?`<h2 id="sec-${S.n}" class="sech" data-sec="${S.n}">${S.name}</h2>${b}`:'';}).join('');
 $('#list').innerHTML=h||'<p>No spec points match that.</p>'; $('#count').textContent=`${n} ${n===1?'point':'points'} shown`;
}

let jump='';
document.addEventListener('click',e=>{const a=e.target.closest('[data-to]');if(a)jump=a.dataset.to;});
const smooth=calm?'auto':'smooth', bar=()=>$('.tbar')?.offsetHeight||0;
// Everything you may want part-way down a page sits in this bar, which stays at the top of the screen.
const VIEWS=[['full','Full notes','Anything marked “Extra” goes beyond the specification.'],['ess','Essentials only','Showing only what the specification or a mark scheme needs.'],['ans','How to answer','Showing only the exam advice boxes. Switch back to see the notes around them.']];
const view=()=>data.prefs.view||(data.prefs.essentials?'ess':'full'); // prefs.essentials is the older setting
// Buttons where there is room, a menu on phones.
const views=()=>`<div class="views" id="views" role="group" aria-label="What to show">${VIEWS.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div><select class="views" id="viewm" aria-label="What to show">${VIEWS.map(([k,t],i)=>`<option value="${k}">${['Full notes','Essentials','Answers'][i]}</option>`).join('')}</select>`;
function viewer(body){
 $$('section',body).forEach(x=>{if(!$('.exam',x)&&x.id!=='e-check')x.classList.add('noexam');});
 const set=()=>{const v=view();VIEWS.forEach(([k])=>body.classList.toggle(k,k===v));$$('#views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===v));$('#viewm').value=v;$('#modesay').textContent=VIEWS.find(x=>x[0]===v)[2];$$('.toc button').forEach(b=>{b.hidden=v==='ans'&&document.getElementById(b.dataset.s).classList.contains('noexam');});};
 const under=()=>{const t=$('.toc');return bar()+(getComputedStyle(t).flexDirection==='row'?t.offsetHeight:0);}, y=x=>x.getBoundingClientRect().top, shown=x=>x.getClientRects().length>0;
 // Hold on to the first thing on screen that both views show, so switching never moves your place.
 const first=(sel,edge)=>{const all=$$(sel,body).filter(x=>shown(x)&&!x.closest('.extra'));return all.find(x=>y(x)>=edge)||all.at(-1);};
 const reading=edge=>{const all=$$('.exam',body);return all.find(x=>x.getBoundingClientRect().bottom>edge+40)||all.at(-1);}; // the advice box being read
 const lines='section>*,li,tr,.exam>*'; let left=null; // left: where the reader was before opening "How to answer"
 const go=v=>{
  const old=view(); if(v===old) return;
  const edge=under(), away=scrollY>$('.band').offsetTop+$('.band').offsetHeight-20; let keep, at;
  if(v==='ans'){ const line=first(lines,edge); left={line,at:y(line),here:0,away}; keep=reading(edge); at=y(keep)>innerHeight*.6?edge+60:Math.max(y(keep),edge+12); }
  else if(old==='ans'&&left&&Math.abs(scrollY-left.here)<60){ keep=left.line; at=left.at; }
  else { keep=old==='ans'?reading(edge):first(lines,edge); at=y(keep); }
  const move=old==='ans'&&left&&Math.abs(scrollY-left.here)<60?left.away:away;
  save('prefs',{view:v,essentials:v==='ess'}); set();
  if(move) scrollBy(0,y(keep)-at);
  if(v==='ans') left.here=scrollY;
  spy?.();
 };
 $('#views').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.k);}; $('#viewm').onchange=e=>go(e.target.value); set();
}
// Contents list: jumps to a section, and marks the one you are reading.
let spy=null;
function toc(nav){
 const bs=$$('button',nav), at=b=>document.getElementById(b.dataset.s);
 nav.onclick=e=>{const b=e.target.closest('button');if(b)at(b)?.scrollIntoView({behavior:smooth});};
 let was=null; spy=()=>{const y=bar()+(getComputedStyle(nav).flexDirection==='row'?nav.offsetHeight:0)+90;const vis=bs.filter(b=>!b.hidden);let on=vis[0];for(const b of vis)if((at(b)?.getBoundingClientRect().top??1e9)<y)on=b;if(on===was)return;was=on;bs.forEach(b=>b===on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));if(nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:on.offsetLeft-nav.offsetLeft-16,behavior:smooth});}; spy();
}
const lively=el=>{
 $$('.stack',el).forEach(t=>{const h=[...t.rows[0].cells].map(c=>c.textContent);$$('tbody tr',t).forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i]));});
 $$('[data-steps]',el).forEach(d=>{const P=$$('.panes>div',d);let at=0;const set=i=>{at=Math.max(0,Math.min(P.length-1,i));P.forEach((p,j)=>p.classList.toggle('on',j===at));$$('.dots button',d).forEach((b,j)=>b.setAttribute('aria-pressed',j===at));const g=$('.gauge i',d);if(g)g.style.width=(P[at].dataset.v2||0)*10+'%';$('[data-go="-1"]',d).disabled=!at;$('[data-go="1"]',d).disabled=at===P.length-1;};d.classList.add('live');d.onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.go?at+ +b.dataset.go:+b.dataset.i);};set(0);});
};
function topic(s,tab){
 const T=TOPICS[s.id], side={learn:views(),recap:`<button id="hide" class="switch" role="switch" aria-checked="false"><span>Hide <span class="lg">key </span>words</span><i></i></button>`,test:`<div class="jumps"><button data-j="qzs">Quiz</button><button data-j="exs">Exam<span class="lg"> questions</span></button><button data-j="rts" class="lg">Ratings</button></div>`}[tab];
 app.innerHTML=`<div class="band topic"><div>${ART[s.sec.n]}<p class="crumb">${s.sec.paper} · ${s.sec.name} · ${range(s)}</p><h1>${s.name}</h1><p>${T.lead}</p></div></div><div class="tbar"><div><nav class="tabs" aria-label="${s.name}">${['learn','recap','test'].map(t=>`<a href="#${s.id}-${t}" ${t===tab?'aria-current="page"':''}>${t[0].toUpperCase()+t.slice(1)}</a>`).join('')}</nav>${side}</div></div><div class="wrap" id="tab"></div>`;
 ({learn,recap,test})[tab](s,T,$('#tab'));
}
const mark=(s,tab,el,text,next)=>{ const d=()=>data[s.id]?.[tab]; el.innerHTML=`<button id="mark-${tab}" aria-pressed="${!!d()}">${d()?'Marked as read':text}</button><a href="#${s.id}-${next}">Go to ${next[0].toUpperCase()+next.slice(1)}</a>`; $('button',el).onclick=()=>{save(s.id,{[tab]:!d()});mark(s,tab,el,text,next);}; };

function learn(s,T,el){
 el.innerHTML=`<div class="learn"><nav class="toc" aria-label="On this page">${T.sections.map(x=>`<button data-s="s-${x.id}">${x.nav}</button>`).join('')}</nav><div class="body"><p id="modesay" role="status"></p>${T.sections.map(x=>`<section id="s-${x.id}"><p class="pts">Spec ${x.spec.join(', ')}</p>${f(x.html)}</section>`).join('')}<div class="bar" id="end"></div></div></div>`;
 if(jump&&view()==='ans')save('prefs',{view:'full',essentials:false}); // a specification link opens the notes themselves
 viewer($('.body',el)); mark(s,'learn',$('#end'),'Mark as read','recap'); lively(el); toc($('.toc',el));
 if(jump){const j=jump;jump='';setTimeout(()=>$('#s-'+j)?.scrollIntoView(),60);}
}

// ---- The emergency course
const eData=id=>(data.emergency||{})[id]||{}, stops=EMERGENCY.filter(x=>x.from.every(([t])=>TOPICS[t])), sub=id=>subs.find(s=>s.id===id);
function emergency(){
 if(!stops.length){ app.innerHTML='<div class="band"><div><h1>Emergency course</h1><p>This is still being written.</p></div></div>'; return; }
 const done=stops.filter(x=>eData(x.id).done).length, go=stops.find(x=>!eData(x.id).done)||stops[0];
 app.innerHTML=`<div class="band"><div><h1>Emergency course</h1><p>${stops.length} stops on what comes up most and what most often loses marks, using what examiners say goes wrong.</p><p class="next"><a href="#emergency-${go.id}">${done===stops.length?'Go round again':done?'Carry on':'Start'}: ${go.name}</a></p></div></div>
 <div class="wrap"><p class="edone">${done} of ${stops.length} stops done</p><ol class="stops">${stops.map((x,i)=>{const d=eData(x.id);return `<li data-sec="${sub(x.from[0][0]).sec.n}"><a href="#emergency-${x.id}"><span class="num">${d.done?'✓':i+1}</span><span><b>${x.name}</b>${x.why}</span><small>${[d.quiz!=null?`Quick check: ${d.quiz}%`:'',d.done?'Done':''].filter(Boolean).join(' · ')}</small></a></li>`;}).join('')}</ol></div>`;
}
function stop(x){
 const i=stops.indexOf(x), next=stops[i+1], prev=stops[i-1], parts=x.from.flatMap(([t,ids])=>ids.map(id=>({t,s:TOPICS[t].sections.find(y=>y.id===id)}))), many=x.from.length>1;
 const items=x.from.flatMap(([t,ids])=>{const sp=new Set(ids.flatMap(id=>TOPICS[t].sections.find(y=>y.id===id).spec));return TOPICS[t].quiz.map((q,n)=>[t,n,q[3]]).filter(q=>sp.has(q[2]));});
 app.innerHTML=`<div class="band topic"><div>${ART[sub(x.from[0][0]).sec.n]}<p class="crumb"><a href="#emergency">Emergency course</a> · stop ${i+1} of ${stops.length}</p><h1>${x.name}</h1><p>${x.why}</p></div></div><div class="tbar"><div><nav class="steps" aria-label="Stops">${prev?`<a href="#emergency-${prev.id}" aria-label="Previous stop: ${prev.name}">←</a>`:'<span></span>'}<span class="stopno"><span class="lg">Stop </span>${i+1} of ${stops.length}</span>${next?`<a href="#emergency-${next.id}" aria-label="Next stop: ${next.name}">→</a>`:''}</nav>${views()}</div></div>
 <div class="wrap" id="tab"><div class="learn"><nav class="toc" aria-label="On this page"><button data-s="e-need">What to know first</button>${parts.map(p=>`<button data-s="e-${p.t}-${p.s.id}">${p.s.nav}</button>`).join('')}<button data-s="e-check">Quick check</button></nav><div class="body"><p id="modesay" role="status"></p>
 <section id="e-need"><h2>What to know first</h2>${blocks(x.need)}<aside class="exam"><h4>Where the marks go</h4>${blocks(x.lose)}</aside></section>
 ${parts.map((p,n)=>`<section id="e-${p.t}-${p.s.id}"><p class="pts">${many?sub(p.t).name+' · ':''}Spec ${p.s.spec.join(', ')}</p>${f(p.s.html)}</section>`).join('')}
 <section id="e-check"><h2>Quick check</h2><div class="qz" id="qz"></div><div class="bar" id="end"></div></section></div></div></div>`;
 viewer($('.body')); lively($('#tab')); toc($('.toc'));
 quiz($('#qz'),items,{best:()=>eData(x.id).quiz,score:pc=>save('emergency',{[x.id]:{...eData(x.id),quiz:Math.max(eData(x.id).quiz??0,pc)}})});
 const end=()=>{const d=eData(x.id).done;$('#end').innerHTML=`<button id="edone" aria-pressed="${!!d}">${d?'Stop done':'Mark this stop as done'}</button>${next?`<a href="#emergency-${next.id}">Next stop: ${next.name}</a>`:'<a href="#emergency">Back to the emergency course</a>'}`;$('#edone').onclick=()=>{save('emergency',{[x.id]:{...eData(x.id),done:!d}});end();$('#edone').focus({preventScroll:true});};}; end();
}

// ---- Cards to go over today. A flashcard you have answered comes back after 1, 3, 7, 16 and 35 days, and sooner if you missed it.
// Kept apart from the scores: data.cards = {"group|list|card":{b: step 1-5, d: day it is next due}}.
const GAPS=[0,1,3,7,16,35], today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const cardKey=(P,g,r)=>P.id+'|'+g.was+'|'+r.c[0], putCard=(k,ok)=>{const o=(data.cards||{})[k],b=ok?Math.min(5,(o?.b??1)+1):1;save('cards',{[k]:{b,d:today()+GAPS[b]}});};
const dueCards=()=>{const C=data.cards||{},t=today();return FACTS.flatMap(P=>P.groups.flatMap(g=>g.rows.map(r=>({P,g,r,k:cardKey(P,g,r)})))).filter(x=>C[x.k]&&C[x.k].d<=t).sort((a,b)=>C[a.k].d-C[b.k].d);};
const dueBox=()=>{const n=dueCards().length,q=Gym.due(),w=[n?`${n} card${n>1?'s':''}`:'',q?`${q} quote${q>1?'s':''}`:''].filter(Boolean).join(' and ');return w?`<div class="today"><div><h2>${w} to go over today</h2><p>${n+q>20?'Do some now and the rest later.':`About ${Math.max(1,Math.round((n+q)/5))} minute${Math.round((n+q)/5)>1?'s':''}, before you forget them.`}</p></div><p class="go2">${n?'<a href="#today">Go over the cards</a>':''}${q?'<a href="#gym">Review the quotes</a>':''}</p></div>`:'';};
function goOver(){
 const all=dueCards(), q=shuffle(all.slice(0,20)), n=q.length, miss=[]; let known=0;
 app.innerHTML=`<div class="band"><div><p class="crumb"><a href="#quick">Quick learn</a></p><h1>Cards to go over today</h1><p>From the lists you have already tested yourself on.</p></div></div><div class="wrap test cards" id="tab"></div>`; const el=$('#tab');
 const card=()=>{ if(!q.length) return end(); const {P,g,r}=q[0];
  el.innerHTML=`<section><div class="track"><i style="width:${known/n*100}%"></i></div><p class="pts">${P.name} · ${known} of ${n} known</p><div class="card"><p class="cue">${g.heads[0]}</p><div class="ask">${show(r.c[0])}${r.two?only2:''}</div><div class="ans" id="fa" aria-live="polite"></div></div><div class="ctl" id="fc"><button class="main" id="fw">Show answer</button></div></section>`;
  $('#fw').onclick=()=>{ $('#fa').innerHTML=r.c.map((c,i)=>i?`<p><span class="cue">${g.heads[i]}</span>${show(c)}</p>`:'').join(''); $('#fc').innerHTML='<button class="main" id="fy">I knew it</button><button id="fn">Not yet</button>';
   $('#fy').onclick=()=>next(true); $('#fn').onclick=()=>next(false); $('#fy').focus({preventScroll:true}); };
  $('#fw').focus({preventScroll:true}); };
 const next=ok=>{ const c=q.shift(); if(!miss.includes(c)) putCard(c.k,ok); if(ok) known++; else { if(!miss.includes(c)) miss.push(c); q.splice(Math.min(4,q.length),0,c); } card(); };
 const end=()=>{ const left=dueCards().length; el.innerHTML=n?`<section><h2>You knew ${n-miss.length} of ${n} first time</h2>${miss.length?`<p>These come back tomorrow:</p><ul class="again">${miss.map(c=>`<li><b>${show(c.r.c[0])}</b><span>${show(c.r.c[1])}</span></li>`).join('')}</ul>`:''}<div class="ctl">${left?`<button class="main" id="ta">Go over ${Math.min(20,left)} more</button>`:'<a class="main" href="#map">Back to topics</a>'}</div></section>`:'<section><h2>Nothing to go over today</h2><p>Test yourself on any Quick learn list. Its cards come back here a few days later, just before you would forget them.</p><div class="ctl"><a class="main" href="#quick">Choose a list</a></div></section>'; if(left&&n) $('#ta').onclick=goOver; };
 card();
}
// ---- Quick learn pages: lists to memorise (facts.js), with the answers hidden on request, and flashcards
const show=t=>t[0]==='@'?`<svg viewBox="0 0 120 110" class="dg kit" role="img" aria-label="Drawing of apparatus">${KIT[t.slice(1)]}</svg>`:inline(t.replace(/\{(#\w+)\} ?/g,'<i class="sw" style="background:$1"></i>'));
const only2='<small class="p2">Paper 2 only</small>';
// x is one page, or a whole group (x.pages) for the mixed test.
function factPage(x,tab){
 const n=x.groups.reduce((a,g)=>a+(g.order||g.rows).length,0), first=(x.pages||[x])[0], P=x.pages?x:x.set;
 app.innerHTML=`<div class="band topic"><div><p class="crumb"><a href="#quick">Quick learn</a> · ${P.name}</p><h1>${x.pages?x.name+': mixed test':x.name}${x.groups.every(g=>g.p2)?only2:''}</h1><p>${x.pages?'Everything in this group, in one set of cards.':x.groups[0].say.length?inline(x.groups[0].say[0]):P.lead}</p></div></div><div class="tbar"><div><nav class="tabs" aria-label="${x.name}">${[['learn','Learn',first.id],['test','Test<span class="lg"> yourself</span>',x.id]].map(([k,t,id])=>`<a href="#facts-${id}-${k}" ${k===tab?'aria-current="page"':''}>${t}</a>`).join('')}</nav>${tab==='learn'?'<button id="hide" class="switch" role="switch" aria-checked="false"><span>Hide <span class="lg">the </span>answers</span><i></i></button>':''}</div></div><div class="wrap" id="tab"></div>`;
 tab==='learn'?factLearn(x,n):factTest(x,x.groups.reduce((a,g)=>a+g.rows.length,0));
}
function factLearn(x,n){
 const P=x.set, next=P.pages[P.pages.indexOf(x)+1], row=(r,g)=>`<tr>${r.c.map((c,i)=>i?`<td><button class="k" tabindex="-1">${show(c)}</button></td>`:`<th scope="row">${show(c)}${r.two&&!g.p2?only2:''}</th>`).join('')}</tr>`;
 const list=g=>`<div class="ladder"><p>${g.ends?.[0]||'First'}</p><ol>${g.order.map(o=>`<li${o.mark?' class="mark"':''}><button class="k" tabindex="-1">${o.n}${o.note?`<small>${o.note}</small>`:''}</button></li>`).join('')}</ol><p>${g.ends?.[1]||'Last'}</p></div>`;
 $('#tab').innerHTML=`<div class="learn"><nav class="toc" aria-label="${P.name}">${P.pages.map(y=>`<a href="#facts-${y.id}-learn"${y===x?' aria-current="page"':''}>${y.name}</a>`).join('')}</nav><div class="body facts"><p id="modesay" role="status"></p>${x.groups.map((g,i)=>`<section>${i?`<h2>${g.t}</h2>`:''}${g.say.slice(i?0:1).map(t=>`<p>${inline(t)}</p>`).join('')}${g.order?list(g):`<div class="scroll"><table class="c${g.heads.length}"><thead><tr>${g.heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${g.rows.map(q=>row(q,g)).join('')}</tbody></table></div>`}</section>`).join('')}
 <div class="bar"><a class="main" href="#facts-${x.id}-test">Test yourself on this</a>${next?`<a href="#facts-${next.id}-learn">Next: ${next.name}</a>`:''}<a href="#facts-${P.id}-test">Mixed test: ${P.short.toLowerCase()}</a></div></div></div>`;
 const b=$('.facts'), ks=$$('.k',b); let on=false;
 const say=()=>$('#modesay').textContent=on?'Say each answer, then tap the row to check it.':`${n} to learn. Read them, hide the answers, then test yourself.`; say();
 const lab=k=>on&&!k.classList.contains('show')?k.setAttribute('aria-label','Hidden, press to reveal'):k.removeAttribute('aria-label');
 $('#hide').onclick=()=>{on=!on;b.classList.toggle('hide',on);ks.forEach(k=>{k.classList.remove('show');k.tabIndex=on?0:-1;lab(k);});$('#hide').setAttribute('aria-checked',on);say();};
 $$('tbody tr,.ladder li',b).forEach(t=>t.onclick=()=>{if(!on)return;const c=$$('.k',t),to=!c.every(k=>k.classList.contains('show'));c.forEach(k=>{k.classList.toggle('show',to);lab(k);});});
 $$('table',b).forEach(t=>{const h=[...t.rows[0].cells].map(c=>c.textContent);$$('tbody tr',t).forEach(q=>[...q.cells].forEach((c,i)=>c.dataset.l=h[i]));});
 const nav=$('.toc'), cur=$('[aria-current]',nav); if(cur) nav.scrollLeft=cur.offsetLeft-nav.offsetLeft-16;
}
function factTest(x,n){
 const el=$('#tab'), key=(g,r)=>g.was+'|'+r.c[0], P=x.pages?x:x.set, all=x.groups.flatMap(g=>g.rows.map(r=>({g,r,k:key(g,r)}))), saved=()=>data.facts?.[x.id]||{}, missed=()=>data.facts?.[P.id]?.missed||[]; // missed cards are kept for the whole group, best scores for each page
 let pick=new Set(x.groups.map(g=>g.t)), swap=false, run=null; el.className='wrap test cards';
 const keep=o=>save('facts',{[x.id]:{...saved(),...o}});
 const intro=()=>{ const miss=all.filter(c=>missed().includes(c.k)), cards=()=>all.filter(c=>pick.has(c.g.t));
  el.innerHTML=`<section><h2>${x.pages?'Mixed flashcards':'Flashcards'}</h2><p>Answer in your head or on paper, then check. Cards you miss come round again until you know them, and every card comes back on the home page a few days later.${saved().best!=null?` Your best first-time score is <b>${saved().best}%</b>.`:''}</p>${x.groups.length>1?`<div class="pick" id="fg" role="group" aria-label="What to include">${x.groups.map((g,i)=>`<button data-i="${i}" aria-pressed="true">${g.t}</button>`).join('')}</div>`:''}${x.flip?'<label class="flip"><input type="checkbox" id="flip"> <span>Ask the other way round: show the answer, name what it is</span></label>':''}<div class="ctl"><button class="main" id="fs"></button>${miss.length?`<button id="fm">Practise the ${miss.length} you missed</button>`:''}</div></section>`;
  const say=()=>{const c=cards().length;$('#fs').textContent=c?`Start with ${c} card${c>1?'s':''}`:'Choose at least one list';$('#fs').disabled=!c;}; say();
  $$('#fg button').forEach(b=>{b.setAttribute('aria-pressed',pick.has(x.groups[b.dataset.i].t));b.onclick=()=>{const t=x.groups[b.dataset.i].t;pick.has(t)?pick.delete(t):pick.add(t);b.setAttribute('aria-pressed',pick.has(t));say();};}); say();
  if($('#flip')){ $('#flip').checked=swap; $('#flip').onchange=e=>swap=e.target.checked; }
  $('#fs').onclick=()=>start(cards()); if(miss.length) $('#fm').onclick=()=>start(miss);
 };
 const start=c=>{ run={q:shuffle(c),n:c.length,known:0,miss:new Set()}; card(); };
 const card=()=>{ const {g,r}=run.q[0], flip=swap&&r.c.length===2, ask=flip?1:0;
  el.innerHTML=`<section><div class="track"><i style="width:${run.known/run.n*100}%"></i></div><p class="pts">${g.t} · ${run.known} of ${run.n} known</p><div class="card"><p class="cue">${g.heads[ask]}</p><div class="ask">${show(r.c[ask])}${r.two?only2:''}</div><div class="ans" id="fa" aria-live="polite"></div></div><div class="ctl" id="fc"><button class="main" id="fw">Show answer</button><button id="fq">Stop</button></div></section>`;
  $('#fw').onclick=()=>{ $('#fa').innerHTML=r.c.map((c,i)=>i===ask?'':`<p><span class="cue">${g.heads[i]}</span>${show(c)}</p>`).join(''); $('#fc').innerHTML='<button class="main" id="fy">I knew it</button><button id="fn">Not yet</button><button id="fq">Stop</button>';
   $('#fy').onclick=()=>next(true); $('#fn').onclick=()=>next(false); $('#fq').onclick=intro; $('#fy').focus({preventScroll:true}); };
  $('#fq').onclick=intro; $('#fw').focus({preventScroll:true});
 };
 const next=ok=>{ const c=run.q.shift(); if(!run.miss.has(c.k)) putCard(cardKey(P,c.g,c.r),ok); if(ok) run.known++; else { run.miss.add(c.k); run.q.splice(Math.min(4,run.q.length),0,c); }
  const m=new Set(missed()); if(!ok) m.add(c.k); else if(!run.miss.has(c.k)) m.delete(c.k); save('facts',{[P.id]:{...(data.facts?.[P.id]||{}),missed:[...m]}}); run.q.length?card():end(); };
 const end=()=>{ const after=x.set&&P.pages[P.pages.indexOf(x)+1], right=run.n-run.miss.size, pc=Math.round(right/run.n*100); if(run.n===n) keep({best:Math.max(saved().best??0,pc)});
  const bad=all.filter(c=>run.miss.has(c.k));
  el.innerHTML=`<section><h2>You knew ${right} of ${run.n} first time</h2>${bad.length?`<p>These needed another look:</p><ul class="again">${bad.map(c=>`<li><b>${show(c.r.c[0])}</b><span>${c.r.c.slice(1).map(show).join(' · ')}</span></li>`).join('')}</ul>`:'<p>Every one right.</p>'}<div class="ctl">${bad.length?'<button class="main" id="fr">Practise those again</button>':''}<button id="fb2"${bad.length?'':' class="main"'}>Choose cards</button>${after?`<a href="#facts-${after.id}-learn">Next: ${after.name}</a>`:''}</div></section>`;
  if(bad.length) $('#fr').onclick=()=>start(bad); $('#fb2').onclick=intro; };
 intro();
}

function recap(s,T,el){
 el.innerHTML=`<p id="hint" role="status">Read it through, then hide the key words and see what you remember.</p><div class="recap" id="rc">${T.recap.map(([h,sp,L])=>`<section><h2>${h}</h2><ul>${L.map(t=>`<li>${f(t.replace(/\[\[(.+?)\]\]/g,'<button class="k" tabindex="-1">$1</button>'))}</li>`).join('')}</ul></section>`).join('')}</div><div class="bar" id="end"></div>`;
 const rc=$('#rc'),ks=$$('.k',rc); let on=false;
 $('#hide').onclick=()=>{on=!on;rc.classList.toggle('hide',on);ks.forEach(k=>{k.classList.remove('show');k.tabIndex=on?0:-1;on?k.setAttribute('aria-label','Hidden, press to reveal'):k.removeAttribute('aria-label');});$('#hide').setAttribute('aria-checked',on);$('#hint').textContent=on?'Say the missing words, then tap each gap to check.':'Read it through, then hide the key words and see what you remember.';};
 rc.onclick=e=>{const k=e.target.closest('.k');if(k&&on){k.classList.toggle('show');k.classList.contains('show')?k.removeAttribute('aria-label'):k.setAttribute('aria-label','Hidden, press to reveal');}};
 mark(s,'recap',$('#end'),'Mark as read','test');
}

// ---- Exam-style questions. Answers are judged by level, so the reader compares their own with a plan, a model answer and a checklist, then picks a level.
const BANDS={12:[['1','1–3','A few basic points, one-sided'],['2','4–6','Two sides, but simply listed'],['3','7–9','Developed on both sides, reasoned judgement'],['4','10–12','Arguments weighed throughout, conclusion fully justified']],10:[['1','1–3','A few basic points, one-sided'],['2','4–6','Two sides, but simply listed'],['3','7–8','Developed on both sides, reasoned judgement'],['4','9–10','Arguments weighed throughout, conclusion fully justified']],6:[['1','1–3','Mostly describes. Reasons not developed'],['2','4–6','Reasons fully explained, with religious terms and why they matter']],4:[['1','1–2','Points named, but not developed'],['2','3–4','Two different points, each developed']],3:[['1','1–2','One or two correct points'],['2','3','Three different points']]};
const SIDE={for:'Agrees',against:'Challenges',both:'Both ways'};
const STEP={A:['Argument','for','Agrees'],C:['Counter','against','Challenges'],R:['Rebuttal','both','Tests the counter']}, PEE=['Point','Evidence','Explain'];
const conc=q=>`<div class="pl judge"><b>${q.deep?'Conclusion: your judgement':'Conclusion'}</b><p>${q.judge}</p></div>`;
const plan=q=>q.plan.length?`<div class="plan"><h5>Essay plan</h5>${q.open?`<div class="pl judge"><b>Introduction</b><p>${q.open}</p></div>`:''}${q.steps.map(([s,...p])=>`<div class="pl ${STEP[s][1]}"><b>${STEP[s][0]}</b><i>${STEP[s][2]}</i>${p.map((t,i)=>`<p><b class="pee">${PEE[i]}</b> ${t}</p>`).join('')}</div>`).join('')}${q.steps.length?conc(q)+'<h5>Other points you could use</h5>':''}${q.plan.map(([h,k,t])=>`<div class="pl ${k}"><b>${h}</b><i>${SIDE[k]}</i><p>${t}</p></div>`).join('')}${q.deep?`<div class="pl judge"><b>Conclusion: the deeper reason</b><p>${q.deep}</p></div>`:''}${q.steps.length?'':conc(q)}</div>`:'';
const asked=q=>`<p class="ask1"><span class="mk">${q.marks} marks</span>${q.marks>9?q.q.replace(/((?:Evaluate|Discuss) this statement).*/,'$1.'):q.q}</p>${q.marks>9?`<p class="use">${q.marks===12?'Show that you have considered different points of view, and refer to at least one religion.':'Consider the arguments for and against. Include Christian teachings, different Christian views, your own reasoned opinion and a balanced conclusion.'}</p>`:''}`;
const models=q=>`<div class="model"><h5>${q.marks===10?'Part of a top answer':'Model answer'}</h5>${q.model.map((p,i)=>`${q.steps.length?`<h6>${['Introduction','Argument','Counter','Rebuttal','Conclusion'][i]}</h6>`:''}<p>${p}</p>`).join('')}</div>`;
function test(s,T,el){
 el.className='wrap test'; el.innerHTML=`<section class="noprint" id="qzs"><h2>Quick quiz</h2><div class="qz" id="qz"></div></section><section id="exs"><h2>Exam-style questions</h2><p class="noprint">Plan or write your answer first, here or on paper. Then compare it, tick what you included and choose your level. <a href="#guide">How each question works</a></p><div id="ex">${T.exam.map((q,i)=>`<div class="eq" data-i="${i}"><h3>${i+1}. ${q.title}</h3><p class="pts">Spec ${q.spec}</p>${q.intro}<div class="part">${asked(q)}<textarea id="a-${s.id}-${i}" aria-label="Your answer to question ${i+1}" placeholder="${q.marks>9?'Your plan or answer':'Your answer'}"></textarea><button data-open aria-expanded="false">Show ${q.marks>9?'plan and answer':'answer'}</button><div class="sch" hidden>${plan(q)}${models(q)}<h5>Did yours include…</h5>${q.list.map((m,k)=>`<label><input type="checkbox" id="m-${s.id}-${i}-${k}"><span>${m}</span></label>`).join('')}${q.warn?`<p><b>Watch out:</b> ${q.warn}</p>`:''}<h5>Which level was it?</h5><div class="bands" role="group" aria-label="Level">${BANDS[q.marks].map(([n,m,t])=>`<button data-b="${n}" aria-pressed="false"><b>Level ${n}</b> <span>${m} marks</span><small>${t}</small></button>`).join('')}</div></div></div></div>`).join('')}</div></section><section class="noprint" id="rts"><h2>How confident do you feel?</h2><p>Red: not confident. Amber: nearly there. Green: confident. These also show on the Specification page.</p><div id="rate">${s.pts.map(p=>row(s,p)).join('')}</div>${after(s)?`<div class="bar"><a href="#${after(s).id}-learn">Next topic: ${after(s).name}</a></div>`:''}</section>`;
 $('.jumps').onclick=e=>{const b=e.target.closest('button');if(b)$('#'+b.dataset.j).scrollIntoView({behavior:smooth});};
 $('#rate').onclick=rate; lively(el);
 const ticks={...(data[s.id]?.ticks||{})}, drafts=local.get('draft-'+s.id);
 $$('#ex textarea').forEach(t=>{t.value=drafts[t.id]||'';t.oninput=()=>{drafts[t.id]=t.value;local.set('draft-'+s.id,drafts);};});
 $$('#ex input').forEach(c=>{const k=c.id.slice(3+s.id.length);c.checked=!!ticks[k];c.onchange=()=>{ticks[k]=c.checked;save(s.id,{ticks:{...ticks}});};});
 const lev=()=>$$('#ex .eq').forEach(q=>$$('.bands button',q).forEach(b=>b.setAttribute('aria-pressed',(data[s.id]?.levels||{})[q.dataset.i]===b.dataset.b))); lev();
 $('#ex').onclick=e=>{const v=e.target.closest('[data-b]');if(v){const i=v.closest('.eq').dataset.i,L={...(data[s.id]?.levels||{})};L[i]=L[i]===v.dataset.b?'':v.dataset.b;save(s.id,{levels:L});lev();return;}const b=e.target.closest('[data-open]');if(!b)return;const d=b.nextElementSibling;d.hidden=!d.hidden;b.textContent=(d.hidden?'Show':'Hide')+b.textContent.slice(4);b.setAttribute('aria-expanded',!d.hidden);};
 quiz($('#qz'),T.quiz.map((q,i)=>[s.id,i]),{best:()=>data[s.id]?.quiz,score:pc=>save(s.id,{quiz:Math.max(data[s.id]?.quiz??0,pc),quizLast:pc}),missed:()=>(data[s.id]?.wrong||[]).filter(i=>i<T.quiz.length).map(i=>[s.id,i])});
}

// ---- Quick learn: every list of people, events, figures and key words, section by section
function quick(){
 app.innerHTML=`<div class="band"><div><h1>Quick learn</h1><p>Quotes, arguments, examples and key words. Each page is one short list with a self-test.</p><p class="next"><a href="#gym">Open the quote gym</a><a class="alt" href="#who">Play: who said it?</a><a class="alt" href="#quickfire">Ten quick-fire questions</a></p></div></div><div class="wrap ql">${dueBox()}<div class="qlg">${FACTS.map(x=>`<div><h3>${x.short}</h3><p>${x.why}</p>${x.pages.map(y=>{const b=data.facts?.[y.id]?.best;return `<a href="#facts-${y.id}-learn">${y.name}${b!=null?`<small>${b}%</small>`:''}</a>`;}).join('')}<a class="mix" href="#facts-${x.id}-test">Mixed test</a></div>`).join('')}</div></div>`;
}
// ---- Every 12-mark and 10-mark question in the notes, with its plan
let ek='', eh=false;
function essays(){
 const all=ready.flatMap(s=>TOPICS[s.id].exam.map((q,i)=>({s,q,i}))).filter(x=>x.q.marks>9), k=SPEC.find(S=>location.hash==='#essays-'+S.key); if(k) ek=k.key;
 const L=all.filter(x=>!ek||x.s.sec.key===ek);
 app.innerHTML=`<div class="band"><div><h1>Essay plans</h1><p>Every 12-mark question (Paper 1) and 10-mark question (Paper 2) on this site, with a plan. Try your own first. The 12-mark plans go: introduction, argument, counter, rebuttal, conclusion. The 10-mark plans end with the deeper reason why Christians disagree.</p></div></div><div class="wrap test ess2"><div class="pick" id="ek" role="group" aria-label="Section"><button data-k="" aria-pressed="${!ek}">All</button>${SPEC.map(S=>`<button data-k="${S.key}" aria-pressed="${ek===S.key}">${S.name}</button>`).join('')}</div><p class="count2">${L.length} questions. <a href="#guide">How to write the essay</a></p>${L.map(({s,q,i})=>`<details class="eplan" data-sec="${s.sec.n}"><summary><span>${q.q.replace(/ (Evaluate|Discuss) this statement.*/,'')}</span><small>${q.marks} marks · ${s.sec.name} · ${s.name}</small></summary>${q.intro}${plan(q)}${models(q)}${q.warn?`<p><b>Watch out:</b> ${q.warn}</p>`:''}<p><a href="#${s.id}-learn">Notes on this topic</a></p></details>`).join('')}</div>`;
 $('#ek').onclick=e=>{const b=e.target.closest('button');if(!b)return;ek=b.dataset.k;if(location.hash!=='#essays')history_replace('#essays');essays();$(`#ek [data-k="${ek}"]`).focus({preventScroll:true});};
}
const history_replace=h=>{window.history.replaceState(null,'',h);here=h.slice(1);};
// ---- How each exam question works (guide.js)
function guide(){
 const G=GUIDE.trim().split(/^## /m).filter(x=>x.trim()).map(s=>{const n=s.indexOf('\n'),[id,nav]=s.slice(0,n).split('|').map(x=>x.trim());return {id,nav,html:blocks(s.slice(n+1))};});
 app.innerHTML=`<div class="band"><div><h1>Exam guide</h1><p>What each question wants, how to lay out your answer and what the top level looks like.</p></div></div><div class="wrap" id="tab"><div class="learn"><nav class="toc" aria-label="On this page">${G.map(x=>`<button data-s="g-${x.id}">${x.nav}</button>`).join('')}</nav><div class="body">${G.map(x=>`<section id="g-${x.id}">${x.html}</section>`).join('')}</div></div></div>`;
 lively($('#tab')); toc($('.toc'));
}
// ---- A game: match each quote or argument to the person it comes from
let run2=null;
function who(){
 const pool=BANK.filter(e=>'qa'.includes(e.kind)&&!e.who.startsWith('Modern')), clean=t=>inline(t.replace(/^(\*\*)?“|”(\*\*)?$/g,'$1$2'));
 const deal=()=>{run2={L:shuffle(pool).slice(0,10),at:0,miss:[]};};
 const draw=()=>{const r=run2,done=r.at>=r.L.length,e=r.L[r.at];
  let o=[];if(!done){const near=shuffle([...new Set(pool.filter(x=>x.who!==e.who&&x.kind===e.kind).map(x=>x.who))]).slice(0,3);o=shuffle([e.who,...near]);}
  app.innerHTML=`<div class="band"><div><p class="crumb"><a href="#quick">Quick learn</a></p><h1>Who said it?</h1><p>Ten quotes and arguments. Naming the right person makes a point sound certain.</p></div></div><div class="wrap ordg">${done?`<div class="done2"><p class="stem">You got ${10-r.miss.length} out of 10.</p>${r.miss.length?`<ul class="again">${r.miss.map(x=>`<li><b>${x.who}</b><span>${clean(x.n||x.t)} <small>${x.src}</small></span></li>`).join('')}</ul>`:'<p>Every one right.</p>'}<button class="main" id="og">Play again</button></div>`:`<div class="track"><i style="width:${r.at*10}%"></i></div><p class="pts">${r.at+1} of 10</p><blockquote class="wq">${e.kind==='q'?`“${clean(e.t)}”`:clean(e.t)}</blockquote><div class="opts">${o.map(w=>`<button data-w="${w}">${w}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`}</div>`;
  if(done) $('#og').onclick=()=>{deal();draw();}; else $('.ordg .opts').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const ok=b.dataset.w===e.who;$$('.ordg .opts button').forEach(x=>{x.disabled=true;if(x.dataset.w===e.who)x.classList.add('right');});if(!ok){b.classList.add('wrong');r.miss.push(e);}
   $('#fb').innerHTML=`<p class="why"><span class="${ok?'good':'miss'}">${ok?'Correct.':'Not quite.'}</span> ${e.who}, ${e.src}. ${inline(e.u)}</p><button class="main" id="nx">${r.at<9?'Next':'See your score'}</button>`;$('#nx').onclick=()=>{r.at++;draw();};$('#nx').focus({preventScroll:true});};};
 deal(); draw();
}
// items: [topic id, question number]. o.best() and o.score(percent) read and save the score; o.missed() lists earlier mistakes.
function quiz(el,items,o){
 let run=null; const Q=([t,i])=>TOPICS[t].quiz[i];
 const start=its=>{run={it:shuffle(its),at:0,wrong:[],full:its.length===items.length};ask();};
 const intro=()=>{const last=o.missed?.()||[];el.innerHTML=`<p>${items.length} questions, marked as you go.${o.best()!=null?` Your best score is <b>${o.best()}%</b>.`:''}</p><div class="ctl"><button class="main" id="qs">Start the quiz</button>${last.length?`<button id="qw">Practise the ${last.length} you missed</button>`:''}</div>`;$('#qs').onclick=()=>start(items);if(last.length)$('#qw').onclick=()=>start(last);};
 const ask=()=>{const it=run.it[run.at],[q,opt,why]=Q(it),ord=shuffle(opt.map((_,j)=>j));
  el.innerHTML=`<div class="track"><i style="width:${run.at/run.it.length*100}%"></i></div><p class="pts">Question ${run.at+1} of ${run.it.length}</p><p class="stem">${q}</p><div class="opts">${ord.map(j=>`<button data-j="${j}">${opt[j]}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
  $('.opts',el).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=b.dataset.j==='0';$$('.opts button',el).forEach(x=>{x.disabled=true;if(x.dataset.j==='0')x.classList.add('right');});if(!ok){b.classList.add('wrong');run.wrong.push(it);}
   $('#fb').innerHTML=`<p class="why"><span class="${ok?'good':'miss'}">${ok?'Correct.':'Not quite.'}</span> ${why}</p><button class="main" id="nx">${run.at+1<run.it.length?'Next question':'See your score'}</button>`;$('#nx').onclick=()=>{run.at++;run.at<run.it.length?ask():end();};$('#nx').focus({preventScroll:true});};};
 const end=()=>{const n=run.it.length,bad=run.wrong,r=n-bad.length,pc=Math.round(r/n*100);
  for(const t of new Set(run.it.map(x=>x[0]))){const asked=run.it.filter(x=>x[0]===t).map(x=>x[1]),miss=bad.filter(x=>x[0]===t).map(x=>x[1]);save(t,{wrong:[...(data[t]?.wrong||[]).filter(i=>!asked.includes(i)),...miss]});}
  if(run.full)o.score(pc);
  el.innerHTML=`<p class="stem">You got ${r} out of ${n}.</p>${bad.length?`<p>Look at these again:</p><ul>${bad.map(x=>`<li>${Q(x)[0]} <b>${Q(x)[1][0]}</b> (spec ${Q(x)[3]})</li>`).join('')}</ul>`:'<p>Every one right.</p>'}<div class="ctl"><button class="main" id="qs">${bad.length?'Practise the ones you missed':'Take it again'}</button>${bad.length?'<button id="qa">Take the whole quiz again</button>':''}</div>`;
  $('#qs').onclick=()=>start(bad.length?bad:items);if(bad.length)$('#qa').onclick=()=>start(items);};
 intro();
}

// ---- A game: ten questions from the Quick learn lists. The wrong answers come from the same list.
let qk='';
function quickfire(){
 const word=t=>t.replace(/<[^>]+>/g,'').trim().toLowerCase();
 const deal=()=>{const pool=(qk?FACTS.filter(x=>x.id===qk):FACTS).flatMap(x=>x.groups).filter(g=>!g.order&&new Set(g.rows.map(r=>word(r.c[1]))).size>3).flatMap(g=>g.rows.map(r=>({g,r})));run2={L:shuffle(pool).slice(0,10),at:0,miss:[]};};
 const draw=()=>{const R=run2,n=R.L.length,done=R.at>=n,{g,r}=R.L[R.at]||{};
  let o=[];if(!done){const seen=new Set([word(r.c[1])]);o=[r.c[1]];for(const x of shuffle(g.rows))if(o.length<4&&!seen.has(word(x.c[1]))){seen.add(word(x.c[1]));o.push(x.c[1]);}o=shuffle(o);}
  app.innerHTML=`<div class="band"><div><p class="crumb"><a href="#quick">Quick learn</a></p><h1>Quick-fire questions</h1><p>Ten questions from the lists you need to know by heart.</p></div></div><div class="wrap ordg"><div class="pick" id="qk" role="group" aria-label="What to include"><button data-k="" aria-pressed="${!qk}">Everything</button>${FACTS.map(x=>`<button data-k="${x.id}" aria-pressed="${x.id===qk}">${x.name}</button>`).join('')}</div>${done?`<div class="done2"><p class="stem">You got ${n-R.miss.length} out of ${n}.</p>${R.miss.length?`<ul class="again">${R.miss.map(({r})=>`<li><b>${show(r.c[0])}</b><span>${show(r.c[1])}</span></li>`).join('')}</ul>`:'<p>Every one right.</p>'}<button class="main" id="og">Play again</button></div>`:`<div class="track"><i style="width:${R.at/n*100}%"></i></div><p class="pts">${R.at+1} of ${n} · ${g.t}</p><div class="card qf"><p class="cue">${g.heads[0]}</p><div class="ask">${show(r.c[0])}${r.two||g.p2?only2:''}</div></div><p class="cue">${g.heads[1]}</p><div class="opts">${o.map((t,i)=>`<button data-i="${i}">${show(t)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`}</div>`;
  $('#qk').onclick=e=>{const b=e.target.closest('button');if(b){qk=b.dataset.k;const y=scrollY;deal();draw();scrollTo(0,y);$(`#qk [data-k="${qk}"]`).focus({preventScroll:true});}};
  if(done) $('#og').onclick=()=>{deal();draw();}; else $('.ordg .opts').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=o[b.dataset.i]===r.c[1];$$('.ordg .opts button').forEach(x=>{x.disabled=true;if(o[x.dataset.i]===r.c[1])x.classList.add('right');});if(!ok){b.classList.add('wrong');R.miss.push({g,r});}
   $('#fb').innerHTML=`<p class="why"><span class="${ok?'good':'miss'}">${ok?'Correct.':'Not quite.'}</span>${r.c.length>2?' '+r.c.slice(2).map((c,i)=>`${g.heads[i+2]}: ${show(c)}`).join('. '):''}</p><button class="main" id="nx">${R.at+1<n?'Next':'See your score'}</button>`;$('#nx').onclick=()=>{const y=scrollY;R.at++;draw();scrollTo(0,y);};$('#nx').focus({preventScroll:true});};};
 deal(); draw();
}
// Pages remember how far down you were, so changing tab or coming back returns you to the same place.
const seen={}; let here='';
function route(){
 cells.forEach(c=>c.stop()); cells=[]; spy=null;
 const h=location.hash.slice(1), m=h.match(/^(.+)-(learn|recap|test)$/), s=m&&ready.find(x=>x.id===m[1]), e=h.startsWith('emergency-')&&stops.find(x=>'emergency-'+x.id===h);
 const fid=h.startsWith('facts-')&&m?m[1].slice(6):'', whole=fid&&FACTS.find(y=>y.id===fid), x=fid&&(whole?(m[2]==='test'?whole:whole.pages[0]):FPAGES.find(y=>y.id===fid));
 const sec=s?s.sec.n:x?(x.set||x).sec:e?sub(e.from[0][0]).sec.n:''; if(sec) app.dataset.sec=sec; else delete app.dataset.sec;
 $$('#top nav a').forEach(a=>a.removeAttribute('aria-current')); const nav=n=>$('#nav-'+n).setAttribute('aria-current','page');
 const pages={emergency,checklist,quick,guide,essays}, base=h.startsWith('essays')?'essays':h;
 if(s) topic(s,m[2]); else if(x){ nav('quick'); factPage(x,m[2]); } else if(e){ nav('emergency'); stop(e); } else if(h==='today'){ nav('quick'); goOver(); } else if(h==='quickfire'){ nav('quick'); quickfire(); } else if(h==='gym'){ nav('quick'); Gym.home(app); } else if(h==='who'){ nav('quick'); who(); } else if(pages[base]){ nav(base); pages[base](); } else { nav('map'); map(); }
 document.title=(s?s.name:x?(x.pages?x.name:x.set.name+', '+x.name):e?e.name:{emergency:'Emergency course',checklist:'Specification',quick:'Quick learn',guide:'Exam guide',essays:'Essay plans',quickfire:'Quick-fire questions',today:'Cards to go over today',who:'Who said it?',gym:'Quote gym'}[base]||'RS 4RS1 revision')+(s||x||e||pages[base]||h==='who'||h==='gym'||h==='quickfire'||h==='today'?' · RS 4RS1':'');
 here=h;
}
// Light or dark: follows the device until the button is used, then remembers the choice.
const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, ICON={sun:icon('M12 7.500a4.500 4.500 0 1 0 0 9a4.500 4.500 0 0 0 0-9M12 1.500V4M12 20v2.500M1.500 12H4M20 12h2.500M4.600 4.600l1.700 1.700M17.700 17.700l1.700 1.700M4.600 19.400l1.700-1.700M17.700 6.300l1.700-1.700'),moon:icon('M20.500 14.500A9 9 0 1 1 9.500 3.500a7 7 0 0 0 11 11z'),grow:icon('M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6'),shrink:icon('M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6')};
const th=$('#theme'), root=document.documentElement, night=matchMedia('(prefers-color-scheme:dark)'), isDark=()=>root.dataset.theme?root.dataset.theme==='dark':night.matches;
const theme=()=>{ if(data.prefs.theme) root.dataset.theme=data.prefs.theme; const to=isDark()?'Light mode':'Dark mode'; th.innerHTML=ICON[isDark()?'sun':'moon']; th.title=to; th.setAttribute('aria-label',to); cells.forEach(c=>c.draw?.()); };
th.hidden=false; th.onclick=()=>{ save('prefs',{theme:isDark()?'light':'dark'}); theme(); }; night.addEventListener('change',theme); theme();
const fs=$('#full');
if(document.fullscreenEnabled){ fs.hidden=false; fs.onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p?.catch(()=>{fs.hidden=true;});}; const lab=()=>{const on=document.fullscreenElement,t=on?'Exit full screen':'Full screen';fs.innerHTML=ICON[on?'shrink':'grow'];fs.title=t;fs.setAttribute('aria-label',t);}; lab(); document.addEventListener('fullscreenchange',lab); }
addEventListener('scroll',()=>{ if(location.hash.slice(1)===here) seen[here]=scrollY; spy?.(); },{passive:true});
let back=false, clicked=false; addEventListener('popstate',()=>{ back=!clicked; });
document.addEventListener('click',e=>{ clicked=!!e.target.closest('a[href^="#"]'); if(clicked) setTimeout(()=>clicked=false,80); },true);
addEventListener('hashchange',()=>{
 const base=h=>h.replace(/-(learn|recap|test)$/,''), old=here, now=location.hash.slice(1), prev=seen[old]||0, y=seen[now], j=jump; route(); if(j) return;
 // Going back returns to the old place. Changing tab does too, or shows the top of the new tab without moving the bar. Anything else starts at the top.
 const tab=old!==now&&base(old)===base(now), band=$('.band');
 const to=back?y||0:tab?y??Math.min(prev,band.offsetTop+band.offsetHeight):0; back=false; scrollTo(0,to);
 if(to) setTimeout(()=>{ if(location.hash.slice(1)===now) scrollTo(0,to); },70); }); // again once the animations have taken up their space
route();
}
