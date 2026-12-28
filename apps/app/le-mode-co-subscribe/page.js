import HeaderComponent from '../components/LeModeCoComponent/HeaderComponent/Header';
import FooterComponent from '../components/LeModeCoComponent/FooterComponent/Footer';
import { PACKAGES } from '../components/LeModeCoComponent/packages';
import BoxForm from './BoxForm';
import styles from './SubscribePage.module.css';

export default async function SubscribePage({ searchParams }) {
  const { box } = await searchParams;
  const chosen = PACKAGES.find((pkg) => pkg.name === box) ?? PACKAGES[0];
  return (
    <>
      <HeaderComponent />
      <div className={styles.subscribeContainer}>
        <div className={styles.hero}>
          <h1>Ask About a Fashion Box</h1>
          <p>Tell us which box you like and we will write back. Nothing is charged on this site.</p>
        </div>
        <div className={styles.formContainer}>
          <BoxForm chosen={chosen.name} />
        </div>
      </div>
      <FooterComponent />
    </>
  );
}
