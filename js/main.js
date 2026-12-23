/* ------------------------------------------------------------------
   Your links. Fill these in and every button on the page picks them up.
   Anything left empty shows a short "coming soon" message instead.
------------------------------------------------------------------- */
const LINKS = {
  email: '',      // you@example.com
  calendar: '',   // https://cal.com/you or https://calendly.com/you
  linkedin: '',
  twitter: '',
  behance: '',
  dribbble: ''
};
const NAMES = { email: 'Email address', calendar: 'Booking link', linkedin: 'LinkedIn link', twitter: 'Twitter link', behance: 'Behance link', dribbble: 'Dribbble link' };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Links */
const toast = $('.toast');
let toastTimer;
function say(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}
$$('[data-link]').forEach(a => {
  const key = a.dataset.link, value = LINKS[key];
  if (value) {
    if (key === 'email') {
      a.href = `mailto:${value}?subject=${encodeURIComponent(a.dataset.subject || 'New project')}`;
      a.title = value;
    } else { a.href = value; a.target = '_blank'; a.rel = 'noopener'; }
  } else {
    a.addEventListener('click', e => {
      // Email and call buttons still scroll to the contact section
      if (a.closest('#contact')) e.preventDefault();
      say(`${NAMES[key]} coming soon`);
    });
  }
});
$('#year').textContent = new Date().getFullYear();

/* Headline words rise in once */
const seen = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.remove('wait');
  seen.unobserve(en.target);
}), { rootMargin: '0px 0px -8% 0px' });
$$('.split').forEach(h => {
  const words = h.textContent.trim().split(/\s+/);
  h.textContent = '';
  words.forEach((word, i) => {
    const outer = document.createElement('span'), inner = document.createElement('span');
    outer.className = 'w'; inner.textContent = word; inner.style.setProperty('--i', i);
    outer.append(inner); h.append(outer, ' ');
  });
  h.classList.add('wait');
  h.getBoundingClientRect();
  seen.observe(h);
});

/* Counter */
const counter = new IntersectionObserver(entries => {
  if (!entries[0].isIntersecting) return;
  counter.disconnect();
  const nums = $$('[data-count]').map(el => ({ el, pre: el.dataset.count.replace(/\d/g, ''), to: +el.dataset.count.replace(/\D/g, '') }));
  nums.forEach(n => { n.el.style.minWidth = n.el.offsetWidth + 'px'; n.el.style.display = 'inline-block'; });
  const start = performance.now();
  requestAnimationFrame(function tick(now) {
    const t = Math.min(1, Math.max(0, now - start) / 1500), k = 1 - (1 - t) ** 4;
    nums.forEach(n => { n.el.textContent = n.pre + Math.round(n.to * k); });
    if (t < 1) requestAnimationFrame(tick);
  });
}, { threshold: .4 });
if (!calm && $('.stats')) counter.observe($('.stats'));

/* Menu */
const menu = $('#menu'), burger = $('.burger');
function setMenu(open) { menu.classList.toggle('show', open); burger.setAttribute('aria-expanded', open); }
burger.addEventListener('click', () => setMenu(!menu.classList.contains('show')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('show')) { setMenu(false); burger.focus(); } });

/* Scroll: progress line, current section, slow turn of the Pro badge */
// Only links to sections on this page are tracked; on other pages the link set by the HTML stays lit
const targets = $$('nav a[href^="#"]').map(a => [a, $(a.getAttribute('href'))]).filter(([, s]) => s);
const pro = $('.pro');
let queued = false;
function onScroll() {
  queued = false;
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.setProperty('--p', max > 0 ? y / max : 0);
  if (!calm && pro) pro.style.setProperty('--spin', y * .12 + 'deg');
  targets.forEach(([a, s]) => {
    const r = s.getBoundingClientRect(), on = r.top < innerHeight * .4 && r.bottom > innerHeight * .4;
    a.classList.toggle('on', on);
    on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  });
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* Hero light: drifts along the rings, and follows the pointer when there is one */
const hero = $('.hero'), rings = $('.rings'), photo = $('.photo');
if (!calm && hero) {
  let goal = null, x = 330, y = 470, visible = true;
  const heroSeen = new IntersectionObserver(([en]) => { if (en.isIntersecting && !visible) { visible = true; requestAnimationFrame(drift); } else visible = en.isIntersecting; });
  heroSeen.observe(hero);
  function drift(now) {
    if (!visible) return;
    const a = .35 + (Math.sin(now / 2600) + 1) * .55;               // idle sweep along the arc
    const to = goal || [235 + Math.cos(a) * 640, Math.sin(a) * 600];
    x += (to[0] - x) * .06; y += (to[1] - y) * .06;
    rings.style.setProperty('--rx', x + 'px'); rings.style.setProperty('--ry', y + 'px');
    requestAnimationFrame(drift);
  }
  requestAnimationFrame(drift);
  if (mouse) {
    hero.addEventListener('pointermove', e => {
      const r = rings.getBoundingClientRect(), p = photo.getBoundingClientRect();
      goal = [e.clientX - r.left, e.clientY - r.top];
      const dx = Math.max(-1, Math.min(1, (e.clientX - p.left - p.width / 2) / innerWidth * 2)), dy = Math.max(-1, Math.min(1, (e.clientY - p.top - p.height / 2) / innerHeight * 2));
      photo.style.setProperty('--ty', dx * 7 + 'deg'); photo.style.setProperty('--tx', -dy * 5 + 'deg');
      photo.style.setProperty('--ix', -dx * 1.6 + '%'); photo.style.setProperty('--iy', -dy * 1.6 + '%');
    });
    hero.addEventListener('pointerleave', () => { goal = null; ['--tx', '--ty', '--ix', '--iy'].forEach(v => photo.style.removeProperty(v)); });
  }
}

/* Pointer light on cards, moving label on project images, magnetic buttons */
if (mouse && !calm) {
  $$('.glow').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); });
    c.addEventListener('pointerleave', () => { c.style.removeProperty('--mx'); c.style.removeProperty('--my'); });
  });
  $$('.shot').forEach(s => s.addEventListener('pointermove', e => {
    const r = s.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    s.style.setProperty('--cx', px * 100 + '%'); s.style.setProperty('--cy', py * 100 + '%');
    s.style.setProperty('--ix', (.5 - px) * 6 + '%'); s.style.setProperty('--iy', (.5 - py) * 6 + '%');
  }));
  $$('.glass').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .14}px,${(e.clientY - r.top - r.height / 2) * .22}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/* Folding panels */
function fold(btn, open) { btn.setAttribute('aria-expanded', open); $('#' + btn.getAttribute('aria-controls')).classList.toggle('open', open); }
$$('.tags button').forEach(b => b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') !== 'true'; fold(b, open); b.textContent = open ? 'Less' : 'More'; }));
const services = $$('.services button');
services.forEach(b => b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') !== 'true'; services.forEach(o => fold(o, o === b && open)); }));

/* Pricing tabs */
const tabs = $$('[role=tab]');
function pick(tab) { tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; }); }
tabs.forEach((t, i) => {
  t.addEventListener('click', () => pick(t));
  t.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length]; pick(next); next.focus();
  });
});

/* Project details: the popup shows the text and image of the card that was clicked */
const project = $('#project');
if (project) {
  const cover = $('.cover', project);
  $$('[data-open]').forEach(b => b.addEventListener('click', () => {
    const item = b.closest('.work, .card'), img = $('.shot img', item);
    cover.hidden = !img;
    if (img) { cover.src = img.currentSrc || img.src; cover.alt = img.alt; }
    $('#pt').textContent = $('h3', item).textContent;
    $('.sub', project).textContent = $('.sub', item).textContent;
    $('.facts', project).replaceChildren(...$$('.facts li', item).map(li => li.cloneNode(true)));
    $('.about', project).textContent = $('.about', item).textContent;
    project.showModal();
  }));
  $('.close', project).addEventListener('click', () => project.close());
  project.addEventListener('click', e => { if (e.target === project) project.close(); });
}

/* All Works: filter by category */
const filters = $$('.filters button'), cards = $$('.card');
if (filters.length) {
  const has = (card, tag) => tag === 'all' || card.dataset.tags.split(/\s+/).includes(tag);
  filters.forEach(b => { $('.n', b).textContent = cards.filter(c => has(c, b.dataset.filter)).length; });
  function show(tag) {
    let n = 0;
    cards.forEach(c => {
      const on = has(c, tag);
      c.hidden = !on;
      c.classList.remove('in');
      if (on) { c.style.setProperty('--i', n++); void c.offsetWidth; c.classList.add('in'); }
    });
    $('.shown').textContent = `Showing ${n} ${n === 1 ? 'project' : 'projects'}`;
    $('.none').hidden = n > 0;
  }
  filters.forEach(b => b.addEventListener('click', () => {
    filters.forEach(o => o.setAttribute('aria-pressed', o === b));
    show(b.dataset.filter);
  }));
  $('.shown').textContent = `Showing ${cards.length} projects`;
}
