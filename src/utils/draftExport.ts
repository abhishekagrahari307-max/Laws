import { DraftBlock, parseDraftText } from './draftComposer';

/**
 * VidhiDraft export helpers — print / PDF (via the browser's "Save as PDF"),
 * a genuine .docx (Office Open XML) built without any third-party dependency,
 * and a plain .txt download.
 */

export interface DraftPageSettings {
  header: string;
  footer: string;
  fontSize: number; // pt
  lineSpacing: 1 | 1.5 | 2;
  pageNumbers: boolean;
  paper: 'A4' | 'Legal';
}

export const DEFAULT_PAGE_SETTINGS: DraftPageSettings = {
  header: '',
  footer: '',
  fontSize: 12,
  lineSpacing: 1.5,
  pageNumbers: true,
  paper: 'A4',
};

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function safeFileName(title: string, ext: string): string {
  const base = title
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 60);
  return `${base || 'VidhiDraft'}.${ext}`;
}

// ───────────────────────── HTML (print / PDF) ─────────────────────────

function blockHtml(b: DraftBlock): string {
  const t = escapeHtml(b.text);
  switch (b.type) {
    case 'title':
      return `<h1>${t}</h1>`;
    case 'heading':
      return `<h2>${t}</h2>`;
    case 'center':
      return `<p class="c">${t}</p>`;
    case 'right':
      return `<p class="r">${t}</p>`;
    case 'numbered':
      return `<p class="n"><span>${b.n}.</span>${t}</p>`;
    case 'pagebreak':
      return '<div class="pb"></div>';
    case 'blank':
      return '<p class="blank">&nbsp;</p>';
    default:
      return `<p>${t}</p>`;
  }
}

export function buildDraftHtml(
  title: string,
  text: string,
  settings: DraftPageSettings,
  opts: { signatureDataUrl?: string; disclaimer?: string; watermark?: string } = {}
): string {
  const blocks = parseDraftText(text);
  const body = blocks.map(blockHtml).join('\n');
  const sig =
    opts.signatureDataUrl && /^data:image\/png;base64,/.test(opts.signatureDataUrl)
      ? `<p class="r"><img src="${opts.signatureDataUrl}" alt="signature" style="height:56px"/></p>`
      : '';
  const pageNo = settings.pageNumbers
    ? `@page { @bottom-right { content: "Page " counter(page) " of " counter(pages); font-size: 9pt; color: #555; } }`
    : '';
  const headerCss = settings.header
    ? `@page { @top-center { content: "${settings.header.replace(/["\\\n]/g, ' ')}"; font-size: 9pt; color: #555; } }`
    : '';
  const footerCss = settings.footer
    ? `@page { @bottom-center { content: "${settings.footer.replace(/["\\\n]/g, ' ')}"; font-size: 9pt; color: #555; } }`
    : '';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"/><title>${escapeHtml(title)}</title>
<style>
@page { size: ${settings.paper === 'Legal' ? '8.5in 14in' : 'A4'}; margin: 25mm 20mm 22mm 30mm; }
${pageNo}
${headerCss}
${footerCss}
body { font-family: "Times New Roman", "Noto Serif Devanagari", "Mangal", "Nirmala UI", serif; font-size: ${settings.fontSize}pt; line-height: ${settings.lineSpacing}; color: #000; margin: 0; }
h1 { font-size: ${settings.fontSize + 3}pt; text-align: center; text-decoration: underline; margin: 0 0 8pt; }
h2 { font-size: ${settings.fontSize + 1}pt; margin: 12pt 0 4pt; text-decoration: underline; }
p { margin: 0 0 6pt; text-align: justify; white-space: pre-wrap; }
p.c { text-align: center; }
p.r { text-align: right; }
p.n { padding-left: 2.2em; text-indent: -2.2em; }
p.n span { display: inline-block; width: 2.2em; text-indent: 0; }
p.blank { margin: 0; line-height: 1; }
.pb { break-after: page; page-break-after: always; }
.disc { margin-top: 18pt; padding-top: 6pt; border-top: 1px solid #999; font-size: 8.5pt; color: #444; font-family: Arial, sans-serif; }
.hdr, .ftr { display: none; }
@media screen { body { max-width: 780px; margin: 24px auto; padding: 32px 40px; box-shadow: 0 0 0 1px #ddd; } .hdr, .ftr { display: block; text-align: center; font-size: 9pt; color: #666; } }
</style></head><body>
${settings.header ? `<div class="hdr">${escapeHtml(settings.header)}</div>` : ''}
${body}
${sig}
${opts.disclaimer ? `<div class="disc">${escapeHtml(opts.disclaimer)}</div>` : ''}
${settings.footer ? `<div class="ftr">${escapeHtml(settings.footer)}</div>` : ''}
</body></html>`;
}

/** Prints via a hidden iframe (no pop-up needed). The user picks “Save as PDF” for a PDF. */
export function printDraftHtml(html: string): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
    document.body.appendChild(iframe);
    const doc = iframe.contentDocument;
    const win = iframe.contentWindow;
    if (!doc || !win) {
      iframe.remove();
      return false;
    }
    doc.open();
    doc.write(html);
    doc.close();
    const go = () => {
      win.focus();
      win.print();
      setTimeout(() => iframe.remove(), 60_000);
    };
    if (doc.readyState === 'complete') setTimeout(go, 250);
    else iframe.onload = () => setTimeout(go, 250);
    return true;
  } catch {
    return false;
  }
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5_000);
}

// ───────────────────────── ZIP (store) ─────────────────────────

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

export function crc32(data: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i++) c = CRC_TABLE[(c ^ data[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** Minimal ZIP writer (STORE, no compression) — enough for OOXML packages. */
export function buildZip(files: { name: string; data: Uint8Array }[]): Uint8Array {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  const dosTime = 0;
  const dosDate = ((2024 - 1980) << 9) | (1 << 5) | 1;
  for (const f of files) {
    const name = enc.encode(f.name);
    const crc = crc32(f.data);
    const local = new Uint8Array(30 + name.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, f.data.length, true);
    lv.setUint32(22, f.data.length, true);
    lv.setUint16(26, name.length, true);
    lv.setUint16(28, 0, true);
    local.set(name, 30);
    chunks.push(local, f.data);

    const cen = new Uint8Array(46 + name.length);
    const cv = new DataView(cen.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, f.data.length, true);
    cv.setUint32(24, f.data.length, true);
    cv.setUint16(28, name.length, true);
    cv.setUint32(42, offset, true);
    cen.set(name, 46);
    central.push(cen);
    offset += local.length + f.data.length;
  }
  const cenSize = central.reduce((a, c) => a + c.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cenSize, true);
  ev.setUint32(16, offset, true);
  const all = [...chunks, ...central, end];
  const total = all.reduce((a, c) => a + c.length, 0);
  const out = new Uint8Array(total);
  let p = 0;
  for (const c of all) {
    out.set(c, p);
    p += c.length;
  }
  return out;
}

// ───────────────────────── DOCX ─────────────────────────

function xml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function run(text: string, sz: number, opts: { bold?: boolean; underline?: boolean } = {}): string {
  return `<w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Mangal"/>${opts.bold ? '<w:b/><w:bCs/>' : ''}${
    opts.underline ? '<w:u w:val="single"/>' : ''
  }<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${xml(text)}</w:t></w:r>`;
}

function para(content: string, opts: { jc?: 'center' | 'right' | 'both' | 'left'; hanging?: boolean; line: number; after?: number }): string {
  return `<w:p><w:pPr><w:spacing w:after="${opts.after ?? 120}" w:line="${opts.line}" w:lineRule="auto"/>${
    opts.hanging ? '<w:ind w:left="567" w:hanging="567"/>' : ''
  }<w:jc w:val="${opts.jc ?? 'both'}"/></w:pPr>${content}</w:p>`;
}

export function buildDocxDocumentXml(text: string, settings: DraftPageSettings, disclaimer?: string): string {
  const sz = settings.fontSize * 2;
  const line = Math.round(240 * settings.lineSpacing);
  const parts = parseDraftText(text).map((b) => {
    switch (b.type) {
      case 'title':
        return para(run(b.text, sz + 6, { bold: true, underline: true }), { jc: 'center', line, after: 160 });
      case 'heading':
        return para(run(b.text, sz + 2, { bold: true, underline: true }), { jc: 'left', line, after: 80 });
      case 'center':
        return para(run(b.text, sz), { jc: 'center', line });
      case 'right':
        return para(run(b.text, sz), { jc: 'right', line });
      case 'numbered':
        return para(`${run(`${b.n}.`, sz)}<w:r><w:tab/></w:r>${run(b.text, sz)}`, { jc: 'both', hanging: true, line });
      case 'pagebreak':
        return '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
      case 'blank':
        return para('', { line, after: 0 });
      default:
        return para(run(b.text, sz), { jc: 'both', line });
    }
  });
  if (disclaimer) parts.push(para(run(disclaimer, 16), { jc: 'left', line: 240 }));
  const pgH = settings.paper === 'Legal' ? 20160 : 16838;
  const pgW = settings.paper === 'Legal' ? 12240 : 11906;
  const hdr = settings.header ? '<w:headerReference w:type="default" r:id="rIdHeader1"/>' : '';
  const ftr = settings.footer || settings.pageNumbers ? '<w:footerReference w:type="default" r:id="rIdFooter1"/>' : '';
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>${parts.join(
    ''
  )}<w:sectPr>${hdr}${ftr}<w:pgSz w:w="${pgW}" w:h="${pgH}"/><w:pgMar w:top="1418" w:right="1134" w:bottom="1247" w:left="1701" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
}

export function buildDocx(text: string, settings: DraftPageSettings, disclaimer?: string): Blob {
  const enc = new TextEncoder();
  const hasHeader = Boolean(settings.header);
  const hasFooter = Boolean(settings.footer || settings.pageNumbers);
  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>${
    hasHeader ? '<Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>' : ''
  }${hasFooter ? '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>' : ''}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`;
  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`;
  const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${
    hasHeader ? '<Relationship Id="rIdHeader1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/>' : ''
  }${hasFooter ? '<Relationship Id="rIdFooter1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>' : ''}</Relationships>`;
  const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  const header = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:hdr ${W}>${para(run(settings.header, 18), { jc: 'center', line: 240 })}</w:hdr>`;
  const pageField = settings.pageNumbers
    ? `${run('Page ', 18)}<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>${run('1', 18)}<w:r><w:fldChar w:fldCharType="end"/></w:r>`
    : '';
  const footer = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr ${W}>${
    settings.footer ? para(run(settings.footer, 18), { jc: 'center', line: 240, after: 0 }) : ''
  }${pageField ? para(pageField, { jc: 'right', line: 240, after: 0 }) : ''}</w:ftr>`;
  const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  const core = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>VidhiDraft document</dc:title><dc:creator>VidhiSanhita VidhiDraft</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created></cp:coreProperties>`;
  const files = [
    { name: '[Content_Types].xml', data: enc.encode(contentTypes) },
    { name: '_rels/.rels', data: enc.encode(rels) },
    { name: 'docProps/core.xml', data: enc.encode(core) },
    { name: 'word/document.xml', data: enc.encode(buildDocxDocumentXml(text, settings, disclaimer)) },
    { name: 'word/_rels/document.xml.rels', data: enc.encode(docRels) },
    ...(hasHeader ? [{ name: 'word/header1.xml', data: enc.encode(header) }] : []),
    ...(hasFooter ? [{ name: 'word/footer1.xml', data: enc.encode(footer) }] : []),
  ];
  const zip = buildZip(files);
  return new Blob([zip as BlobPart], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}

// ───────────────────────── line diff (version compare) ─────────────────────────

export type DiffOp = { type: 'same' | 'add' | 'del'; text: string };

export function diffLines(a: string, b: string): DiffOp[] {
  const A = a.split('\n');
  const B = b.split('\n');
  const n = A.length;
  const m = B.length;
  if (n * m > 4_000_000) {
    return [...A.map((t) => ({ type: 'del' as const, text: t })), ...B.map((t) => ({ type: 'add' as const, text: t }))];
  }
  const dp: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: DiffOp[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) {
      out.push({ type: 'same', text: A[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) out.push({ type: 'del', text: A[i++] });
    else out.push({ type: 'add', text: B[j++] });
  }
  while (i < n) out.push({ type: 'del', text: A[i++] });
  while (j < m) out.push({ type: 'add', text: B[j++] });
  return out;
}
