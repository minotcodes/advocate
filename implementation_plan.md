# Implementation Plan — Supreme Court Grade Advocate Portfolio

## Architecture Decisions
- **Framework**: Next.js 14 App Router with TypeScript for strict typing and predictable component behavior.
- **Visual System**: Tailwind tokenized around a "Modern Vault" palette (`obsidian`, `marble`, `champagne`) with restrained accent usage.
- **Typography**: `Playfair Display` for institutional hierarchy and `Geist` for structured modern legibility.
- **Section Composition**:
  - `HeroSection`: scroll-mapped sequence-1 canvas in a sticky full-screen scrollytelling container.
  - `ValueSection`: measured reveal motion and gold micro-accents.
  - `MethodologySection`: sequence-2 canvas transformation aligned with legal-tech positioning.
  - `ContactSection`: ceremonial marble pillar loop with controlled gradient readability.

## Scroll Handling Logic
- Lenis initializes once in `app/page.tsx` and drives smooth, non-intrusive wheel/touch behavior.
- A single passive scroll listener updates `scrollY`; section-specific progress values are derived and clamped.
- Hero and methodology animation states are mapped to normalized progress (`0..1`) and passed into dedicated canvas sections.

## Canvas Sequence Strategy
- Reusable `ScrollSequenceCanvas` component handles:
  - frame path resolution (`/sequence-1/0001.jpg`, etc.)
  - eager loading of priority frames for fast startup
  - responsive canvas resizing with DPR-aware scaling
  - deterministic frame drawing without React rerender pressure
- Drawing is imperative and isolated from layout/typography concerns.

## Performance Approach
- Strictly passive scroll listener + RAF-driven Lenis loop.
- Canvas rendering avoids stateful frame-by-frame React updates.
- Sequence draw path includes aspect-fit logic to prevent expensive CSS transforms.
- Motion usage is selective and section bounded (`whileInView`, low-overhead transitions).

## Optimization Strategy
- Keep section hierarchy shallow and compositional.
- Prefer static text and gradient overlays over runtime style mutations.
- Use sticky sections for cinematic continuity without DOM inflation.
- Limit intersection-triggered reveals to meaningful copy blocks only.

## TestSprite MCP Integration
- Added `testsprite.config.json` with explicit scenarios:
  - scroll-linked consistency
  - mobile 60fps check
  - dropped-frame/memory constraints
- Build policy expectations documented via `failOn` markers for heavy scroll, canvas lag, and sub-60 mobile FPS.

## Deployment Notes
- Designed for Vercel deployment defaults with App Router.
- Assets are expected in `/public/sequence-1`, `/public/sequence-2`, and `/public/pillar-loop.mp4`.
