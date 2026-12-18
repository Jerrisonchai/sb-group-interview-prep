# DESIGN.md — SB Group Interview Prep

## Purpose
A private, single-user interview-briefing web app. Prioritizes **readability at a glance** (last-minute review on a phone) over decorative flair. Calm, professional, "you've got this" energy — not flashy.

## Design System (consistent with Jerrison's portfolio)

### Typography
- **Display / headings:** Montserrat (bold, 700–800)
- **Body:** Inter (400–500)
- **Mono / numbers:** JetBrains Mono (for metrics, facts, years)
- Scale via `clamp()` for fluid mobile→desktop.

### Color Palette
| Token | Value | Use |
|-------|-------|-----|
| `--bg` | `#0A0A0A` | base background |
| `--surface` | `#1A1A2E` | cards / panels |
| `--surface-2` | `#16213E` | elevated panels |
| `--accent` | `#E52521` | primary accent (Mario-red tie-in / brand energy) |
| `--accent-2` | `#3B82F6` | secondary (links, "AI" cues) |
| `--success` | `#10B981` | wins / strengths |
| `--warn` | `#F59E0B` | gaps / watch-outs |
| `--text` | `#F5F5F5` | primary text |
| `--muted` | `#9CA3AF` | secondary text |

### Layout
- Single-page, **tabbed sections** (Company / Role & Fit / Q&A / STAR / 90-Day / Cheat Sheet).
- Max content width ~720px, centered, generous whitespace.
- Mobile-first: bottom-nav or top pill tabs (consistent with prior builds).

### Components
- **Cards** — rounded 14px, subtle border `#262626`, surface bg.
- **Fact rows** — label (muted mono) + value (white).
- **Q&A cards** — flip interaction (framer-motion) for active recall.
- **Badges** — small pills for "strength" (green) / "gap" (amber) / "key fact" (accent).
- **Timeline** — vertical line for company history.

### Motion (framer-motion only)
- Subtle `fadeUp` on section reveal (`[data-reveal]` + IntersectionObserver pattern).
- Flip cards for Q&A practice.
- No auto-playing / heavy animation — this is a study tool, not a showreel.
- Respect `prefers-reduced-motion`.

### Responsiveness
- `min-width: 0` on all flex items (avoid the flexbox overflow bug seen previously).
- Test at 390px (iPhone) + 360px (Android) + 768px (tablet) — zero horizontal overflow.

### Accessibility
- Sufficient contrast (text on dark bg), keyboard-flippable cards, semantic headings.

## Reference
- Live portfolio aesthetic: dark navy + Inter/Montserrat + framer-motion (consistent feel, private purpose).
