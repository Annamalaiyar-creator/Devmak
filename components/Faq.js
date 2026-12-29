import LinkedText from './LinkedText';
import { FAQ } from '../data/faq';

export default function Faq() {
  return (
    <section className="dk" id="faq" data-st="faq" data-ch="FAQ" style={{ '--c': '#eea62a' }}>
      <div className="txt">
        <h2>Questions people ask first</h2>
        {FAQ.map((f, i) => (
          <details key={f.q} open={i === 0}><summary>{f.q}<i /></summary><p><LinkedText text={f.a} link={f.link} /></p></details>
        ))}
      </div>
    </section>
  );
}
