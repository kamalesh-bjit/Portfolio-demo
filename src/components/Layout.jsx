import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router';
import { asset } from '../config.js';
import { useActiveSection, usePointerFx, useScroll } from '../hooks/effects.js';
import { ToastProvider } from './Toast.jsx';

const NAV = [
  ['work', 'Work'],
  ['process', 'Process'],
  ['experience', 'Experience'],
  ['service', 'Service']
];

function Header() {
  const { pathname } = useLocation();
  const home = pathname === '/';
  const inWorks = pathname === '/works' || pathname.startsWith('/works/');
  const [open, setOpen] = useState(false);
  const burger = useRef(), progress = useRef();

  // On the homepage the link for the section on screen lights up; on All Works and case studies, "Work" stays lit
  const spied = useActiveSection(home ? NAV.map(([id]) => id) : []);

  useScroll(useCallback(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.current?.style.setProperty('--p', max > 0 ? scrollY / max : 0);
  }, []));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const esc = e => { if (e.key === 'Escape') { setOpen(false); burger.current.focus(); } };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className="bar">
      <div className="wrap">
        <Link to={home ? '/#top' : '/'} aria-label={home ? 'Kamalesh, back to top' : 'Kamalesh, home'}><img src={asset('logo.png')} alt="" width="32" height="32" /></Link>
        <nav id="menu" aria-label="Main" className={open ? 'show' : undefined} onClick={e => { if (e.target.closest('a')) setOpen(false); }}>
          {NAV.map(([id, label]) => {
            if (id === 'work' && !home) {
              return <Link key={id} to="/works" className={inWorks ? 'on' : undefined} aria-current={pathname === '/works' ? 'page' : undefined}>{label}</Link>;
            }
            const on = spied === id;
            return <Link key={id} to={`/#${id}`} className={on ? 'on' : undefined} aria-current={on ? 'true' : undefined}>{label}</Link>;
          })}
        </nav>
        <Link className="contact" to="/#contact">Contact</Link>
        <button ref={burger} className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(o => !o)}><span></span><span></span></button>
      </div>
      <span ref={progress} className="progress" aria-hidden="true"></span>
    </header>
  );
}

export default function Layout() {
  usePointerFx();
  return (
    <ToastProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <footer>Copyright © {new Date().getFullYear()}, Kamalesh. All Rights Reserved.</footer>
      {/* New page: start at the top. Back button: return to where you were. Link with #section: scroll to it. */}
      <ScrollRestoration />
    </ToastProvider>
  );
}
