# Implementation Plan — Supreme Court Grade Advocate Portfolio

## Architecture Decisions
- **Framework**: Next.js 14 App Router + strict TypeScript for deterministic component behavior.
- **Design system**: Tailwind tokens enforce the "Modern Vault" palette and typography hierarchy.
- **Section stack**:
  - `HeroSection` (sticky scrollytelling canvas for sequence-1)
  - `ValueSection` (horizontal clip-mask reveals and restrained gold accents)
  - `MethodologySection` (sticky sequence-2 transformation with legal-tech narrative)
  - `ContactSection` (ceremonial pillar video + CTA)

## Scroll Handling Logic
- Lenis runs through a single RAF loop (`useLenis`) for non-intrusive smooth scrolling.
- Section progress is computed by `useSectionProgress` from element geometry and clamped to `0..1`.
- IntersectionObserver gates updates to active sections, reducing unnecessary work outside viewport.

## Canvas Sequence Strategy
- `ScrollSequenceCanvas` is reusable for both sequence assets.
- Features:
  - zero-padded frame path mapping (`/sequence-X/0001.jpg`)
  - eager loading for leading frames to avoid first-scroll blank states
  - DPR-aware canvas scaling and resize invalidation
  - imperative draw pipeline with frame de-duplication (`lastFrameRef`)

## Performance Approach
- Passive `scroll` listeners + RAF scheduling.
- Frame drawing is isolated from React layout updates.
- Canvas clears and draws a single frame only when computed frame index changes.
- Motion effects are limited to copy transitions and viewport entry points.

## Optimization Strategy
- Keep section composition shallow and sticky to maintain cinematic continuity without DOM bloat.
- Use gradient overlays and static typography rather than high-frequency style mutation.
- Clamp all progress math to maintain stable sequence mapping.

## TestSprite MCP Integration
- `testsprite.config.json` includes:
  - scroll-linked frame consistency assertions
  - mobile 60fps baseline and dropped-frame checks
  - memory boundary assertion
- Build should be considered failing on: heavy scroll, canvas lag, sub-60 mobile fps.

## Deployment Notes
- Optimized for Vercel default Next.js pipeline.
- Assets expected at:
  - `/public/sequence-1/*.jpg`
  - `/public/sequence-2/*.jpg`
  - `/public/pillar-loop.mp4`
