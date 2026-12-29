import { SITE_URL } from '../data/config';

// Page title, description and sharing tags. The canonical tag appears once SITE_URL is set.
export function pageMeta({ title, description, path, type = 'website' }) {
  return {
    title, description,
    robots: 'index,follow,max-image-preview:large',
    openGraph: { type, title, description, siteName: 'DEVMAK Technologies', ...(SITE_URL && { url: SITE_URL + path }) },
    twitter: { card: 'summary' },
    ...(SITE_URL && { alternates: { canonical: SITE_URL + path } }),
  };
}
