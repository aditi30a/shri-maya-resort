const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

export const demoMovies = [
  {
    _id: "demo-1",
    title: "Neon Meridian",
    slug: "neon-meridian",
    description: "A courier crosses a rain-lit megacity to deliver a memory drive that could expose a corporate empire.",
    genres: ["Sci-Fi", "Thriller", "Cyberpunk"],
    releaseYear: 2026,
    durationMinutes: 124,
    maturityRating: "UA 16+",
    thumbnail: { url: image("photo-1519608487953-e999c86e7455") },
    backdrop: { url: image("photo-1535016120720-40c646be5580") },
    video: { url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
    ratingAverage: 4.8,
    views: 91800,
    trendingScore: 98,
    isFeatured: true
  },
  {
    _id: "demo-2",
    title: "The Last Monsoon",
    slug: "the-last-monsoon",
    description: "Two climate researchers race across coastal India as an impossible storm changes everything they know.",
    genres: ["Drama", "Adventure"],
    releaseYear: 2025,
    durationMinutes: 138,
    thumbnail: { url: image("photo-1500530855697-b586d89ba3ee") },
    backdrop: { url: image("photo-1507525428034-b723cf961d3e") },
    video: { url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
    ratingAverage: 4.6,
    views: 63200,
    trendingScore: 87
  },
  {
    _id: "demo-3",
    title: "Midnight Heist",
    slug: "midnight-heist",
    description: "A retired safecracker assembles one final crew when a museum AI starts predicting crimes before they happen.",
    genres: ["Action", "Crime", "Thriller"],
    releaseYear: 2024,
    durationMinutes: 116,
    thumbnail: { url: image("photo-1489599849927-2ee91cede3ba") },
    backdrop: { url: image("photo-1518005020951-eccb494ad742") },
    video: { url: "https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
    ratingAverage: 4.4,
    views: 55100,
    trendingScore: 81
  },
  {
    _id: "demo-4",
    title: "Aurora Protocol",
    slug: "aurora-protocol",
    description: "Astronauts wake from cryosleep to discover Earth has been silent for seven years.",
    genres: ["Sci-Fi", "Mystery"],
    releaseYear: 2026,
    durationMinutes: 129,
    thumbnail: { url: image("photo-1446776811953-b23d57bd21aa") },
    backdrop: { url: image("photo-1462331940025-496dfbfc7564") },
    video: { url: "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
    ratingAverage: 4.7,
    views: 77800,
    trendingScore: 91
  },
  {
    _id: "demo-5",
    title: "Velvet Riot",
    slug: "velvet-riot",
    description: "A rising musician turns a secret underground club into the center of a cultural rebellion.",
    genres: ["Music", "Drama"],
    releaseYear: 2025,
    durationMinutes: 101,
    thumbnail: { url: image("photo-1501386761578-eac5c94b800a") },
    backdrop: { url: image("photo-1493225457124-a3eb161ffa5f") },
    video: { url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
    ratingAverage: 4.3,
    views: 33800,
    trendingScore: 71
  },
  {
    _id: "demo-6",
    title: "Signal North",
    slug: "signal-north",
    description: "A detective follows encrypted radio bursts into a frozen town where nobody remembers yesterday.",
    genres: ["Mystery", "Crime", "Drama"],
    releaseYear: 2024,
    durationMinutes: 112,
    thumbnail: { url: image("photo-1519681393784-d120267933ba") },
    backdrop: { url: image("photo-1482192505345-5655af888cc4") },
    video: { url: "https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
    ratingAverage: 4.5,
    views: 44100,
    trendingScore: 76
  }
];

export const demoGenres = [...new Set(demoMovies.flatMap((movie) => movie.genres))];

export const demoFeed = {
  featured: demoMovies[0],
  genres: demoGenres,
  rows: {
    trending: demoMovies,
    popular: [...demoMovies].sort((a, b) => b.views - a.views),
    latest: [...demoMovies].sort((a, b) => b.releaseYear - a.releaseYear),
    continueWatching: demoMovies.slice(1, 4).map((movie) => ({ movie }))
  }
};
