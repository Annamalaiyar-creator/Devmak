import Chapter from './Chapter';
import { STEPS } from '../data/strategy';

export default function Strategy() {
  return (
    <Chapter id="strategy" scene="strategy" chapter="Strategy" color="#0b4152">
      <h2>Our strategy has four turns</h2>
      <ol id="steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className={i === 0 ? 'on' : undefined}><b>{i + 1}</b><div><b>{s.title}</b><span>{s.text}</span></div></li>
        ))}
      </ol>
    </Chapter>
  );
}
