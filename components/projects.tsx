'use client'

import Image from 'next/image'
import { portfolioContent } from '@/lib/portfolio-content'

const visualClasses: Record<string, string> = {
  atlas: 'from-teal-500/35 via-teal-800/25 to-slate-950',
  fitness: 'from-teal-400/25 via-slate-800/40 to-slate-950',
  health: 'from-cyan-500/25 via-slate-800/40 to-slate-950',
  travel: 'from-sky-500/20 via-slate-800/40 to-slate-950',
  deploy: 'from-teal-600/20 via-slate-800/40 to-slate-950',
}

export default function Projects() {
  const { projects } = portfolioContent
  const visible = projects.entries.filter((project) => !project.isHidden)
  const [featured, ...rest] = visible

  return (
    <section id="projects" aria-labelledby="projects-title" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker mb-3">{projects.eyebrow}</p>
        <h2 id="projects-title" className="mb-12 text-4xl font-bold tracking-tight sm:text-5xl">
          {projects.title}
        </h2>

        {featured && (
          <article className="mb-10 overflow-hidden rounded-xl border border-border bg-card">
            <div
              className={`relative min-h-56 overflow-hidden border-b border-border bg-gradient-to-br sm:min-h-72 ${visualClasses[featured.visual] || visualClasses.atlas}`}
            >
              {featured.image && (
                <Image
                  src={featured.image}
                  alt={`${featured.title} project preview`}
                  fill
                  sizes="(min-width: 1024px) 72rem, 100vw"
                  className="object-cover opacity-90"
                  unoptimized={typeof featured.image === 'object' && featured.image?.src?.endsWith('.gif')}
                  priority
                />
              )}
              <div className="absolute left-6 top-6 rounded-md border border-border/80 bg-background/80 px-3 py-2 font-mono text-xs text-foreground">
                {featured.category}
              </div>
              <div className="absolute bottom-6 right-6 grid size-14 place-items-center rounded-lg border border-border bg-background/85 font-mono text-sm font-bold text-accent">
                {featured.mark}
              </div>
            </div>

            <div className="grid gap-8 p-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:p-8">
              <div>
                <a
                  href={featured.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <h3 className="mb-3 text-2xl font-semibold text-foreground transition-colors hover:text-accent sm:text-3xl">
                    {featured.title}
                  </h3>
                </a>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{featured.description}</p>
                {featured.link && (
                  <a
                    href={featured.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--signal)] transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    {projects.bottomHighlight}
                  </a>
                )}
              </div>

              <div>
                {featured.highlights && featured.highlights.length > 0 && (
                  <div className="mb-6">
                    <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {projects.highlightsLabel}
                    </p>
                    <ul className="space-y-2 text-xs text-foreground/90">
                      {featured.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 leading-relaxed">
                          <span className="shrink-0 select-none text-accent">/</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {featured.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-secondary/50 px-2.5 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {rest.map((project) => (
              <article key={project.title} className="overflow-hidden rounded-xl border border-border bg-card">
                <div
                  className={`relative h-40 overflow-hidden border-b border-border bg-gradient-to-br ${visualClasses[project.visual] || visualClasses.atlas}`}
                >
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={`${project.title} project preview`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover opacity-85"
                      unoptimized={typeof project.image === 'object' && project.image?.src?.endsWith('.gif')}
                    />
                  )}
                  <div className="absolute left-4 top-4 rounded-md border border-border/80 bg-background/80 px-2.5 py-1.5 font-mono text-[0.65rem] text-foreground">
                    {project.category}
                  </div>
                  <div className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-md border border-border bg-background/85 font-mono text-xs font-bold text-accent">
                    {project.mark}
                  </div>
                </div>

                <div className="p-5">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors hover:text-accent">
                      {project.title}
                    </h3>
                  </a>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-secondary/50 px-2.5 py-1 font-mono text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--signal)] transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      {projects.bottomHighlight}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
