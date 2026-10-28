import { useEffect, useState } from 'react'
import { profile, timeline } from '../data/portfolio'
import { Icon, Magnetic, Reveal, Section, buttonPrimary, buttonSecondary, displayUrl } from './ui'

// Checks the resume PDF actually exists so we can show a placeholder until it's added.
function useFileExists(url) {
  const [exists, setExists] = useState(null)
  useEffect(() => {
    let cancelled = false
    fetch(url, { method: 'HEAD' })
      .then((r) => !cancelled && setExists(r.ok && (r.headers.get('content-type') || '').includes('pdf')))
      .catch(() => !cancelled && setExists(false))
    return () => {
      cancelled = true
    }
  }, [url])
  return exists
}

export default function Resume() {
  const hasResume = useFileExists(profile.resume)

  return (
    <Section id="resume" index="05" title="Resume" intro="The one-page version, ready to download.">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] print:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] print:gap-8">
        <Reveal className="self-start overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 print:break-inside-avoid dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
            <span className="flex items-center gap-2 font-mono text-xs text-zinc-500">
              <Icon name="file" />
              {profile.resume.split('/').pop()}
            </span>
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
          </div>
          {profile.resumePreview && (
            <img src={profile.resumePreview} alt="Resume" className="hidden w-full bg-white print:block" />
          )}
          {hasResume ? (
            <iframe
              src={`${profile.resume}#toolbar=0&navpanes=0&view=FitH`}
              title="Resume preview"
              className="h-[70vh] max-h-[720px] w-full bg-white print:hidden"
            />
          ) : (
            <div className="flex h-[420px] flex-col items-center justify-center gap-3 p-8 text-center">
              <Icon name="file" className="h-10 w-10 text-zinc-300 dark:text-zinc-700" />
              <p className="font-semibold">Resume preview</p>
              <p className="max-w-xs text-sm text-zinc-500">
                {hasResume === null ? 'Loading…' : 'Add resume.pdf to the public folder and it will appear here.'}
              </p>
            </div>
          )}
        </Reveal>

        <div>
          <Reveal className="flex flex-wrap gap-3 print:hidden">
            <Magnetic href={profile.resume} download={profile.resumeDownloadName} className={buttonPrimary}>
              <Icon name="download" />
              Download PDF
            </Magnetic>
            <Magnetic href={profile.resume} target="_blank" rel="noreferrer" className={buttonSecondary}>
              Open in new tab
              <Icon name="arrowUpRight" />
            </Magnetic>
          </Reveal>

          <ol className="relative mt-12 print:mt-0 border-l border-zinc-200 dark:border-zinc-800">
            {timeline.map((item, i) => (
              <Reveal as="li" key={i} delay={i * 100} className="group relative mb-10 pl-6 last:mb-0 print:mb-5">
                <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-white bg-zinc-300 transition-colors group-hover:bg-accent-500 dark:border-zinc-950 dark:bg-zinc-700" />
                <p className="font-mono text-xs text-zinc-500">{item.period}</p>
                <h3 className="mt-1 font-semibold">{item.title}</h3>
                <p className="text-sm text-accent-600 dark:text-accent-400">{item.place}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.description}</p>
              </Reveal>
            ))}
          </ol>

          {/* The Contact section is hidden in print, so its details close out this page. */}
          <div className="mt-6 hidden rounded-2xl border border-zinc-200 p-5 print:block">
            <p className="text-lg font-bold tracking-tight">
              Let's build something <span className="text-accent-600">together.</span>
            </p>
            <p className="mt-1 text-sm text-zinc-600">Open to internships, junior roles, and freelance projects.</p>
            <p className="mt-3 text-sm font-medium">
              {[profile.email, ...Object.values(profile.socials).filter(Boolean).map(displayUrl)].join('  ·  ')}
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
