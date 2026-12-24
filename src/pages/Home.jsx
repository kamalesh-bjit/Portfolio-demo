import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { asset, calm, mouse } from '../config.js';
import { featuredWorks, jobs, plans, quotes, services, stats, tools } from '../data/home.js';
import { works } from '../data/works.js';
import { usePageMeta, useScroll } from '../hooks/effects.js';
import ContactForm from '../components/ContactForm.jsx';
import Split from '../components/Split.jsx';
import { CallButton, EmailButton, Go, SiteLink, Tick } from '../components/bits.jsx';
import { WorkFeature } from '../components/WorkCard.jsx';

const Head = ({ title, children, extra }) => (
  <div className="head"><div><Split>{title}</Split><p>{children}</p></div>{extra}</div>
);

/* Hero: the light drifts along the rings and follows the pointer; the photo tilts toward it */
function Hero() {
  const hero = useRef(), rings = useRef(), photo = useRef(), pro = useRef();

  useScroll(useCallback(() => {
    if (!calm) pro.current?.style.setProperty('--spin', scrollY * .12 + 'deg');
  }, []));

  useEffect(() => {
    if (calm) return;
    const h = hero.current, rg = rings.current, ph = photo.current;
    let goal = null, x = 330, y = 470, visible = true, frame;
    function drift(now) {
      if (!visible) return;
      const a = .35 + (Math.sin(now / 2600) + 1) * .55;               // idle sweep along the arc
      const to = goal || [235 + Math.cos(a) * 640, Math.sin(a) * 600];
      x += (to[0] - x) * .06; y += (to[1] - y) * .06;
      rg.style.setProperty('--rx', x + 'px'); rg.style.setProperty('--ry', y + 'px');
      frame = requestAnimationFrame(drift);
    }
    const seen = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !visible) { visible = true; frame = requestAnimationFrame(drift); } else visible = en.isIntersecting;
    });
    seen.observe(h);
    frame = requestAnimationFrame(drift);

    const move = e => {
      const r = rg.getBoundingClientRect(), p = ph.getBoundingClientRect();
      goal = [e.clientX - r.left, e.clientY - r.top];
      const dx = Math.max(-1, Math.min(1, (e.clientX - p.left - p.width / 2) / innerWidth * 2)), dy = Math.max(-1, Math.min(1, (e.clientY - p.top - p.height / 2) / innerHeight * 2));
      ph.style.setProperty('--ty', dx * 7 + 'deg'); ph.style.setProperty('--tx', -dy * 5 + 'deg');
      ph.style.setProperty('--ix', -dx * 1.6 + '%'); ph.style.setProperty('--iy', -dy * 1.6 + '%');
    };
    const leave = () => { goal = null; ['--tx', '--ty', '--ix', '--iy'].forEach(n => ph.style.removeProperty(n)); };
    if (mouse) { h.addEventListener('pointermove', move); h.addEventListener('pointerleave', leave); }
    return () => {
      cancelAnimationFrame(frame); seen.disconnect();
      h.removeEventListener('pointermove', move); h.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section className="hero" id="top" ref={hero}>
      <div className="sky" aria-hidden="true"><span className="rings" ref={rings}></span></div>
      <div className="wrap">
        <div className="intro">
          <p className="hi"><span><span className="wave">✋</span> Hi, I'm</span><img src={asset('kamalesh.png')} alt="Portrait of Kamalesh" width="60" height="60" /><strong>Kamalesh</strong><span className="open">Open to New Projects</span></p>
          <Split as="h1">I Turn Ideas Into Meaningful Design Solutions</Split>
          <div className="cta"><EmailButton /><CallButton /></div>
          <hr />
          <p className="lede">Helping startups and brands to craft expressive and engaging solutions for their software needs.</p>
        </div>
        <div className="photo" ref={photo}>
          <div><img src={asset('hero.webp')} alt="Designer working at a desktop computer in a bright studio" width="1000" height="1124" /></div>
          <img className="pro" ref={pro} src={asset('pro.svg')} alt="Dribbble Pro member" width="133" height="133" />
        </div>
      </div>
    </section>
  );
}

/* Numbers count up the first time they come into view */
function Stats() {
  const list = useRef();
  const [shown, setShown] = useState(() => stats.map(s => s.value));
  useEffect(() => {
    if (calm) return;
    let frame;
    const seen = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      seen.disconnect();
      // Keep each number's width so the row doesn't jump while it counts
      list.current.querySelectorAll('b').forEach(b => { b.style.minWidth = b.offsetWidth + 'px'; b.style.display = 'inline-block'; });
      const nums = stats.map(s => ({ pre: s.value.replace(/\d/g, ''), to: +s.value.replace(/\D/g, '') }));
      const start = performance.now();
      frame = requestAnimationFrame(function tick(now) {
        const t = Math.min(1, Math.max(0, now - start) / 1500), k = 1 - (1 - t) ** 4;
        setShown(nums.map(n => n.pre + Math.round(n.to * k)));
        if (t < 1) frame = requestAnimationFrame(tick);
      });
    }, { threshold: .4 });
    seen.observe(list.current);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div className="wrap">
      <ul className="stats glow" ref={list}>
        {stats.map((s, i) => <li key={s.label}><span className="num"><b>{shown[i]}</b><i>{s.unit}</i></span>{s.label}</li>)}
      </ul>
    </div>
  );
}

function Job({ job, i }) {
  const [open, setOpen] = useState(true);
  return (
    <li className="job">
      <div className="job-top">
        <a className="co" href={job.url} target="_blank" rel="noopener"><img className={job.logoClass} src={asset(job.logo)} alt="" /><span><strong>{job.company}</strong><span className="dot">{job.dates}</span></span></a>
        <div className="role"><b>{job.role}</b><span className="dot">{job.team}</span></div>
        <div className="tags">
          {job.skills.map(s => <span key={s}>{s}</span>)}
          <button type="button" aria-expanded={open} aria-controls={`job${i}`} onClick={() => setOpen(o => !o)}>{open ? 'Less' : 'More'}</button>
        </div>
      </div>
      <div className={open ? 'fold open' : 'fold'} id={`job${i}`}><div>
        <div className="note">
          <p>{job.summary}</p>
          {job.duties?.length > 0 && <ul className="duties">{job.duties.map((d, k) => <li key={k}>{d}</li>)}</ul>}
        </div>
      </div></div>
    </li>
  );
}

function Services() {
  const [open, setOpen] = useState(null);
  return (
    <ul className="services">
      {services.map((s, i) => (
        <li key={s.title}>
          <h3><button type="button" aria-expanded={open === i} aria-controls={`sv${i}`} onClick={() => setOpen(open === i ? null : i)}>
            <span className="orb"><img src={asset(s.icon)} alt="" width="24" height="24" /></span><span>{s.title}</span><img className="plus" src={asset('add.svg')} alt="" width="24" height="24" />
          </button></h3>
          <div className={open === i ? 'fold open' : 'fold'} id={`sv${i}`}><div><p>{s.text}</p></div></div>
        </li>
      ))}
    </ul>
  );
}

const TABS = [['fixed', 'Fixed'], ['hourly', 'Hourly'], ['flexible', 'Flexible']];

function Pricing() {
  const [tab, setTab] = useState('fixed');
  const btns = useRef({});
  const key = (e, i) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = TABS[(i + step + TABS.length) % TABS.length][0];
    setTab(next); btns.current[next].focus();
  };
  const tabs = (
    <div className="tabs" role="tablist" aria-label="Pricing type">
      {TABS.map(([id, label], i) => (
        <button key={id} ref={el => { btns.current[id] = el; }} type="button" role="tab" id={`t-${id}`} aria-controls={`p-${id}`} aria-selected={tab === id} tabIndex={tab === id ? 0 : -1} onClick={() => setTab(id)} onKeyDown={e => key(e, i)}>{label}</button>
      ))}
    </div>
  );
  return (
    <section className="wrap" id="pricing">
      <Head title="Convenient Pricing" extra={tabs}>Formulating comprehensive strategies to meet your design goals and exceed expectations.</Head>
      <div role="tabpanel" id="p-fixed" aria-labelledby="t-fixed" hidden={tab !== 'fixed'}>
        <div className="plans">
          {plans.map(p => (
            <article className="plan glow" key={p.title}>
              <header><span className="orb"><img src={asset(p.icon)} alt="" width="24" height="24" /></span><div><h3>{p.title}</h3><p>{p.scope}</p></div></header>
              <div className="body">
                <p className="price">{p.price} <small>({p.time})</small></p>
                <ul>{p.items.map(it => <li key={it}><Tick />{it}</li>)}</ul>
              </div>
              <SiteLink kind="email" className="get" subject={p.title}>Get Service<Go /></SiteLink>
            </article>
          ))}
        </div>
      </div>
      <div role="tabpanel" id="p-hourly" aria-labelledby="t-hourly" hidden={tab !== 'hourly'}>
        <div className="quote-me glow"><h3>Hourly work is quoted per project</h3><p>Tell me what you need and roughly how long you expect it to take, and I’ll reply with a rate.</p><SiteLink kind="email" className="glass" subject="Hourly project">Ask for a rate</SiteLink></div>
      </div>
      <div role="tabpanel" id="p-flexible" aria-labelledby="t-flexible" hidden={tab !== 'flexible'}>
        <div className="quote-me glow"><h3>Mix and match the scope</h3><p>If none of the fixed packages fit, send me the parts you need and we’ll agree the scope and price together.</p><SiteLink kind="email" className="glass" subject="Flexible project">Discuss your scope</SiteLink></div>
      </div>
    </section>
  );
}

function Contact() {
  const social = [['linkedin', 'linkedin.svg', 'LinkedIn'], ['twitter', 'x.svg', 'Twitter'], ['behance', 'behance.svg', 'Behance'], ['dribbble', 'dribbble.svg', 'Dribbble']];
  return (
    <section className="wrap" id="contact">
      <div className="connect">
        <aside className="reach">
          <h2 className="talk">Have a project? <em>Let’s talk!</em></h2>
          <ul className="promise">
            <li>Have something confidential? I’m happy to sign an NDA.</li>
            <li>Got a tough UX challenge? Let’s solve it together.</li>
            <li>Every message gets a personal reply from me.</li>
          </ul>
          <div className="me glow">
            <img className="face" src={asset('kamalesh.png')} alt="" width="64" height="64" />
            <div className="who"><b>Kamalesh</b><span>Senior UI/UX Designer</span></div>
            <span className="badge"><i></i>Available</span>
            <div className="me-links"><CallButton>Book a Call</CallButton><EmailButton /></div>
          </div>
          <ul className="trust">
            <li><img src={asset('pro.svg')} alt="" width="40" height="40" /><span><b>Dribbble Pro</b>Member</span></li>
            <li><img src={asset('stars.svg')} alt="" width="70" height="11" /><span><b>5.0 Rating</b>From clients</span></li>
            <li><strong>52+</strong><span><b>Happy Clients</b>Worldwide</span></li>
            <li><strong>10+</strong><span><b>Years</b>Of experience</span></li>
          </ul>
          <ul className="social">
            {social.map(([kind, icon, label]) => (
              <li key={kind}><SiteLink kind={kind}><img src={asset(icon)} alt="" width="32" height="32" /><span>{label}</span><Go /></SiteLink></li>
            ))}
          </ul>
        </aside>
        <ContactForm />
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta('Kamalesh, UI/UX Designer', 'Kamalesh is a UI/UX designer helping startups and brands craft expressive and engaging solutions for their software needs.');
  const featured = featuredWorks.map(slug => works.find(w => w.slug === slug)).filter(Boolean);
  return (
    <>
      <Hero />
      <Stats />

      <section className="wrap" id="experience">
        <Head title="Explore My Design Journey">Over the past 10+ years, I’ve had the opportunity to work on a wide range of design projects, collaborating with diverse teams and clients to bring creative visions to life.</Head>
        <ul className="jobs">{jobs.map((job, i) => <Job key={job.company} job={job} i={i} />)}</ul>
      </section>

      <section className="wrap" id="process">
        <Head title="My Expertise">Staying updated with the latest design trends and techniques ensures innovative, user-centered solutions. By exploring new tools and trends, designers bring fresh, modern ideas that enhance usability and align with industry standards.</Head>
        <div className="tools glow">
          {tools.map(t => (
            <a className="tool" key={t.name} href={t.url} target="_blank" rel="noopener">
              <span className="tile"><img src={asset(t.icon)} alt="" /></span><span><strong>{t.name}</strong><small>{t.kind}</small></span><img className="arr" src={asset('send.svg')} alt="" width="24" height="24" />
            </a>
          ))}
        </div>
      </section>

      <section className="wrap" id="service">
        <Head title="My Services">Formulating comprehensive strategies to meet your design goals and exceed expectations.</Head>
        <Services />
      </section>

      <section className="wrap" id="work">
        <Head title="Explore My Works" extra={<Link className="all" to="/works">View All<Go /></Link>}>Explore a collection of my most innovative and visually stunning design works.</Head>
        <div className="works">{featured.map((w, i) => <WorkFeature key={i} work={w} />)}</div>
      </section>

      <Pricing />

      <section className="wrap" id="clients">
        <Head title="Words From Happy Clients">While most of my client reviews are NDA-protected (because, you know, top-secret agency white label stuff), I managed to sneak in a few favorites from my previous partners.</Head>
        <div className="quotes">
          {quotes.map((col, c) => (
            <div key={c}>
              {col.map(q => (
                <figure className="quote glow" key={q.name}>
                  <figcaption><img className="face" src={asset(q.face)} alt="" width="40" height="40" /><span>{q.name}</span><img src={asset(q.flag)} alt={q.country} width="20" height="15" /></figcaption>
                  <div className="stars"><img src={asset(q.stars)} alt="" width="105" height="16" /><span aria-label={`${q.rating} out of 5`}>{q.rating}</span><img src={asset('verified.svg')} alt="Verified" width="90" height="28" /></div>
                  <blockquote>{q.text}</blockquote>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      <Contact />
    </>
  );
}
