import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="section container center-text">
      <h1 className="page-title">{t.notFound.title}</h1>
      <p className="page-sub">{t.notFound.sub}</p>
      <Link className="btn btn-primary" to="/">{t.notFound.home}</Link>
    </section>
  );
}
