import { PACKAGES, boxHref } from '../packages';
import styles from './subscriptionBoxes.module.css';

export default function SubscriptionBoxes() {
  return (
    <section className={styles.subscriptionSection} id="subscription">
      <h2 className={styles.heading}>Monthly Curated Fashion Boxes</h2>
      <div className={styles.grid}>
        {PACKAGES.map((pkg) => (
          <div key={pkg.name} className={`${styles.card} ${pkg.isPopular ? styles.popular : ''}`}>
            {pkg.isPopular && <div className={styles.badge}>Most Loved</div>}
            <h3 className={styles.title}>{pkg.name}</h3>
            <p className={styles.price}>${pkg.price}/month</p>
            <ul className={styles.features}>
              {pkg.features.map((feat) => (
                <li key={feat}>✔ {feat}</li>
              ))}
            </ul>
            <div className={styles.tooltip}>Ideal For: {pkg.bestFor}</div>
            <a href={boxHref(pkg.name)} className={styles.cta}>Ask about this box</a>
          </div>
        ))}
      </div>
    </section>
  );
}
