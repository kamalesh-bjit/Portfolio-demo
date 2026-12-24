/*
  DRAFT COPY. The problem, users, empathy map, journey and results below were
  written from the project summary and the app screens. Check every line and
  replace it with what your research and the launch actually showed.
  To make a new case study, copy template.js instead (its top comment lists the steps).
*/
export default {
  title: 'DARC DMP',
  pageTitle: 'DARC DMP Case Study, Kamalesh, UI/UX Designer',
  description: 'DARC DMP case study: a road crash reporting app for the Dhaka Metropolitan Police traffic division, designed for Android, iOS and Web.',
  lede: 'A road crash reporting app for the Dhaka Metropolitan Police, used by traffic officers at the scene of a crash.',
  meta: [
    ['Client', 'Dhaka Metropolitan Police'],
    ['Project', 'Road Traffic Safety'],
    ['Platforms', 'Android, iOS, Web'],
    ['Scope', '50 Pages, Light Theme']
  ],
  cover: { image: 'darc.webp', alt: 'DARC DMP app screens: new record form, record lists and filters' },

  overview: {
    heading: 'Crash data, captured at the scene',
    text: 'DARC stands for Database and Analysis of Road Crash. The app gives DMP traffic officers one place to record a crash while they are still on site: what happened, where, who was involved and the evidence. Supervisors review the records, and the data feeds road safety analysis on the web.',
    figures: [['50', 'Pages designed'], ['3', 'Platforms: Android, iOS, Web'], ['1', 'Shared flow from scene to analysis']]
  },

  problem: {
    heading: 'Paper reports slowed everything down',
    text: 'Crash details were noted by hand at the scene and typed into a system later. Records arrived late, fields were missed and the same information was entered twice, which made the data hard to trust for safety planning.',
    points: [
      { icon: 'keyboard.svg', title: 'Double entry', text: 'Officers wrote notes on site, then re-typed them at the station.' },
      { icon: 'global.svg', title: 'Incomplete records', text: 'Location, time and vehicle details were often missing or vague.' },
      { icon: 'video.svg', title: 'No clear status', text: 'Nobody could tell which reports were submitted, pending or approved.' }
    ],
    goals: [
      'Let an officer file a complete record in one sitting, at the scene.',
      'Make the required fields obvious and the optional ones easy to skip.',
      'Show the status of every record from draft to approval.',
      'Give analysts clean, consistent data on the web.'
    ]
  },

  users: {
    heading: 'Who the app is for',
    text: 'Three groups touch every record, each with a different device and a different job to do.',
    list: [
      { tag: 'Primary', title: 'Traffic Officer', where: 'On the road, mobile', text: 'Arrives first, secures the scene and records the crash on a phone, often under time pressure and in bright sunlight.', needs: 'Fast entry, big touch targets, work without signal.' },
      { tag: 'Secondary', title: 'Supervisor', where: 'At the station, mobile & web', text: 'Reviews submitted records, asks for corrections and approves them.', needs: 'A clear queue of what is waiting for review.' },
      { tag: 'Secondary', title: 'Analyst', where: 'Office, web', text: 'Uses approved records to find crash hotspots and report on road safety.', needs: 'Complete, consistent data with good filters.' }
    ]
  },

  empathy: {
    heading: 'A shift in the officer’s shoes',
    text: 'Built for the primary user, the traffic officer at the scene of a crash.',
    says: ['“I need to clear the road first.”', '“This form has too many fields.”', '“The network drops on some roads.”'],
    thinks: ['Did I capture everything the report needs?', 'I’ll finish the details back at the station.', 'Will this get sent back to me?'],
    does: ['Notes details on paper or from memory.', 'Takes photos on a personal phone.', 'Re-types the report later.'],
    feels: ['Under pressure and rushed.', 'Worried about making mistakes.', 'Frustrated by doing the same work twice.'],
    persona: ['Traffic Officer', 'At the scene']
  },

  // Feeling: how the user feels at each stage, from 0 (great, top of the curve) to 100 (awful, bottom)
  journey: {
    heading: 'From crash to approved record',
    text: 'The journey before DARC, with the pain points that shaped the design. Scroll sideways to see every stage.',
    stages: ['Arrive', 'Secure scene', 'Collect details', 'Write report', 'Submit', 'Review'],
    doing: ['Reaches the crash, calls control room', 'Clears traffic, helps the injured', 'Notes vehicles, people and location', 'Fills the report back at the station', 'Hands over or uploads the report', 'Waits for supervisor approval'],
    thinking: ['“How bad is it?”', '“Safety comes first.”', '“Am I missing anything?”', '“What was that plate number?”', '“Did it go through?”', '“Will it come back?”'],
    feeling: [['Alert', 55], ['Stressed', 85], ['Rushed', 60], ['Frustrated', 80], ['Unsure', 45], ['Relieved', 30]],
    pains: ['No quick way to start a record', 'Hands are busy, no time for forms', 'Paper notes get lost or smudged', 'Details forgotten, typed twice', 'No proof it was received', 'No visible status'],
    opportunities: ['One tap “Add New Record”', 'Save a draft, finish later', 'Step-by-step form with location from GPS', 'Record once, on site', 'Works offline, syncs when online', 'Status lists: unsubmitted, unapproved, submitted']
  },

  solution: {
    heading: 'One guided flow, from scene to approval',
    text: 'The app turns the paper report into short steps an officer can finish on site, and keeps every record visible until it is approved.',
    image: 'darc.webp',
    alt: 'DARC DMP screens: step-by-step new record form, record status lists and date filters',
    features: [
      ['Step-by-step record', 'The new record form is split into steps such as incident details and location, with a progress bar so officers always know how much is left.'],
      ['Status at a glance', 'Records are grouped into Unsubmitted, Unapproved, Submitted and All, so nothing gets lost between the scene and the station.'],
      ['Find any record fast', 'Filters by occurred date and other fields help officers and supervisors pull up a record in seconds.'],
      ['Built for the road', 'Large fields and buttons, a light theme for daylight, a language switch, and the same flow on Android, iOS and Web.']
    ]
  },

  process: {
    heading: 'How we got there',
    steps: [
      ['Research', 'Interviews with officers and a review of the paper form'],
      ['Flows', 'Mapped the journey and the record life cycle'],
      ['Wireframes', 'Low-fidelity screens for the record form and lists'],
      ['UI & Prototype', 'Visual design and a clickable prototype'],
      ['Handoff', 'Specs and assets for the mobile and web teams']
    ]
  },

  // Add measured outcomes here if you have them, e.g. average time to file a record, or how many records were filed in the first months.
  results: {
    heading: 'What changed',
    points: [
      ['Recorded once', 'Officers file the report on site instead of writing it twice.'],
      ['Fewer gaps', 'Required fields and GPS location make records more complete.'],
      ['Clear hand-off', 'Supervisors see exactly which records are waiting for review.']
    ],
    learned: 'Designing for people working at a crash scene means designing for interruption. Every step had to be safe to leave halfway and easy to pick up again.'
  },

  next: { slug: 'template', title: 'SaaS Dashboard' }
};
