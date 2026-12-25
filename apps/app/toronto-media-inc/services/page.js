import own from '../../components/Own/Own.module.css';
import styles from '../site/Media.module.css';
import { EXTRAS, PACKAGES, QUESTIONS, SERVICES } from '../site/content';
import Shell, { ProjectForm } from '../site/Shell';

export default function ServicesPage() {
  return (
    <Shell>
      <div className={styles.headed}>
        <header className={own.title}>
          <h1>Web design and SEO services in Toronto.</h1>
          <p>Take one, or put a few together. Prices are in Canadian dollars, before HST. You approve a written quote before we start.</p>
        </header>
        <img src="/toronto-media/laptop/900/29.webp" srcSet="/toronto-media/laptop/900/29.webp 900w, /toronto-media/laptop/1440/29.webp 1440w" sizes="(max-width: 900px) 120vw, 700px" width={1440} height={1008} alt="A laptop with the Savour & Sip website on its screen." />
      </div>
      <section className={own.wrap}>
        <ul className={own.rows}>
          {SERVICES.map(([name, line, price, points]) => (
            <li key={name}><div><h2>{name}</h2><p>{price}</p></div><div><p>{line}</p><ul>{points.map((p) => <li key={p}>{p}</li>)}</ul></div></li>
          ))}
        </ul>
      </section>
      <section className={own.wrap}>
        <h2>Website packages.</h2>
        <ul className={own.grid}>
          {PACKAGES.map(([name, price, line, points]) => <li key={name}><h3>{name}</h3><p>{line}</p><b>{price}</b><ul>{points.map((p) => <li key={p}>{p}</li>)}</ul></li>)}
        </ul>
      </section>
      <section className={own.wrap}>
        <h2>Everything around the site.</h2>
        <ul className={own.grid}>{EXTRAS.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}</ul>
      </section>
      <section className={own.wrap}>
        <h2>Questions people ask first.</h2>
        <ul className={own.rows}>{QUESTIONS.map(([q, a]) => <li key={q}><h3>{q}</h3><p>{a}</p></li>)}</ul>
      </section>
      <section className={own.wrap}><h2>Tell us what you need built.</h2><ProjectForm /></section>
    </Shell>
  );
}
