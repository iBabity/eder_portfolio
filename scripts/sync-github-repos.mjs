// Busca os repositórios públicos no GitHub e atualiza app/github-repos.json,
// usado no site para mostrar a data da última atualização de cada projeto.
// Também lista os repositórios públicos que ainda não aparecem no portfólio.
//
// Uso: node scripts/sync-github-repos.mjs [--report arquivo.md]
// Variáveis opcionais: GITHUB_TOKEN (evita limite de requisições).

import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const content = await readFile(new URL("app/content.ts", root), "utf8");
const user = content.match(/githubUser\s*=\s*"([^"]+)"/)?.[1];
if (!user) throw new Error("githubUser não encontrado em app/content.ts");

const listed = new Set([...content.matchAll(/\brepo:\s*"([^"]+)"/g)].map(m => m[1].toLowerCase()));
// Repositórios que nunca devem ser sugeridos (ex.: o próprio portfólio).
const ignored = new Set([...content.matchAll(/ignoredRepos\s*=\s*\[([^\]]*)\]/g)]
  .flatMap(m => [...m[1].matchAll(/"([^"]+)"/g)].map(x => x[1].toLowerCase())));

const headers = { accept: "application/vnd.github+json", "user-agent": "portfolio-sync" };
if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const all = [];
for (let page = 1; ; page++) {
  const res = await fetch(`https://api.github.com/users/${user}/repos?type=owner&sort=pushed&per_page=100&page=${page}`, { headers });
  if (!res.ok) throw new Error(`GitHub respondeu ${res.status}: ${await res.text()}`);
  const batch = await res.json();
  all.push(...batch);
  if (batch.length < 100) break;
}

const repos = all
  .filter(r => !r.fork && !r.archived && !r.private)
  .map(r => ({ name: r.name, description: r.description ?? "", language: r.language ?? "", url: r.html_url, pushedAt: r.pushed_at }))
  .sort((a, b) => a.name.localeCompare(b.name));

await writeFile(new URL("app/github-repos.json", root), JSON.stringify({ user, repos }, null, 2) + "\n");

const missing = repos.filter(r => !listed.has(r.name.toLowerCase()) && !ignored.has(r.name.toLowerCase()));
console.log(`${repos.length} repositórios públicos; ${missing.length} fora do portfólio.`);

const reportIndex = process.argv.indexOf("--report");
if (reportIndex > 0) {
  const lines = missing.length
    ? [
        "Estes repositórios públicos ainda não aparecem no portfólio. Para incluir um, adicione um bloco na lista `projects` em `app/content.ts`. Para nunca mais sugerir um, coloque o nome em `ignoredRepos` no mesmo arquivo.",
        "",
        "| Repositório | Linguagem | Última atualização | Descrição |",
        "| --- | --- | --- | --- |",
        ...missing.map(r => `| [${r.name}](${r.url}) | ${r.language || "—"} | ${r.pushedAt.slice(0, 10)} | ${r.description.replace(/\|/g, "\\|") || "—"} |`),
      ]
    : [];
  await writeFile(process.argv[reportIndex + 1], lines.join("\n"));
}
