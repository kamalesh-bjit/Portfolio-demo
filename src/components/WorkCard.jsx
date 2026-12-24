import { Link } from 'react-router';
import { asset } from '../config.js';
import { Go } from './bits.jsx';

function Shot({ work, to, label, lazy = true }) {
  return (
    <Link className="shot" to={to} aria-label={label}>
      {work.image
        ? <img src={asset(work.image)} alt={work.alt} width="1020" height="680" loading={lazy ? 'lazy' : undefined} />
        : <span className="blank" aria-hidden="true"><b>{work.initials}</b></span>}
      <span className="cursor" aria-hidden="true">View case study</span>
    </Link>
  );
}

function Row({ work, to, label }) {
  return (
    <div className="row">
      <div><h3>{work.title}</h3><p className="sub">{work.sub}</p></div>
      <Link className="bare" to={to} aria-label={label}><Go /></Link>
    </div>
  );
}

const Facts = ({ items }) => <ul className="facts">{items.map((f, i) => <li key={i}>{f}</li>)}</ul>;

/** Big card on the homepage. */
export function WorkFeature({ work }) {
  const to = `/works/${work.slug}`, label = `View ${work.title} case study`;
  return (
    <article className="work">
      <Shot work={work} to={to} label={label} />
      <div className="info">
        <Row work={work} to={to} label={label} />
        {(work.homeFacts || [work.facts]).map((row, i) => <Facts key={i} items={row} />)}
        <p className="about">{work.about}</p>
      </div>
    </article>
  );
}

/** Card on the All Works page. */
export function WorkCard({ work, className = 'card', style }) {
  const to = `/works/${work.slug}`, label = `View ${work.title} case study`;
  return (
    <article className={className} style={style}>
      <Shot work={work} to={to} label={label} />
      <Row work={work} to={to} label={label} />
      <Facts items={work.facts} />
      <p className="about">{work.about}</p>
    </article>
  );
}
