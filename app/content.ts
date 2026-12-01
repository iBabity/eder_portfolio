// Conteúdo do portfólio.
// Para adicionar, remover ou reordenar um projeto, edite só a lista `projects`.
// Cada texto tem a versão em português (pt) e em inglês (en) lado a lado.

export type Text = { pt: string; en: string };

export type Project = {
  title: Text;
  description: Text;
  tech: (string | Text)[];
  /** Caminho da imagem em public/. Deixe vazio para usar o placeholder. */
  image?: string;
  imageAlt?: Text;
  /** Ajuste visual da imagem: "cover" (preenche) ou "contain" (mostra inteira). */
  imageFit?: "cover" | "contain" | "logo";
  /** Repositório público no GitHub. Sem ele, o card aparece como projeto privado. */
  repo?: string;
  /** Texto do card quando não há imagem: parte principal, parte destacada e legenda. */
  placeholder?: { main: string; accent?: string; caption?: Text };
  /** Site publicado, se houver. */
  demo?: string;
  featured?: boolean;
};

export type Experience = {
  date: Text;
  role: Text;
  company: string;
  text: Text;
};

export const githubUser = "iBabity";

/** Repositórios públicos que a checagem semanal não deve sugerir para o portfólio. */
export const ignoredRepos = ["eder_portfolio"];

export const projects: Project[] = [
  {
    title: { pt: "Monalisa Financeiro", en: "Monalisa Financeiro" },
    description: {
      pt: "Sistema financeiro para Windows com contas a pagar e receber, conciliação por OFX, gestão multiempresa, relatórios e controle de acesso.",
      en: "Windows finance application with accounts payable and receivable, OFX reconciliation, multi-company management, reporting, and access control.",
    },
    tech: ["Flutter", "C# / .NET", "SQLite", "Windows"],
    image: "projects/monalisa-financeiro.webp",
    imageAlt: { pt: "Tela do sistema Monalisa Financeiro", en: "Monalisa Financeiro application screen" },
    imageFit: "contain",
    repo: "monalisa-financeiro",
    featured: true,
  },
  {
    title: { pt: "Órbita Calendar", en: "Órbita Calendar" },
    description: {
      pt: "Gerenciador de agendas para reunir compromissos do Google Calendar e agendas próprias, mantendo trabalho, estudos e vida pessoal organizados em espaços separados.",
      en: "Calendar manager that brings Google Calendar and personal calendars together while keeping work, study, and personal commitments in separate spaces.",
    },
    tech: ["TypeScript", "React", "Cloudflare Workers", "D1"],
    image: "projects/orbita-calendar-app.webp",
    imageAlt: { pt: "Tela semanal do aplicativo Órbita Calendar", en: "Órbita Calendar weekly view" },
    imageFit: "contain",
    repo: "orbita-calendar",
  },
  {
    title: { pt: "MonaFAQ e Treinamentos", en: "MonaFAQ and Training" },
    description: {
      pt: "Protótipo que reúne uma central de conhecimento para suporte e uma plataforma de treinamentos com aulas e permissões.",
      en: "Prototype combining a support knowledge base with a training platform featuring lessons and permissions.",
    },
    tech: ["JavaScript", "Next.js", "PostgreSQL", "Cloudflare"],
    placeholder: { main: "MONA", accent: "FAQ", caption: { pt: "CONHECIMENTO · TREINAMENTO", en: "KNOWLEDGE · TRAINING" } },
    repo: "monafaq-treinamentos",
  },
  {
    title: { pt: "Ronda Compras", en: "Ronda Compras" },
    description: {
      pt: "Aplicativo de rondas para registrar e acompanhar solicitações de compra, com operação móvel e integração ao ecossistema Gestores.",
      en: "Mobile application for recording and tracking purchase requests, integrated with the Gestores ecosystem.",
    },
    tech: ["Flutter", "Dart", "PostgreSQL", "Mobile"],
    image: "projects/ronda-compras.webp",
    imageAlt: {
      pt: "Profissional conferindo etiquetas e produtos em um supermercado",
      en: "Professional checking labels and products in a supermarket",
    },
  },
  {
    title: { pt: "Calculadora de Rentabilidade", en: "Profitability Calculator" },
    description: {
      pt: "Aplicativo em Flutter para analisar rendimento de carcaças, custo real por corte, margens, perdas e rentabilidade operacional.",
      en: "Flutter application for analyzing carcass yield, actual cost per cut, margins, losses, and operating profitability.",
    },
    tech: ["Flutter", "Dart", { pt: "Análise de dados", en: "Data analysis" }],
    image: "projects/calculadora-rentabilidade.webp",
    imageAlt: {
      pt: "Aplicativo móvel de análise de rendimento, custos e rentabilidade",
      en: "Mobile application for yield, cost, and profitability analysis",
    },
    repo: "calculadora_rentabilidade",
  },
  {
    title: { pt: "Site Expositório", en: "Showcase Website" },
    description: {
      pt: "Site institucional responsivo, desenvolvido para apresentar serviços, fortalecer a presença digital e facilitar o contato com visitantes.",
      en: "Responsive business website designed to present services, strengthen an online presence, and make it easier for visitors to get in touch.",
    },
    tech: ["JavaScript", "CSS", "LocalStorage"],
    image: "projects/site-expositorio.webp",
    imageAlt: {
      pt: "Identidade visual de Luciene Ribeiro Biomedicina Esteta",
      en: "Luciene Ribeiro aesthetic biomedicine brand identity",
    },
    imageFit: "logo",
    repo: "luciene_estetica",
    demo: "https://lucieneesteticasjc.com.br/",
  },
];

export const experience: Experience[] = [
  {
    date: { pt: "Início na área", en: "Early career" },
    role: { pt: "Estagiário de TI", en: "IT Intern" },
    company: "Prefeitura de São José dos Campos",
    text: {
      pt: "Meu interesse por tecnologia e sistemas virou profissão quando conquistei uma oportunidade de estágio e passei a viver, na prática, a rotina da área de TI.",
      en: "My interest in technology and systems became a career when I had the opportunity to experience the day-to-day work of an IT team.",
    },
  },
  {
    date: { pt: "2021 — 2024", en: "2021 — 2024" },
    role: { pt: "Técnico de TI", en: "IT Technician" },
    company: "Sphere International School",
    text: {
      pt: "Suporte a usuários, redes LAN/WAN, manutenção, inventário e implantação de equipamentos.",
      en: "User support, LAN/WAN networks, maintenance, inventory, and equipment deployment.",
    },
  },
  {
    date: { pt: "2024 — 2025", en: "2024 — 2025" },
    role: { pt: "Analista de Suporte Jr.", en: "Junior Support Analyst" },
    company: "Neo Company",
    text: {
      pt: "Suporte a clientes, infraestrutura de software, manutenção e atendimento remoto.",
      en: "Customer support, software infrastructure, maintenance, and remote assistance.",
    },
  },
  {
    date: { pt: "2025 — agora", en: "2025 — present" },
    role: { pt: "Analista de Sistemas", en: "Systems Analyst" },
    company: "Monalisa Sistemas",
    text: {
      pt: "Análise de sistemas, suporte técnico, treinamentos, novas funcionalidades e otimização de bancos de dados.",
      en: "Systems analysis, technical support, training, new features, and database optimization.",
    },
  },
];
