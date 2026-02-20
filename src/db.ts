import Database from 'better-sqlite3';

const db = new Database('local.db');

export function initDb() {
  // Create content table
  db.exec(`
    CREATE TABLE IF NOT EXISTS content (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      thumbnail_url TEXT,
      type TEXT,
      views INTEGER DEFAULT 0,
      rating REAL
    );
  `);

  // Create tags table for search
  db.exec(`
    CREATE TABLE IF NOT EXISTS tags (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content_id INTEGER,
      tag TEXT,
      FOREIGN KEY(content_id) REFERENCES content(id)
    );
  `);

  // Check if data exists, if not seed it
  const count = db.prepare('SELECT count(*) as count FROM content').get() as { count: number };
  
  if (count.count === 0) {
    console.log('Seeding database...');
    const insertContent = db.prepare(`
      INSERT INTO content (title, description, thumbnail_url, type, views, rating)
      VALUES (@title, @description, @thumbnail_url, @type, @views, @rating)
    `);
    
    const insertTag = db.prepare(`
      INSERT INTO tags (content_id, tag) VALUES (@content_id, @tag)
    `);

    const seedData = [
      {
        title: "Stranger Things",
        description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
        thumbnail_url: "https://picsum.photos/seed/stranger/400/600",
        type: "Series",
        views: 15000,
        rating: 8.7,
        tags: ["Sci-Fi", "Horror", "Thriller", "80s", "Supernatural"]
      },
      {
        title: "The Crown",
        description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
        thumbnail_url: "https://picsum.photos/seed/crown/400/600",
        type: "Series",
        views: 12000,
        rating: 8.6,
        tags: ["Drama", "History", "Royalty", "Politics"]
      },
      {
        title: "Inception",
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        thumbnail_url: "https://picsum.photos/seed/inception/400/600",
        type: "Movie",
        views: 25000,
        rating: 8.8,
        tags: ["Sci-Fi", "Action", "Thriller", "Mind-bending"]
      },
      {
        title: "The Office",
        description: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.",
        thumbnail_url: "https://picsum.photos/seed/office/400/600",
        type: "Series",
        views: 50000,
        rating: 9.0,
        tags: ["Comedy", "Sitcom", "Mockumentary", "Workplace"]
      },
      {
        title: "Breaking Bad",
        description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
        thumbnail_url: "https://picsum.photos/seed/breaking/400/600",
        type: "Series",
        views: 45000,
        rating: 9.5,
        tags: ["Crime", "Drama", "Thriller"]
      },
      {
        title: "Planet Earth",
        description: "Emmy Award-winning, 11-episodes, 5-years in the making, the most expensive nature documentary series ever commissioned by the BBC, and the first to be filmed in high definition.",
        thumbnail_url: "https://picsum.photos/seed/planet/400/600",
        type: "Series",
        views: 8000,
        rating: 9.4,
        tags: ["Documentary", "Nature", "Earth"]
      },
      {
        title: "Interstellar",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        thumbnail_url: "https://picsum.photos/seed/interstellar/400/600",
        type: "Movie",
        views: 22000,
        rating: 8.6,
        tags: ["Sci-Fi", "Adventure", "Drama", "Space"]
      },
      {
        title: "Parasite",
        description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        thumbnail_url: "https://picsum.photos/seed/parasite/400/600",
        type: "Movie",
        views: 18000,
        rating: 8.5,
        tags: ["Thriller", "Drama", "Comedy", "Korean"]
      },
      {
        title: "The Witcher",
        description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
        thumbnail_url: "https://picsum.photos/seed/witcher/400/600",
        type: "Series",
        views: 14000,
        rating: 8.2,
        tags: ["Fantasy", "Action", "Adventure", "Magic"]
      },
      {
        title: "Black Mirror",
        description: "An anthology series exploring a twisted, high-tech multiverse where humanity's greatest innovations and darkest instincts collide.",
        thumbnail_url: "https://picsum.photos/seed/blackmirror/400/600",
        type: "Series",
        views: 16000,
        rating: 8.8,
        tags: ["Sci-Fi", "Drama", "Anthology", "Dystopian"]
      },
      {
        title: "Avengers: Endgame",
        description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
        thumbnail_url: "https://picsum.photos/seed/avengers/400/600",
        type: "Movie",
        views: 30000,
        rating: 8.4,
        tags: ["Action", "Adventure", "Sci-Fi", "Superhero"]
      },
      {
        title: "Spider-Man: Into the Spider-Verse",
        description: "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.",
        thumbnail_url: "https://picsum.photos/seed/spiderverse/400/600",
        type: "Movie",
        views: 19000,
        rating: 8.4,
        tags: ["Animation", "Action", "Adventure", "Superhero"]
      }
    ];

    const insertTransaction = db.transaction((data) => {
      for (const item of data) {
        const info = insertContent.run({
          title: item.title,
          description: item.description,
          thumbnail_url: item.thumbnail_url,
          type: item.type,
          views: item.views,
          rating: item.rating
        });
        const contentId = info.lastInsertRowid;
        for (const tag of item.tags) {
          insertTag.run({ content_id: contentId, tag });
        }
      }
    });

    insertTransaction(seedData);
    console.log('Database seeded successfully.');
  }
}

export default db;
