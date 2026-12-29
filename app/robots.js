import { SITE_URL } from '../data/config';

export const dynamic = 'force-static';

// Lets every search engine in and points to the sitemap.
export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, ...(SITE_URL && { sitemap: `${SITE_URL}/sitemap.xml` }) };
}
