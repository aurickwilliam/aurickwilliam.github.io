// All site content lives here. Edit this file to update the portfolio.
// Images go in /public (e.g. /public/projects/apt.png -> image: '/projects/apt.png').
// Anything marked TODO is placeholder content waiting for real details.

export const profile = {
  name: 'Aurick William Lorenzo',
  shortName: 'Aurick',
  initials: 'AL',
  roles: ['web apps.', 'mobile apps.', 'clean interfaces.', 'things people use.'],
  tagline:
    'Computer Science student from the Philippines who builds web and mobile apps with React, Tailwind, and Flutter.',
  location: 'Caloocan, Philippines',
  email: 'aurickwilliam21@gmail.com',
  photo: null, // TODO: add /public/profile.jpg and set to '/profile.jpg'
  resume: '/resume.pdf', // TODO: add /public/resume.pdf
  available: true, // shows the "Open to opportunities" badge
  socials: {
    github: 'https://github.com/aurickwilliam',
    linkedin: null, // TODO: LinkedIn profile URL
  },
}

export const about = {
  // TODO: replace with your own words
  paragraphs: [
    "I'm a Computer Science student at STI College Caloocan who enjoys turning ideas into products people can actually use. I started with Python and Java desktop programs and now spend most of my time on the web and mobile.",
    'Lately I build with React, Vite, Tailwind, and TypeScript, and I ship mobile apps with Flutter. I care about clean, fast interfaces and code that is easy for the next person to read.',
  ],
  facts: [
    { label: 'Based in', value: 'Philippines' },
    { label: 'Studying', value: 'BS Computer Science' },
    { label: 'School', value: 'STI College Caloocan' },
    { label: 'Focus', value: 'Front-end & Mobile' },
  ],
}

export const skills = [
  {
    group: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'Dart', 'HTML', 'CSS'],
  },
  {
    group: 'Frameworks & Libraries',
    items: ['React', 'Tailwind CSS', 'Flutter', 'Vite', 'Tkinter', 'Java Swing'],
  },
  {
    group: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Figma', 'Firebase', 'Vercel', 'Android Studio', 'VS Code'],
  },
]

export const projects = [
  {
    title: 'APT — Rental Platform',
    category: 'Web',
    featured: true,
    summary:
      'A rental platform for students, renters, and property owners that covers everything from searching listings to managing properties.',
    details:
      'APT simplifies the renting process with a clean, user-friendly interface. Renters can search and compare listings while owners manage their properties in one place.',
    stack: ['TypeScript', 'React', 'Tailwind CSS'],
    image: null, // TODO: screenshot
    live: 'https://apt-rental-platform-seven.vercel.app',
    repo: 'https://github.com/aurickwilliam/apt-rental-platform',
  },
  {
    title: 'STI StartNow',
    category: 'Mobile',
    featured: true,
    summary: 'A mobile enrollment app for STI students, built with Flutter.',
    details: 'Streamlines the student enrollment flow on mobile. TODO: add what problem it solved and your role.',
    stack: ['Dart', 'Flutter'],
    image: null,
    live: null,
    repo: 'https://github.com/aurickwilliam/sti-startnow',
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
    title: 'Character Fighting Game',
    category: 'Desktop',
    summary: 'A fighting game centred on creating and customising your own character.',
    details: 'Finals system project for Computer Programming 3, built in C#.',
    stack: ['C#', '.NET'],
    image: null,
    live: null,
    repo: 'https://github.com/aurickwilliam/copro3-2024-cs301-lorenzo',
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
  {
    title: 'iOS Calculator',
    category: 'Desktop',
    summary: 'A look-alike of the iOS calculator app built with Python Tkinter.',
    details: 'Recreates the iOS calculator look and behaviour in a desktop GUI.',
    stack: ['Python', 'Tkinter'],
    image: null,
    live: null,
    repo: 'https://github.com/aurickwilliam/ios-calculator-app',
  },
]

// TODO: replace with your real certificates. Put images in /public/certificates/.
export const certificates = [
  {
    title: 'Certificate title',
    issuer: 'Issuing organisation',
    date: '2025',
    image: null,
    url: null, // verification link
  },
  {
    title: 'Certificate title',
    issuer: 'Issuing organisation',
    date: '2025',
    image: null,
    url: null,
  },
  {
    title: 'Certificate title',
    issuer: 'Issuing organisation',
    date: '2024',
    image: null,
    url: null,
  },
]

// Shown beside the resume preview.
export const timeline = [
  {
    period: 'TODO – Present',
    title: 'BS Computer Science',
    place: 'STI College Caloocan',
    description: 'Coursework in programming, data structures and algorithms, and software development.',
  },
  // TODO: add internships, org roles, freelance work, competitions
]
