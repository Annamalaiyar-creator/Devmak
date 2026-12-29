import Chapter from './Chapter';
import { PROJECTS } from '../data/projects';

export default function Projects() {
  return PROJECTS.map((p, i) => (
    <Chapter key={p.id} {...p}>
      {i === 0 && <h2 className="tag">Projects</h2>}
      <h3>{p.title}</h3>
      <p>{p.text}</p>
    </Chapter>
  ));
}
