// Events & Programs entries that still exist in Sanity but are no longer
// pages on the site. Add this to a GROQ filter on "eventList" to leave them
// out. Old links are redirected in next.config.js. Once an entry is deleted in
// Sanity, take it out of the filter here but keep its redirect.
export const LIVE_EVENTS = `!(slug.current in ["lunch-open"])`
