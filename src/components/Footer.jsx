import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import { LINKS } from '../i18n/translations.js';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>{t.brand}, {t.place}</strong>
          <p>“{t.tagline}”</p>
          <p>{t.footer.line}</p>
        </div>
        <div className="footer-links">
          <Link to="/projects">{t.nav.projects}</Link>
          <Link to="/instalment">{t.nav.instalment}</Link>
          <Link to="/reviews">{t.nav.reviews}</Link>
          <Link to="/contact">{t.nav.contact}</Link>
        </div>
        <div>
          <p><a href={LINKS.phone1Href}>{LINKS.phone1}</a></p>
          <p>{t.contact.hours}</p>
        </div>
      </div>
    </footer>
  );
}
