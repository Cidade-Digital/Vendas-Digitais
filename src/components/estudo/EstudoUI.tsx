import { useState, type ReactNode } from "react";
import { brl } from "../../lib/format";

/* Peças comuns das páginas de estudo de viabilidade. */

/* ------------------------------ helpers ------------------------------ */
export const k = (v: number) => {
  const a = Math.abs(v);
  const s = a >= 1_000_000 ? `${(a / 1_000_000).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} mi` : `${Math.round(a / 1000).toLocaleString("pt-BR")} mil`;
  return `${v < 0 ? "−" : ""}R$ ${s}`;
};
export const pct = (v: number, d = 1) => `${(v * 100).toLocaleString("pt-BR", { maximumFractionDigits: d, minimumFractionDigits: d })}%`;
export const anos = (v: number | null) => (v === null ? "> 5 anos" : `${v.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} anos`);
export const r0 = (v: number) => brl(Math.round(v)).replace(/,00$/, "");

export function Section({ id, eyebrow, title, intro, children, tone = "white" }: {
  id?: string; eyebrow: string; title: string; intro?: string; children: ReactNode; tone?: "white" | "slate";
}) {
  return (
    <section id={id} className={`${tone === "slate" ? "bg-slate-50" : "bg-white"} py-16 print:py-6 print:break-inside-avoid-page`}>
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-widest text-sky-700">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">{title}</h2>
        {intro && <p className="mt-3 max-w-3xl text-slate-600">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export function Kpi({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-slate-500">{sub}</p>}
    </div>
  );
}


export function BarChart({ titulo, dados, nota }: { titulo: string; dados: { rotulo: string; valor: number; detalhe: string }[]; nota: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...dados.map((d) => Math.abs(d.valor)), 1);
  const temNeg = dados.some((d) => d.valor < 0);
  const temPos = dados.some((d) => d.valor > 0);
  const H = 180;
  const zero = temNeg && temPos ? H / 2 : temNeg ? 0 : H;
  const escala = (temNeg && temPos ? H / 2 : H) / max;
  return (
    <figure className="rounded-2xl border border-slate-200 p-5">
      <figcaption className="text-sm font-bold text-slate-900">{titulo}</figcaption>
      <div className="mt-1 flex gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-sky-700" /> positivo</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-rose-400" /> negativo</span>
      </div>
      <div className="relative mt-4" style={{ height: H }} onMouseLeave={() => setHover(null)}>
        <div className="absolute inset-x-0 border-t border-slate-300" style={{ top: zero }} />
        <div className="absolute inset-0 flex items-stretch gap-[2px]">
          {dados.map((d, n) => {
            const h = Math.max(Math.abs(d.valor) * escala, 1);
            return (
              <div key={d.rotulo} className="relative flex-1 cursor-default" onMouseEnter={() => setHover(n)}>
                <div className={`absolute inset-x-[15%] ${d.valor >= 0 ? "rounded-t bg-sky-700" : "rounded-b bg-rose-400"} ${hover === n ? "opacity-80" : ""}`}
                  style={d.valor >= 0 ? { bottom: H - zero, height: h } : { top: zero, height: h }} />
              </div>
            );
          })}
        </div>
        {hover !== null && (
          <div className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-lg"
            style={{ left: `${((hover + 0.5) / dados.length) * 100}%`, top: 0 }}>
            <p className="font-bold">{dados[hover].rotulo}</p>
            <p className="tabular-nums">{r0(dados[hover].valor)}</p>
            <p className="text-slate-300">{dados[hover].detalhe}</p>
          </div>
        )}
      </div>
      <div className="mt-2 flex gap-[2px] text-center text-[11px] text-slate-500">
        {dados.map((d) => <span key={d.rotulo} className="flex-1 truncate">{d.rotulo}</span>)}
      </div>
      <p className="mt-3 text-xs text-slate-500">{nota}</p>
    </figure>
  );
}

