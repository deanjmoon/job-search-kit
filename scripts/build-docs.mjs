// Builds an ATS-safe .docx and a text-based PDF from a JSON spec.
// Usage: node scripts/build-docs.mjs <spec.json> <output-folder>
// Spec "type" is "cv" or "letter". See templates/*.example.json.
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
function loadDocx() {
  const tries = ['docx', '/opt/node22/lib/node_modules/docx'];
  for (const t of tries) { try { return require(t); } catch {} }
  console.error('The "docx" package is missing. Run: npm install   (in the repo folder), then try again.');
  process.exit(1);
}
const { Document, Packer, Paragraph, TextRun, BorderStyle, TabStopType } = loadDocx();

const [specPath, outDir] = process.argv.slice(2);
if (!specPath || !outDir) { console.error('Usage: node scripts/build-docs.mjs <spec.json> <output-folder>'); process.exit(1); }
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });

const F = spec.font || 'Arial';
const S = Math.round((spec.fontSize || 10.5) * 2);
const run = (t, o = {}) => new TextRun({ text: t, font: F, size: S, ...o });
const para = (text, o = {}) => new Paragraph({ children: [run(text, o.run || {})], spacing: { after: o.after ?? 80 }, ...(o.p || {}) });
const RIGHT = 10466; // right tab stop for A4 with 1.27 cm margins

function cvChildren(s) {
  const out = [];
  out.push(new Paragraph({ children: [run(s.name, { bold: true, size: S + 15 })], spacing: { after: 40 } }));
  if (s.headline) out.push(para(s.headline, { run: { bold: true }, after: 40 }));
  (s.contact || []).forEach((line, i, a) => out.push(para(line, { after: i === a.length - 1 ? 80 : 0 })));
  for (const sec of s.sections || []) {
    out.push(new Paragraph({
      children: [run(sec.heading.toUpperCase(), { bold: true, size: S + 1 })],
      spacing: { before: 200, after: 80 }, keepNext: true,
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '808080', space: 2 } },
    }));
    (sec.paragraphs || []).forEach(t => out.push(para(t)));
    (sec.bullets || []).forEach(t => out.push(new Paragraph({ children: [run(t)], bullet: { level: 0 }, spacing: { after: 40 } })));
    for (const e of sec.entries || []) {
      const left = [e.title, e.org, e.place].filter(Boolean).join(' | ');
      out.push(new Paragraph({
        children: [run(left, { bold: true }), run(`\t${e.dates || ''}`, { bold: true })],
        tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
        spacing: { before: 120, after: 40 }, keepNext: !!((e.bullets && e.bullets.length) || e.context),
      }));
      if (e.context) out.push(para(e.context, { run: { italics: true }, after: 40, p: { keepNext: !!(e.bullets && e.bullets.length) } }));
      (e.bullets || []).forEach(t => out.push(new Paragraph({ children: [run(t)], bullet: { level: 0 }, spacing: { after: 40 } })));
    }
  }
  return out;
}

function letterChildren(s) {
  const out = [];
  out.push(new Paragraph({ children: [run(s.name, { bold: true, size: S + 9 })], spacing: { after: 40 } }));
  (s.contact || []).forEach(line => out.push(para(line, { after: 0 })));
  out.push(para('', { after: 120 }));
  if (s.date) out.push(para(s.date, { after: 160 }));
  (s.recipient || []).forEach(line => out.push(para(line, { after: 0 })));
  out.push(para('', { after: 120 }));
  out.push(para(s.salutation || 'Dear Hiring Manager,', { after: 160 }));
  (s.paragraphs || []).forEach(t => out.push(para(t, { after: 160 })));
  (s.signoff || ['Kind regards,', s.name]).forEach(line => out.push(para(line, { after: 0 })));
  return out;
}

const children = spec.type === 'letter' ? letterChildren(spec) : cvChildren(spec);
const doc = new Document({
  creator: spec.name, title: spec.fileName,
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 720, bottom: 720, left: 720, right: 720 } } }, children }],
});

const base = spec.fileName || `${spec.name} - ${spec.type === 'letter' ? 'Cover Letter' : 'CV'}`;
const docxPath = path.join(outDir, `${base}.docx`);
fs.writeFileSync(docxPath, await Packer.toBuffer(doc));
try {
  execFileSync('soffice', ['--headless', '--convert-to', 'pdf', '--outdir', outDir, docxPath], { stdio: 'ignore' });
} catch {
  console.error('Word file made, but the PDF could not be made: LibreOffice (soffice) is not installed here.');
  process.exit(2);
}
const pdfPath = path.join(outDir, `${base}.pdf`);
let pages = '?';
try { pages = execFileSync('pdfinfo', [pdfPath]).toString().match(/Pages:\s+(\d+)/)[1]; } catch {}
console.log(JSON.stringify({ docx: docxPath, pdf: pdfPath, pages }));
