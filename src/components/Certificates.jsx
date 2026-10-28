import { useState } from 'react'
import { certificates } from '../data/portfolio'
import Modal from './Modal'
import { Cover, Icon, Reveal, Section } from './ui'

export default function Certificates() {
  const [selected, setSelected] = useState(null)
  const close = () => setSelected(null)

  return (
    <Section id="certificates" index="04" title="Certificates" intro="Courses and credentials I've earned along the way.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, i) => (
          <Reveal key={i} delay={(i % 3) * 80}>
            <button
              onClick={() => setSelected(cert)}
              className="group flex w-full items-center gap-4 rounded-2xl border border-zinc-200 p-4 text-left transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-900/5 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:shadow-black/30"
            >
              <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                <Cover src={cert.image} alt={cert.title} label="" seed={i + 2} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold">{cert.title}</h3>
                <p className="truncate text-sm text-zinc-500">{cert.issuer}</p>
                <p className="mt-1 font-mono text-xs text-zinc-400">{cert.date}</p>
              </div>
              <Icon
                name="expand"
                className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:scale-110 group-hover:text-accent-500"
              />
            </button>
          </Reveal>
        ))}
      </div>

      <Modal open={!!selected} onClose={close} label={selected?.title} className="max-w-3xl">
        {selected && (
          <>
            <div className="aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-950">
              {selected.image ? (
                <img src={selected.image} alt={selected.title} className="h-full w-full object-contain" />
              ) : (
                <Cover label="Certificate image coming soon" seed={certificates.indexOf(selected) + 2} />
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <h3 className="text-xl font-bold tracking-tight">{selected.title}</h3>
                <p className="text-sm text-zinc-500">
                  {selected.issuer} · {selected.date}
                </p>
              </div>
              {selected.url && (
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-600 dark:bg-white dark:text-zinc-900 dark:hover:bg-accent-400"
                >
                  Verify credential <Icon name="arrowUpRight" />
                </a>
              )}
            </div>
          </>
        )}
      </Modal>
    </Section>
  )
}
