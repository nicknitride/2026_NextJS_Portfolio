import Image from 'next/image'
import { portfolioContent } from '@/lib/portfolio-content'

export default function Certifications() {
  const { certifications } = portfolioContent

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <p className="section-kicker mb-3">{certifications.eyebrow}</p>
        <h2 id="certifications-title" className="mb-12 text-4xl font-bold tracking-tight sm:text-5xl">
          {certifications.title}
        </h2>
        <ul className="divide-y divide-border border-y border-border">
          {certifications.entries.map((certification) => (
            <li key={certification.name} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-4">
                {certification.badgeImage ? (
                  <Image
                    src={certification.badgeImage}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 shrink-0 object-contain"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-lg border border-border bg-secondary font-mono text-[0.65rem] font-bold tracking-wide text-accent"
                  >
                    {certification.mark}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="mb-1 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[var(--signal)]">
                    {certifications.credentialEyebrow}
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">{certification.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {[certification.issuer, certification.issuedAt].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </div>
              {certification.credentialUrl && (
                <a
                  href={certification.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--signal)] transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {certifications.credentialLabel.replace('{name}', certification.name)}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
