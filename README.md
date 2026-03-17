# RETAIL GRAVEYARD

### A Digital Museum of Singapore's Dead F&B Businesses

> *"No businesses were harmed in the making of this website. They were already gone."*

---

## What is this?

**Retail Graveyard** is a web application that visualizes the death of Singapore's F&B businesses as products on a supermarket planogram shelf. Each defunct business is a "product package" sitting on a shelf, organized by year of death.

Think of it as walking down a haunted NTUC Fairprice aisle at 11:47pm -- except every product on the shelf is a business that didn't make it. The fluorescent lights are flickering. The muzak is playing *Taps*. Someone left a half-eaten prata on Shelf 2020.

**52 dead businesses. 8 categories. 1 island's worth of broken dreams.**

<!-- Replace these with actual screenshots after deployment -->
<!-- Screenshots should be placed in docs/screenshots/ -->
<!--
![Planogram View](docs/screenshots/planogram.png)
*The main planogram view. Yes, those are actual brand colors. Yes, they all have "EXPIRED" stamps. No, we will not apologize.*
-->

---

## Features

### The Planogram (Main View)
- Businesses displayed as product packages on realistic 3D wooden shelves
- Organized by year of closure (most recent on top, like trauma)
- Each package shows: brand name, category, lifespan, cause of death, and a sardonic one-liner
- Package sizes reflect business scale (single outlet = small box, 60-outlet chain = family size)
- Pegboard background because we're committed to the bit
- Horizontal scrolling per shelf because 2023 killed *a lot* of businesses

### Quick-Look Modal
Click any package and get the business's vital statistics without leaving the shelf:
- Mini package thumbnail with EXPIRED stamp
- SPH-sourced primary article with tier badge
- "Also expired in [year]" section (misery loves company)
- Big red "READ FULL OBITUARY" button (it's red like the P&L statements)

<!--
![Modal View](docs/screenshots/modal.png)
*TWG Tea's quick-look modal. Note the SPH Primary Source badge. We take our journalism seriously, even for dead businesses.*
-->

### Full Obituary Page (`/obituary/[slug]`)
Every business gets the send-off it deserves:
- **Death Certificate** -- "REPUBLIC OF SINGAPORE -- CERTIFICATE OF BUSINESS DEATH"
- **The Story** -- 3-5 paragraph narrative written like Anthony Bourdain writing an obit
- **Life Timeline** -- Color-coded journey from birth (green) to death (red X, obviously)
- **The Evidence** -- Source articles ranked by credibility tier (SPH first, always)
- **Buried in the Same Aisle** -- Related closures by category and year
- **Leave a Flower** -- Because even dead businesses deserve a moment of silence

<!--
![Obituary Page](docs/screenshots/obituary.png)
*The Republic of Singapore hereby certifies that this business is dead.*
-->

### Filters That Actually Work
- **Year Slider** -- Slide through the decade of destruction (2015-2025)
- **Category Filter** -- Cafes? Restaurants? Ghost Kitchens? Pick your funeral
- **Search** -- Type "sushi" and watch the conveyor belt of failure appear

### Stats Bar
At the bottom, because every graveyard needs a body count:
- **52 Total Closures** tracked
- **2023 was the worst year** (26 closures -- post-COVID hangover hit different)
- **Cafes most affected** (pour one out for your favorite flat white spot)
- **High rent was the #1 killer** (shocking absolutely nobody who's ever seen a Singapore lease)

---

## The Businesses

52 real Singapore F&B closures across 8 categories:

| Category | Icon | Examples | Vibe |
|----------|------|----------|------|
| Cafes & Coffee | ☕ | Joe & Dough, Cedele, TWG Tea, PS.Cafe | The flat white graveyard |
| Restaurants | 🍽️ | Sushi Tei, Wine Connection, Jack's Place | Where your birthday dinner used to be |
| Fast Food | 🍔 | Manhattan Fish Market, Pezzo Pizza, Sushi Express | Speed couldn't save them |
| Bakeries | 🧁 | BreadTalk, Barcook Bakery, Secret Recipe | Half-baked endings |
| Bars & Nightlife | 🍸 | Zouk (Jiak Kim), Employees Only, Manhattan Bar | Last call was permanent |
| Food Courts | 🏬 | Food Republic, Food Junction | The hawker dream, deferred |
| Grocery | 🛒 | *(coming soon -- even grocery stores aren't safe)* | |
| Ghost Kitchens | 👻 | Deliveroo Editions, Grain, CloudEats | Ghosts of the ghost kitchen era |

---

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | Next.js 16 (App Router) | Because we like living on the edge, unlike these businesses |
| Language | TypeScript | Type safety for the dead |
| Styling | Tailwind CSS | Utility-first, like Singapore's land use policy |
| Animation | Framer Motion | Smooth transitions to the afterlife |
| Data | Static seed data (52 entries) | Supabase planned for Phase 2 |
| Fonts | IBM Plex Sans + Mono | Clean and readable, unlike most closing-down notices |
| Deployment | Vercel (recommended) | Fast CDN, like how fast these businesses closed |

---

## Getting Started

```bash
# Clone the graveyard
git clone https://github.com/YOUR_USERNAME/retail-graveyard.git
cd retail-graveyard

# Install dependencies (unlike these businesses, npm install usually succeeds)
npm install

# Start the dev server
npm run dev

# Open http://localhost:3000 and pour one out
```

### Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

For the MVP, **no environment variables are needed** -- all data comes from static seed data. Environment variables are for Phase 2 (Supabase, scraping, LLM enrichment).

---

## Project Structure

```
retail-graveyard/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Main planogram view
│   │   ├── layout.tsx                  # Root layout (dark theme, IBM Plex)
│   │   ├── not-found.tsx               # "This page has also ceased operations"
│   │   ├── globals.css                 # Tailwind + custom shelf styles
│   │   ├── api/                        # API routes (businesses, search, stats)
│   │   └── obituary/[slug]/page.tsx    # Individual obituary pages (SSG)
│   ├── components/
│   │   ├── planogram/                  # Shelf, Package, ExpiryStamp, Modal
│   │   ├── obituary/                   # DeathCertificate, Timeline, ArticleCard
│   │   ├── filters/                    # YearSlider, CategoryFilter, SearchBar
│   │   └── layout/                     # Header, Footer
│   ├── lib/
│   │   ├── types.ts                    # TypeScript interfaces
│   │   ├── data.ts                     # Data layer (wraps seed data)
│   │   ├── utils.ts                    # Helpers
│   │   └── source-tiers.ts            # SPH/news source hierarchy
│   └── data/
│       └── seed.ts                     # 52 businesses with full obituaries
└── docs/
    └── screenshots/                    # README screenshots
```

---

## Easter Eggs

Because even a graveyard should have some fun:

- **Empty shelf** -- Filter until nothing matches: *"Nothing left. Just like this aisle."*
- **404 page** -- *"This page has also ceased operations."*
- **Footer** -- *"No businesses were harmed in the making of this website. They were already gone."*
- **Death summaries** -- Each business gets a sardonic one-liner:
  - *"The rent was too damn high"*
  - *"COVID ate its lunch, dinner, and late-night snack"*
  - *"Expanded too fast, collapsed faster"*
  - *"The government decided condos were more valuable than memories. They were wrong."*
  - *"The bubble popped"* (for bubble tea chains, naturally)

---

## Source Credibility System

We take source credibility seriously (more seriously than some of these businesses took their P&L statements):

| Tier | Badge | Sources | Trust Level |
|------|-------|---------|-------------|
| ★★★ | SPH PRIMARY | Straits Times, Business Times, New Paper | The paper of record said it, so it's true |
| ★★☆ | Verified | CNA, TODAY | Government-adjacent, probably accurate |
| ★☆☆ | Digital | Mothership, Vulcan Post, RICE Media | They were there when it happened |
| ☆☆☆ | Official | ACRA BizFile, data.gov.sg | The government's receipt |
| -- | Community | Reddit, HWZ, Instagram | "My friend's cousin said..." |

---

## Roadmap

### Phase 1 -- MVP (Done)
- [x] Planogram grid with 52 businesses
- [x] Package components with real brand colors and EXPIRED stamps
- [x] Click -> Modal -> Full obituary flow
- [x] Death certificate, timeline, source cards
- [x] Category filtering, year slider, text search
- [x] Mobile responsive
- [x] 52 statically generated obituary pages
- [x] Security headers and input sanitization

### Phase 2 -- Data Pipeline
- [ ] ACRA data ingestion (SSIC codes 5610x-5630x)
- [ ] data.gov.sg integration
- [ ] News scraping with SPH-first search priority
- [ ] Claude API obituary narrative generation
- [ ] Supabase backend (replace static seed data)

### Phase 3 -- Polish
- [ ] Statistics dashboard with charts
- [ ] OneMap/Leaflet location maps on obituary pages
- [ ] OG image generation for social sharing
- [ ] "Leave a Flower" with database persistence
- [ ] User-submitted closures via contribution form
- [ ] "Endangered Species" section (Konami code unlock)
- [ ] Package "stocking" animation on load

---

## IMPORTANT DISCLAIMER

> **This project was 100% vibe coded.**
>
> What does that mean? It means a human had a vision, described it in meticulous detail to an AI, and then the AI (hello, that's Claude) wrote every single line of code, generated every obituary narrative, picked every brand color from memory, and made every architectural decision. The human's job was to say "yes" and occasionally "no, make it funnier."
>
> **Things that may need fact-checking:**
>
> - **Opening/closing dates** -- We did our best, but we're working from vibes and memory, not ACRA audit trails
> - **Number of outlets at peak** -- Ballpark figures, not forensic accounting
> - **Specific closure causes** -- Educated guesses based on general news coverage patterns. The real causes are probably some cocktail of all of them
> - **Brand colors** -- Matched from AI memory. TWG's gold might be slightly off. Sue us (actually please don't, we can't afford Singapore lawyers)
> - **Location coordinates** -- Approximate. We're not licensed surveyors. If the map pin is 50 meters off, the business is still equally dead
> - **Obituary narratives** -- Written with journalistic *flair* but not journalistic *rigor*. Think of them as fan fiction for dead restaurants
> - **Whether some businesses are actually dead** -- Some may be "restructured," "pivoted," or "taking a break." Like your ex, they might come back in a different form. We're not here to judge. Actually we are. That's the whole point.
>
> **Things that are definitely, 100%, no-fact-check-needed accurate:**
>
> - Singapore rent is too damn high
> - COVID absolutely wrecked the F&B industry
> - The bubble tea bubble did burst (and then reflated, and then burst again)
> - You personally ate at at least 5 of these places
> - You're feeling a pang of nostalgia right now for that one outlet near your MRT station
> - The Earthquake sundae at Swensen's was objectively too large for one person but you ate it alone anyway
>
> If you spot an error, please open an issue. We'll fix it faster than these businesses could fix their unit economics.

---

## Contributing

Found a dead business we missed? Know the real story behind a closure? Want to correct our vibes with actual facts?

1. Fork the repo
2. Add your business to `src/data/seed.ts` (follow the existing format)
3. Submit a PR with sources (SPH articles preferred, because we have *standards*)
4. We'll pour one out and merge it

### What makes a good submission:
- The business must be actually dead (or at least mostly dead -- we'll accept "functionally deceased")
- Include at least one source (news article, ACRA record, your tear-stained receipt)
- Write a sardonic death summary (max ~60 chars, channel your inner food critic at a funeral)
- Brand colors should match the actual brand if possible

---

## Security

This app implements:
- Security headers (CSP, X-Frame-Options, X-Content-Type-Options, etc.)
- Input sanitization on search (HTML tag stripping, length limits)
- API route validation and error handling
- No secrets in the codebase (all env vars via `.env.local`)
- Static generation for obituary pages (no server-side data injection)

---

## License

MIT License -- because even dead businesses believe in open source.

---

## Credits

- **Concept & Spec**: A human who has eaten at way too many of these places and felt personally attacked by each closure
- **Every line of code**: Claude (Anthropic) -- from `npx create-next-app` to the last semicolon
- **Data**: Compiled from public sources, news articles, and collective Singaporean grief
- **Vibes**: 100% certified organic, free-range, artisanal vibes. No AI-generated vibes were harmed. Wait.

---

<p align="center">
  <strong>RETAIL GRAVEYARD</strong><br>
  <em>Singapore F&B Deaths 2015-2025</em><br><br>
  Built with Next.js, TypeScript, Tailwind CSS, and an unreasonable amount of nostalgia.<br><br>
  <code>"The rent was too damn high." -- Every dead business in Singapore, probably</code>
</p>
