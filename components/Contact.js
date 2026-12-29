'use client';
import { useState } from 'react';
import { BRAND } from '../data/config';

const NEEDS = ["Not sure yet", "Software or website", "CRM", "AI automation", "SEO", "Meta ads", "Video editing", "Posters", "Logo design"];

export default function Contact() {
  const [f, setF] = useState({ name: '', business: '', need: NEEDS[0], message: '' });
  const field = (name) => ({ name, value: f[name], onChange: (e) => setF({ ...f, [name]: e.target.value }) });
  const lines = [`Hello ${BRAND.name},`];
  if (f.name.trim()) lines.push(`I am ${f.name.trim()}${f.business.trim() ? ` from ${f.business.trim()}` : ''}.`);
  lines.push(`I need: ${f.need}`);
  if (f.message.trim()) lines.push(f.message.trim());
  const whatsapp = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  return (
    <section id="contact" data-st="contact" data-ch="Contact" style={{ '--c': '#7c1128' }}>
      <div className="last">
        <div className="txt">
          <h2>Ring us. Tell us what you need.</h2>
          <form id="cf" onSubmit={(e) => e.preventDefault()}>
            <label>Your name<input id="f-name" autoComplete="name" {...field('name')} /></label>
            <label>Business name<input id="f-biz" autoComplete="organization" {...field('business')} /></label>
            <label className="w">What do you need?<select id="f-need" {...field('need')}>{NEEDS.map((n) => <option key={n}>{n}</option>)}</select></label>
            <label className="w">A few lines about it<textarea id="f-msg" rows="2" {...field('message')} /></label>
            <div className="w acts">
              <a className="btn" id="wa" href={whatsapp}>Open in WhatsApp</a>
              <p>Or write to <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a><br />or call <a href={`tel:${BRAND.phone.replace(/[^+\d]/g, '')}`}>{BRAND.phone}</a></p>
            </div>
          </form>
          {BRAND.sample && <p id="sam">Sample contact details, to be replaced before launch.</p>}
        </div>
        <footer><span>© 2026 <span>{BRAND.name}</span></span><a href="#services">Services</a><a href="#strategy">Strategy</a><a href="#projects">Projects</a><a href="#faq">FAQ</a><a href="/privacy/">Privacy</a><a href="#home">Back to start</a></footer>
      </div>
    </section>
  );
}
