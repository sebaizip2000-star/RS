// Turns the plain-text notes in topics/ into pages. The format, by example:
//   learn:  "## id | menu name | 1.1, 1.2" starts a section, "# Title", "### Subheading", "- bullet", "1. step", "| table | row |",
//           "@name args" draws a diagram or animation, "!!! Title" ... "!!!" is an orange exam box, "M. point" is a marking point,
//           "~ " in front of a line, or "~~~" around several, marks it as extra (hidden by "Essentials only").
//   **bold**, [text](#link).
// exam: "# marks | title @spec point", then any introduction, "(q) the question", "* first prompt; second prompt",
//   "+ Heading | for, against or both | what to say" for each paragraph of an essay plan, "J. the judgement",
//   12 marks: "I. introduction", then "A. " argument, "C. " counter and "R. " rebuttal, each "point // evidence // explain". Five "(a)" lines, in the same order.
//   10 marks: "I. what the disagreement is about" (the introduction) and "D. the deeper reason for it" (for the conclusion),
//   "(a) model answer" (one line per paragraph), "- something a top answer has", "> watch out".
const TOPICS={};
const EXAMS='https://qualifications.pearson.com/content/dam/pdf/International-GCSE/Religious-Studies/2017/Exam-materials/4rs1-';
const SERIES={'23':['20230824','June 2023'],'24':['20240822','June 2024'],'25':['20250821','June 2025']};
// "@src m1-25 r2-24": m = mark scheme, r = examiner report, then the paper and the year. Paper 2 became "2b" (Christianity) in 2024.
const srcLink=s=>{const m=s.match(/^([mr])([12])-(\d\d)$/);if(!m)throw Error('Bad source '+s);const [,k,p,y]=m,[d,n]=SERIES[y],f=p==='1'?'01':y==='23'?'02':'2b';return `<a href="${EXAMS}${f}-${k==='m'?'rms':'pef'}-${d}.pdf">${k==='m'?'mark scheme':'examiner report'}, ${n} (Paper ${p})</a>`;};
const chem=s=>s; 
const inline=s=>chem(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[([^\]]+)\]\((.+?)\)/g,'<a href="$2">$1</a>');
const BODY=new Set(['bars','lines','stats','web','versus','steps','scale']); // these read the lines below them, up to ">>"
const DIAGRAM={}; // name -> function(args, text block) returning HTML
function blocks(src){
 const L=src.split('\n'); let out='', i=0, list=null;
 const close=()=>{ if(list){ out+=`</${list==='ms'?'ol':list}>`; list=null; } };
 const item=(k,t)=>{ if(list!==k){ close(); out+=k==='ms'?'<ol class="ms">':`<${k}>`; list=k; } const x=t.startsWith('~ '); out+=`<li${x?' class="extra"':''}>${inline(x?t.slice(2):t)}</li>`; };
 for(;i<L.length;i++){ let s=L[i].trim(), m; if(!s){ close(); continue; }
  if(m=s.match(/^- (.*)/)){ item('ul',m[1]); continue; } if(m=s.match(/^\d+\. (.*)/)){ item('ol',m[1]); continue; } if(m=s.match(/^M\. (.*)/)){ item('ms',m[1]); continue; }
  close();
  const until=end=>{ const b=[]; for(i++;i<L.length&&L[i].trim()!==end;i++) b.push(L[i]); return b.join('\n'); };
  if(s==='~~~'){ out+=`<div class="extra">${blocks(until('~~~'))}</div>`; continue; }
  if(m=s.match(/^!!! (.*)/)){ out+=`<aside class="exam"><h4>${inline(m[1])}</h4>${blocks(until('!!!'))}</aside>`; continue; }
  let x=''; if(s.startsWith('~ ')){ x=' class="extra"'; s=s.slice(2); }
  if(m=s.match(/^(#{1,4}) (.*)/)){ const n=[0,2,2,3,5][m[1].length]; out+=`<h${n}${x}>${inline(m[2])}</h${n}>`; continue; }
  if(m=s.match(/^@src (.*)/)){ out+=`<p class="src">Based on: ${m[1].split(/\s+/).map(srcLink).join(', ')}</p>`; continue; }
  if(m=s.match(/^@(\w+) ?(.*)/)){ let args=m[2], body=''; if(BODY.has(m[1])||args.endsWith('<<')){ args=args.replace(/<<$/,'').trim(); body=until('>>'); } const d=DIAGRAM[m[1]]; if(!d) throw Error('No diagram '+m[1]); out+=x?`<div${x}>${d(args,body)}</div>`:d(args,body); continue; }
  if(s.startsWith('|')){ const R=[]; for(;i<L.length&&L[i].trim().startsWith('|');i++) R.push(L[i].trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim())); i--;
   const row=(r,t)=>{const y=r[0].startsWith('~ ');return `<tr${y?' class="extra"':''}>${r.map((c,j)=>`<${t}>${inline(j||!y?c:c.slice(2))}</${t}>`).join('')}</tr>`;};
   out+=`<div class="scroll"><table${R[0].length>2?' class="stack"':''}><thead>${row(R[0],'th')}</thead><tbody>${R.slice(1).map(r=>row(r,'td')).join('')}</tbody></table></div>`; continue; }
  out+=`<p${x}>${inline(s)}</p>`;
 }
 close(); return out;
}
function topic(id,t){
 const cut=(s,re)=>s.trim().split(re).filter(x=>x.trim());
 const sections=cut(t.learn,/^## /m).map(s=>{const n=s.indexOf('\n'),[sid,nav,spec]=s.slice(0,n).split('|').map(x=>x.trim());return {id:sid,nav,spec:spec.split(/,\s*/).filter(Boolean),html:blocks(s.slice(n+1))};});
 const recap=cut(t.recap,/^# /m).map(s=>{const [h,...r]=s.trim().split('\n');return [inline(h),[],r.filter(x=>x.trim()).map(x=>inline(x.trim().replace(/^- /,'')))];});
 const quiz=cut(t.quiz,/^\? /m).map(s=>{const L=s.trim().split('\n').map(x=>x.trim()),[q,sp]=L[0].split(/ @(?=[BC]\d\.\d[a-z]$)/);const g=c=>L.filter(x=>x.startsWith(c+' ')).map(x=>inline(x.slice(2)));const o=[...g('='),...g('-')];if(!sp||o.length<3||g('=').length!==1||!g('>').length||new Set(o).size!==o.length)throw Error(id+' quiz: '+q);return [inline(q),o,g('>').join(' '),sp];});
 const exam=cut(t.exam,/^# /m).map(s=>{const L=s.trim().split('\n').map(x=>x.trim()),[head,spec]=L[0].split(' @'),[mk,title]=head.split(' | '),e={marks:+mk,title:inline(title||''),spec,intro:'',q:'',use:[],plan:[],open:'',steps:[],judge:'',deep:'',model:[],list:[],warn:''};let on='';
  for(const x of L.slice(1)){ let m;
   if(x.startsWith('(q) ')){e.q=inline(x.slice(4));on='q';} else if(!on) e.intro+=x+'\n'; else if(!x) continue;
   else if(x.startsWith('* ')) e.use=x.slice(2).split(';').map(y=>inline(y.trim())); else if(x.startsWith('+ ')){const p=x.slice(2).split(' | ');if(p.length!==3||!['for','against','both'].includes(p[1]))throw Error(id+' plan: '+x);e.plan.push(p.map(inline));}
   else if(x.startsWith('J. ')) e.judge=inline(x.slice(3)); else if(/^[ACR]\. /.test(x)){const p=x.slice(3).split(' // ');if(p.length!==3)throw Error(id+' step: '+x);e.steps.push([x[0],...p.map(inline)]);} else if(x.startsWith('I. ')) e.open=inline(x.slice(3)); else if(x.startsWith('D. ')) e.deep=inline(x.slice(3)); else if(x.startsWith('(a) ')) e.model.push(inline(x.slice(4))); else if(x.startsWith('- ')) e.list.push(inline(x.slice(2))); else if(x.startsWith('> ')) e.warn=inline(x.slice(2)); else throw Error(id+' exam: '+x); }
  e.intro=blocks(e.intro); if(![3,4,6,10,12].includes(e.marks)||!spec||!e.q||!e.model.length||!e.list.length||e.marks>9&&(!e.plan.length||!e.judge)||e.marks===12&&!(e.open&&e.steps.map(s=>s[0]).join('')==='ACR'&&e.model.length===5)||e.marks===10&&!(e.open&&e.deep)) throw Error(id+' exam: '+title); if(e.deep) e.list.push('An introduction that says what the disagreement is about','A conclusion with the deeper reason for it, as well as a judgement'); return e; });
 TOPICS[id]={paper:t.paper||'',lead:t.lead,sections,recap,quiz,exam};
}
