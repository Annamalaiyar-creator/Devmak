import '../blog.css';
import BlogShell from '../../../components/BlogShell';
import JsonLd from '../../../components/JsonLd';
import { POSTS } from '../../../data/posts';
import { SERVICE_PAGES } from '../../../data/servicePages';
import { pageMeta } from '../../../lib/metadata';
import { longDate } from '../../../lib/date';

const ORG = { '@type': 'Organization', name: 'DEVMAK Technologies' };
const find = async (params) => { const { slug } = await params; return POSTS.findIndex((p) => p.slug === slug); };
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const p = POSTS[await find(params)];
  return pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}/`, type: 'article' });
}

export default async function Post({ params }) {
  const i = await find(params);
  const p = POSTS[i];
  const service = SERVICE_PAGES.find((s) => s.guide === p.slug);
  const next = [1, 2].map((k) => POSTS[(i + k) % POSTS.length]);
  return (
    <>
    <BlogShell post art={p.art} color={p.color} textRight={p.textRight} head={<><h1>{p.title}</h1><p>By DEVMAK Technologies, <time dateTime={p.date}>{longDate(p.date)}</time></p></>}>
      <div className="read">
        <article>
          {p.body.map(([Tag, content], k) => (Tag === 'ul' ? <ul key={k}>{content.map((x) => <li key={x}>{x}</li>)}</ul> : <Tag key={k}>{content}</Tag>))}
          <nav className="next" aria-label="Read next"><h2>Read next</h2>{next.map((n) => <a key={n.slug} href={`/blog/${n.slug}/`}>{n.title}</a>)}{service && <a href={`/services/${service.slug}/`}>{`Our service: ${service.name}`}</a>}</nav>
        </article>
        <aside className="ask"><h2>{p.ask.title}</h2><p>{p.ask.text}</p><a className="btn" href={p.ask.whatsapp}>Ask on WhatsApp</a></aside>
      </div>
    </BlogShell>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, author: ORG, publisher: ORG }} />
    </>
  );
}
