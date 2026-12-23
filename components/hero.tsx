'use client'

import { portfolioContent } from '@/lib/portfolio-content'
import DecorativeTerminal from '@/components/decorative-terminal'

export default function Hero() {
  const { hero, navigation, heroComponent } = portfolioContent

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-20">
      <div aria-hidden="true" className="hero-texture">
        <div className="hero-texture__vignette" />
        <div className="hero-texture__wash hero-texture__wash--cyan" />
        <div className="hero-texture__wash hero-texture__wash--blue" />
        <div className="hero-texture__grain" />
      </div>
      <div className="relative z-10 grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(22rem,0.8fr)] lg:gap-10 xl:gap-14">
        <div className="min-w-0 space-y-9">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-[var(--signal)]/40 bg-[var(--signal)]/10 font-mono text-sm font-bold text-[var(--signal)]">
                {heroComponent.monogram}
              </span>
              <p className="section-kicker">{hero.upperText}</p>
            </div>
            <h1 className="max-w-4xl text-5xl font-bold tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl">
              {hero.headlineBefore}
              <span className="text-[var(--signal)]">{hero.headlineAccent}</span>
              {hero.headlineAfter}
            </h1>
            <p className="max-w-2xl text-xl leading-relaxed text-muted-foreground text-balance sm:text-2xl">
              {hero.summary}
            </p>
            <p className="font-mono text-sm text-foreground/80">{hero.headingStart}</p>
          </div>

          <div className="flex flex-col gap-3 pt-3 sm:flex-row">
            <a
              href="#projects"
              className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {navigation.projects}
            </a>
            <a
              href={navigation.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card/60 px-6 py-3 font-semibold text-foreground transition-colors hover:border-[var(--signal)]/50 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {navigation.linkedin}
            </a>
          </div>

          <div className="grid gap-3 border-t border-border pt-7 text-sm sm:grid-cols-3">
            {hero.specialties.map((specialty) => (
              <div
                key={specialty}
                className="rounded-lg border border-border/80 bg-card/50 px-4 py-3 font-mono text-xs text-muted-foreground"
              >
                <span className="mr-2 text-[var(--signal)]">/</span>
                {specialty}
              </div>
            ))}
          </div>
        </div>
        <div className="hidden min-w-0 lg:block">
          <DecorativeTerminal terminal={hero.terminal} />
        </div>
      </div>
    </section>
  )
}
