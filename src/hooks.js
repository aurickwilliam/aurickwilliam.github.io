import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {}
  }, [dark])

  return [dark, () => setDark((d) => !d)]
}

// Returns the id of the section currently in the middle of the viewport.
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])

  return active
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
      setScrolled(window.scrollY > 16)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return { progress, scrolled }
}

// Cycles through words with a typing / deleting effect.
export function useTypewriter(words, { typeMs = 70, deleteMs = 40, holdMs = 1600 } = {}) {
  const [text, setText] = useState(prefersReducedMotion() ? words[0] : '')
  const state = useRef({ word: 0, deleting: false })

  useEffect(() => {
    if (prefersReducedMotion()) return
    const { word, deleting } = state.current
    const full = words[word]
    let delay = deleting ? deleteMs : typeMs

    if (!deleting && text === full) {
      delay = holdMs
    } else if (deleting && text === '') {
      delay = 300
    }

    const t = setTimeout(() => {
      if (!deleting && text === full) {
        state.current.deleting = true
        setText(full.slice(0, -1))
      } else if (deleting && text === '') {
        state.current = { word: (word + 1) % words.length, deleting: false }
        setText(words[(word + 1) % words.length].slice(0, 1))
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1))
      }
    }, delay)
    return () => clearTimeout(t)
  }, [text, words, typeMs, deleteMs, holdMs])

  return text
}

// Locks page scroll and closes on Escape while a modal is open.
export function useModal(open, onClose) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])
}
