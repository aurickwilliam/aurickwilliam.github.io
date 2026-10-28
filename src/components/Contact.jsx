import { useState } from 'react'
import { profile } from '../data/portfolio'
import { BrandIcon, Icon, Magnetic, Reveal, Section, displayUrl } from './ui'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  const links = [
    { name: 'github', label: 'GitHub', href: profile.socials.github },
    { name: 'linkedin', label: 'LinkedIn', href: profile.socials.linkedin },
  ].filter((l) => l.href)

  return (
    <Section id="contact" index="06" title="Contact" className="text-center">
      <Reveal>
        <h2 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-6xl print:text-3xl">
          Let's build something <span className="text-accent-600 dark:text-accent-400">together.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg print:mt-3 text-zinc-600 dark:text-zinc-400">
          I'm open to internships, junior roles, and freelance projects. My inbox is always open.
        </p>
      </Reveal>

      <Reveal delay={120} className="mt-10 print:mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Magnetic
          href={`mailto:${profile.email}`}
          strength={0.15}
          className="rounded-full bg-zinc-900 px-7 py-4 print:py-3 font-semibold text-white shadow-sm hover:bg-accent-600 dark:bg-white dark:text-zinc-900 dark:hover:bg-accent-400"
        >
          <Icon name="mail" className="h-5 w-5" />
          <span className="break-all">{profile.email}</span>
        </Magnetic>
        <button
          onClick={copyEmail}
          className="inline-flex items-center gap-2 rounded-full border print:hidden border-zinc-300 px-5 py-4 text-sm font-semibold transition hover:border-zinc-900 dark:border-zinc-700 dark:hover:border-zinc-300"
          aria-live="polite"
        >
          <Icon name={copied ? 'check' : 'copy'} className={copied ? 'h-4 w-4 text-emerald-500' : 'h-4 w-4'} />
          {copied ? 'Copied!' : 'Copy email'}
        </button>
      </Reveal>

      <Reveal delay={220} className="mt-10 flex justify-center gap-3 print:mt-4">
        {links.map((l) => (
          <a
            key={l.name}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            aria-label={l.label}
            className="rounded-full border border-zinc-200 p-3 text-zinc-600 transition print:flex print:items-center print:gap-1 print:px-4 print:py-2 hover:-translate-y-1 hover:border-zinc-900 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-300 dark:hover:text-white"
          >
            <BrandIcon name={l.name} />
            <span className="hidden pl-1 text-sm print:inline">{displayUrl(l.href)}</span>
          </a>
        ))}
      </Reveal>
    </Section>
  )
}
