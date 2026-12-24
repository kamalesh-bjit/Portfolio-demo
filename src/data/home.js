/* Homepage text. Change the words here; the layout comes from src/pages/Home.jsx. */

export const stats = [
  { value: '10', unit: '+', label: 'Years of Experience' },
  { value: '52', unit: '+', label: 'Happy Clients' },
  { value: '30', unit: '+', label: 'Projects Completed' },
  { value: '$100', unit: 'm', label: 'Startup Funding' },
  { value: '10', unit: '+', label: 'MVP Product' }
];

/*
  Jobs, newest first.
    logo       file in public/assets. logoClass sizes the logo (see .co img rules in style.css).
    skills     the tags beside the role. Six short tags fit best (two rows of three).
    summary    one or two sentences about the role.
    duties     what you were responsible for, one line each.
*/
export const jobs = [
  {
    company: 'BJIT, Dhaka, BD', url: 'https://bjitgroup.com/', logo: 'bjit.svg', logoClass: 'bjit',
    dates: 'Sep 2023 – Present', role: 'Senior UI/UX Designer', team: 'Web-1 Team',
    skills: ['Web Application', 'Mobile App', 'Design System', 'Prototype', 'Research', 'Wireframe'],
    summary: 'I lead design for the web and mobile products the Web-1 team builds for clients in Japan, Europe and Bangladesh, from first research to developer handoff.',
    duties: [
      'Run user research, stakeholder workshops and usability tests to set product direction.',
      'Design end-to-end flows, wireframes and high-fidelity UI for web applications and mobile apps, such as DARC DMP for the Dhaka Metropolitan Police.',
      'Build and maintain Figma design systems with variables, components and usage guidelines.',
      'Prototype interactions and review builds with developers so the product ships as designed.',
      'Mentor junior designers and review their work.'
    ]
  },
  {
    company: 'ConnectNow, UK', url: 'https://connectnow.org.uk/', logo: 'connectnow.svg', logoClass: 'connectnow',
    dates: 'Nov 2022 – Aug 2023 (10 Mos)', role: 'UI/UX Engineer (Remote)', team: 'Tech Team',
    skills: ['Web Platform', 'Responsive UI', 'Prototype', 'Usability Test', 'Handoff', 'Wireframe'],
    summary: 'Working remotely with the UK tech team, I designed ConnectNow’s web platform and worked closely with developers to bring it to life.',
    duties: [
      'Designed user flows, wireframes and responsive screens for desktop, tablet and mobile.',
      'Built clickable prototypes and ran usability tests to improve key journeys such as onboarding.',
      'Prepared specs, assets and handoff files, and reviewed front-end builds against the designs.',
      'Joined sprint planning and reviews with the team across time zones.'
    ]
  },
  {
    company: 'BRAC-Aarong, Dhaka, BD', url: 'https://www.aarong.com/', logo: 'aarong.png', logoClass: 'aarong',
    dates: 'Apr 2022 – Dec 2022 (9 Mos)', role: 'UI/UX Engineer', team: 'IT Department',
    skills: ['E-Commerce', 'Mobile App', 'UI Kit', 'Prototype', 'Research', 'Wireframe'],
    summary: 'In Aarong’s IT department, I worked on the online shopping experience and the internal tools staff use every day.',
    duties: [
      'Redesigned key e-commerce journeys: browsing, product pages, cart and checkout.',
      'Designed screens for the mobile app and internal web tools.',
      'Created a shared UI kit to keep Aarong’s digital products consistent with the brand.',
      'Worked with developers and the marketing team on campaign and seasonal pages.'
    ]
  },
  {
    company: 'DX Group, Dhaka, BD', url: 'https://www.dx.com.bd/', logo: 'dx.png', logoClass: 'dx',
    dates: 'Apr 2019 – Mar 2022 (3 Yrs)', role: 'Lead UI/UX Designer', team: 'DX360 Agency',
    skills: ['Team Lead', 'Web Design', 'Mobile App', 'Branding', 'Prototype', 'Client Pitch'],
    summary: 'I led the design team at DX360, the group’s digital agency, delivering websites, apps and brand work for local and international clients.',
    duties: [
      'Led and mentored a team of designers, and set the quality bar for every project.',
      'Ran client discovery sessions, presented design concepts and turned feedback into clear direction.',
      'Designed websites, mobile apps and dashboards from wireframe to final UI.',
      'Set up the team’s design process, file structure and developer handoff standards.'
    ]
  },
  {
    company: 'Xiaomi BD, Dhaka, BD', url: 'https://www.mi.com/bd/', logo: 'xiaomi.png', logoClass: 'xiaomi',
    dates: 'Oct 2016 – Mar 2019 (2 Yrs 3 Mos)', role: 'Creative Visualizer', team: 'Brand Communication',
    skills: ['Campaigns', 'Social Media', 'Print', 'Retail Display', 'Motion', 'Branding'],
    summary: 'On Xiaomi Bangladesh’s brand communication team, I created the visuals behind product launches and marketing campaigns.',
    duties: [
      'Designed launch campaigns for social media, web banners, print and outdoor ads.',
      'Created in-store materials such as posters, standees and retail displays.',
      'Adapted Xiaomi’s global brand guidelines for the local market.',
      'Produced short motion graphics and promo videos for social channels.'
    ]
  }
];

export const tools = [
  { name: 'Figma', kind: 'Interface Design Tool', icon: 'figma.png', url: 'https://www.figma.com/' },
  { name: 'Adobe XD', kind: 'Interface Design Tool', icon: 'xd.png', url: 'https://helpx.adobe.com/xd/user-guide.html' },
  { name: 'Sketch', kind: 'Interface Design Tool', icon: 'sketch.svg', url: 'https://www.sketch.com/' },
  { name: 'After Effects', kind: 'Interaction Design Tool', icon: 'ae.png', url: 'https://www.adobe.com/products/aftereffects.html' },
  { name: 'Adobe Illustrator', kind: 'Vector Design Tool', icon: 'ai.png', url: 'https://www.adobe.com/products/illustrator.html' },
  { name: 'Adobe Photoshop', kind: 'Interface Design Tool', icon: 'ps.png', url: 'https://www.adobe.com/products/photoshop.html' },
  { name: 'Jira', kind: 'Issue & Project Track Tool', icon: 'jira.png', url: 'https://www.atlassian.com/software/jira' },
  { name: 'Redmine', kind: 'Issue & Project Track Tool', icon: 'redmine.png', url: 'https://www.redmine.org/' },
  { name: 'Framer', kind: 'No Code Design Tool', icon: 'framer.png', url: 'https://www.framer.com/' }
];

export const services = [
  { title: 'Brand Identity', icon: 'path.svg', text: 'Logo design, brand guidelines and the pieces that carry them: cards, letterheads, envelopes and leaflets, all drawn from one system.' },
  { title: 'UX Research & Strategy', icon: 'keyboard.svg', text: 'Understanding who the product is for and what they need, then turning that into flows, wireframes and a clear plan before any screen is styled.' },
  { title: 'Digital Experience', icon: 'mobile.svg', text: 'Web, mobile and tablet interfaces designed responsively, prototyped in Figma and handed over with variables and a design system.' },
  { title: 'Graphic Design', icon: 'keyboard.svg', text: 'Visual design for print and screen, kept consistent with your brand across every format.' },
  { title: 'Interaction Design', icon: 'video.svg', text: 'Micro-interactions, logo animation and promo videos, delivered with the After Effects source files.' }
];

// Projects shown under "Explore My Works", by slug from src/data/works.js (the design shows two cards)
export const featuredWorks = ['darc-dmp', 'darc-dmp'];

export const plans = [
  { title: 'Saas Web App Design', scope: 'Up to 30 Screens Design', icon: 'global.svg', price: '$3,999', time: '1-3 Months', items: ['Wireframes', 'Prototype', 'Mobile Screen (Responsive)', 'Tablet Screen (Responsive)', 'Desktop Screen (Responsive)', 'Figma Variables', 'Design System'] },
  { title: 'Mobile App Design', scope: 'Up to 30 Screens Design', icon: 'mobile.svg', price: '$2,999', time: '1-2 Months', items: ['Wireframes', 'Prototype', 'Assets support for Developers', 'Figma Variables', 'Design System'] },
  { title: 'E-Commerce Website', scope: 'Up to 25 Screens Design', icon: 'bag.svg', price: '$2,499', time: '1-2 Months', items: ['Wireframes', 'Prototype', 'Mobile Screen (Responsive)', 'Tablet Screen (Responsive)', 'Desktop Screen (Responsive)', 'Figma Variables', 'Design System'] },
  { title: 'Interaction Design', scope: 'Up to 5 Screens Flow 2D Flat', icon: 'video.svg', price: '$1,999', time: '1-2 Weeks', items: ['Micro-interactions', 'Logo Animation', 'Promo video', 'After Effects CC Files'] },
  { title: 'Brand Identity', scope: 'Up to 10 Items', icon: 'path.svg', price: '$1,499', time: '1-2 Months', items: ['Logo Design*', 'Brand Guidelines*', '1 ID Card Design', '1 Letterhead Pad Design', 'C4, C5, DL Envelope Design', '1 Visiting Card Design', '1 Single, 1 Tri-Fold Leaflet Design'] },
  { title: 'Landing Page Design', scope: 'Static 1 Page Landing Page', icon: 'keyboard.svg', price: '$999', time: '1-2 Weeks', items: ['Wireframe', 'Prototype', 'Form + 2 popups', 'Mobile Design (Responsive)', 'Desktop Screen (Responsive)', 'Style Guideline', 'HTML Code is an extra (~ $599)'] }
];

// Reviews, in three columns. stars: 'stars.svg' (5.0) or 'stars45.svg' (4.5)
export const quotes = [
  [
    { name: 'Camilla', face: 'camilla.png', flag: 'dk.svg', country: 'Denmark', rating: '5.0', stars: 'stars.svg', text: 'Kamalesh was extremely helpful. I needed help with Xd and he patiently guided me and showed me what to do. I am pleased with his work' },
    { name: 'Subash Chandra', face: 'subash.png', flag: 'bd.svg', country: 'Bangladesh', rating: '5.0', stars: 'stars.svg', text: 'Kamalesh is a phenomenal designer. His creativity and attention to detail are unmatched. I highly recommended him for any design project.' }
  ],
  [
    { name: 'Mahmoud Dghim', face: 'mahmoud.png', flag: 'fr.svg', country: 'France', rating: '5.0', stars: 'stars.svg', text: 'I recommend Kamalesh if you are looking for design work. He is very proactive, creative and hard working freelancer. He is also very skilled in designing simplistic and corporate presentation. I will let him do my future design and presentation works.' },
    { name: 'Samiron Barai', face: 'samiron.png', flag: 'bd.svg', country: 'Bangladesh', rating: '5.0', stars: 'stars.svg', text: 'Kamalesh is really a great UI/UX Designer, I had worked with him. He is a team player.' }
  ],
  [
    { name: 'Barbers Fernandez', face: 'fernandez.png', flag: 'us.svg', country: 'United States', rating: '4.5', stars: 'stars45.svg', text: 'I have an iPad app and I need of someone who can work LIVE with me to adjust the app screens for the app. Excellent experience working with Kamalesh. He is fast, professional, and delivered high-quality adjustments to my iPad app UI within just 5 hours. Their expertise in user interface design was evident, and he provided exactly what I needed on a tight deadline. Highly recommended for UI/UX design work! Great freelancer for iOS task.' }
  ]
];
