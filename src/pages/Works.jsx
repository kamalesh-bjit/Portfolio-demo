import { useState } from 'react';
import { Link } from 'react-router';
import { filters, works } from '../data/works.js';
import { usePageMeta } from '../hooks/effects.js';
import Split from '../components/Split.jsx';
import { QuoteMe } from '../components/bits.jsx';
import { WorkCard } from '../components/WorkCard.jsx';

const has = (work, tag) => tag === 'all' || work.tags.includes(tag);

export default function Works() {
  usePageMeta('All Works, Kamalesh, UI/UX Designer', 'Case studies and design work by Kamalesh: mobile apps, web applications, design systems and brand identity.');
  const [filter, setFilter] = useState('all');
  const [picked, setPicked] = useState(0);        // counts filter clicks; cards fade in again after each one
  const shown = works.filter(w => has(w, filter));

  return (
    <>
      <section className="page-head">
        <div className="sky" aria-hidden="true"></div>
        <div className="wrap">
          <ol className="crumbs"><li><Link to="/">Home</Link></li><li><span aria-current="page">All Works</span></li></ol>
          <Split as="h1">All Works & Case Studies</Split>
          <p className="lede">A closer look at the products I’ve designed: the problem behind each one, who it was for, and what shipped.</p>
        </div>
      </section>

      <section className="wrap" aria-label="Projects">
        <div className="toolbar">
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map(([tag, label]) => (
              <button key={tag} type="button" aria-pressed={filter === tag} onClick={() => { setFilter(tag); setPicked(n => n + 1); }}>
                {label} <span className="n">{works.filter(w => has(w, tag)).length}</span>
              </button>
            ))}
          </div>
          <p className="shown" aria-live="polite">Showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}</p>
        </div>

        <div className="cards">
          {shown.map((w, i) => (
            <WorkCard key={`${picked}-${works.indexOf(w)}`} work={w} className={picked ? 'card in' : 'card'} style={picked ? { '--i': i } : undefined} />
          ))}
        </div>
        {!shown.length && <p className="none">No projects in this category yet.</p>}
      </section>

      <section className="wrap"><QuoteMe /></section>
    </>
  );
}
