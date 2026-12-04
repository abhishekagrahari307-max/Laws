import { useMemo, useState } from 'react';
import { Card, Badge, Button, Empty } from './ui';
import { Icon } from './icons';
import { TOOLS } from '../data/catalog';
import { clsx, rupee } from '../lib/format';

export function Tools({ toolLaunch }: { toolLaunch?: string | null }) {
  const [id, setId] = useState('gst');
  const tool = TOOLS.find((t) => t.id === id) ?? TOOLS[0];
  // If another module launched a specific tool, switch to it once
  if (toolLaunch && TOOLS.some((t) => t.id === toolLaunch) && id !== toolLaunch) {
    setId(toolLaunch);
  }
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent)]">Calculator Tools</h1>
        <p className="text-sm text-[var(--text-muted)]">CA-specific calculators — Tax, Finance, Accounting & Audit. Figures are illustrative; verify with the applicable Finance Act.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="space-y-2">
          {Object.entries(groupTools()).map(([cat, list]) => (
            <div key={cat}>
              <div className="mb-1 px-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{cat}</div>
              <div className="space-y-1">
                {list.map((t) => (
                  <button key={t.id} onClick={() => setId(t.id)} className={clsx('flex w-full items-center gap-2 rounded-xl border p-2.5 text-left text-sm transition', id === t.id ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-white/5')}>
                    <Icon name={t.icon} size={16} />
                    <span className="flex-1">{t.title}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <Card className="p-4">
            <div className="mb-3 flex items-center gap-2">
              <Icon name={tool.icon} className="text-[var(--accent)]" />
              <div>
                <div className="font-bold text-[var(--text-primary)]">{tool.title}</div>
                <div className="text-[11px] text-[var(--text-muted)]">{tool.description}</div>
              </div>
            </div>
            <Calc id={id} />
          </Card>
          <div className="text-[11px] text-[var(--text-muted)]">These calculators are study aids. Always confirm rates & slabs against the latest ICAI/Income-tax/MCA notifications before filing or exams.</div>
        </div>
      </div>
    </div>
  );
}

function groupTools() {
  const g: Record<string, typeof TOOLS> = {};
  TOOLS.forEach((t) => { (g[t.category] ??= []).push(t); });
  return g;
}

function Field({ label, value, onChange, type = 'number', suffix }: { label: string; value: number | string; onChange: (v: string) => void; type?: string; suffix?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">{label}</span>
      <div className="flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3">
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-transparent py-2 text-sm text-[var(--text-primary)] outline-none" />
        {suffix && <span className="text-xs text-[var(--text-muted)]">{suffix}</span>}
      </div>
    </label>
  );
}

function Result({ rows }: { rows: { k: string; v: string; strong?: boolean }[] }) {
  return (
    <div className="mt-3 space-y-1 rounded-xl bg-white/5 p-3">
      {rows.map((r, i) => (
        <div key={i} className={clsx('flex justify-between text-sm', r.strong ? 'font-bold text-[var(--accent)]' : 'text-[var(--text-secondary)]')}>
          <span>{r.k}</span>
          <span>{r.v}</span>
        </div>
      ))}
    </div>
  );
}

function Calc({ id }: { id: string }) {
  switch (id) {
    case 'gst': return <GstCalc />;
    case 'income-tax': return <IncomeTaxCalc />;
    case 'tds': return <TdsCalc />;
    case 'capital-gains': return <CapitalGainsCalc />;
    case 'depreciation': return <DepCalc />;
    case 'ratio': return <RatioCalc />;
    case 'break-even': return <BreakEvenCalc />;
    case 'npv': return <NpvCalc />;
    case 'irr': return <IrrCalc />;
    case 'compound': return <CompoundCalc />;
    case 'tvm': return <TvmCalc />;
    case 'journal': return <JournalCalc />;
    case 'trial-balance': return <TrialBalanceCalc />;
    case 'balance-sheet': return <BalanceSheetCalc />;
    case 'cash-flow': return <CashFlowCalc />;
    case 'audit-checklist': return <AuditChecklist />;
    case 'sa-reference': return <SaReference />;
    default: return <Empty title="Coming soon" />;
  }
}

// ── GST ───────────────────────────────────────────────────────────────────────
function GstCalc() {
  const [val, setVal] = useState(100000);
  const [rate, setRate] = useState(18);
  const [kind, setKind] = useState<'intra' | 'inter'>('intra');
  const tax = (val * rate) / 100;
  return (
    <div className="space-y-3">
      <Field label="Taxable Value (₹)" value={val} onChange={(v) => setVal(+v || 0)} />
      <Field label="GST Rate (%)" value={rate} onChange={(v) => setRate(+v || 0)} suffix="%" />
      <div className="flex gap-2">
        {(['intra', 'inter'] as const).map((k) => (
          <button key={k} onClick={() => setKind(k)} className={clsx('flex-1 rounded-xl border px-3 py-2 text-sm', kind === k ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]')}>{k === 'intra' ? 'Intra-State (CGST+SGST)' : 'Inter-State (IGST)'}</button>
        ))}
      </div>
      <Result rows={[
        { k: 'GST Amount', v: rupee(tax) },
        ...(kind === 'intra'
          ? [{ k: 'CGST (½)', v: rupee(tax / 2) }, { k: 'SGST (½)', v: rupee(tax / 2) }]
          : [{ k: 'IGST', v: rupee(tax) }]),
        { k: 'Total Invoice', v: rupee(val + tax), strong: true },
      ]} />
    </div>
  );
}

// ── Income Tax (old vs new, illustrative) ─────────────────────────────────────
function IncomeTaxCalc() {
  const [inc, setInc] = useState(900000);
  const [age, setAge] = useState<'normal' | 'senior' | 'super'>('normal');
  const oldRegime = (i: number) => {
    const base = age === 'super' ? 500000 : age === 'senior' ? 300000 : 250000;
    let t = 0;
    const brackets = [[250000, 0.05], [500000, 0.2], [1000000, 0.3]];
    let prev = base;
    for (const [limit, r] of brackets) { if (i > prev) { t += (Math.min(i, limit) - prev) * r; prev = limit; } }
    if (i > 1000000) t += (i - 1000000) * 0.3;
    return t;
  };
  const newRegime = (i: number) => {
    let t = 0; const b = [[300000, 0.05], [700000, 0.1], [1000000, 0.15], [1200000, 0.2], [1500000, 0.3]];
    let prev = 0;
    for (const [limit, r] of b) { if (i > prev) { t += (Math.min(i, limit) - prev) * r; prev = limit; } }
    if (i > 1500000) t += (i - 1500000) * 0.3;
    if (i <= 700000) t = 0; // rebate 87A
    return t;
  };
  const o = oldRegime(inc); const n = newRegime(inc);
  const cess = (t: number) => t * 0.04;
  return (
    <div className="space-y-3">
      <Field label="Total Income (₹)" value={inc} onChange={(v) => setInc(+v || 0)} />
      <div className="flex gap-2">
        {(['normal', 'senior', 'super'] as const).map((a) => (
          <button key={a} onClick={() => setAge(a)} className={clsx('flex-1 rounded-xl border px-2 py-2 text-xs', age === a ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]')}>{a === 'normal' ? 'Individual' : a === 'senior' ? 'Senior (≥60)' : 'Super (≥80)'}</button>
        ))}
      </div>
      <Result rows={[
        { k: 'Old Regime Tax', v: rupee(o + cess(o)) },
        { k: 'New Regime Tax', v: rupee(n + cess(n)) },
        { k: 'Better option', v: (o + cess(o)) <= (n + cess(n)) ? 'OLD regime' : 'NEW regime', strong: true },
      ]} />
    </div>
  );
}

// ── TDS ───────────────────────────────────────────────────────────────────────
function TdsCalc() {
  const rates: Record<string, number> = { '194J (Professional)': 10, '192 (Salary)': 0, '194I (Rent>2.4L)': 10, '194C (Contract)': 2, '194A (Interest)': 10 };
  const [amt, setAmt] = useState(50000);
  const [sec, setSec] = useState('194J (Professional)');
  const tds = (amt * (rates[sec] || 0)) / 100;
  return (
    <div className="space-y-3">
      <Field label="Payment Amount (₹)" value={amt} onChange={(v) => setAmt(+v || 0)} />
      <label className="block"><span className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">Section</span>
        <select value={sec} onChange={(e) => setSec(e.target.value)} className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none">
          {Object.keys(rates).map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <Result rows={[{ k: `TDS @ ${rates[sec]}%`, v: rupee(tds) }, { k: 'Net Payable', v: rupee(amt - tds), strong: true }]} />
    </div>
  );
}

// ── Capital Gains ─────────────────────────────────────────────────────────────
function CapitalGainsCalc() {
  const [sale, setSale] = useState(12000000);
  const [indexed, setIndexed] = useState(4000000);
  const [invest, setInvest] = useState(6000000);
  const ltcg = sale - indexed;
  const exempt = ltcg * (invest / sale);
  const taxable = ltcg - exempt;
  return (
    <div className="space-y-3">
      <Field label="Sale Consideration (₹)" value={sale} onChange={(v) => setSale(+v || 0)} />
      <Field label="Indexed Cost (₹)" value={indexed} onChange={(v) => setIndexed(+v || 0)} />
      <Field label="Reinvested (New House) (₹)" value={invest} onChange={(v) => setInvest(+v || 0)} />
      <Result rows={[
        { k: 'LTCG', v: rupee(ltcg) },
        { k: 'Exempt u/s 54F (prop.)', v: rupee(exempt) },
        { k: 'Taxable LTCG', v: rupee(taxable), strong: true },
      ]} />
    </div>
  );
}

// ── Depreciation ──────────────────────────────────────────────────────────────
function DepCalc() {
  const [cost, setCost] = useState(100000);
  const [salv, setSalv] = useState(10000);
  const [life, setLife] = useState(10);
  const [rate, setRate] = useState(15);
  const [m, setM] = useState<'slm' | 'wdv'>('slm');
  const slm = (cost - salv) / life;
  const wdv = cost * (rate / 100);
  return (
    <div className="space-y-3">
      <Field label="Cost (₹)" value={cost} onChange={(v) => setCost(+v || 0)} />
      <Field label="Salvage (₹)" value={salv} onChange={(v) => setSalv(+v || 0)} />
      <Field label="Useful Life (yrs)" value={life} onChange={(v) => setLife(+v || 0)} />
      <Field label="WDV Rate (%)" value={rate} onChange={(v) => setRate(+v || 0)} suffix="%" />
      <div className="flex gap-2">
        {(['slm', 'wdv'] as const).map((k) => (
          <button key={k} onClick={() => setM(k)} className={clsx('flex-1 rounded-xl border px-3 py-2 text-sm', m === k ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]')}>{k.toUpperCase()}</button>
        ))}
      </div>
      <Result rows={[{ k: m === 'slm' ? 'Annual Depreciation (SLM)' : 'Year-1 Depreciation (WDV)', v: rupee(m === 'slm' ? slm : wdv), strong: true }]} />
    </div>
  );
}

// ── Ratio ─────────────────────────────────────────────────────────────────────
function RatioCalc() {
  const [ca, setCa] = useState(200000);
  const [inv, setInv] = useState(50000);
  const [cl, setCl] = useState(100000);
  const [tl, setTl] = useState(300000);
  const [eq, setEq] = useState(400000);
  const cur = ca / cl;
  const quick = (ca - inv) / cl;
  const de = tl / eq;
  return (
    <div className="space-y-3">
      <Field label="Current Assets" value={ca} onChange={(v) => setCa(+v || 0)} />
      <Field label="Inventory" value={inv} onChange={(v) => setInv(+v || 0)} />
      <Field label="Current Liabilities" value={cl} onChange={(v) => setCl(+v || 0)} />
      <Field label="Total Liabilities" value={tl} onChange={(v) => setTl(+v || 0)} />
      <Field label="Equity" value={eq} onChange={(v) => setEq(+v || 0)} />
      <Result rows={[{ k: 'Current Ratio', v: cur.toFixed(2) }, { k: 'Quick Ratio', v: quick.toFixed(2) }, { k: 'Debt-Equity', v: de.toFixed(2), strong: true }]} />
    </div>
  );
}

// ── Break-even ────────────────────────────────────────────────────────────────
function BreakEvenCalc() {
  const [fc, setFc] = useState(200000);
  const [price, setPrice] = useState(100);
  const [vc, setVc] = useState(60);
  const contrib = price - vc;
  const bep = fc / contrib;
  const mos = contrib / price;
  return (
    <div className="space-y-3">
      <Field label="Fixed Cost (₹)" value={fc} onChange={(v) => setFc(+v || 0)} />
      <Field label="Selling Price / unit" value={price} onChange={(v) => setPrice(+v || 0)} />
      <Field label="Variable Cost / unit" value={vc} onChange={(v) => setVc(+v || 0)} />
      <Result rows={[{ k: 'Contribution / unit', v: rupee(contrib) }, { k: 'Break-even (units)', v: bep.toFixed(0) }, { k: 'P/V Ratio', v: (mos * 100).toFixed(1) + '%', strong: true }]} />
    </div>
  );
}

// ── NPV ───────────────────────────────────────────────────────────────────────
function NpvCalc() {
  const [flows, setFlows] = useState('300000,300000,300000,300000,300000');
  const [rate, setRate] = useState(10);
  const [init, setInit] = useState(1000000);
  const npv = useMemo(() => {
    const arr = flows.split(',').map((x) => +x || 0);
    const r = rate / 100;
    return arr.reduce((a, c, i) => a + c / Math.pow(1 + r, i + 1), 0) - init;
  }, [flows, rate, init]);
  return (
    <div className="space-y-3">
      <Field label="Annual Cash Flows (comma sep.)" value={flows} onChange={setFlows} type="text" />
      <Field label="Discount Rate (%)" value={rate} onChange={(v) => setRate(+v || 0)} suffix="%" />
      <Field label="Initial Outlay (₹)" value={init} onChange={(v) => setInit(+v || 0)} />
      <Result rows={[{ k: 'Net Present Value', v: rupee(Math.round(npv)), strong: true }]} />
    </div>
  );
}

// ── IRR ───────────────────────────────────────────────────────────────────────
function IrrCalc() {
  const [flows, setFlows] = useState('-1000000,300000,300000,300000,400000');
  const irr = useMemo(() => {
    const arr = flows.split(',').map((x) => +x || 0);
    const npvAt = (r: number) => arr.reduce((a, c, i) => a + c / Math.pow(1 + r, i), 0);
    let lo = -0.9, hi = 5;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (npvAt(mid) > 0) lo = mid; else hi = mid;
    }
    return ((lo + hi) / 2) * 100;
  }, [flows]);
  return (
    <div className="space-y-3">
      <Field label="Cash Flows incl. initial (comma sep.)" value={flows} onChange={setFlows} type="text" />
      <Result rows={[{ k: 'Internal Rate of Return', v: irr.toFixed(2) + '%', strong: true }]} />
    </div>
  );
}

// ── Compound ──────────────────────────────────────────────────────────────────
function CompoundCalc() {
  const [p, setP] = useState(100000);
  const [r, setR] = useState(8);
  const [y, setY] = useState(5);
  const [n, setN] = useState(1);
  const fv = p * Math.pow(1 + r / 100 / n, y * n);
  return (
    <div className="space-y-3">
      <Field label="Principal (₹)" value={p} onChange={(v) => setP(+v || 0)} />
      <Field label="Rate (% p.a.)" value={r} onChange={(v) => setR(+v || 0)} suffix="%" />
      <Field label="Years" value={y} onChange={(v) => setY(+v || 0)} />
      <Field label="Compounding / yr" value={n} onChange={(v) => setN(+v || 0)} />
      <Result rows={[{ k: 'Future Value', v: rupee(Math.round(fv)), strong: true }]} />
    </div>
  );
}

// ── TVM ───────────────────────────────────────────────────────────────────────
function TvmCalc() {
  const [pv, setPv] = useState(100000);
  const [r, setR] = useState(10);
  const [n, setN] = useState(3);
  const fv = pv * Math.pow(1 + r / 100, n);
  return (
    <div className="space-y-3">
      <Field label="Present Value (₹)" value={pv} onChange={(v) => setPv(+v || 0)} />
      <Field label="Rate (% p.a.)" value={r} onChange={(v) => setR(+v || 0)} suffix="%" />
      <Field label="Years" value={n} onChange={(v) => setN(+v || 0)} />
      <Result rows={[{ k: 'Future Value', v: rupee(Math.round(fv)) }, { k: 'Interest Earned', v: rupee(Math.round(fv - pv)), strong: true }]} />
    </div>
  );
}

// ── Journal ───────────────────────────────────────────────────────────────────
function JournalCalc() {
  const [rows, setRows] = useState<{ acc: string; dc: 'Dr' | 'Cr'; amt: number }[]>([{ acc: 'Cash A/c', dc: 'Dr', amt: 50000 }, { acc: 'Capital A/c', dc: 'Cr', amt: 50000 }]);
  const [acc, setAcc] = useState(''); const [dc, setDc] = useState<'Dr' | 'Cr'>('Dr'); const [amt, setAmt] = useState(0);
  const dr = rows.filter((r) => r.dc === 'Dr').reduce((a, r) => a + r.amt, 0);
  const cr = rows.filter((r) => r.dc === 'Cr').reduce((a, r) => a + r.amt, 0);
  return (
    <div className="space-y-3">
      <div className="space-y-1">
        {rows.map((r, i) => (
          <div key={i} className="flex justify-between rounded-lg bg-white/5 px-3 py-1.5 text-sm"><span>{r.acc}</span><span className={r.dc === 'Dr' ? 'text-[var(--accent)]' : 'text-[var(--accent2)]'}>{r.dc} {rupee(r.amt)}</span></div>
        ))}
      </div>
      <div className="flex gap-2">
        <input value={acc} onChange={(e) => setAcc(e.target.value)} placeholder="Account" className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none" />
        <select value={dc} onChange={(e) => setDc(e.target.value as any)} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-2 text-sm"><option>Dr</option><option>Cr</option></select>
        <input type="number" value={amt} onChange={(e) => setAmt(+e.target.value || 0)} placeholder="Amt" className="w-24 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none" />
        <Button size="sm" onClick={() => { if (acc) { setRows([...rows, { acc, dc, amt }]); setAcc(''); setAmt(0); } }}>Add</Button>
      </div>
      <Result rows={[{ k: 'Total Debit', v: rupee(dr) }, { k: 'Total Credit', v: rupee(cr) }, { k: 'Balanced', v: dr === cr ? '✓ Yes' : '✗ No', strong: true }]} />
    </div>
  );
}

// ── Trial Balance ─────────────────────────────────────────────────────────────
function TrialBalanceCalc() {
  const [rows, setRows] = useState<{ acc: string; dr: number; cr: number }[]>([{ acc: 'Cash', dr: 80000, cr: 0 }, { acc: 'Sales', dr: 0, cr: 120000 }, { acc: 'Capital', dr: 0, cr: 80000 }]);
  const [acc, setAcc] = useState(''); const [dr, setDr] = useState(0); const [cr, setCr] = useState(0);
  const tdr = rows.reduce((a, r) => a + r.dr, 0); const tcr = rows.reduce((a, r) => a + r.cr, 0);
  return (
    <div className="space-y-3">
      <table className="w-full text-sm">
        <thead className="text-[11px] text-[var(--text-muted)]"><tr><th className="text-left">Account</th><th>Debit</th><th>Credit</th></tr></thead>
        <tbody>
          {rows.map((r, i) => <tr key={i} className="border-t border-white/5"><td className="py-1">{r.acc}</td><td className="text-center">{r.dr || ''}</td><td className="text-center">{r.cr || ''}</td></tr>)}
        </tbody>
      </table>
      <div className="flex gap-2">
        <input value={acc} onChange={(e) => setAcc(e.target.value)} placeholder="Account" className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm outline-none" />
        <input type="number" value={dr} onChange={(e) => setDr(+e.target.value || 0)} placeholder="Dr" className="w-20 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-2 py-2 text-sm outline-none" />
        <input type="number" value={cr} onChange={(e) => setCr(+e.target.value || 0)} placeholder="Cr" className="w-20 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-2 py-2 text-sm outline-none" />
        <Button size="sm" onClick={() => { if (acc) { setRows([...rows, { acc, dr, cr }]); setAcc(''); setDr(0); setCr(0); } }}>Add</Button>
      </div>
      <Result rows={[{ k: 'Total Debit', v: rupee(tdr) }, { k: 'Total Credit', v: rupee(tcr) }, { k: 'Balanced', v: tdr === tcr ? '✓ Yes' : '✗ Imbalance', strong: true }]} />
    </div>
  );
}

// ── Balance Sheet ─────────────────────────────────────────────────────────────
function BalanceSheetCalc() {
  const [share, setShare] = useState(500000);
  const [res, setRes] = useState(100000);
  const [loan, setLoan] = useState(200000);
  const [fa, setFa] = useState(600000);
  const [ca, setCa] = useState(200000);
  const [cl, setCl] = useState(100000);
  const eqLiab = share + res + loan + cl;
  const assets = fa + ca;
  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <Field label="Share Capital" value={share} onChange={(v) => setShare(+v || 0)} />
        <Field label="Reserves" value={res} onChange={(v) => setRes(+v || 0)} />
        <Field label="Long-term Loan" value={loan} onChange={(v) => setLoan(+v || 0)} />
        <Field label="Current Liabilities" value={cl} onChange={(v) => setCl(+v || 0)} />
        <Field label="Fixed Assets" value={fa} onChange={(v) => setFa(+v || 0)} />
        <Field label="Current Assets" value={ca} onChange={(v) => setCa(+v || 0)} />
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-white/5 p-3"><div className="mb-1 text-xs font-bold text-[var(--accent2)]">EQUITY & LIABILITIES</div><div className="flex justify-between"><span>Share Capital</span><span>{rupee(share)}</span></div><div className="flex justify-between"><span>Reserves</span><span>{rupee(res)}</span></div><div className="flex justify-between"><span>Loan</span><span>{rupee(loan)}</span></div><div className="flex justify-between"><span>Curr. Liab.</span><span>{rupee(cl)}</span></div><div className="mt-1 flex justify-between border-t border-white/10 pt-1 font-bold"><span>Total</span><span>{rupee(eqLiab)}</span></div></div>
        <div className="rounded-xl bg-white/5 p-3"><div className="mb-1 text-xs font-bold text-[var(--accent)]">ASSETS</div><div className="flex justify-between"><span>Fixed Assets</span><span>{rupee(fa)}</span></div><div className="flex justify-between"><span>Current Assets</span><span>{rupee(ca)}</span></div><div className="mt-1 flex justify-between border-t border-white/10 pt-1 font-bold"><span>Total</span><span>{rupee(assets)}</span></div></div>
      </div>
      <Result rows={[{ k: 'Balanced', v: eqLiab === assets ? '✓ Yes' : '✗ No', strong: true }]} />
    </div>
  );
}

// ── Cash Flow ─────────────────────────────────────────────────────────────────
function CashFlowCalc() {
  const [op, setOp] = useState(300000);
  const [wc, setWc] = useState(-20000);
  const [capex, setCapex] = useState(-150000);
  const [borrow, setBorrow] = useState(100000);
  const net = op + wc + capex + borrow;
  return (
    <div className="space-y-3">
      <Field label="Operating Profit" value={op} onChange={(v) => setOp(+v || 0)} />
      <Field label="Working Capital Change" value={wc} onChange={(v) => setWc(+v || 0)} />
      <Field label="CAPEX (Investing)" value={capex} onChange={(v) => setCapex(+v || 0)} />
      <Field label="Borrowings (Financing)" value={borrow} onChange={(v) => setBorrow(+v || 0)} />
      <Result rows={[{ k: 'Net Cash Flow', v: rupee(net), strong: true }]} />
    </div>
  );
}

// ── Audit Checklist (SA-based) ────────────────────────────────────────────────
function AuditChecklist() {
  const items = ['SA 210 — Terms of Engagement', 'SA 300 — Planning', 'SA 315 — Risk Assessment', 'SA 330 — Responses to Risk', 'SA 500 — Audit Evidence', 'SA 510 — Initial Engagements', 'SA 700 — Opinion', 'SA 701 — Key Audit Matters'];
  const [done, setDone] = useState<Record<number, boolean>>({});
  return (
    <div className="space-y-2">
      {items.map((it, i) => (
        <button key={i} onClick={() => setDone({ ...done, [i]: !done[i] })} className={clsx('flex w-full items-center gap-2 rounded-xl border p-2.5 text-left text-sm', done[i] ? 'border-[var(--accent2)] bg-[var(--accent2-soft)]' : 'border-[var(--border-subtle)]')}>
          <Icon name={done[i] ? 'CheckCircle2' : 'Circle'} size={16} className={done[i] ? 'text-[var(--accent2)]' : 'text-[var(--text-muted)]'} />
          <span className="text-[var(--text-secondary)]">{it}</span>
        </button>
      ))}
      <Result rows={[{ k: 'Completed', v: `${Object.values(done).filter(Boolean).length}/${items.length}`, strong: true }]} />
    </div>
  );
}

// ── SA Reference ──────────────────────────────────────────────────────────────
function SaReference() {
  const sas = [
    ['SA 200', 'Overall Objectives of the Independent Auditor'], ['SA 210', 'Agreeing the Terms of Engagement'], ['SA 220', 'Quality Control for an Audit'],
    ['SA 240', 'Fraud and Error'], ['SA 250', 'Laws and Regulations'], ['SA 260', 'Communication with TCWG'], ['SA 300', 'Planning an Audit'],
    ['SA 315', 'Risk Assessment'], ['SA 330', 'Responses to Assessed Risks'], ['SA 500', 'Audit Evidence'], ['SA 501', 'Specific Items Evidence'],
    ['SA 510', 'Initial Engagements — Opening Balances'], ['SA 520', 'Analytical Procedures'], ['SA 530', 'Audit Sampling'], ['SA 540', 'Accounting Estimates'],
    ['SA 550', 'Related Parties'], ['SA 560', 'Subsequent Events'], ['SA 570', 'Going Concern'], ['SA 580', 'Written Representations'],
    ['SA 600', 'Group Audits'], ['SA 610', 'Using Internal Auditors'], ['SA 620', 'Auditor’s Expert'], ['SA 700', 'Forming an Opinion'], ['SA 701', 'Key Audit Matters'],
    ['SA 705', 'Modifications to Opinion'], ['SA 706', 'Emphasis of Matter'], ['SA 710', 'Comparatives'], ['SA 720', 'Other Information'],
  ];
  return (
    <div className="grid gap-1.5 sm:grid-cols-2">
      {sas.map(([n, t]) => (
        <div key={n} className="flex items-center gap-2 rounded-lg bg-white/5 p-2 text-sm"><Badge tone="teal">{n}</Badge><span className="text-[var(--text-secondary)]">{t}</span></div>
      ))}
    </div>
  );
}
