import { useState } from 'react'
import { profile } from '../data/portfolio'
import { useActiveSection, useScrollProgress, useTheme } from '../hooks'
import { Icon } from './ui'

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]
const sectionIds = ['home', ...navLinks.map((l) => l.id)]

export default function Navbar({ isProjectPage = false }) {
  const activeSection = useActiveSection(sectionIds)
  const active = isProjectPage ? 'projects' : activeSection
  const { progress, scrolled } = useScrollProgress()
  const [dark, toggleTheme] = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 print:hidden ${
        scrolled || open
          ? 'border-b border-zinc-200/70 bg-white/75 backdrop-blur-lg dark:border-zinc-800/70 dark:bg-zinc-950/75'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2 font-bold tracking-tight"
          aria-label="Back to top"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-zinc-900 text-xs text-white transition-colors group-hover:bg-accent-600 dark:bg-white dark:text-zinc-900 dark:group-hover:bg-accent-400">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.shortName}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  active === link.id
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent-500 transition-transform duration-300 ${
                    active === link.id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-full p-2.5 text-zinc-600 transition hover:rotate-12 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            <Icon name={dark ? 'sun' : 'moon'} className="h-5 w-5" />
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-full p-2.5 text-zinc-600 hover:bg-zinc-100 md:hidden dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {open && (
        <ul className="animate-fade-in border-t border-zinc-200 px-4 py-3 md:hidden dark:border-zinc-800">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-3 text-base font-medium ${
                  active === link.id
                    ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-900 dark:text-white'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      <div
        className="absolute bottom-0 left-0 h-0.5 bg-accent-500"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />
    </header>
  )
}
