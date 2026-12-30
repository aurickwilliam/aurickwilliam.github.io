import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../hooks'

// Fades and slides children up the first time they scroll into view.
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...props }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  )
}

export function Section({ id, index, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32 print:py-3 ${className}`}>
      <Reveal className="mb-12 md:mb-16 print:mb-4 print:break-inside-avoid print:break-after-avoid">
        <p className="font-mono text-xs tracking-widest text-accent-600 uppercase dark:text-accent-400">
          {/* Print regroups sections, so the numbering would read out of order there. */}
          <span className="print:hidden">{index} / </span>
          {title}
        </p>
        {intro && (
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl print:mt-1 print:max-w-none print:text-3xl">
            {intro}
          </h2>
        )}
      </Reveal>
      {children}
    </section>
  )
}

// Button that drifts slightly toward the cursor.
export function Magnetic({ as: Tag = 'a', strength = 0.25, className = '', children, ...props }) {
  const ref = useRef(null)

  const onMove = (e) => {
    if (prefersReducedMotion()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * strength
    const y = (e.clientY - (r.top + r.height / 2)) * strength
    el.style.transform = `translate(${x}px, ${y}px)`
  }
  const onLeave = () => {
    ref.current.style.transform = ''
  }

  return (
    <Tag
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-flex items-center justify-center gap-2 transition-transform duration-200 ease-out ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}

export const buttonPrimary =
  'rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-accent-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:bg-white dark:text-zinc-900 dark:hover:bg-accent-400'

export const buttonSecondary =
  'rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold hover:border-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:border-zinc-700 dark:hover:border-zinc-300'

// "https://github.com/x/" -> "github.com/x", for printed links.
export const displayUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export function Chip({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 ${className}`}
    >
      {children}
    </span>
  )
}

// Gradient cover used when a project or certificate has no image yet.
const gradients = [
  'from-indigo-500 to-sky-400',
  'from-emerald-500 to-teal-400',
  'from-rose-500 to-orange-400',
  'from-violet-500 to-fuchsia-400',
  'from-amber-500 to-yellow-300',
  'from-cyan-500 to-blue-500',
]

export function Cover({ src, alt, label, seed = 0, className = '' }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  }
  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-linear-to-br ${gradients[seed % gradients.length]} ${className}`}
    >
      <span className="px-4 text-center text-2xl font-extrabold tracking-tight text-white/90 drop-shadow-sm">
        {label}
      </span>
    </div>
  )
}

const iconPaths = {
  github:
    'M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z',
  linkedin:
    'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
}

export function BrandIcon({ name, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={iconPaths[name]} />
    </svg>
  )
}

// Small stroke icons.
const strokePaths = {
  arrowUpRight: 'M7 17 17 7M8 7h9v9',
  arrowDown: 'M12 5v14m-6-6 6 6 6-6',
  arrowUp: 'M12 19V5m-6 6 6-6 6 6',
  arrowLeft: 'M19 12H5m6 6-6-6 6-6',
  arrowRight: 'M5 12h14m-6-6 6 6-6 6',
  download: 'M12 4v11m-5-5 5 5 5-5M5 20h14',
  close: 'M6 6l12 12M18 6 6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  sun: 'M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.14 14.14-1.41-1.41M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  check: 'm5 12 5 5 9-10',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  file: 'M14 3H6v18h12V7l-4-4Zm0 0v4h4',
  expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
}

export function Icon({ name, className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={strokePaths[name]} />
    </svg>
  )
}
