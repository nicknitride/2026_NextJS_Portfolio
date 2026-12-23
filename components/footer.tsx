'use client'

import { portfolioContent } from '@/lib/portfolio-content'

export default function Footer() {
  const { contact } = portfolioContent
  const isContactEnabled = process.env.NEXT_PUBLIC_CONTACT_ENABLED === 'true'

  return (
    <footer id={isContactEnabled ? undefined : 'contact'} className="border-t border-border px-6 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">{contact.footer}</p>
          <a
            href="#hero"
            className="rounded text-muted-foreground transition-colors hover:text-[var(--signal)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {contact.footerMessage}
          </a>
        </div>
      </div>
    </footer>
  )
}
