import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/email';
import styles from '../legal.module.css';

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function TermsOfServicePage() {
  return (
    <main className={styles.page}>
      <h1>Terms of Service</h1>
      <p className={styles.date}>Last updated: December 2026</p>
      <p>
        These terms cover your use of www.baltar.ca. The site is run by Baltar Inc. of Toronto, Ontario
        (&quot;we&quot;), including the divisions and brands shown on it. By using the site, you agree to these terms.
      </p>

      <h2>The main points</h2>
      <ul>
        <li>The site gives general information. It is not professional advice for your situation.</li>
        <li>Sending an enquiry does not commit you or us to anything.</li>
        <li>Paid work starts only with a written quote or agreement that you accept.</li>
        <li>Nothing here takes away rights that consumer protection law gives you.</li>
      </ul>

      <h2>Information on this site</h2>
      <p>
        We try to keep the site accurate and current, but details can change. Engineering, financial, legal and
        business information here is general. Do not design, build, invest or make a filing based on it without advice
        from a qualified person who knows your situation. Reading the site or writing to us does not make you a client.
      </p>
      <p>Past projects are examples. They do not promise the same result for you.</p>

      <h2>Quotes, prices and paid work</h2>
      <p>
        Prices are in Canadian dollars. Unless a page says otherwise, HST and other sales taxes are extra. A
        &quot;starting at&quot; price is the lowest price for that service. Your written quote sets out the full price.
      </p>
      <p>
        Each job has its own written quote or agreement. It covers the scope, price, payment, timing, changes,
        cancellation and who owns the finished work. If it differs from this page, the quote or agreement applies.
      </p>
      <p>
        Engineering work, and event catering and bar service, may also need licences, permits or insurance documents. We
        deal with those in the written agreement.
      </p>

      <h2>Buying online</h2>
      <p>
        You cannot place a paid order on this site at the moment. If that changes, we will show the full price,
        delivery, cancellation and refund terms, and ask you to accept them, before you pay.
      </p>

      <h2>If you are a consumer</h2>
      <p>
        If you hire us for personal, family or household purposes, consumer protection law may give you rights that no
        contract can remove. In Ontario these include services of a reasonably acceptable quality and the right to go to
        court. If anything on this page conflicts with those rights, your rights come first.
      </p>

      <h2>Using the site fairly</h2>
      <p>Please do not:</p>
      <ul>
        <li>break the law, or pretend to be someone else;</li>
        <li>try to get into accounts, systems or data that are not yours;</li>
        <li>overload the site or upload harmful code;</li>
        <li>copy the site to pass it off as your own.</li>
      </ul>

      <h2>Who owns what</h2>
      <p>
        We or our licensors own the text, design, images and logos on this site. You may view, print and share pages for
        your own reference. Ask us before any other use, unless Canadian copyright law already allows it. Other
        companies&apos; names and logos belong to them, and showing them does not mean they endorse us.
      </p>
      <p>
        You keep ownership of what you send us. You let us use it to answer you and prepare a quote. Please do not send
        confidential material until we have agreed in writing how to protect it.
      </p>

      <h2>Links to other sites</h2>
      <p>We link to some sites we do not run. We are not responsible for what they say or do.</p>

      <h2>Our responsibility</h2>
      <p>
        We offer the site as it is, and it may sometimes be unavailable or contain mistakes. As far as the law allows, we
        are not responsible for losses that come from relying on the site&apos;s general information or from the site
        being unavailable.
      </p>
      <p>
        This section is only about the website. It does not limit our responsibility for work you hire us to do, or any
        responsibility the law does not let us limit.
      </p>

      <h2>Privacy</h2>
      <p>
        Our <Link href="/privacy-policy">privacy policy</Link> and <Link href="/cookies">cookie policy</Link> explain how
        we handle personal information.
      </p>

      <h2>Which law applies</h2>
      <p>
        The laws of Ontario and the laws of Canada that apply in Ontario govern these terms, and Ontario courts can hear
        disputes about them. If you are a consumer who lives elsewhere, you keep any right to use your local courts and
        laws. Please write to us first, because most problems can be settled that way.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update this page. The date at the top shows the latest version. Changes apply from that date forward and do
        not change an agreement we have already made with you.
      </p>

      <h2>Contact</h2>
      <p>Baltar Inc., Toronto, Ontario, Canada. Email: <Email /></p>
    </main>
  );
}
