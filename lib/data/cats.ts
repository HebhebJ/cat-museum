export type WorldRegion = "Africa" | "Asia" | "Europe" | "Middle East" | "North America" | "South America";

export type CatEntry = {
  slug: string;
  name: string;
  region: WorldRegion;
  countryOrOrigin: string;
  summary: string;
  traits: string[];
  temperament: string[];
  lifespan: string;
  weightRange: string;
  coat: string;
  heroImage: string;
  galleryImages: string[];
  history?: string;
  personality?: string;
  careNotes?: string[];
  highlightFacts: string[];
  relatedSlugs: string[];
  featured: boolean;
  featuredOrder: number;
  eraOrTheme: string;
  exhibitionLabel: string;
};

export type RegionHighlight = {
  slug: string;
  name: WorldRegion;
  headline: string;
  description: string;
  image: string;
  culturalNotes: string[];
  featuredCats: Pick<CatEntry, "slug" | "name" | "summary" | "countryOrOrigin" | "heroImage">[];
};

const catEntries: CatEntry[] = [
  {
    slug: "maine-coon",
    name: "Maine Coon",
    region: "North America",
    countryOrOrigin: "United States",
    summary:
      "A monumental forest cat with a patient temperament, celebrated for its sculptural frame, tufted ears, and winter-ready coat.",
    traits: ["large frame", "gentle giant", "cold climate", "plumed tail"],
    temperament: ["sociable", "steady", "playful"],
    lifespan: "12-15 years",
    weightRange: "4.5-8.5 kg",
    coat: "Long, dense, weather-resistant",
    heroImage: "/images/cats/maine-coon-hero.jpg",
    galleryImages: ["/images/cats/maine-coon-gallery-1.jpg", "/images/cats/maine-coon-gallery-2.jpg"],
    history:
      "Associated with the northeastern United States, the Maine Coon became iconic for surviving harsh winters and working close to harbours, barns, and family homes.",
    personality:
      "Calm and observant rather than clingy. Maine Coons tend to stay near people, follow household routines, and turn ordinary rooms into quiet stage sets.",
    careNotes: ["Weekly grooming keeps the dense coat comfortable.", "Provide climbing space and sturdy scratch surfaces.", "Interactive play suits their slow-burning curiosity."],
    highlightFacts: ["Famous for a lion-like ruff.", "A classic museum subject for adaptation to cold climates.", "Often described as imposing in size but soft in behaviour."],
    relatedSlugs: ["norwegian-forest", "siberian"],
    featured: true,
    featuredOrder: 1,
    eraOrTheme: "Northern winter coats",
    exhibitionLabel: "Climate gallery",
  },
  {
    slug: "turkish-angora",
    name: "Turkish Angora",
    region: "Middle East",
    countryOrOrigin: "Türkiye",
    summary:
      "Elegant and kinetic, the Turkish Angora pairs a silk-like coat with agile movement and a long history in courtly and domestic settings.",
    traits: ["silky coat", "athletic", "expressive", "elegant silhouette"],
    temperament: ["alert", "affectionate", "curious"],
    lifespan: "12-18 years",
    weightRange: "2.5-5 kg",
    coat: "Fine, silky, semi-long",
    heroImage: "/images/cats/turkish-angora-hero.jpg",
    galleryImages: ["/images/cats/turkish-angora-gallery-1.jpg", "/images/cats/turkish-angora-gallery-2.jpg"],
    history:
      "This breed is linked to Ankara and surrounding regions, where its refined look and light movement helped it become one of the most admired long-haired cats in the region.",
    personality:
      "Quick to investigate, often choosing a high perch before deciding whether to join the conversation below.",
    careNotes: ["Their coat is light but benefits from routine brushing.", "They enjoy vertical exploration and mentally rich play.", "They thrive with attention but dislike stale routines."],
    highlightFacts: ["Known for graceful lines rather than heavy bulk.", "A strong fit for editorial rooms about elegance and motion.", "Often associated with luminous eyes and poised posture."],
    relatedSlugs: ["egyptian-mau", "persian"],
    featured: true,
    featuredOrder: 4,
    eraOrTheme: "Palace to salon",
    exhibitionLabel: "Silhouette study",
  },
  {
    slug: "norwegian-forest",
    name: "Norwegian Forest Cat",
    region: "Europe",
    countryOrOrigin: "Norway",
    summary:
      "A mountain-and-woodland specialist whose layered coat, triangular head, and climbing ability make it feel carved for northern folklore.",
    traits: ["thick undercoat", "climber", "cold climate", "mythic aura"],
    temperament: ["independent", "warm", "composed"],
    lifespan: "13-16 years",
    weightRange: "4-8 kg",
    coat: "Double coat, water-resistant outer layer",
    heroImage: "/images/cats/norwegian-forest-hero.jpg",
    galleryImages: ["/images/cats/norwegian-forest-gallery-1.jpg", "/images/cats/norwegian-forest-gallery-2.jpg"],
    history:
      "Often woven into Scandinavian storytelling, the Norwegian Forest Cat is imagined among snow, timber, and steep rooflines where durability mattered.",
    personality:
      "Measured, confident, and less theatrical than its size suggests. It tends to observe first and commit second.",
    careNotes: ["Seasonal brushing helps with coat changes.", "Strong climbing furniture suits their build.", "They prefer room to move over constant handling."],
    highlightFacts: ["Its profile is often described as architectural.", "Built for cold-weather narratives.", "Balances grandeur with a restrained temperament."],
    relatedSlugs: ["maine-coon", "siberian"],
    featured: true,
    featuredOrder: 2,
    eraOrTheme: "Myth and mountain timber",
    exhibitionLabel: "Northern room",
  },
  {
    slug: "siamese",
    name: "Siamese",
    region: "Asia",
    countryOrOrigin: "Thailand",
    summary:
      "A vocal, high-contrast icon whose sleek lines and social intensity have made it one of the most recognisable cats in the world.",
    traits: ["colour points", "sleek frame", "vocal", "social"],
    temperament: ["talkative", "intelligent", "demanding"],
    lifespan: "12-20 years",
    weightRange: "2.5-5.5 kg",
    coat: "Short, fine, close-lying",
    heroImage: "/images/cats/siamese-hero.jpg",
    galleryImages: ["/images/cats/siamese-gallery-1.jpg", "/images/cats/siamese-gallery-2.jpg"],
    history:
      "Rooted in the kingdom of Siam, the breed travelled from royal and ceremonial associations into global popular culture while keeping its unmistakable silhouette.",
    personality:
      "A cat that treats silence as a design flaw. Siamese cats make their presence known and often prefer active companionship.",
    careNotes: ["They do best with frequent interaction.", "Short coats are easy to maintain.", "Puzzle toys and routines help channel their intensity."],
    highlightFacts: ["One of the clearest examples of a breed with instant visual identity.", "Excellent for exhibits about global recognition.", "Turns any room into a conversation."],
    relatedSlugs: ["japanese-bobtail", "turkish-angora"],
    featured: true,
    featuredOrder: 3,
    eraOrTheme: "Royal modernism",
    exhibitionLabel: "Voice and silhouette",
  },
  {
    slug: "egyptian-mau",
    name: "Egyptian Mau",
    region: "Africa",
    countryOrOrigin: "Egypt",
    summary:
      "A naturally spotted breed with quick reflexes and luminous presence, often framed through the visual history of cats in ancient Egypt.",
    traits: ["natural spots", "athletic", "alert", "luminous gaze"],
    temperament: ["loyal", "sensitive", "fast"],
    lifespan: "12-15 years",
    weightRange: "3-6 kg",
    coat: "Short, fine, silky",
    heroImage: "/images/cats/egyptian-mau-hero.jpg",
    galleryImages: ["/images/cats/egyptian-mau-gallery-1.jpg", "/images/cats/egyptian-mau-gallery-2.jpg"],
    history:
      "The Egyptian Mau is frequently placed in a visual lineage of revered cats, where spotted coats and upright poses echo mural-like elegance.",
    personality:
      "Fast on its feet and selective with affection, this is a breed that rewards patience and a calm environment.",
    careNotes: ["They appreciate predictable spaces.", "Short bursts of play suit their speed.", "Gentle socialisation works better than noisy environments."],
    highlightFacts: ["Among the few naturally spotted domestic breeds.", "Perfect for heritage-focused exhibits.", "Its posture alone sells the room."],
    relatedSlugs: ["abyssinian", "turkish-angora"],
    featured: false,
    featuredOrder: 8,
    eraOrTheme: "Temple echoes",
    exhibitionLabel: "Antiquity corridor",
  },
  {
    slug: "japanese-bobtail",
    name: "Japanese Bobtail",
    region: "Asia",
    countryOrOrigin: "Japan",
    summary:
      "Light-footed and bright, the Japanese Bobtail is known for its short tail, animated posture, and deep ties to Japanese visual culture and folklore.",
    traits: ["pom tail", "high energy", "expressive", "cultural icon"],
    temperament: ["outgoing", "nimble", "interactive"],
    lifespan: "12-16 years",
    weightRange: "2.5-4.5 kg",
    coat: "Short or medium, silky",
    heroImage: "/images/cats/japanese-bobtail-hero.jpg",
    galleryImages: ["/images/cats/japanese-bobtail-gallery-1.jpg", "/images/cats/japanese-bobtail-gallery-2.jpg"],
    history:
      "The breed appears naturally in Japan and is often linked with the maneki-neko image, where a raised paw became a symbol of welcome and luck.",
    personality:
      "Animated, social, and always slightly ahead of the room. It reads like movement made visible.",
    careNotes: ["Play-rich environments keep them satisfied.", "They adapt well when given social stimulation.", "Their lighter coat is relatively low maintenance."],
    highlightFacts: ["The tail shape is unique to each cat.", "Ties the museum directly to cultural symbolism.", "Brings a lively counterpoint to heavier northern breeds."],
    relatedSlugs: ["siamese", "abyssinian"],
    featured: false,
    featuredOrder: 7,
    eraOrTheme: "Kyoto silence and city charm",
    exhibitionLabel: "Cultural symbol",
  },
  {
    slug: "persian",
    name: "Persian",
    region: "Middle East",
    countryOrOrigin: "Iran",
    summary:
      "The Persian remains an icon of softness and spectacle, defined by its cloudlike coat, composed expression, and old-world salon presence.",
    traits: ["long luxurious coat", "serene", "ornamental", "indoor elegance"],
    temperament: ["calm", "gentle", "low-drama"],
    lifespan: "12-17 years",
    weightRange: "3-5.5 kg",
    coat: "Very long, abundant, plush",
    heroImage: "/images/cats/persian-hero.jpg",
    galleryImages: ["/images/cats/persian-gallery-1.jpg", "/images/cats/persian-gallery-2.jpg"],
    history:
      "Persian cats became associated with luxury interiors and portrait-like domestic scenes, where grooming and presentation were part of the breed's appeal.",
    personality:
      "Content to curate the room from a velvet chair. Less interested in chaos, more interested in atmosphere.",
    careNotes: ["Daily grooming is usually necessary.", "Quiet environments suit their temperament.", "Routine eye and coat care matters more here than in short-haired breeds."],
    highlightFacts: ["An emblem of ornamental cat history.", "Pairs well with museum language around salons and portraiture.", "Its silhouette is instantly recognisable even in shadow."],
    relatedSlugs: ["turkish-angora", "egyptian-mau"],
    featured: false,
    featuredOrder: 9,
    eraOrTheme: "Salon portraiture",
    exhibitionLabel: "Soft-focus gallery",
  },
  {
    slug: "abyssinian",
    name: "Abyssinian",
    region: "Africa",
    countryOrOrigin: "Horn of Africa association",
    summary:
      "Abyssinians bring a lithe frame, ticked coat, and restless curiosity that make them feel more like kinetic sketches than sedentary house cats.",
    traits: ["ticked coat", "agile", "curious", "sunlit colouring"],
    temperament: ["active", "clever", "engaged"],
    lifespan: "12-16 years",
    weightRange: "3-5 kg",
    coat: "Short, ticked, warm-toned",
    heroImage: "/images/cats/abyssinian-hero.jpg",
    galleryImages: ["/images/cats/abyssinian-gallery-1.jpg", "/images/cats/abyssinian-gallery-2.jpg"],
    history:
      "Though breed history is debated, the Abyssinian has long been framed through East African associations and admired for a look that feels ancient yet athletic.",
    personality:
      "A room-crossing opportunist. Abyssinians rarely stay decorative for long and prefer action to pose.",
    careNotes: ["They need regular interactive play.", "Their short coat is easy to maintain.", "Best for homes that enjoy a cat in motion."],
    highlightFacts: ["The ticked coat creates subtle colour depth.", "Excellent for displays about movement and light.", "Feels elegant without becoming delicate."],
    relatedSlugs: ["egyptian-mau", "japanese-bobtail"],
    featured: false,
    featuredOrder: 6,
    eraOrTheme: "Sunlit agility",
    exhibitionLabel: "Motion study",
  },
  {
    slug: "siberian",
    name: "Siberian",
    region: "Europe",
    countryOrOrigin: "Russia",
    summary:
      "A robust forest breed with a rounded strength, triple coat, and calm confidence shaped by cold-weather survival.",
    traits: ["triple coat", "robust", "winter breed", "spring-loaded jumps"],
    temperament: ["easygoing", "bold", "affectionate"],
    lifespan: "11-18 years",
    weightRange: "4.5-9 kg",
    coat: "Semi-long, dense, triple layered",
    heroImage: "/images/cats/siberian-hero.jpg",
    galleryImages: ["/images/cats/siberian-gallery-1.jpg", "/images/cats/siberian-gallery-2.jpg"],
    history:
      "The Siberian is tied to northern households and wooded landscapes, where durability and warmth mattered more than ornamental excess.",
    personality:
      "Grounded, capable, and quietly playful. A cat that feels built rather than styled.",
    careNotes: ["Routine coat care is needed, especially during shedding seasons.", "They benefit from room to climb and leap.", "Balanced play and quiet companionship suit them well."],
    highlightFacts: ["The coat is an engineering marvel.", "Adds another strong northern counterweight to the dataset.", "Feels equally suitable for folklore and practical domestic narratives."],
    relatedSlugs: ["norwegian-forest", "maine-coon"],
    featured: true,
    featuredOrder: 5,
    eraOrTheme: "Cold-climate resilience",
    exhibitionLabel: "Winter study",
  },
];

const regionCopy: Record<WorldRegion, Omit<RegionHighlight, "featuredCats">> = {
  Africa: {
    slug: "africa",
    name: "Africa",
    headline: "Sunlit rooms of speed, heritage, and clean-lined elegance.",
    description:
      "African-linked entries in the museum favour luminous coats, agile bodies, and stories that bridge antiquity with movement.",
    image: "/images/regions/africa.jpg",
    culturalNotes: ["Ancient visual history gives these rooms strong symbolic weight.", "Warm palettes and athletic silhouettes dominate the mood."],
  },
  Asia: {
    slug: "asia",
    name: "Asia",
    headline: "Expressive cats shaped by ritual, symbolism, and urban grace.",
    description:
      "From royal Siamese drama to the bright charm of the Japanese Bobtail, these rooms combine strong cultural memory with unmistakable silhouettes.",
    image: "/images/regions/asia.jpg",
    culturalNotes: ["High-recognition breeds anchor the gallery.", "Folklore and domestic ritual sit close together here."],
  },
  Europe: {
    slug: "europe",
    name: "Europe",
    headline: "Forests, snow light, and heavy coats built for difficult weather.",
    description:
      "European entries lean into tactile density, mythic atmosphere, and the visual drama of northern landscapes.",
    image: "/images/regions/europe.jpg",
    culturalNotes: ["This is the museum's cold-climate wing.", "Texture and architecture matter as much as personality."],
  },
  "Middle East": {
    slug: "middle-east",
    name: "Middle East",
    headline: "Salon poise, silk movement, and long histories of admiration.",
    description:
      "These rooms emphasise refinement, ornamental beauty, and the connection between cats and interiors designed for stillness and display.",
    image: "/images/regions/middle-east.jpg",
    culturalNotes: ["Elegance here is theatrical but controlled.", "These cats reward close looking rather than quick scanning."],
  },
  "North America": {
    slug: "north-america",
    name: "North America",
    headline: "Harbour legends and giant winter coats with surprisingly soft manners.",
    description:
      "North America's gallery opens with substantial bodies, pragmatic origin stories, and cats that feel built for weather and work.",
    image: "/images/regions/north-america.jpg",
    culturalNotes: ["Scale is the immediate visual hook.", "Utility and warmth live in the same frame."],
  },
  "South America": {
    slug: "south-america",
    name: "South America",
    headline: "Reserved for future acquisitions.",
    description:
      "The museum architecture supports expansion into new regional stories without reworking the data model.",
    image: "/images/regions/south-america.jpg",
    culturalNotes: ["No featured cats yet.", "The structure is ready when the collection grows."],
  },
};

export function getAllCats(): CatEntry[] {
  return [...catEntries].sort((left, right) => left.name.localeCompare(right.name));
}

export function getAll(): CatEntry[] {
  return getAllCats();
}

export function getCatBySlug(slug: string): CatEntry | undefined {
  return catEntries.find((entry) => entry.slug === slug);
}

export function getBySlug(slug: string): CatEntry | undefined {
  return getCatBySlug(slug);
}

export function getFeaturedCats(limit?: number): CatEntry[] {
  const featuredCats = [...catEntries]
    .filter((entry) => entry.featured)
    .sort((left, right) => left.featuredOrder - right.featuredOrder);

  return typeof limit === "number" ? featuredCats.slice(0, limit) : featuredCats;
}

export function getFeatured(limit?: number): CatEntry[] {
  return getFeaturedCats(limit);
}

export function getCatsByRegion(region: WorldRegion): CatEntry[] {
  return catEntries
    .filter((entry) => entry.region === region)
    .sort((left, right) => left.featuredOrder - right.featuredOrder || left.name.localeCompare(right.name));
}

export function getByRegion(region: WorldRegion): CatEntry[] {
  return getCatsByRegion(region);
}

export function getWorldRegions(): RegionHighlight[] {
  return Object.values(regionCopy)
    .map((region) => ({
      ...region,
      featuredCats: getCatsByRegion(region.name).slice(0, 3).map((entry) => ({
        slug: entry.slug,
        name: entry.name,
        summary: entry.summary,
        countryOrOrigin: entry.countryOrOrigin,
        heroImage: entry.heroImage,
      })),
    }))
    .filter((region) => region.featuredCats.length > 0);
}

const DEFAULT_IMAGE_FALLBACK = "https://source.unsplash.com/1200x900/?cat,portrait";

export function resolveCatImageUrl(imagePath: string | undefined, seed: string): string {
  if (!imagePath) {
    return `${DEFAULT_IMAGE_FALLBACK}&sig=${encodeURIComponent(seed)}`;
  }

  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }

  if (imagePath.startsWith("/images/")) {
    return `https://source.unsplash.com/1200x900/?cat,${encodeURIComponent(seed)}`;
  }

  return imagePath;
}
