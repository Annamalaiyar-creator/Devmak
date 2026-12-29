import '../../blog/blog.css';
import BlogShell from '../../../components/BlogShell';
import JsonLd from '../../../components/JsonLd';
import { BRAND, SITE_URL } from '../../../data/config';
import { POSTS } from '../../../data/posts';
import { SERVICE_PAGES } from '../../../data/servicePages';
import { pageMeta } from '../../../lib/metadata';

const find = async (params) => { const { slug } = await params; return SERVICE_PAGES.find((s) => s.slug === slug); };
export const dynamicParams = false;
export const generateStaticParams = () => SERVICE_PAGES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const s = await find(params);
  return pageMeta({ title: s.title, description: s.description, path: `/services/${s.slug}/` });
}

export default async function Service({ params }) {
  const s = await find(params);
  const { art, color, textRight } = POSTS.find((p) => p.slug === s.guide);
  const others = SERVICE_PAGES.filter((o) => o !== s);
  const ask = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(`Hello ${BRAND.name}, I would like to know more about ${s.name}.`)}`;
  return (
    <>
    <BlogShell post active="services" art={art} color={color} textRight={textRight} head={<><h1>{s.heading}</h1><p>{s.intro}</p></>}>
      <div className="read">
        <article>
          {s.body.map(([Tag, content], k) => (Tag === 'ul' ? <ul key={k}>{content.map((x) => <li key={x}>{x}</li>)}</ul> : <Tag key={k}>{content}</Tag>))}
          <nav className="next" aria-label="Related pages"><h2>Related pages</h2><a href={`/blog/${s.guide}/`}>{s.guideText}</a>{others.map((o) => <a key={o.slug} href={`/services/${o.slug}/`}>{o.name}</a>)}</nav>
        </article>
        <aside className="ask"><h2>{s.ask[0]}</h2><p>{s.ask[1]}</p><a className="btn" href={ask}>Ask on WhatsApp</a></aside>
      </div>
    </BlogShell>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.description, url: `${SITE_URL}/services/${s.slug}/`, provider: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: BRAND.name, url: `${SITE_URL}/`, telephone: BRAND.phone.replace(/[^+\d]/g, '') } }} />
    </>
  );
}
