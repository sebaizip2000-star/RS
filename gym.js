// The quote gym: learning quotes by recalling them. One theme at a time, four new quotes a round, and missed quotes return sooner than known ones.
// It uses the exact quotes in bank.js that have a point below, and only their bold words. Keep ids: saved progress uses them.
// Progress: Store.data.gym = {quoteId:{b:box 1-5, d:day it is next due}}. A quote enters box 1 the first time it is recalled.
const GYMPOINTS=`
gen1-1 | The universe has a purpose, because someone chose to make it.
gen1-27 | Every person has dignity, whoever they are.
gen1-28 | People were given authority over nature, and told to have families.
gen1-31 | The world was made without evil in it.
gen2-15 | Humans are stewards, who must look after the earth for God.
deut6 | There are not three gods. Christians believe in one, even though they speak of the Trinity.
ps24 | The world belongs to God, so people have no right to ruin it.
ps19 | The beauty and size of the universe point to a creator.
godislove | God’s whole nature is caring. This is what omnibenevolent means.
apostlescreed | The Church says in its creed that God is all-powerful and made everything.
paley | Things that work together for a purpose need a designer.
francis-earth | People must not treat nature as if they owned it.
justthere | The universe does not need a cause or an explanation.
allsinned | Nobody is perfect, so everyone needs forgiveness.
oneman | Original sin: Adam’s disobedience affected the whole human race.
wages | Doing wrong separates us from God, but Jesus offers a way back.
idontdo | People often know what is right and still choose wrong.
predestined | God already knows, and has chosen, who will be saved.
allsaved | God wants everyone in heaven, so he would not choose only a few.
confess | God always forgives people who own up to what they did wrong.
condemnedfree | There is no God to guide us, so we alone are responsible for our choices.
dna | We have no real free will, because our genes control us.
job1 | Believers can keep trusting God even when they lose everything.
bornblind | Suffering is not a punishment for a person’s sins.
forsaken | Jesus understands suffering, because he felt completely alone.
perseverance | Pain can make a person’s character stronger.
alltogether | God can bring something good out of bad events.
separate | However bad life gets, God stays with his people.
lewis | God uses suffering to make people pay attention.
epicurus | If God could stop suffering and does not, he is not good or not powerful.
indifference | There is no reason for suffering, because nobody designed the universe.
judgement | There are two places a person may go after death.
paradise | Heaven begins straight after death, even for a criminal who repents.
resurrection | Believing in Jesus means that death is not the end.
mansions | Jesus promised that there is a place ready in heaven.
grace | Salvation is a gift from God. Nobody can earn it.
raised | The body that rises after death will be different, and will not decay.
deadfaith | Believing is not enough. A Christian must also do good.
dieonce | We live one life and then answer for it, so there is no reincarnation.
restless | People are only truly happy when they find God.
hawking | Heaven is only a comforting story.
makeshimself | Life has no given purpose, so each person must create their own.
ex20-13 | God forbids taking an innocent life.
ps139 | God is at work in the unborn child.
jer1 | God has a plan for each person even before the womb.
temple | The body belongs to God, so it must not be harmed or misused.
t-conception | For Catholics, life must be protected from its very first moment.
t-sacred | Life is holy, because it comes from God.
stewards | Our lives are on loan from God, so euthanasia is wrong.
leo | Something can be allowed by the law and still be wrong.
ce-abortion | The Church of England is against abortion, but accepts rare exceptions.
gen2-24 | Marriage joins two people completely, for life.
ex20-12 | Children should respect and care for their parents.
ps127 | Having a family is a gift from God.
divorce | Marriage is permanent, so people must not end it.
remarry | A second marriage while the first partner is alive is wrong.
children | Young people matter to Jesus and belong in the Church.
celibate | Being single is a good way to live for God.
hislove | A husband’s care should be as self-giving as that of Jesus.
subject | Some Christians say that the man leads the family.
t-marriagesac | For Catholics, the purpose of marriage includes having and raising children.
vows | Marriage should last whatever happens, until one partner dies.
ps34 | Christians must work actively for an end to conflict.
is2 | One day, weapons will become tools for growing food.
peacemakers | Jesus praised people who bring an end to fighting.
cheek | Do not hit back when somebody attacks you.
enemies | Christians should care even about people who hurt them.
sword | Violence only leads to more violence.
forgivethem | Jesus pardoned the people who were killing him.
friends | Giving up your life for others is the highest act there is.
notpeace | Following Jesus can cause conflict, so some use this against pacifism.
overcome | The right answer to cruelty is kindness.
darkness | Hatred cannot be ended by more hatred.
nofuture | A country cannot heal after injustice unless people make up.
gen9-6 | A murderer deserves to die, because life is sacred.
ex21-24 | The punishment should equal the crime.
micah | God expects fair and merciful behaviour, with humility.
ez33 | God wants criminals to change, not to be executed.
mustforgive | If you hold a grudge, God will not pardon you.
seventy | There is no limit to how often you should forgive.
firststone | Nobody is good enough to condemn somebody else to death.
nocondemn | Jesus gave a second chance, but expected a change of life.
vengeance | Punishing out of anger is wrong. Leave it to God.
authorities | Christians should obey the law and the government.
avenger | The state has the right to use force against criminals.
restore | The aim of dealing with offenders is to help them back.
obeygod | Christians may break a law that goes against their faith.
inadmissible | The Catholic Church says that executing people is never acceptable.
unjust | People do not have to obey a law that is morally wrong.
lev19 | Migrants must be treated fairly.
prov31 | Christians must speak up for people who have no voice.
neighbour | Treat other people as well as you treat yourself.
golden | The Golden Rule: act towards others as you would like them to act.
goodsam | Help anyone in need, even someone from a group you dislike.
loveoneanother | Jesus gave his followers one clear command about each other.
allone | Race, status and sex make no difference to God.
quiet | Some Churches use this to say that women should not lead.
nofavour | God treats people from every nation the same.
liar | You cannot claim to love God while being racist.
injustice | Unfair treatment of one group is everybody’s problem.
dream | People should be valued for who they are, not for their race.
udhr1 | The United Nations says that everyone has equal value from birth.
udhr18 | Everybody may choose and follow a religion, or none.
goodnews | Christians have a duty to spread their faith.
way | Exclusivism: only Christianity leads to God.
truholy | Catholics respect the good in other religions.
amos | God wants fairness for the poor, flowing without stopping.
sheep | Helping a hungry person is helping Jesus himself.
least | However unimportant someone seems, serving them is serving Christ.
needle | Wealth can make it very hard to reach heaven.
sellall | Jesus told a rich man to give up everything he owned.
burdens | Christians should share each other’s troubles.
moneyroot | Greed leads people into wrongdoing.
cheerful | Charity should be given gladly, not because you feel forced.
givebetter | Being generous makes you happier than getting things.
inneed | Ignoring a poor person shows that you do not really love God.
fishers | Jesus called ordinary people to bring others to him.
cross | Being a disciple means sacrifice.
serve | Jesus came as a servant, and died to set people free.
finished | On the cross, Jesus completed his work of saving people.
john1 | The incarnation: God became a human being.
beloved | God himself said who Jesus was, at his baptism.
centurion | Even a Roman soldier saw who Jesus really was.
risen | The tomb was empty on Easter morning.
saviour | The angels said that this baby would rescue people.
emmanuel | In Jesus, God came to be among his people.
vain | Christianity depends on Easter being true.
tempted | Jesus was fully human, but never did wrong.
cheapgrace | Accepting forgiveness without changing your life is worthless.
comeanddie | Bonhoeffer: following Jesus may cost you everything.
peter | Catholics use this to show that the Pope has authority from Jesus.
onebody | Every member of the Church has a different and useful part to play.
scripture | The Bible comes from God, so it has authority.
mediator | People can go to God through Jesus, without needing a priest or a saint.
priesthood | All believers can serve God directly, not only the clergy.
supper | Jesus told his followers to share bread to remember him.
room | Private prayer is more sincere than showing off.
twoorthree | Worshipping with others matters, because Jesus is present.
lordsprayer | Jesus gave a model prayer: praise God first, then ask for what you need.
water | Baptism is needed for salvation.
buried | Being baptised means dying to the old life and starting again.
nocease | Prayer should be part of all of daily life.
`;
const Gym=(()=>{
const TEXTS=Object.fromEntries(Object.entries(THEMES).map(([k,name])=>[k,{name}])), P2=['jesus','church','worship'];
const GYM=GYMPOINTS.trim().split('\n').map(l=>{const [id,p]=l.split(' | '),e=BANK.find(x=>x.id===id);if(!e||e.kind!=='q'||!p)throw Error('Gym: '+l);const b=[...e.t.matchAll(/\*\*(.+?)\*\*/g)].map(m=>m[1].replace(/[“”]/g,'').replace(/[,;:]$/,''));return {...e,p,text:e.themes[0],plain:b.join(' … '),full:e.t.replace(/^(\*\*)?“|”(\*\*)?\.?$/g,'$1$2')};});
const GAP=[0,1,3,7,16,35], today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)], mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const st=id=>(Store.data.gym||{})[id], put=(id,ok)=>{const o=st(id),b=ok?Math.min(5,(o?.b||0)+1):1;Store.save('gym',{[id]:{b,d:today()+(ok?GAP[b]:0)}});};
const words=t=>t.replace(/\*\*/g,'').split(/\s+/).filter(w=>/[a-z0-9]/i.test(w)), norm=w=>w.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9']/g,'').replace(/^'+|'+$/g,'').replace(/pp'd$/,'pped');
const wb=t=>inline(t).replace(/<b>(.+?)<\/b>/g,'<mark>$1</mark>'), clue=e=>words(e.plain).map(w=>{const m=w.match(/[A-Za-z0-9]/);return m?w.slice(0,m.index+1)+'<u>'+'_'.repeat(Math.max(1,w.slice(m.index+1).replace(/[^A-Za-z0-9]/g,'').length))+'</u>':w;}).join(' ');
const who=e=>['Old Testament','Other New Testament writers','The Gospel writers'].includes(e.who)?e.src:`${e.who}, ${e.src}`;
const sets=()=>Object.keys(THEMES).map(id=>({id,L:GYM.filter(e=>e.text===id)})).filter(s=>s.L.length);
const due=L=>L.filter(e=>{const s=st(e.id);return s&&s.d<=today();}), fresh=L=>L.filter(e=>!st(e.id)), solid=L=>L.filter(e=>(st(e.id)?.b||0)>=3).length;
const meter=L=>{const n=[0,0,0];L.forEach(e=>{const b=st(e.id)?.b||0;n[b>=3?0:b?1:2]++;});return `<span class="gm" role="img" aria-label="${n[0]} known well, ${n[1]} being learnt, ${n[2]} new"><i class="a" style="width:${n[0]/L.length*100}%"></i><i class="b" style="width:${n[1]/L.length*100}%"></i></span>`;};
const say=()=>!!Store.data.prefs.sayit;

function home(app){
 const S=sets(), D=due(GYM), row=s=>{const d=due(s.L).length,f=fresh(s.L).length;return `<button class="gs" data-t="${s.id}"><b>${TEXTS[s.id].name}</b>${meter(s.L)}<small>${solid(s.L)} of ${s.L.length} known well${d?` · <strong>${d} to review today</strong>`:''}${!d&&!f?' · all learnt for now':''}</small></button>`;};
 app.innerHTML=`<div class="band"><div><h1>Quote gym</h1><p>Four new quotes a round, about five minutes. You bring each quote back from memory, because that is what makes it stick.</p>${D.length?`<p class="next"><button id="gd">Review today’s ${D.length} quote${D.length>1?'s':''}</button></p>`:''}</div></div>
 <div class="wrap gym"><ol class="chain"><li><b>Meet</b> four quotes</li><li><b>Fill</b> the key words</li><li><b>Recall</b> the whole quote</li><li><b>Use</b> it in a question</li></ol>
 <h2>Paper 1: Beliefs and Values</h2><p class="gn">Learn the short phrase, not the whole verse. Two or three quotes on each theme are plenty for the exam.</p><div class="gl">${S.filter(s=>!P2.includes(s.id)).map(row).join('')}</div>
 <h2>Paper 2: the Religious Community</h2><p class="gn">Many of the Paper 1 quotes work here too.</p><div class="gl">${S.filter(s=>P2.includes(s.id)).map(row).join('')}</div>
 <details class="how"><summary>How it decides what to show you</summary><p>A quote you remember comes back after 1 day, then 3, 7, 16 and 35. If you miss it, it comes back in the same round and again the next time you practise.</p></details></div>`;
 $$('.gs').forEach(b=>b.onclick=()=>round(app,b.dataset.t)); if($('#gd')) $('#gd').onclick=()=>round(app,'');
}
// One round: steps are {k:'meet'|'fill'|'recall'|'which'|'use', e}. Missed steps go back into the queue.
function round(app,id){
 const L=id?GYM.filter(e=>e.text===id):GYM, D=mix(due(L)).slice(0,id?6:12), N=id&&D.length<6?fresh(L).slice(0,4):[], name=id?TEXTS[id].name:'Today’s review';
 let q=[], total, done=0, miss=new Set(), seen=[...N,...D];
 if(!seen.length){ seen=mix(L.filter(e=>st(e.id))).sort((a,b)=>st(a.id).b-st(b.id).b).slice(0,6); q=mix(seen).map(e=>({k:'recall',e,extra:true})); }
 else { for(let i=0;i<N.length;i+=2){const p=N.slice(i,i+2);q.push(...p.map(e=>({k:'meet',e})),...p.map(e=>({k:'fill',e})));} q.push(...mix(N).map(e=>({k:'recall',e,hint:true})),...D.map(e=>({k:'recall',e})),...mix(N).map(e=>({k:'which',e}))); }
 const U=useQ(id,seen); if(U) q.push({k:'use',u:U}); total=q.length;
 const frame=(h,body)=>{app.innerHTML=`<div class="wrap gym run"><div class="grt"><button id="gx">Stop</button><div class="track"><i style="width:${done/total*100}%"></i></div><span>${name}</span></div><p class="cue">${h}</p>${body}</div>`;$('#gx').onclick=()=>home(app);scrollTo(0,0);};
 const next=(ok=true)=>{const s=q.shift();if(ok)done++;else q.splice(Math.min(3,q.length),0,{...s,again:true,hint:true});q.length?step():end();};
 const after=(ok,html)=>{$('#gf').innerHTML=`${html}<button class="main" id="gn">Next</button>`;$('#gn').onclick=()=>next(ok);$('#gn').focus({preventScroll:true});$('#gn').scrollIntoView({block:'nearest'});};
 const zoom=e=>`<p><b>Use it:</b> ${inline(e.u)}</p>${e.r?`<p><b>Other side:</b> ${inline(e.r)}</p>`:''}`, tags=e=>`<p class="gt">${e.themes.map(t=>`<span>${THEMES[t]}</span>`).join('')}</p>`;
 const step=()=>{const s=q[0],e=s.e;
  if(s.k==='meet'){ frame('New quote. Say it out loud once',`<blockquote>“${wb(e.full)}”</blockquote><p class="gw">${who(e)}</p><div class="gp"><b>It proves that…</b><p>${inline(e.p)}</p></div>${zoom(e)}${tags(e)}<div class="ctl"><button class="main" id="gn">Got it, hide it</button></div>`); $('#gn').onclick=()=>next(); $('#gn').focus({preventScroll:true}); }
  else if(s.k==='fill'){ // tap the missing key words into place
   const V=words(e.plain), pickd=new Set(V.map((w,i)=>[norm(w).length,i]).filter(x=>x[0]>3).sort((a,b)=>b[0]-a[0]).slice(0,4).map(x=>x[1])); if(!pickd.size)pickd.add(V.length-1); const W=V.map((w,i)=>pickd.has(i)?'§'+w:w), gaps=W.map((w,i)=>[w,i]).filter(([w])=>w[0]==='§').map(([w,i])=>[w.slice(1),i]), used=new Set(gaps.map(g=>norm(g[0])));
   const other=mix([...new Set(L.filter(x=>x!==e&&x.text===e.text).flatMap(x=>words(x.plain)).map(w=>w.replace(/[^\w’'-]/g,'')).filter(w=>w.length>3&&!used.has(norm(w))))]).slice(0,Math.max(2,5-gaps.length)); let at=0, slips=0;
   const draw=()=>{const g=gaps.map(x=>x[1]);$('#gb').innerHTML=W.map((w,i)=>{const k=g.indexOf(i);return k<0?w:k<at?`<mark>${w.slice(1)}</mark>`:`<span class="gap${k===at?' on':''}">${'&nbsp;'.repeat(9)}</span>`;}).join(' ');};
   frame('Fill the gaps in order',`<blockquote id="gb"></blockquote><p class="gw">${who(e)}</p><p class="gpt">${inline(e.p)}</p><div class="chips">${mix([...gaps.map(g=>g[0].replace(/[.,;:!?]$/,'')),...other]).map(w=>`<button>${w}</button>`).join('')}</div><div id="gf" aria-live="polite"></div>`); draw();
   $('.chips').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled||at>=gaps.length)return;if(norm(b.textContent)===norm(gaps[at][0])){b.disabled=true;b.classList.add('ok');at++;draw();if(at===gaps.length)after(slips<2,`<p class="why"><span class="good">That’s it.</span> Now say the whole quote without looking.</p>`);}else{slips++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),500);}}; }
  else if(s.k==='recall'){ let hint=!!s.hint;
   frame(s.again?'Try that one again':hint?'Now the whole quote, from its first letters':'From memory',`<div class="gp"><b>You want to prove that…</b><p>${inline(e.p)}</p></div><p class="gw">${who(e)}</p><p class="clue" id="gc">${hint?clue(e):''}</p><form id="gq">${say()?'':`<input id="gi" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type the quote" aria-label="Type the quote">`}<div class="ctl"><button class="main">${say()?'I’ve said it. Show me':'Check'}</button>${hint?'':'<button type="button" id="gh">First letters</button>'}<button type="button" id="gg">I don’t know</button></div></form><div id="gf" aria-live="polite"></div><label class="flip"><input type="checkbox" id="gy"${say()?' checked':''}> <span>Say quotes instead of typing them</span></label>`);
   if($('#gi')) $('#gi').focus({preventScroll:true}); if($('#gh')) $('#gh').onclick=()=>{hint=true;$('#gc').innerHTML=clue(e);$('#gh').hidden=true;$('#gi')?.focus();};
   $('#gy').onchange=ev=>{Store.save('prefs',{sayit:ev.target.checked});step();};
   const full=`<blockquote>“${wb(e.full)}”</blockquote>${zoom(e)}`, mark=ok=>{if(!ok)miss.add(e.id);if(!s.extra)if(ok?!miss.has(e.id):true)put(e.id,ok);}, lock=()=>{$('#gq').hidden=true;$('.flip').hidden=true;$('#gc').innerHTML='';};
   $('#gg').onclick=()=>{lock();mark(false);after(false,`<p class="why"><span class="miss">No problem.</span> Read it aloud. It comes back in a moment.</p>${full}`);};
   $('#gq').onsubmit=ev=>{ev.preventDefault();
    if(say()){lock();$('#gf').innerHTML=`${full}<div class="ctl"><button class="main" id="gyes">I had it</button><button id="gno">Not quite</button></div>`;$('#gyes').onclick=()=>{mark(true);next();};$('#gno').onclick=()=>{mark(false);next(false);};$('#gyes').focus({preventScroll:true});return;}
    const got=$('#gi').value.trim(); if(!got) return; const {n,html}=diff(e.plain,got), W=words(e.plain).length, ok=n===W, near=!ok&&n/W>=.7; lock(); mark(ok||near&&W>4);
    after(ok||near&&W>4,`<p class="why"><span class="${ok||near?'good':'miss'}">${ok?'Word perfect.':near?'Nearly.':'Not yet.'}</span> ${ok?'':'The words you missed are underlined.'}</p>${ok?full:`<blockquote>“${html}”</blockquote>${zoom(e)}`}`);}; }
  else if(s.k==='which'){ const same=L.filter(x=>x!==e&&x.text===e.text), O=mix([e,...mix(same.filter(x=>!x.themes.includes(e.themes[0]))).concat(mix(same.filter(x=>x.themes.includes(e.themes[0])))).slice(0,3)]);
   frame('Which quote proves this point best?',`<div class="gp"><p>${inline(e.p)}</p></div><div class="opts">${O.map(o=>`<button data-i="${o.id}">“${o.plain.replace(/ \/ /g,' ')}”</button>`).join('')}</div><div id="gf" aria-live="polite"></div>`);
   $('.opts').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const ok=b.dataset.i===e.id;$$('.opts button').forEach(x=>{x.disabled=true;if(x.dataset.i===e.id)x.classList.add('right');});if(!ok)b.classList.add('wrong');after(ok,`<p class="why"><span class="${ok?'good':'miss'}">${ok?'Yes.':'Not the best fit.'}</span> ${inline(e.u)}</p>${tags(e)}`);}; }
  else { const u=s.u, pick=new Set();
   frame('Use it: a question like the exam',`<p class="stem">${u.q}</p><p class="gw">Choose the ${u.n} quotes that you would use.</p><div class="opts multi">${u.O.map(o=>`<button data-i="${o.id}" aria-pressed="false">“${o.plain.replace(/ \/ /g,' ')}”</button>`).join('')}</div><div id="gf" aria-live="polite"></div>`);
   $('.opts').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const i=b.dataset.i;pick.has(i)?pick.delete(i):pick.add(i);b.setAttribute('aria-pressed',pick.has(i));if(pick.size<u.n)return;const right=u.O.filter(o=>u.fit(o));$$('.opts button').forEach(x=>{x.disabled=true;if(u.fit(QUOTE[x.dataset.i]))x.classList.add('right');else if(pick.has(x.dataset.i))x.classList.add('wrong');});const n=right.filter(o=>pick.has(o.id)).length;
    after(true,`<p class="why"><span class="good">${n} of ${u.n}.</span> Here is why each one fits:</p><ul>${right.map(o=>`<li><b>“${o.plain.replace(/ \/ /g,' ')}”</b> ${inline(o.p)}</li>`).join('')}</ul><p>You could argue for others too. What matters is linking the quote to the question.</p>`);}; }
 };
 const end=()=>{const left=id?fresh(L).length:0,due1=due(id?L:GYM).filter(e=>!seen.includes(e)).length;app.innerHTML=`<div class="wrap gym run"><h1>Round done</h1><p>${N.length?`You learnt ${N.length} new quote${N.length>1?'s':''}`:'You practised '+seen.length+' quotes'}${miss.size?`, and ${miss.size} will come back sooner.`:', all from memory.'}</p><ul class="again">${seen.map(e=>`<li><b>“${e.plain.replace(/ \/ /g,' ')}”</b><span>${inline(e.p)}</span></li>`).join('')}</ul><div class="ctl">${left||due1?`<button class="main" id="ga">Another round</button>`:''}<button id="gz"${left||due1?'':' class="main"'}>Back to the gym</button></div>${left?'<p class="gn">A break before the next round helps. Tomorrow is ideal.</p>':''}</div>`;if($('#ga'))$('#ga').onclick=()=>round(app,id);$('#gz').onclick=()=>home(app);scrollTo(0,0);};
 step();
}
// Lines the typed words up with the real ones, so one missing word does not mark the rest wrong.
function diff(real,got){
 const A=words(real),B=words(got.replace(/([,;.!?])(?=\S)/g,'$1 ')),a=A.map(norm),b=B.map(norm),n=a.length,m=b.length,T=Array.from({length:n+1},()=>Array(m+1).fill(0));
 const eq=(x,y)=>x===y||x.replace(/'/g,'')===y.replace(/'/g,'')||x.length>4&&Math.abs(x.length-y.length)<2&&close(x,y);
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)T[i][j]=eq(a[i],b[j])?1+T[i+1][j+1]:Math.max(T[i+1][j],T[i][j+1]);
 let i=0,j=0;const hit=new Set();while(i<n&&j<m){if(eq(a[i],b[j])){hit.add(i);i++;j++;}else if(T[i+1][j]>=T[i][j+1])i++;else j++;}
 return {n:hit.size,html:A.map((w,k)=>hit.has(k)?w:`<u class="mw">${w}</u>`).join(' ')};
}
const close=(x,y)=>{let i=0;while(i<x.length&&x[i]===y[i])i++;const p=x.slice(i),q=y.slice(i);return p.slice(1)===q.slice(1)||p.slice(1)===q||p===q.slice(1)||p[0]===q[1]&&p[1]===q[0]&&p.slice(2)===q.slice(2);};
// A question about a theme or character that suits the quotes just practised, with quotes that fit and quotes that do not.
function useQ(id,seen){
 if(!id) return null; const L=GYM, S=seen.filter(e=>e.text===id), K=['t'+id];
 const ok=mix(K).map(k=>{const fit=e=>e.themes.includes(k.slice(1)), Y=L.filter(fit), X=L.filter(e=>!fit(e));return {k,fit,Y,X,own:S.filter(fit).length};}).filter(x=>x.Y.length>=3&&x.X.length>=3).sort((a,b)=>b.own-a.own)[0]; if(!ok) return null;
 const Y=[...mix(ok.Y.filter(e=>S.includes(e))),...mix(ok.Y.filter(e=>!S.includes(e)))].slice(0,3);
 return {q:`You are writing an answer about <i>${THEMES[id].toLowerCase().replace('god','God').replace('jesus','Jesus').replace('bible','Bible').replace('church','Church')}</i>. Which quotes fit best?`,n:3,fit:ok.fit,O:mix([...Y,...mix(ok.X).slice(0,3)])};
}
return {home,round,GYM,due:()=>due(GYM).length,solid,sets,meter};
})();
