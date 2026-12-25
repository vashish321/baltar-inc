import Link from 'next/link';
import own from '../../components/Own/Own.module.css';
import RenderDemo from '../studio/RenderDemo';
import { Sorter } from '../site/Pictures';
import Shell from '../site/Shell';
import Work from '../site/Work';

export default function PastWorkPage() {
  return (
    <Shell>
      <header className={own.title}>
        <h1>Web design projects.</h1>
        <p>Three of our own, then three clients.</p>
      </header>
      <Work />
      <section className={own.wrap}>
        <h2>Pionare Enterprises Limited</h2>
        <p>Customers found it hard to picture a made-to-measure product. We redeveloped the website, then built an augmented reality app that shows their own home with the products they choose, and software that turns measurements into a full 3D model.</p>
        <RenderDemo />
        <p className={own.fine}>We made this demonstration for our own site. It isn’t Pionare’s software. <Link href="/toronto-media-inc/blog/measurements-to-3d-model">Read the story</Link></p>
      </section>
      <section className={own.wrap}>
        <h2>Ontario Clean Water Agency</h2>
        <p>The agency serves municipalities, Indigenous communities and the public, and each comes looking for something different. We went through the site page by page, regrouped it around the reasons people visit, and designed it to be accessible.</p>
        <Sorter />
      </section>
      <section className={own.wrap}>
        <h2>U of T Leslie Dan Faculty of Pharmacy</h2>
        <p>Students, researchers and industry partners all share one website. Before any design work, we ran focus groups with them, mapped where they got stuck, and storyboarded better routes through it.</p>
        <p><Link href="/toronto-media-inc#start" className={own.solid}>Start a project</Link></p>
        <p><Link href="/toronto-media-inc/partners" className={own.link}>See who we work with</Link></p>
      </section>
    </Shell>
  );
}
