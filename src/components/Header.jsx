import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import { LINKS } from '../i18n/translations.js';

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    ['/', t.nav.home],
    ['/about', t.nav.about],
    ['/projects', t.nav.projects],
    ['/instalment', t.nav.instalment],
    ['/reviews', t.nav.reviews],
    ['/contact', t.nav.contact],
  ];

  // Lock body scroll + close on Escape while the mobile sidebar is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const navLinks = (className) => links.map(([to, label]) => (
    <NavLink
      key={to}
      to={to}
      end={to === '/'}
      className={({ isActive }) => (isActive ? `${className} active` : className)}
      onClick={() => setOpen(false)}
    >
      {label}
    </NavLink>
  ));

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>

        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">👑SP</span>
          <span className="brand-text">
            <strong>{t.brand}</strong>
            <small>{t.place} · {t.tagline}</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Main">
          {navLinks('nav-link')}
          <a className="nav-call" href={LINKS.phone1Href}>📞 {LINKS.phone1}</a>
        </nav>

        <div className="header-actions">
          <div className="lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              className={lang === 'en' ? 'active' : ''}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={lang === 'kn' ? 'active' : ''}
              aria-pressed={lang === 'kn'}
              onClick={() => setLang('kn')}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sidebar */}
      <div
        className={`sidebar-overlay ${open ? 'open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="sidebar-head">
          <span className="brand-mark" aria-hidden="true">👑SP</span>
          <span className="brand-text">
            <strong>{t.brand}</strong>
            <small>{t.place} · {t.tagline}</small>
          </span>
          <button
            type="button"
            className="sidebar-close"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>
        <nav className="sidebar-nav" aria-label="Mobile">
          {navLinks('sidebar-link')}
        </nav>
        <div className="sidebar-foot">
          <a className="btn btn-primary sidebar-call" href={LINKS.phone1Href}>📞 {LINKS.phone1}</a>
          <a className="btn btn-whatsapp sidebar-call" href={LINKS.whatsapp} target="_blank" rel="noreferrer">💬 {t.hero.whatsapp}</a>
          <p>{t.contact.hours}</p>
        </div>
      </aside>
    </header>
  );
}
