import { useState } from 'react'
import { certificates } from '../data/portfolio'
import Modal from './Modal'
import { Cover, Icon, Reveal, Section } from './ui'

export default function Certificates() {
  const [selected, setSelected] = useState(null)
  const close = () => setSelected(null)

  return (
    <Section id="certificates" index="04" title="Certificates" intro="Courses and credentials I've earned along the way.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4 print:gap-3">
        {certificates.map((cert, i) => (
          <Reveal key={i} delay={(i % 4) * 80} className="h-full">
            <button
              onClick={() => setSelected(cert)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-zinc-200 text-left transition hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-900/5 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:shadow-black/30"
            >
              <div className="relative aspect-[1400/1082] overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                <Cover
                  src={cert.image}
                  alt={cert.title}
                  label=""
                  seed={i + 2}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 rounded-full bg-white/90 p-2 text-zinc-700 opacity-0 shadow-sm transition group-hover:opacity-100 dark:bg-zinc-950/80 dark:text-zinc-300">
                  <Icon name="expand" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-semibold">{cert.title}</h3>
                <p className="text-sm text-zinc-500">{cert.issuer}</p>
                <p className="mt-auto pt-3 font-mono text-xs text-zinc-400">{cert.date}</p>
              </div>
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
                {selected.note && (
                  <p className="mt-1 text-sm text-accent-600 dark:text-accent-400">{selected.note}</p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {selected.file && (
                  <a
                    href={selected.file}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold hover:border-zinc-900 dark:border-zinc-700 dark:hover:border-zinc-300"
                  >
                    <Icon name="file" /> View PDF
                  </a>
                )}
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
            </div>
          </>
        )}
      </Modal>
    </Section>
  )
}
