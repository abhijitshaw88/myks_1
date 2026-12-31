import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import InstallAppButton from './InstallAppButton';
import './siteNavigation.css';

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
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div id="desktop-services-menu" ref={dropdownRef} hidden={!isServicesOpen} onKeyDown={(event) => { if (event.key === "Escape") { setIsServicesOpen(false); buttonRef.current?.focus(); } }} className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="py-2">
                  <Link to="/services/itr" onClick={() => setIsServicesOpen(false)} className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">ITR Filing</Link>
                  <Link to="/services/gst" onClick={() => setIsServicesOpen(false)} className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">GST Services</Link>
                  <Link to="/services/tds" onClick={() => setIsServicesOpen(false)} className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">TDS/TCS Compliance</Link>
                  <Link to="/services/notice" onClick={() => setIsServicesOpen(false)} className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">Notice Handling</Link>
                  <Link to="/services/tax-planning" onClick={() => setIsServicesOpen(false)} className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">Tax Planning</Link><Link to="/services/mca" onClick={() => setIsServicesOpen(false)} className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">MCA / ROC & Company Registration</Link><Link to="/services/tax-audit" onClick={() => setIsServicesOpen(false)} className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">Tax Audit Support</Link>
                </div>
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
                  <div id="mobile-services-menu" className="flex flex-col pl-4 gap-2">
                    <button onClick={() => handleNavigation("/services/itr")} className="text-left px-4 py-2">ITR Filing</button>
                    <button onClick={() => handleNavigation("/services/gst")} className="text-left px-4 py-2">GST Services</button>
                    <button onClick={() => handleNavigation("/services/tds")} className="text-left px-4 py-2">TDS/TCS Compliance</button>
                    <button onClick={() => handleNavigation("/services/notice")} className="text-left px-4 py-2">Notice Handling</button>
                    <button onClick={() => handleNavigation("/services/tax-planning")} className="text-left px-4 py-2">Tax Planning</button><button onClick={() => handleNavigation("/services/mca")} className="text-left px-4 py-2">MCA / ROC & Company Registration</button><button onClick={() => handleNavigation("/services/tax-audit")} className="text-left px-4 py-2">Tax Audit Support</button>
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