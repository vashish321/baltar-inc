import Link from 'next/link';
import own from '../components/Own/Own.module.css';
import { RESULTS, SERVICES } from './site/content';
import styles from './site/Media.module.css';
import Opening from './site/Opening';
import Shell, { ProjectForm } from './site/Shell';
import Work from './site/Work';
import YourName from './site/YourName';
import RenderDemo from './studio/RenderDemo';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Toronto Media Inc.',
  url: 'https://www.baltar.ca/toronto-media-inc',
  description: 'Toronto web design company offering website design, SEO, UX research and brand identity for businesses in the GTA.',
  areaServed: ['Toronto', 'Greater Toronto Area', 'Scarborough', 'Etobicoke', 'North York', 'Mississauga', 'Brampton', 'Vaughan', 'Markham'],
  parentOrganization: { '@type': 'Organization', name: 'Baltar Inc.', url: 'https://www.baltar.ca' },
};

export default function TorontoMediaIncPage() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Opening alt="A laptop with the Savour & Sip website on its screen."
        page={{ src: '/toronto-media/savour-page.webp', small: '/toronto-media/savour-page-960.webp', width: 1920, height: 5400 }}
        phonePage={{ src: '/toronto-media/savour-phone.webp', width: 780, height: 4400 }}>
        <h1>Web design, made in Toronto.</h1>
        <p>Custom websites and online stores for businesses across the GTA.</p>
      </Opening>
      <section className={styles.note}>
        <h2>That’s a real site. We made it.</h2>
        <p>Savour & Sip is a caterer in our own group, Baltar. We designed every page, from the menus to the event form.</p>
      </section>
      <Work />

      <section className={own.wrap} id="work">
        <h2>Pionare’s customers see it before it’s built.</h2>
        <p>We redeveloped the Pionare Enterprises website and built two tools for it. An augmented reality app shows people their own home with the products they choose. The other turns a set of measurements into a full 3D model.</p>
        <RenderDemo />
        <p className={own.fine}>Change a measurement and the piece rebuilds itself. We made this demonstration for this page. It isn’t Pionare’s own software. <Link href="/toronto-media-inc/blog/measurements-to-3d-model">Read the story</Link></p>
      </section>

      <section className={`${own.wrap} ${styles.clients}`} aria-label="Public sector clients">
        <div><h2>Ontario Clean Water Agency</h2><p>We went through the website page by page and regrouped it around the reasons people visit.</p></div>
        <div><h2>U of T Leslie Dan Faculty of Pharmacy</h2><p>We ran focus groups, mapped where people got stuck, and storyboarded better routes.</p></div>
        <Link href="/toronto-media-inc/past-work" className={own.link}>See our client work</Link>
      </section>

      <section className={own.wrap}>
        <h2>Now picture yours.</h2>
        <p>Three designs we made up. Type your name to put it on them.</p>
        <YourName />
      </section>

      <section className={own.wrap} aria-label="Results"><ul className={own.figures}>{RESULTS.map(([n, l]) => <li key={n}><b>{n}</b><p>{l}</p></li>)}</ul></section>

      <section className={own.wrap}>
        <h2>What we do, and what it starts at.</h2>
        <ul className={styles.prices}>{SERVICES.map(([name, line, price]) => <li key={name}><h3>{name}</h3><p>{line}</p><b>{price}</b></li>)}</ul>
        <p className={own.fine}>Prices are in Canadian dollars, before HST. You approve a written quote before we start. <Link href="/toronto-media-inc/services">See what each one includes</Link></p>
      </section>

      <section className={own.wrap} id="start">
        <h2>Tell us what you need built.</h2>
        <p>We work with businesses and public organizations across Toronto, North York, Scarborough, Etobicoke, Mississauga, Brampton, Vaughan and Markham.</p>
        <ProjectForm />
      </section>
    </Shell>
  );
}
