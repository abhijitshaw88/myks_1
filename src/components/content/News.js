import {Link} from 'react-router-dom';
import SEO from '../SEO';
import {PageIntro} from '../services/ServiceCatalog';
import usePublicContent from './usePublicContent';
import {useState} from 'react';
export default function News({compact=false}){
 const {items,loaded}=usePublicContent();const [category,setCategory]=useState('All');
 const all=items.filter(i=>i.kind==='news');const cats=['All',...new Set(all.map(i=>i.category))];
 const posts=all.filter(i=>category==='All'||i.category===category).slice(0,compact?3:100);
 return <div className="brand-home">{!compact&&<><SEO title="Tax News & Updates | myKarSahayak" description="Income tax, GST, TDS, compliance and myKarSahayak updates, with official references where applicable." url="https://myks.co.in/news"/><PageIntro kicker="KNOWLEDGE HUB · NEWSROOM" title="Stay informed. Stay prepared." description="Tax-law changes, filing guidance, compliance announcements and practical updates. Read the applicable period and check official references before acting." art="news" points={['Tax updates','Official references','Timely reminders']} actions={<Link className="brand-primary" to="/resources">Explore official resources →</Link>}/></>}
 <section className="brand-section service-zone" id="news"><div className="brand-wrap"><div className="flex flex-wrap justify-between items-end gap-4"><div className="brand-section-heading"><p className="brand-kicker">LATEST UPDATES</p><h2>News &amp; updates</h2><p>Tax changes, compliance guidance and myKarSahayak announcements.</p></div>{compact&&<Link className="brand-secondary mb-6" to="/news">All updates →</Link>}</div>
 {!compact&&cats.length>1&&<div className="faq-tabs" aria-label="News categories">{cats.map(c=><button type="button" key={c} aria-pressed={c===category} className={c===category?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>}
 {posts.length?<div className="brand-services">{posts.map(post=><article className="brand-service color-card" key={post.id}><p className="brand-kicker">{post.category} · {new Date(post.start).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric'})}</p><h3>{post.title}</h3><p className="whitespace-pre-wrap break-words">{post.body}</p>{post.source&&<a className="brand-arrow" href={post.source} target="_blank" rel="noopener noreferrer">Read source ↗</a>}</article>)}</div>:<div className="news-empty"><div className="service-card-number">◎</div><div><strong>{!loaded?'Loading updates…':'No current published updates'}</strong><p>Explore official resources and return-period guidance while our next update is prepared.</p></div><Link className="brand-secondary" to="/resources">Official resources →</Link></div>}</div></section></div>
}
