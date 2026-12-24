import { useEffect, useRef, useState } from 'react';
import { LINKS, asset } from '../config.js';
import { Go } from './bits.jsx';
import { useToast } from './Toast.jsx';

const SERVICES = ['Web App', 'Mobile App', 'Landing Page', 'Design System', 'Brand Identity', 'Interaction Design'];
const BUDGETS = ['Under $1k', '$1k – $3k', '$3k – $5k', '$5k+', 'Not sure yet'];
const SOURCES = ['Dribbble', 'Behance', 'LinkedIn', 'Google search', 'A friend or client', 'Other'];
const MAX = 1000;

const EMPTY = { name: '', email: '', services: [], budget: '', source: '', message: '', _gotcha: '' };

const RULES = {
  name: v => v.name.trim() ? '' : 'Please enter your name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()) ? '' : 'Please enter a valid email address.',
  services: v => v.services.length ? '' : 'Pick at least one service.',
  message: v => v.message.trim().length >= 20 ? '' : 'A few more words, please: at least 20 characters.'
};
const check = (n, v) => RULES[n](v);

/** Project inquiry form: checks fields as you go, fills the top bar, then sends. */
export default function ContactForm() {
  const say = useToast();
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});     // field → message ('' = checked and fine); absent = not checked yet
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(null);       // text of the thank-you panel, or null
  const refs = { name: useRef(), email: useRef(), services: useRef(), message: useRef() };
  const sentRef = useRef();

  useEffect(() => { if (sent) sentRef.current.focus(); }, [sent]);

  const update = (n, value) => {
    const next = { ...v, [n]: value };
    setV(next);
    if (tried && RULES[n]) setErrors(e => ({ ...e, [n]: check(n, next) }));
  };
  const toggleService = s => update('services', v.services.includes(s) ? v.services.filter(x => x !== s) : [...v.services, s]);
  const blur = n => { if (v[n]) setErrors(e => ({ ...e, [n]: check(n, v) })); };

  const done = Object.keys(RULES).filter(n => !check(n, v)).length + (v.budget ? 1 : 0);
  const invalid = n => n in errors ? !!errors[n] : undefined;

  async function submit(e) {
    e.preventDefault();
    setTried(true);
    const found = Object.fromEntries(Object.keys(RULES).map(n => [n, check(n, v)]));
    setErrors(found);
    const bad = Object.keys(found).find(n => found[n]);
    if (bad) { (bad === 'services' ? refs.services.current.querySelector('input') : refs[bad].current).focus(); return; }
    if (v._gotcha) return;                         // a bot filled the hidden field

    const services = v.services.join(', ');
    setBusy(true);
    try {
      if (LINKS.form) {
        const data = new FormData();
        data.set('name', v.name); data.set('email', v.email); data.set('services', services);
        if (v.budget) data.set('budget', v.budget);
        data.set('source', v.source); data.set('message', v.message);
        const r = await fetch(LINKS.form, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(r.status);
        setSent('I’ll read it and get back to you soon.');
        say('Message sent, thank you!');
      } else if (LINKS.email) {
        const body = [`Name: ${v.name}`, `Email: ${v.email}`, `Services: ${services}`, `Budget: ${v.budget || 'Not given'}`, `Heard about me via: ${v.source || 'Not given'}`, '', v.message].join('\n');
        location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent('New project inquiry from ' + v.name)}&body=${encodeURIComponent(body)}`;
        setSent('Your email app should open with the message ready. Just press send.');
        say('Opening your email app…');
      } else say('Contact form coming soon');
    } catch { say('Something went wrong. Please try again, or email me directly.'); }
    finally { setBusy(false); }
  }

  function again() {
    setV(EMPTY); setErrors({}); setTried(false); setSent(null);
    refs.name.current.focus();
  }

  return (
    <form className="ask glow" id="ask" noValidate onSubmit={submit} style={{ '--fill': done / 5 }}>
      <div className="meter" aria-hidden="true"><span></span></div>
      <div className="pair">
        <div className="field">
          <input ref={refs.name} id="f-name" name="name" type="text" autoComplete="name" placeholder=" " required aria-describedby="e-name" aria-invalid={invalid('name')} value={v.name} onChange={e => update('name', e.target.value)} onBlur={() => blur('name')} />
          <label htmlFor="f-name">Full name</label><p className="err" id="e-name">{errors.name}</p>
        </div>
        <div className="field">
          <input ref={refs.email} id="f-email" name="email" type="email" autoComplete="email" placeholder=" " required aria-describedby="e-email" aria-invalid={invalid('email')} value={v.email} onChange={e => update('email', e.target.value)} onBlur={() => blur('email')} />
          <label htmlFor="f-email">Email address</label><p className="err" id="e-email">{errors.email}</p>
        </div>
      </div>
      <fieldset ref={refs.services} className="pick" aria-describedby="e-services" aria-invalid={invalid('services')}>
        <legend>What do you need? <small>Pick all that apply</small></legend>
        {SERVICES.map(s => (
          <label className="chip" key={s}><input type="checkbox" name="services" value={s} checked={v.services.includes(s)} onChange={() => toggleService(s)} /><span>{s}</span></label>
        ))}
        <p className="err" id="e-services">{errors.services}</p>
      </fieldset>
      <fieldset className="pick">
        <legend>Project budget</legend>
        {BUDGETS.map(b => (
          <label className="chip" key={b}><input type="radio" name="budget" value={b} checked={v.budget === b} onChange={() => update('budget', b)} /><span>{b}</span></label>
        ))}
      </fieldset>
      <div className="field select">
        <select id="f-source" name="source" className={v.source ? 'filled' : undefined} value={v.source} onChange={e => update('source', e.target.value)}>
          <option value=""></option>
          {SOURCES.map(s => <option key={s}>{s}</option>)}
        </select>
        <label htmlFor="f-source">How did you hear about me? <small>(optional)</small></label>
      </div>
      <div className="field area">
        <textarea ref={refs.message} id="f-message" name="message" rows="5" maxLength={MAX} placeholder=" " required aria-describedby="e-message f-count" aria-invalid={invalid('message')} value={v.message} onChange={e => update('message', e.target.value)} onBlur={() => blur('message')} />
        <label htmlFor="f-message">Project details: goals, timeline, links</label>
        <p className="err" id="e-message">{errors.message}</p>
        <span className="count" id="f-count">{v.message.length} / {MAX}</span>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Leave this empty</label>
        <input id="f-website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={v._gotcha} onChange={e => update('_gotcha', e.target.value)} />
      </div>
      <div className="send-row">
        <button className="send" type="submit" aria-busy={busy || undefined}><span className="label">Send Inquiry</span><Go /></button>
        <p className="fine">Your details are only used to reply to you.</p>
      </div>
      <div ref={sentRef} className="sent" tabIndex={-1} hidden={!sent}>
        <span className="tick-ring"><img src={asset('tick.svg')} alt="" width="40" height="40" /></span>
        <h3>Thanks, message on its way!</h3>
        <p>{sent}</p>
        <button className="glass again" type="button" onClick={again}>Send another message</button>
      </div>
    </form>
  );
}
