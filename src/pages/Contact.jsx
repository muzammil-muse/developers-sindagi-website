import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { LINKS, TEAM } from '../i18n/translations.js';

function isOpenNow(date = new Date()) {
  const day = date.getDay();
  if (day === 0) return false;
  const minutes = date.getHours() * 60 + date.getMinutes();
  return minutes >= 10 * 60 && minutes < 18 * 60;
}

export default function Contact() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(isOpenNow());
  useEffect(() => {
    const id = setInterval(() => setOpen(isOpenNow()), 60000);
    return () => clearInterval(id);
  }, []);

  const rows = [
    [t.contact.branchLabel, t.contact.branch, LINKS.maps],
    [t.contact.headLabel, t.contact.head, null],
    [t.contact.hoursLabel, t.contact.hours, null],
  ];
  return (
    <section className="section container">
      <p className="kicker">{t.contact.kicker}</p>
      <h1 className="page-title">{t.contact.title}</h1>
      <p className="page-sub">
        {t.contact.sub}{' '}
        <span className={`open-pill ${open ? 'open' : 'closed'}`}>{open ? t.contact.openNow : t.contact.closedNow}</span>
      </p>
      <div className="contact-grid">
        {rows.map(([label, value, href]) => {
          const inner = (<><span>{label}</span><strong>{value}</strong></>);
          return href ? (
            <a className="contact-row" href={href} key={label} target="_blank" rel="noreferrer">{inner}</a>
          ) : (
            <div className="contact-row" key={label}>{inner}</div>
          );
        })}
      </div>
      <h2>{t.contact.teamTitle}</h2>
      <div className="team-grid">
        {TEAM.map((member) => (
          <a className="contact-row" href={member.href} key={member.href}>
            <span>📞 {member.name}</span>
            <strong>{member.phone}</strong>
          </a>
        ))}
      </div>
      <div className="hero-actions">
        <a className="btn btn-primary" href={LINKS.phone1Href}>📞 {t.hero.call}</a>
        <a className="btn btn-whatsapp" href={LINKS.whatsapp} target="_blank" rel="noreferrer">💬 {t.hero.whatsapp}</a>
        <a className="btn btn-ghost dark" href={LINKS.maps} target="_blank" rel="noreferrer">{t.contact.directions}</a>
      </div>
    </section>
  );
}
