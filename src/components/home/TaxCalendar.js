import {useState} from 'react';
import {Link} from 'react-router-dom';
import './taxCalendar.css';
const IT_CAL='https://www.incometaxindia.gov.in/tax-calendar';
const IT_PORTAL='https://www.incometax.gov.in/iec/foportal/';
const RULES='https://www.incometax.gov.in/iec/foportal/sites/default/files/2026-03/En-Notified-IT-Rules-2026-20-03-2026.pdf';
const GST3B='https://tutorial.gst.gov.in/userguide/returns/GSTR3B.htm';
const GST='https://www.gst.gov.in/';
const QRMP='https://tutorial.gst.gov.in/offlineutilities/returns/QRMP_Advisory.pdf';
const TAX_PAYMENT='https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/tax-payments';
const ACT='https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf';
export const calendarEntries=[
 ['2026-12-07','TDS / TCS','Monthly tax deposit','November 2026, general non-government deductor schedule; exceptions apply.',TAX_PAYMENT],
 ['2026-12-11','GST','GSTR-1 — monthly','November 2026 outward supply statement; standard date.',GST],
 ['2026-12-15','Income Tax','Advance tax installment','Third regular installment for eligible taxpayers; verify applicable conditions.',ACT],
 ['2026-12-20','GST','GSTR-3B — monthly','November 2026 summary return; standard date.',GST3B],
 ['2026-12-31','Income Tax','Belated income tax return','Assessment Year 2026–27. Check the official calendar, eligibility and any extension.',IT_CAL],
 ['2026-12-31','Income Tax','FAST-DS 2026 declaration','Eligible foreign assets/income declarations under Form 1; check scheme conditions.',IT_PORTAL],
 ['2027-01-07','TDS / TCS','Monthly tax deposit','December 2026, general non-government deductor schedule; exceptions apply.',TAX_PAYMENT],
 ['2027-01-11','GST','GSTR-1 — monthly','December 2026 outward supply statement; standard schedule.',GST],
 ['2027-01-13','GST','GSTR-1 — QRMP','October–December 2026 quarter; standard schedule for eligible quarterly filers.',QRMP],
 ['2027-01-15','TDS / TCS','Quarterly TCS statement','Form 143, October–December 2026 quarter, where applicable.',RULES],
 ['2027-01-20','GST','GSTR-3B — monthly','December 2026 summary return; standard schedule.',GST3B],
 ['2027-01-22','GST','GSTR-3B — QRMP (first group)','October–December 2026 quarter; due date depends on State/UT of registration.',GST3B],
 ['2027-01-24','GST','GSTR-3B — QRMP (second group)','October–December 2026 quarter; verify State/UT group and portal date.',GST3B],
 ['2027-01-31','TDS / TCS','Quarterly TDS statements','Forms 138, 140 or 144 for October–December 2026, as applicable.',RULES],
];
const fmtMonth=new Intl.DateTimeFormat('en-IN',{month:'long',year:'numeric',timeZone:'UTC'});
const fmtDate=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const iso=(y,m,d)=>new Date(Date.UTC(y,m,d)).toISOString().slice(0,10);
export function istDate(now=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);}
export default function TaxCalendar({now=new Date()}){
 const today=istDate(now),[month,setMonth]=useState(today.slice(0,7)),[day,setDay]=useState(null),[category,setCategory]=useState('All');
 const [y,m]=month.split('-').map(Number),first=new Date(Date.UTC(y,m-1,1)),padding=(first.getUTCDay()+6)%7,length=new Date(Date.UTC(y,m,0)).getUTCDate();
 const rows=calendarEntries.filter(r=>r[0].startsWith(month)&&(category==='All'||r[1]===category)),selected=day?rows.filter(r=>r[0]===day):rows;
 const move=n=>{setMonth(iso(y,m-1+n,1).slice(0,7));setDay(null);};
 const pick=d=>setDay(current=>current===d?null:d);
 return <section id="tax-calendar" className="brand-section tax-calendar-section"><div className="brand-wrap"><div className="brand-section-heading"><p className="brand-kicker">COMPLIANCE CALENDAR</p><h2>Important tax deadlines</h2><p>Plan your filing and payments with selected statutory dates and official government references.</p></div><div className="calendar-top"><div className="calendar-filters" aria-label="Deadline categories">{['All','Income Tax','GST','TDS / TCS'].map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>{setCategory(c);setDay(null);}}>{c}</button>)}</div><span className="calendar-snapshot">Reviewed 31 Dec 2026 · India time</span></div>
 <div className="calendar-layout"><div className="calendar-list"><div className="calendar-list-title"><h3>{day?fmtDate.format(new Date(day)):fmtMonth.format(first)} deadlines</h3>{day&&<button type="button" onClick={()=>setDay(null)}>Show full month</button>}</div><div>{selected.length?selected.map(([date,cat,title,description,source])=><article key={date+title} className={'calendar-entry '+(date===today?'today':'')}><div className="calendar-date"><strong>{date.slice(8)}</strong><small>{fmtDate.format(new Date(date)).split(' ')[1]}</small></div><div><span className="calendar-category">{cat}{date===today?' · Today':''}</span><h4>{title}</h4><p>{description}</p><a href={source} target="_blank" rel="noopener noreferrer">Official reference ↗</a></div></article>):<div className="calendar-empty"><strong>No reviewed dates for this selection.</strong><p>This does not mean no filing obligation. Open the official calendar for the current schedule.</p></div>}</div></div>
 <div className="calendar-panel"><div className="calendar-month-row"><button type="button" aria-label="Previous month" onClick={()=>move(-1)}>‹</button><h3>{fmtMonth.format(first)}</h3><button type="button" aria-label="Next month" onClick={()=>move(1)}>›</button></div><div className="calendar-grid">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=><span className="calendar-weekday" key={d}>{d}</span>)}{Array.from({length:padding},(_,i)=><span key={'blank'+i}/>)}{Array.from({length},(_,i)=>{const d=iso(y,m-1,i+1),count=rows.filter(r=>r[0]===d).length;return <button type="button" key={d} aria-label={fmtDate.format(new Date(d))+(count?', '+count+' deadline'+(count===1?'':'s'):'')} aria-pressed={day===d} className={(count?'has-date ':'')+(d===today?'current-date ':'')+(day===d?'chosen':'')} onClick={()=>pick(d)}>{i+1}{count>0&&<i aria-hidden="true"/>}</button>})}</div><div className="calendar-legend"><span><i/> Reviewed deadline</span><span>Click a date to filter</span></div><button type="button" className="calendar-today" onClick={()=>{setMonth(today.slice(0,7));setDay(null);}}>This month</button><a className="brand-primary calendar-official" href={IT_CAL} target="_blank" rel="noopener noreferrer">View official tax calendar ↗</a><a className="brand-secondary calendar-official" href={GST} target="_blank" rel="noopener noreferrer">Open GST portal ↗</a></div></div>
 <p className="calendar-note">Selected reference dates, not a live government feed or personalised compliance schedule. Standard dates may change by notification, taxpayer category and State/UT. Confirm before filing or paying. <a href="https://www.incometaxindia.gov.in/tax-feeds" target="_blank" rel="noopener noreferrer">Official CBDT news and RSS feeds ↗</a> · <Link to="/resources?guide=gstforms">GST forms and dates guide</Link></p></div></section>
}