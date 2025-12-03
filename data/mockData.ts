export type MenuItem = {
  id: string;
  title: string;
  section: string;
};

export type FeaturedContent = {
  hero: {
    id: string;
    title: string;
    tagline: string;
    synopsis: string;
    maturityRating: string;
    runtime: string;
    rating: string;
    artwork: string;
    accentColor?: string;
  };
  comingSoon: {
    title: string;
    subtitle: string;
    watchText: string;
    releaseWindow: string;
  };
};

export type ContentItem = {
  id: string;
  title: string;
  logline: string;
  synopsis: string;
  maturityRating: string;
  runtime: string;
  rating: string;
  year: number;
  genres: string[];
  poster: string;
  thumbnail: string;
  backdrop?: string;
  trailerEmbedUrl: string;
  trailerWatchUrl: string;
  trailerVideoUrl?: string;
  tags: string[];
  progress?: number;
  episodes?: number;
  isOriginal?: boolean;
};

export type ContentRailLayout = 'landscape' | 'poster';

export type ContentRail = {
  id: string;
  title: string;
  subtitle?: string;
  layout: ContentRailLayout;
  tags: string[];
  items: ContentItem[];
};

export const menuItems: MenuItem[] = [
  { id: 'discovery', title: 'Discovery', section: 'Browse' },
  { id: 'movies', title: 'Movies', section: 'Browse' },
  { id: 'series', title: 'Series', section: 'Browse' },
  { id: 'explore', title: 'Explore', section: 'Browse' },
  { id: 'now-playing', title: 'Now Playing', section: 'Collections' },
  { id: 'fan-favorites', title: 'Fan Favorites', section: 'Collections' },
  { id: 'acclaimed', title: 'Award Winners', section: 'Collections' },
  { id: 'sci-fi', title: 'Sci-Fi', section: 'Genres' },
  { id: 'action', title: 'Action', section: 'Genres' },
  { id: 'animation', title: 'Animation', section: 'Genres' },
];

export const featuredContent: FeaturedContent = {
  hero: {
    id: 'dune-part-two',
    title: 'Dune: Part Two',
    tagline: 'Long live the fighters',
    synopsis:
      'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    maturityRating: '13+',
    runtime: '2h 46m',
    rating: '8.5',
    artwork: 'https://upload.wikimedia.org/wikipedia/en/2/2c/Dune_Part_Two_poster.jpg',
    accentColor: '#d3a66a',
  },
  comingSoon: {
    title: 'Coming Soon',
    subtitle: 'Deadpool & Wolverine',
    watchText: 'Watch the first trailer',
    releaseWindow: 'In theaters July 26',
  },
};

export const contentRails: ContentRail[] = [
  {
    id: 'now-playing',
    title: 'Now Playing Hits',
    subtitle: 'The biggest releases lighting up theaters',
    layout: 'landscape',
    tags: ['discovery', 'movies', 'now-playing', 'acclaimed', 'sci-fi', 'action'],
    items: [
      {
        id: 'dune-part-two',
        title: 'Dune: Part Two',
        logline: 'Paul Atreides unites with the Fremen to lead a war against House Harkonnen.',
        synopsis:
          'With the desert planet of Arrakis embroiled in war, Paul embraces his destiny as he partners with Chani and the Fremen to exact revenge and reshape the fate of the known universe.',
        maturityRating: '13+',
        runtime: '2h 46m',
        rating: '8.5',
        year: 2024,
        genres: ['Sci-Fi', 'Adventure'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/2/2c/Dune_Part_Two_poster.jpg',
        thumbnail: 'https://images.unsplash.com/photo-1543332164-6e82f355bad0?auto=format&fit=crop&w=1600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1543332164-6e82f355bad0?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/Way9Dexny3w?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=Way9Dexny3w',
        trailerVideoUrl:
          'https://sdis03.com/data/videos/FILMS/TITAN/Film-institutionnel-externe-SDIS03-2012--h264.FullHD.1080p50.50Mbps.mp4',
        tags: ['discovery', 'now-playing', 'sci-fi', 'acclaimed'],
        isOriginal: true,
      },
      {
        id: 'oppenheimer',
        title: 'Oppenheimer',
        logline: 'Physicist J. Robert Oppenheimer confronts the consequences of creating the atomic bomb.',
        synopsis:
          'The story of the enigmatic scientist behind the Manhattan Project unfolds as J. Robert Oppenheimer grapples with the moral gravity of unleashing nuclear power onto the world.',
        maturityRating: '16+',
        runtime: '3h 00m',
        rating: '8.6',
        year: 2023,
        genres: ['Drama', 'Biography'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/0/0d/Oppenheimer_%28film%29_poster.jpg',
        thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/uYPbbksJxIg?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=uYPbbksJxIg',
        tags: ['discovery', 'acclaimed'],
      },
      {
        id: 'inception',
        title: 'Inception',
        logline: 'A thief who steals secrets through dreams receives the toughest job of his career.',
        synopsis:
          'Dom Cobb is offered a chance to erase his criminal history in exchange for planting an idea into a CEO’s subconscious. To succeed, he must travel deeper into shared dreams than ever before.',
        maturityRating: '13+',
        runtime: '2h 28m',
        rating: '8.8',
        year: 2010,
        genres: ['Sci-Fi', 'Thriller'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg',
        thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/YoHD9XEInc0?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
        tags: ['discovery', 'sci-fi', 'acclaimed'],
      },
      {
        id: 'interstellar',
        title: 'Interstellar',
        logline: 'Explorers travel through a wormhole in space to ensure humanity’s survival.',
        synopsis:
          'An ex-pilot and a team of researchers journey across the cosmos to find a new home for humanity as Earth faces ecological collapse, confronting the limits of love, time, and sacrifice.',
        maturityRating: '10+',
        runtime: '2h 49m',
        rating: '8.6',
        year: 2014,
        genres: ['Sci-Fi', 'Adventure'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg',
        thumbnail: 'https://images.unsplash.com/photo-1462332420958-a05d1e002413?auto=format&fit=crop&w=1600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1462332420958-a05d1e002413?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
        tags: ['discovery', 'sci-fi'],
      },
      {
        id: 'godzilla-x-kong-the-new-empire',
        title: 'Godzilla x Kong: The New Empire',
        logline: 'Titans Godzilla and Kong unite against a hidden threat within the Hollow Earth.',
        synopsis:
          'When a colossal menace emerges from the depths of the Hollow Earth, Godzilla and Kong must forge an uneasy alliance with humanity to prevent total annihilation.',
        maturityRating: '13+',
        runtime: '1h 55m',
        rating: '7.0',
        year: 2024,
        genres: ['Action', 'Sci-Fi'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/4/47/Godzilla_x_Kong_The_New_Empire_poster.jpg',
        thumbnail: 'https://upload.wikimedia.org/wikipedia/en/4/47/Godzilla_x_Kong_The_New_Empire_poster.jpg',
        backdrop: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/qqrpMRDuPfc?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=qqrpMRDuPfc',
        tags: ['discovery', 'now-playing', 'action', 'movies'],
      },
      {
        id: 'wonka-2023',
        title: 'Wonka',
        logline: 'A young Willy Wonka steps into the world to chase his dream of making chocolate magic.',
        synopsis:
          'Armed with ambitious inventions and a heart full of wonder, Willy Wonka faces rivals and hardships on his journey to become the greatest chocolatier.',
        maturityRating: '7+',
        runtime: '1h 56m',
        rating: '7.1',
        year: 2023,
        genres: ['Family', 'Fantasy'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/3/3d/Wonka_%282023_film%29_poster.png',
        thumbnail: 'https://upload.wikimedia.org/wikipedia/en/3/3d/Wonka_%282023_film%29_poster.png',
        backdrop: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/otNh9bTjXWg?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=otNh9bTjXWg',
        tags: ['discovery', 'now-playing', 'family', 'movies'],
      },
    ],
  },
  {
    id: 'fan-favorites',
    title: 'Fan Favorites',
    subtitle: 'Blockbusters delivering nonstop thrills',
    layout: 'landscape',
    tags: ['discovery', 'fan-favorites', 'action'],
    items: [
      {
        id: 'top-gun-maverick',
        title: 'Top Gun: Maverick',
        logline: 'Pete “Maverick” Mitchell mentors a new generation of Top Gun pilots.',
        synopsis:
          'After decades of service, Maverick is back to push the limits of aviation while training graduates for a perilous mission, confronting the shadows of his past along the way.',
        maturityRating: '13+',
        runtime: '2h 10m',
        rating: '8.3',
        year: 2022,
        genres: ['Action', 'Drama'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/1/13/Top_Gun_Maverick_Poster.jpg',
        thumbnail: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/giXco2jaZ_4?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=giXco2jaZ_4',
        tags: ['discovery', 'fan-favorites', 'action'],
      },
      {
        id: 'the-batman',
        title: 'The Batman',
        logline: 'Batman uncovers corruption in Gotham while pursuing the Riddler.',
        synopsis:
          'In his second year of fighting crime, Bruce Wayne investigates a killer targeting Gotham’s elite, exposing a web of corruption that connects the city to his own family.',
        maturityRating: '13+',
        runtime: '2h 56m',
        rating: '8.0',
        year: 2022,
        genres: ['Action', 'Thriller'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/d/da/The_Batman_%282022_film%29_poster.jpg',
        thumbnail: 'https://images.unsplash.com/photo-1517747614396-d21a78b850e8?auto=format&fit=crop&w=1600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1517747614396-d21a78b850e8?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/mqqft2x_Aa4?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=mqqft2x_Aa4',
        tags: ['discovery', 'fan-favorites', 'action'],
      },
      {
        id: 'mission-impossible-dead-reckoning',
        title: 'Mission: Impossible – Dead Reckoning Part One',
        logline: 'Ethan Hunt races against time to stop a new global threat.',
        synopsis:
          'Facing a weapon that could devastate humanity, Ethan Hunt and his IMF team embark on their most dangerous mission yet, where every choice could change the future.',
        maturityRating: '13+',
        runtime: '2h 43m',
        rating: '7.8',
        year: 2023,
        genres: ['Action', 'Spy'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/7/74/Mission_Impossible_-_Dead_Reckoning_Part_One_poster.jpg',
        thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/avz06PDqDbM?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=avz06PDqDbM',
        tags: ['discovery', 'action'],
      },
      {
        id: 'avatar-the-way-of-water',
        title: 'Avatar: The Way of Water',
        logline: 'Jake Sully and Neytiri protect their family against a relentless threat.',
        synopsis:
          'Returning to Pandora, Jake and Neytiri flee to the water tribes seeking refuge, but an old enemy resurfaces, forcing them to fight for their home and family.',
        maturityRating: '10+',
        runtime: '3h 12m',
        rating: '7.6',
        year: 2022,
        genres: ['Sci-Fi', 'Adventure'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/5/58/Avatar_The_Way_of_Water_poster.jpg',
        thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1600&q=80',
        backdrop: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/d9MyW72ELq0?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=d9MyW72ELq0',
        tags: ['discovery', 'fan-favorites', 'sci-fi'],
      },
    ],
  },
  {
    id: 'animation-legends',
    title: 'Animation Legends',
    subtitle: 'Heart and spectacle for every generation',
    layout: 'poster',
    tags: ['discovery', 'animation', 'family'],
    items: [
      {
        id: 'spider-man-across-the-spider-verse',
        title: 'Spider-Man: Across the Spider-Verse',
        logline: 'Miles Morales reunites with Gwen Stacy to face a multiversal threat.',
        synopsis:
          'Miles is catapulted across the Multiverse where he meets a team of Spider-People charged with protecting its very existence. When the heroes clash on how to handle a new villain, Miles must redefine what it means to be a hero.',
        maturityRating: '10+',
        runtime: '2h 20m',
        rating: '8.7',
        year: 2023,
        genres: ['Animation', 'Adventure'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/0/08/Spider-Man_Across_the_Spider-Verse_poster.jpg',
        thumbnail: 'https://upload.wikimedia.org/wikipedia/en/0/08/Spider-Man_Across_the_Spider-Verse_poster.jpg',
        backdrop: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/shW9i6k8cB0?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=shW9i6k8cB0',
        tags: ['discovery', 'animation'],
        isOriginal: true,
      },
      {
        id: 'the-lion-king',
        title: 'The Lion King',
        logline: 'A young lion prince flees his kingdom after the murder of his father.',
        synopsis:
          'Simba, a lion cub destined to rule, must embrace his destiny after the devastating loss of his father, returning to Pride Rock to reclaim his homeland.',
        maturityRating: '7+',
        runtime: '1h 28m',
        rating: '8.5',
        year: 1994,
        genres: ['Animation', 'Adventure'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg',
        thumbnail: 'https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg',
        backdrop: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/4sj1MT05lAA?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=4sj1MT05lAA',
        tags: ['discovery', 'animation', 'family'],
      },
      {
        id: 'coco',
        title: 'Coco',
        logline: 'Young Miguel journeys to the Land of the Dead to discover his family’s legacy.',
        synopsis:
          'Aspiring musician Miguel defies his family’s ban on music and finds himself in the Land of the Dead, where he must uncover the truth behind his heritage to return to the living.',
        maturityRating: '7+',
        runtime: '1h 45m',
        rating: '8.4',
        year: 2017,
        genres: ['Animation', 'Family'],
        poster: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Coco_%282017_film%29_poster.jpg',
        thumbnail: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Coco_%282017_film%29_poster.jpg',
        backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80',
        trailerEmbedUrl: 'https://www.youtube.com/embed/Ga6RYejo6Hk?rel=0&controls=1&modestbranding=1',
        trailerWatchUrl: 'https://www.youtube.com/watch?v=Ga6RYejo6Hk',
        tags: ['discovery', 'animation', 'family'],
      },
    ],
  },
];

export const allContentItems: ContentItem[] = contentRails.flatMap((rail) => rail.items);

export const contentById: Record<string, ContentItem> = allContentItems.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, ContentItem>
);

export const mockMovies = allContentItems;
