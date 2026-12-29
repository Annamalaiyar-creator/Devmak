'use client';
import { useEffect, useState } from 'react';
import { HeaderLogo } from './Logo';

const LINKS = [['services', 'Services'], ['strategy', 'Strategy'], ['projects', 'Projects'], ['faq', 'FAQ'], ['blog', 'Blog'], ['contact', 'Contact']];

// "home" is true on the main page, where links jump within the film.
export default function Header({ home = false, active = 'blog' }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    const key = (e) => e.key === 'Escape' && close();
    addEventListener('keydown', key);
    addEventListener('pageshow', close);
    return () => { removeEventListener('keydown', key); removeEventListener('pageshow', close); };
  }, []);
  const close = () => setOpen(false);
  return (
    <header id="top" className={open ? 'open' : undefined}>
      <a className="id" href={home ? '#home' : '/'} onClick={close}><HeaderLogo /></a>
      <nav id="nav" aria-label="Main">
        {LINKS.map(([id, label]) => (
          <a key={id} href={id === 'blog' ? '/blog/' : (home ? '#' : '/#') + id} className={!home && id === active ? 'on' : undefined} onClick={close}>{label}</a>
        ))}
      </nav>
      <button id="mb" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </header>
  );
}
