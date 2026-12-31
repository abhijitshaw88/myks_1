import { Link } from 'react-router-dom';
const services = [
  ['01','Income tax returns','Personal and business returns for the applicable assessment or tax year.','/services/itr','M6 3h9l3 3v15H6z M9 10h6 M9 14h6 M9 18h4',['Salary, professional and business income','Capital gains and foreign asset review','Return preparation and revised return support']],
  ['02','GST services','Practical support from GST registration through regular compliance.','/services/gst','M3 6h18 M5 6v15h14V6 M8 10h8 M8 14h8 M8 18h4',['Registration and amendments','GSTR-1, GSTR-3B and annual returns','Purchase register and GSTR-2B review']],
  ['03','TDS / TCS','Understand deduction, payment and statement requirements.','/services/tds','M6 6h12v12H6z M9 12l2 2 4-4 M3 3h3 M18 3h3 M3 21h3 M18 21h3',['Salary and vendor payment statements','Property and rent deduction assistance','Correction statements and certificates']],
  ['04','Tax planning','Make informed financial decisions using rules for the relevant period.','/services/tax-planning','M4 20h16 M7 17v-5 M12 17V8 M17 17V4',['Old and new regime comparison','Eligible investment and deduction review','Advance tax and cash-flow planning']],
  ['05','Notice assistance','Understand the issue, evidence and next steps before responding.','/services/notice','M12 3l8 3v6c0 4-3 7-8 9-5-2-8-5-8-9V6z M12 8v5 M12 16h.01',['Income tax and GST notices','Reconciliation and response preparation','Authorised representation where applicable']],
  ['06','Corporate partnerships','Coordinated tax and compliance support for growing teams.','/partner-planning','M4 21V7h10v14 M14 11h6v10 M8 11h2 M8 15h2 M17 15h1',['Ongoing business compliance','Employee tax filing support','Tailored scope and engagement planning']]
];
export default function Features() {
  return <section id="services" className="brand-section service-zone">
    <div className="brand-wrap">
      <div className="brand-section-heading"><p className="brand-kicker">OUR EXPERTISE</p><h2>One destination for your tax & business compliance.</h2><p>Choose a service, understand the scope and take the next step confidently.</p></div>
      <div className="brand-services">{services.map(([num,title,description,path,icon,bullets])=><Link className="brand-service color-card" key={path} to={path}><div className="brand-service-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon}/></svg><small>0{Number(num)}</small></div><h3>{title}</h3><p>{description}</p><ul className="service-bullets">{bullets.map(b=><li key={b}>{b}</li>)}</ul><span className="brand-arrow">Explore service <span aria-hidden="true">→</span></span></Link>)}</div>
    </div>
  </section>
}
