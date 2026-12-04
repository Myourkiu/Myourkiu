// Gera o card de stats (com a nota/rank) e salva como SVG no próprio repositório.
// Usa o código do projeto anuraghazra/github-readme-stats, baixado pelo workflow.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [, , toolDir, username, outFile] = process.argv;
if (!toolDir || !username || !outFile) {
  console.error("uso: node generate-stats-card.mjs <pasta-do-projeto> <usuario> <saida.svg>");
  process.exit(1);
}

const load = (p) => import(pathToFileURL(resolve(toolDir, p)).href);
const { fetchStats } = await load("src/fetchers/stats.js");
const { renderStatsCard } = await load("src/cards/stats.js");

const stats = await fetchStats(username, true);
const svg = renderStatsCard(stats, {
  show_icons: true,
  theme: "tokyonight",
  hide_border: true,
  include_all_commits: true,
  disable_animations: true,
});

if (!svg.includes("Rank:")) {
  console.error("O SVG gerado não parece ser o card de stats; abortando.");
  process.exit(1);
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, svg);
console.log(`Card salvo em ${outFile} (${svg.length} bytes). ${svg.match(/Rank: [A-Z+-]+/)?.[0] ?? ""}`);
