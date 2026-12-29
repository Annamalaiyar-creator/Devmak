'use client';
import { useEffect } from 'react';
import canDraw3d from '../lib/canDraw3d';
import startFilmControls from '../lib/filmControls';

// The 3D code runs once per page load and draws on <canvas id="stage">.
let started = false;
const load = (src) => new Promise((ok, fail) => {
  const s = document.createElement('script');
  s.src = src; s.onload = ok; s.onerror = fail;
  document.body.append(s);
});

export default function Film() {
  useEffect(() => {
    if (started) return;
    started = true;
    startFilmControls();
    if (!canDraw3d()) { window.loader.fail(); return; }
    (async () => {
      try {
        for (const f of ['three.min', 'RoundedBoxGeometry', 'screens', 'film']) await load(`/film/${f}.js`);
      } catch { window.loader.fail(); }
    })();
  }, []);
  return null;
}
