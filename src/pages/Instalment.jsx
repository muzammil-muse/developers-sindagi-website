import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { LINKS } from '../i18n/translations.js';

function isOpenNow(date = new Date()) {
  const day = date.getDay(); // 0 = Sunday
  if (day === 0) return false;
  const minutes = date.getHours() * 60 + date.getMinutes();
  return minutes >= 10 * 60 && minutes < 18 * 60;
}

export default function Instalment() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(isOpenNow());
  useEffect(() => {
    const id = setInterval(() => setOpen(isOpenNow()), 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="section container">
      <p className="kicker">{t.instalment.kicker}</p>
      <h1 className="page-title">{t.instalment.title}</h1>
      <p className="page-sub">{t.instalment.sub}</p>
      <div className="card-grid two">
        {t.instalment.schemes.map((scheme) => (
          <article className="card" key={scheme.name}>
            <h3>{scheme.name}</h3>
            <table className="scheme-table">
              <thead>
                <tr><th>{t.instalment.columns[0]}</th><th>{t.instalment.columns[1]}</th></tr>
              </thead>
              <tbody>
                {scheme.rows.map(([label, amount]) => (
                  <tr key={label}><td>{label}</td><td>{amount}</td></tr>
                ))}
                <tr className="total"><td>{t.instalment.totalLabel}</td><td>{scheme.total}</td></tr>
              </tbody>
            </table>
            <a className="btn btn-primary" href={LINKS.phone1Href}>📞 {LINKS.phone1}</a>
          </article>
        ))}
      </div>
      <p className="disclaimer">{t.disclaimer}</p>
      <article className="card" style={{ marginTop: '1.5rem' }}>
        <h3>{t.instalment.timingsTitle} <span className={`open-pill ${open ? 'open' : 'closed'}`}>{open ? t.instalment.openNow : t.instalment.closedNow}</span></h3>
        <div className="timing-row"><span>{t.instalment.monSat}</span><strong>{t.instalment.monSatTime}</strong></div>
        <div className="timing-row"><span>{t.instalment.sunday}</span><strong>{t.instalment.closed}</strong></div>
        <p>{t.instalment.timingsSub}</p>
      </article>
    </section>
  );
}
