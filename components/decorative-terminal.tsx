import { portfolioContent } from '@/lib/portfolio-content'

type Terminal = typeof portfolioContent.hero.terminal

const toneClasses = {
  default: 'text-foreground',
  muted: 'text-muted-foreground',
  accent: 'text-[var(--terminal-keyword)]',
  success: 'text-[var(--signal)]',
} as const

export default function DecorativeTerminal({ terminal }: { terminal: Terminal }) {
  return (
    <aside
      aria-hidden="true"
      className="terminal-window w-full max-w-[32rem] overflow-hidden rounded-xl border border-border bg-card shadow-lg shadow-black/15"
    >
      <div className="flex items-center gap-2 border-b border-border bg-secondary/70 px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-400/80" />
        <span className="size-2.5 rounded-full bg-amber-300/80" />
        <span className="size-2.5 rounded-full bg-[var(--signal)]/80" />
        <span className="min-w-0 truncate pl-2 font-mono text-[10px] text-muted-foreground">
          {terminal.windowTitle}
        </span>
      </div>
      <div className="space-y-4 p-4 font-mono text-[0.6875rem] leading-relaxed sm:p-5 sm:text-xs">
        {terminal.entries.map((entry) => (
          <div key={entry.command}>
            <p className="break-words text-foreground">
              <span className="mr-2 text-[var(--terminal-keyword)]">{terminal.prompt}</span>
              {entry.commandTokens.map((token, tokenIndex) => (
                <span key={`${token.text}-${tokenIndex}`} className={toneClasses[token.tone]}>
                  {token.text}
                </span>
              ))}
            </p>
            <div className="break-words pl-4 text-muted-foreground">
              {entry.output.map((line, lineIndex) => (
                <p key={`${entry.command}-${lineIndex}`}>
                  {line.map((token, tokenIndex) => (
                    <span key={`${token.text}-${tokenIndex}`} className={toneClasses[token.tone]}>
                      {token.text}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}
