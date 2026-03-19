export type NavLink = {
  href: string;
  label: string;
  description?: string;
};

export const siteTitle = "Cat Museum";

export const navigationLinks: NavLink[] = [
  { href: "/", label: "Home", description: "Return to the grand entrance" },
  { href: "/exhibits", label: "Exhibits", description: "Curated stories and featured cats" },
  { href: "/breeds", label: "Breeds", description: "A growing catalogue of cat lineages" },
  { href: "/world", label: "World", description: "Cats through geography and culture" },
  { href: "/visit", label: "Visit", description: "Plan your digital museum visit" },
];

export const footerColumns = [
  {
    heading: "Explore",
    links: navigationLinks,
  },
  {
    heading: "Curatorial trail",
    links: [
      { href: "/about", label: "About the museum" },
      { href: "/exhibits", label: "Featured exhibits" },
      { href: "/world", label: "Regional highlights" },
    ],
  },
];

export const featuredExhibits = [
  {
    title: "Hall of Ancestry",
    blurb: "From temple companions to shipboard survivors, trace how cats became quietly global icons.",
    href: "/exhibits",
    meta: "Editorial exhibit",
  },
  {
    title: "Breed Portraits",
    blurb: "Meet sculptural, wild-looking, and impossibly plush lineages with quick curator notes.",
    href: "/breeds",
    meta: "Collection preview",
  },
  {
    title: "World Rooms",
    blurb: "See how geography, folklore, and climate shape the stories people tell about cats.",
    href: "/world",
    meta: "Regional trail",
  },
] as const;

export const galleryHighlights = [
  {
    title: "Kyoto silence",
    text: "A restrained room devoted to cats in woodblock prints, tea houses, and quiet domestic rituals.",
  },
  {
    title: "Mediterranean windows",
    text: "Sun-warmed courtyards, harbor legends, and cats woven into coastal daily life.",
  },
  {
    title: "Northern winter coats",
    text: "Dense fur, sturdy bodies, and exhibition notes on adaptation in colder climates.",
  },
] as const;

export const visitMoments = [
  "Start with the entrance hall for a curator-led overview.",
  "Move into breed portraits when you want structured discovery.",
  "Finish in the world rooms to see cats through place and culture.",
] as const;
