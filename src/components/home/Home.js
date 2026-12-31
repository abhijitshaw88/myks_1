import { Link } from 'react-router-dom';
import SEO from '../SEO';
import Hero from './Hero';
import ServiceFinder from './ServiceFinder';
import NewYearGreeting from '../NewYearGreeting';
import Features from './Features';
import FAQ from '../faq/FAQ';
import News from '../content/News';
import TaxCalendar from './TaxCalendar';
import {guides} from '../knowledge/knowledgeData';
import MyKarBookReference from './MyKarBookReference';
import './landing.css';
export default function Home() {
  return <div className="brand-home">
    <SEO title="myKarSahayak | Tax & Compliance Services" description="Income tax filing, GST, TDS, tax planning and notice assistance for individuals and businesses in India." url="https://myks.co.in/" />
    <NewYearGreeting/>
    <Hero/>
    <ServiceFinder/>
    <Features/>
    <section className="brand-transition"><div className="brand-wrap brand-transition-grid">
      <div><p className="brand-kicker">TAX LAW TRANSITION</p><h2>Income-tax Act, 2025</h2><p>The new Act applies from Tax Year 2026–27. Earlier years, including AY 2026–27 for income earned in FY 2025–26, remain under the Income-tax Act, 1961. Use the correct period for your filing, payment or notice.</p><Link className="brand-secondary" to="/resources">Explore tax resources →</Link></div>
      <div className="brand-year-card"><span className="brand-year-pill">EARLIER PERIODS</span><strong>AY 2026–27 & prior</strong><span>Income-tax Act, 1961</span><div className="brand-divider"/><span className="brand-year-pill brand-current">CURRENT TAX YEAR</span><strong>TY 2026–27 onwards</strong><span>Income-tax Act, 2025</span></div>
    </div></section>
    <section className="brand-section"><div className="brand-wrap grid md:grid-cols-[1.25fr_1fr] gap-6 items-center"><div className="brand-section-heading mb-0"><p className="brand-kicker">FREE TAX TOOLS</p><h2>Compare before you decide.</h2><p>Estimate individual old and new regime tax for the applicable year. Find the relevant official forms and guidance in one place.</p><div className="brand-actions"><Link className="brand-primary" to="/tax-calculator">Tax calculator →</Link><Link className="brand-secondary" to="/resources">Official resources</Link></div></div><div className="brand-year-card bg-slate-50"><span className="brand-year-pill">TAX CALCULATOR</span><strong>Income → Deductions → Tax</strong><div className="brand-divider"/><span className="brand-year-pill brand-current">COMPARE</span><strong>Old vs New regime</strong><span>Year-aware estimate · ordinary-rate individual income</span></div></div></section>
    <section className="brand-section service-zone"><div className="brand-wrap"><div className="brand-section-heading"><p className="brand-kicker">TAX KNOWLEDGE CENTRE</p><h2>Understand the rules before you file.</h2><p>Explore {guides.length} practical guides with {guides.reduce((n,g)=>n+g.rows.length,0)} reference entries, government links and period-specific explanations, from ITR applicability to GST filing dates.</p></div><div className="brand-services">{guides.map((g,i)=><Link key={g.id} to={'/resources?guide='+g.id} className="brand-service color-card"><div className="service-card-number">{String(i+1).padStart(2,'0')}</div><h3>{g.label}</h3><p>{g.title}</p><span className="brand-arrow">Read guide →</span></Link>)}</div></div></section>
    <MyKarBookReference/>
    <TaxCalendar/>
    <News compact/>
    <section className="brand-section"><div className="brand-wrap"><div className="brand-section-heading"><p className="brand-kicker">HOW IT WORKS</p><h2>Three clear steps.</h2></div><div className="brand-steps">{[['01','Discuss','Tell us your filing or compliance requirements.'],['02','Review','Confirm documents, scope, applicable law and fees.'],['03','Proceed','Approve the prepared work and keep your records organised.']].map(([n,t,d])=><div key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
    <FAQ/>
    <section className="brand-final"><div className="brand-wrap"><h2>Let’s make your next compliance step easier.</h2><p>Speak with myKarSahayak about your requirements.</p><Link className="brand-primary" to="/contact">Get in touch →</Link></div></section>
  </div>;
}
