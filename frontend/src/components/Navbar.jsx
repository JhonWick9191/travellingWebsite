import { useEffect, useState } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About us', href: '#about-us' },
  { label: 'Services', href: '#services' },
  { label: 'Academy', href: '#academy' },
  { label: 'Holiday', href: '#holiday' },
  { label: 'Career', href: '#career' },
  { label: 'Contact us', href: '#contact-us' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
      {/* Top Sub-Navbar */}
      <div className="sub-navbar">
        <div className="sub-navbar-inner">
          <a href="tel:+9181155448296" className="sub-navbar-phone">
            +91 81155448296
          </a>
          <div className="sub-navbar-actions">
            <button type="button" className="sub-btn">
              Apply Job
            </button>
            <button type="button" className="sub-btn sub-btn-primary">
              Join Membership
            </button>
          </div>
        </div>
      </div>

      <nav className="navbar" aria-label="Main navigation">
        {/* Left: 2 Logos (Primary at top, Secondary on scroll) */}
        <a href="#home" className="navbar-logo" onClick={handleLinkClick} aria-label="Home">
          {!scrolled ? (
            <span className="logo-primary">
              <img
                src="https://pub-7f5e5a5587874e79bb78e418bac987b9.r2.dev/attachment_148845295.png"
                alt="Logo"
                className="logo-img"
              />
            </span>
          ) : (
            <span className="logo-scrolled">
              <img
                src="https://pub-7f5e5a5587874e79bb78e418bac987b9.r2.dev/attachment_148845295.png"
                alt="Logo"
                className="logo-img logo-img-scrolled"
              />
            </span>
          )}
        </a>

        {/* Middle: Desktop Nav Links */}
        <ul className="navbar-links">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Desktop Login / Signup Button */}
        <div className="navbar-actions">
          <button type="button" className="auth-btn">
            Login / Signup
          </button>
        </div>

        {/* Mobile: Three-dots Toggle Button */}
        <button
          type="button"
          className="dots-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="12" cy="5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="19" r="2" />
          </svg>
        </button>
      </nav>

      {/* Mobile Dropdown Menu (95% width) */}
      {menuOpen && (
        <div className="mobile-menu" role="region" aria-label="Mobile navigation">
          <ul className="mobile-links">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="mobile-link"
                  onClick={handleLinkClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-actions">
            <button
              type="button"
              className="auth-btn mobile-auth-btn"
              onClick={handleLinkClick}
            >
              Login / Signup
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
