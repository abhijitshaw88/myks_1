import { Link } from 'react-router-dom';
export default function Hero() {
  return (
    <section className="brand-hero">
      <div className="brand-wrap brand-hero-grid">
        <div className="brand-enter">
          <p className="brand-kicker"><span /> TAX, FINANCE & COMPLIANCE · INDIA</p>
          <h1>Tax clarity.<br/> <span>Business confidence.</span></h1>
          <p className="brand-lead">From your first income tax return to year-round business compliance, myKarSahayak helps you navigate ITR, GST, TDS, tax planning and notices with clear, practical support.</p>
          <div className="brand-actions">
            <Link className="brand-primary" to="/contact">Discuss your requirements <span aria-hidden="true">→</span></Link>
            <a className="brand-secondary" href="#services">Discover services</a>
          </div>
          <div className="brand-tags"><span>Individuals</span><span>Professionals</span><span>Businesses</span></div>
          <div className="hero-mini"><div><b>01</b><span>Understand the law</span></div><div><b>02</b><span>Prepare with clarity</span></div><div><b>03</b><span>Stay organised</span></div></div>
        </div>
        <div className="brand-art brand-enter">
          <picture className="brand-adviser-picture">
            <source srcSet="/mykarsahayak-circular-hero.webp" type="image/webp"/>
            <img className="brand-adviser" src="/mykarsahayak-circular-hero.png" alt="myKarSahayak circular tax and compliance artwork" width="1254" height="1254" fetchPriority="high"/>
          </picture>
        </div>
      </div>
    </section>
  );
}
