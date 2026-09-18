/**
 * Generates public/resume.pdf from the same data that drives the site,
 * with zero dependencies (hand-built PDF objects).
 *
 * Run: node scripts/generate-resume.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const NAME = "Jerry";
const ROLE = "Full-Stack Developer";
const EMAIL = "hello@jerry.dev";
const SITE_URL = "jerry.dev";

const LINES = [
  { text: NAME, size: 26, bold: true, gap: 34 },
  { text: ROLE, size: 13, bold: false, gap: 18 },
  { text: `${EMAIL}  ·  ${SITE_URL}  ·  Remote (UTC+5)`, size: 10, bold: false, gap: 30 },

  { text: "EXPERIENCE", size: 12, bold: true, gap: 22 },
  { text: "Senior Full-Stack Engineer — Smodin (2024 – Present, Remote)", size: 11, bold: true, gap: 16 },
  { text: "Own the Chrome extension bringing AI detection and humanization into", size: 10, bold: false, gap: 13 },
  { text: "Google Docs, Notion, and Gmail. Led the Next.js marketing-site migration", size: 10, bold: false, gap: 13 },
  { text: "with full i18n. Designed the public NestJS API consumed via RapidAPI.", size: 10, bold: false, gap: 20 },

  { text: "Full-Stack Engineer — Smodin (2022 – 2024, Remote)", size: 11, bold: true, gap: 16 },
  { text: "Built the authenticated writer and AI-detection web app in React.", size: 10, bold: false, gap: 13 },
  { text: "Cut p95 gateway latency from 800ms to 120ms with Redis caching.", size: 10, bold: false, gap: 13 },
  { text: "Introduced TypeScript strict mode and Zod validation across services.", size: 10, bold: false, gap: 20 },

  { text: "Full-Stack Developer — Freelance (2019 – 2022, Remote)", size: 11, bold: true, gap: 16 },
  { text: "Delivered 20+ client projects end-to-end on React and Node, from", size: 10, bold: false, gap: 13 },
  { text: "scoping and design handoff through deployment and support.", size: 10, bold: false, gap: 24 },

  { text: "SKILLS", size: 12, bold: true, gap: 22 },
  { text: "TypeScript · React · Next.js · Tailwind CSS · Node.js · NestJS", size: 10, bold: false, gap: 13 },
  { text: "PostgreSQL · Redis · GraphQL · Prisma · Docker · AWS · Vercel", size: 10, bold: false, gap: 24 },

  { text: "CONTACT", size: 12, bold: true, gap: 22 },
  { text: `${EMAIL} — usually responds within a day.`, size: 10, bold: false, gap: 13 },
];

const escapePdfText = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

function buildContentStream() {
  let y = 780;
  const parts = [];
  for (const line of LINES) {
    const font = line.bold ? "/F2" : "/F1";
    parts.push(`BT ${font} ${line.size} Tf 56 ${y} Td (${escapePdfText(line.text)}) Tj ET`);
    y -= line.gap;
  }
  return parts.join("\n");
}

function buildPdf() {
  const content = buildContentStream();
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });

  const xrefStart = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) {
    pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return Buffer.from(pdf, "latin1");
}

const outPath = join(ROOT, "public", "resume.pdf");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, buildPdf());
console.log(`Wrote ${outPath}`);
