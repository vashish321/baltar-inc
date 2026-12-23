import Link from 'next/link';
import MetaFooter from '../components/MetaStyleComponents/MetaFooter';
import StudioNav from './studio/StudioNav';
import HeroBuild from './studio/HeroBuild';
import RenderDemo from './studio/RenderDemo';
import SeenOnce from './studio/SeenOnce';
import styles from './studio/Studio.module.css';

const SERVICES = [
  ['Web design and development', 'Custom, fast sites built in React and Next.js, starting with how they work on a phone.', 'From $3,500'],
  ['Online stores', 'Shopify, WooCommerce or fully custom, from product pages to checkout.', 'From $4,500'],
  ['UX research', 'Interviews, focus groups and usability tests before anything is designed.', 'From $2,800'],
  ['Brand identity', 'Logo, colour, type and the guidelines that keep them consistent.', 'From $2,200'],
  ['SEO and local search', 'Technical fixes, content and your Google Business Profile.', 'From $800 a month'],
  ['AI lead generation', 'Lead capture, scoring and follow-up connected to your CRM.', 'From $1,500 a month'],
];

const TOPICS = ['Services', 'Contracts', 'Emergencies', 'Education'];
const SHEETS = Array.from({ length: 48 }, (_, i) => {
  const r = (n) => {
    const v = Math.sin((i + 1) * n) * 43758.5453;
    return v - Math.floor(v);
  };
  return { x: `${Math.round((r(12.9) - 0.5) * 520)}%`, y: `${Math.round((r(78.2) - 0.5) * 460)}%`, a: `${Math.round((r(39.4) - 0.5) * 150)}deg`, d: `${Math.round(r(5.7) * 500)}ms` };
});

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
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <StudioNav />

      <main>
        <section className={styles.hero}>
          <h1>Web design for Toronto businesses.</h1>
          <p>Toronto Media designs and builds websites, online stores and the custom tools behind them.</p>
          <div className={styles.ctas}>
            <Link href="/contact-us" className={styles.primary}>Start a project</Link>
            <a href="#work" className={styles.secondary}>See the work</a>
          </div>
          <HeroBuild />
        </section>

        <section className={styles.pionare} id="work">
          <div className={styles.head}>
            <h2>Pionare customers can see it before it’s built.</h2>
            <p>We redeveloped the Pionare Enterprises website, then built two tools for it. One is an augmented reality app that shows people their own home with the products they choose. The other turns a set of dimensions into a full 3D model.</p>
          </div>
          <RenderDemo />
          <p className={styles.note}>Try the idea: change the measurements and the piece rebuilds itself. This is a demonstration made for this page, not Pionare’s own software.</p>
        </section>

        <section className={styles.ocwa}>
          <div className={styles.head}>
            <h2>Hundreds of pages, sorted by what people need.</h2>
            <p>The Ontario Clean Water Agency serves municipalities, Indigenous communities and the public. We audited its site page by page, regrouped it around the reasons people visit, and designed it to be accessible.</p>
          </div>
          <SeenOnce className={styles.sorter} aria-hidden="true">
            {TOPICS.map((t, c) => (
              <div key={t}>
                <div className={styles.sheets}>
                  {SHEETS.slice(c * 12, c * 12 + 12).map((s, i) => (
                    <i key={i} style={{ '--x': s.x, '--y': s.y, '--a': s.a, '--d': s.d }} />
                  ))}
                </div>
                <b>{t}</b>
              </div>
            ))}
          </SeenOnce>
        </section>

        <section className={styles.uoft}>
          <div className={styles.head}>
            <h2>Research first at U of T’s Leslie Dan Faculty of Pharmacy.</h2>
            <p>Before any design work, we ran focus groups with the people who use the faculty’s website, mapped where they got stuck, and storyboarded better routes through it.</p>
          </div>
          <SeenOnce className={styles.board} aria-hidden="true">
            <svg viewBox="0 0 360 250"><path pathLength="1" d="M70 215c0-46 18-66 48-66s48 20 48 66" /><circle pathLength="1" cx="118" cy="112" r="27" /><path pathLength="1" d="M190 60h130v94H190zM190 80h130M206 100h60M206 116h84M206 132h40" /><path pathLength="1" d="M108 62c-8-20 24-24 20-6-2 10-11 9-11 20M117 84v1" /></svg>
            <svg viewBox="0 0 360 250"><path pathLength="1" d="M40 200c40 0 34-60 74-60s26 60 66 60 32-104 72-104h36" /><path pathLength="1" d="M276 82l18 14-18 14" /><circle pathLength="1" cx="40" cy="200" r="8" /><path pathLength="1" d="M102 104l24 24M126 104l-24 24" /><path pathLength="1" d="M170 160l24 24M194 160l-24 24" /><path pathLength="1" d="M304 60v70" /></svg>
            <svg viewBox="0 0 360 250"><path pathLength="1" d="M60 46h240v158H60zM60 72h240" /><path pathLength="1" d="M84 98h90M84 118h70" /><path pathLength="1" d="M84 146h84v34H84z" /><circle pathLength="1" cx="236" cy="136" r="34" /><path pathLength="1" d="M220 136l12 12 22-25" /></svg>
          </SeenOnce>
          <Link href="/toronto-media-inc/past-work" className={styles.textLink}>Read about all three projects</Link>
        </section>

        <section className={styles.services}>
          <h2>What we do, and what it starts at.</h2>
          <ul>
            {SERVICES.map(([name, line, price]) => (
              <li key={name}><h3>{name}</h3><p>{line}</p><span>{price}</span></li>
            ))}
          </ul>
          <p className={styles.note}>Prices are in Canadian dollars, before HST. <Link href="/toronto-media-inc/services">See what each one includes</Link></p>
        </section>

        <section className={styles.close}>
          <h2>Tell us what you need built.</h2>
          <p>We work with small businesses, retailers, clinics, tourism operators and public organizations in Toronto, North York, Scarborough, Etobicoke, Mississauga, Brampton, Vaughan and Markham.</p>
          <Link href="/contact-us" className={styles.primary}>Start a project</Link>
        </section>
      </main>
      <MetaFooter />
    </div>
  );
}
