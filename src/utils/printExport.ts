function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface PrintableSectionBlock {
  heading: string;
  badge?: string;
  paragraphs: string[];
  bullets?: string[];
}

export function buildPrintableHtml(
  docTitle: string,
  subtitle: string,
  blocks: PrintableSectionBlock[]
): string {
  const sectionsHtml = blocks
    .map((b) => {
      const pHtml = b.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join('\n');
      const ulHtml =
        b.bullets && b.bullets.length > 0
          ? `<ul>${b.bullets.map((li) => `<li>${escapeHtml(li)}</li>`).join('')}</ul>`
          : '';
      return `
      <section class="card">
        ${b.badge ? `<div class="badge">${escapeHtml(b.badge)}</div>` : ''}
        <h2>${escapeHtml(b.heading)}</h2>
        ${pHtml}
        ${ulHtml}
      </section>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(docTitle)} — VidhiSanhita</title>
  <style>
    body { font-family: Georgia, 'Noto Sans Devanagari', serif; max-width: 860px; margin: 28px auto; padding: 0 20px; color: #0f172a; line-height: 1.65; }
    header { border-bottom: 3px solid #0d9488; padding-bottom: 14px; margin-bottom: 24px; }
    .brand { font-family: monospace; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; color: #0f766e; font-weight: bold; }
    h1 { margin: 6px 0; font-size: 26px; color: #0f172a; }
    .sub { font-size: 14px; color: #475569; }
    .card { border: 1px solid #cbd5e1; border-radius: 12px; padding: 16px 20px; margin-bottom: 16px; page-break-inside: avoid; background: #f8fafc; }
    .badge { display: inline-block; font-family: monospace; font-size: 11px; font-weight: bold; color: #0f766e; background: #ccfbf1; padding: 2px 8px; border-radius: 6px; margin-bottom: 6px; }
    h2 { margin: 4px 0 10px; font-size: 18px; color: #0f172a; }
    p { margin: 6px 0; font-size: 14px; white-space: pre-wrap; }
    ul { margin: 8px 0 4px 20px; padding: 0; }
    li { margin-bottom: 4px; font-size: 13.5px; }
    footer { margin-top: 28px; border-top: 1px solid #cbd5e1; padding-top: 10px; font-size: 11.5px; color: #64748b; text-align: center; }
    @media print { body { margin: 0; } .no-print { display: none; } }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom:16px;display:flex;gap:10px;">
    <button onclick="window.print()" style="background:#0f766e;color:#fff;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;font-weight:bold;">Print / Save as PDF</button>
  </div>
  <header>
    <div class="brand">VidhiSanhita · Complete Indian Laws &amp; Government Services Encyclopedia</div>
    <h1>${escapeHtml(docTitle)}</h1>
    <div class="sub">${escapeHtml(subtitle)} · Generated ${new Date().toISOString().slice(0, 10)}</div>
  </header>
  ${sectionsHtml}
  <footer>
    Educational &amp; Statutory Study Material — VidhiSanhita Digital Legal Compendium (Not Personal Legal Advice)
  </footer>
</body>
</html>`;
}

export function exportAsPrintablePdf(
  docTitle: string,
  subtitle: string,
  blocks: PrintableSectionBlock[]
): void {
  const html = buildPrintableHtml(docTitle, subtitle, blocks);
  const win = window.open('', '_blank');
  if (win) {
    win.document.open();
    win.document.write(html);
    win.document.close();
    setTimeout(() => {
      win.focus();
      win.print();
    }, 300);
  } else {
    downloadStandaloneHtmlFile(
      `${docTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`,
      html
    );
  }
}

export function downloadStandaloneHtmlFile(filename: string, htmlContent: string): void {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}
