import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Projects() {
  const { t } = useLanguage();
  return (
    <section className="section container">
      <p className="kicker">{t.projects.kicker}</p>
      <h1 className="page-title">{t.projects.title}</h1>
      <p className="page-sub">{t.projects.sub}</p>
      <div className="card-grid two">
        {t.projects.items.map((p) => (
          <article className="card" key={p.name}>
            <h3>{p.name}</h3>
            <p><strong>📍 {p.location}</strong></p>
            <p>{p.text}</p>
            <div className="project-meta">
              {p.meta.map((m) => <span className="pill" key={m}>{m}</span>)}
            </div>
            <div className="price-total" style={{ marginTop: '1rem' }}>{p.total}</div>
            <p>{p.totalLabel}</p>
            <p><Link to="/instalment">{t.projects.viewScheme}</Link></p>
          </article>
        ))}
      </div>
      <h2 style={{ marginTop: '2.5rem' }}>{t.projects.amenitiesTitle}</h2>
      <div className="chips">
        {t.projects.amenities.map((a) => <span className="pill" key={a}>✓ {a}</span>)}
      </div>
      <p className="disclaimer">{t.disclaimer}</p>
    </section>
  );
}
