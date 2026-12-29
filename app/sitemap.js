import { SITE_URL } from '../data/config';
import { POSTS } from '../data/posts';

export const dynamic = 'force-static';

// Lists every page for search engines.
export default function sitemap() {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/blog/` },
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}/`, lastModified: p.date })),
  ];
}
