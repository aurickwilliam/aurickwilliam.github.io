import { about, profile } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function About() {
  return (
    <Section id="about" index="01" title="About" intro="A developer who likes shipping things people actually use.">
      <div className="grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16 print:grid-cols-[16rem_minmax(0,1fr)] print:gap-10">
        <Reveal className="group relative mx-auto w-full max-w-xs md:mx-0">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-accent-500 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={profile.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-zinc-200 to-zinc-100 text-6xl font-extrabold text-zinc-400 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-600">
                {profile.initials}
              </div>
            )}
          </div>
        </Reveal>

        <div>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} as="p" delay={i * 100} className="mb-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {p}
            </Reveal>
          ))}

          <dl className="mt-10 grid grid-cols-2 print:mt-6 print:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800">
            {about.facts.map((fact, i) => (
              <Reveal
                key={fact.label}
                delay={150 + i * 80}
                className="bg-white p-5 transition-colors hover:bg-zinc-50 dark:bg-zinc-950 dark:hover:bg-zinc-900"
              >
                <dt className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">{fact.label}</dt>
                <dd className="mt-1 font-semibold">{fact.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
