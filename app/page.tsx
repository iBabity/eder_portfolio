"use client";

import { useEffect, useState } from "react";

type Project = { index: string; title: string; description: string; tech: string[]; image: string; imageAlt: string; url?: string; demo?: string; linkLabel: string; featured: boolean };

const projects: Project[] = [
  {
    index: "01",
    title: "Monalisa Financeiro",
    description: "Sistema financeiro para Windows com contas a pagar e receber, conciliação por OFX, gestão multiempresa, relatórios e controle de acesso.",
    tech: ["Flutter", "C# / .NET", "SQLite", "Windows"],
    image: "projects/monalisa-financeiro.jpg",
    imageAlt: "Ícone do Monalisa Financeiro",
    url: "https://github.com/iBabity/monalisa-financeiro",
    linkLabel: "Ver repositório ↗",
    featured: true,
  },
  {
    index: "02",
    title: "Órbita Calendar",
    description: "Gerenciador de agendas para reunir compromissos do Google Calendar e agendas próprias, mantendo trabalho, estudos e vida pessoal organizados em espaços separados.",
    tech: ["TypeScript", "React", "Cloudflare Workers", "D1"],
    image: "projects/orbita-calendar-app.png",
    imageAlt: "Tela semanal do aplicativo Órbita Calendar",
    url: "https://github.com/iBabity/orbita-calendar",
    linkLabel: "Ver repositório ↗",
    featured: false,
  },
  {
    index: "03",
    title: "MonaFAQ e Treinamentos",
    description: "Protótipo que reúne uma central de conhecimento para suporte e uma plataforma de treinamentos com aulas e permissões.",
    tech: ["JavaScript", "Next.js", "PostgreSQL", "Cloudflare"],
    image: "",
    imageAlt: "",
    url: "https://github.com/iBabity/monafaq-treinamentos",
    linkLabel: "Ver repositório ↗",
    featured: false,
  },
  {
    index: "04",
    title: "Ronda Compras",
    description: "Aplicativo de rondas para registrar e acompanhar solicitações de compra, com operação móvel e integração ao ecossistema Gestores.",
    tech: ["Flutter", "Dart", "PostgreSQL", "Mobile"],
    image: "projects/ronda-compras-v2.png",
    imageAlt: "Profissional conferindo etiquetas e produtos em um supermercado",
    linkLabel: "Projeto privado",
    featured: false,
  },
  {
    index: "05",
    title: "Calculadora de Rentabilidade",
    description: "Aplicativo em Flutter para analisar rendimento de carcaças, custo real por corte, margens, perdas e rentabilidade operacional.",
    tech: ["Flutter", "Dart", "Análise de dados"],
    image: "projects/calculadora-rentabilidade-v2.png",
    imageAlt: "Aplicativo móvel de análise de rendimento, custos e rentabilidade",
    url: "https://github.com/iBabity/calculadora_rentabilidade",
    linkLabel: "Ver repositório ↗",
    featured: false,
  },
  {
    index: "06",
    title: "Site Expositório",
    description: "Site institucional responsivo, desenvolvido para apresentar serviços, fortalecer a presença digital e facilitar o contato com visitantes.",
    tech: ["JavaScript", "CSS", "LocalStorage"],
    image: "projects/site-expositorio.png",
    imageAlt: "Identidade visual de Luciene Ribeiro Biomedicina Esteta",
    url: "https://github.com/iBabity/luciene_estetica",
    demo: "https://lucieneesteticasjc.com.br/",
    linkLabel: "Visitar site ↗",
    featured: false,
  },
];

const experience = [
  { date: "Início na área", role: "Estagiário de TI", company: "Prefeitura de São José dos Campos", text: "Meu interesse por tecnologia e sistemas virou profissão quando conquistei uma oportunidade de estágio e passei a viver, na prática, a rotina da área de TI." },
  { date: "2021 — 2024", role: "Técnico de TI", company: "Sphere International School", text: "Suporte a usuários, redes LAN/WAN, manutenção, inventário e implantação de equipamentos." },
  { date: "2024 — 2025", role: "Analista de Suporte Jr.", company: "Neo Company", text: "Suporte a clientes, infraestrutura de software, manutenção e atendimento remoto." },
  { date: "2025 — agora", role: "Analista de Sistemas", company: "Monalisa Sistemas", text: "Análise de sistemas, suporte técnico, treinamentos, novas funcionalidades e otimização de bancos de dados." },
];

const englishProjects = [
  { title: "Monalisa Financeiro", description: "Windows finance application with accounts payable and receivable, OFX reconciliation, multi-company management, reporting, and access control.", alt: "Monalisa Financeiro icon" },
  { title: "Órbita Calendar", description: "Calendar manager that brings Google Calendar and personal calendars together while keeping work, study, and personal commitments in separate spaces.", alt: "Órbita Calendar weekly view" },
  { title: "MonaFAQ and Training", description: "Prototype combining a support knowledge base with a training platform featuring lessons and permissions.", alt: "" },
  { title: "Ronda Compras", description: "Mobile application for recording and tracking purchase requests, integrated with the Gestores ecosystem.", alt: "Professional checking labels and products in a supermarket" },
  { title: "Profitability Calculator", description: "Flutter application for analyzing carcass yield, actual cost per cut, margins, losses, and operating profitability.", alt: "Mobile application for yield, cost, and profitability analysis" },
  { title: "Showcase Website", description: "Responsive business website designed to present services, strengthen an online presence, and make it easier for visitors to get in touch.", alt: "Luciene Ribeiro aesthetic biomedicine brand identity" },
];
const englishExperience = [
 { date: "Early career", role: "IT Intern", text: "My interest in technology and systems became a career when I had the opportunity to experience the day-to-day work of an IT team." },
 { date: "2021 — 2024", role: "IT Technician", text: "User support, LAN/WAN networks, maintenance, inventory, and equipment deployment." },
 { date: "2024 — 2025", role: "Junior Support Analyst", text: "Customer support, software infrastructure, maintenance, and remote assistance." },
 { date: "2025 — present", role: "Systems Analyst", text: "Systems analysis, technical support, training, new features, and database optimization." },
];

export default function Home() {
  const [language, setLanguage] = useState<"pt" | "en">("pt");
  const en = language === "en";
  useEffect(() => { const saved = localStorage.getItem("portfolio-language"); if (saved === "en" || saved === "pt") setLanguage(saved); }, []);
  useEffect(() => { document.documentElement.lang = en ? "en" : "pt-BR"; localStorage.setItem("portfolio-language", language); }, [language, en]);
  const t = (pt: string, english: string) => en ? english : pt;
  return <main>
    <nav className="nav">
      <a className="logo" href="#top" aria-label={t("Início", "Home")}>ECN<span>/</span></a>
      <div className="navLinks"><a href="#sobre">{t("Sobre", "About")}</a><a href="#projetos">{t("Projetos", "Projects")}</a><a href="#experiencia">{t("Experiência", "Experience")}</a><a href="#contato">{t("Contato", "Contact")}</a></div>
      <div className="navActions"><div className="languageSwitch" role="group" aria-label={t("Idioma", "Language")}><button type="button" aria-pressed={!en} onClick={() => setLanguage("pt")}>PT</button><button type="button" aria-pressed={en} onClick={() => setLanguage("en")}>EN</button></div><a className="navCta" href="https://github.com/iBabity" target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
    </nav>

    <section className="hero" id="top">
      <div className="availability"><span /> {t("Disponível para oportunidades", "Open to opportunities")}</div>
      <div className="heroGrid">
        <div><p className="overline">&gt; {t("ANALISTA_DE_SISTEMAS", "SYSTEMS_ANALYST")}</p><h1>Eder<br />Cipriano<br /><em>Neto.</em></h1></div>
        <div className="heroAside">
          <div className="codeCard"><div className="codeTop"><span /><span /><span /></div><code>
            <i>const</i> {t("profissional", "professional")} = {"{"}<br />
            &nbsp;&nbsp;{t("foco", "focus")}: [<b>&quot;{t("Sistemas", "Systems")}&quot;</b>, <b>&quot;{t("Dados", "Data")}&quot;</b>],<br />
            &nbsp;&nbsp;skills: [<b>&quot;ERP&quot;</b>, <b>&quot;{t("Suporte", "Support")}&quot;</b>],<br />
            &nbsp;&nbsp;status: <b>&quot;{t("Construindo soluções", "Building solutions")}&quot;</b><br />
            {"}"};
          </code></div>
          <p>{t("Transformo desafios técnicos em soluções eficientes, integrando sistemas, dados e infraestrutura.", "I turn technical challenges into effective solutions, connecting systems, data, and infrastructure.")}</p>
          <div className="heroActions"><a href="#projetos">{t("Ver projetos ↓", "View projects ↓")}</a><a href="https://www.linkedin.com/in/ibabityy/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
        </div>
      </div>
      <div className="heroFooter"><span>Hortolândia · SP</span><span>{t("Análise e Desenvolvimento de Sistemas", "Systems Analysis and Development")}</span></div>
    </section>

    <section className="about" id="sobre">
      <div className="aboutLabel"><span className="sectionNumber">01 / {t("SOBRE MIM", "ABOUT ME")}</span><div className="portraitFrame"><img src="eder-retrato.png" alt={t("Retrato de Eder Cipriano Neto sorrindo, com os braços cruzados", "Portrait of Eder Cipriano Neto smiling with his arms crossed")} /></div></div>
      <div className="aboutContent"><h2>{t("Tecnologia com propósito.", "Technology with purpose.")}<br /><em>{t("Pessoas no centro.", "People at the center.")}</em></h2><p>{t("Sou Eder Cipriano Neto, analista de sistemas com experiência em suporte, infraestrutura e desenvolvimento. Gosto de entender o problema de perto e transformar processos complexos em soluções mais simples para quem está do outro lado da tela.", "I’m Eder Cipriano Neto, a systems analyst with experience in support, infrastructure, and development. I enjoy understanding problems firsthand and turning complex processes into simpler solutions for the people using them.")}</p><div className="aboutFacts"><div><span>{t("ATUAÇÃO", "FOCUS")}</span><strong>{t("Sistemas, suporte & desenvolvimento", "Systems, support & development")}</strong></div><div><span>{t("FORMAÇÃO", "EDUCATION")}</span><strong>{t("Análise e Desenvolvimento de Sistemas", "Systems Analysis and Development")}</strong></div><div><span>{t("LOCALIZAÇÃO", "LOCATION")}</span><strong>Hortolândia, São Paulo</strong></div></div></div>
    </section>
    <section className="projects" id="projetos">
      <div className="sectionHead"><div><span className="sectionNumber">02 / {t("PORTFÓLIO", "PORTFOLIO")}</span><h2>{t("Ideias que ganham", "Ideas brought")}<br /><em>{t("vida no código.", "to life in code.")}</em></h2></div><p>{t("Uma seleção de aplicações, soluções internas e projetos de estudo criados para resolver desafios reais.", "A selection of applications, internal tools, and learning projects built to solve real challenges.")}</p></div>
      <div className="projectGrid">{projects.map(project => <article className={"projectCard" + (project.featured ? " featured" : "")} key={project.title}>
        <div className="projectTop"><span>{t("PROJETO", "PROJECT")} / {project.index}</span><span>{project.url ? t("CÓDIGO PÚBLICO", "PUBLIC SOURCE") : t("PROJETO PRIVADO", "PRIVATE PROJECT")}</span></div>
        {project.image ? <div className={"projectVisual visual" + project.index}><img src={project.image} alt={en ? englishProjects[Number(project.index) - 1].alt : project.imageAlt} loading="lazy" /></div> : <div className="projectVisual projectPlaceholder" aria-hidden="true"><span>MONA<span>FAQ</span></span><small>{t("CONHECIMENTO · TREINAMENTO", "KNOWLEDGE · TRAINING")}</small></div>}
        <div className="projectInfo"><h3>{en ? englishProjects[Number(project.index) - 1].title : project.title}</h3><p>{en ? englishProjects[Number(project.index) - 1].description : project.description}</p></div>
        <div className="techList">{project.tech.map(item => <span key={item}>{en && item === "Análise de dados" ? "Data analysis" : item}</span>)}</div>
        <div className="projectLinks">{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">{t("Acessar site ↗", "Visit site ↗")}</a>}{project.url && <a href={project.url} target="_blank" rel="noreferrer">{t("Ver no GitHub ↗", "View on GitHub ↗")}</a>}{!project.url && <span>{t("Projeto privado", "Private project")}</span>}</div>
      </article>)}</div>
      <a className="allProjects" href="https://github.com/iBabity?tab=repositories" target="_blank" rel="noreferrer">{t("Explorar todos os repositórios públicos", "Explore all public repositories")} <span>↗</span></a>
    </section>

    <section className="experience" id="experiencia">
      <div className="trajectoryIntro"><span className="sectionNumber">03 / {t("TRAJETÓRIA", "EXPERIENCE")}</span><p>{t("Comecei a trabalhar aos 15 anos para ajudar meus pais. Com o tempo, descobri na tecnologia um caminho com o qual realmente me identificava. Minha trajetória em TI começou como estagiário na Prefeitura de São José dos Campos e evoluiu, passo a passo, até a função de Analista de Sistemas.", "I started working at 15 to help my parents. Over time, I found a path in technology that truly resonated with me. My IT journey began as an intern at the São José dos Campos city government and grew, step by step, into my role as a systems analyst.")}</p></div>
      <div className="timeline">{experience.map((item, index) => <article key={item.company}><span className="date">{en ? englishExperience[index].date : item.date}</span><div><h3>{en ? englishExperience[index].role : item.role}</h3><strong>{item.company}</strong></div><p>{en ? englishExperience[index].text : item.text}</p></article>)}</div>
    </section>

    <section className="skills" id="habilidades">
      <div className="sectionHead"><div><span className="sectionNumber">04 / {t("COMPETÊNCIAS", "SKILLS")}</span><h2>{t("Ferramentas para", "Tools to make")}<br /><em>{t("fazer acontecer.", "things happen.")}</em></h2></div><p>{t("Conhecimentos que conectam desenvolvimento, atendimento e operações do dia a dia.", "Skills that connect development, customer support, and day-to-day operations.")}</p></div>
      <div className="skillsGrid"><div><span>01 / {t("DESENVOLVIMENTO", "DEVELOPMENT")}</span><h3>{t("Do problema à solução", "From problem to solution")}</h3><p>Flutter · Dart · JavaScript · TypeScript · React · Node.js · C# / .NET</p></div><div><span>02 / {t("SISTEMAS & DADOS", "SYSTEMS & DATA")}</span><h3>{t("Informação que funciona", "Information that works")}</h3><p>{t("Sistemas ERP · SQL · SQLite · PostgreSQL · Análise de dados", "ERP systems · SQL · SQLite · PostgreSQL · Data analysis")}</p></div><div><span>03 / {t("OPERAÇÃO", "OPERATIONS")}</span><h3>{t("Tecnologia para pessoas", "Technology for people")}</h3><p>{t("Suporte técnico · Infraestrutura · Redes · Treinamentos · Inteligência artificial", "Technical support · Infrastructure · Networks · Training · Artificial intelligence")}</p></div></div>
    </section>
    <footer id="contato">
      <span className="sectionNumber">05 / {t("CONTATO", "CONTACT")}</span>
      <div className="contactIntro"><div><h2>{t("Vamos construir", "Let’s build")}<br /><em>{t("algo juntos?", "something together.")}</em></h2><p>{t("Tem uma ideia, um projeto ou uma oportunidade? Vou gostar de conversar.", "Have an idea, project, or opportunity? I’d love to hear from you.")}</p></div></div>
      <div className="contactRow"><a href="mailto:eder.cipriano97@gmail.com">eder.cipriano97@gmail.com ↗</a></div>
      <div className="footerBottom"><span>© 2026 Eder Cipriano Neto</span><div><a href="https://github.com/iBabity" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/ibabityy/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div><a href="#top">{t("Voltar ao topo ↑", "Back to top ↑")}</a></div>
    </footer>
  </main>;
}
