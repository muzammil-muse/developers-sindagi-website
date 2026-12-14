import { useLanguage } from '../context/LanguageContext.jsx';

export default function Reviews() {
  const { t } = useLanguage();
  return (
    <section className="section container">
      <p className="kicker">{t.reviews.kicker}</p>
      <h1 className="page-title">{t.reviews.title}</h1>
      <p className="page-sub">{t.reviews.sub}</p>
      <div className="rating-banner">
        <div className="rating-value">5.0</div>
        <div>
          <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <strong>{t.reviews.count}</strong>
          <p>{t.brand}, {t.place}</p>
        </div>
      </div>
      <div className="card-grid">
        {t.reviews.items.map((text) => (
          <article className="card" key={text}>
            <div className="stars" aria-hidden="true">★★★★★</div>
            <p>{text}</p>
            <small>— {t.reviews.source}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
