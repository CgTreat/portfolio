export const site = {
  name: "Narendra Keshkar",
  firstName: "Narendra",
  title: "Narendra Keshkar — Strategic Design Leader",
  role: "UI/UX Designer · Strategic Art Director · Creative Director",
  email: "hello@narendrakeshkar.com",
  linkedin: "https://www.linkedin.com/",
  location: "Available worldwide",
  headline: ["Strategic Design", "Leader"],
  mission:
    "A creative director operating under the title Art Director, sixteen years making quality inevitable at scale.",
  bio: "I lead creative strategy and product design for teams that need clarity under pressure — turning ambition into systems, interfaces, and visual worlds people trust.",
  portrait: "/narendra-keshkar-portrait.png",
};

export const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "Projects", href: "/#work" },
  { label: "Philosophy", href: "/#philosophy" },
  { label: "Contact", href: "/#contact" },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  summary: string;
  role: string;
  tags: string[];
  services: string[];
  challenge: string;
  approach: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  image: string;
};

export const projects: Project[] = [
  {
    slug: "stoxbox",
    title: "Stoxbox",
    client: "Stoxbox",
    year: "2025",
    category: "Fintech Product",
    summary:
      "A trading platform experience rebuilt for clarity under pressure — reducing cognitive load while keeping power users fast.",
    role: "Creative Direction · Product Design",
    tags: ["Web App", "UI/UX", "Design System"],
    services: ["UX Strategy", "Visual Design", "Design System", "Art Direction"],
    challenge:
      "Dense market data and fragmented flows made every session feel like work. New users stalled; experts fought the interface.",
    approach:
      "We redesigned hierarchy around decision moments — what to notice, what to act on, what can wait. A restrained system kept density without chaos.",
    outcome:
      "Faster onboarding, cleaner daily workflows, and a design language the product team could extend without losing craft.",
    metrics: [
      { label: "Task success", value: "+38%" },
      { label: "Time-to-trade", value: "−24%" },
      { label: "Support tickets", value: "−31%" },
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "meridian",
    title: "Meridian",
    client: "Meridian Financial",
    year: "2025",
    category: "Digital Banking",
    summary:
      "A calm, high-trust banking experience and scalable design system for a multi-product financial platform.",
    role: "Creative Direction · UX Lead",
    tags: ["Mobile", "Design System", "Brand"],
    services: ["UX Strategy", "Visual Design", "Design System"],
    challenge:
      "Legacy interfaces fractured trust. Customers felt the product was powerful but cold — and every release made it harder to learn.",
    approach:
      "Research mapped anxiety moments across onboarding and money movement. The system prioritized clarity hierarchy and tactile restraint.",
    outcome:
      "A cohesive product family adopted across squads — with measurable gains in task completion and reduced design debt.",
    metrics: [
      { label: "Task success", value: "+40%" },
      { label: "Support tickets", value: "−28%" },
      { label: "Design debt", value: "−60%" },
    ],
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "atelier-form",
    title: "Atelier Form",
    client: "Atelier Form",
    year: "2024",
    category: "Brand · Commerce",
    summary:
      "An editorial commerce experience for a furniture house — where material, proportion, and silence do the selling.",
    role: "Strategic Art Direction · UX",
    tags: ["E-commerce", "Brand", "Motion"],
    services: ["Brand Strategy", "Art Direction", "UX/UI"],
    challenge:
      "Exquisite objects lived behind a forgettable storefront. UI chrome competed with photography instead of serving it.",
    approach:
      "We stripped commerce chrome to its bones and built a cinematic browse path with paced storytelling.",
    outcome:
      "Deeper sessions and a brand presence online that finally matched the showroom.",
    metrics: [
      { label: "Avg. session", value: "+52%" },
      { label: "Conversion", value: "+19%" },
      { label: "Return rate", value: "−11%" },
    ],
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "nord-transit",
    title: "Nord Transit",
    client: "Nord Transit Authority",
    year: "2024",
    category: "Mobility System",
    summary:
      "A mobility identity and passenger experience system built for instant recognition across stations, apps, and vehicles.",
    role: "Creative Direction · Systems Design",
    tags: ["Brand", "Wayfinding", "App"],
    services: ["Brand Identity", "Wayfinding", "Digital Product"],
    challenge:
      "A fragmented transit brand failed at a glance. Passengers needed orientation across languages and lighting conditions.",
    approach:
      "A modular signal system — type, color coding, and iconography that scale from platforms to pocket apps.",
    outcome:
      "Fewer wayfinding errors in pilots; physical and digital environments finally spoke one language.",
    metrics: [
      { label: "Wayfinding errors", value: "−35%" },
      { label: "App rating", value: "4.7★" },
      { label: "Brand recall", value: "+44%" },
    ],
    image:
      "https://images.unsplash.com/photo-1544620341-3e2788850f1d?auto=format&fit=crop&w=1600&q=80",
  },
];

export const philosophyIntro =
  "I don't decorate problems — I reframe them. Strategy, systems, and craft work as one so quality holds when teams, timelines, and stakes scale.";

export const philosophyPoints = [
  {
    title: "Clarity over decoration",
    body: "Every visual decision earns its place. Start with the tension in the brief, then design the signal that cuts through.",
  },
  {
    title: "Systems that endure",
    body: "Beautiful screens fade. Durable languages scale. I design systems teams can extend without losing intention.",
  },
  {
    title: "Emotion with precision",
    body: "Feeling without structure is noise. Structure without feeling is invisible. The work lives where both meet.",
  },
];

export const focusItems = [
  "Product systems that stay coherent as they grow",
  "Brand worlds with a sharp creative thesis",
  "Teams that need design leadership, not just screens",
];
