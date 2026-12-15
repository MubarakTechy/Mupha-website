import { IMAGES, type ImageKey } from "./images";

/**
 * STATUS controls how a photo is presented:
 *  - "completed"   finished, real project photograph
 *  - "in-progress" real on-site photograph, work still under construction
 *  - "concept"     design visualisation / reference image (NOT shown as a completed project)
 */
export type ProjectStatus = "completed" | "in-progress" | "concept";
export type ProjectCategory =
  | "Ceiling Designs"
  | "TV Walls"
  | "Feature Walls"
  | "Work in Progress"
  | "Design Concepts";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  image: ImageKey;
  alt: string;
  description: string;
  service?: string; // service slug
};

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  completed: "Completed work",
  "in-progress": "On site: in progress",
  concept: "Design concept",
};

/** Any image whose key starts with "c-" is a concept visualisation. */
export const isConcept = (key: ImageKey) => key.startsWith("c-");

/**
 * Normalise a project so:
 *  - concept images are ALWAYS status "concept" and category "Design Concepts"
 *  - real images can never be labelled as concept
 */
const normaliseProject = (p: Project): Project => {
  const concept = isConcept(p.image);
  return {
    ...p,
    status: concept ? "concept" : p.status === "concept" ? "completed" : p.status,
    category: concept ? "Design Concepts" : p.category,
  };
};

const RAW_PROJECTS: Project[] = [
  // ---- Completed ceilings
  {
    slug: "cove-lit-geometric-ceiling",
    title: "Cove-Lit Geometric Ceiling",
    category: "Ceiling Designs",
    status: "completed",
    image: "fan-cove-ceiling",
    service: "pop-ceiling-designs",
    alt: "Geometric gypsum ceiling with warm LED cove lighting, recessed spotlights and a ceiling fan",
    description: "A geometric gypsum ceiling with warm LED light lines tracing the shapes, recessed spotlights and a ceiling fan integrated into the composition.",
  },
  {
    slug: "layered-rounded-pop-ceiling",
    title: "Layered Rounded POP Ceiling",
    category: "Ceiling Designs",
    status: "completed",
    image: "layered-ceiling",
    service: "pop-ceiling-designs",
    alt: "White POP ceiling with rounded stepped layers photographed from below",
    description: "Stepped POP layers with softly rounded corners, finished smooth and painted white for a clean, understated feature ceiling.",
  },
  {
    slug: "panelled-pop-ceiling",
    title: "Panelled POP Ceiling Design",
    category: "Ceiling Designs",
    status: "completed",
    image: "panel-ceiling",
    service: "pop-ceiling-designs",
    alt: "POP ceiling with rounded rectangular panels and raised borders",
    description: "Nested rounded-rectangle panels with raised borders create a structured pattern across the ceiling plane.",
  },
  {
    slug: "recessed-tray-ceiling",
    title: "Recessed Tray Ceiling",
    category: "Ceiling Designs",
    status: "completed",
    image: "tray-ceiling",
    service: "gypsum-ceiling-installation",
    alt: "Finished room with a recessed tray gypsum ceiling and downlights, balcony door in the background",
    description: "A recessed tray ceiling with softened corners and downlights in a freshly finished room.",
  },
  {
    slug: "stepped-ceiling-open-plan",
    title: "Stepped Ceiling in an Open-Plan Space",
    category: "Ceiling Designs",
    status: "completed",
    image: "stepped-ceiling",
    service: "interior-finishing",
    alt: "Stepped angular POP ceiling in a large open-plan room under finishing",
    description: "Angular stepped layers define the ceiling of a large open room that is still being finished.",
  },
  {
    slug: "lobby-ceiling-light-channels",
    title: "Lobby Ceiling with Sculpted Light Channels",
    category: "Ceiling Designs",
    status: "completed",
    image: "lobby-ceiling",
    service: "gypsum-ceiling-installation",
    alt: "Tall lobby ceiling with sculpted triangular light channels and recessed squares",
    description: "Triangular light channels and recessed lighting shapes run across the ceiling of a tall public-facing interior.",
  },
  {
    slug: "backlit-angular-ceiling",
    title: "Backlit Angular Ceiling Detail",
    category: "Ceiling Designs",
    status: "completed",
    image: "angular-ceiling",
    service: "pop-ceiling-designs",
    alt: "Angular ceiling with stepped shapes lit by warm concealed LED lighting",
    description: "Angled steps with concealed warm lighting cast a soft glow around the ceiling edge.",
  },


  // ---- TV walls
  
  // ---- TV walls

  {
    slug: "slatted-tv-wall-led-lighting",
    title: "Slatted TV Wall with LED Lighting",
    category: "TV Walls",
    status: "completed",
    image: "slat-tv-wall",
    service: "tv-wall-feature-walls",
    alt: "TV wall with vertical wood slats, rounded panel, LED edge lighting and a floating console",
    description: "Vertical slat panelling, a rounded TV panel with edge lighting and a floating console with underlighting.",
  },
  {
    slug: "gypsum-tv-wall-framing",
    title: "TV Wall Framing: Gypsum Stage",
    category: "TV Walls",
    status: "in-progress",
    image: "tv-wall-frame",
    service: "tv-wall-feature-walls",
    alt: "Gypsum board TV wall with rounded niches and a framed centre panel before painting",
    description: "A TV wall at gypsum board stage: rounded niches either side of a framed centre panel, with the surrounding ceiling drop already formed.",
  },
  {
    slug: "luxury-marble-tv-wall",
    title: "Luxury Marble TV Feature Wall",
    category: "TV Walls",
    status: "completed",
    image: "marble-tv-wall",
    service: "tv-wall-feature-walls",
    alt: "Luxury marble TV feature wall with floating console and elegant LED lighting",
    description: "A sophisticated entertainment wall featuring marble-effect panels, concealed lighting and a sleek floating TV console.",
  },
  {
    slug: "modern-fluted-panel-tv-wall",
    title: "Modern Fluted Panel TV Wall",
    category: "TV Walls",
    status: "completed",
    image: "fluted-panel-tv-wall",
    service: "tv-wall-feature-walls",
    alt: "Modern TV feature wall with vertical fluted panels and warm accent lighting",
    description: "A contemporary TV feature wall combining textured vertical panelling, warm lighting and a minimalist floating cabinet.",
  },
  {
    slug: "minimalist-floating-tv-wall",
    title: "Minimalist Floating TV Wall",
    category: "TV Walls",
    status: "completed",
    image: "minimalist-floating-tv-wall",
    service: "tv-wall-feature-walls",
    alt: "Minimalist wall-mounted television with floating storage cabinet and concealed lighting",
    description: "A clean and understated TV installation with a floating storage unit, seamless wall finishes and subtle ambient lighting.",
  },
  {
    slug: "geometric-gypsum-tv-feature-wall",
    title: "Geometric Gypsum TV Feature Wall",
    category: "TV Walls",
    status: "completed",
    image: "geometric-gypsum-tv-wall",
    service: "tv-wall-feature-walls",
    alt: "Geometric gypsum TV feature wall with decorative three-dimensional wall panels",
    description: "A distinctive geometric feature wall with sculpted gypsum details, modern finishes and integrated accent lighting.",
  },
  {
    slug: "marble-wood-combination-tv-wall",
    title: "Marble and Wood Combination TV Wall",
    category: "TV Walls",
    status: "completed",
    image: "marble-wood-tv-wall",
    service: "tv-wall-feature-walls",
    alt: "Luxury TV wall combining marble-effect panels, warm wood slats and floating cabinetry",
    description: "A balanced combination of marble-effect finishes and natural wood detailing, complemented by illuminated display sections.",
  },
  {
    slug: "modern-tv-wall-display-niches",
    title: "TV Wall with Illuminated Display Niches",
    category: "TV Walls",
    status: "completed",
    image: "tv-wall-display-niches",
    service: "tv-wall-feature-walls",
    alt: "Contemporary TV feature wall with built-in decorative niches and LED lighting",
    description: "A functional entertainment feature wall with recessed display niches, integrated LED lighting and custom floating storage.",
  },


  // ---- Feature walls

  
  {
  slug: "soundproofing-installation",
  title: "Professional Soundproofing Installation",
  category: "Feature Walls",
  status: "completed",
  image: "soundproffing2",
  service: "soundproofing",
  alt: "Modern interior fitted with professional acoustic soundproofing panels",
  description: "Acoustic soundproofing designed to reduce unwanted noise and create a quieter, more comfortable indoor environment.",
},






  {
    slug: "layered-petal-feature-wall",
    title: "Layered Petal Feature Wall",
    category: "Feature Walls",
    status: "completed",
    image: "petal-wall",
    service: "tv-wall-feature-walls",
    alt: "Large layered organic feature wall with concentric petal shapes and warm edge lighting",
    description: "Concentric layers form a sculpted, backlit feature wall, each ring edge-lit so it reads as depth rather than a flat pattern.",
  },
  {
  slug: "acoustic-wall-soundproofing",
  title: "Acoustic Wall Soundproofing",
  category: "Feature Walls",
  status: "completed",
  image: "soundproffing3",
  service: "soundproofing",
  alt: "Interior wall fitted with acoustic panels for improved noise reduction",
  description: "Acoustic wall treatment designed to reduce noise transmission and create a quieter, more comfortable indoor space.",
},
  {
    slug: "sculpted-backlit-wall-panel",
    title: "Sculpted Backlit Wall Panel",
    category: "Feature Walls",
    status: "completed",
    image: "organic-wall",
    service: "tv-wall-feature-walls",
    alt: "Wall panel with flowing wave edges and a circular cut-out lit from behind",
    description: "A flowing-edged wall panel with a circular cut-out, lit from behind to float away from the wall.",
  },
  {
  slug: "studio-acoustic-treatment",
  title: "Studio Acoustic Treatment",
  category: "Feature Walls",
  status: "completed",
  image: "tudio-acoustic-treatment",
  service: "soundproofing",
  alt: "Studio interior featuring acoustic wall panels for improved sound control",
  description: "Acoustic panels strategically installed to control sound reflections and create a more balanced listening environment.",
},
  {
    slug: "backlit-circle-cutout-wall",
    title: "Backlit Circle Cut-Out Wall",
    category: "Feature Walls",
    status: "completed",
    image: "circle-wall",
    service: "tv-wall-feature-walls",
    alt: "Fluted wall with backlit circular cut-outs beside a window and indoor planter",
    description: "Fluted wall surfaces with circular cut-outs and edge lighting, set beside a window and a planter.",
  },
  {
    slug: "triangular-wood-slat-feature-wall",
    title: "Triangular Feature Wall with Wood Slats",
    category: "Feature Walls",
    status: "completed",
    image: "triangle-wood-wall",
    service: "tv-wall-feature-walls",
    alt: "Triangular fluted feature wall edged with LED strip against warm wood slat panelling",
    description: "A triangular fluted panel outlined in LED light against wood slat panelling.",
  },
  {
    slug: "backlit-triangle-panel-wall",
    title: "Backlit Triangle Panel Wall",
    category: "Feature Walls",
    status: "completed",
    image: "triangle-panel-wall",
    service: "tv-wall-feature-walls",
    alt: "Wall of grey rounded triangular panels separated by glowing light gaps",
    description: "Rounded triangular panels separated by thin light gaps, so the wall glows through its own pattern.",
  },
  {
  slug: "soundproof-ceiling-installation",
  title: "Soundproof Ceiling Installation",
  category: "Feature Walls",
  status: "completed",
  image: "soundproffing2",
  service: "soundproofing",
  alt: "Professionally installed soundproof ceiling system in a modern interior",
  description: "A carefully installed ceiling system that helps minimize unwanted noise while maintaining a clean, refined finish.",
},

  // ---- Work in progress
  {
    slug: "circular-ceiling-detail-in-progress",
    title: "Circular Ceiling Detail: In Progress",
    category: "Work in Progress",
    status: "in-progress",
    image: "wip-circular-a",
    service: "pop-ceiling-designs",
    alt: "Ceiling with concentric circular detailing under construction, joints visible before painting",
    description: "Concentric circular detailing taking shape in a rounded-border ceiling, photographed before final finishing.",
  },
  {
    slug: "circular-feature-gypsum-stage",
    title: "Circular Ceiling Feature: Gypsum Stage",
    category: "Work in Progress",
    status: "in-progress",
    image: "wip-circular-b",
    service: "gypsum-ceiling-installation",
    alt: "Gypsum board ceiling with a circular ring feature and taped joints",
    description: "A ring feature set into a gypsum board ceiling, with joints taped and awaiting the final coats.",
  },
  {
    slug: "x-braced-ceiling-framing",
    title: "X-Braced Ceiling: Board Stage",
    category: "Work in Progress",
    status: "in-progress",
    image: "wip-x-brace",
    service: "gypsum-ceiling-installation",
    alt: "Gypsum ceiling with a large crossed X pattern and downlight openings during installation",
    description: "A crossed-diagonal gypsum ceiling pattern with downlight openings cut in, during installation.",
  },
  {
    slug: "layered-square-ceiling-in-progress",
    title: "Layered Square Ceiling: In Progress",
    category: "Work in Progress",
    status: "in-progress",
    image: "wip-layered",
    service: "pop-ceiling-designs",
    alt: "Layered POP ceiling with overlapping rounded squares under construction",
    description: "Overlapping rounded squares forming a layered centre feature inside a recessed ceiling border.",
  },

  // ---- Design concepts (visualisations: not presented as completed work)
  {
    slug: "concept-bedroom-feature-wall",
    title: "Concept: Bedroom Feature Wall",
    category: "Design Concepts",
    status: "concept",
    image: "c-bedroom-wall",
    service: "tv-wall-feature-walls",
    alt: "Design concept of a bedroom with panelled headboard wall, cove lighting and ring pendant",
    description: "A visualisation of a panelled bedroom wall with concealed lighting.",
  },
  {
    slug: "concept-wave-cove-bedroom",
    title: "Concept: Wave Cove Bedroom Wall",
    category: "Design Concepts",
    status: "concept",
    image: "c-bed-wave",
    service: "tv-wall-feature-walls",
    alt: "Design concept of a bedroom with a wave-shaped cove above fluted wall panelling",
    description: "A visualisation of a wave-profile ceiling cove above fluted panelling.",
  },
  {
    slug: "concept-living-room-ceiling",
    title: "Concept: Curved Living Room Ceiling",
    category: "Design Concepts",
    status: "concept",
    image: "c-living-ceiling",
    service: "pop-ceiling-designs",
    alt: "Design concept of a living room with curved lit ceiling bands",
    description: "A visualisation of flowing, cove-lit ceiling curves in a large living space.",
  },
  {
    slug: "concept-bedroom-ceiling",
    title: "Concept: Bedroom Ceiling & Panelling",
    category: "Design Concepts",
    status: "concept",
    image: "c-bedroom-ceiling",
    service: "pop-ceiling-designs",
    alt: "Design concept of a bedroom with a layered lit ceiling and panelled headboard wall",
    description: "A visualisation of a layered lit ceiling above a panelled headboard wall.",
  },
  {
    slug: "concept-linear-light-wall",
    title: "Concept: Linear Light Feature Wall",
    category: "Design Concepts",
    status: "concept",
    image: "c-massive-wall",
    service: "tv-wall-feature-walls",
    alt: "Design concept of a tall lounge wall with stepped linear lighting",
    description: "A visualisation of stepped linear lighting on a tall feature wall.",
  },
  {
    slug: "concept-lounge-light-slots",
    title: "Concept: Double-Height Lounge",
    category: "Design Concepts",
    status: "concept",
    image: "c-lounge-slats",
    service: "interior-finishing",
    alt: "Design concept of a double-height lounge with vertical light slots",
    description: "A visualisation of vertical light slots on a double-height wall.",
  },
  {
    slug: "concept-illuminated-wall-panel",
    title: "Concept: Illuminated Wall Panel",
    category: "Design Concepts",
    status: "concept",
    image: "c-living-wall",
    service: "tv-wall-feature-walls",
    alt: "Design concept of a living room with a backlit rectangular wall panel",
    description: "A visualisation of a backlit composite wall panel above a sofa.",
  },
  {
    slug: "concept-vertical-light-bars",
    title: "Concept: Vertical Light-Bar Wall",
    category: "Design Concepts",
    status: "concept",
    image: "c-light-bars",
    service: "tv-wall-feature-walls",
    alt: "Design concept of a living room wall with vertical timber light bars",
    description: "A visualisation of vertical timber light bars of varying lengths.",
  },
  {
    slug: "concept-gypsum-partition",
    title: "Concept: Gypsum Partition Wall",
    category: "Design Concepts",
    status: "concept",
    image: "c-partition-a",
    service: "interior-partitioning",
    alt: "Design concept of a gypsum board partition wall dividing an open room",
    description: "A visualisation of a gypsum partition dividing an open-plan space.",
  },
  {
    slug: "concept-partition-display-niches",
    title: "Concept: Partition with Display Niches",
    category: "Design Concepts",
    status: "concept",
    image: "c-partition-b",
    service: "interior-partitioning",
    alt: "Design concept of a partition wall with lit display niches between living and dining areas",
    description: "A visualisation of a partition with lit display niches.",
  },
  {
    slug: "concept-corridor-ceiling",
    title: "Concept: Corridor Cove Ceiling",
    category: "Design Concepts",
    status: "concept",
    image: "c-corridor",
    service: "gypsum-ceiling-installation",
    alt: "Design concept of a corridor with a series of cove-lit ceiling drops",
    description: "A visualisation of a corridor ceiling with repeating cove-lit drops.",
  },
  {
    slug: "concept-square-cove-ceiling",
    title: "Concept: Square Cove Ceiling",
    category: "Design Concepts",
    status: "concept",
    image: "c-square-cove",
    service: "pop-ceiling-designs",
    alt: "Design concept of a square recessed ceiling with a glowing cove edge",
    description: "A visualisation of a square ceiling recess with a soft glowing edge.",
  },
  {
    slug: "concept-curved-cove-ceiling",
    title: "Concept: Curved Cove Ceiling",
    category: "Design Concepts",
    status: "concept",
    image: "c-curved-cove",
    service: "pop-ceiling-designs",
    alt: "Design concept of a curved recessed ceiling with a glowing cove edge",
    description: "A visualisation of a curved ceiling recess with a soft glowing edge.",
  },
  {
    slug: "concept-floating-layered-ceiling",
    title: "Concept: Floating Layered Ceiling",
    category: "Design Concepts",
    status: "concept",
    image: "c-floating-layered",
    service: "pop-ceiling-designs",
    alt: "Modern floating layered POP ceiling with concealed LED strip lighting",
    description: "A sophisticated layered ceiling design featuring floating gypsum panels and concealed lighting.",
  },
  {
    slug: "concept-circular-recessed-ceiling",
    title: "Concept: Circular Recessed Ceiling",
    category: "Design Concepts",
    status: "concept",
    image: "c-circular-recessed",
    service: "pop-ceiling-designs",
    alt: "Luxury circular recessed gypsum ceiling with elegant LED illumination",
    description: "A contemporary circular ceiling design that creates a beautiful focal point with soft ambient lighting.",
  },
  {
    slug: "concept-geometric-ceiling-design",
    title: "Concept: Geometric Ceiling Design",
    category: "Design Concepts",
    status: "concept",
    image: "c-geometric-ceiling",
    service: "pop-ceiling-designs",
    alt: "Contemporary geometric POP ceiling with intersecting recessed panels",
    description: "A bold geometric ceiling concept combining structured gypsum patterns and modern architectural lighting.",
  },
  {
    slug: "concept-wood-and-gypsum-ceiling",
    title: "Concept: Wood and Gypsum Ceiling",
    category: "Design Concepts",
    status: "concept",
    image: "c-wood-gypsum",
    service: "pop-ceiling-designs",
    alt: "Modern ceiling combining decorative wooden slats and gypsum panels",
    description: "A warm contemporary ceiling concept combining natural wood finishes with elegant gypsum detailing.",
  },
  {
    slug: "concept-linear-lighting-ceiling",
    title: "Concept: Linear Lighting Ceiling",
    category: "Design Concepts",
    status: "concept",
    image: "c-linear-lighting",
    service: "pop-ceiling-designs",
    alt: "Minimalist gypsum ceiling featuring integrated linear LED lighting",
    description: "A clean architectural ceiling design featuring recessed linear lighting for a refined modern interior.",
  },
  {
    slug: "concept-luxury-bedroom-ceiling",
    title: "Concept: Luxury Bedroom Ceiling",
    category: "Design Concepts",
    status: "concept",
    image: "c-luxury-bedroom",
    service: "pop-ceiling-designs",
    alt: "Luxury bedroom with elegant recessed POP ceiling and warm ambient lighting",
    description: "A calming bedroom ceiling concept combining subtle gypsum detailing with warm indirect illumination.",
  },
  {
    slug: "concept-decorative-gypsum-feature-wall",
    title: "Concept: Decorative Gypsum Feature Wall",
    category: "Design Concepts",
    status: "concept",
    image: "c-gypsum-feature-wall",
    service: "gypsum-partitions",
    alt: "Modern decorative gypsum feature wall with elegant architectural detailing",
    description: "A contemporary feature wall concept using decorative gypsum panels to add depth and character to an interior.",
  },
];

/** All projects, normalised so status/category always match the image type. */
export const PROJECTS: Project[] = RAW_PROJECTS.map(normaliseProject);

/**
 * Categories for the UI tabs.
 * Note: We deliberately DO NOT include "All Work" here. 
 * Your UI already has an "All work" button hardcoded (as seen in the screenshot).
 */
export const CATEGORIES: ProjectCategory[] = [
  "Ceiling Designs",
  "TV Walls",
  "Feature Walls",
  "Work in Progress",
  "Design Concepts",
];

/**
 * THE FIX: Handles both "All work" (from your UI) and "All Work" / "All" 
 * so it always returns every single project (real + concepts + in-progress).
 */
export const filterProjects = (category: string): Project[] => {
  const norm = category.toLowerCase().replace(/\s+/g, "");
  
  // Catch any variation of "All Work"
  if (norm === "allwork" || norm === "all" || norm === "everything" || norm === "") {
    return PROJECTS; // Returns all 37 projects
  }

  // Otherwise, filter by the exact category name
  return PROJECTS.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
};

/** Lookup helpers */
export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const imageOf = (p: Project) => IMAGES[p.image];

/** Real (non-concept) work only */
export const REAL_PROJECTS = PROJECTS.filter((p) => p.status !== "concept");

/** Concept visualisations only */
export const CONCEPT_PROJECTS = PROJECTS.filter((p) => p.status === "concept");

/** Everything — real + concepts, guaranteed complete */
export const ALL_PROJECTS = PROJECTS;

/** Projects for a given service slug */
export const getProjectsByService = (serviceSlug: string) =>
  PROJECTS.filter((p) => p.service === serviceSlug);

/** Group every project by category (used to render full galleries) */
export const PROJECTS_BY_CATEGORY = CATEGORIES.reduce((acc, cat) => {
  acc[cat] = PROJECTS.filter((p) => p.category === cat);
  return acc;
}, {} as Record<ProjectCategory, Project[]>);