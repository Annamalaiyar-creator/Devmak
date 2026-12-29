import './blog.css';
import BlogShell from '../../components/BlogShell';
import JsonLd from '../../components/JsonLd';
import { POSTS } from '../../data/posts';
import { pageMeta } from '../../lib/metadata';
import { longDate } from '../../lib/date';

const ORG = { '@type': 'Organization', name: 'DEVMAK Technologies' };
export const metadata = pageMeta({ title: "Blog: Websites, Software & Marketing | DEVMAK Technologies", description: "Plain guides from DEVMAK Technologies on website cost, CRM software, HRMS software, SEO services and Meta ads, written for business owners.", path: '/blog/' });

export default function Blog() {
  return (
    <>
    <BlogShell head={<><h1>Blog</h1><p>Plain guides to websites, software and marketing, written for business owners.</p></>}>
      {POSTS.map((p) => (
        <a className="post" key={p.slug} href={`/blog/${p.slug}/`}><h2>{p.title}</h2><p>{p.summary}</p><time dateTime={p.date}>{longDate(p.date)}</time></a>
      ))}
    </BlogShell>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Blog', name: 'DEVMAK Technologies Blog', publisher: ORG, blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `/blog/${p.slug}/`, datePublished: p.date })) }} />
    </>
  );
}
