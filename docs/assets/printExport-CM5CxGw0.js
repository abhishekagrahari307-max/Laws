function a(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function d(t,n,i){const o=i.map(e=>{const p=e.paragraphs.map(r=>`<p>${a(r)}</p>`).join(`
`),l=e.bullets&&e.bullets.length>0?`<ul>${e.bullets.map(r=>`<li>${a(r)}</li>`).join("")}</ul>`:"";return`
      <section class="card">
        ${e.badge?`<div class="badge">${a(e.badge)}</div>`:""}
        <h2>${a(e.heading)}</h2>
        ${p}
        ${l}
      </section>`}).join(`
`);return`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${a(t)} — VidhiSanhita</title>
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
    <h1>${a(t)}</h1>
    <div class="sub">${a(n)} · Generated ${new Date().toISOString().slice(0,10)}</div>
  </header>
  ${o}
  <footer>
    Educational &amp; Statutory Study Material — VidhiSanhita Digital Legal Compendium (Not Personal Legal Advice)
  </footer>
</body>
</html>`}function c(t,n,i){const o=d(t,n,i),e=window.open("","_blank");e?(e.document.open(),e.document.write(o),e.document.close(),setTimeout(()=>{e.focus(),e.print()},300)):s(`${t.toLowerCase().replace(/[^a-z0-9]+/g,"-")}.html`,o)}function s(t,n){const i=new Blob([n],{type:"text/html;charset=utf-8"}),o=document.createElement("a");o.href=URL.createObjectURL(i),o.download=t,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),2e3)}export{s as d,c as e};
