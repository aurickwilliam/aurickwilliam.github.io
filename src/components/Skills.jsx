import { useState } from 'react'
import { skills } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function Skills() {
  const [hovered, setHovered] = useState(null)

  return (
    <Section id="skills" index="02" title="Skills" intro="The tools I reach for, and the ones I'm still sharpening.">
      <div className="grid gap-6 md:grid-cols-3 print:grid-cols-3 print:gap-4">
        {skills.map((group, gi) => (
          <Reveal
            key={group.group}
            delay={gi * 100}
            className="rounded-2xl border border-zinc-200 p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
          >
            <h3 className="flex items-baseline justify-between font-semibold">
              {group.group}
              <span className="font-mono text-xs font-normal text-zinc-400">
                {String(group.items.length).padStart(2, '0')}
              </span>
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2" onMouseLeave={() => setHovered(null)}>
              {group.items.map((skill) => (
                <li
                  key={skill}
                  onMouseEnter={() => setHovered(skill)}
                  className={`cursor-default rounded-full border px-3 py-1.5 text-sm font-medium transition duration-200 ${
                    hovered === skill
                      ? '-translate-y-0.5 border-accent-500 bg-accent-50 text-accent-700 shadow-sm dark:bg-accent-500/10 dark:text-accent-300'
                      : hovered
                        ? 'border-zinc-200 text-zinc-400 dark:border-zinc-800 dark:text-zinc-600'
                        : 'border-zinc-200 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
