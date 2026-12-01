import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { experience, ignoredRepos, projects } from "../app/content.ts";

const root = new URL("../", import.meta.url);
const bilingual = (value, where) => {
  assert.ok(value?.pt?.trim(), `${where}: falta o texto em português`);
  assert.ok(value?.en?.trim(), `${where}: falta o texto em inglês`);
};

test("cada projeto tem título e descrição em PT e EN", () => {
  assert.ok(projects.length > 0);
  for (const p of projects) {
    bilingual(p.title, "título");
    bilingual(p.description, `descrição de ${p.title.pt}`);
    for (const item of p.tech) if (typeof item !== "string") bilingual(item, `tecnologia de ${p.title.pt}`);
    if (p.image) bilingual(p.imageAlt, `texto alternativo de ${p.title.pt}`);
  }
});

test("títulos e repositórios não se repetem", () => {
  const titles = projects.map(p => p.title.pt);
  assert.equal(new Set(titles).size, titles.length);
  const repos = projects.flatMap(p => (p.repo ? [p.repo.toLowerCase()] : []));
  assert.equal(new Set(repos).size, repos.length);
  for (const r of ignoredRepos) assert.ok(!repos.includes(r.toLowerCase()), `${r} está no portfólio e na lista de ignorados`);
});

test("todas as imagens dos projetos existem em public/", async () => {
  for (const p of projects.filter(p => p.image)) {
    await access(new URL(`public/${p.image}`, root));
  }
  await access(new URL("public/eder-retrato.webp", root));
  await access(new URL("public/og.jpg", root));
});

test("cada experiência tem textos em PT e EN", () => {
  for (const e of experience) {
    bilingual(e.date, `data de ${e.company}`);
    bilingual(e.role, `cargo em ${e.company}`);
    bilingual(e.text, `texto de ${e.company}`);
  }
});

test("a página de produção tem a prévia de compartilhamento", async () => {
  const html = await readFile(new URL("github-pages/index.html", root), "utf8");
  assert.match(html, /property="og:image" content="https:\/\/ibabity\.github\.io\/eder_portfolio\/og\.jpg"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
});
