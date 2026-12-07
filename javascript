const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(__dirname, "printable-packs");
fs.mkdirSync(OUT_DIR, { recursive: true });

const PALETTES = {
  cream: {
    name: "Warm Cream",
    bg: "#FBF1DC",
    line: "#DDD3C2",
    margin: "#A63A46",
    ink: "#23201E",
  },
  white: {
    name: "Crisp White",
    bg: "#FFFFFF",
    line: "#D6D1C7",
    margin: "#A63A46",
    ink: "#23201E",
  },
  yellow: {
    name: "Classic Yellow Pad",
    bg: "#FFF2A6",
    line: "#5B84B1",
    margin: "#C84B55",
    ink: "#23201E",
  },
  matcha: {
    name: "Matcha Green",
    bg: "#E4EFD8",
    line: "#B8CEAE",
    margin: "#5E8B47",
    ink: "#23201E",
  },
  rose: {
    name: "Red/Rose Tint",
    bg: "#F9DFE1",
    line: "#DFB8BC",
    margin: "#A63A46",
    ink: "#23201E",
  },
  blue: {
    name: "Sky Blue",
    bg: "#DDEBF8",
    line: "#B2C9E0",
    margin: "#3B6E9C",
    ink: "#23201E",
  },
  lavender: {
    name: "Soft Lavender",
    bg: "#E9E2F5",
    line: "#C8BCE2",
    margin: "#7B61A8",
    ink: "#23201E",
  },
};

const PACKS = [
  {
    file: "whole-sheet-yellow-pad.svg",
    title: "Whole Sheet — Yellow Pad",
    color: "yellow",
    mode: "lines",
    cutGuide: false,
  },
  {
    file: "whole-sheet-matcha-lines.svg",
    title: "Whole Sheet — Matcha Notes",
    color: "matcha",
    mode: "lines",
    cutGuide: false,
  },
  {
    file: "half-crosswise-quiz-1-20.svg",
    title: "1/2 Crosswise — Quiz (1–20)",
    color: "cream",
    mode: "quiz",
    items: 20,
    cutGuide: true,
  },
  {
    file: "half-lengthwise-notes.svg",
    title: "1/2 Lengthwise — Reviewer Notes",
    color: "lavender",
    mode: "lines",
    cutGuide: true,
  },
  {
    file: "fourth-sheet-quiz-1-10.svg",
    title: "1/4 Sheet — Short Quiz (1–10)",
    color: "blue",
    mode: "quiz",
    items: 10,
    cutGuide: true,
  },
  {
    file: "eighth-sheet-flash-notes.svg",
    title: "1/8 Sheet — Recitation / Flash Slip",
    color: "rose",
    mode: "lines",
    cutGuide: true,
  },
  {
    file: "whole-sheet-crisp-white.svg",
    title: "Whole Sheet — Crisp White",
    color: "white",
    mode: "lines",
    cutGuide: false,
  },
];

function renderSheetSVG(pack) {
  const palette = PALETTES[pack.color] || PALETTES.cream;
  const width = 794;
  const height = 1123;

  let bodyContent = "";

  if (pack.mode === "quiz") {
    const count = pack.items || 10;
    const startY = 150;
    const stepY = Math.min(44, Math.floor((height - startY - 90) / count));
    for (let i = 1; i <= count; i++) {
      const y = startY + (i - 1) * stepY;
      bodyContent += `
        <text x="92" y="${y}" font-family="DM Sans, Arial, sans-serif" font-size="16" font-weight="600" fill="${palette.ink}">${i}.</text>
        <line x1="126" y1="${y + 6}" x2="${width - 64}" y2="${y + 6}" stroke="${palette.line}" stroke-width="1.5" />
      `;
    }
  } else {
    for (let y = 140; y < height - 70; y += 34) {
      bodyContent += `
        <line x1="64" y1="${y}" x2="${width - 64}" y2="${y}" stroke="${palette.line}" stroke-width="1.4" />
      `;
    }
  }

  const cutBorder = pack.cutGuide
    ? `<rect x="32" y="32" width="${width - 64}" height="${height - 64}" fill="none" stroke="${palette.margin}" stroke-width="2" stroke-dasharray="8 6" rx="4" />`
    : "";

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <rect width="${width}" height="${height}" fill="${palette.bg}" />
  ${cutBorder}
  <line x1="112" y1="64" x2="112" y2="${height - 64}" stroke="${palette.margin}" stroke-width="2" opacity="0.85" />
  <text x="128" y="96" font-family="DM Serif Display, Georgia, serif" font-size="24" fill="${palette.ink}">${escapeXml(pack.title)}</text>
  <text x="${width - 64}" y="96" text-anchor="end" font-family="DM Sans, Arial, sans-serif" font-size="13" fill="${palette.ink}" opacity="0.7">${escapeXml(palette.name)} • HandleVault</text>
  ${bodyContent}
</svg>
`;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

for (const pack of PACKS) {
  const svg = renderSheetSVG(pack);
  const outPath = path.join(OUT_DIR, pack.file);
  fs.writeFileSync(outPath, svg, "utf8");
  console.log("Generated:", path.relative(__dirname, outPath));
}
