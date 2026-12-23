'use client'

import { portfolioContent } from '@/lib/portfolio-content'

export default function Experience() {
  const { experience } = portfolioContent

  return (
    <section id="experience" aria-labelledby="experience-title" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <p className="section-kicker mb-3">{experience.eyebrow}</p>
        <h2 id="experience-title" className="mb-12 text-4xl font-bold tracking-tight sm:text-5xl">
          {experience.title}
        </h2>

        <div className="space-y-12">
          {experience.entries.map((exp, idx) => (
            <article key={`${exp.company}-${exp.role}`} className="relative pl-8 sm:pl-10">
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 size-3 rounded-full border-2 border-background bg-[var(--signal)]"
              />
              {idx !== experience.entries.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute left-[5px] top-6 h-[calc(100%+2.5rem)] w-px bg-border"
                />
              )}

              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-foreground">{exp.role}</h3>
                <div className="flex flex-col text-sm text-muted-foreground sm:flex-row sm:items-center sm:gap-3">
                  <span className="font-medium text-foreground/90">{exp.company}</span>
                  <span className="hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-xs">{exp.period}</span>
                </div>
                <ul className="mt-4 space-y-2">
                  {exp.accomplishments.map((acc) => (
                    <li key={acc} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span aria-hidden="true" className="mt-1 shrink-0 text-[var(--signal)]">
                        /
                      </span>
                      <span>{acc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
