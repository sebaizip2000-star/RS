// Where progress is kept. The pages only use Store.data, Store.save and Store.start, so moving the
// site to another host means changing this file and nothing else.
const Store=(()=>{
 const LS='reli4rs1:', local={get:k=>{try{return JSON.parse(localStorage.getItem(LS+k))||{};}catch{return {};}},set:(k,v)=>{try{localStorage.setItem(LS+k,JSON.stringify(v));}catch{}}};
 const data={}, pending=local.get('pending'), chain={}; let col=null, loaded=false, note=()=>{};
 const send=k=>{ if(!col||!loaded) return; chain[k]=(chain[k]||Promise.resolve()).then(async()=>{ if(!pending[k]) return; const body={...data[k]}, sent=JSON.stringify(pending[k]);
  try{ await col.doc(k).set(body); if(JSON.stringify(pending[k])===sent) delete pending[k]; local.set('pending',pending); note('Progress saved to your account.'); }catch(e){ note('Could not save to your account just now. Your progress is kept in this browser.'); } }); };
 const save=(k,patch)=>{ data[k]={...data[k],...patch}; pending[k]={...pending[k],...patch}; local.set(k,data[k]); local.set('pending',pending); send(k); };
 // keys: every document the site uses. changed(): called once if the account copy differs from this browser's.
 const start=async(keys,say,changed)=>{ note=say; for(const k of keys) data[k]=local.get(k);
  const only='Progress is saved in this browser only.'; try{
   const c=window.claude; if(!c?.use) return note(only);
   const [db,user]=await Promise.all([c.use('db'),c.use('user')]); const id=user&&await user.id(); if(!db||!id) return note(only);
   col=db.collection('data/users/'+id);
   col.onSnapshot(s=>{ if(s.metadata?.fromCache) return; const first=!loaded; loaded=true; let diff=false;
    for(const d of s.docs){ if(!(d.id in data)) continue; const v={...d.data(),...pending[d.id]}; if(JSON.stringify(v)!==JSON.stringify(data[d.id])) diff=true; data[d.id]=v; local.set(d.id,v); }
    if(first){ note('Progress is saved to your account.'); Object.keys(pending).forEach(send); if(diff) changed(); } },()=>note(only));
  }catch{ note(only); } };
 return {data,save,start,local};
})();
