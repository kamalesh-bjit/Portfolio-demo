/* ------------------------------------------------------------------
   Your links. Fill these in and every button on the site picks them up.
   Anything left empty shows a short "coming soon" message instead.
------------------------------------------------------------------- */
export const LINKS = {
  email: '',      // you@example.com
  calendar: '',   // https://cal.com/you or https://calendly.com/you
  form: '',       // contact form endpoint, e.g. https://formspree.io/f/xxxxxxx (free). Empty: the form opens the visitor's email app, addressed to `email` above
  linkedin: '',
  twitter: '',
  behance: '',
  dribbble: ''
};

export const LINK_NAMES = {
  email: 'Email address',
  calendar: 'Booking link',
  linkedin: 'LinkedIn link',
  twitter: 'Twitter link',
  behance: 'Behance link',
  dribbble: 'Dribbble link'
};

/** URL of a file in public/assets, e.g. asset('logo.png'). Works under the GitHub Pages sub-folder too. */
export const asset = name => `${import.meta.env.BASE_URL}assets/${name}`;

export const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const mouse = typeof matchMedia === 'function' && matchMedia('(hover: hover) and (pointer: fine)').matches;
