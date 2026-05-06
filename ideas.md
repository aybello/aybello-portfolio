# Ay Bello Portfolio — Design Brainstorm

## Context
Personal website for Ay Bello: engineer, entrepreneur, founder of AfroPuppyYoga, Echelon Institute, and TradePrep. Process Improvement Lead at Bell Canada. M.Eng, PMP, CSPO. Master's student at 4.0 GPA. Light themes only. Clean, modern, animations. Used primarily for job applications.

---

<response>
<text>
## Option A — "Structured Ambition" (Editorial Grid + Warm Neutrals)

**Design Movement:** Contemporary Editorial / Swiss Grid
**Core Principles:**
1. Information hierarchy through scale contrast — massive display type vs. fine body text
2. Asymmetric column layouts that feel intentional, not accidental
3. Warm off-white base with a single bold accent (deep forest green or ink navy)
4. Every section is a self-contained editorial "spread"

**Color Philosophy:** Warm cream (#FAF8F4) background with charcoal ink (#1A1A2E) text. One accent: deep forest green (#1B4332). The warmth signals approachability while the structure signals precision — matching Ay's dual identity as engineer and entrepreneur.

**Layout Paradigm:** Offset grid — text blocks and image/stat cards never align to the same baseline. Hero section has a large left-anchored name with a small right-anchored credential stack. Sections alternate between full-bleed and constrained widths.

**Signature Elements:**
- Oversized section numbers (01, 02, 03) as decorative anchors
- Thin horizontal rules that span partial widths
- Stat cards with large numerals (e.g., "$301K annualized run rate") as proof points

**Interaction Philosophy:** Hover reveals — cards lift and reveal a second layer of info. Navigation is a minimal top bar that transforms into a sticky pill on scroll.

**Animation:** Staggered fade-up on scroll (Framer Motion). Hero name types in letter by letter. Section numbers count up when in view.

**Typography System:** Playfair Display (display headings, 700) + DM Sans (body, 400/500). Heading scale: 96/64/40/28/18px.
</text>
<probability>0.07</probability>
</response>

---

<response>
<text>
## Option B — "Signal & Noise" (Brutalist Precision + High Contrast)

**Design Movement:** Neo-Brutalism / Functional Modernism
**Core Principles:**
1. Visible structure — borders, grids, and columns are design elements, not hidden scaffolding
2. High-contrast black-on-white with a single electric accent (amber gold)
3. Text as texture — large background words behind content blocks
4. Deliberate tension between rigidity (grid) and energy (bold type)

**Color Philosophy:** Pure white (#FFFFFF) with black (#0D0D0D) text. Accent: amber gold (#F59E0B). The palette is confident and unambiguous — matching Ay's direct communication style.

**Layout Paradigm:** Bordered card grid. Each section is a bordered container. The hero is a split panel: left side is a large typographic statement, right side is a bordered stat grid.

**Signature Elements:**
- Thick 2px borders on all cards and section dividers
- Background text watermarks (e.g., "ENGINEER" behind the about section)
- Numbered timeline for career milestones

**Interaction Philosophy:** Cards have a hard-shadow hover (no blur — offset box shadow). Active nav items get a thick underline in amber.

**Animation:** Slide-in from left/right on scroll. Numbers count up on entry. Cursor-following highlight on the hero section.

**Typography System:** Space Grotesk (headings, 700/800) + IBM Plex Sans (body, 400). Heading scale: 80/56/36/24/16px.
</text>
<probability>0.08</probability>
</response>

---

<response>
<text>
## Option C — "Quiet Authority" (Minimal Luxury + Kinetic Type)

**Design Movement:** Luxury Minimalism / Motion-Forward
**Core Principles:**
1. Restraint as sophistication — generous whitespace, sparse elements, nothing decorative that doesn't earn its place
2. Typography does all the heavy lifting — scale, weight, and spacing create hierarchy without color
3. Subtle motion is the personality — the site feels alive without being loud
4. One accent color used sparingly for maximum impact

**Color Philosophy:** Near-white (#F8F7F5) background. Deep charcoal (#18181B) primary text. Accent: a rich teal (#0D9488). The palette is calm and premium — signals someone who has built real things and doesn't need to shout about it.

**Layout Paradigm:** Full-viewport sections with centered or left-anchored content. Hero takes the full viewport with a kinetic headline. Ventures section uses a horizontal scroll carousel. Skills/credentials use a masonry-style float layout.

**Signature Elements:**
- Kinetic hero headline that morphs between roles ("Engineer / Founder / Builder")
- Thin teal underline animations on hover
- Floating credential badges (M.Eng, PMP, CSPO) that drift in on load

**Interaction Philosophy:** Everything responds to hover with a gentle scale or color shift. Navigation is a minimal fixed top bar that fades to transparent on scroll.

**Animation:** Hero text morphs with a clip-path wipe. Sections fade and translate up on scroll. Venture cards have a parallax depth effect on mouse move.

**Typography System:** Syne (display headings, 700/800) + Outfit (body, 400/500). Heading scale: 88/60/40/26/16px.
</text>
<probability>0.09</probability>
</response>
