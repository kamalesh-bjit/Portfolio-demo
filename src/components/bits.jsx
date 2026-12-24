import { Link } from 'react-router';
import { LINKS, LINK_NAMES, asset } from '../config.js';
import { useToast } from './Toast.jsx';

/** The round arrow used on cards and buttons. */
export const Go = () => <span className="go"><img src={asset('send.svg')} alt="" width="24" height="24" /></span>;

export const Tick = ({ size = 24 }) => <img src={asset('tick.svg')} alt="" width={size} height={size} />;

/**
 * A button that uses one of your LINKS (email, calendar, linkedin…).
 * Filled in: opens it. Empty: goes to the contact section and says "coming soon".
 */
export function SiteLink({ kind, subject = 'New project', children, ...rest }) {
  const say = useToast();
  const value = LINKS[kind];
  if (value) {
    return kind === 'email'
      ? <a href={`mailto:${value}?subject=${encodeURIComponent(subject)}`} title={value} {...rest}>{children}</a>
      : <a href={value} target="_blank" rel="noopener" {...rest}>{children}</a>;
  }
  const soon = e => {
    // Already in the contact section: stay put
    if (e.currentTarget.closest('#contact')) e.preventDefault();
    say(`${LINK_NAMES[kind]} coming soon`);
  };
  return <Link to="/#contact" onClick={soon} {...rest}>{children}</Link>;
}

export const EmailButton = props => (
  <SiteLink kind="email" className="glass" {...props}><img src={asset('mail.svg')} alt="" width="32" height="27" />{props.children || 'Email Me'}</SiteLink>
);
export const CallButton = props => (
  <SiteLink kind="calendar" className="glass" {...props}><img src={asset('call.svg')} alt="" width="24" height="24" />{props.children || 'Schedule Call'}</SiteLink>
);

/** The "Have a project in mind?" box at the bottom of inner pages. */
export const QuoteMe = () => (
  <div className="quote-me glow">
    <h3>Have a project in mind?</h3>
    <p>Tell me about your product and what you need, and I’ll get back to you with ideas and a plan.</p>
    <div className="cta"><EmailButton /><CallButton /></div>
  </div>
);
