import Chapter from './Chapter';
import LinkedText from './LinkedText';
import { SERVICES } from '../data/services';

export default function Services() {
  return SERVICES.map((s) => (
    <Chapter key={s.id} {...s}>
      <h2>{s.title}</h2>
      <p><LinkedText text={s.text} link={s.link} /></p>
      <ul>{s.points.map((p) => <li key={p}><LinkedText text={p} link={s.pointLink && p.includes(s.pointLink[0]) ? s.pointLink : null} /></li>)}</ul>
    </Chapter>
  ));
}
