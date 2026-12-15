import type { ImageKey } from "./images";

export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  image: ImageKey;
  gallery: ImageKey[];
  seoTitle: string;
  seoDescription: string;
  problem: string;
  approach: string[];
  benefits: string[];
  applications: string[];
  local: string;
  waMessage: string;
};

export const SERVICES: Service[] = [
  {
    slug: "gypsum-ceiling-installation",
    title: "Gypsum Board Ceiling Installation",
    short: "Gypsum Ceilings",
    summary: "Smooth, level suspended ceilings that hide services, take lighting cleanly and give a room a finished, architectural top line.",
    image: "tray-ceiling",
    gallery: ["fan-cove-ceiling", "stepped-ceiling", "wip-x-brace", "angular-ceiling"],
    seoTitle: "Gypsum Ceiling Installation in Abuja",
    seoDescription:
      "Professional gypsum board ceiling installation in Abuja and across Nigeria for homes, offices and commercial spaces. Request a quotation from Mupha Interior Design.",
    problem:
      "Bare concrete soffits, exposed wiring and uneven slabs make even a well-built room feel unfinished. A gypsum board ceiling gives you a flat, paintable surface, a place for downlights and cove lighting, and a clean way to conceal cabling and ducting.",
    approach: [
      "A gypsum ceiling is a system: a suspended metal framework, boards fixed to it, joints taped and filled, then sanded for painting. The quality of the result depends on how level the frame is set and how carefully the joints are finished, which is why the work shown on our project pages includes stages before paint.",
      "We plan ceiling heights, drops, bulkheads and lighting positions with you before installation starts, so electrical points and fittings land where the design needs them rather than being cut in afterwards.",
    ],
    benefits: [
      "A smooth, level finish ready for paint",
      "Concealed wiring, conduits and services",
      "Flexible lighting: downlights, cove lighting and LED strips",
      "Clean transitions between rooms, drops and bulkheads",
    ],
    applications: ["Living rooms and bedrooms", "Open-plan apartments", "Offices and meeting rooms", "Corridors, lobbies and reception areas"],
    local:
      "Abuja homes and commercial buildings often combine high ceilings with air-conditioning units and lighting layouts that need careful coordination. We build the ceiling around those requirements.",
    waMessage: "Hello Mupha Interior Design, I would like a quotation for gypsum ceiling installation.",
  },
  {
    slug: "pop-ceiling-designs",
    title: "POP Ceiling Designs",
    short: "POP Ceilings",
    summary: "Sculpted plaster-of-Paris ceilings with layered steps, curves and recessed light lines that turn a flat ceiling into a design feature.",
    image: "layered-ceiling",
    gallery: ["panel-ceiling", "fan-cove-ceiling", "wip-circular-a", "wip-layered"],
    seoTitle: "POP Ceiling Designs in Abuja",
    seoDescription:
      "Custom POP ceiling designs in Abuja: layered, curved and cove-lit ceilings for living rooms, bedrooms and commercial interiors. See real work and request a quote.",
    problem:
      "A plain flat ceiling does nothing for a room. POP (plaster of Paris) lets a ceiling carry shape: stepped layers, rounded borders, centre features and light channels that frame the space and set the mood.",
    approach: [
      "POP design starts with the room itself: its proportions, ceiling height, where the furniture sits and what kind of light you want in the evening. From there we develop a pattern, whether a restrained stepped border or a bolder geometric composition, and set it out accurately on site.",
      "Our project gallery includes ceilings photographed during construction, with the board profiles and circular detailing visible before paint, alongside finished, lit ceilings.",
    ],
    benefits: [
      "A bespoke ceiling pattern rather than an off-the-shelf look",
      "Built-in cove lighting that washes the ceiling with soft light",
      "Defined zones in open-plan rooms",
      "Crisp edges and smooth curves with a paint-ready finish",
    ],
    applications: ["Living and dining rooms", "Master bedrooms", "Entrance halls and lobbies", "Showrooms and hospitality spaces"],
    local:
      "POP ceiling design remains one of the most requested interior upgrades in Abuja homes. We help you choose a design that suits the room instead of overwhelming it.",
    waMessage: "Hello Mupha Interior Design, I would like a quotation for a POP ceiling design.",
  },
  {
    slug: "tv-wall-feature-walls",
    title: "TV Wall & Feature Walls",
    short: "TV & Feature Walls",
    summary: "Framed TV walls, slatted panelling and illuminated feature walls that give a room a focal point and hide cables.",
    image: "slat-tv-wall",
    gallery: ["petal-wall", "circle-wall", "organic-wall", "triangle-wood-wall", "tv-wall-frame"],
    seoTitle: "TV Wall Design & Feature Walls in Abuja",
    seoDescription:
      "TV wall design and installation and illuminated feature walls in Abuja: gypsum framing, wood-slat panelling and backlit wall designs. Get a quote from Mupha.",
    problem:
      "A television on a bare wall, with cables hanging down, rarely looks intentional. A designed TV wall or feature wall organises the media equipment, hides the wiring and gives the room a clear focal point.",
    approach: [
      "We frame the wall in gypsum board, building in niches, shelves and cable routes, then finish it with paint, slatted panelling or concealed LED lighting. Because the framing stage is where the design is really made, our gallery shows a TV wall during construction as well as finished feature walls.",
      "Feature walls go beyond the TV: sculpted panels, layered shapes and cut-out patterns with edge lighting turn a single wall into an artwork that works in a living room, lobby or lounge.",
    ],
    benefits: [
      "Concealed cables and a tidy equipment layout",
      "A strong focal point for the room",
      "Integrated lighting for atmosphere at night",
      "Built-in niches, shelves and floating units where required",
    ],
    applications: ["Living rooms", "Bedrooms", "Reception and waiting areas", "Lounges and entertainment spaces"],
    local:
      "In Nigerian homes the TV wall is often the centre of the living room. We design it around your screen size, seating position and power and data points.",
    waMessage: "Hello Mupha Interior Design, I would like a quotation for a TV wall / feature wall.",
  },
  {
    slug: "interior-partitioning",
    title: "Interior Partitioning",
    short: "Partitioning",
    summary: "Gypsum board partition walls that divide space quickly and cleanly without the weight and mess of block walls.",
    image: "c-partition-a",
    gallery: ["c-partition-b", "wip-x-brace"],
    seoTitle: "Interior Partitioning Services in Abuja",
    seoDescription:
      "Interior partitioning services in Abuja: gypsum board partition walls for offices, apartments and commercial spaces. Request a quote from Mupha Interior Design.",
    problem:
      "Spaces change: an open office needs meeting rooms, a large room needs a study corner, a shop needs a back-of-house area. Building block walls is slow, heavy and disruptive. Gypsum partitions give you new rooms with a lighter, faster build.",
    approach: [
      "A partition is a metal stud frame lined with gypsum board on one or both sides, with the cavity available for services, and optionally for insulation. Doorways, glazing and niches can be formed into the wall during framing.",
      "We confirm the layout and wall positions with you before construction, mark them out on site, and finish the surfaces ready for paint or other decorative finishes.",
    ],
    benefits: [
      "Lighter structure than conventional block walls",
      "A cleaner, quicker installation process",
      "Space for cabling and services inside the wall",
      "Options such as display niches and shelving built into the partition",
    ],
    applications: ["Offices and co-working spaces", "Apartments and open-plan homes", "Retail and showrooms", "Clinics and commercial suites"],
    local:
      "For Abuja property owners converting or subdividing space, partitioning offers a practical alternative to masonry. The photographs on this page are design concepts that illustrate the finish we build towards.",
    waMessage: "Hello Mupha Interior Design, I would like a quotation for interior partitioning.",
  },
  {
    slug: "soundproofing",
    title: "Soundproofing",
    short: "Soundproofing",
    summary: "Wall and ceiling build-ups designed to reduce noise transfer between rooms and from outside, for quieter, more comfortable interiors.",
    image: "soundproffing3",
    gallery: ["wip-layered", "wip-circular-b"],
    seoTitle: "Soundproofing Services in Abuja",
    seoDescription:
      "Soundproofing services in Abuja: acoustic wall and ceiling systems for homes, offices, studios and venues. Talk to Mupha Interior Design about your project.",
    problem:
      "Noise from neighbouring rooms, generators, traffic or equipment makes a space harder to work, rest or record in. Standard walls and ceilings do little to block it, and the fix is rarely a single product.",
    approach: [
      "Reducing sound transfer is about mass, separation and sealing: extra layers of board, insulation in the cavity, decoupled framing and careful treatment of gaps and joints. The right combination depends on the noise you are trying to control and the structure you already have.",
      "We start by understanding the noise problem and the room, then recommend a wall or ceiling build-up and carry out the installation. We do not make unverified performance promises: the result depends on the construction and the source of the noise.",
    ],
    benefits: [
      "More privacy between rooms and offices",
      "A calmer, more comfortable environment",
      "Better conditions for calls, meetings, music and media",
      "Treatment integrated into the ceilings and partitions you are already building",
    ],
    applications: ["Home cinemas and music rooms", "Bedrooms and study areas", "Offices and meeting rooms", "Studios and event venues"],
    local:
      "In dense urban areas of Abuja, noise from outside and from adjoining spaces is a common complaint. Soundproofing is best planned together with partitioning and ceiling work.",
    waMessage: "Hello Mupha Interior Design, I would like to discuss a soundproofing project.",
  },
  {
    slug: "interior-finishing",
    title: "General Interior Finishing",
    short: "Interior Finishing",
    summary: "The final layer that makes a space feel complete: surfaces, joints, panelling and details finished to a consistent standard.",
    image: "stepped-ceiling",
    gallery: ["lobby-ceiling", "triangle-panel-wall", "circle-wall", "tray-ceiling"],
    seoTitle: "Interior Finishing Company in Nigeria",
    seoDescription:
      "Interior finishing for residential and commercial properties across Nigeria, based in Abuja: ceilings, walls, panelling and details. Request a quotation from Mupha.",
    problem:
      "A building can be structurally complete and still not feel finished. Uneven surfaces, visible joints and mismatched details are what clients notice first. Interior finishing is the stage where the property becomes a place you want to be in.",
    approach: [
      "We bring the ceiling, wall and detail work together so the space reads as one design. That includes surfaces prepared for paint, wall panelling and lighting details, coordinated with the rest of the installation work.",
      "For developers and contractors, finishing is often the last package before handover. We aim to keep the process organised and the standard consistent across rooms and units.",
    ],
    benefits: [
      "One team coordinating ceilings, walls and details",
      "A consistent standard across rooms",
      "A smoother route from construction to handover",
      "Suitable for single rooms or full properties",
    ],
    applications: ["New homes and apartments", "Property developments", "Office fit-outs", "Renovations and upgrades"],
    local:
      "We are based in Abuja and take on interior finishing for clients across Nigeria. Contact us with your location and we will discuss how best to plan the work.",
    waMessage: "Hello Mupha Interior Design, I would like a quotation for interior finishing.",
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
