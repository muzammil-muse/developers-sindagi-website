import { useLanguage } from '../context/LanguageContext.jsx';

export default function About() {
  const { t } = useLanguage();
  return (
    <section className="section container">
      <p className="kicker">{t.about.kicker}</p>
      <h1 className="page-title">{t.about.title}</h1>
      <p className="page-sub">{t.about.sub}</p>
      <div className="card-grid">
        {t.about.items.map(([icon, title, text]) => (
          <article className="card" key={title}>
            <div className="card-icon" aria-hidden="true">{icon}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
