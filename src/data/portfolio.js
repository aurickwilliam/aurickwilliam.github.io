// All site content lives here. Edit this file to update the portfolio.
// Images go in /public (e.g. /public/projects/apt.png -> image: `${base}projects/apt.png`).
// Anything marked TODO is placeholder content waiting for real details.

const base = import.meta.env.BASE_URL // '/portfolio/' on GitHub Pages

export const profile = {
  name: 'Aurick William Lorenzo',
  shortName: 'Aurick',
  initials: 'AL',
  roles: ['web apps.', 'mobile apps.', 'games.', 'things people use.'],
  tagline:
    'Computer Science student majoring in Software Engineering. I build web and mobile apps with React, React Native, Next.js, and Flutter.',
  location: 'Valenzuela City, Metro Manila',
  email: 'aurickwilliam21@gmail.com',
  photo: `${base}profile.png`,
  resume: `${base}RESUME_LORENZO.pdf`,
  resumeDownloadName: 'Aurick-Lorenzo-Resume.pdf',
  resumePreview: `${base}resume-preview.jpg`, // image of the resume used when printing the site
  available: true, // shows the "Open to opportunities" badge
  socials: {
    github: 'https://github.com/aurickwilliam',
    linkedin: 'https://www.linkedin.com/in/aurickwilliam',
  },
}

export const about = {
  paragraphs: [
    "I'm a Computer Science student at STI College Caloocan, majoring in Software Engineering and on the President's List every year since 2023. I like turning ideas into products people can actually use.",
    'I build full-stack web and mobile apps with React, React Native, Next.js, and Flutter, using Supabase and Firebase on the back end. My rental platform APT won Best Methods of Research in 2025, and lately I have been exploring AI agents on AWS.',
  ],
  facts: [
    { label: 'Based in', value: 'Valenzuela City, PH' },
    { label: 'Studying', value: 'BS Computer Science' },
    { label: 'Major', value: 'Software Engineering' },
    { label: 'Honors', value: "President's Lister" },
  ],
}

export const skills = [
  {
    group: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'C#', 'HTML', 'CSS', 'Python', 'Dart', 'SQL'],
  },
  {
    group: 'Frameworks & Libraries',
    items: ['React', 'React Native', 'Next.js', 'Tailwind CSS', 'Node.js', 'Expo', 'Flutter', 'Unity'],
  },
  {
    group: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Figma', 'Supabase', 'Firebase', 'MySQL', 'PayMongo', 'Android Studio', 'Vercel'],
  },
]

export const projects = [
  {
    title: 'APT — A Place to Thrive',
    category: 'Web',
    featured: true,
    award: 'Best Methods of Research 2025',
    summary:
      'A rental management platform for CAMANAVA housing: browse apartments, pay rent, and talk to landlords from web or mobile.',
    details:
      'A React Native and Next.js platform that covers the whole renting process, from browsing apartments and tenant applications to paying rent and messaging landlords. I implemented document and ID verification, real-time payments through PayMongo, and an AI chatbot that helps renters find apartments. Awarded Best Methods of Research (2025).',
    stack: ['Next.js', 'React Native', 'TypeScript', 'PayMongo', 'Tailwind CSS'],
    image: null, // TODO: screenshot
    live: 'https://apt-rental-platform-seven.vercel.app',
    repo: 'https://github.com/aurickwilliam/apt-rental-platform',
  },
  {
    title: 'STI StartNow',
    category: 'Mobile',
    featured: true,
    summary: 'A Flutter mobile app that serves as the online enrollment system for STI College Caloocan.',
    details:
      'Covers the full enrollment flow: authentication, student information, payment details, and section selection, all from a phone.',
    stack: ['Flutter', 'Dart'],
    image: null, // TODO: screenshot
    live: null,
    repo: 'https://github.com/aurickwilliam/sti-startnow',
  },
  {
    title: 'Pilgrim',
    category: 'Games',
    summary: 'A roguelike where a ronin explores and adventures through the land of the dead.',
    details:
      'Built in Unity with C#, using open-source assets and Gemini-generated art. Features challenging enemies and bosses, with story told through visual cutscenes.',
    stack: ['Unity', 'C#'],
    image: null, // TODO: screenshot
    live: null,
    repo: null, // TODO: repo or itch.io link
  },
  {
    title: 'Character Fighting Game',
    category: 'Games',
    summary: 'A fighting game centred on creating and customising your own character.',
    details: 'Finals system project for Computer Programming 3, built in C#.',
    stack: ['C#', '.NET'],
    image: null,
    live: null,
    repo: 'https://github.com/aurickwilliam/copro3-2024-cs301-lorenzo',
  },
  {
    title: 'Libro — Library Browser',
    category: 'Web',
    summary: 'A library browsing system built for an Entrepreneurial Mind course project.',
    details: 'TODO: describe what Libro does and what you built.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: null,
    live: null,
    repo: 'https://github.com/aurickwilliam/libro-library-browser',
  },
  {
    title: 'WikaWisdom',
    category: 'Desktop',
    summary: 'A Java system project for Computer Programming 2 at STI College Caloocan.',
    details: 'TODO: describe what WikaWisdom does.',
    stack: ['Java', 'Swing'],
    image: null,
    live: null,
    repo: 'https://github.com/aurickwilliam/WikaWisdom-System',
  },
  {
    title: 'Harbie Chatbot',
    category: 'Desktop',
    summary: 'A simple chatbot built as the Data Structures and Algorithms finals project.',
    details: 'TODO: describe how Harbie works.',
    stack: ['Python'],
    image: null,
    live: null,
    repo: 'https://github.com/aurickwilliam/Harbie-Chatbot',
  },
  {
    title: 'Apple Website Clone',
    category: 'Web',
    summary: 'A front-end recreation of the Apple website to practise layout and responsive design.',
    details: 'Rebuilt the Apple landing page from scratch to practise pixel-accurate layout.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: null,
    live: null,
    repo: 'https://github.com/aurickwilliam/apple',
  },
]

// image: preview shown on the page; file: the original PDF.
export const certificates = [
  {
    title: "President's Lister",
    issuer: 'STI College Caloocan',
    date: '1st Sem, S.Y. 2025–2026',
    note: 'Cumulative GWA of 1.22',
    image: `${base}certificates/previews/PL_3.jpg`,
    file: `${base}certificates/PL_3.pdf`,
    url: null,
  },
  {
    title: 'Java Fundamentals',
    issuer: 'Oracle Academy',
    date: 'June 2024',
    note: 'Award of course completion',
    image: `${base}certificates/previews/certificate_java_fundamental.jpg`,
    file: `${base}certificates/certificate_java_fundamental.pdf`,
    url: null,
  },
  {
    title: "President's Honors List",
    issuer: 'STI College Caloocan',
    date: '2nd Sem, S.Y. 2023–2024',
    note: 'GWA of 1.25',
    image: `${base}certificates/previews/PL_2.jpg`,
    file: `${base}certificates/PL_2.pdf`,
    url: null,
  },
  {
    title: "President's Honors List",
    issuer: 'STI College Caloocan',
    date: '1st Sem, S.Y. 2023–2024',
    note: 'GWA of 1.21',
    image: `${base}certificates/previews/PL_Lorenzo.jpg`,
    file: `${base}certificates/PL_Lorenzo.pdf`,
    url: null,
  },
]

// Shown beside the resume preview, newest first.
export const timeline = [
  {
    period: 'Aug 2026',
    title: 'Build Nights: Kiroverse Workshop Week 8',
    place: 'Remote, Philippines',
    description:
      'Explored AWS agentic tools and built an AI agent with Kiro for a company knowledge-base chatbot.',
  },
  {
    period: '2023 – 2027',
    title: 'BS Computer Science, Software Engineering',
    place: 'STI College Caloocan',
    description:
      "President's Lister 2023–2026. Coursework in data structures and algorithms, software engineering, operating systems, databases, and web and mobile development.",
  },
  {
    period: 'May – Jun 2023',
    title: 'IT / HR Assistant (OJT)',
    place: 'Scheele Laboratories Philippines Inc.',
    description:
      'Maintained staff hardware, set up routers, networking, and new employee laptops, and supported HR with payroll audits, records, and interviews.',
  },
  {
    period: '2021 – 2023',
    title: 'Senior High School, ICT: Mobile App & Web Development',
    place: 'STI College Caloocan',
    description: 'Where I started building for the web and mobile.',
  },
]
