/*
  CASE STUDY TEMPLATE
  1. Copy this file and name it after your project, e.g. banking-app.js (no spaces).
     Its address will be /works/banking-app.
  2. Replace every [bracketed] text. To leave a section out, delete it here:
     it disappears from the page and from "On this page".
  3. Put images in public/assets and set cover / solution.image to the file name.
  4. Set noindex to false (or delete it) so search engines can list the page.
  5. In src/data/works.js, set the project's slug to the new file name.
  Every file in this folder becomes a page automatically.
*/
const six = text => Array(6).fill(text);

export default {
  noindex: true,
  title: '[Project Name]',
  pageTitle: 'Case Study Template, Kamalesh, UI/UX Designer',
  description: 'Case study by Kamalesh, UI/UX designer.',
  lede: '[One sentence: what the product is and who uses it.]',
  meta: [
    ['Client', '[Client]'],
    ['My Role', '[Your role]'],
    ['Platforms', '[Android, iOS, Web]'],
    ['Timeline', '[3 Months]']
  ],
  cover: null,   // { image: 'your-cover.webp', alt: 'Describe the screens' }

  overview: {
    heading: '[A short headline for the project]',
    text: '[Two or three sentences of context: the client, the product, and why it was needed.]',
    figures: [['[00]', '[Screens designed]'], ['[00]', '[Users interviewed]'], ['[00]', '[Weeks to launch]']]
  },

  problem: {
    heading: '[The problem in one line]',
    text: '[What was going wrong, for whom, and what it cost them.]',
    points: [
      { icon: 'keyboard.svg', title: '[Pain point]', text: '[One sentence explaining it.]' },
      { icon: 'global.svg', title: '[Pain point]', text: '[One sentence explaining it.]' },
      { icon: 'video.svg', title: '[Pain point]', text: '[One sentence explaining it.]' }
    ],
    goals: ['[Goal]', '[Goal]', '[Goal]']
  },

  users: {
    heading: 'Who the product is for',
    text: '[One sentence about the user groups.]',
    list: [
      { tag: 'Primary', title: '[User type]', where: '[Where / which device]', text: '[What they do and their situation.]', needs: '[What they need most.]' },
      { tag: 'Secondary', title: '[User type]', where: '[Where / which device]', text: '[What they do and their situation.]', needs: '[What they need most.]' },
      { tag: 'Secondary', title: '[User type]', where: '[Where / which device]', text: '[What they do and their situation.]', needs: '[What they need most.]' }
    ]
  },

  empathy: {
    heading: '[Headline]',
    text: '[Which user this map is for.]',
    says: ['“[Quote]”', '“[Quote]”', '“[Quote]”'],
    thinks: ['[Thought]', '[Thought]', '[Thought]'],
    does: ['[Action]', '[Action]', '[Action]'],
    feels: ['[Feeling]', '[Feeling]', '[Feeling]'],
    persona: ['[User type]', '[Context]']
  },

  // Feeling: how the user feels at each stage, from 0 (great, top of the curve) to 100 (awful, bottom)
  journey: {
    heading: '[Headline]',
    text: '[Which journey this is.] Scroll sideways to see every stage.',
    stages: ['[Stage 1]', '[Stage 2]', '[Stage 3]', '[Stage 4]', '[Stage 5]', '[Stage 6]'],
    doing: six('[Action]'),
    thinking: six('“[Thought]”'),
    feeling: [['[Feeling]', 40], ['[Feeling]', 70], ['[Feeling]', 50], ['[Feeling]', 80], ['[Feeling]', 40], ['[Feeling]', 20]],
    pains: six('[Pain point]'),
    opportunities: six('[Idea]')
  },

  solution: {
    heading: '[Headline]',
    text: '[How the design solves the problem, in two sentences.]',
    image: null,   // 'your-screens.webp', with alt: 'Describe the screens'
    features: [
      ['[Feature]', '[What it does and which pain point it fixes.]'],
      ['[Feature]', '[What it does and which pain point it fixes.]'],
      ['[Feature]', '[What it does and which pain point it fixes.]'],
      ['[Feature]', '[What it does and which pain point it fixes.]']
    ]
  },

  process: {
    heading: 'How I got there',
    steps: [['Research', '[What you did]'], ['Flows', '[What you did]'], ['Wireframes', '[What you did]'], ['UI & Prototype', '[What you did]'], ['Handoff', '[What you did]']]
  },

  results: {
    heading: '[Headline]',
    points: [
      ['[Result]', '[A number if you have one, and what it means.]'],
      ['[Result]', '[A number if you have one, and what it means.]'],
      ['[Result]', '[A number if you have one, and what it means.]']
    ],
    learned: '[One or two sentences.]'
  },

  next: { slug: 'darc-dmp', title: 'DARC DMP' }
};
