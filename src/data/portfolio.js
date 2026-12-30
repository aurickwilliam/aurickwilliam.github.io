// All site content lives here. Edit this file to update the portfolio.
// Images go in /public (e.g. /public/projects/apt.png -> image: `${base}projects/apt.png`).
// Anything marked TODO is placeholder content waiting for real details.

const base = import.meta.env.BASE_URL // '/' on GitHub Pages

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
  resumePreview: `${base}resume-preview.jpeg`, // image of the resume used when printing the site
  available: true, // shows the "Open to opportunities" badge
  socials: {
    github: 'https://github.com/aurickwilliam',
    linkedin: 'https://www.linkedin.com/in/aurickwilliam',
  },
}

export const about = {
  paragraphs: [
    "I'm a Computer Science student at STI College Caloocan, majoring in Software Engineering and on the President's List every year since 2023. I like turning ideas into products people can actually use.",
    'I build full-stack web and mobile apps with React, React Native, Next.js, and Flutter, using Supabase and Firebase on the back end. My rental platform APT won Best Methods of Research (2025) and Best CS Thesis (2026), and was presented at a 2026 symposium. Lately I have been exploring AI agents on AWS.',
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

// Project thumbnails and screenshots live in /public/projects/.
export const projects = [
  {
    slug: 'apt',
    title: 'APT — A Place to Thrive',
    category: 'Web',
    featured: true,
    year: '2025 – 2026',
    role: 'Full-Stack Developer',
    context: 'CS Thesis · Web & Mobile',
    award: 'Best Methods of Research (2025) · Best CS Thesis (2026)',
    summary:
      'A rental management platform for CAMANAVA housing: browse apartments, pay rent, and talk to landlords from web or mobile.',
    problem:
      'CAMANAVA tenants and landlords needed a unified platform to handle apartment browsing, applications, ID verification, and rent payments online.',
    details:
      'A React Native and Next.js platform that covers the whole renting process, from browsing apartments and tenant applications to paying rent and messaging landlords. I implemented document and ID verification, real-time payments through PayMongo, and an AI chatbot that helps renters find apartments. Received Best Methods of Research (2025) and Best CS Thesis (2026), and was presented at a 2026 symposium.',
    features: [
      'Built a mobile and web rental platform using React Native (Expo), Next.js, TypeScript, and Supabase in a pnpm monorepo.',
      'Developed apartment browsing, tenant applications, visit and maintenance requests, reviews, and real-time landlord-tenant chat.',
      'Integrated PayMongo for GCash, Maya, and card payments with server-side processing through Supabase Edge Functions.',
      'Implemented ID and document verification alongside an AI chatbot that helps users search for apartments.',
    ],
    stack: ['Next.js', 'React Native', 'Expo', 'TypeScript', 'Supabase', 'PayMongo', 'Tailwind CSS'],
    image: `${base}projects/apt.jpg`,
    gallery: [
      `${base}projects/apt-browse.jpg`,
      `${base}projects/apt-listing.jpg`,
      `${base}projects/apt-rental.jpg`,
      `${base}projects/apt-messages.jpg`,
    ],
    live: 'https://apt-rental-platform-seven.vercel.app',
    repo: 'https://github.com/aurickwilliam/apt-rental-platform',
  },
  {
    slug: 'sti-startnow',
    title: 'STI StartNow',
    category: 'Mobile',
    featured: true,
    year: '2025',
    role: 'Mobile Developer',
    context: 'School Project · Mobile',
    summary: 'A Flutter mobile app that serves as the online enrollment system for STI College Caloocan.',
    problem:
      'Students at STI College Caloocan needed a mobile-friendly way to complete their online enrollment steps from a phone.',
    details:
      'Covers the full enrollment flow: authentication, student information, payment details, and section selection, all from a phone.',
    features: [
      'Developed a mobile enrollment app for STI College Caloocan using Flutter and Dart.',
      'Implemented the end-to-end enrollment flow, including authentication, student records, section selection, and payment details.',
    ],
    stack: ['Flutter', 'Dart'],
    image: `${base}projects/sti-startnow.svg`,
    gallery: [],
    live: null,
    repo: 'https://github.com/aurickwilliam/sti-startnow',
  },
  {
    slug: 'pilgrim',
    title: 'Pilgrim',
    category: 'Games',
    year: '2026',
    role: 'Game Developer',
    context: 'Game Project · Desktop',
    summary: 'A roguelike where a ronin explores and adventures through the land of the dead.',
    problem:
      'Built a desktop roguelike centered on atmospheric exploration, combat encounters, and visual storytelling.',
    details:
      'Built in Unity with C#, using open-source assets and Gemini-generated art. Features challenging enemies and bosses, with story told through visual cutscenes.',
    features: [
      'Developed a roguelike desktop game in Unity and C#, featuring a ronin exploring the land of the dead.',
      'Designed exploration, enemy encounters, and boss fights supported by story videos.',
      'Combined open-source assets with Gemini-generated art assets.',
    ],
    stack: ['Unity', 'C#'],
    image: `${base}projects/pilgrim.svg`,
    gallery: [],
    live: null,
    repo: null, // TODO: repo or itch.io link
  },
  {
    slug: 'libro',
    title: 'Libro — Library Browser',
    category: 'Web',
    role: 'Front-End Developer',
    context: 'Entrepreneurial Mind Project',
    summary: 'A library browsing system built for an Entrepreneurial Mind course project.',
    problem:
      'Designed a clean web interface for browsing and exploring library catalog entries.',
    details: 'A library browsing system built for an Entrepreneurial Mind course project.',
    features: [
      'Built the library browsing interface with HTML, CSS, and JavaScript.',
    ],
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: `${base}projects/libro.svg`,
    gallery: [],
    live: null,
    repo: 'https://github.com/aurickwilliam/libro-library-browser',
  },
  {
    slug: 'wikawisdom',
    title: 'WikaWisdom',
    category: 'Desktop',
    role: 'Developer',
    context: 'Computer Programming 2 Project',
    summary: 'A Java system project for Computer Programming 2 at STI College Caloocan.',
    problem:
      'Built a desktop application as the Computer Programming 2 system project at STI College Caloocan.',
    details: 'A Java system project for Computer Programming 2 at STI College Caloocan.',
    features: [
      'Implemented the desktop application UI and logic in Java using Swing.',
    ],
    stack: ['Java', 'Swing'],
    image: `${base}projects/wikawisdom.svg`,
    gallery: [],
    live: null,
    repo: 'https://github.com/aurickwilliam/WikaWisdom-System',
  },
  {
    slug: 'apple-website-clone',
    title: 'Apple Website Clone',
    category: 'Web',
    role: 'Front-End Developer',
    context: 'Personal Practice',
    summary: 'A front-end recreation of the Apple website to practise layout and responsive design.',
    problem:
      'Practiced pixel-accurate layout, typography, and responsive sections by recreating a commercial landing page from scratch.',
    details: 'Rebuilt the Apple landing page from scratch to practise pixel-accurate layout and responsive design.',
    features: [
      'Recreated multi-section product layouts and responsive breakpoints using HTML, CSS, and JavaScript.',
    ],
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: `${base}projects/apple-website-clone.svg`,
    gallery: [],
    live: null,
    repo: 'https://github.com/aurickwilliam/apple',
  },
]

// image: preview shown on the page; file: the original PDF.
export const certificates = [
  {
    title: 'Google Prompting Essentials',
    issuer: 'Google · Coursera',
    date: 'December 2026',
    note: 'Specialization · 4 courses completed',
    image: `${base}certificates/previews/google_prompting_essentials.jpg`,
    file: `${base}certificates/google_prompting_essentials.pdf`,
    url: 'https://coursera.org/verify/specialization/LBX7OK3B8150',
  },
  {
    title: 'Use AI as a Creative or Expert Partner',
    issuer: 'Google · Coursera',
    date: 'December 2026',
    note: 'Course certificate',
    image: `${base}certificates/previews/use_ai_creative_expert_partner.jpg`,
    file: `${base}certificates/use_ai_creative_expert_partner.pdf`,
    url: 'https://coursera.org/verify/J5XZ86SPO0E9',
  },
  {
    title: 'Speed Up Data Analysis and Presentation Building',
    issuer: 'Google · Coursera',
    date: 'December 2026',
    note: 'Course certificate',
    image: `${base}certificates/previews/speed_up_data_analysis_presentation.jpg`,
    file: `${base}certificates/speed_up_data_analysis_presentation.pdf`,
    url: 'https://coursera.org/verify/9MII76NBUKKL',
  },
  {
    title: 'Design Prompts for Everyday Work Tasks',
    issuer: 'Google · Coursera',
    date: 'December 2026',
    note: 'Course certificate',
    image: `${base}certificates/previews/design_prompts_everyday_work_tasks.jpg`,
    file: `${base}certificates/design_prompts_everyday_work_tasks.pdf`,
    url: 'https://coursera.org/verify/XKFEMWA3BO5Y',
  },
  {
    title: 'Start Writing Prompts like a Pro',
    issuer: 'Google · Coursera',
    date: 'December 2026',
    note: 'Course certificate',
    image: `${base}certificates/previews/start_writing_prompts_like_a_pro.jpg`,
    file: `${base}certificates/start_writing_prompts_like_a_pro.pdf`,
    url: 'https://coursera.org/verify/H71CODUS90XX',
  },
  {
    title: 'Ignite Full - Philippines (Silver Certificate)',
    issuer: 'Wadhwani Foundation',
    date: 'December 2026',
    note: '42 hours of training · Certified Practice Venture',
    image: `${base}certificates/previews/ignite_silver_certificate.jpg`,
    file: null,
    url: null,
  },
  {
    title: 'Ignite Full - Philippines (Letter of Completion)',
    issuer: 'Wadhwani Foundation',
    date: 'November 2026',
    note: '42 hours of training',
    image: `${base}certificates/previews/ignite_letter_of_completion.jpg`,
    file: `${base}certificates/ignite_letter_of_completion.pdf`,
    url: null,
  },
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

// Shown beside the resume preview.
export const timeline = [
  {
    period: '2023 – 2027',
    title: 'BS Computer Science',
    place: 'STI College Caloocan',
    description:
      "President's Lister 2023–2026. Coursework in data structures and algorithms, software engineering, operating systems, databases, and web and mobile development.",
  },
  {
    period: 'Aug 2026',
    title: 'Build Nights: Kiroverse Workshop Week 8',
    place: 'Remote, Philippines',
    description:
      'Explored AWS agentic tools and built an AI agent with Kiro for a company knowledge-base chatbot.',
  },
  {
    period: 'May – Jun 2023',
    title: 'IT / HR Assistant (OJT)',
    place: 'Scheele Laboratories Philippines Inc.',
    description:
      'Maintained staff hardware, set up routers, networking, and new employee laptops, and supported HR with payroll audits, records, and interviews.',
  },
]
