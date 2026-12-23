'use client'

import { portfolioContent } from '@/lib/portfolio-content'

export default function Skills() {
  const { skills } = portfolioContent

  return (
    <section id="skills" aria-labelledby="skills-title" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <p className="section-kicker mb-3">{skills.eyebrow}</p>
        <h2 id="skills-title" className="mb-12 text-4xl font-bold tracking-tight sm:text-5xl">
          {skills.title}
        </h2>

        <dl className="space-y-8">
          {skills.categories.map((category) => (
            <div key={category.category} className="border-b border-border pb-8 last:border-b-0 last:pb-0">
              <dt className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {category.category}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border bg-secondary/40 px-3 py-1.5 font-mono text-sm text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
