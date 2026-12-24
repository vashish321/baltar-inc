import BusinessLink from '../components/Site/BusinessLink';
import Picture from '../components/Site/Picture';
import SiteNav from '../components/Site/SiteNav';
import site from '../components/Site/Site.module.css';
import TankViewer from '../components/Tank/TankViewer';
import { PANELS, TILES } from './features';
import styles from './HomePage.module.css';

function Buttons({ links }) {
  return (
    <div className={site.buttons}>
      {links.map(([label, href], i) => (
        <BusinessLink key={href} href={href} className={i ? site.outline : site.solid}>{label}</BusinessLink>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className={site.page}>
      <SiteNav />
      <main className={styles.main}>
        <h1 className={styles.intro}>
          Baltar Inc. <span>Websites, water engineering and event catering from Toronto.</span>
        </h1>

        {PANELS.map((p, i) => (
          <section key={p.id} id={p.id} className={styles.panel}>
            <div className={styles.copy}>
              <p className={styles.brand}>{p.brand}</p>
              <h2>{p.title}</h2>
              <p className={styles.text}>{p.text}</p>
              <Buttons links={p.links} />
            </div>
            {p.live === 'tank' ? <TankViewer /> : (
              <Picture src={p.image} widths={[1100, 2200]} tall={[600, 1000]} width={2200} height={1216} alt={p.alt} priority={i === 0} className={p.photo ? styles.panelPhoto : styles.panelImage} />
            )}
          </section>
        ))}

        <div className={styles.tiles}>
          {TILES.map((t) => (
            <section key={t.id} className={styles.tile}>
              <div className={styles.copy}>
                <h2>{t.title}</h2>
                <p className={styles.text}>{t.text}</p>
                <Buttons links={t.links} />
              </div>
              <Picture src={t.image} widths={[700, 1400]} width={1400} height={1050} sizes="(max-width: 734px) 100vw, 50vw" className={styles.tileImage} />
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
