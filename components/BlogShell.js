import Header from './Header';

export default function BlogShell({ art = 'track', color, post = false, textRight = false, active, head, children }) {
  return (
    <>
      {color && <style>{`:root{--set:${color}}html{background:${color}}`}</style>}
      <div id="cut" />
      <Header active={active} />
      <main>
        <section className={`hero${post ? ' art' : ''}${textRight ? ' r' : ''}`}>
          <picture>
            <source media="(max-width:820px),(max-aspect-ratio:1/1) and (max-width:1200px)" srcSet={`/blog-art/${art}-tall.webp`} width="780" height={color ? 1010 : 920} />
            <img src={`/blog-art/${art}-wide.webp`} width="1920" height="1080" alt="" fetchPriority="high" />
          </picture>
          <div className="txt">{head}</div>
        </section>
        <section className="body">{children}</section>
      </main>
      <footer><span>© 2026 DEVMAK Technologies</span><a href="/">Home</a><a href="/blog/">Blog</a><a href="/#contact">Contact</a><a href="/privacy/">Privacy</a></footer>
    </>
  );
}
