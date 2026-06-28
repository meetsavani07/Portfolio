# CONTEXT.md — Meet Savani Portfolio

---

## Project

This is Meet Savani's personal portfolio website.
The goal is to look like a premium freelance design studio — not a generic developer portfolio.
The design must be consistent across every page and every new component must follow this document exactly.

---

## Actual Design Style (as built)

**Dark Bento Minimalism with Editorial Typography.**

- Pure black surfaces (`#0A0A0A`, `#0f0f0f`, `#0B0B0B`) with off-white text (`#E1E1E1`, never pure `#FFFFFF`)
- No color accents anywhere except functional signals: green for availability/success, yellow for star ratings
- Bento grid cards are the primary organizational unit — every section breaks into distinct rounded cards
- Card surface definition comes exclusively from `shadow-inner shadow-white/20`, not borders or fills
- No glassmorphism, no background images except the hero (heavily blurred behind a `bg-black/30` overlay)
- Motion is restrained: fade-up on entry, shimmer sweep on buttons, nothing that draws attention to itself
- Typography uses a serif/italic display word in each headline ("Results", "Myself", "Expertise", "Speaks") for personality
- Tone: premium freelancer, not agency. Confident and quiet. Never loud.

---

## Design Directives

**Modern Minimal · Luxury · Premium · Clean · High-end SaaS · Dark Theme**

- Lots of whitespace between sections (min `py-20`, preferred `py-28`)
- Soft inner shadows (`shadow-inner shadow-white/20`) as the only surface texture
- Rounded corners throughout — never sharp edges
- No glassmorphism unless specifically requested
- Never switch to another design style
- Never introduce new accent colors

---

## Color Palette

| Token | Value | Usage |
|---|---|---|
| Background | `#0B0B0B` | Page background |
| Surface | `#0A0A0A` | Cards, inputs, buttons |
| Surface Alt | `#0f0f0f` | Nested cards, active states |
| Primary Text | `#E1E1E1` | Headings, key labels (never pure white) |
| Secondary Text | `#A1A1AA` | Body, descriptions |
| Muted Text | `#6B7280` | Captions, mono labels |
| Accent | `#7C3AED` | Reserved — do not use unless requested |
| Border | `#27272A` | `border-white/10` equivalent |
| Success | `#22C55E` | Available status, confirmation |
| Error | `#EF4444` | Inline form errors only |
| Star Yellow | `#EAB308` | Review ratings only |

**Never introduce new accent colors.**
**Never use pure `#FFFFFF` for text — always use `#E1E1E1`.**

---

## Typography

| Element | Font | Weight | Notes |
|---|---|---|---|
| Display headings | Playfair Display | Black (900) | Used for all section H1/H2 |
| Italic accent word | Tinos / Irish Grover | Normal italic | The expressive word in each headline |
| Body text | Merriweather | Regular | Descriptions, paragraphs |
| Mono / labels | Inter Mono / `font-mono` | Regular | Section eyebrows, stats labels, captions |
| UI elements | Inter | Semibold | Buttons, nav, badges |

- Headings: `text-[clamp(2rem,5vw,3.2rem)]` — always fluid, never fixed px at large sizes
- Section eyebrows: `text-xs font-mono tracking-[0.3em] text-gray-500 uppercase`
- Large spacing between sections: `mb-16` minimum, `mb-20` preferred

**Never change fonts. Never use system-ui or sans-serif as a fallback for headings.**

---

## Border Radius

| Element | Value | Tailwind |
|---|---|---|
| Cards | 20px–24px | `rounded-2xl` / `rounded-3xl` |
| Buttons | 9999px (pill) | `rounded-full` |
| Inputs | 16px | `rounded-2xl` |
| Images | 16px–24px | `rounded-2xl` / `rounded-3xl` |
| Badges / pills | 9999px | `rounded-full` |

**Never use sharp corners (`rounded-none`, `rounded-sm`, `rounded`) on any interactive or card element.**

---

## Buttons

### Primary (CTA)
```
height: 44px–52px (h-11 sm:h-12)
padding: px-5 sm:px-7
background: #0A0A0A
border-radius: rounded-full
shadow: shadow-inner shadow-white/30
font: font-['Playfair_Display'] or font-merriweather, text-[#E1E1E1]
hover: scale(1.05) — whileHover={{ scale: 1.05 }}
tap: scale(0.95)
shimmer: absolute bg-gradient shimmer sweep on hover (repeat: Infinity)
arrow/icon: animated x: [0, 3, 0] repeat: Infinity
```

### Secondary (ghost/outlined)
```
Same shape as primary
No background fill
border: border-white/10, hover: border-white/30
text: text-gray-400
```

**Never redesign button styles. Never use filled solid background colors for buttons.**

---

## Cards

```css
background: #0A0A0A
shadow: shadow-inner shadow-white/20
border: border border-white/5  (optional, for emphasis cards only)
padding: p-6 sm:p-8 (24px–32px)
border-radius: rounded-2xl or rounded-3xl
```

**Never invent new card styles. Never use drop-shadow instead of shadow-inner.**
**Never add background gradients inside cards.**

---

## Inputs

```css
background: #0A0A0A
shadow: shadow-[inset_1px_1px_5px_rgb(53,51,51)]
focus-shadow: shadow-[2px_2px_5px_black,inset_2px_2px_5px_black,...]
border-radius: rounded-2xl
text: text-white
placeholder: placeholder:text-gray-600
```

---

## Icons

- Library: **Lucide React** — exclusively
- Stroke width: default (never change stroke width)
- Size: `size={14}–size={24}` depending on context
- Color: `text-gray-400` default, `text-white` on hover or active state

---

## Animations (Framer Motion)

| Pattern | Usage |
|---|---|
| `fadeUp` | All section cards — `initial: {opacity:0, y:24}` → `animate: {opacity:1, y:0}` |
| `fadeIn` | Page-level sections — `initial: {opacity:0}` → `animate: {opacity:1}` |
| `scaleIn` | Badges, pills — `initial: {scale:0}` → `animate: {scale:1}`, spring type |
| Shimmer sweep | Button hover — `x: ["-100%", "100%"]`, repeat: Infinity, duration: 1.5s |
| Arrow bounce | CTA icons — `x: [0, 3, 0]`, repeat: Infinity, duration: 2s |
| Card hover | `whileHover: {y: -4, scale: 1.02}` — subtle, never dramatic |

- Duration: `0.4s–0.8s` for entrance, `0.3s` for interactions
- Delay: stagger children at `0.05–0.1s` increments
- **No excessive animations. Nothing that loops visually on the page without user interaction.**

---

## Layout

- Grid: 12-column, `max-w-7xl` (1280px)
- Container padding: `px-4 sm:px-6 lg:px-16`
- Section vertical padding: `py-20` minimum, `py-28` for hero
- Section spacing between components: `mb-16`–`mb-20`
- Bento sub-grids: `grid-cols-1 lg:grid-cols-12`, children span `col-span-4` / `col-span-8`

---

## Page-by-page Design Patterns

### Home
- Split layout: hero text left, bento info-card right
- Info card: signature card (name + role badges + stats) + 2 secondary cards (location, status)
- Stats in hero card: `Projects` / `Rating` / `Passion` (not Years)
- Hero background: blurred photo + `backdrop-blur-md bg-black/30` overlay

### About
- Left col (4/12): photo card + 4 stat mini-cards
- Right col (8/12): Bio card → Skills+Tools side-by-side → Journey timeline
- Photo card: avatar + "Available for work" pill + name/title/location + social icons + CTA
- Stats are depth-oriented (Industries, Revision Rounds, Response Time, Rating) — not repeats of Home

### Services
- Asymmetric bento grid (`sm:grid-cols-6`)
- Cards with images span 2 rows; text-only cards span 1 row
- Promotional Design card has live marquee of portfolio images as proof
- Two marquee rows at bottom (opposite directions) as capability ticker

### Portfolio
- Filter tabs (pill buttons, active tab gets shimmer sweep)
- Masonry grid: `columns-1 sm:columns-2 lg:columns-4`
- Hover overlay: title + category + Client Work / Concept badge
- Placeholder/incomplete projects auto-filtered from default view
- Bottom CTA card

### Reviews
- 3-stat strip (Happy Clients, Satisfaction, Experience)
- Masonry testimonial grid with star ratings, quote icon, client avatar
- Avatars: real logo if available; deterministic gradient letter-circle if not

### Contact
- Left: Contact Information card with 4 method rows (WhatsApp, Email, Call, LinkedIn) as `<a>` tags
- Right: web3forms form (Name, Email, Company, Services, Message, Terms checkbox)
- Terms error: inline red message, never `alert()`
- Submit button: disabled state until terms checked

### Terms / Privacy
- Sidebar article navigation (numbered list)
- Article cards with `ART. 0N` label
- Two-column contact footer (email + phone)

---

## Rules

**Never change:**
- Button style (pill shape, shadow-inner, shimmer on hover)
- Card style (dark bg, shadow-inner, rounded-2xl/3xl)
- Shadows (always shadow-inner, never drop-shadow)
- Border radius (see table above)
- Typography (Playfair + Tinos/Irish Grover + Merriweather + mono)
- Colors (no new accents, no pure white text)
- Layout system (max-w-7xl, bento grid, section padding)
- Animation style (Framer Motion, restrained, no looping visual noise)

**Always:**
- Reuse existing UI patterns before creating new ones
- Add `alt` text to all images
- Use `<a>` tags for external links, not `onClick` with `window.location`
- Use `htmlFor` + `id` on all form label/input pairs
- Filter incomplete/placeholder content from public-facing views
- Keep stats meaningful and non-repetitive across pages
- Any card, buttons, etc. style missing from above, add this style to the currently provided file