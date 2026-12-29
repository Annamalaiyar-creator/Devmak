import { GA_ID, SEARCH_CONSOLE, SITE_URL } from '../data/config';

export const metadata = {
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-touch-icon.png',
  },
  ...(SITE_URL && { metadataBase: new URL(SITE_URL) }),
  ...(SEARCH_CONSOLE && { verification: { google: SEARCH_CONSOLE } }),
};
export const viewport = { width: 'device-width', initialScale: 1 };

// Counts presses on WhatsApp, phone and email links. Only the kind of button is sent, never the link or what was typed.
const COUNT_CLICKS = `document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href'),n=/^https:\\/\\/wa\\.me\\//.test(h)?'whatsapp_click':/^tel:/.test(h)?'phone_click':/^mailto:/.test(h)?'email_click':'';if(n)gtag('event',n,{transport_type:'beacon'})});`;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@300..800&family=DM+Sans:wght@400..700&family=Plus+Jakarta+Sans:wght@400..800&display=swap" />
        {GA_ID && <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />}
        {GA_ID && <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');${COUNT_CLICKS}` }} />}
      </head>
      <body>{children}</body>
    </html>
  );
}
