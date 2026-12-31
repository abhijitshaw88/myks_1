import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {safeReferenceUrl} from './referenceUrl';
import {calendarEntries,deadlineCategories,deadlineKey} from '../../config/calendarData';
const categories=['Income Tax','GST','TDS / TCS','MCA / ROC','Business','myKarBook','General'];
const initial={kind:'news',category:'Income Tax',title:'',body:'',source:'',dueDate:'',replaces:'',start:'',end:'',published:false};
const input='w-full rounded-lg border border-slate-300 px-3 py-2 mt-1 bg-white text-slate-900';
const localInput=v=>v?new Date(Date.parse(v)-new Date(v).getTimezoneOffset()*60000).toISOString().slice(0,16):'';
async function request(path,method='GET',data){
 const res=await fetch('/api/content/'+path,{method,credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json',...(data?{'Content-Type':'application/json'}:{})},...(data?{body:JSON.stringify(data)}:{})});
 if(res.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')throw Error('Content management service is not configured.');
 let json;
 try{json=await res.json();}catch{throw Error('Content management service returned an invalid response.');}
 if(!json||typeof json!=='object'||Array.isArray(json))throw Error('Content management service returned an invalid response.');
 if(!res.ok)throw Error(typeof json.error==='string'?json.error:'Request failed.');
 return json;
}
function validStatus(status){
 return typeof status.authenticated==='boolean'&&typeof status.paired==='boolean'&&
  typeof status.enrollmentAvailable==='boolean'&&Number.isSafeInteger(status.retryAfterSeconds)&&status.retryAfterSeconds>=0&&
  (!status.authenticated||status.paired);
}
export default function ContentAdmin(){
 const [auth,setAuth]=useState(null),[items,setItems]=useState([]),[form,setForm]=useState(initial),[code,setCode]=useState(''),[pair,setPair]=useState(''),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
 async function refresh(){
  setAuth(null);setItems([]);
  try{
   const status=await request('status');
   if(!validStatus(status))throw Error('Content management service returned an invalid session status.');
   if(status.authenticated===true){
    const result=await request('admin');
    if(!Array.isArray(result.items))throw Error('Content management service returned an invalid content queue.');
    setItems(result.items);
   }else{setForm(initial);}
   setAuth(status);
  }catch(e){
   setAuth({unavailable:true});setItems([]);setForm(initial);setCode('');setPair('');
   throw e;
  }
 }
 useEffect(()=>{document.title='Private content workspace | myKarSahayak';refresh().catch(e=>setMessage(e.message));},[]);
 const set=(key,value)=>setForm(f=>({...f,[key]:value}));
 async function verify(e){
  e.preventDefault();setBusy(true);setMessage('');
  try{
   try{await request('verify','POST',{code,pair});setCode('');setPair('');}
   catch(e){await refresh().catch(()=>{});throw e;}
   await refresh();
  }catch(e){setMessage(e.message);}finally{setBusy(false);}
 }
 async function save(e){
  e.preventDefault();if(form.source&&!safeReferenceUrl(form.source)){setMessage('Paste one complete HTTPS source URL only, without markdown or a second link.');return;}
  setBusy(true);setMessage('');
  try{
   try{await request('admin','POST',{...form,start:new Date(form.start).toISOString(),end:form.end?new Date(form.end).toISOString():null});}
   catch(e){await refresh().catch(()=>{});throw e;}
   setForm(initial);await refresh();setMessage('Saved. Publication respects the selected schedule.');
  }catch(e){setMessage(e.message);}finally{setBusy(false);}
 }
 async function hide(item){
  setBusy(true);setMessage('');
  try{
   try{await request('admin','POST',{...item,published:false});}
   catch(e){await refresh().catch(()=>{});throw e;}
   await refresh();setMessage('Unpublished.');
  }catch(e){setMessage(e.message);}finally{setBusy(false);}
 }
 async function signOut(){setAuth({unavailable:true});setItems([]);setForm(initial);setCode('');setPair('');await request('logout','POST',{});await refresh();}
 return <main className="brand-home min-h-screen bg-slate-50 py-10"><div className="brand-wrap max-w-5xl"><div className="flex justify-between items-center gap-3 mb-6"><Link to="/" className="font-bold text-[#09254a]">my<span className="text-orange-700">Kar</span><span className="text-green-800">Sahayak</span></Link>{auth?.authenticated&&<button className="brand-secondary" disabled={busy} onClick={()=>signOut().catch(e=>setMessage(e.message))}>Sign out</button>}</div><p className="brand-kicker">PRIVATE WORKSPACE</p><h1 className="text-3xl font-bold mb-4">Website content management</h1>{message&&<p role="status" className="border border-slate-300 rounded-lg bg-white p-3 mb-4">{message}</p>}
 {!auth?<p>Checking secure session…</p>:auth.unavailable?<div className="brand-service space-y-3"><p>The content service is unavailable or must be provisioned before admin access is available.</p><button className="brand-secondary" type="button" onClick={()=>refresh().then(()=>setMessage('')).catch(e=>setMessage(e.message))}>Check again</button></div>:!auth.authenticated&&auth.retryAfterSeconds>0?<div className="brand-service max-w-lg space-y-4"><h2 className="text-xl font-bold">Verification temporarily locked</h2><p>Too many attempts. Wait at least {Math.ceil(auth.retryAfterSeconds/60)} minute(s), then check again. Do not reuse an expired authenticator code.</p><button className="brand-secondary" type="button" onClick={()=>refresh().catch(e=>setMessage(e.message))}>Check again</button></div>:!auth.authenticated&&!auth.paired&&auth.enrollmentAvailable===false?<div className="brand-service max-w-lg space-y-4"><h2 className="text-xl font-bold">This browser is not paired</h2><p>The original one-time setup has already been used. Open the same localhost address in your previously approved browser and profile. Your authenticator code alone cannot authorise a new device.</p><p>If that browser is unavailable, use the private owner device recovery procedure. Published content and the authenticator are preserved.</p><button className="brand-secondary" type="button" onClick={()=>refresh().catch(e=>setMessage(e.message))}>Check again</button></div>:!auth.authenticated?<form onSubmit={verify} className="brand-service max-w-lg space-y-4"><h2 className="text-xl font-bold">Verify identity</h2><p>No separate username or password. An approved browser and a current authenticator code are required.</p>{!auth.paired&&<label>One-time device pairing code<input className={input} value={pair} onChange={e=>setPair(e.target.value)} type="password" autoComplete="off" required/><small>Obtain this privately from the local owner setup.</small></label>}<label>Six-digit authenticator code<input className={input} value={code} onChange={e=>setCode(e.target.value.replace(/[^0-9]/g,'').slice(0,6))} inputMode="numeric" pattern="[0-9]{6}" autoComplete="one-time-code" required/></label><button className="brand-primary" disabled={busy}>Verify securely</button></form>:<div className="grid lg:grid-cols-[1.1fr_1fr] gap-4"><form onSubmit={save} className="brand-service space-y-3"><h2 className="font-bold text-xl">{form.id?'Edit content':'Create content'}</h2><label>Type<select className={input} value={form.kind} onChange={e=>setForm(f=>({...f,kind:e.target.value,category:e.target.value==='deadline'&&!deadlineCategories.includes(f.category)?'Income Tax':f.category}))}><option value="news">News & updates</option><option value="announcement">Top banner</option><option value="deadline">Calendar due date / amendment</option></select></label><label>Category<select className={input} value={form.category} onChange={e=>set('category',e.target.value)}>{(form.kind==='deadline'?deadlineCategories:categories).map(c=><option key={c}>{c}</option>)}</select></label>{form.kind==='deadline'&&<><label>Due date (India time)<input type="date" className={input} value={form.dueDate||''} onChange={e=>set('dueDate',e.target.value)} required/></label><label>Replace a reviewed baseline date (optional)<select className={input} value={form.replaces||''} onChange={e=>set('replaces',e.target.value)}><option value="">Add a new deadline</option>{calendarEntries.map(row=><option key={deadlineKey(row)} value={deadlineKey(row)}>{row[0]} — {row[2]}</option>)}</select></label><p className="text-sm text-slate-600">Use a verified government notification, clearly state taxpayer scope and period, and approve only after checking the official source. Leave expiry empty for a lasting date amendment.</p></>}<label>Title<input className={input} value={form.title} maxLength={120} onChange={e=>set('title',e.target.value)} required/></label><label>Content<textarea className={input} rows="5" value={form.body} maxLength={3000} onChange={e=>set('body',e.target.value)} required/></label><label>Official / reference URL (HTTPS)<input className={input} type="url" required={form.kind==='deadline'} value={form.source} onChange={e=>set('source',e.target.value)} /><small className="block text-slate-600 mt-1">Paste the URL only, not a markdown link.</small></label><label>Publish from (computer local time)<input className={input} type="datetime-local" value={form.start} onChange={e=>set('start',e.target.value)} required/></label><label>Expires {form.kind==='announcement'?'(required for banners)':'(optional)'}<input className={input} type="datetime-local" value={form.end} onChange={e=>set('end',e.target.value)} required={form.kind==='announcement'}/></label><label className="flex gap-2 items-start"><input type="checkbox" className="mt-1" checked={form.published} onChange={e=>set('published',e.target.checked)}/> Approved for publication within the schedule</label><div className="flex gap-2"><button disabled={busy} className="brand-primary">Save</button><button type="button" onClick={()=>setForm(initial)} className="brand-secondary">Clear</button></div></form><div className="brand-service"><h2 className="text-xl font-bold mb-4">Content queue ({items.length})</h2>{items.length===0&&<p>No content yet. Create your first update.</p>}{items.map(item=><article className="border-b border-slate-200 py-4" key={item.id}><p className="text-xs font-bold text-green-800">{item.kind==='news'?'NEWS':item.kind==='deadline'?'DEADLINE':'BANNER'} · {!item.published?'DRAFT':Date.parse(item.start)>Date.now()?'SCHEDULED':item.end&&Date.parse(item.end)<=Date.now()?'EXPIRED':'PUBLISHED'}</p><h3>{item.title}</h3><p>{item.body}</p><div className="flex gap-3"><button type="button" className="underline" disabled={busy} onClick={()=>setForm({...item,start:localInput(item.start),end:localInput(item.end)})}>Edit</button>{item.published&&<button type="button" className="underline text-red-700" disabled={busy} onClick={()=>hide(item)}>Unpublish</button>}</div></article>)}</div></div>}
 </div></main>
}
