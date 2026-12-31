import {useState} from 'react';
const groups=[
 ['Income Tax',[
 ['Which Income-tax Act applies to my return?', 'The 2025 Act applies from Tax Year 2026–27, beginning 1 April 2026. FY 2025–26 is filed for AY 2026–27 under the 1961 Act. Earlier returns, notices and proceedings continue under the earlier Act as applicable.'],
 ['What documents should I prepare for filing my income tax return?', 'Keep your PAN and relevant identity details, salary or pension certificates, bank statements, interest/dividend records, investment and deduction evidence, capital gains statements, and records of business or professional income if applicable. Reconcile the relevant annual tax information before filing. The exact list depends on your income and filing period.'],
 ['How do I decide between the old and new tax regimes?', 'Compare income, legally available exemptions and deductions, slab rates, rebate and the applicable year. The new regime is the default for eligible taxpayers. Business income can affect the choice and switching rules; obtain advice before electing a regime. Our estimator covers ordinary slab-rate individual income.'],
 ['Can I revise a return or file after the original due date?', 'Possibly, depending on the return type, period, applicable deadline, and legal conditions. A belated return, revised return and updated return have different rules; an updated return cannot be used for every correction. Check the official portal and do not assume a later deadline applies.'],
 ['Can you help with investments, capital gains or foreign assets?', 'We can review the relevant statements and the tax period, identify potential reporting obligations, and agree a suitable filing scope. Special-rate capital gains and foreign tax matters require tailored computation rather than the basic estimator.']
 ]],
 ['GST',[
 ['Who needs GST registration?', 'Registration depends on aggregate turnover, supply type, state, business model and mandatory registration rules or exemptions. A threshold alone is not sufficient to decide every case.'],
 ['What GST records are required each month?', 'Maintain sales invoices, credit and debit notes, purchase invoices, tax payment details, relevant e-invoice/e-way bill records and reconciliation workings. The exact filing frequency depends on the registration and applicable scheme.'],
 ['How do you reconcile input tax credit?', 'Start with the purchase register, compare invoice details with GSTR-2B, identify missing or mismatched records, check eligibility and reversals, then reconcile tax actually claimed in GSTR-3B. Portal data alone does not establish eligibility.'],
 ['Can you help with annual GST returns?', 'We can review books, GST returns, ITC reconciliation and annual return requirements where applicable. The obligation to file GSTR-9 or GSTR-9C depends on the relevant financial year and applicable rules.']
 ]],
 ['TDS / TCS',[
 ['What changed under the Income-tax Act, 2025?', 'For the new tax year, salary TDS is governed by section 392 and relevant non-salary TDS by section 393. Income-tax Rules, 2026 introduce updated form numbers, including 138 (formerly 24Q), 140 (formerly 26Q), and 141 for covered challan-cum-statements formerly 26QB/QC/QD/QE. Earlier periods continue using applicable legacy forms.'],
 ['Which TDS certificate should I use?', 'Form 130 replaces Form 16 for the relevant new tax year, Form 131 replaces Form 16A, and Form 132 consolidates the covered transaction certificates previously Forms 16B to 16E. Choose the certificate corresponding to the tax period and nature of deduction.'],
 ['Can you correct a TDS statement?', 'We can review PAN, challan, deductee and statement mismatches and advise on the applicable correction procedure. The ability to revise depends on the filing period and statutory conditions.']
 ]],
 ['Notices & support',[
 ['What should I do after receiving a tax or GST notice?', 'Read the notice and check its response deadline, issuing authority, period and stated issues. Keep supporting records available and obtain advice promptly. Do not ignore it or rely on unsolicited messages claiming to be the department.'],
 ['How do I start and what will the service cost?', 'Share a brief description of your requirements, then confirm the scope, document checklist, relevant dates and agreed professional fees before work proceeds. Service pages show available indicative plans where applicable.'],
 ['How should I share sensitive tax documents?', 'Start with a brief enquiry only. Do not include passwords, OTPs, full Aadhaar/PAN, bank credentials or confidential attachments in a public contact form. Agree an appropriate secure document-sharing method for the engagement.'],
 ['Can I use myKarBook separately?', 'Yes. myKarBook is the separate business-management platform in the myKarSahayak ecosystem, with billing, accounts, reports and employee workflows. Visit its own portal for available plans and features.']
 ]]
];
export default function FAQ(){
 const [group,setGroup]=useState('All');
 const selected=group==='All'?groups:groups.filter(([name])=>name===group);
 return <section className="brand-section faq-zone" id="faq"><div className="brand-wrap"><div className="brand-section-heading"><p className="brand-kicker">KNOWLEDGE & SUPPORT</p><h2>Frequently asked questions.</h2><p>Explore clear, practical answers by topic. For your own facts and financial decisions, discuss the applicable rules with us.</p></div><div className="faq-tabs" aria-label="FAQ categories">{['All',...groups.map(([name])=>name)].map(name=><button type="button" key={name} aria-pressed={name===group} onClick={()=>setGroup(name)} className={name===group?'active':''}>{name}</button>)}</div><div className="faq-groups">{selected.map(([name,faqs])=><div key={name}><h3 className="faq-category">{name}</h3><div className="space-y-3">{faqs.map(([q,a])=><details key={q} className="bg-white border border-slate-200 rounded-xl p-5"><summary className="font-semibold cursor-pointer">{q}</summary><p className="text-slate-600 pt-3 leading-relaxed">{a}</p></details>)}</div></div>)}</div></div></section>
}
