import {Link} from 'react-router-dom';
import {guides} from '../knowledge/knowledgeData';
export default function ServiceGuidePreview({art}){
 const id={tax:'itr',gst:'gstforms',tds:'tds',planning:'deductions',notice:'forms',corporate:'gstbenefits',mca:'mca',audit:'audit'}[art]||'itr';
 const guide=guides.find(g=>g.id===id);const benefit=art==='tax'?guides.find(g=>g.id==='itr'):art==='gst'?guides.find(g=>g.id==='gstbenefits'):null;
 return <section className="brand-section knowledge-bg"><div className="brand-wrap"><div className="brand-section-heading"><p className="brand-kicker">LEARN & PLAN</p><h2>{guide.title}</h2><p>{guide.period}. Explore the full reference with official source links and conditions.</p></div>
 {benefit&&<div className="knowledge-cards">{benefit.cards.map(([title,desc])=><article key={title}><strong>{title}</strong><p>{desc}</p></article>)}</div>}
 <div className="knowledge-table-wrap" tabIndex={0} aria-label={guide.title+' sample reference'}><table className="knowledge-table"><thead><tr>{guide.columns.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead><tbody>{guide.rows.slice(0,4).map((row,i)=><tr key={i}>{row.map((c,j)=>j===0?<th key={j} scope="row">{c}</th>:<td key={j}>{c}</td>)}</tr>)}</tbody></table></div><div className="brand-actions"><Link className="brand-primary" to={'/resources?guide='+id}>Explore all {guide.rows.length} entries →</Link>{art==='gst'&&<Link className="brand-secondary" to="/resources?guide=gstbenefits">GST registration benefits →</Link>}</div><p className="text-sm text-slate-600">General reference only; confirm current official rules and eligibility for your period before taking action.</p></div></section>
}
