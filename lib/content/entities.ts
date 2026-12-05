import type { ProductBase, ProjectBase, ServiceBase } from "./types";

/** Brand-level facts that do not change between languages. */
export const profile = {
  brand: "Velsa Digital",
  brandShort: "Velsa",
  founderName: "Virgílio José",
  email: "geral@velsadigital.com",
  phone: {
    display: "+351 912 250 143",
    tel: "+351912250143",
    whatsapp: "https://wa.me/351912250143",
  },
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/virgilio-jos%C3%A9-25b360119/",
    },
    { label: "GitHub", href: "https://github.com/Lavieque" },
  ],
};

export const serviceBases: ServiceBase[] = [
  {
    id: "websites",
    icon: "globe",
    image: "/servicos/websites-aplicacoes.jpg",
    relatedProject: "real-stiles",
  },
  { id: "apis", icon: "plug", image: "/servicos/apis-integracoes.jpg" },
  { id: "automation", icon: "zap", image: "/servicos/automacao.jpg" },
  { id: "data", icon: "database", image: "/servicos/dados-bases-de-dados.jpg" },
  { id: "custom-software", icon: "code", image: "/servicos/software-a-medida.jpg" },
  {
    id: "maintenance",
    icon: "wrench",
    image: "/servicos/manutencao-evolucao.jpg",
    relatedProject: "real-stiles",
  },
  { id: "consulting", icon: "lightbulb", image: "/servicos/consultoria-tecnologica.jpg" },
];

export const projectBases: ProjectBase[] = [
  {
    id: "real-stiles",
    title: "Real Stiles",
    year: "2026",
    tags: ["Next.js", "Firebase"],
    href: "https://www.realstiles.co.mz/",
    palette: ["#c96a2e", "#241a12"],
    pattern: "dots",
    relatedProduct: "tradeflow",
    image: "/projetos/Real-Stiles.jpg",
    // No `video` while the only recording still shows the store's previous
    // design; the detail page falls back to the screenshot above. To restore
    // it, record the current store and serve the file from a CDN rather than
    // the repo, as the old URL did:
    // https://res.cloudinary.com/<cloud>/video/upload/f_auto:video,q_auto,w_1280/<id>.mp4
    // f_auto:video picks AV1/WebM where the browser supports it, q_auto sets
    // the quality, and w_1280 matches the widest the player is ever rendered.
  },
  {
    id: "agro-trades",
    title: "Agro Trades",
    year: "2026",
    tags: ["Next.js", "TinaCMS", "Resend"],
    href: "https://agrotrades.co.mz/",
    palette: ["#3a8c2f", "#16240f"],
    pattern: "waves",
    image: "/projetos/Agro-Trades.jpg",
  },
  {
    id: "ml-transport",
    title: "ML Transport",
    year: "2026",
    tags: ["HTML", "CSS", "JavaScript", "Vercel"],
    href: "https://www.mltransport.co.mz/",
    palette: ["#f7b500", "#0d1a3a"],
    pattern: "lines",
    image: "/projetos/ML-Transport.jpg",
  },
];

export const productBases: ProductBase[] = [
  {
    id: "tradeflow",
    name: "TradeFlow",
    tags: ["NestJS", "TypeScript", "Playwright", "Firebase", "Stripe", "Docker"],
    palette: ["#d97b3f", "#5a3420"],
    pattern: "grid",
    relatedProject: "real-stiles",
    href: "https://www.tradeflow.pt",
    logoImage: "/produtos/Tradeflow.png",
  },
  {
    id: "domios",
    name: "DomiOS",
    tags: [".NET", "PostgreSQL", "React", "Docker"],
    palette: ["#e9a266", "#2c2016"],
    pattern: "dots",
    href: "https://www.domios.pt",
    logoKey: "domios",
    logoBg: "#0f3f34",
  },
  {
    id: "simen",
    name: "Simen",
    tags: [".NET", "Blazor", ".NET MAUI", "PostgreSQL", "Docker"],
    palette: ["#8fb89f", "#24352e"],
    pattern: "waves",
    href: "https://simen.pt/",
    logoKey: "simen",
    // The product's own ground colour; its mark is drawn for a light surface.
    logoBg: "#fbf1e4",
  },
];
