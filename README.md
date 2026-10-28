# Portfolio

Personal portfolio of Aurick William Lorenzo: skills, projects, certificates, and resume on a single scrolling page.

Built with React, Vite, and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

## Updating content

All text and links live in [`src/data/portfolio.js`](src/data/portfolio.js). Images and files go in `public/`:

| File | Used for |
| --- | --- |
| `public/profile.jpg` | About photo (set `profile.photo`) |
| `public/resume.pdf` | Resume preview and download |
| `public/projects/*.png` | Project screenshots (set each project's `image`) |
| `public/certificates/*.png` | Certificate images (set each certificate's `image`) |

## Build

```bash
npm run build
```

Outputs a static site to `dist/`, ready for Vercel, Netlify, or GitHub Pages.
