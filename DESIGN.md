# DESIGN.md

## Product
Personal portfolio for Nicholo Pardines, Software Engineer (Spring Boot, React, security-minded systems) at GCash. Audience: hiring managers and senior engineers. Goal: prove reliability and judgment, not "AI polish".

## Personality
Precise, grounded, quietly confident. Prefer evidence over slogans. No hype, no emoji in UI chrome.

## Design Read
Reading this as: engineer portfolio for technical hiring managers, in a dark systems-console language, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Dial
ENERGY 2 / RHYTHM 2 / MOTION 1

## Palette (2 cores + 1 accent)
- Core base: `#0b1020` (page ground)
- Core surface: `#121a2b` / border `#26324a`
- Core text: `#f4f7fb` / muted `#a8b3c7`
- Accent (one deliberate): `#2dd4bf` (signal / teal) — CTAs, active nav underline, section kickers only
- Forbidden as brand: violet/purple gradients, neon orbs, rainbow accents

## Typography
- Display: "Avenir Next" / `ui-rounded` stack already in `--display-font` — rounded geometric for name/headlines (reason: soften the dark console without becoming Inter)
- Body: IBM Plex Sans (reason: readable long-form; not Inter/Geist)
- Mono: IBM Plex Mono for nav kickers and terminal only
- Never: Inter, Geist, Space Grotesk, JetBrains Mono as the default aesthetic

## Identity motif
Monospace "signal" kicker (`section-kicker` + teal underline). One gesture sitewide. NP mark stays flat (border + fill), no glow. Decorative terminal is the single hero visual motif (`aria-hidden`); nowhere else.

## Surfaces & dose caps
- Glass: header only (1 element). No glass on cards/sections.
- Shadow: header elevation only.
- Radius: 0.5–0.875rem; no pills except focus rings if needed.
- Background: solid dark + very light noise + a single soft teal radial behind hero — not multi-orb purple.
- Hero grid: removed (not tied to systems-map motif).

## Section rhythm (RHYTHM 2)
- Hero: asymmetric text + terminal visual
- Experience / certifications: timeline and compact credential rows (not identical card grids)
- Projects: featured full-width media-led first; supporting projects simpler
- Skills: compact mono chips / definition groups — not icon cards

## Motion (MOTION 1)
Hover/focus only. No infinite float/pulse. Respect `prefers-reduced-motion`.

## Copy voice
Short, concrete. Role and stack in plain language. No "Unlock", "seamless", "cutting-edge". No em dashes in UI copy.

## Explicit keep / drop from prior code
- Keep: `--signal` teal, dark ground `#0b1020`, scroll-spy nav underline, content in `lib/portfolio-content.ts`
- Drop: violet `#8b5cf6` as primary/accent, `.gradient-blob` loops, purple radials, Inter on body, hero grid
- Terminal: keep only as the single hero identity motif
