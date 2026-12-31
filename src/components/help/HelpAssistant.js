import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {findHelp,isSensitive,suggestions} from './helpAnswers';
import './assistant.css';

function HelpLink({label,href,close}){
 if(href.startsWith('https://'))return <a href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a>;
 return <Link to={href} onClick={()=>{close();if(href==='/#tax-calendar')window.setTimeout(()=>document.getElementById('tax-calendar')?.scrollIntoView(),120);}}>{label} →</Link>;
}
export default function HelpAssistant(){
 const [open,setOpen]=useState(false),[input,setInput]=useState(''),[messages,setMessages]=useState([]);
 const launcher=useRef(null),field=useRef(null),end=useRef(null);
 const close=()=>{setOpen(false);launcher.current?.focus();};
 useEffect(()=>{if(open)field.current?.focus();},[open]);
 useEffect(()=>{if(open)end.current?.scrollIntoView({block:'nearest'});},[messages,open]);
 function ask(value){
  const question=value.trim().slice(0,300);if(!question)return;
  const answer=findHelp(question);setMessages(old=>[...old.slice(-9),{question:isSensitive(question)?'Private information omitted':question,...answer}]);setInput('');
 }
 return <div className="ks-assistant">
  {open&&<section className="ks-assistant-panel" aria-label="myKarSahayak help assistant" onKeyDown={e=>{if(e.key==='Escape')close();}}>
   <header className="ks-assistant-header"><img src="/mykarsahayak-icon-192.png" alt="" width="43" height="43"/><div><strong>myKarSahayak Assistant</strong><span>Website knowledge assistant</span></div><button type="button" aria-label="Close help assistant" onClick={close}>×</button></header>
   <div className="ks-assistant-body">
    <p className="ks-assistant-welcome"><b>Hello! How can we help?</b><br/>Ask about our services or choose a topic below.</p>
    <div className="ks-assistant-topics">{suggestions.map(s=><button type="button" key={s} onClick={()=>ask(s)}>{s}</button>)}</div>
    <div role="log" aria-label="Conversation" aria-live="polite">{messages.map((m,i)=><div key={i}><p className="ks-assistant-question">{m.question}</p><article className="ks-assistant-answer"><strong>{m.title}</strong><p>{m.answer}</p><div>{m.links.map(l=><HelpLink key={l.href} {...l} close={close}/>)}</div></article></div>)}</div><div ref={end}/>
   </div>
   <form className="ks-assistant-form" onSubmit={e=>{e.preventDefault();ask(input);}}><label className="sr-only" htmlFor="ks-help-question">Ask a general question</label><input ref={field} id="ks-help-question" value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask a general question…" autoComplete="off" maxLength={300}/><button type="submit" disabled={!input.trim()} aria-label="Send question">➤</button></form>
   <p className="ks-assistant-note">Uses published FAQs, not generative AI or personalised tax advice. Do not share private records, PAN, passwords or OTPs. Chat stays in this browser page.</p>
  </section>}
  <button ref={launcher} className="ks-assistant-launch" type="button" aria-expanded={open} aria-label={open?'Hide help assistant':'Open help assistant'} onClick={()=>open?close():setOpen(true)}><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4 5h16v12H9l-5 4V5Z M8 9h8 M8 13h5"/></svg><span>{open?'Close':'Ask us'}</span></button>
 </div>
}
