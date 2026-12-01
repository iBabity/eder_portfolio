"use client";

import { useEffect, useState } from "react";

import { experience, githubUser, projects, type Text } from "./content";
import repoActivity from "./github-repos.json";

const fitClass = { cover: "", contain: " fitContain", logo: " fitLogo" } as const;
type RepoActivity = { name: string; pushedAt: string };
const repoUpdatedAt: Record<string, string | undefined> = Object.fromEntries(
  (repoActivity.repos as RepoActivity[]).map(repo => [repo.name, repo.pushedAt]),
);

export default function Home() {
  const [language, setLanguage] = useState<"pt" | "en">("pt");
  const en = language === "en";
  useEffect(() => { const saved = localStorage.getItem("portfolio-language"); if (saved === "en" || saved === "pt") setLanguage(saved); }, []);
  useEffect(() => { document.documentElement.lang = en ? "en" : "pt-BR"; localStorage.setItem("portfolio-language", language); }, [language, en]);
  const t = (pt: string, english: string) => en ? english : pt;
  const tx = (text: Text | string) => typeof text === "string" ? text : en ? text.en : text.pt;
  const monthYear = (iso: string) => new Date(iso).toLocaleDateString(en ? "en-US" : "pt-BR", { month: "short", year: "numeric", timeZone: "UTC" });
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
      <div className="aboutLabel"><span className="sectionNumber">01 / {t("SOBRE MIM", "ABOUT ME")}</span><div className="portraitFrame"><img src="eder-retrato.webp" width="1000" height="1248" alt={t("Retrato de Eder Cipriano Neto sorrindo, com os braços cruzados", "Portrait of Eder Cipriano Neto smiling with arms crossed")} /></div></div>
      <div className="aboutContent"><h2>{t("Tecnologia com propósito.", "Technology with purpose.")}<br /><em>{t("Pessoas no centro.", "People at the center.")}</em></h2><p>{t("Sou Eder Cipriano Neto, analista de sistemas com experiência em suporte, infraestrutura e desenvolvimento. Gosto de entender o problema de perto e transformar processos complexos em soluções mais simples para quem está do outro lado da tela.", "I’m Eder Cipriano Neto, a systems analyst with experience in support, infrastructure, and development. I enjoy understanding problems firsthand and turning complex processes into simpler solutions for the people using them.")}</p><div className="aboutFacts"><div><span>{t("ATUAÇÃO", "FOCUS")}</span><strong>{t("Sistemas, suporte & desenvolvimento", "Systems, support & development")}</strong></div><div><span>{t("FORMAÇÃO", "EDUCATION")}</span><strong>{t("Análise e Desenvolvimento de Sistemas", "Systems Analysis and Development")}</strong></div><div><span>{t("LOCALIZAÇÃO", "LOCATION")}</span><strong>Hortolândia, São Paulo</strong></div></div></div>
    </section>
    <section className="projects" id="projetos">
      <div className="sectionHead"><div><span className="sectionNumber">02 / {t("PORTFÓLIO", "PORTFOLIO")}</span><h2>{t("Ideias que ganham", "Ideas brought")}<br /><em>{t("vida no código.", "to life in code.")}</em></h2></div><p>{t("Uma seleção de aplicações, soluções internas e projetos de estudo criados para resolver desafios reais.", "A selection of applications, internal tools, and learning projects built to solve real challenges.")}</p></div>
      <div className="projectGrid">{projects.map((project, i) => {
        const index = String(i + 1).padStart(2, "0");
        const updatedAt = project.repo ? repoUpdatedAt[project.repo] : undefined;
        return <article className={"projectCard" + (project.featured ? " featured" : "")} key={project.title.pt}>
        <div className="projectTop"><span>{t("PROJETO", "PROJECT")} / {index}</span><span>{project.repo ? t("CÓDIGO PÚBLICO", "PUBLIC SOURCE") : t("PROJETO PRIVADO", "PRIVATE PROJECT")}</span></div>
        {project.image ? <div className={"projectVisual" + fitClass[project.imageFit ?? "cover"]}><img src={project.image} alt={project.imageAlt ? tx(project.imageAlt) : ""} loading="lazy" /></div> : <div className="projectVisual projectPlaceholder" aria-hidden="true"><span>{project.placeholder?.main ?? tx(project.title)}{project.placeholder?.accent && <span>{project.placeholder.accent}</span>}</span>{project.placeholder?.caption && <small>{tx(project.placeholder.caption)}</small>}</div>}
        <div className="projectInfo"><h3>{tx(project.title)}</h3><p>{tx(project.description)}</p></div>
        <div className="techList">{project.tech.map(item => <span key={tx(item)}>{tx(item)}</span>)}</div>
        <div className="projectLinks">{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">{t("Acessar site ↗", "Visit site ↗")}</a>}{project.repo && <a href={`https://github.com/${githubUser}/${project.repo}`} target="_blank" rel="noreferrer">{t("Ver no GitHub ↗", "View on GitHub ↗")}</a>}{!project.repo && <span>{t("Projeto privado", "Private project")}</span>}{updatedAt && <span className="projectUpdated">{t("Atualizado em", "Updated")} {monthYear(updatedAt)}</span>}</div>
      </article>;
      })}</div>
      <a className="allProjects" href="https://github.com/iBabity?tab=repositories" target="_blank" rel="noreferrer">{t("Explorar todos os repositórios públicos", "Explore all public repositories")} <span>↗</span></a>
    </section>

    <section className="experience" id="experiencia">
      <div className="trajectoryIntro"><span className="sectionNumber">03 / {t("TRAJETÓRIA", "EXPERIENCE")}</span><p>{t("Comecei a trabalhar aos 15 anos para ajudar meus pais. Com o tempo, descobri na tecnologia um caminho com o qual realmente me identificava. Minha trajetória em TI começou como estagiário na Prefeitura de São José dos Campos e evoluiu, passo a passo, até a função de Analista de Sistemas.", "I started working at 15 to help my parents. Over time, I found a path in technology that truly resonated with me. My IT journey began as an intern at the São José dos Campos city government and grew, step by step, into my role as a systems analyst.")}</p></div>
      <div className="timeline">{experience.map(item => <article key={item.company}><span className="date">{tx(item.date)}</span><div><h3>{tx(item.role)}</h3><strong>{item.company}</strong></div><p>{tx(item.text)}</p></article>)}</div>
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
