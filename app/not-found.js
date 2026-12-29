import './blog/blog.css';
import BlogShell from '../components/BlogShell';

export const metadata = { title: 'Page not found | DEVMAK Technologies' };

export default function NotFound() {
  return (
    <BlogShell active="" head={<><h1>Page not found</h1><p>This page may have moved, or the address may be mistyped.</p></>}>
      <a className="post" href="/"><h2>Go to the main page</h2></a>
      <a className="post" href="/blog/"><h2>Read the blog</h2></a>
    </BlogShell>
  );
}
