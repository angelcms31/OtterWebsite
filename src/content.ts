// All site copy lives here. Edit text, links and image paths in this file.

const asset = (path: string) => `/assets/${path}`

export const brand = {
  name: 'Otter Software Systems',
  logo: asset('logo/oss-logo.svg'),
  wordmark: asset('logo/oss-wordmark.svg'),
}

export const loader = {
  start: 'PRESS START',
  loading: 'LOADING… LIKE NO OTTER',
}

export const nav = {
  links: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'team', label: 'Team' },
    { id: 'products', label: 'Products' },
    { id: 'otter-camp', label: 'Otter Camp' },
    { id: 'contact', label: 'Contact' },
  ],
  ottermart: { label: 'Ottermart', href: 'https://ottermart.org' },
  cta: 'Work with us',
}

export const hero = {
  label: 'STUDENT-FOUNDED • MANILA • EST. 2026',
  live: 'NOW LIVE: Otter Digitals · Ottermart',
  line1: 'BUILDING SOFTWARE',
  line2: 'LIKE NO',
  accent: 'OTTER',
  sub: "OSS builds practical software that helps students and businesses work smarter — with tools that don't sit behind expensive paywalls.",
  primary: 'Meet the otters',
  secondary: 'See our products',
  scroll: 'SCROLL',
}

export const marquees = {
  first: ['SOFTWARE BUILT FOR THE PEOPLE'],
  second: ['INTEGRITY', 'INGENUITY', 'PARITY', 'TENACITY'],
}

export const story = {
  title: 'STORY MODE',
  intro:
    'Otter Software Systems was founded in 2026 by PLM students who saw two everyday problems: useful file tools hidden behind paywalls or uploaded to outside servers, and no trusted place for PLM students to buy and sell. So we built our own.',
  toast: 'LEVEL UNLOCKED',
  levels: [
    { date: 'APR 2026', text: 'OSS founded by three PLM students. Otter Digitals goes live.' },
    { date: 'JUL 2026', text: 'Ottermart goes live for verified PLM students.' },
    { date: 'SEP 2026', text: 'Registered with the DTI as O.S.S. Software Development Services.' },
    { date: 'NOV 2026', text: 'Ottermart passes 120 registered students. Otter Camp launches.' },
    { date: 'DEC 17, 2026', text: 'Otter Camp Season 1 Demo Day.' },
    { date: 'NEXT LEVEL', text: 'Otter Org, in development.', locked: true },
  ] as { date: string; text: string; locked?: boolean }[],
  pillars: [
    {
      title: 'Mission',
      text: 'To build practical software solutions that help businesses work smarter, grow faster, and succeed through technology.',
    },
    {
      title: 'Vision',
      text: 'To make digital transformation accessible to every business and be recognized as a software company built for the people.',
    },
  ],
}

export type Officer = {
  id: string
  name: string
  short: string
  role: string
  leads: string
  track?: string
  photo: string
}

export const team = {
  title: 'Meet the otters',
  panelLabel: 'CHARACTER SELECT',
  note: 'Founded by Christian, Railey and Shawn. All officers also serve as Camp Counselors in Otter Camp.',
  defaultId: 'railey',
  join: { title: '+ YOUR SPOT', text: 'Join the otters' },
  officers: [
    {
      id: 'lea',
      name: 'Lea Rose S. Clutario',
      short: 'Lea',
      role: 'Head of Creatives',
      leads: 'Leads UI/UX, visual identity and design assets.',
      track: 'Creatives',
      photo: asset('team/lea.png'),
    },
    {
      id: 'angel',
      name: 'Angel Lyn Camus',
      short: 'Angel',
      role: 'Chief Operating Officer',
      leads: 'Oversees day-to-day operations, project delivery, program operations and documentation.',
      track: 'Ops/Marketing',
      photo: asset('team/angel.png'),
    },
    {
      id: 'railey',
      name: 'Railey Miguel B. Frias',
      short: 'Railey',
      role: 'Chief Executive Officer',
      leads: 'Leads overall direction, strategy and partnerships.',
      photo: asset('team/railey.png'),
    },
    {
      id: 'christian',
      name: 'Christian Andrei V. Santiago',
      short: 'Christian',
      role: 'Chief Technology Officer',
      leads: 'Leads product engineering and the technical direction of Otter Digitals, Ottermart and Otter Org.',
      track: 'Tech',
      photo: asset('team/christian.png'),
    },
    {
      id: 'shawn',
      name: 'Shawn Kieffer E. Goyena',
      short: 'Shawn',
      role: 'Chief Marketing Officer',
      leads: 'Leads branding, social media and user growth.',
      track: 'Ops/Marketing',
      photo: asset('team/shawn.png'),
    },
    {
      id: 'luis',
      name: 'Luis Gabriel Capiral',
      short: 'Luis',
      role: 'Head of Engineering',
      leads: 'Leads server-side development, databases and APIs.',
      track: 'Tech',
      photo: asset('team/luis.png'),
    },
  ] as Officer[],
}

export type Product = {
  id: string
  name: string
  status: string
  locked?: boolean
  description: string
  callouts: string[]
  image: string
  link?: { label: string; href: string }
}

export const products = {
  title: 'PRODUCT SELECT',
  items: [
    {
      id: 'otter-digitals',
      name: 'Otter Digitals',
      status: 'LIVE since April 2026',
      description: 'A free suite of browser-based tools for everyday PDF and image tasks.',
      callouts: [
        '30 tools in 3 categories: PDF Utilities, Image Studio, Converters & Generators',
        'Files never leave your device: processed in your browser, never uploaded',
        'No account. No payment.',
      ],
      image: asset('products/otter-digitals.png'),
      link: { label: 'Try it', href: 'https://otter-digitals.vercel.app' },
    },
    {
      id: 'ottermart',
      name: 'Ottermart',
      status: 'LIVE since July 2026',
      description: 'A marketplace where verified PLM students buy, sell and chat.',
      callouts: ['Verified students only', 'Built-in meet-up safety features', '120+ registered students'],
      image: asset('products/ottermart.png'),
      link: { label: 'Try it', href: 'https://ottermart.org' },
    },
    {
      id: 'otter-org',
      name: 'Otter Org',
      status: 'IN DEVELOPMENT',
      locked: true,
      description: 'A student organization marketplace and audit-management platform.',
      callouts: ['Sell org merchandise', 'Manage records and audits in one place', 'Coming soon'],
      image: asset('products/otter-org.png'),
    },
    {
      id: 'camp',
      name: 'Otter Camp',
      status: 'SEASON 1 COMPLETE',
      description: 'A 4-week hybrid program where PLM students learn how a real tech startup works.',
      callouts: [
        'Float: Weeks 1–2, students serve as OSS ambassadors',
        'Dive: Weeks 3–4, teams pick Tech, Creatives or Ops/Marketing and solve a campus problem with an OSS mentor',
        'Surface: Demo Day pitch to a panel',
      ],
      image: asset('camp/arcade-run-logo.png'),
      link: { label: 'See the recap', href: '#otter-camp' },
    },
  ] as Product[],
}

export const reach = {
  title: 'High score board',
  rows: [
    { value: 123.5, decimals: 1, suffix: 'K', label: 'Facebook views' },
    { value: 71.8, decimals: 1, suffix: 'K', label: 'Instagram views' },
    { value: 30773, decimals: 0, suffix: '', label: 'people reached on Facebook' },
    { value: 892, decimals: 0, suffix: '', label: 'followers across 4 platforms' },
    { value: 99, decimals: 0, suffix: '%', label: 'organic Facebook views, no paid ads' },
    { value: 120, decimals: 0, suffix: '+', label: 'students on Ottermart' },
    { value: 16, decimals: 0, suffix: '', label: 'Raftmates completed the Float Stage' },
  ],
  footnote:
    'Facebook and Instagram: April 1 – November 9, 2026 (Meta Insights). Ottermart: as of November 2026.',
}

export const powerUps = {
  title: 'Why we build',
  items: [
    {
      icon: 'privacy',
      title: 'Data privacy',
      text: 'Otter Digitals processes files in your browser, so personal documents never leave your device.',
    },
    {
      icon: 'access',
      title: 'Access to digital tools',
      text: "Our tools stay free, because 99.5% of Philippine businesses are MSMEs and many can't pay for subscriptions.",
      source: 'Source: DTI',
    },
    {
      icon: 'safety',
      title: 'Safer student commerce',
      text: 'Ottermart limits trading to verified students and adds meet-up safety features.',
    },
    {
      icon: 'skills',
      title: 'Youth skills',
      text: 'Otter Camp gives PLM students hands-on startup experience.',
    },
  ] as { icon: 'privacy' | 'access' | 'safety' | 'skills'; title: string; text: string; source?: string }[],
}

export const values = {
  title: 'Core values',
  caption: 'Otter Camp participants earn merit badges tied to these four values.',
  items: [
    { name: 'INTEGRITY', text: 'Securing data through localized processing and ethical architecture' },
    { name: 'INGENUITY', text: 'Engineering purposeful solutions for real needs' },
    { name: 'PARITY', text: 'Enterprise-grade experiences without restrictive costs' },
    { name: 'TENACITY', text: 'Turning relentless local drive into high-performance systems' },
  ],
}

export const camp = {
  title: 'Otter Camp Season 1: Arcade Run',
  logo: asset('camp/arcade-run-logo.png'),
  line: '16 Raftmates · 5 squads · Demo Day, December 17, 2026.',
  stages: ['FLOAT', 'DIVE', 'SURFACE'],
  photos: [
    { src: asset('camp/dive-session.jpg'), caption: 'Dive session' },
    { src: asset('camp/weekly-huddle.jpg'), caption: 'Weekly huddle' },
    { src: asset('camp/surface-day-1.jpg'), caption: 'Surface Day, photo 1' },
    { src: asset('camp/surface-day-2.jpg'), caption: 'Surface Day, photo 2' },
    { src: asset('camp/surface-day-3.jpg'), caption: 'Surface Day, photo 3' },
  ],
}

export const partners = {
  community: {
    label: 'COMMUNITY PARTNER',
    items: [{ name: 'GDGoC PLM', logo: asset('partners/gdgoc-plm.png') }],
  },
  sponsors: {
    label: 'SPONSORS',
    items: [
      { name: 'Sponsor 1', logo: asset('partners/sponsor-1.png') },
      { name: 'Sponsor 2', logo: asset('partners/sponsor-2.png') },
    ],
  },
}

// TODO: fill in `email` and the Facebook `href`. Empty values show as plain text, not broken links.
export const contact = {
  title: 'CONTINUE?',
  yes: 'YES',
  copy: "Have an idea or a project? Let's build it — like no otter.",
  submit: 'Insert coin',
  email: '',
  emailPlaceholder: '[EMAIL]',
  socials: [
    { platform: 'Facebook', handle: 'Otter Software Systems', href: '' },
    { platform: 'Instagram', handle: '@otter.software', href: 'https://www.instagram.com/otter.software' },
    { platform: 'TikTok', handle: '@otterdigitals', href: 'https://www.tiktok.com/@otterdigitals' },
  ],
}

export const footer = {
  legal: 'O.S.S. Software Development Services · DTI Business Name No. 8505688',
  copyright: '© 2026 Otter Software Systems',
  egg: '+1 LIFE. You found the secret otter.',
}
