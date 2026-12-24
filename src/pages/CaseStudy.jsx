import { Link, useParams } from 'react-router';
import { asset } from '../config.js';
import { useActiveSection, usePageMeta } from '../hooks/effects.js';
import Split from '../components/Split.jsx';
import { Go, QuoteMe, Tick } from '../components/bits.jsx';
import NotFound from './NotFound.jsx';

// Every file in src/data/cases becomes a page at /works/<file name>
const files = import.meta.glob('../data/cases/*.js', { eager: true, import: 'default' });
export const cases = Object.fromEntries(Object.entries(files).map(([path, data]) => [path.match(/([^/]+)\.js$/)[1], data]));

const Cover = ({ image, alt, lazy }) => (
  <div className="cover-shot">
    {image
      ? <img src={asset(image)} alt={alt} width="1020" height="680" loading={lazy ? 'lazy' : undefined} />
      : <span className="blank" aria-hidden="true"><b>[ ]</b></span>}
  </div>
);

const Points = ({ items }) => (
  <ul className="points">
    {items.map((p, i) => {
      const [title, text, icon] = Array.isArray(p) ? p : [p.title, p.text, p.icon];
      return (
        <li className="point glow" key={i}>
          {icon && <span className="orb"><img src={asset(icon)} alt="" width="24" height="24" /></span>}
          <h3>{title}</h3><p>{text}</p>
        </li>
      );
    })}
  </ul>
);

const Cells = ({ items }) => items.map((t, i) => <td key={i}>{t}</td>);

/* The chapters, in page order. Each one shows only if the case study has it. */
const CHAPTERS = [
  ['overview', 'Overview', d => <>
    <p>{d.text}</p>
    <ul className="figs">{d.figures.map(([b, s], i) => <li className="fig glow" key={i}><b>{b}</b><span>{s}</span></li>)}</ul>
  </>],
  ['problem', 'Problem', d => <>
    <p>{d.text}</p>
    <Points items={d.points} />
    {d.goals?.length > 0 && <>
      <h3 className="sub-head">Goals</h3>
      <ul className="goals">{d.goals.map((g, i) => <li key={i}><Tick />{g}</li>)}</ul>
    </>}
  </>],
  ['users', 'Target Users', d => <>
    <p>{d.text}</p>
    <ul className="users">
      {d.list.map((u, i) => (
        <li className="user glow" key={i}><span className="tag">{u.tag}</span><h3>{u.title}</h3><p className="role-of">{u.where}</p><p>{u.text}</p><p className="need"><b>Needs</b>{u.needs}</p></li>
      ))}
    </ul>
  </>],
  ['empathy', 'Empathy Map', d => <>
    <p>{d.text}</p>
    <div className="empathy">
      {[['Says', d.says], ['Thinks', d.thinks], ['Does', d.does], ['Feels', d.feels]].map(([h, list]) => (
        <div className="quad glow" key={h}><h3>{h}</h3><ul>{list.map((t, i) => <li key={i}>{t}</li>)}</ul></div>
      ))}
      <p className="persona"><b>{d.persona[0]}</b><span>{d.persona[1]}</span></p>
    </div>
  </>],
  ['journey', 'User Journey', d => <>
    <p>{d.text}</p>
    <div className="journey" tabIndex={0} role="region" aria-label="User journey map">
      <table>
        <thead><tr><th scope="col"><span className="sr">Stage</span></th>{d.stages.map((s, i) => <th scope="col" key={i}>{s}</th>)}</tr></thead>
        <tbody>
          <tr><th scope="row">Doing</th><Cells items={d.doing} /></tr>
          <tr><th scope="row">Thinking</th><Cells items={d.thinking} /></tr>
          <tr className="mood"><th scope="row">Feeling</th><td colSpan={d.stages.length}><div className="curve">
            <svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
              <polyline points={d.feeling.map(([, y], i) => `${50 + i * 100},${y}`).join(' ')} />
            </svg>
            {d.feeling.map(([label, y], i) => <span key={i} style={{ '--i': i, '--y': y }}>{label}</span>)}
          </div></td></tr>
          <tr><th scope="row">Pain points</th><Cells items={d.pains} /></tr>
          <tr className="opp"><th scope="row">Opportunities</th><Cells items={d.opportunities} /></tr>
        </tbody>
      </table>
    </div>
  </>],
  ['solution', 'Solution', d => <>
    <p>{d.text}</p>
    <Cover image={d.image} alt={d.alt} lazy />
    <ul className="features">
      {d.features.map(([h, p], i) => <li className="glow" key={i}><span className="num-tag">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3><p>{p}</p></li>)}
    </ul>
  </>],
  ['process', 'Process', d => (
    <ol className="steps">{d.steps.map(([b, s], i) => <li key={i}><b>{b}</b><span>{s}</span></li>)}</ol>
  )],
  ['results', 'Results', d => <>
    <Points items={d.points} />
    {d.learned && <><h3 className="sub-head">What I learned</h3><p>{d.learned}</p></>}
  </>]
];

// "process" is also a homepage section id, so the chapter's id on the page is process-steps
const anchor = key => key === 'process' ? 'process-steps' : key;

export default function CaseStudy() {
  const { slug } = useParams();
  const c = cases[slug];
  const chapters = c ? CHAPTERS.filter(([key]) => c[key]) : [];
  const active = useActiveSection(chapters.map(([key]) => anchor(key)));
  usePageMeta(c?.pageTitle || 'Page not found, Kamalesh', c?.description || '', !!c?.noindex);
  if (!c) return <NotFound />;

  return (
    <>
      <section className="page-head">
        <div className="sky" aria-hidden="true"></div>
        <div className="wrap">
          <ol className="crumbs"><li><Link to="/">Home</Link></li><li><Link to="/works">All Works</Link></li><li><span aria-current="page">{c.title}</span></li></ol>
          <Split as="h1" key={slug}>{c.title}</Split>
          <p className="lede">{c.lede}</p>
          <dl className="meta">{c.meta.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}</dl>
          <Cover image={c.cover?.image} alt={c.cover?.alt} />
        </div>
      </section>

      <section className="wrap case">
        <aside className="toc" aria-label="On this page">
          <p>On this page</p>
          <ul>
            {chapters.map(([key, label]) => {
              const on = active === anchor(key);
              return <li key={key}><Link to={{ hash: anchor(key) }} className={on ? 'on' : undefined} aria-current={on ? 'true' : undefined}>{label}</Link></li>;
            })}
          </ul>
        </aside>

        <div className="chapters">
          {chapters.map(([key, label, body], i) => (
            <section className="chapter" id={anchor(key)} key={key}>
              <p className="eyebrow"><span>{String(i + 1).padStart(2, '0')}</span>{label}</p>
              <h2>{c[key].heading}</h2>
              {body(c[key])}
            </section>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="pager">
          <Link className="glow" to="/works"><small>Back to</small><b>All Works</b></Link>
          {c.next && <Link className="glow" to={`/works/${c.next.slug}`}><small>Next case study</small><b>{c.next.title}</b><Go /></Link>}
        </div>
        <QuoteMe />
      </section>
    </>
  );
}
