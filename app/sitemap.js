import { SITE_URL } from '../data/config';
import { POSTS } from '../data/posts';
import { SERVICE_PAGES } from '../data/servicePages';

export const dynamic = 'force-static';

// Lists every page for search engines.
export default function sitemap() {
  return [
    { url: `${SITE_URL}/` },
    ...SERVICE_PAGES.map((s) => ({ url: `${SITE_URL}/services/${s.slug}/` })),
    { url: `${SITE_URL}/blog/` },
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}/`, lastModified: p.date })),
    { url: `${SITE_URL}/privacy/` },
  ];
}
