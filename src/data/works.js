/*
  Every project on the All Works page, in order. To add one, copy an entry and change:
    slug    the case study it opens: the file name in src/data/cases/ (without .js).
            Placeholders open the empty 'template' case study.
    tags    which filters it shows under: 'mobile', 'web', 'system', 'brand'
    image   a file in public/assets (about 1020 x 680), with alt text describing it.
            No image yet? Leave image out and the cover shows `initials`.
    title, sub, facts, about   the text on the card.
  The homepage cards use facts split in two rows: homeFacts.
  Entries marked placeholder are examples to replace or delete.
*/
export const works = [
  {
    slug: 'darc-dmp',
    tags: ['mobile', 'web'],
    title: 'DARC DMP',
    sub: 'Dhaka Road Traffic Safety Project',
    image: 'darc.webp',
    alt: 'DARC DMP app screens: new record form, record lists and filters',
    facts: ['Govt. Project', '50 Pages', 'Android', 'iOS', 'Web'],
    homeFacts: [['Govt. Project', '50 Pages', 'Light Theme'], ['Android', 'iOS', 'Web']],
    about: 'The DARC DMP (Database and Analysis of Road Crash) app, tailored for the DMP (Dhaka Metropolitan Police), is used by the traffic police at the site of a road crash.'
  },
  { placeholder: true, slug: 'template', tags: ['web', 'system'], title: 'SaaS Dashboard', initials: 'SD', facts: ['Web App', '30 Screens', 'Dark Theme'] },
  { placeholder: true, slug: 'template', tags: ['mobile'], title: 'Mobile Banking App', initials: 'MB', facts: ['Fintech', 'Android', 'iOS'] },
  { placeholder: true, slug: 'template', tags: ['web'], title: 'E-Commerce Website', initials: 'EC', facts: ['Retail', '25 Screens', 'Responsive'] },
  { placeholder: true, slug: 'template', tags: ['system'], title: 'Design System', initials: 'DS', facts: ['Figma Variables', 'Components', 'Light & Dark'] },
  { placeholder: true, slug: 'template', tags: ['brand'], title: 'Brand Identity', initials: 'BI', facts: ['Logo', 'Guidelines', 'Stationery'] }
].map(w => w.placeholder
  ? { sub: 'Placeholder: add your project', about: 'Replace this card with a real project: what the product does, who it is for and what you designed.', ...w }
  : w);

export const filters = [
  ['all', 'All'],
  ['mobile', 'Mobile App'],
  ['web', 'Web App'],
  ['system', 'Design System'],
  ['brand', 'Branding']
];
