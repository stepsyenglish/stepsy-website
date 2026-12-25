/* STEPSY course certificate: draws the variable text on the approved blank artwork.
   The frame, wordmark, rules and seal are already in the background PDF; this adds the title,
   the name, the two scope lines, the footer rule, the four footer columns, the signature and
   the verify line. Every position is millimetres from the page's bottom-left corner and every y
   is a text baseline, exactly as in cert/spec.json. */
import { PDFDocument, rgb } from './pdf-lib.mjs';
import fontkit from './fontkit.mjs';

const MM = 72 / 25.4;
const PAGE_W = 210, PAGE_H = 297;

const C = {
  white: rgb(1, 1, 1),
  gold: rgb(0xB9 / 255, 0x92 / 255, 0x4B / 255),
  goldL: rgb(0xDC / 255, 0xC6 / 255, 0x8F / 255)
};
/* the name is set in the approved gold gradient, left to right across its box */
const GRAD = [
  [0x83 / 255, 0x64 / 255, 0x2A / 255, 0.0],
  [0xA6 / 255, 0x81 / 255, 0x3D / 255, 0.18],
  [0xDC / 255, 0xC6 / 255, 0x8F / 255, 0.42],
  [0xF0 / 255, 0xE3 / 255, 0xBE / 255, 0.6],
  [0xDC / 255, 0xC6 / 255, 0x8F / 255, 0.82],
  [0xA6 / 255, 0x81 / 255, 0x3D / 255, 1.0]
];
function gradColor(t) {
  t = Math.max(0, Math.min(1, t));
  for (let i = 1; i < GRAD.length; i++) {
    const a = GRAD[i - 1], b = GRAD[i];
    if (t <= b[3]) {
      const k = (t - a[3]) / (b[3] - a[3] || 1);
      return rgb(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);
    }
  }
  const z = GRAD[GRAD.length - 1];
  return rgb(z[0], z[1], z[2]);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function shortDate(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso || '');
  return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
}

function widthOf(text, font, size, tracking) {
  const s = String(text);
  let w = 0;
  for (const ch of s) w += font.widthOfTextAtSize(ch, size);
  return w + tracking * Math.max(0, [...s].length - 1);
}

/* centred line with letter spacing, drawn a character at a time so the spacing is real */
function tracked(page, text, cx, y, font, size, tracking, color, opacity) {
  const s = String(text);
  const chars = [...s];
  const total = widthOf(s, font, size, tracking);
  let x = cx - total / 2;
  for (const ch of chars) {
    page.drawText(ch, { x, y, size, font, color, opacity: opacity == null ? 1 : opacity });
    x += font.widthOfTextAtSize(ch, size) + tracking;
  }
  return total;
}

function fit(text, font, size, tracking, maxWmm, floor) {
  let s = size;
  while (s > floor && widthOf(text, font, s, tracking) > maxWmm * MM) s -= 0.5;
  return s;
}

/* the approved name rule: 46pt, shrink to 24, then two balanced lines, never three */
function drawName(page, font, name, cx) {
  const MAXW = 132;
  let s = fit(name, font, 46, 0.5, MAXW, 24);
  if (widthOf(name, font, s, 0.5) <= MAXW * MM) {
    const w = widthOf(name, font, s, 0.5);
    const chars = [...name];
    let x = cx - w / 2;
    for (const ch of chars) {
      page.drawText(ch, { x, y: 178 * MM, size: s, font, color: gradColor(w ? (x - (cx - w / 2)) / w : 0) });
      x += font.widthOfTextAtSize(ch, s) + 0.5;
    }
    return 1;
  }
  const words = name.split(/\s+/).filter(Boolean);
  let best = null;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' '), b = words.slice(i).join(' ');
    const s2 = Math.min(fit(a, font, 40, 0.5, MAXW, 16), fit(b, font, 40, 0.5, MAXW, 16));
    if (!best || s2 > best.s) best = { s: s2, a, b };
  }
  if (!best) { tracked(page, name, cx, 178 * MM, font, 24, 0.5, C.goldL, 1); return 1; }
  const gap = 1.16 * best.s * 0.3528;
  const yBot = (163 + 12) * MM;
  tracked(page, best.a, cx, yBot + gap * MM, font, best.s, 0.5, C.goldL, 1);
  tracked(page, best.b, cx, yBot, font, best.s, 0.5, C.goldL, 1);
  return 2;
}

export async function renderCertificate({ background, backgroundJpg, playfair, jost, signature, fields }) {
  let pdf, page;
  if (backgroundJpg) {
    /* the artwork rides as one JPEG so the download stays small; the text is still drawn as
       vector text on top, so it stays sharp at any zoom or print size (2026-12-25) */
    pdf = await PDFDocument.create();
    const art = await pdf.embedJpg(backgroundJpg);
    page = pdf.addPage([PAGE_W * MM, PAGE_H * MM]);
    page.drawImage(art, { x: 0, y: 0, width: PAGE_W * MM, height: PAGE_H * MM });
  } else {
    pdf = await PDFDocument.load(background);
    page = pdf.getPages()[0];
  }
  pdf.registerFontkit(fontkit);
  const pf = await pdf.embedFont(playfair, { subset: true });
  const jo = await pdf.embedFont(jost, { subset: true });
  const cx = (PAGE_W / 2) * MM;

  tracked(page, 'Certificate of Completion', cx, 212 * MM, pf, 34, 0.6, C.white, 1);
  drawName(page, pf, fields.student_name, cx);
  tracked(page, 'has successfully completed', cx, 163 * MM, jo, 11.5, 1.6, C.white, 0.85);
  tracked(page, 'Basic and Advanced Courses · Levels 1 to 12', cx, 153.5 * MM, jo, 13, 2.0, C.white, 0.95);
  tracked(page, 'including the end-of-course project', cx, 145 * MM, jo, 11, 1.9, C.goldL, 1);

  /* footer: one rule, then four columns (signature, issued, student id, code) */
  const left = 34 * MM, right = 176 * MM;
  page.drawLine({ start: { x: left, y: 62.5 * MM }, end: { x: right, y: 62.5 * MM }, thickness: 0.5, color: C.gold, opacity: 0.5 });

  const labs = ['ISSUED', 'STUDENT ID', 'VERIFICATION CODE'];
  const vals = [fields.date, fields.student_id, fields.verification_code].map(function (v) { return String(v == null ? '' : v); });
  const labTr = 1.2;
  const labW = labs.map(function (l) { return widthOf(l, jo, 8.5, labTr); });
  let vs = 11;
  while (vs > 8) {
    const cw = labs.map(function (l, i) { return Math.max(labW[i], widthOf(vals[i], jo, vs, 0.6)); });
    if (22 * MM + cw.reduce(function (a, b) { return a + b; }, 0) + 3 * 6 * MM <= right - left) break;
    vs -= 0.5;
  }
  const cw = labs.map(function (l, i) { return Math.max(labW[i], widthOf(vals[i], jo, vs, 0.6)); });
  const cells = [Math.max(widthOf('FOUNDER', jo, 8.5, labTr), 22 * MM)].concat(cw);
  const gap = (right - left - cells.reduce(function (a, b) { return a + b; }, 0)) / 3;
  let x = left;
  const boxes = cells.map(function (w) { const b = [x, x + w]; x += w + gap; return b; });

  /* the signature keeps its aspect ratio and sits between the label row and the verify line */
  const sig = await pdf.embedPng(signature);
  const sw = 22 * MM, sh = sw * sig.height / sig.width;
  const bandTop = (53 - 2) * MM, bandBot = (29 + 2.6) * MM;
  const scx = (boxes[0][0] + boxes[0][1]) / 2;
  page.drawImage(sig, { x: scx - sw / 2, y: bandBot + ((bandTop - bandBot) - sh) / 2, width: sw, height: sh });
  tracked(page, 'FOUNDER', scx, 53 * MM, jo, 8.5, labTr, C.goldL, 0.9);

  for (let i = 0; i < 3; i++) {
    const cc = (boxes[i + 1][0] + boxes[i + 1][1]) / 2;
    tracked(page, labs[i], cc, 53 * MM, jo, 8.5, labTr, C.goldL, 0.9);
    tracked(page, vals[i], cc, 41 * MM, jo, vs, 0.6, C.white, 1);
  }
  tracked(page, 'Verify at stepsyenglish.com/verify', cx, 29 * MM, jo, 9.5, 1.1, C.goldL, 0.95);

  pdf.setTitle('STEPSY certificate of completion');
  pdf.setAuthor('STEPSY');
  pdf.setSubject('Certificate of completion');
  return await pdf.save();
}
