import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/email';
import { WEB3FORMS_ON } from '@/lib/web3forms';
import styles from '../legal.module.css';

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function PrivacyPolicyPage() {
  return (
    <main className={styles.page}>
      <h1>Privacy Policy</h1>
      <p className={styles.date}>Last updated: December 2026</p>
      <p>
        This policy covers www.baltar.ca and the Baltar Inc. businesses shown on it. We follow Canada&apos;s
        Personal Information Protection and Electronic Documents Act (PIPEDA).
      </p>

      <h2>What we collect and why</h2>
      <ul>
        <li>
          <strong>Messages you send us.</strong> {WEB3FORMS_ON
            ? 'The form on our contact page is sent to us through Web3Forms. Our other enquiry forms open your own email app.'
            : 'Our contact and enquiry forms open your own email app.'}{' '}
          We receive only what you choose to send, such as your name, email, phone number and event or project details. We use
          it to answer you, prepare a quote and do the work you ask for.
        </li>
        <li>
          <strong>Technical records.</strong> The company that hosts this site records standard request details,
          such as IP address and browser type, to deliver the pages and keep the site secure.
        </li>
      </ul>
      <p>We do not sell personal information, and we do not use advertising or analytics trackers on this site.</p>

      <h2>Marketing email</h2>
      <p>
        Writing to us does not sign you up for marketing. We send marketing email only with the consent that
        Canada&apos;s anti-spam law requires, and every such email has a way to unsubscribe.
      </p>

      <h2>Who else handles it</h2>
      <p>
        Our website host and email provider process information for us. They may store it outside Canada, where it is
        subject to the laws of that country. We share information with others only when you agree or the law requires it.
      </p>

      {WEB3FORMS_ON && (
        <p>
          <a href="https://web3forms.com/privacy">Web3Forms</a> delivers messages from our contact page. It operates from
          India and may process data in several countries. It stores the message and may also store your IP address,
          browser type and the page you came from, to deliver messages and stop spam. It may send your IP address and
          email address to spam-checking services.
        </p>
      )}

      <h2>How long we keep it</h2>
      {WEB3FORMS_ON && <p>Web3Forms deletes its copy of a message within about three years, unless we delete it sooner.</p>}
      <p>
        We keep messages for as long as we need them to answer you, do the work and meet tax and legal record rules.
        Then we delete them.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see or correct the information we hold about you, or withdraw your consent, by writing to <Email />.
        We answer within 30 days. If you are not satisfied, you can complain to the{' '}
        <a href="https://www.priv.gc.ca/en/report-a-concern/">Office of the Privacy Commissioner of Canada</a>.
      </p>

      <h2>Who is responsible</h2>
      <p>Privacy Officer, Baltar Inc., Toronto, Ontario. Email: <Email /></p>
      <p>See also our <Link href="/cookies">cookie policy</Link>.</p>
    </main>
  );
}
