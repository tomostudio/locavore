module.exports = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: "/search",
        destination: "/editorial/search",
        permanent: true,
      },
      {
        source: "/nxt/guides",
        destination: "/nxt/blog",
        permanent: true,
      },
      {
        source: "/nxt/guides/:slug*",
        destination: "/nxt/blog/:slug*",
        permanent: true,
      },
      // The 2024 "Open for Lunch" announcement, replaced by the lunch article.
      {
        source: "/nxt/events-programs/lunch-open",
        destination: "/nxt/blog/lunch-in-ubud-guide",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
    formats: ["image/avif", "image/webp"],
    // 75 is the default; 90 is for photo-led articles.
    qualities: [75, 90],
  },
};
