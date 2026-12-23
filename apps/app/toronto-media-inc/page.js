import Link from 'next/link';
import own from '../components/Own/Own.module.css';
import { RESULTS, SERVICES } from './site/content';
import { Sorter, Storyboard } from './site/Pictures';
import Shell, { ProjectForm } from './site/Shell';
import SiteBuilder from './site/SiteBuilder';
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
      <header className={`${own.title} ${own.tight}`}>
        <h1>Web design in Toronto, from sketch to finished.</h1>
        <p>Type your business name and watch its website come together.</p>
      </header>
      <SiteBuilder />

      <section className={own.wrap} id="work">
        <h2>Pionare’s customers see it before it’s built.</h2>
        <p>We redeveloped the Pionare Enterprises website and built two tools for it. An augmented reality app shows people their own home with the products they choose. The other turns a set of measurements into a full 3D model.</p>
        <RenderDemo />
        <p className={own.fine}>Change a measurement and the piece rebuilds itself. We made this demonstration for this page. It isn’t Pionare’s own software. <Link href="/toronto-media-inc/blog/measurements-to-3d-model">Read the story</Link></p>
      </section>

      <section className={own.wrap}>
        <h2>Hundreds of pages, sorted by what people need.</h2>
        <p>For the Ontario Clean Water Agency, we went through the website page by page and regrouped it around the reasons people visit.</p>
        <Sorter />
      </section>

      <section className={own.wrap}>
        <h2>First, find out where people get lost.</h2>
        <p>At U of T’s Leslie Dan Faculty of Pharmacy, we ran focus groups with the people who use the website, mapped where they got stuck, and storyboarded better routes.</p>
        <Storyboard />
        <Link href="/toronto-media-inc/past-work" className={own.link}>See all three projects</Link>
      </section>

      <section className={own.wrap} aria-label="Results"><ul className={own.figures}>{RESULTS.map(([n, l]) => <li key={n}><b>{n}</b><p>{l}</p></li>)}</ul></section>

      <section className={own.wrap}>
        <h2>What we do, and what it starts at.</h2>
        <ul className={own.grid}>{SERVICES.map(([name, line, price]) => <li key={name}><h3>{name}</h3><p>{line}</p><b>{price}</b></li>)}</ul>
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
