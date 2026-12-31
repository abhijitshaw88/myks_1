import { Link } from 'react-router-dom';
const links = [
  ['Income tax e-filing portal','File returns, view notices and make payments.','https://www.incometax.gov.in/iec/foportal/'],
  ['Income-tax Act, 2025 transition','Official guidance on which Act applies and the change to Tax Year.','https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/objective-and-scope-new-act'],
  ['Income tax returns','Official guidance on return periods, old and new Acts.','https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-returns'],
  ['Income-tax Rules, 2026 forms','Official guidance notes for revised forms.','https://www.incometaxindia.gov.in/hi/w/faqs-on-forms-as-per-income-tax-rules-2026-1'],
  ['GST portal','GST returns, registration, notices and payments.','https://www.gst.gov.in/'],
  ['TRACES','TDS/TCS statements and certificates.','https://traces.tdscpc.gov.in/']
];
export default function Resources() {
 return <section className="brand-home brand-section"><div className="brand-wrap"><div className="brand-section-heading"><p className="brand-kicker">TAX RESOURCES</p><h1 className="text-4xl font-bold mb-4">Official guidance, without the guesswork.</h1><p>Tax Year 2026–27 onwards is governed by the Income-tax Act, 2025; AY 2026–27 and earlier periods remain under the 1961 Act. Check official notifications for current deadlines, extensions and forms. GST is governed separately.</p></div><div className="grid md:grid-cols-2 gap-4">{links.map(([title,desc,url])=><a key={url} href={url} target="_blank" rel="noopener noreferrer" className="brand-service"><h3>{title}</h3><p>{desc}</p><span className="brand-arrow">Official source ↗</span></a>)}</div><div className="mt-8"><Link className="brand-primary" to="/contact">Ask about your compliance requirements →</Link></div></div></section>
}
