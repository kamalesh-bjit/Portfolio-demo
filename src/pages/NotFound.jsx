import { Link } from 'react-router';
import { usePageMeta } from '../hooks/effects.js';

export default function NotFound() {
  usePageMeta('Page not found, Kamalesh', 'This page does not exist.', true);
  return (
    <section className="page-head">
      <div className="sky" aria-hidden="true"></div>
      <div className="wrap">
        <ol className="crumbs"><li><Link to="/">Home</Link></li><li><span aria-current="page">Not found</span></li></ol>
        <h1>Page not found</h1>
        <p className="lede">This page doesn’t exist, or it has moved. <Link to="/works">See all works</Link> or go back to the <Link to="/">homepage</Link>.</p>
      </div>
    </section>
  );
}
