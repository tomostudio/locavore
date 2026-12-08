# Night Rooster article on the NXT blog: design

Linear: DEV-106. Approved by Regilio on 8 December 2026.

## Why

An SEO article on the NXT blog about Night Rooster, Locavore Group's cocktail
bar in Ubud, and the awards it has won. It sits on locavorenxt.com on purpose,
so the venues send readers to each other. It also gives Night Rooster a page
that can rank for cocktail-bar searches while thenightrooster.com is not live
yet (the domain redirects to `/family/night-rooster`).

## Goals

- Rank for "best cocktail bar in Ubud" and for the brand ("Night Rooster Ubud",
  "Night Rooster Bali").
- Show, with sources, that Night Rooster is an award-winning bar.
- Send readers to a booking at Night Rooster, and between Night Rooster and
  Locavore NXT ("dinner, then drinks").
- Show the bar with several of its own photos: the cocktails, Eccentric Eats,
  Raka and Esy, and the room itself (Regilio, 8 December).

## Non-goals

- A "best bars in Ubud" round-up. That is a later article, and where it is
  published is still open.
- A Chinese version. Eelke raised Chinese guests; that is a separate decision.
- Changes to the Night Rooster website repo.

## Anti-goals

- Claiming "most awarded". Ambar ranks above Night Rooster on Tatler Best
  Indonesia 2026, so the claim can't be backed up. Use "award-winning".
- Any award, rank or fact that isn't linked to a source or confirmed by Alexa.
- Targeting "bars in Ubud", "best bars Ubud" or "Ubud nightlife", which are kept
  for the round-up.

## Constraints

- Go live by Monday 14 December. Alexa reviews by Friday 11 December, Eelke by
  Monday 14 December. The draft should be on the branch preview by Wednesday
  9 December.
- Same build as the four NXT posts already live. Sanity can't be edited from
  here.

## Approaches

1. **A coded page under `/nxt/blog`, plus an entry in `helpers/nxt/guides.js`
   (chosen).** It is how the four live NXT posts are built. The entry brings
   the blog card, read time, dates, Article and FAQ schema, the next-post card
   and the sitemap with it.
2. **A Sanity editorial.** Ruled out: Sanity can't be edited from here, and it
   would miss the blog hub and the next-post links.
3. **A page under `/family/night-rooster`.** Ruled out for the same reason as
   2. It would also mix a long article into a venue page.

## Decided

- **URL:** `/nxt/blog/night-rooster-guide`.
- **Title:** "Night Rooster: Ubud's Award-Winning Cocktail Bar". A separate
  Google title may carry the main keyword, as in the Christmas article.
- **Category:** Drinks, new on the NXT blog.
- **Main keyword:** "best cocktail bar in Ubud", in the Google title, the first
  sentence and one H2.
- **Sections:** an opening that answers the search, "At a glance", the awards
  (each linked to its source), the cocktails, who's behind the bar, Eccentric
  Eats, how to visit and book, and an FAQ of 4 or 5 questions.
- **Photos:** several, from the Night Rooster website, resized for the web and
  stored in `public/guides/`. Portrait photos go side by side in pairs, so the
  page doesn't turn into a column of tall images.
- **Booking:** Night Rooster's Revasi page, with
  `utm_source=website&utm_medium=referral&utm_campaign=night-rooster-ubuds-award-winning-cocktail-bar`.
- **Links:** to `/family/night-rooster` and to Locavore NXT; links back where
  the code allows.
- **Language:** English only.

## Photo plan

The builder's choice, made from the Night Rooster website repo
(`night-rooster-website/public`):

| Where | Photo | Shows |
|---|---|---|
| Hero | `hero-cocktails` | A cocktail beside a rooster figure and an old framed portrait |
| Cocktails | `pages/adw00791` | Signature cocktails on a table, smoke rising |
| Cocktails, pair | `ashes`, `nr-cocktail-feb-106` | Ashes with a smouldering pine cone; Mbok Njendul with a rice cracker |
| Classics | `pages/nr-classic-cocktail-15` | Five classic cocktails |
| The team, pair | `adw01164`, `adw01471` | Raka and Esy at the back bar |
| Eccentric Eats | `hero-eccentric-eats` | Skewers on a plate |
| Eccentric Eats, pair | `nr-food-menu-2025-185`, `pages/nr-food-menu-2025-150` | Bar food with a cocktail; a team member mid-bite |
| Visit | `pages/family-night-rooster`, `pages/dsc08508` | The long bar; the sign at the entrance |

## Left to the builder

- The final copy, kept to facts from the Night Rooster website, its live page,
  Revasi and the award pages, with every open fact flagged for Alexa.
- Which photos make the final cut, and their alt text and captions.
- The Revasi booking path (`/restaurants/` or `/bars/`): check it against the
  live Reservations button.
- Whether `/family/night-rooster` can link back without Sanity.

## Facts for Alexa to check

1. Each of the six awards on the Night Rooster website: what place or title it
   gave.
2. Top 500 Bars No. 472 (2025) and an Asia's 50 Best Bars mention in 2017,
   found only on other websites: mention or leave out?
3. The address: Jl. Goutama Sel. No.5 or Jl. Raya Sayan.
4. What time "late" is.
5. Whether walk-ins are welcome.
6. Whether the signature cocktails named in the article are still on the menu.
