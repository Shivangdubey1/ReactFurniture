import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  const navLinks = [
    { id: 'home', name: 'HOME' },
    { id: 'services', name: 'SERVICES' },
    { id: 'about', name: 'ABOUT' },
    { id: 'shop', name: 'SHOP' },
    { id: 'contact', name: 'CONTACT' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setActiveLink(id);
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${scrolled ? 'navbar-scrolled' : 'navbar-default'}`}>
      <div className="container">
        <a 
          className="navbar-brand fw-bold" 
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
        >
          EliteFurnish
        </a>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${mobileOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.id}>
                <a
                  className={`nav-link ${activeLink === link.id ? 'active' : ''}`}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="nav-item">
              <button className="btn btn-primary ms-2 px-3 py-2">LOGIN</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;