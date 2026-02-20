import { Content } from '../types';

export const MOCK_CONTENT: Content[] = [
  {
    id: 1,
    title: "Stranger Things",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    thumbnail_url: "https://picsum.photos/seed/stranger/400/600",
    type: "Series",
    views: 15000,
    rating: 8.7
  },
  {
    id: 2,
    title: "The Crown",
    description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
    thumbnail_url: "https://picsum.photos/seed/crown/400/600",
    type: "Series",
    views: 12000,
    rating: 8.6
  },
  {
    id: 3,
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    thumbnail_url: "https://picsum.photos/seed/inception/400/600",
    type: "Movie",
    views: 25000,
    rating: 8.8
  },
  {
    id: 4,
    title: "The Office",
    description: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.",
    thumbnail_url: "https://picsum.photos/seed/office/400/600",
    type: "Series",
    views: 50000,
    rating: 9.0
  },
  {
    id: 5,
    title: "Breaking Bad",
    description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
    thumbnail_url: "https://picsum.photos/seed/breaking/400/600",
    type: "Series",
    views: 45000,
    rating: 9.5
  },
  {
    id: 6,
    title: "Planet Earth",
    description: "Emmy Award-winning, 11-episodes, 5-years in the making, the most expensive nature documentary series ever commissioned by the BBC, and the first to be filmed in high definition.",
    thumbnail_url: "https://picsum.photos/seed/planet/400/600",
    type: "Series",
    views: 8000,
    rating: 9.4
  },
  {
    id: 7,
    title: "Interstellar",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    thumbnail_url: "https://picsum.photos/seed/interstellar/400/600",
    type: "Movie",
    views: 22000,
    rating: 8.6
  },
  {
    id: 8,
    title: "Parasite",
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    thumbnail_url: "https://picsum.photos/seed/parasite/400/600",
    type: "Movie",
    views: 18000,
    rating: 8.5
  },
  {
    id: 9,
    title: "The Witcher",
    description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
    thumbnail_url: "https://picsum.photos/seed/witcher/400/600",
    type: "Series",
    views: 14000,
    rating: 8.2
  },
  {
    id: 10,
    title: "Black Mirror",
    description: "An anthology series exploring a twisted, high-tech multiverse where humanity's greatest innovations and darkest instincts collide.",
    thumbnail_url: "https://picsum.photos/seed/blackmirror/400/600",
    type: "Series",
    views: 16000,
    rating: 8.8
  },
  {
    id: 11,
    title: "Avengers: Endgame",
    description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
    thumbnail_url: "https://picsum.photos/seed/avengers/400/600",
    type: "Movie",
    views: 30000,
    rating: 8.4
  },
  {
    id: 12,
    title: "Spider-Man: Into the Spider-Verse",
    description: "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.",
    thumbnail_url: "https://picsum.photos/seed/spiderverse/400/600",
    type: "Movie",
    views: 19000,
    rating: 8.4
  }
];

export const CONTENT_TAGS: Record<number, string[]> = {
  1: ["Sci-Fi", "Horror", "Thriller", "80s", "Supernatural"],
  2: ["Drama", "History", "Royalty", "Politics"],
  3: ["Sci-Fi", "Action", "Thriller", "Mind-bending"],
  4: ["Comedy", "Sitcom", "Mockumentary", "Workplace"],
  5: ["Crime", "Drama", "Thriller"],
  6: ["Documentary", "Nature", "Earth"],
  7: ["Sci-Fi", "Adventure", "Drama", "Space"],
  8: ["Thriller", "Drama", "Comedy", "Korean"],
  9: ["Fantasy", "Action", "Adventure", "Magic"],
  10: ["Sci-Fi", "Drama", "Anthology", "Dystopian"],
  11: ["Action", "Adventure", "Sci-Fi", "Superhero"],
  12: ["Animation", "Action", "Adventure", "Superhero"]
};
