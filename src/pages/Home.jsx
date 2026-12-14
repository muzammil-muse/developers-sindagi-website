import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import { LINKS } from '../i18n/translations.js';

export default function Home() {
  const { t } = useLanguage();
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="badge">{t.hero.badge}</p>
          <h1>{t.hero.title}</h1>
          <p className="tagline">“{t.tagline}”</p>
          <p className="hero-sub">{t.hero.sub}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={LINKS.phone1Href}>📞 {t.hero.call}</a>
            <a className="btn btn-whatsapp" href={LINKS.whatsapp} target="_blank" rel="noreferrer">💬 {t.hero.whatsapp}</a>
            <a className="btn btn-ghost" href={LINKS.maps} target="_blank" rel="noreferrer">📍 {t.hero.directions}</a>
          </div>
          <div className="stats-grid">
            {t.hero.stats.map(([value, label]) => (
              <div className="stat" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <p className="kicker">{t.home.explore}</p>
        <h2>{t.home.exploreTitle}</h2>
        <div className="card-grid">
          {t.home.cards.map(([title, text, to]) => (
            <Link className="card card-link" to={to} key={to}>
              <h3>{title} →</h3>
              <p>{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>{t.home.ctaTitle}</h2>
          <p>{t.home.ctaSub}</p>
          <div className="hero-actions center">
            <a className="btn btn-primary" href={LINKS.phone1Href}>📞 {LINKS.phone1}</a>
            <Link className="btn btn-ghost light" to="/contact">{t.nav.contact} →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
