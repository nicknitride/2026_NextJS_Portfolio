# DESIGN.md

## Product
Personal portfolio for Nicholo Pardines, Software Engineer (Spring Boot, React, security-minded systems) at GCash. Audience: hiring managers and senior engineers. Goal: prove reliability and judgment, not "AI polish".

## Personality
Precise, grounded, quietly confident. Prefer evidence over slogans. No hype, no emoji in UI chrome.

## Design Read
Reading this as: engineer portfolio for technical hiring managers, Tokyo Night console language, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Dial
ENERGY 2 / RHYTHM 2 / MOTION 1

## Palette (2 cores + 1 accent)
Tokyo Night Night variant. Hierarchy: paper CTA + blue signal (Option 1 structure).

- Core base: `#1a1b26` (page ground)
- Core surface: `#24283b` / deeper `#16161e` / border `#3b4261`
- Core text: `#c0caf5` / muted `#a9b1d6` (comment-level `#565f89` only for tertiary chrome)
- Accent (one deliberate): `#7aa2f7` (signal / Tokyo blue) — kickers, active nav underline, success marks only
- Paper CTA: `#c0caf5` fill on `#1a1b26` text (primary button; not the signal)
- Terminal keywords only: `#7dcfff` (cyan) — decorative terminal syntax, not page accent
- Atmosphere washes: blue top-right + cyan bottom-left (no green)
- Forbidden as brand: violet/purple gradients, neon orbs, rainbow accents, CRT scanlines, green `#9ece6a` as brand

## Typography
- Display: "Avenir Next" / `ui-rounded` stack already in `--display-font` — rounded geometric for name/headlines (reason: soften the dark console without becoming Inter)
- Body: IBM Plex Sans (reason: readable long-form; not Inter/Geist)
- Mono: IBM Plex Mono for nav kickers and terminal only
- Never: Inter, Geist, Space Grotesk, JetBrains Mono as the default aesthetic

## Identity motif
Monospace "signal" kicker (`section-kicker` + blue underline). One gesture sitewide. NP mark stays flat (border + fill), no glow. Decorative terminal is the single hero visual motif (`aria-hidden`); nowhere else.

## Surfaces & dose caps
- Glass: header only (1 element). No glass on cards/sections.
- Shadow: header elevation only.
- Radius: 0.5–0.875rem; no pills except focus rings if needed.
- Background: Tokyo Night ground + film grain + soft vignette + quiet blue/cyan atmospheric wash behind hero — not multi-orb purple, not scanlines.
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
- Keep: scroll-spy nav underline, content in `lib/portfolio-content.ts`, decorative terminal as single hero motif
- Drop: green `#9ece6a` / teal `#2dd4bf` as brand, violet `#8b5cf6` as primary/accent, `.gradient-blob` loops, purple radials, CRT scanlines, Inter on body, hero grid
