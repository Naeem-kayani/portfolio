# Implementation Plan

## Goal
Transform the portfolio into a **premium, cinematic, storytelling‑driven 3D experience** while preserving all real data (name, face, projects, stats, services). The narrative flow will be:

1. **Intro (Hero)** – cinematic entry with ambient background, dark‑to‑light toggle, and a clear tagline.
2. **Identity** – portrait with subtle 3D mask, tagline, and animation.
3. **Beliefs / Why** – a short “What I believe” section with a scrolling marquee of values.
4. **Expertise** – the upgraded **About** with 3D flip cards describing core qualities.
5. **Engineering Process** – a new “How I Build” section (previous **Skills**) with alternating 3‑D entry animations.
6. **Project Case Studies** – rewrite **Projects** to display each project as a **case study** (problem → solution → tech → outcome) using a split‑screen layout and scroll‑reveal.
7. **Client Experience** – the **Experience** section will become a timeline of internships & freelance work with animated cards.
8. **Services** – keep the current Services grid but add subtle 3‑D hover tilt and a background geometry layer that ties into the cinematic story.
9. **Contact** – final call‑to‑action with the updated **Contact** component (already modernised) and the **WhatsApp / ThemeToggle** buttons.
10. **Footer** – stays the same but uses the new light‑mode palette.

All sections will be wrapped in the **CinematicBackground** component which provides three depth layers (far/mid/near) that scroll at different speeds, giving a “movie‑like” feeling.

## Open Questions
> [!IMPORTANT] **Please confirm** the preferred wording for the new “What I Believe” section (e.g., a short paragraph or list of values). Also, specify if any additional real projects need to be added to `src/data/projects.js`.

## Proposed Changes
### Files Modified / Added
| Component | Change | File |
|-----------|--------|------|
| **ThemeToggle** | Z‑index, entrance animation, hover rotation | `src/components/ui/ThemeToggle.jsx` |
| **WhatsAppButton** | Z‑index, slide‑up entrance, hover lift | `src/components/ui/WhatsAppButton.jsx` |
| **index.css** | Full light‑mode redesign (warm cream/amber palette), updated gradients, orbs, profile‑photo mask, button styles | `src/index.css` |
| **Preloader** | Ambient glow, rotating rings, animated name, progress bar | `src/components/ui/Preloader.jsx` |
| **About** | 3‑D flip‑card qualities, heading rotate‑X reveal, tilt cards, updated stats animation | `src/components/sections/About.jsx` |
| **Skills** → **How I Build** | Alternating 3‑D entry, staggered side‑slide, tilt, updated icons | `src/components/sections/Skills.jsx` (renamed) |
| **Projects** | Convert each project to a **case‑study** layout (split‑screen image + description), scroll‑reveal with GSAP, maintain real data | `src/components/sections/Projects.jsx` |
| **Experience** | Timeline cards with 3‑D flip‑in and hover tilt | `src/components/sections/Experience.jsx` (modify) |
| **Services** | Add `tilt-card` class for subtle mouse‑track, ensure colors use CSS variables | `src/components/sections/Services.jsx` |
| **App.jsx** | Insert `CinematicBackground` as a fixed layer, ensure `useTilt` runs after preloader, keep existing structure | `src/App.jsx` |
| **CinematicBackground** | New component already added – no change |
| **useTilt** | Hook for 3‑D mouse‑track across all cards | `src/hooks/useTilt.js` |
| **SectionNavigator** | Updated colors for light mode (already using CSS vars) |
| **Data files** | No fabricated data – use existing `src/data/personal.js` and `src/data/projects.js` |

### Animation Details
- **GSAP ScrollTrigger** will drive all entrance animations, with `scrub` for smooth scroll based motion.
- **3‑D tilt** applied via `useTilt` on any element with class `.tilt-card`.
- **Flip‑cards** use CSS `transform-style: preserve‑3d` and rotateY on hover.
- **CinematicBackground** moves layers at different `scrub` speeds (far/mid/near) and includes rotating rings.
- **Mobile fallback**: use `matchMedia('(max-width: 768px)')` in `CinematicBackground` to disable heavy scroll scrub and reduce particle count.

## Verification Plan
1. Run `npm run build` and ensure no compilation errors.
2. Launch `npm run dev` and manually verify:
   - Light‑mode toggle updates every component (background, text, buttons, orbs).
   - All sections animate as described and remain responsive.
   - No broken links, images, or missing data.
   - Mobile view disables heavy GSAP scroll scrubbing but preserves layout and theme toggle.
3. Test accessibility:
   - Buttons have `aria-label`s, proper contrast (checked via Lighthouse).
   - Keyboard navigation works for the navigation bar and CTA buttons.
4. Verify that the portrait remains unchanged (same `profile_full.png`).

---
**User Review Required**
- Confirm the wording for the “What I Believe” paragraph.
- Approve the case‑study redesign for existing projects (PracSmart, PMA Doctor Directory, Customer Management Dashboard, Diagnostic Lab Management System).
- Approve the overall narrative flow order.

Once approved, I will proceed with the implementation.
