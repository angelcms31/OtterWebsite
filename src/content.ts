// All site copy lives here. Edit text, links and image paths in this file.

const asset = (path: string) => `/assets/${path}`

/** Facebook group, used in the contact and footer sections. */
const communityUrl = 'https://www.facebook.com/groups/28520764287545404/'

export const brand = {
  name: 'Otter Software Systems',
  logo: asset('logo/oss-logo.webp'),
  wordmark: asset('logo/oss-wordmark.webp'),
  wordmarkFull: asset('logo/oss-wordmark-full.webp'),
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
  cta: 'Work with us',
}

export const hero = {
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
  founder?: boolean
  leads: string
  track?: string
  photo: string
  /** Profile links. An icon only shows once its link is filled in. */
  links: { Facebook: string; LinkedIn: string; GitHub: string }
}

export const team = {
  title: 'Meet the otters',
  panelLabel: 'CHARACTER SELECT',
  defaultId: 'railey',
  officers: [
    {
      id: 'lea',
      name: 'Lea Rose S. Clutario',
      short: 'Lea',
      role: 'Head of Creatives',
      leads: 'Leads UI/UX, visual identity and design assets.',
      track: 'Creatives',
      photo: asset('team/lea.webp'),
      links: {
        Facebook: 'https://www.facebook.com/leahrose.clutario',
        LinkedIn: 'https://www.linkedin.com/in/lea-rose-clutario-b730a6312',
        GitHub: 'https://github.com/Leasweet16',
      },
    },
    {
      id: 'angel',
      name: 'Angel Lyn Camus',
      short: 'Angel',
      role: 'Chief Operating Officer',
      leads: 'Oversees day-to-day operations, project delivery, program operations and documentation.',
      track: 'Ops/Marketing',
      photo: asset('team/angel.webp'),
      links: {
        Facebook: 'https://www.facebook.com/angelcams.31',
        LinkedIn: 'https://www.linkedin.com/in/angel-lyn-camus-76743a32b',
        GitHub: 'https://github.com/angelcms31',
      },
    },
    {
      id: 'railey',
      name: 'Railey Miguel B. Frias',
      short: 'Railey',
      role: 'Chief Executive Officer',
      founder: true,
      leads: 'Leads overall direction, strategy and partnerships.',
      photo: asset('team/railey.webp'),
      links: {
        Facebook: 'https://www.facebook.com/raileymiguel.frias',
        LinkedIn: 'https://www.linkedin.com/in/railey-miguel-frias-22927336a',
        GitHub: 'https://github.com/RaileyFrias',
      },
    },
    {
      id: 'christian',
      name: 'Christian Andrei V. Santiago',
      short: 'Christian',
      role: 'Chief Technology Officer',
      founder: true,
      leads: 'Leads product engineering and the technical direction of Otter Digitals, Ottermart and Otter Org.',
      track: 'Tech',
      photo: asset('team/christian.webp'),
      links: {
        Facebook: 'https://www.facebook.com/christianandrei.santiago.52',
        LinkedIn: 'https://www.linkedin.com/in/christian-andrei-santiago-csswb-807198317',
        GitHub: 'https://github.com/Chan2124',
      },
    },
    {
      id: 'shawn',
      name: 'Shawn Kieffer E. Goyena',
      short: 'Shawn',
      role: 'Chief Marketing Officer',
      founder: true,
      leads: 'Leads branding, social media and user growth.',
      track: 'Ops/Marketing',
      photo: asset('team/shawn.webp'),
      links: {
        Facebook: 'https://www.facebook.com/g.zakirobbb',
        LinkedIn: 'https://www.linkedin.com/in/shawn-kieffer-goyena-csswb-574866275',
        GitHub: 'https://github.com/skeg-16',
      },
    },
    {
      id: 'luis',
      name: 'Luis Gabriel Capiral',
      short: 'Luis',
      role: 'Head of Engineering',
      leads: 'Leads server-side development, databases and APIs.',
      track: 'Tech',
      photo: asset('team/luis.webp'),
      links: {
        Facebook: 'https://www.facebook.com/bluecolored.paper',
        LinkedIn: 'https://www.linkedin.com/in/luiscapiral',
        GitHub: 'https://github.com/ruicchi',
      },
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
  /** Leave empty while there is no screenshot: the frame shows a "coming soon" screen. */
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
      image: asset('products/otter-digitals.webp'),
      link: { label: 'Try it', href: 'https://otter-digitals.vercel.app' },
    },
    {
      id: 'ottermart',
      name: 'Ottermart',
      status: 'LIVE since July 2026',
      description: 'A marketplace where verified PLM students buy, sell and chat.',
      callouts: ['Verified students only', 'Built-in meet-up safety features', '120+ registered students'],
      image: asset('products/ottermart.webp'),
      link: { label: 'Try it', href: 'https://ottermart.org' },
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
      image: asset('camp/arcade-run.webp'),
      link: { label: 'See the recap', href: '#otter-camp' },
    },
    {
      id: 'otter-org',
      name: 'Otter Org',
      status: 'COMING SOON',
      locked: true,
      description: 'A student organization marketplace and audit-management platform.',
      callouts: ['Sell org merchandise', 'Manage records and audits in one place'],
      image: '',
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
  logo: asset('camp/arcade-run.webp'),
  line: '16 Raftmates · 5 squads · Demo Day, December 17, 2026.',
  stages: ['FLOAT', 'DIVE', 'SURFACE'],
  photos: [
    { src: asset('camp/dive-session.webp'), caption: 'Dive session' },
    { src: asset('camp/weekly-huddle.webp'), caption: 'Weekly huddle' },
    { src: asset('camp/surface-day-1.webp'), caption: 'Surface Day group photo' },
    { src: asset('camp/surface-day-2.webp'), caption: 'The OSS team on Surface Day' },
    { src: asset('camp/surface-day-3.webp'), caption: 'Live demo on Surface Day' },
  ],
}

export const partner = {
  label: 'CO-OP MODE',
  title: 'Otter + MRKR TechFix',
  text: 'Otter Software Systems is in partnership with MRKR TechFix.',
  name: 'MRKR TechFix',
  logo: asset('partners/mrkr-techfix.webp'),
  href: 'https://www.facebook.com/share/1AKGJRqA7S/',
}

export const contact = {
  title: 'CONTINUE?',
  yes: 'YES',
  copy: "Have an idea or a project? Let's build it — like no otter.",
  messenger: { label: 'Message our page', href: 'https://m.me/61589876264556' },
  /** Number with country code, like +639171234567. The Viber button stays hidden while this is empty. */
  viber: { label: 'Chat on Viber', number: '+639915152060' },
  emailLabel: 'Email us',
  email: 'otterdigitals@gmail.com',
  socials: [
    { platform: 'Facebook', handle: 'Otter Software Systems', href: 'https://www.facebook.com/profile.php?id=61589876264556' },
    { platform: 'Community', handle: 'Otter Community', href: communityUrl },
    { platform: 'Instagram', handle: '@otter.software', href: 'https://www.instagram.com/otter.software/' },
    { platform: 'TikTok', handle: '@otterdigitals', href: 'https://www.tiktok.com/@otterdigitals' },
    { platform: 'LinkedIn', handle: 'Otter Software Systems', href: 'https://www.linkedin.com/company/otter-software-system/' },
    { platform: 'GitHub', handle: 'Otter Software Systems', href: 'https://github.com/Otter-Software-Systems' },
  ],
}

export const faqs = {
  title: 'FAQs',
  items: [
    {
      q: 'How do I start a project with you?',
      a: 'Message our page, chat with us on Viber or send an email. Tell us what you need and who will use it, and we can talk from there.',
    },
    {
      q: 'What does OSS build?',
      a: 'Practical software for students and businesses. Otter Digitals and Ottermart are already live, and Otter Org is in development.',
    },
    {
      q: 'Is Otter Digitals really free?',
      a: 'Yes. You can use its 30 PDF and image tools without an account or payment.',
    },
    {
      q: 'Are my files safe in Otter Digitals?',
      a: 'Your files are processed in your browser and never uploaded, so they stay on your device.',
    },
    {
      q: 'Who can use Ottermart?',
      a: 'Verified PLM students. They can buy, sell and chat there, with built-in safety features for meet-ups.',
    },
    {
      q: 'What is Otter Camp?',
      a: 'A 4-week hybrid program where PLM students learn how a real tech startup works. Season 1 ended with a Demo Day on December 17, 2026.',
    },
  ],
}

export const footer = {
  legal: 'O.S.S. Software Development Services',
  copyright: '© 2026 Otter Software Systems',
  egg: '+1 LIFE. You found the secret otter.',
}
