import { useEffect, useState } from 'react';
import { calm, mouse } from '../config.js';

/** Calls fn on scroll and resize, at most once a frame. */
export function useScroll(fn) {
  useEffect(() => {
    let queued = false;
    const run = () => { queued = false; fn(); };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    run();
    return () => { removeEventListener('scroll', ask); removeEventListener('resize', ask); };
  }, [fn]);
}

/** Which of these section ids is crossing the upper part of the screen right now (or null). */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  const key = ids.join(' ');
  useEffect(() => {
    if (!key) { setActive(null); return; }
    let queued = false;
    const check = () => {
      queued = false;
      const line = innerHeight * .4;
      const hit = key.split(' ').find(id => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return r && r.top < line && r.bottom > line;
      });
      setActive(hit || null);
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    check();
    return () => { removeEventListener('scroll', ask); removeEventListener('resize', ask); };
  }, [key]);
  return active;
}

/**
 * Pointer light on .glow cards, the moving label on project images (.shot)
 * and magnetic .glass buttons. One listener for the whole page, so it also
 * covers elements that appear later.
 */
export function usePointerFx() {
  useEffect(() => {
    if (!mouse || calm) return;
    let glow = null, glass = null;
    const leaveGlow = () => { if (glow) { glow.style.removeProperty('--mx'); glow.style.removeProperty('--my'); glow = null; } };
    const leaveGlass = () => { if (glass) { glass.style.transform = ''; glass = null; } };
    const move = e => {
      const t = e.target instanceof Element ? e.target : null;
      const g = t?.closest('.glow');
      if (g !== glow) leaveGlow();
      if (g) { glow = g; const r = g.getBoundingClientRect(); g.style.setProperty('--mx', e.clientX - r.left + 'px'); g.style.setProperty('--my', e.clientY - r.top + 'px'); }

      const s = t?.closest('.shot');
      if (s) {
        const r = s.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        s.style.setProperty('--cx', px * 100 + '%'); s.style.setProperty('--cy', py * 100 + '%');
        s.style.setProperty('--ix', (.5 - px) * 6 + '%'); s.style.setProperty('--iy', (.5 - py) * 6 + '%');
      }

      const b = t?.closest('.glass');
      if (b !== glass) leaveGlass();
      if (b) { glass = b; const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .14}px,${(e.clientY - r.top - r.height / 2) * .22}px)`; }
    };
    const out = e => { if (!e.relatedTarget) { leaveGlow(); leaveGlass(); } };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', out);
    return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerout', out); leaveGlow(); leaveGlass(); };
  }, []);
}

/** Sets the browser tab title and the search description for a page. */
export function usePageMeta(title, description, noindex = false) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name=description]')?.setAttribute('content', description);
    let robots = document.querySelector('meta[name=robots]');
    if (noindex) {
      if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.append(robots); }
      robots.content = 'noindex';
    } else robots?.remove();
  }, [title, description, noindex]);
}
