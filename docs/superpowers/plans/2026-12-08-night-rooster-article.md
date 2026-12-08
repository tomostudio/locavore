# Night Rooster Article Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish "Night Rooster: Ubud's Award-Winning Cocktail Bar" on the NXT blog as a draft on the branch preview, ready for Alexa's review by 9 December.

**Architecture:** A coded page at `pages/nxt/blog/night-rooster-guide.jsx`, built like `christmas-new-year-guide.jsx`, plus an entry in `helpers/nxt/guides.js`, which feeds the blog hub, the next-article card and the sitemap. Twelve Night Rooster photos are resized into `public/guides/`. The `/family/night-rooster` page links back to the article through a new `family` field on the guide entry.

**Tech Stack:** Next.js 16 (pages router), React, Tailwind, `next/image`. Python 3 with Pillow for the photos and for the page checks.

**Spec:** `docs/superpowers/specs/2026-12-08-night-rooster-article-design.md` (Linear DEV-106).

## Global Constraints

- Title (page, card, Article headline): `Night Rooster: Ubud's Award-Winning Cocktail Bar`.
- Google title: `Best Cocktail Bar in Ubud? Night Rooster's Awards & Drinks`. It is a question, because "best" is a claim the awards support but don't prove.
- Main keyword `best cocktail bar in Ubud`: in the Google title, the first sentence and one H2.
- Never write "most awarded". Never write "bars in Ubud", "best bars in Ubud" or "Ubud nightlife"; those belong to the later round-up.
- Category `Drinks`. URL `/nxt/blog/night-rooster-guide`.
- Booking URL, exactly: `https://revasi.net/bars/nightrooster/availability?utm_source=website&utm_medium=referral&utm_campaign=night-rooster-ubuds-award-winning-cocktail-bar`.
- Facts come only from the Night Rooster website repo (`/Users/regilio/Claude_Cowork/night-rooster-website/src/data/`), the live `/family/night-rooster` page, Revasi (`nightrooster`) and the award pages. Anything else is written as `[CHECK WITH ALEXA: …]` in the text.
- Prices are written like the other NXT posts: `IDR 240,000++`.
- English only. Curly apostrophes in body copy, as in the Christmas article.
- Photos come from the Night Rooster website only. Every image has alt text that says what is in the photo.

## Review Focus

1. **A phone at 390px wide:** photo pairs stay side by side and the faces and glasses are still visible. Checked by eye on the preview (Task 5).
2. **Sharing the link:** the OG image (`/guides/night-rooster-hero.webp`) loads from the preview URL with a 200. Checked in Task 5.
3. **A placeholder going live:** the check script's `--go-live` mode fails while any `[CHECK WITH ALEXA` is left. Used at go-live, not now.
4. **The link back showing on the wrong venue:** `/family/nusantara` must not show the Night Rooster link. Covered in the Task 1 checks.
5. **The Revasi link:** the `/bars/` path opens Night Rooster's availability page, not a 404. Checked in Task 5.

---

### Task 1: Page checks (written first, failing)

**Files:**
- Create: `/private/tmp/claude-501/-Users-regilio-Claude-Cowork-locavore/7b6e57fb-677e-41bc-a4fc-98fec4026ab3/scratchpad/check_night_rooster.py` (not committed; the repo has no test runner)

**Interfaces:**
- Produces: `python3 check_night_rooster.py [--base URL] [--go-live]`. It exits 0 when every check passes and prints one line per failed check. `--base` defaults to `http://localhost:3123`.

- [ ] **Step 1: Write the checks**

Fetch with `urllib`, parse with `re` and `json` (no extra packages). Checks, each one printing its name on failure:

```text
article  GET /nxt/blog/night-rooster-guide is 200
title    <title> contains "Best Cocktail Bar in Ubud? Night Rooster's Awards & Drinks"
h1       the h1 text is "Night Rooster: Ubud's Award-Winning Cocktail Bar" (normalise ’ to ')
lede     the first <p> after the byline contains "best cocktail bar in Ubud"
h2       at least one <h2> contains "best cocktail bar in Ubud"
banned   the visible text has none of: "most awarded", "bars in Ubud", "Ubud nightlife" (case-insensitive)
book     the booking URL above appears at least twice (inline link and button)
links    hrefs include "/family/night-rooster", "/nxt/blog/tasting-menu-guide", "/nxt/blog/reservation-guide"
awards   hrefs include all six award links from night-rooster-website/src/data/story.ts awardLogos
photos   at least 12 <img> whose src contains "night-rooster-" (next/image URL-encodes it inside /_next/image?url=)
alt      every <img> in <article> has a non-empty alt
faq      a JSON-LD FAQPage with 4 or 5 questions
schema   a JSON-LD Article with headline = the title and articleSection "Drinks"
hub      GET /nxt/blog has href "/nxt/blog/night-rooster-guide"
sitemap  GET /sitemap.xml contains "/nxt/blog/night-rooster-guide"
family   GET /family/night-rooster has href "/nxt/blog/night-rooster-guide"
other    GET /family/nusantara does NOT have href "/nxt/blog/night-rooster-guide"
markers  print how many "[CHECK WITH ALEXA" are on the page; with --go-live, more than 0 is a failure
```

- [ ] **Step 2: Run it against master's code and watch it fail**

Run: `npx next dev -p 3123` (background), then `python3 check_night_rooster.py`.
Expected: `article` fails (404) and so does every check that depends on it. `hub`, `sitemap`, `family` fail. `other` passes.

### Task 2: The photos

**Files:**
- Create: `/private/tmp/claude-501/-Users-regilio-Claude-Cowork-locavore/7b6e57fb-677e-41bc-a4fc-98fec4026ab3/scratchpad/nr_photos.py` (not committed)
- Create: the twelve files below, in `public/guides/`

**Interfaces:**
- Produces: these paths and sizes, used by Task 3.

| Output (`public/guides/`) | Source (`night-rooster-website/public/`) | Size |
|---|---|---|
| `night-rooster-hero.webp` | `hero-cocktails.webp` | 1600×1067 |
| `night-rooster-bar.webp` | `pages/family-night-rooster.webp` | 1600×1067 |
| `night-rooster-entrance.webp` | `pages/dsc08508.webp` | 1600×1067 |
| `night-rooster-eccentric-eats.webp` | `hero-eccentric-eats.webp` | 1600×1067 |
| `night-rooster-ashes.webp` | `ashes.webp` | 1000×1250 |
| `night-rooster-mbok-njendul.webp` | `nr-cocktail-feb-106.webp` | 1000×1250 |
| `night-rooster-signatures.webp` | `pages/adw00791.webp` | 1000×1250 |
| `night-rooster-classics.webp` | `pages/nr-classic-cocktail-15.webp` | 1000×1250 |
| `night-rooster-raka.webp` | `adw01164.webp` | 1000×1250 |
| `night-rooster-esy.webp` | `adw01471.webp` | 1000×1250 |
| `night-rooster-bar-food.webp` | `nr-food-menu-2025-185.webp` | 1000×1250 |
| `night-rooster-sandwich.webp` | `pages/nr-food-menu-2025-150.webp` | 1000×1250 |

- [ ] **Step 1: Write `nr_photos.py`.** A centre crop to the target ratio (3:2 or 4:5), then a Lanczos resize, then WebP at quality 80. Run it with the user's `python3`: Pillow is in the user site-packages, so `-I` hides it.
- [ ] **Step 2: Run it, then check.** `sips -g pixelWidth -g pixelHeight` shows the sizes above. Each file is under 300 KB.
- [ ] **Step 3: Look at the crops.** Make a contact sheet of the twelve files and view it. No head, glass or plate may be cut off by the 4:5 crop. If one is, move that photo's crop box (top-aligned for the portraits of Raka and Esy) and rerun.
- [ ] **Step 4: Commit**

```bash
git add public/guides/night-rooster-*.webp
git commit -m "Add Night Rooster photos for the NXT blog article (DEV-106)"
```

### Task 3: The article page and its guide entry

**Files:**
- Create: `pages/nxt/blog/night-rooster-guide.jsx`
- Modify: `helpers/nxt/guides.js` (new entry, second in `NXT_GUIDES`, after the Christmas article)

**Interfaces:**
- Consumes: the Task 2 photo paths; `guideByHref`, `nextLiveGuide` and `HUB_HREF` from `helpers/nxt/guides.js`.
- Produces: the guide entry below, including `family`, which Task 4 reads.

```js
{
  title: "Night Rooster: Ubud's Award-Winning Cocktail Bar",
  description: 'The awards, the folklore cocktails, Eccentric Eats, and how to book a seat at the bar.',
  href: '/nxt/blog/night-rooster-guide',
  category: 'Drinks',
  readTime: '<N> min', // words in <article> / 230, rounded up, once the copy is written
  thumbnail: '/guides/night-rooster-hero.webp',
  published: '2026-12-14', // planned go-live; reset to the real day when it goes live
  updated: '2026-12-14',
  live: true,
  family: { slug: 'night-rooster', label: "Read about Night Rooster's awards and cocktails" },
}
```

- [ ] **Step 1: Add the guide entry.**
- [ ] **Step 2: Build the page from `christmas-new-year-guide.jsx`.** Keep the same imports, the `H2`, `P`, `InlineLink` and `Figure` helpers, `SEO`, `FAQPageSchema`, `ArticleSchema`, `OpeningArticle` (with `readTime`, `updated`, `categoryHref={HUB_HREF}`, `fullDate`), `NextArticle`, `StickyButton` and `getStaticProps`. Set `article.category` to `{ title: "Drinks" }`. Add one helper:

  `FigurePair({ images: [{ src, alt }, { src, alt }], caption })`: two `next/image` at 1000×1250 in a `grid grid-cols-2 gap-3 sm:gap-4` at every width, `sizes="(max-width: 800px) 50vw, 400px"`, `rounded-2xl`, with one optional caption under the pair (same style as `Figure`'s).

  Constants: `TITLE`, `SEO_TITLE` and `BOOKING_URL` exactly as in Global Constraints. `DESCRIPTION` is under 160 characters and contains "cocktail bar in Ubud". `HERO_*` is the hero at 1600×1067. `AWARDS` is an array of `{ name, year, href }` for the six `awardLogos`, in the same order, rendered as a linked list. `FAQS` holds 5 questions.

- [ ] **Step 3: Write the copy, in this order and with these H2s.**

  1. Byline "By the Night Rooster team".
  2. A lede whose first sentence contains "best cocktail bar in Ubud". It answers the search: a Locavore Group cocktail bar in Ubud, with folklore cocktails made from local ingredients, open every evening from 17:00.
  3. `Figure`: hero.
  4. "At a glance" box (as in the Christmas article): Awards, Cocktails, Food, Open, Where, Booking.
  5. H2 `Is Night Rooster the best cocktail bar in Ubud?`: the six awards, each linked, with a rank or title only where the award page gives one; otherwise `[CHECK WITH ALEXA: …]`. Then `Figure`: bar.
  6. H2 `What makes the cocktails at Night Rooster different?`: folklore as liquid storytelling, local and foraged ingredients, house-made elixirs. Then `FigurePair`: Ashes and Mbok Njendul, with each one's ingredients from `cocktails.ts`. "The (Unusual) Usual" classics, with the Negroni (house-made sweet vermouth, Kintamani orange peel, IDR 240,000++). Then `FigurePair`: signatures and classics.
  7. H2 `Who is behind the bar at Night Rooster?`: Raka Ambarawan and Putu Esytriana (Esy), from `team.ts`. Then `FigurePair`: Raka and Esy.
  8. H2 `What are Night Rooster's Eccentric Eats?`: bar food from the team behind Locavore NXT, with `[CHECK WITH ALEXA: two or three dishes to name]`. Then `Figure`: Eccentric Eats, and `FigurePair`: bar food and sandwich.
  9. H2 `Dinner at Locavore NXT, then drinks at Night Rooster`: links to `/nxt/blog/tasting-menu-guide` and `/nxt/blog/reservation-guide`.
  10. H2 `How do you book a table at Night Rooster?`: Revasi; bar seats for 1 to 4 guests, the lounge for 1 to 7, a card from 4 guests and no deposit. Every day from 17:00 until `[CHECK WITH ALEXA: closing time]`. The address `[CHECK WITH ALEXA: Jl. Goutama Sel. No.5 or Jl. Raya Sayan]`. Walk-ins `[CHECK WITH ALEXA: …]`. A link to `/family/night-rooster`. Then `Figure`: entrance. Then the button "Book a table at Night Rooster".
  11. H2 `Frequently asked questions`: Where is Night Rooster? What time does Night Rooster open? Do you need to book Night Rooster? What awards has Night Rooster won? Does Night Rooster serve food?

- [ ] **Step 4: Set `readTime`** in the guide entry from the word count.
- [ ] **Step 5: Run the checks.** Run: `python3 check_night_rooster.py`. Expected: everything passes except `family`, and `markers` prints the number left for Alexa.
- [ ] **Step 6: Commit**

```bash
git add pages/nxt/blog/night-rooster-guide.jsx helpers/nxt/guides.js
git commit -m "Add the Night Rooster article to the NXT blog (DEV-106)"
```

### Task 4: The link back from Night Rooster's page

**Files:**
- Modify: `helpers/nxt/guides.js` (new export)
- Modify: `pages/family/[slug].jsx:295` (under `<AwardsSection awards={family.awards} />`)

**Interfaces:**
- Consumes: the `family` field from Task 3.
- Produces: `guideForFamily(slug: string) => guide | null`, which returns the live guide whose `family.slug === slug`.

- [ ] **Step 1: Add `guideForFamily`.**
- [ ] **Step 2: Render the link.** In `pages/family/[slug].jsx`, under `AwardsSection`, when `guideForFamily(family.slug.current)` returns a guide: a centred `<p className='mt-6 text-center'>` holding a `FancyLink` to `guide.href`, with the text `guide.family.label`, underlined, in the page's `transition.fade` style.
- [ ] **Step 3: Run the checks.** Run: `python3 check_night_rooster.py`. Expected: all pass, `family` and `other` included.
- [ ] **Step 4: Commit**

```bash
git add helpers/nxt/guides.js "pages/family/[slug].jsx"
git commit -m "Link Night Rooster's page to its NXT blog article (DEV-106)"
```

### Task 5: Build, push and hand over for review

**Files:**
- Modify: none (the Linear card DEV-106 only)

- [ ] **Step 1: Production build.** Stop the dev server, run `npx next build`. Expected: it builds, and the route list includes `/nxt/blog/night-rooster-guide`.
- [ ] **Step 2: Push the branch.** `git push -u origin regilio/dev-106-nxt-blog-night-rooster-ubuds-award-winning`. Pushes need the sandbox off, as with PR #8.
- [ ] **Step 3: Check the preview.** Find the branch's Vercel preview URL, then run `python3 check_night_rooster.py --base <preview>`. Expected: all pass. Also check that `<preview>/guides/night-rooster-hero.webp` returns 200, that the booking URL returns 200, and, at 390px wide, that the photo pairs stay side by side and read well.
- [ ] **Step 4: Update DEV-106.** Attach the preview link and the branch, and tick "The article is built" and "It shows several Night Rooster photos". List the `[CHECK WITH ALEXA` markers left, under "Facts for Alexa to check".
