import { projects } from '../data/portfolio'
import { Chip, Cover, Icon, buttonPrimary, buttonSecondary } from './ui'

export default function ProjectDetail({ project, seed }) {
  const prevProject = projects[(seed - 1 + projects.length) % projects.length]
  const nextProject = projects[(seed + 1) % projects.length]
  const meta = [
    project.role && { label: 'Role', value: project.role },
    project.year && { label: 'Timeline', value: project.year },
    project.context && { label: 'Context', value: project.context },
  ].filter(Boolean)

  return (
    <article className="mx-auto max-w-4xl px-4 pt-28 pb-24 sm:px-6 md:pt-32">
      <a
        href="#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
      >
        <Icon name="arrowLeft" className="h-4 w-4" />
        Back to projects
      </a>

      {/* Thumbnail */}
      <div className="mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
        <Cover src={project.image} alt={project.title} label={project.title} seed={seed} />
      </div>

      {/* Header */}
      <div className="mt-8">
        <p className="font-mono text-xs tracking-widest text-accent-600 uppercase dark:text-accent-400">
          {project.category}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>

        {project.award && (
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
            ★ {project.award}
          </p>
        )}

        {/* 1. Quick Metadata Strip */}
        {meta.length > 0 && (
          <dl className="mt-6 grid grid-cols-1 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-zinc-800 dark:border-zinc-800">
            {meta.map((item) => (
              <div key={item.label} className="px-5 py-3.5">
                <dt className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Description */}
        <p className="mt-8 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          {project.details}
        </p>

        {/* 2. Problem & Goal */}
        {project.problem && (
          <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
            <h2 className="font-mono text-xs tracking-widest text-zinc-500 uppercase">
              Problem & Goal
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              {project.problem}
            </p>
          </div>
        )}

        {/* 3. Key Features / What I Built */}
        {project.features?.length > 0 && (
          <div className="mt-8">
            <h2 className="font-mono text-xs tracking-widest text-zinc-500 uppercase">
              Key Features & What I Built
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {project.features.map((feat) => (
                <li key={feat} className="flex gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack */}
        <div className="mt-8">
          <h2 className="font-mono text-xs tracking-widest text-zinc-500 uppercase">Tech Stack</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </div>

        {/* Links */}
        {(project.live || project.repo) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 ${buttonPrimary}`}
              >
                Visit live site <Icon name="arrowUpRight" />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 ${buttonSecondary}`}
              >
                View source <Icon name="arrowUpRight" />
              </a>
            )}
          </div>
        )}

        {/* 5. Screenshots / Gallery Grid */}
        {project.gallery?.length > 0 && (
          <div className="mt-12">
            <h2 className="font-mono text-xs tracking-widest text-zinc-500 uppercase">
              Screenshots
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {project.gallery.map((src, i) => (
                <div
                  key={src}
                  className="aspect-[16/10] overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${i + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. Prev / Next Project Footer */}
        {projects.length > 1 && (
          <nav
            aria-label="Project navigation"
            className="mt-14 grid gap-4 border-t border-zinc-200 pt-8 sm:grid-cols-2 dark:border-zinc-800"
          >
            <a
              href={`#/projects/${prevProject.slug}`}
              className="group rounded-2xl border border-zinc-200 p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                <Icon name="arrowLeft" className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                Previous project
              </span>
              <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-100">
                {prevProject.title}
              </p>
            </a>
            <a
              href={`#/projects/${nextProject.slug}`}
              className="group rounded-2xl border border-zinc-200 p-4 text-right transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
            >
              <span className="inline-flex items-center justify-end gap-1.5 font-mono text-xs text-zinc-500">
                Next project
                <Icon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-100">
                {nextProject.title}
              </p>
            </a>
          </nav>
        )}
      </div>
    </article>
  )
}
