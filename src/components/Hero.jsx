import { profile } from '../data/portfolio'
import { useTypewriter } from '../hooks'
import { BrandIcon, Icon, Magnetic, buttonPrimary, buttonSecondary, displayUrl } from './ui'

export default function Hero() {
  const role = useTypewriter(profile.roles)

  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden print:min-h-0">
      <div className="dot-grid pointer-events-none absolute inset-0 text-zinc-300 dark:text-zinc-800" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-24 pb-16 sm:px-6 print:pt-0 print:pb-8">
        {profile.available && (
          <p className="animate-pop-in inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to internships & opportunities
          </p>
        )}

        <h1 className="mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          Hi, I'm {profile.shortName}.
          <br />
          <span className="text-zinc-400 dark:text-zinc-500">I build </span>
          <span className="text-accent-600 print:hidden dark:text-accent-400">{role}</span>
          <span className="hidden text-accent-600 print:inline">{profile.roles[0]}</span>
          <span className="caret ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.1em] bg-accent-500 print:hidden" aria-hidden="true" />
        </h1>

        <p className="mt-6 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">{profile.tagline}</p>

        <p className="mt-6 hidden text-sm text-zinc-700 print:block">
          {[profile.email, profile.location, ...Object.values(profile.socials).filter(Boolean).map(displayUrl)].join('  ·  ')}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3 print:hidden">
          <Magnetic href="#projects" className={buttonPrimary}>
            View projects
            <Icon name="arrowDown" />
          </Magnetic>
          <Magnetic href={profile.resume} download={profile.resumeDownloadName} className={buttonSecondary}>
            <Icon name="download" />
            Download resume
          </Magnetic>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="ml-1 rounded-full p-3 text-zinc-500 transition hover:-translate-y-0.5 hover:text-zinc-950 dark:hover:text-white"
          >
            <BrandIcon name="github" />
          </a>
          {profile.socials.linkedin && (
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full p-3 text-zinc-500 transition hover:-translate-y-0.5 hover:text-zinc-950 dark:hover:text-white"
            >
              <BrandIcon name="linkedin" />
            </a>
          )}
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-widest text-zinc-400 uppercase hover:text-zinc-900 sm:flex print:hidden dark:hover:text-white"
      >
        Scroll
        <span className="h-10 w-px animate-pulse bg-current" />
      </a>
    </section>
  )
}
