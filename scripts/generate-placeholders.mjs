// Generates original abstract placeholder artworks (1200x1200, transparent
// background) into public/artworks/. Deterministic: same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "public/placeholders";
mkdirSync(out, { recursive: true });

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const pick = (a) => a[Math.floor(rnd() * a.length)];
const r = (a, b) => a + rnd() * (b - a);

const palettes = [
  ["#1f1d1a", "#c9b79c", "#8a6f4e", "#e8e1d5"],
  ["#2b3a42", "#d9c8a9", "#b4532a", "#efe9df"],
  ["#3d3b36", "#9aa88f", "#d6d0c4", "#6b705c"],
  ["#202020", "#e0ddd5", "#bfa181", "#7d8a8c"],
  ["#4a3f35", "#d8b4a0", "#e9dccf", "#a26769"],
  ["#1d2a33", "#7f9cad", "#dfe6ea", "#c2a878"],
];

const shadow = (cx, w, y = 1010) =>
  `<ellipse cx="${cx}" cy="${y}" rx="${w / 2}" ry="${w / 22}" fill="#000" opacity="0.08"/>`;

const kinds = {
  vessel(p) {
    const w = r(280, 420), h = r(480, 640), cx = 600, top = 1000 - h;
    const neck = w * r(0.3, 0.55), belly = w * r(0.9, 1.15);
    return `${shadow(cx, belly * 1.1)}
<path d="M${cx - neck / 2} ${top} C ${cx - neck / 2} ${top + h * 0.25}, ${cx - belly / 1.6} ${top + h * 0.35}, ${cx - belly / 2} ${top + h * 0.7} S ${cx - w / 3} 1000, ${cx} 1000 S ${cx + belly / 2} ${top + h * 0.85}, ${cx + belly / 2} ${top + h * 0.7} S ${cx + neck / 2} ${top + h * 0.25}, ${cx + neck / 2} ${top} Z" fill="${p[1]}"/>
<rect x="${cx - neck / 2 - 8}" y="${top - 14}" width="${neck + 16}" height="22" rx="10" fill="${p[2]}"/>
<path d="M${cx - belly / 2.05} ${top + h * 0.62} Q ${cx} ${top + h * 0.7} ${cx + belly / 2.05} ${top + h * 0.62}" stroke="${p[0]}" stroke-width="5" fill="none" opacity="0.55"/>`;
  },
  canvas(p) {
    const w = r(560, 760), h = r(620, 860), x = 600 - w / 2, y = 1000 - h;
    let s = `${shadow(600, w * 0.9)}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${p[3]}" stroke="${p[0]}" stroke-width="3"/>`;
    const n = Math.floor(r(2, 5));
    for (let i = 0; i < n; i++) {
      const bw = r(w * 0.25, w * 0.7), bh = r(h * 0.12, h * 0.4);
      s += `<rect x="${x + r(30, w - bw - 30)}" y="${y + r(30, h - bh - 30)}" width="${bw}" height="${bh}" fill="${p[i % 3]}" opacity="${r(0.7, 1).toFixed(2)}"/>`;
    }
    return s;
  },
  orbit(p) {
    let s = shadow(600, 520);
    const cx = 600, cy = r(520, 620);
    for (let i = 0; i < 5; i++) {
      const rad = 360 - i * r(55, 75);
      if (rad < 20) break;
      s += `<circle cx="${cx + r(-30, 30)}" cy="${cy + r(-30, 30)}" r="${rad}" fill="${p[i % 4]}"/>`;
    }
    return s;
  },
  arches(p) {
    let s = shadow(600, 760);
    const n = Math.floor(r(3, 6)), w = 760 / n;
    for (let i = 0; i < n; i++) {
      const x = 220 + i * w, h = r(300, 700);
      s += `<path d="M${x} 1000 V ${1000 - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${1000 - h + w / 2} V 1000 Z" fill="${p[i % 4]}" stroke="${p[0]}" stroke-width="2"/>`;
    }
    return s;
  },
  lines(p) {
    const size = r(620, 760), x = 600 - size / 2, y = 1000 - size;
    let s = `${shadow(600, size * 0.9)}<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${p[3]}"/>`;
    const n = Math.floor(r(14, 34)), ang = pick([0, 0, 1]);
    for (let i = 1; i < n; i++) {
      const t = (i / n) * size;
      s += ang
        ? `<line x1="${x}" y1="${y + t}" x2="${x + t}" y2="${y}" stroke="${p[0]}" stroke-width="${r(1.5, 4).toFixed(1)}"/>`
        : `<line x1="${x + 40}" y1="${y + t}" x2="${x + size - 40 - r(0, 200)}" y2="${y + t}" stroke="${p[i % 3]}" stroke-width="${r(2, 8).toFixed(1)}"/>`;
    }
    return s;
  },
  stack(p) {
    let s = shadow(600, 560), y = 1000;
    const n = Math.floor(r(3, 7));
    for (let i = 0; i < n; i++) {
      const w = r(220, 560), h = r(60, 160);
      y -= h;
      s += `<rect x="${600 - w / 2 + r(-40, 40)}" y="${y}" width="${w}" height="${h}" rx="${pick([0, 6, h / 2])}" fill="${p[i % 4]}" stroke="${p[0]}" stroke-width="2"/>`;
    }
    return s;
  },
  blob(p) {
    const pts = [], n = 9, cx = 600, cy = 640;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, rad = r(240, 340);
      pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad * 0.9]);
    }
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      d += ` Q ${a[0]} ${a[1]} ${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`;
    }
    return `${shadow(600, 560)}<path d="${d} Z" fill="${p[1]}"/><circle cx="${cx + r(-80, 80)}" cy="${cy + r(-80, 40)}" r="${r(40, 110)}" fill="${p[2]}"/>`;
  },
};

const order = Object.keys(kinds);
for (let i = 0; i < 36; i++) {
  const kind = order[i % order.length];
  const p = palettes[Math.floor(rnd() * palettes.length)];
  const body = kinds[kind](p);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" width="1200" height="1200">${body}</svg>`;
  const name = `artwork-${String(i + 1).padStart(2, "0")}.svg`;
  writeFileSync(join(out, name), svg);
  console.log(name, kind);
}
