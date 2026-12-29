import '../blog/blog.css';
import BlogShell from '../../components/BlogShell';
import { BRAND } from '../../data/config';
import { pageMeta } from '../../lib/metadata';
import { longDate } from '../../lib/date';

const UPDATED = '2026-12-29'; // change this date whenever the text changes
const PHONE = BRAND.phone.replace(/[^+\d]/g, '');
const ASK = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(`Hello ${BRAND.name}, I have a question about my data.`)}`;

export const metadata = pageMeta({
  title: 'Privacy Policy | DEVMAK Technologies',
  description: 'How DEVMAK Technologies handles your details: what this website collects, how Google Analytics cookies work, and how to ask us to delete your data.',
  path: '/privacy/',
});

export default function Privacy() {
  return (
    <BlogShell active="" head={<><h1>Privacy policy</h1><p>What this website collects, why, and how to reach us about it. Last updated <time dateTime={UPDATED}>{longDate(UPDATED)}</time>.</p></>}>
      <div className="read">
        <article>
          <p>This policy covers devmak.in, the website of {BRAND.name}. “We” means {BRAND.name}.</p>

          <h2>When you contact us</h2>
          <p>The contact form on this website does not send or save anything by itself. It puts your name, business name and message into a WhatsApp message. We receive it only if you press send in WhatsApp.</p>
          <p>If you message, call or email us, we see your contact details and what you tell us. We use them to reply, prepare a quote and do the work you ask for. We keep them for as long as we need them for that, or for as long as the law requires.</p>
          <p>WhatsApp handles messages under <a href="https://www.whatsapp.com/legal/privacy-policy">its own privacy policy</a>.</p>

          <h2>Google Analytics and cookies</h2>
          <p>We use Google Analytics to understand how people use this website. It places cookies, which are small files in your browser, whose names start with _ga. They can stay for up to two years unless you delete them.</p>
          <p>Google Analytics tells us things like:</p>
          <ul>
            <li>Which pages are opened and for how long</li>
            <li>The type of device and browser</li>
            <li>The approximate location, such as the city</li>
            <li>How a visitor found the website</li>
            <li>Whether a WhatsApp, phone or email button was pressed</li>
          </ul>
          <p>We do not send Google Analytics the name or message you type in the contact form. Google explains <a href="https://policies.google.com/technologies/partner-sites">how it uses information from websites like this one</a>.</p>

          <h2>How to say no to Analytics</h2>
          <p>You can block or delete cookies in your browser settings, or install <a href="https://tools.google.com/dlpage/gaoptout">Google’s opt-out add-on</a>. The website works the same without them.</p>

          <h2>Fonts and server records</h2>
          <p>The lettering on this website loads from Google Fonts, so Google receives your IP address when a page opens. Our web server may also record basic details of each visit, such as the IP address, time and page, to keep the website running and secure.</p>

          <h2>Who else sees your details</h2>
          <p>We do not sell your details. They are handled only by the services named on this page, the companies that provide our hosting, phone and email, and anyone the law requires us to share them with. Some of these companies may process data outside India.</p>

          <h2>Your choices</h2>
          <p>You can ask us what details we hold about you, and ask us to correct or delete them. Write to <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> or call <a href={`tel:${PHONE}`}>{BRAND.phone}</a>.</p>

          <h2>Changes to this policy</h2>
          <p>If we change how we handle your details, we will update this page and the date at the top.</p>
        </article>
        <aside className="ask"><h2>A question about your data?</h2><p>Ask us what we hold, or tell us to correct or delete it.</p><a className="btn" href={ASK}>Ask on WhatsApp</a></aside>
      </div>
    </BlogShell>
  );
}
