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

        {/* Mobile: Three-lines Hamburger Toggle Button */}
        <button
          type="button"
          className="dots-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </nav>

      {/* Mobile Full-Page Menu */}
      <div
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-top">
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

          <button
            type="button"
            className="mobile-close-btn"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="mobile-footer">
          <div className="mobile-social" aria-label="Social media links">
            <a href="#facebook" className="social-link" aria-label="Facebook" onClick={handleLinkClick}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="#instagram" className="social-link" aria-label="Instagram" onClick={handleLinkClick}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FD5949" />
                    <stop offset="50%" stopColor="#D6249F" />
                    <stop offset="100%" stopColor="#285AEB" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#ig-grad)" />
                <circle cx="12" cy="12" r="4" stroke="#fff" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="#fff" />
              </svg>
            </a>
            <a href="#youtube" className="social-link" aria-label="YouTube" onClick={handleLinkClick}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#FF0000" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a href="#twitter" className="social-link" aria-label="X" onClick={handleLinkClick}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#1DA1F2" aria-hidden="true">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
          </div>

          <div className="mobile-actions">
            <button
              type="button"
              className="auth-btn mobile-auth-btn"
              onClick={handleLinkClick}
            >
              Login
            </button>
            <button
              type="button"
              className="auth-btn mobile-auth-btn"
              onClick={handleLinkClick}
            >
              Signup
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
