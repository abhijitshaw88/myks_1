import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import InstallAppButton from './InstallAppButton';
import './siteNavigation.css';

const serviceGroups = [
  {label:'Tax & financial guidance',items:[
    {path:'/services/itr',name:'ITR Filing',description:'Income tax returns & filing support',icon:'file',tone:'blue'},
    {path:'/services/tax-planning',name:'Tax Planning',description:'Plan deductions and tax payments',icon:'chart',tone:'green'},
    {path:'/services/notice',name:'Notice Handling',description:'Understand and respond to notices',icon:'shield',tone:'amber'},
    {path:'/services/tax-audit',name:'Tax Audit Support',description:'Audit preparation & coordination',icon:'check',tone:'purple'},
  ]},
  {label:'Business & statutory compliance',items:[
    {path:'/services/gst',name:'GST Services',description:'Registration, returns & reconciliation',icon:'receipt',tone:'green'},
    {path:'/services/tds',name:'TDS/TCS Compliance',description:'Deductions, deposits & statements',icon:'clock',tone:'blue'},
    {path:'/services/mca',name:'MCA / ROC & Company Registration',description:'Incorporation & corporate filings',icon:'building',tone:'amber'},
  ]},
];
const serviceIcons = {
  file:'M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6',
  chart:'M4 19h16 M5 16l5-5 4 3 6-8 M15 6h5v5',
  shield:'M12 3l8 3v6c0 4-3 7-8 9-5-2-8-5-8-9V6z M9 12l2 2 4-4',
  check:'M8 4h8v3h3v14H5V7h3z M9 13l2 2 4-4 M9 18h6',
  receipt:'M6 3l3 2 3-2 3 2 3-2v18l-3-2-3 2-3-2-3 2z M9 9h6 M9 13h6',
  clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2',
  building:'M3 21h18 M5 21V9l7-6 7 6v12 M9 21v-5h6v5 M9 9h1 M14 9h1 M9 12h1 M14 12h1',
};
function ServiceIcon({item}) {
  return <span className={`service-mega-icon tone-${item.tone}`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={serviceIcons[item.icon]} /></svg></span>;
}
function ServiceDetails({item}) {
  return <><ServiceIcon item={item}/><span className="service-mega-text"><strong>{item.name}</strong><small>{item.description}</small></span><span className="service-mega-arrow" aria-hidden="true">&rarr;</span></>;
}
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navigate = useNavigate();
  const {pathname} = useLocation();
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsServicesOpen(false);
      }
    }
    if (isServicesOpen && !isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isServicesOpen, isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsServicesOpen(false);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="container mx-auto px-2 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2 shrink-0 text-sm sm:text-xl font-bold text-[#09254a]" aria-label="myKarSahayak home">
            <img src="/mykarsahayak-wordmark.png" alt="" width="210" height="46" className="w-[154px] sm:w-[210px] h-auto object-contain" />
          </Link>
          <nav className="site-desktop-nav hidden xl:flex gap-5 items-center text-sm">
            <Link to="/" aria-current={pathname === "/" ? "page" : undefined} className="text-blue-600 font-medium hover:underline underline-offset-4 transition">Home</Link>
            <div className="relative">
              <button type="button" ref={buttonRef} onClick={() => setIsServicesOpen(open => !open)} onKeyDown={(event) => { if (event.key === "Escape") setIsServicesOpen(false); }} aria-expanded={isServicesOpen} aria-controls="desktop-services-menu" data-section-active={pathname.startsWith("/services/")} className="text-gray-600 hover:text-blue-600 font-medium transition flex items-center">
                Services
                <svg className="service-chevron ml-1 h-4 w-4" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div id="desktop-services-menu" ref={dropdownRef} hidden={!isServicesOpen || isMenuOpen} onKeyDown={(event) => { if (event.key === "Escape") { setIsServicesOpen(false); buttonRef.current?.focus(); } }} className="service-mega-menu">
                <div className="service-mega-heading"><span className="service-mega-kicker">MYKARSAHAYAK SERVICES</span><strong>Expert guidance, every step.</strong><small>Find the right support for your tax and business needs.</small></div>
                <div className="service-mega-grid">
                  {serviceGroups.map(group => <div className="service-mega-group" key={group.label}><p>{group.label}</p>{group.items.map(item => <Link key={item.path} to={item.path} aria-label={item.name} aria-current={pathname === item.path ? 'page' : undefined} onClick={() => setIsServicesOpen(false)} className="service-mega-link"><ServiceDetails item={item}/></Link>)}</div>)}
                </div>
                <div className="service-mega-footer"><span><strong>Not sure where to begin?</strong><small>Discuss your requirements with us.</small></span><Link to="/contact" onClick={() => setIsServicesOpen(false)}>Get guidance <span aria-hidden="true">&rarr;</span></Link></div>
              </div>
            </div>
            <Link to="/news" aria-current={pathname === "/news" ? "page" : undefined} className="text-gray-600 hover:text-blue-600 font-medium transition">News</Link>
            <Link to="/resources" aria-current={pathname === "/resources" ? "page" : undefined} className="text-gray-600 hover:text-blue-600 font-medium transition">Resources</Link>
            <Link to="/tax-calculator" aria-current={pathname === "/tax-calculator" ? "page" : undefined} className="text-gray-600 hover:text-blue-600 font-medium transition">Tax Calculator</Link>
            <Link to="/contact" aria-current={pathname === "/contact" ? "page" : undefined} className="text-gray-600 hover:text-blue-600 font-medium transition">Contact</Link>
            <Link 
              to="/partner-planning" aria-current={pathname === "/partner-planning" ? "page" : undefined}
              className="text-gray-600 hover:text-blue-600 font-medium transition"
            >
              Corporate tie-up
            </Link>
          </nav>
          <div className="flex items-center gap-2 shrink-0">
          <InstallAppButton />
          <button 
            className="xl:hidden focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu" aria-expanded={isMenuOpen} aria-controls="mobile-navigation"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div id="mobile-navigation" className="xl:hidden fixed inset-0 z-40 flex justify-end">
            <div className="absolute inset-0 bg-black bg-opacity-20 backdrop-blur-sm transition-opacity animate-fade-in" onClick={toggleMenu}></div>
            <div className="relative mt-0 bg-white rounded-l-2xl shadow-2xl p-6 w-4/5 max-w-xs h-full overflow-y-auto animate-slide-in-right flex flex-col">
              <nav className="flex flex-col space-y-4">
                <button onClick={() => handleNavigation("/news")} className="text-left px-4 py-2 text-gray-600 font-medium hover:bg-blue-50 rounded-lg transition">News & Updates</button>
                <button 
                  onClick={() => handleNavigation('/')} 
                  className="text-left px-4 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition"
                >
                  Home
                </button>
                <button 
                  onClick={() => setIsServicesOpen(open => !open)} aria-expanded={isServicesOpen} aria-controls="mobile-services-menu"
                  className="text-left px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition"
                >
                  Services
                </button>
                {isServicesOpen && (
                  <div id="mobile-services-menu" className="service-mega-mobile">
                    {serviceGroups.map(group => <div className="service-mega-group" key={group.label}><p>{group.label}</p>{group.items.map(item => <button type="button" key={item.path} aria-label={item.name} aria-current={pathname === item.path ? 'page' : undefined} onClick={() => handleNavigation(item.path)} className="service-mega-link"><ServiceDetails item={item}/></button>)}</div>)}
                  </div>
                )}
                <button 
                  onClick={() => handleNavigation('/resources')} 
                  className="text-left px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition"
                >
                  Resources
                </button>
                <button 
                  onClick={() => handleNavigation('/tax-calculator')} 
                  className="text-left px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition"
                >
                  Tax Calculator
                </button>
                <button 
                  onClick={() => handleNavigation('/contact')} 
                  className="text-left px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition"
                >
                  Contact
                </button>
                <button 
                  onClick={() => handleNavigation('/partner-planning')} 
                  className="text-left px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition"
                >
                  Corporate tie-up
                </button>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header; 