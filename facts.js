// The "Quick learn" pages, made from bank.js and words.js: quotes by theme, arguments with their replies, examples, and key words. Each page has a self-test.
const FACTS=[], FPAGES=[];
{
const slug=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const add=(id,name,why,lead,heads,pages)=>{ const x={id,name,short:name,why,lead,pages:[],groups:[],flip:true};
 for(const [t,rows,key] of pages){ if(!rows.length) continue; const g={t,was:t,heads,say:[],rows:rows.map(c=>({c}))}, y={id:x.id+'-'+(key||slug(t)),name:t,set:x,groups:[g],flip:true}; x.groups.push(g); x.pages.push(y); FPAGES.push(y); }
 FACTS.push(x); };
const T=Object.entries(THEMES), by=k=>T.map(([id,n])=>[n,BANK.filter(e=>e.themes[0]===id&&k.includes(e.kind)),id]).filter(x=>x[1].length);
const from=e=>['Old Testament','Other New Testament writers','The Gospel writers'].includes(e.who)?e.src:`${e.who}, ${e.src}`;
// To memorise: only the bold words of a quote.
const keyWords=e=>{const b=[...e.t.matchAll(/\*\*(.+?)\*\*/g)].map(m=>m[1].replace(/[“”]/g,'').replace(/[,;:]$/,''));return '“'+(b.length?b.join(' … '):e.t)+'”';};
add('quotes','Quotes to learn','The words worth remembering, by theme','Learn only the key words. A short quote used well beats a long one.',['Key words','Who and where','How to use it'],by('q').map(([n,L,id])=>[n,L.map(e=>[keyWords(e),from(e),e.u]),id]));
add('arguments','Arguments and replies','Both sides of the big debates','For every argument, know the reply. That is where evaluation marks come from.',['Argument','What it says','The reply'],by('a').map(([n,L,id])=>[n,L.map(e=>[`${e.n}<small class="plus">${e.who}</small>`,e.t,e.r||'Used on its own. Compare it with another view.']),id]));
add('evidence','Teachings and examples','What Churches teach, people to name, and the law','A named example turns a simple point into a developed one.',['Name','What to say','How to use it'],by('te').map(([n,L,id])=>[n,L.map(e=>[`${e.n}<small class="plus">${e.who}</small>`,e.t,e.u]),id]));
add('words','Key words','Terms you need to use correctly','Using these exactly makes an answer sound like RS.',['Word','Meaning'],WORDS.trim().split(/^# /m).filter(x=>x.trim()).map(s=>{const [h,...r]=s.trim().split('\n'),S=SPEC.find(y=>y.key===h);if(!S)throw Error('Words: '+h);return [S.name,r.map(l=>{const c=l.split(' | ');if(c.length!==2)throw Error('Word: '+l);return c;}),h];}));
}
