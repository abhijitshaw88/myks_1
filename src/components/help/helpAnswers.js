import {itr,gst,tds,planning,notice,corporate,mca,audit} from '../services/serviceData';
import {MYKARBOOK_URL} from '../../config/brand';

const topics=[
 ['ITR',itr,/\b(itr|income tax|return filing|salary|pension|belated|revised return)\b/i],
 ['GST',gst,/\b(gst|gstr|gstin|input tax credit|itc|qrmp)\b/i],
 ['TDS / TCS',tds,/\b(tds|tcs|tan|traces|deductee)\b/i],
 ['Tax planning',planning,/\b(tax planning|deductions?|exemptions?|advance tax|regime)\b/i],
 ['Tax notice',notice,/\b(notice|assessment|scrutiny|tax demand|appeal)\b/i],
 ['Company incorporation / ROC',mca,/\b(mca|roc|llp|incorporat\w*|pvt ltd|private limited|company registration|spice|aoc.?4|mgt.?7|din)\b/i],
 ['Tax audit',audit,/\b(audit|3cd|3ca|3cb|form 26|44ab)\b/i],
 ['Corporate tie-up',corporate,/\b(corporate|tie.?up|monthly compliance|company payroll)\b/i]
];
export const suggestions=['ITR filing','GST registration','TDS / TCS','Private Limited Company','Tax audit','Upcoming deadlines','Tax calculator','myKarBook'];
const words=s=>s.toLowerCase().match(/[a-z0-9]+/g)||[];
const noise=new Set('i a an the is are can you me my do does to for in on of it what how which and or with your about will need want help please service services'.split(' '));
const tokens=s=>[...new Set(words(s).filter(w=>!noise.has(w)))];
const contact={label:'Discuss with our team',href:'/contact'};
const fallback={title:'Let us help you directly',answer:'I could not find a close match in our published guides. Our team can review your question and confirm the applicable period, documents and fees.',links:[contact,{label:'Browse services',href:'/services'},{label:'Browse reference guides',href:'/resources'}]};
const sensitive=/\b[A-Z]{5}\d{4}[A-Z]\b|\b\d{10,16}\b|\b[A-Z0-9]{15}\b|\b(?:otp|password|aadhaar|bank account|pin)\s*[:=]/i;
export function isSensitive(value){return sensitive.test(value);}
export function findHelp(query){
 const q=query.trim();
 if(!q||isSensitive(q))return {...fallback,answer:'Please ask a general question without sharing tax identifiers, OTPs, passwords, account numbers or private documents.'};
 if(/\b(deadline|deadlines|due date|due dates|calendar|last date)\b/i.test(q))return {title:'Compliance calendar',answer:'Check the reviewed calendar for selected Income Tax, GST, TDS/TCS and MCA/ROC deadlines and official sources. Dates may change and your own filing obligation may differ.',links:[{label:'Open compliance calendar',href:'/#tax-calendar'},{label:'News & updates',href:'/news'}]};
 if(/\b(calculator|estimate tax|calculate tax)\b/i.test(q))return {title:'Income tax estimator',answer:'Compare the applicable tax regimes with our estimator. Complex income and special-rate items require professional review.',links:[{label:'Open tax calculator',href:'/tax-calculator'},contact]};
 if(/\b(mykarbook|billing software|accounting software|invoice software)\b/i.test(q))return {title:'myKarBook',answer:'Our separate business accounting platform helps organise invoicing, accounts, reports and business records. Visit the product site for its plans and features.',links:[{label:'Explore myKarBook',href:MYKARBOOK_URL}]};
 const hits=topics.filter(([, ,pattern])=>pattern.test(q));
 if(hits.length!==1)return fallback;
 const [label,service]=hits[0];
 const links=[{label:'View service and FAQs',href:service.path},{label:'Request a consultation',href:'/contact?service='+encodeURIComponent(service.title)}];
 if(service.official&&!service.official.includes('invoices.myks'))links.push({label:'Official reference',href:service.official});
 if(/\b(documents?|papers|checklist|required records)\b/i.test(q))return {title:label+' · Document checklist',answer:service.documents.join(' • '),links};
 if(/\b(fee|fees|price|pricing|cost|charges|quote)\b/i.test(q))return {title:label+' · Fees',answer:'Fees depend on the agreed scope, period, complexity and documents. See the service page for any indicative starting plans and request an itemised quotation.',links};
 const qt=tokens(q);
 const matches=service.questions.map(([question,answer])=>({question,answer,score:tokens(question).filter(w=>qt.includes(w)).length})).sort((a,b)=>b.score-a.score);
 if(matches[0]?.score>=3&&matches[0].score>=(matches[1]?.score||0)+1)return {title:matches[0].question,answer:matches[0].answer,links};
 return {title:label,answer:service.description+' We can guide you through the relevant documents and next steps.',links};
}
