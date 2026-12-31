import {useState,useRef} from 'react';
import {useSearchParams} from 'react-router-dom';
import {env} from '../../config/env';
import {WHATSAPP_NUMBER,WHATSAPP_ENQUIRY_URL} from '../../config/brand';
import SEO from '../SEO';
import {PageIntro} from '../services/ServiceCatalog';
const services=['Income Tax Return Filing','GST Registration & Filing','TDS / TCS Compliance','Tax Planning & Advisory','Tax Notice & Assessment Assistance','MCA / ROC & Company Incorporation Services','Tax Audit & Financial Statement Support','Corporate Tie-up','myKarBook','Other'];
const empty=()=>({name:'',email:'',phone:'',message:''});
export default function Contact(){
 const [params]=useSearchParams();
 const [service,setService]=useState(()=>String(params.get('service')||'').replace(/[\r\n]/g,' ').trim().slice(0,120));
 const [form,setForm]=useState(empty),[busy,setBusy]=useState(false),[status,setStatus]=useState(null);const sending=useRef(false);
 const set=(k,v)=>setForm(f=>({...f,[k]:v}));
 async function submit(e){
  e.preventDefault();if(sending.current)return;
  if(['127.0.0.1','localhost'].includes(window.location.hostname)){setStatus({kind:'preview',text:'Local preview only. No enquiry has been sent.'});return;}
  const trimmed=Object.fromEntries(Object.entries(form).map(([k,v])=>[k,v.trim()]));
  if(!trimmed.name||!trimmed.email||!trimmed.phone||!trimmed.message||!service||!/^[+\d()\s-]{7,20}$/.test(trimmed.phone)){setStatus({kind:'error',text:'Please enter a valid name, email, phone, service and message.'});return;}
  sending.current=true;setBusy(true);setStatus(null);const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),15000);
  try{const response=await fetch(env.api_base_url+'/email',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...trimmed,message:'Service: '+service+'\n\n'+trimmed.message}),signal:controller.signal});
  if(!response.ok)throw Error('Request failed');setStatus({kind:'success',text:'Your enquiry has been received by the contact service.'});setForm(empty());}
  catch{setStatus({kind:'error',text:'The enquiry could not be confirmed. Please contact us directly by email or WhatsApp.'});}
  finally{clearTimeout(timeout);sending.current=false;setBusy(false)}
 }
 const choices=service&&!services.includes(service)?[service,...services]:services;
 return <div className="brand-home"><SEO title="Contact myKarSahayak | Discuss Your Tax Requirements" description="Enquire about income tax, GST, TDS, tax planning, notice assistance and corporate compliance services." url="https://myks.co.in/contact"/><PageIntro kicker="GET IN TOUCH" title="Let’s discuss your next step." description="Share a brief explanation of your requirements. We’ll discuss the scope, applicable period, documents and professional fees before work begins." art="contact" points={['Brief enquiry','Confirm scope','Agree next steps']} actions={<a href="#contact-form" className="brand-primary">Send an enquiry →</a>}/>
 <section className="brand-section service-zone" id="contact"><div className="brand-wrap contact-layout">
 <div className="brand-service contact-form-card" id="contact-form"><p className="brand-kicker">REQUEST A CONSULTATION</p><h2 className="text-2xl font-bold mb-3">Tell us how we can help.</h2><p>Required fields are marked *. Please do not include passwords, OTPs, full tax identifiers, bank credentials or confidential documents.</p>
 {status&&<p role="status" className={'contact-status '+status.kind}>{status.text}</p>}
 <form className="contact-form" onSubmit={submit}><div className="contact-fields"><label>Full name *<input required maxLength={100} value={form.name} onChange={e=>set('name',e.target.value)} autoComplete="name" disabled={busy}/></label><label>Email *<input type="email" required maxLength={254} value={form.email} onChange={e=>set('email',e.target.value)} autoComplete="email" disabled={busy}/></label><label>Phone *<input type="tel" required maxLength={20} value={form.phone} onChange={e=>set('phone',e.target.value)} autoComplete="tel" disabled={busy}/></label><label>Service *<select required value={service} onChange={e=>setService(e.target.value)} disabled={busy}><option value="">Select your service</option>{choices.map(s=><option key={s}>{s}</option>)}</select></label></div><label>Brief requirements *<textarea required maxLength={1500} rows="5" value={form.message} onChange={e=>set('message',e.target.value)} disabled={busy} placeholder="Example: GST registration or income tax return for the relevant year"/></label>
 <small>On the live website, this form sends your enquiry details to our contact service for follow-up. For sensitive records, agree a suitable secure document-sharing method.</small><button type="submit" disabled={busy} className="brand-primary">{busy?'Sending…':'Send enquiry →'}</button></form></div>
 <aside className="contact-side"><div className="contact-channel"><p className="brand-kicker">CONTACT DIRECTLY</p><h2>We're here to help.</h2><a href="tel:03335956974"><b>Phone</b><span>033 3595 6974</span></a><a href="mailto:info@myks.co.in"><b>Email</b><span>info@myks.co.in</span></a><a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer"><b>WhatsApp</b><span>{WHATSAPP_NUMBER} ↗</span></a><div><b>Location</b><span>Kolkata, West Bengal, India</span></div></div><div className="brand-service color-card"><p className="brand-kicker">WHAT HAPPENS NEXT</p><h3>Three steps</h3><ul className="service-bullets"><li>Discuss your requirements</li><li>Confirm service scope, documents and fee</li><li>Proceed only after agreement</li></ul></div></aside>
 </div></section></div>
}
