// Central site registry: pages, accents, hero videos, posters.
// Drives the client-side router, navbar, and PageHero.

export type Accent =
  | "gold"
  | "emerald"
  | "teal"
  | "amber"
  | "rose"
  | "violet"
  | "sky";

export type PageId =
  | "home"
  | "about"
  | "academics"
  | "admissions"
  | "campus"
  | "facilities"
  | "faculty"
  | "results"
  | "news"
  | "gallery"
  | "contact"
  | "apply";

export type CTA = {
  label: string;
  to: PageId;
  variant: "primary" | "ghost";
  icon?: "arrow" | "play" | "file" | "calendar" | "compass";
};

export type PageMeta = {
  id: PageId;
  navLabel: string;
  shortLabel: string;
  accent: Accent;
  video: string;
  poster: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  ctas: CTA[];
  // mega menu grouping for navbar
  group?: "about" | "academics" | "admissions";
};

// Verified, openly-licensed education stock videos (Wikimedia Commons).
// These load reliably in-browser; poster images show instantly as fallback.
const V = {
  campusAerial:
    "https://upload.wikimedia.org/wikipedia/commons/1/1a/Linnanmaa_University_of_Oulu_20260118.webm",
  campusTour:
    "https://upload.wikimedia.org/wikipedia/commons/9/95/The_Campus_Tour_Experience_-_The_University_of_Alabama.webm",
  quantum:
    "https://upload.wikimedia.org/wikipedia/commons/b/b3/Physics_-_Quantum_Physics.webm",
  gradEdited:
    "https://upload.wikimedia.org/wikipedia/commons/8/8b/Graduation_video_2017_%28edited%29.webm",
  sports:
    "https://upload.wikimedia.org/wikipedia/commons/5/5a/School_Sports_Comrel_%281008572%29.webm",
  chemistryRainbow:
    "https://upload.wikimedia.org/wikipedia/commons/b/b7/Tomato_Juice_Rainbow.webm",
  lesson:
    "https://upload.wikimedia.org/wikipedia/commons/e/ef/Vera_Linkova_poetry_lesson_with_children_2017.webm",
  gradCeremony:
    "https://upload.wikimedia.org/wikipedia/commons/3/32/Graduation_Ceremony_%281008568%29.webm",
  gradGarden:
    "https://upload.wikimedia.org/wikipedia/commons/8/8f/Graduation_ceremony_at_Garden_City_college_%28GCCST%29%2C_Khartoum%2C_Sudan_-_Feb_8%2C_2013.webm",
  gummiBear:
    "https://upload.wikimedia.org/wikipedia/commons/0/04/Potassium_chlorate_and_gummi_bear_experiment.webm",
};

export const PAGES: Record<PageId, PageMeta> = {
  home: {
    id: "home",
    navLabel: "Home",
    shortLabel: "Home",
    accent: "gold",
    video: V.campusAerial,
    poster: "/gen/hero-poster.png",
    eyebrow: "Abbottabad · Pakistan · Est. 2005",
    title: "Where Future",
    highlight: "Leaders Begin",
    description:
      "A premier campus nurturing brilliant minds from Grade 6 through FSc — where academic excellence meets a culture of character.",
    ctas: [
      { label: "Apply Now", to: "apply", variant: "primary", icon: "arrow" },
      { label: "Virtual Tour", to: "facilities", variant: "ghost", icon: "play" },
      { label: "Prospectus", to: "admissions", variant: "ghost", icon: "file" },
      { label: "Book a Visit", to: "contact", variant: "ghost", icon: "calendar" },
    ],
  },
  about: {
    id: "about",
    navLabel: "About",
    shortLabel: "About",
    accent: "emerald",
    video: V.campusTour,
    poster: "/gen/campus-life.png",
    eyebrow: "Our Story",
    title: "A campus designed",
    highlight: "for brilliance",
    description:
      "Set against the mountains of Abbottabad, Pine Hills has spent two decades turning curiosity into capability, and students into leaders.",
    ctas: [
      { label: "Explore Campus", to: "campus", variant: "primary", icon: "arrow" },
      { label: "Our Faculty", to: "faculty", variant: "ghost", icon: "play" },
    ],
    group: "about",
  },
  academics: {
    id: "academics",
    navLabel: "Academics",
    shortLabel: "Academics",
    accent: "sky",
    video: V.quantum,
    poster: "/gen/library.png",
    eyebrow: "Grade 6 → FSc",
    title: "A continuum of",
    highlight: "academic excellence",
    description:
      "From the first spark of middle school to the rigour of FSc — a curriculum engineered for FBISE distinction, MDCAT readiness, and a lifetime of learning.",
    ctas: [
      { label: "View Programs", to: "academics", variant: "primary", icon: "arrow" },
      { label: "Faculty", to: "faculty", variant: "ghost", icon: "play" },
    ],
    group: "academics",
  },
  admissions: {
    id: "admissions",
    navLabel: "Admissions",
    shortLabel: "Admissions",
    accent: "rose",
    video: V.gradEdited,
    poster: "/gen/graduation.png",
    eyebrow: "Admissions Open · 2025",
    title: "Begin your",
    highlight: "Pine Hills journey",
    description:
      "A guided, four-step process — from enquiry to enrolment. Every applicant is met with care, clarity, and a clear path forward.",
    ctas: [
      { label: "Apply Online", to: "apply", variant: "primary", icon: "arrow" },
      { label: "Fee & Aid", to: "admissions", variant: "ghost", icon: "file" },
    ],
    group: "admissions",
  },
  campus: {
    id: "campus",
    navLabel: "Campus Life",
    shortLabel: "Campus",
    accent: "amber",
    video: V.sports,
    poster: "/gen/campus-life.png",
    eyebrow: "Life at Pine Hills",
    title: "More than a school —",
    highlight: "a way of life",
    description:
      "Sports galas, science fairs, debates, Olympiads, clubs, and annual days. Where friendships are forged and character is built beyond the classroom.",
    ctas: [
      { label: "Campus Tour", to: "facilities", variant: "primary", icon: "arrow" },
      { label: "View Gallery", to: "gallery", variant: "ghost", icon: "play" },
    ],
  },
  facilities: {
    id: "facilities",
    navLabel: "Facilities",
    shortLabel: "Facilities",
    accent: "teal",
    video: V.chemistryRainbow,
    poster: "/gen/science-lab.png",
    eyebrow: "Spaces for Discovery",
    title: "Spaces engineered",
    highlight: "for discovery",
    description:
      "Eight dedicated science labs, AI & robotics studios, a digital library, sports complex, auditorium, mosque, and transport fleet — purpose-built for brilliance.",
    ctas: [
      { label: "Book a Tour", to: "contact", variant: "primary", icon: "arrow" },
      { label: "Virtual Tour", to: "facilities", variant: "ghost", icon: "compass" },
    ],
  },
  faculty: {
    id: "faculty",
    navLabel: "Faculty",
    shortLabel: "Faculty",
    accent: "violet",
    video: V.lesson,
    poster: "/gen/library.png",
    eyebrow: "Mentors & Educators",
    title: "Mentors who",
    highlight: "inspire greatness",
    description:
      "100+ expert educators — PhDs, MPhils, and subject masters — dedicated to nurturing every student's potential with rigour and care.",
    ctas: [
      { label: "Meet the Faculty", to: "faculty", variant: "primary", icon: "arrow" },
      { label: "Academics", to: "academics", variant: "ghost", icon: "play" },
    ],
  },
  results: {
    id: "results",
    navLabel: "Results",
    shortLabel: "Results",
    accent: "gold",
    video: V.gradCeremony,
    poster: "/gen/graduation.png",
    eyebrow: "Board Results Center",
    title: "Where effort becomes",
    highlight: "excellence",
    description:
      "Search official board results from FBISE, BISE Abbottabad, Peshawar, and Mardan. A legacy of distinction, position holders, and record-breaking achievements.",
    ctas: [
      { label: "Search Results", to: "results", variant: "primary", icon: "arrow" },
      { label: "Achievements", to: "results", variant: "ghost", icon: "play" },
    ],
  },
  news: {
    id: "news",
    navLabel: "News & Events",
    shortLabel: "News",
    accent: "sky",
    video: V.gradGarden,
    poster: "/gen/campus-life.png",
    eyebrow: "Latest from Campus",
    title: "Stories, events &",
    highlight: "celebrations",
    description:
      "Admissions updates, board result announcements, competitions, galas, and achievements — the living pulse of Pine Hills.",
    ctas: [
      { label: "Latest News", to: "news", variant: "primary", icon: "arrow" },
      { label: "Events Calendar", to: "news", variant: "ghost", icon: "calendar" },
    ],
  },
  gallery: {
    id: "gallery",
    navLabel: "Gallery",
    shortLabel: "Gallery",
    accent: "rose",
    video: V.gummiBear,
    poster: "/gen/science-lab.png",
    eyebrow: "Moments on Campus",
    title: "A glimpse of",
    highlight: "life at Pine Hills",
    description:
      "Pinterest-style galleries of campus, events, sports, labs, and graduations — the colour and character of our community.",
    ctas: [
      { label: "Browse Gallery", to: "gallery", variant: "primary", icon: "arrow" },
      { label: "Campus Life", to: "campus", variant: "ghost", icon: "play" },
    ],
  },
  contact: {
    id: "contact",
    navLabel: "Contact",
    shortLabel: "Contact",
    accent: "emerald",
    video: V.campusAerial,
    poster: "/gen/campus-life.png",
    eyebrow: "Visit · Call · Write",
    title: "Come see it",
    highlight: "for yourself",
    description:
      "Schedule a campus visit, speak with our admissions team, or send us a note. We're here to help you find your place at Pine Hills.",
    ctas: [
      { label: "Schedule a Visit", to: "contact", variant: "primary", icon: "calendar" },
      { label: "Apply Now", to: "apply", variant: "ghost", icon: "arrow" },
    ],
  },
  apply: {
    id: "apply",
    navLabel: "Apply",
    shortLabel: "Apply",
    accent: "rose",
    video: V.gradCeremony,
    poster: "/gen/graduation.png",
    eyebrow: "Admissions Application",
    title: "Your application,",
    highlight: "simplified",
    description:
      "A clear, step-by-step online application. Tell us about your student, choose your program, and our team will guide you the rest of the way.",
    ctas: [
      { label: "Start Application", to: "apply", variant: "primary", icon: "arrow" },
      { label: "Admissions Info", to: "admissions", variant: "ghost", icon: "file" },
    ],
  },
};

// Top-level navbar items (primary nav). Mega-menus expand these.
export const PRIMARY_NAV: { id: PageId; mega?: boolean }[] = [
  { id: "home" },
  { id: "about", mega: true },
  { id: "academics", mega: true },
  { id: "admissions", mega: true },
  { id: "campus" },
  { id: "results" },
  { id: "news" },
  { id: "gallery" },
];

export const PAGE_ORDER: PageId[] = [
  "home",
  "about",
  "academics",
  "admissions",
  "campus",
  "facilities",
  "faculty",
  "results",
  "news",
  "gallery",
  "contact",
  "apply",
];

export function accentHex(accent: Accent): string {
  const map: Record<Accent, string> = {
    gold: "#c9a24b",
    emerald: "#10a578",
    teal: "#14b8a6",
    amber: "#f59e0b",
    rose: "#f43f5e",
    violet: "#8b5cf6",
    sky: "#38bdf8",
  };
  return map[accent];
}
