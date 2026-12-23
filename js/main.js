/* ------------------------------------------------------------------
   Your links. Fill these in and every button on the page picks them up.
   Anything left empty shows a short "coming soon" message instead.
------------------------------------------------------------------- */
const LINKS = {
  email: '',      // you@example.com
  calendar: '',   // https://cal.com/you or https://calendly.com/you
  form: '',       // contact form endpoint, e.g. https://formspree.io/f/xxxxxxx (free). Empty: the form opens the visitor's email app, addressed to `email` above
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

/* Scroll: progress line, current section (main menu and a case study's "On this page"), slow turn of the Pro badge */
// Only links to sections on this page are tracked; on other pages the link set by the HTML stays lit
const targets = $$('nav a[href^="#"], .toc a').map(a => [a, $(a.getAttribute('href'))]).filter(([, s]) => s);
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

/* Contact form: checks fields as you go, fills the top bar, then sends */
const ask = $('#ask');
if (ask) {
  const f = ask.elements, field = n => f.namedItem(n);
  const send = $('.send', ask), sent = $('.sent', ask), count = $('#f-count'), source = field('source');
  const chosen = () => $$('[name=services]:checked', ask).length;
  const rules = {
    name: () => field('name').value.trim() ? '' : 'Please enter your name.',
    email: () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(field('email').value.trim()) ? '' : 'Please enter a valid email address.',
    services: () => chosen() ? '' : 'Pick at least one service.',
    message: () => field('message').value.trim().length >= 20 ? '' : 'A few more words, please: at least 20 characters.'
  };
  const box = n => n === 'services' ? $('.pick', ask) : field(n);
  let tried = false;
  function check(n) {
    const text = rules[n]();
    box(n).setAttribute('aria-invalid', !!text);
    $('#e-' + n).textContent = text;
    return !text;
  }
  function meter() {
    const done = Object.values(rules).filter(r => !r()).length + !!$('[name=budget]:checked', ask);
    ask.style.setProperty('--fill', done / 5);
  }
  ask.addEventListener('input', e => {
    const n = e.target.name;
    if (n === 'message') count.textContent = `${e.target.value.length} / 1000`;
    if (n === 'source') source.classList.toggle('filled', !!source.value);
    if (tried && rules[n]) check(n);
    meter();
  });
  ask.addEventListener('focusout', e => { const n = e.target.name; if (rules[n] && n !== 'services' && e.target.value) check(n); });
  ask.addEventListener('submit', async e => {
    e.preventDefault();
    tried = true;
    const bad = Object.keys(rules).filter(n => !check(n));
    if (bad.length) { (bad[0] === 'services' ? $('[name=services]', ask) : field(bad[0])).focus(); return; }
    if (field('_gotcha').value) return;                     // a bot filled the hidden field
    const data = new FormData(ask), services = data.getAll('services').join(', ');
    data.set('services', services);
    data.delete('_gotcha');
    send.setAttribute('aria-busy', 'true');
    try {
      if (LINKS.form) {
        const r = await fetch(LINKS.form, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(r.status);
        $('p', sent).textContent = 'I’ll read it and get back to you soon.';
      } else if (LINKS.email) {
        const body = [`Name: ${data.get('name')}`, `Email: ${data.get('email')}`, `Services: ${services}`, `Budget: ${data.get('budget') || 'Not given'}`, `Heard about me via: ${data.get('source') || 'Not given'}`, '', data.get('message')].join('\n');
        location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent('New project inquiry from ' + data.get('name'))}&body=${encodeURIComponent(body)}`;
        $('p', sent).textContent = 'Your email app should open with the message ready. Just press send.';
      } else { say('Contact form coming soon'); return; }
      sent.hidden = false;
      sent.focus();
      say(LINKS.form ? 'Message sent, thank you!' : 'Opening your email app…');
    } catch { say('Something went wrong. Please try again, or email me directly.'); }
    finally { send.removeAttribute('aria-busy'); }
  });
  $('.again', ask).addEventListener('click', () => {
    ask.reset(); tried = false; sent.hidden = true;
    count.textContent = '0 / 1000'; source.classList.remove('filled');
    $$('[aria-invalid]', ask).forEach(el => el.removeAttribute('aria-invalid'));
    meter(); field('name').focus();
  });
}
