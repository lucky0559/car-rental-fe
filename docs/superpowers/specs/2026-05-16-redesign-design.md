# DriveEasy Redesign · Design Spec
> Date: 2026-05-16
> Direction: Huashu editorial aesthetic — real images, physical animations, premium warmth

## Design System

### Color
- Background: `#FFF7ED` (warm off-white, not pure white — avoids machine feel)
- Primary: `#EA580C` (orange-600)
- Primary dark: `#C2410C` (orange-700)
- Ink: `#1C0A00` (warm near-black, replaces orange-950)
- Muted text: `#9A3412` (orange-800)
- Surface: `#FFFFFF`
- Border: `#FED7AA` (orange-200)
- Subtle fill: `#FFF7ED` / `#FFEDD5`

### Typography
- **Display**: Playfair Display (Google Fonts, serif) — headings, hero text, card titles
- **Body**: Geist Sans (existing) — all UI text, labels, navigation
- **Mono**: Geist Mono — prices, dates, codes

### Shadows (Huashu depth system)
- Card rest: `0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(234,88,12,0.06)`
- Card hover: `0 12px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(234,88,12,0.12)`
- Elevated: `0 24px 64px rgba(0,0,0,0.1)`

### Border radius
- Cards: `1.25rem` (20px)
- Buttons: `9999px` (pill — keep existing)
- Inputs: `0.75rem` (12px)
- Badges: `9999px`

## Animation System (Framer Motion)

Install: `framer-motion`

### Easing (Huashu expoOut = physical weight)
- Primary: `[0.16, 1, 0.3, 1]` (expoOut — fast start, weighted stop)
- Overshoot: `[0.34, 1.56, 0.64, 1]` (buttons, toggles)
- Duration defaults: enter 0.5s, hover 0.2s, exit 0.3s

### Stagger (card grids)
- 60ms per card, max 5 cards staggered (rest simultaneous)
- `translateY: 20 → 0` + `opacity: 0 → 1`

### Page transitions
- Route change: `opacity 0→1`, `translateY 8→0`, 400ms expoOut

### Hover interactions
- Cards: `scale: 1.02`, shadow deepens, duration 200ms
- Buttons: `scale: 0.97` on press (existing active:scale already present)
- Images: `scale: 1.05` inside fixed container (zoom-in effect)

## Car Images

Strategy: Unsplash source API with car make keyword. Map common makes to curated photo IDs for reliability. Fallback to gradient placeholder with car icon.

Curated make → Unsplash photo ID map (10 common makes):
- Toyota: `photo-1621007947382-bb3c3994e3fb`
- Honda: `photo-1619767886558-efdc259b6e09`
- Ford: `photo-1551830820-330a71b99659`
- BMW: `photo-1555215695-3004980ad54e`
- Mercedes: `photo-1618843479313-40f8afb4b4d8`
- Volkswagen: `photo-1541348263662-e068662d82af`
- Hyundai: `photo-1607664405832-eb6b0c6b5f4e`
- Nissan: `photo-1609521263047-f8f205293f24`
- Audi: `photo-1606664515524-ed2f786a0bd6`
- Default/other: `photo-1494976388531-d1058494cdd8`

URL template: `https://images.unsplash.com/{photoId}?auto=format&fit=crop&w=800&q=80`

## Component Redesigns

### CarCard
- Full-width image (aspect-ratio 16/9, `object-fit: cover`) with zoom-on-hover
- Thin orange line accent at image bottom (3px, primary color)
- Playfair Display for car name (18px, semibold)
- Price in large serif (24px, primary color)
- Badges row: flat pill tags (no background — just text with dot separator)
- CTA: full-width ghost button on hover (slides up from bottom)
- Framer Motion: staggered entrance, hover scale + shadow

### CarGrid
- 3-column grid on large screens (not 2)
- First card spans 2 columns (featured, taller image)
- Framer Motion `AnimatePresence` + `staggerChildren`

### CarFilters (Search Panel)
- Floating search bar style: single row on desktop, expands to show filters
- Date inputs styled as clean pill pairs with a dividing dash
- Filter tags: horizontal scrollable chip row below dates
- Search button: large, primary, with animated loading state

### Homepage
- Hero section above filters:
  - Playfair Display headline: "Find your perfect ride." (large, 48-64px)
  - Subtitle in Geist Sans
  - Animated on load: headline reveals word by word (stagger 80ms)
- Filters panel below hero (not above the fold)
- Car grid further below with "Available cars" count

### Header
- Keep floating pill design
- Add subtle `box-shadow` that grows on scroll (JS scroll listener)
- Logo: add car icon animation (slight rotate on hover)

### Auth Pages
- Split layout: left panel (decorative, orange gradient + large serif text + car image), right panel (form)
- On mobile: stacked, decorative panel collapses to top strip
- Form panel: white, clean, centered

### BookingCard
- Add car image thumbnail (small, 80×60, rounded)
- Status badge with color-coded left border on card
- Hover: lift shadow

## What Does NOT Change
- shadcn/ui component library (kept as-is)
- API hooks, stores, auth logic
- Route structure
- Global CSS variables (extended, not replaced)

## Definition of Done
- [ ] Framer Motion installed
- [ ] Playfair Display loaded in layout
- [ ] Car image utility function created
- [ ] CarCard: image + animations
- [ ] CarGrid: 3-col grid + stagger
- [ ] Homepage: hero section added
- [ ] CarFilters: visual upgrade
- [ ] Auth layout: split panel
- [ ] BookingCard: thumbnail + lift
- [ ] Header: scroll shadow
