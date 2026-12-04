// Gera o card de linguagens mais usadas e salva como SVG no próprio repositório.
// Usa o código do projeto anuraghazra/github-readme-stats, baixado pelo workflow.
// Só percentuais de linguagem aparecem no card; nomes de repositórios não.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [, , toolDir, username, outFile] = process.argv;
if (!toolDir || !username || !outFile) {
  console.error("uso: node generate-languages-card.mjs <pasta-do-projeto> <usuario> <saida.svg>");
  process.exit(1);
}

const load = (p) => import(pathToFileURL(resolve(toolDir, p)).href);
const { fetchTopLanguages } = await load("src/fetchers/top-languages.js");
const { renderTopLanguages } = await load("src/cards/top-languages.js");

const langs = await fetchTopLanguages(username);
const svg = renderTopLanguages(langs, {
  layout: "compact",
  langs_count: 8,
  hide: ["shaderlab", "rust"],
  theme: "tokyonight",
  hide_border: true,
  disable_animations: true,
  custom_title: "Most used languages",
});

if (!svg.includes("<svg") || svg.includes("Something went wrong")) {
  console.error("O SVG gerado não parece ser o card de linguagens; abortando.");
  process.exit(1);
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, svg);
console.log(`Card salvo em ${outFile} (${svg.length} bytes).`);
