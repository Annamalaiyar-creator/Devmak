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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@300..800&family=DM+Sans:wght@400..700&family=Plus+Jakarta+Sans:wght@400..800&display=swap" />
        {GA_ID && <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />}
        {GA_ID && <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');` }} />}
      </head>
      <body>{children}</body>
    </html>
  );
}
