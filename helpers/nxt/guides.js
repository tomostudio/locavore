// Single source of truth for the Locavore NXT guides cluster (hub-and-spoke).
// Consumed by the hub (/nxt/blog), each guide's "Next Guide" card, and the
// sitemap intent. Flip `live` to true and the piece links everywhere at once.

export const HUB_HREF = '/nxt/blog'

// `published` feeds datePublished and the visible date; `updated` feeds
// dateModified and the sitemap lastmod. Bump `updated` on a real content
// change so the schema and sitemap can't drift from the article.

export const NXT_GUIDES = [
  // Seasonal: first in the list for December so it leads the hub grid. After
  // the holidays, move it down and refresh the copy for next year (same URL).
  {
    title: 'Christmas & New Year at Locavore NXT in Ubud, Bali',
    description:
      'Christmas lunch and dinner at Locavore NXT, and a night at The Wood Rooms over the holidays.',
    href: '/nxt/blog/christmas-new-year-guide',
    category: 'Occasions',
    readTime: '4 min',
    thumbnail: '/guides/nxt-aerial.webp',
    published: '2026-12-07',
    updated: '2026-12-28',
    live: true,
  },
  {
    title: 'Lunch in Ubud at Locavore NXT: What to Expect',
    description:
      'All 14 courses by daylight, from Thursday to Saturday: the price, how long it takes, and how to book.',
    href: '/nxt/blog/lunch-in-ubud-guide',
    category: 'Food',
    readTime: '5 min',
    thumbnail: '/guides/nxt-rice-fields.webp',
    published: '2026-12-28',
    updated: '2026-12-28',
    live: true,
  },
  // Sister venue on the NXT blog on purpose: the venues send readers to each
  // other. `family` puts a link back to this piece on /family/night-rooster.
  {
    title: "Night Rooster: Ubud's Award-Winning Cocktail Bar",
    description:
      'The awards, the folklore cocktails, Eccentric Eats, and how to book a seat at the bar.',
    href: '/nxt/blog/night-rooster-guide',
    category: 'Drinks',
    readTime: '5 min',
    thumbnail: '/guides/night-rooster-hero.webp',
    published: '2026-12-15',
    updated: '2026-12-15',
    live: true,
    family: {
      slug: 'night-rooster',
      label: "Read about Night Rooster's awards and cocktails",
    },
  },
  {
    title: 'A Foraging Experience in Bali with Locavore NXT',
    description:
      "A morning in the Payangan jungle with NXT's forager: what happens, what it costs, and how to book.",
    href: '/nxt/blog/foraging-experience-guide',
    category: 'Experiences',
    readTime: '7 min',
    thumbnail: '/guides/foraging-hero.webp',
    // Planned go-live; set both to the real day when it goes live.
    published: '2026-12-21',
    updated: '2026-12-21',
    live: true,
  },
  {
    title: 'How to Get a Reservation at Locavore NXT',
    description:
      'Booking steps, how far ahead to reserve, deposit and cancellation policy, and what to know before you arrive.',
    href: '/nxt/blog/reservation-guide',
    category: 'Visiting',
    readTime: '5 min',
    thumbnail: '/guides/nxt-dining-room.webp',
    published: '2026-09-08',
    updated: '2026-12-28',
    live: true,
  },
  {
    title: 'Locavore NXT Tasting Menu: Courses, Price & What to Expect',
    description:
      'The full tasting-menu experience — course count, price, pairings, dress code and duration.',
    href: '/nxt/blog/tasting-menu-guide',
    category: 'Food',
    readTime: '6 min',
    thumbnail: '/guides/whole-banana-tree.webp',
    published: '2026-09-08',
    updated: '2026-12-28',
    live: true,
  },
  {
    title: 'Is Locavore NXT a Michelin Starred Restaurant?',
    description:
      'Where Bali sits with the Michelin Guide, and the accolades Locavore actually holds.',
    href: '/nxt/blog/michelin-guide',
    category: 'Visiting',
    readTime: '4 min',
    thumbnail: '/guides/chefs-eelke-ray.webp',
    published: '2026-09-08',
    updated: '2026-09-08',
    live: true,
  },
]

// The next live guide after `href`, cycling through the list; null if this is
// the only live guide (caller should fall back to the hub).
export const nextLiveGuide = (href) => {
  const idx = NXT_GUIDES.findIndex((g) => g.href === href)
  if (idx === -1) return NXT_GUIDES.find((g) => g.live) || null
  const ordered = [...NXT_GUIDES.slice(idx + 1), ...NXT_GUIDES.slice(0, idx)]
  return ordered.find((g) => g.live) || null
}

// Guide metadata by route, for pages that need their own dates.
export const guideByHref = (href) => NXT_GUIDES.find((g) => g.href === href)

// The live guide about a family venue (its `family.slug`), for the link back
// from /family/[slug]; null when there is none.
export const guideForFamily = (slug) =>
  NXT_GUIDES.find((g) => g.live && g.family?.slug === slug) || null
