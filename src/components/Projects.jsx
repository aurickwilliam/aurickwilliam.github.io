import { useRef, useState } from 'react'
import { projects } from '../data/portfolio'
import { prefersReducedMotion } from '../hooks'
import Modal from './Modal'
import { Chip, Cover, Icon, Reveal, Section, displayUrl } from './ui'

const categories = ['All', ...new Set(projects.map((p) => p.category))]

function ProjectCard({ project, seed, onOpen }) {
  const ref = useRef(null)

  // Subtle 3D tilt that follows the cursor.
  const onMove = (e) => {
    if (prefersReducedMotion()) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-4px)`
  }
  const onLeave = () => {
    ref.current.style.transform = ''
  }

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-[transform,box-shadow,border-color] duration-200 ease-out hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700 dark:hover:shadow-black/40"
    >
      <button
        onClick={onOpen}
        // Placeholder covers only repeat the title, so they are dropped on paper.
        className={`relative aspect-[16/10] overflow-hidden text-left focus-visible:outline-none print:aspect-[5/2] ${
          project.image ? '' : 'print:hidden'
        }`}
        aria-label={`Open details for ${project.title}`}
      >
        <Cover
          src={project.image}
          alt={project.title}
          label={project.title}
          seed={seed}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-zinc-700 uppercase backdrop-blur dark:bg-zinc-950/80 dark:text-zinc-300">
          {project.category}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5 print:p-4">
        <p className="mb-1 hidden font-mono text-[10px] tracking-wider text-accent-600 uppercase print:block">
          {project.category}
        </p>
        <h3 className="text-lg font-semibold tracking-tight">
          <button onClick={onOpen} className="text-left after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </button>
        </h3>
        {project.award && (
          <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
            ★ {project.award}
          </p>
        )}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
        <div className="mt-4 hidden space-y-0.5 font-mono text-[10px] break-all text-zinc-600 print:block">
          {project.live && <p>Live: {displayUrl(project.live)}</p>}
          {project.repo && <p>Code: {displayUrl(project.repo)}</p>}
        </div>
        <div className="relative z-10 mt-5 flex items-center gap-4 text-sm font-medium print:hidden">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-accent-600 hover:underline dark:text-accent-400"
            >
              Live demo <Icon name="arrowUpRight" />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-zinc-600 hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-white"
            >
              Source <Icon name="arrowUpRight" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const close = () => setSelected(null)

  return (
    <Section id="projects" index="03" title="Projects" intro="Selected work, from school systems to shipped web apps.">
      <Reveal className="mb-8 flex flex-wrap gap-2 print:hidden" role="tablist" aria-label="Filter projects">
        {categories.map((c) => {
          const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length
          return (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === c
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                  : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
              }`}
            >
              {c}
              <span className="ml-1.5 font-mono text-xs opacity-60">{count}</span>
            </button>
          )
        })}
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-4 print:gap-3">
        {shown.map((project, i) => (
          <Reveal key={`${filter}-${project.title}`} delay={(i % 3) * 80} className="h-full">
            <ProjectCard
              project={project}
              seed={projects.indexOf(project)}
              onOpen={() => setSelected(project)}
            />
          </Reveal>
        ))}
      </div>

      <Modal open={!!selected} onClose={close} label={selected?.title}>
        {selected && (
          <>
            <div className="aspect-[16/9] overflow-hidden">
              <Cover
                src={selected.image}
                alt={selected.title}
                label={selected.title}
                seed={projects.indexOf(selected)}
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs tracking-widest text-accent-600 uppercase dark:text-accent-400">
                {selected.category}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">{selected.title}</h3>
              {selected.award && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
                  ★ {selected.award}
                </p>
              )}
              <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">{selected.details}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {selected.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {selected.live && (
                  <a
                    href={selected.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-600 dark:bg-white dark:text-zinc-900 dark:hover:bg-accent-400"
                  >
                    Visit live site <Icon name="arrowUpRight" />
                  </a>
                )}
                {selected.repo && (
                  <a
                    href={selected.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold hover:border-zinc-900 dark:border-zinc-700 dark:hover:border-zinc-300"
                  >
                    View source <Icon name="arrowUpRight" />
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
