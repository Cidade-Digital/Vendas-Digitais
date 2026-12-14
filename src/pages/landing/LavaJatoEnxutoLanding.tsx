import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Car, Droplets, Timer, QrCode, DoorOpen, Sparkles, Printer, Calculator, TrendingUp,
  AlertTriangle, CheckCircle2, FileSignature, Landmark, ListChecks, Rocket, ShieldCheck, ArrowRight,
} from "lucide-react";
import { Section, Kpi, BarChart, k, pct, anos, r0 } from "../../components/estudo/EstudoUI";
import {
  BASE_ENXUTO, PremissasEnxuto, INVESTIMENTO_ENXUTO, CAPITAL_DISPONIVEL, PRAZO_LOCACAO_MESES,
  custosFixosEnxuto, fixosEnxuto, indicadoresEnxuto, projecaoEnxuto, ano1Enxuto, cenarioEnxuto,
  compromissoLocacao,
} from "../../data/lavaJatoEnxutoModel";
import { CENARIOS, indicadores as indicadoresPlano1, PREMISSAS_BASE, aliquotaEfetiva } from "../../data/lavaJatoModel";

const tirTxt = (t: number | null) => (t === null || t > 1 ? "acima de 100%" : pct(t));
const mesTxt = (m: number | null) => (m === null ? "após o 1º ano" : `${m}º mês`);

/* ------------------------------ Hero ------------------------------ */
function Hero() {
  const i = useMemo(() => indicadoresEnxuto(BASE_ENXUTO), []);
  return (
    <section className="bg-gradient-to-br from-teal-900 via-teal-800 to-sky-800 text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
          <Sparkles className="h-3.5 w-3.5" /> Plano 2 · versão enxuta · dez/2026
        </span>
        <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
          Lava-jato automático no posto com só R$ 25 mil: lavagem externa nas escovas e limpeza interna seguida da lavagem.
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-teal-50">
          Dois produtos, sem funcionário e aberto 24h com pagamento antecipado. Como R$ 25 mil não compram o pórtico de lavagem,
          o equipamento é <strong>locado</strong> e o posto entra como parceiro com o espaço.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row print:hidden">
          <a href="#simulador" className="rounded-xl bg-white px-6 py-4 text-center font-bold text-teal-900 shadow-lg hover:bg-teal-50">Simular com meus números</a>
          <a href="#risco" className="rounded-xl border border-white/40 px-6 py-4 text-center font-semibold hover:bg-white/10">Onde está o risco</a>
          <button onClick={() => window.print()} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-4 font-semibold hover:bg-white/10">
            <Printer className="h-4 w-4" /> Imprimir / salvar PDF
          </button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 text-slate-900 md:grid-cols-4">
          <Kpi label="Capital necessário" value={r0(CAPITAL_DISPONIVEL)} sub="inclui caução e capital de giro" />
          <Kpi label="Faturamento maduro" value={`${k(i.maduro.receitaTotal)}/mês`} sub="a partir do 2º ano" />
          <Kpi label="EBITDA maduro" value={`${k(i.maduro.ebitda)}/mês`} sub={`margem ${pct(i.margemEbitda)} · após o pró-labore`} />
          <Kpi label="Os R$ 25 mil voltam no" value={mesTxt(i.mesPayback)} sub={`caixa mínimo no ano 1: ${r0(i.caixaMinimo)}`} />
        </div>
        <p className="mt-4 text-xs text-teal-100">
          Cenário base. A mensalidade da locação ({r0(BASE_ENXUTO.aluguelEquipamento)}) é estimativa: confirme com cotações reais.{" "}
          <Link to="/lp/lava-jato-self-service" className="underline print:hidden">Ver o Plano 1 completo (com lavanderia e conveniência)</Link>.
        </p>
      </div>
    </section>
  );
}

/* --------------------------- Estratégia --------------------------- */
function Estrategia() {
  const p1 = useMemo(() => indicadoresPlano1(PREMISSAS_BASE), []);
  const p2 = useMemo(() => indicadoresEnxuto(BASE_ENXUTO), []);
  const linhas: [string, string, string][] = [
    ["Serviços", "Lavagem automática, box interno, lavanderia e conveniência", "Lavagem automática e box interno com lavagem inclusa"],
    ["Pórtico de lavagem", "Comprado (≈ R$ 290 mil)", `Locado (≈ ${r0(BASE_ENXUTO.aluguelEquipamento)}/mês, manutenção inclusa)`],
    ["Capital próprio", k(p1.investimento), r0(CAPITAL_DISPONIVEL)],
    ["Faturamento maduro/mês", r0(p1.maduro.receitaTotal), r0(p2.maduro.receitaTotal)],
    ["EBITDA maduro/mês", r0(p1.maduro.ebitda), r0(p2.maduro.ebitda)],
    ["Recuperação do capital", anos(p1.payback), mesTxt(p2.mesPayback)],
    ["Onde fica o risco", "No capital investido", `No contrato de locação (${PRAZO_LOCACAO_MESES} meses ≈ ${k(compromissoLocacao(BASE_ENXUTO))})`],
  ];
  return (
    <Section id="estrategia" eyebrow="1 · A estratégia" title="R$ 25 mil não compram o pórtico, então ele é alugado"
      intro="Um pórtico automático de escovas novo custa entre R$ 180 mil e R$ 350 mil, e um seminovo, de R$ 100 mil a R$ 150 mil. Com R$ 25 mil, o caminho é locar o equipamento (fabricantes e locadoras oferecem mensalidade com instalação e manutenção) e usar a área de lavagem e o separador água-óleo que o posto já tem.">
      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr><th className="px-4 py-3" /><th className="px-4 py-3">Plano 1 · completo</th><th className="px-4 py-3 text-teal-800">Plano 2 · enxuto (este)</th></tr>
          </thead>
          <tbody>
            {linhas.map(([a, b, c]) => (
              <tr key={a} className="border-t border-slate-100">
                <td className="px-4 py-2 font-semibold text-slate-700">{a}</td>
                <td className="px-4 py-2 text-slate-600">{b}</td>
                <td className="px-4 py-2 font-medium text-slate-900">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {[
          { t: "Posto parceiro", d: "Já tem área de lavagem, drenagem, separador água-óleo licenciado, iluminação e fluxo de carros. Ele cede o espaço por aluguel fixo ou % do faturamento." },
          { t: "Locadora do pórtico", d: "Instala, faz a manutenção e troca peças. Você paga a mensalidade e cuida da operação, dos químicos e do caixa." },
          { t: "Você (o operador)", d: "Sem funcionário: 2 visitas por dia para limpar, repor produtos e conferir o caixa. O atendimento é pelo app e pelo interfone remoto." },
        ].map((x) => (
          <div key={x.t} className="rounded-2xl bg-teal-900 p-5 text-white">
            <p className="font-bold">{x.t}</p>
            <p className="mt-1 text-sm text-teal-50">{x.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* --------------------------- Produtos --------------------------- */
function Produtos() {
  return (
    <Section id="produtos" tone="slate" eyebrow="2 · Os dois produtos" title="Lavagem externa automática e limpeza interna com lavagem inclusa">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Car className="h-8 w-8 text-teal-700" />
          <h3 className="mt-3 text-lg font-bold">Lavagem externa nas escovas</h3>
          <p className="mt-2 text-sm text-slate-600">O carro entra pelo canal-guia e o pórtico passa as escovas gigantes com água e espuma, enxágua e seca. Leva de 6 a 8 minutos, sem operador.</p>
          <p className="mt-4 rounded-lg bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-800">Simples R$ 35 · Completa com cera R$ 45 · ticket médio R$ {BASE_ENXUTO.ticketLavagem}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Timer className="h-8 w-8 text-teal-700" />
          <h3 className="mt-3 text-lg font-bold">Limpeza interna + lavagem externa</h3>
          <p className="mt-2 text-sm text-slate-600">O cliente aluga o box por 30 ou 60 minutos e limpa o interior com aspirador e ar comprimido. Ao terminar, o mesmo QR Code libera a lavagem externa automática, sem pagar de novo.</p>
          <p className="mt-4 rounded-lg bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-800">30 min R$ {BASE_ENXUTO.preco30} · 60 min R$ {BASE_ENXUTO.preco60} · lavagem externa inclusa</p>
        </div>
      </div>
      <ol className="mt-8 grid gap-3 md:grid-cols-4">
        {[
          { icon: QrCode, t: "Paga no celular", d: "PIX ou cartão pelo app/QR Code da placa na entrada, 24h." },
          { icon: DoorOpen, t: "Cancela abre", d: "O pagamento libera a cancela automaticamente." },
          { icon: Timer, t: "Box (opcional)", d: "Limpeza interna pelo tempo contratado, com aviso de fim pelo celular." },
          { icon: Droplets, t: "Lavagem externa", d: "O carro entra no pórtico e sai lavado e seco." },
        ].map(({ icon: Icon, t, d }, n) => (
          <li key={t} className="rounded-2xl bg-white p-4">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-teal-700 text-xs font-bold text-white">{n + 1}</span>
              <Icon className="h-5 w-5 text-teal-700" />
            </div>
            <p className="mt-2 font-semibold">{t}</p>
            <p className="mt-1 text-sm text-slate-600">{d}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* --------------------------- Investimento e custos --------------------------- */
function Investimento() {
  const fixos = custosFixosEnxuto(BASE_ENXUTO);
  return (
    <Section id="investimento" eyebrow="3 · Investimento e custos" title="Como os R$ 25 mil são usados"
      intro="Quase metade do dinheiro fica guardada: a caução da locação e o capital de giro, que bancam os primeiros meses até a clientela se formar.">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full text-sm">
            <tbody>
              {INVESTIMENTO_ENXUTO.map((i) => (
                <tr key={i.item} className="border-t border-slate-100 first:border-0">
                  <td className="px-4 py-2 text-slate-700">{i.item}{i.nota && <span className="block text-xs text-slate-400">{i.nota}</span>}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{r0(i.valor)}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-slate-300 bg-slate-50 font-extrabold"><td className="px-4 py-3">Total</td><td className="px-4 py-3 text-right tabular-nums">{r0(CAPITAL_DISPONIVEL)}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <p className="bg-slate-50 px-4 py-3 text-xs font-bold uppercase text-slate-500">Custos fixos mensais</p>
          <table className="w-full text-sm">
            <tbody>
              {fixos.map((c) => (
                <tr key={c.item} className="border-t border-slate-100">
                  <td className="px-4 py-2 text-slate-700">{c.item}{c.nota && <span className="block text-xs text-slate-400">{c.nota}</span>}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{r0(c.valor)}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-slate-300 bg-slate-50 font-extrabold"><td className="px-4 py-3">Total</td><td className="px-4 py-3 text-right tabular-nums">{r0(fixosEnxuto(BASE_ENXUTO))}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-600">
        Custos variáveis: <strong>R$ {BASE_ENXUTO.custoLavagem} por lavagem</strong> (água, químicos e energia), que vale também para a lavagem inclusa no box,{" "}
        <strong>R$ {BASE_ENXUTO.custoBox} por locação de box</strong> e <strong>{pct(BASE_ENXUTO.taxaMeios)}</strong> de taxa de cartão/PIX/app.
      </p>
    </Section>
  );
}

/* ------------------------------ Simulador ------------------------------ */
type Campo = { key: keyof PremissasEnxuto; label: string; min: number; max: number; step: number; fmt: (v: number) => string };
const CAMPOS: Campo[] = [
  { key: "lavagensDia", label: "Lavagens externas pagas por dia", min: 5, max: 80, step: 1, fmt: (v) => `${Math.round(v)}` },
  { key: "ticketLavagem", label: "Ticket médio da lavagem", min: 20, max: 60, step: 1, fmt: r0 },
  { key: "locacoesDia", label: "Locações de box por dia", min: 0, max: 25, step: 1, fmt: (v) => `${Math.round(v)}` },
  { key: "aluguelEquipamento", label: "Locação do pórtico (mês)", min: 2000, max: 12000, step: 250, fmt: r0 },
  { key: "aluguelEspaco", label: "Aluguel ao posto (mês)", min: 0, max: 6000, step: 250, fmt: r0 },
];

function Simulador() {
  const [p, setP] = useState<PremissasEnxuto>(BASE_ENXUTO);
  const i = useMemo(() => indicadoresEnxuto(p), [p]);
  const proj = useMemo(() => projecaoEnxuto(p), [p]);
  const meses = useMemo(() => ano1Enxuto(p), [p]);
  const m = i.maduro;
  const dre: [string, number, boolean?][] = [
    ["Lavagem externa", m.receitaLavagem],
    ["Box de limpeza interna", m.receitaBox],
    ["= Receita bruta", m.receitaTotal, true],
    ["(−) Simples Nacional", -m.impostos],
    ["(−) Custos variáveis (água, químicos, energia, taxas)", -m.custosVariaveis],
    ["(−) Custos fixos (inclui locação e pró-labore)", -m.custosFixos],
    ["= EBITDA (geração de caixa)", m.ebitda, true],
    ["(−) Depreciação", -m.depreciacao],
    ["= Lucro líquido", m.lucroLiquido, true],
  ];
  const linhasAno: [string, keyof (typeof proj)[number], boolean?][] = [
    ["Receita bruta", "receitaBruta"], ["(−) Simples Nacional", "impostos"], ["(−) Custos variáveis", "custosVariaveis"],
    ["(−) Custos fixos", "custosFixos"], ["= EBITDA", "ebitda", true], ["= Lucro líquido", "lucroLiquido", true],
    ["Saldo acumulado (após os R$ 25 mil)", "acumulado", true],
  ];
  const neg = new Set(["impostos", "custosVariaveis", "custosFixos"]);
  return (
    <Section id="simulador" tone="slate" eyebrow="4 · Simulador" title="Ajuste as premissas e veja se fecha a conta"
      intro="Resultado de um mês com a operação madura (a partir do 2º ano). O gráfico mostra o caixa da empresa mês a mês no 1º ano, começando com o capital de giro.">
      <div className="mb-4 flex flex-wrap gap-2 print:hidden">
        {Object.entries(CENARIOS).map(([key, c]) => (
          <button key={key} onClick={() => setP(cenarioEnxuto(BASE_ENXUTO, c.fator))}
            className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-700 hover:border-teal-700 hover:text-teal-800">
            Cenário {c.nome.toLowerCase()}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2 print:hidden">
          <p className="flex items-center gap-2 font-bold"><Calculator className="h-5 w-5 text-teal-700" /> Premissas</p>
          {CAMPOS.map((c) => (
            <label key={c.key} className="block">
              <span className="flex justify-between text-sm text-slate-600"><span>{c.label}</span><strong className="tabular-nums text-slate-900">{c.fmt(p[c.key])}</strong></span>
              <input type="range" min={c.min} max={c.max} step={c.step} value={p[c.key]}
                onChange={(e) => setP((s) => ({ ...s, [c.key]: Number(e.target.value) }))} className="mt-1 w-full accent-teal-700" />
            </label>
          ))}
        </div>
        <div className="lg:col-span-3">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            <Kpi label="EBITDA mensal" value={r0(m.ebitda)} sub={`margem ${pct(i.margemEbitda)}`} />
            <Kpi label="Ponto de equilíbrio" value={`${r0(i.pontoEquilibrio)}/mês`} sub={`≈ ${Math.ceil(i.pontoEquilibrioLavagens)} lavagens/dia no mix atual`} />
            <Kpi label="Os R$ 25 mil voltam no" value={mesTxt(i.mesPayback)} sub="soma do caixa gerado" />
            <Kpi label="Caixa mínimo no ano 1" value={r0(i.caixaMinimo)} sub={i.caixaMinimo < 0 ? "falta dinheiro: aporte extra" : "o capital de giro aguenta"} />
            <Kpi label="VPL @ 14% a.a. (5 anos)" value={k(i.vpl)} sub={`TIR ${tirTxt(i.tir)}`} />
            <Kpi label="Comprar pórtico seminovo" value={i.mesesParaComprarPortico ? `${Math.ceil(i.mesesParaComprarPortico)} meses` : "—"} sub="de lucro maduro para juntar R$ 150 mil" />
          </div>
          {i.caixaMinimo < 0 && (
            <p className="mt-3 flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-800">
              <AlertTriangle className="h-4 w-4 flex-none" /> Neste cenário o caixa fica negativo em {r0(-i.caixaMinimo)} no 1º ano: os R$ 25 mil não bastam sem carência na locação ou um aporte extra.
            </p>
          )}
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <tbody>
                {dre.map(([l, v, d]) => (
                  <tr key={l} className={`border-t border-slate-100 first:border-0 ${d ? "bg-slate-50 font-bold" : ""}`}>
                    <td className="px-4 py-2 text-slate-700">{l}</td>
                    <td className={`px-4 py-2 text-right tabular-nums ${v < 0 ? "text-slate-500" : ""}`}>{r0(v)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="bg-white">
          <BarChart titulo="Ano 1: saldo de caixa da empresa no fim de cada mês"
            dados={meses.map((x) => ({ rotulo: `M${x.m}`, valor: x.caixa, detalhe: `ocupação ${pct(x.util, 0)} · EBITDA do mês ${r0(x.ebitda)}` }))}
            nota={`Começa com ${r0(INVESTIMENTO_ENXUTO.find((x) => x.item.startsWith("Capital de giro"))!.valor)} de capital de giro. Se alguma barra ficar negativa, o dinheiro acaba antes de a clientela se formar.`} />
        </div>
        <div>
          <h3 className="flex items-center gap-2 font-bold"><TrendingUp className="h-5 w-5 text-teal-700" /> Projeção de 5 anos (R$)</h3>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[520px] text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr><th className="px-3 py-2 text-left" />{proj.map((a) => <th key={a.ano} className="px-3 py-2 text-right">Ano {a.ano}</th>)}</tr>
              </thead>
              <tbody>
                {linhasAno.map(([l, key, d]) => (
                  <tr key={key} className={`border-t border-slate-100 ${d ? "bg-slate-50 font-bold" : ""}`}>
                    <td className="px-3 py-2 text-slate-700">{l}</td>
                    {proj.map((a) => {
                      const v = (a[key] as number) * (neg.has(key) ? -1 : 1);
                      return <td key={a.ano} className={`whitespace-nowrap px-3 py-2 text-right tabular-nums ${v < 0 ? "text-rose-700" : ""}`}>{k(v)}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">Ano 1 com ocupação de {pct(p.rampaInicial, 0)} → {pct(p.rampaFinal, 0)}; +{pct(p.crescimentoVolume, 0)} de volume ao ano a partir do ano 3; reajuste de {pct(p.inflacao)} a.a. A caução e o giro voltam no ano 5.</p>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------ Cenários ------------------------------ */
function Cenarios() {
  const dados = Object.entries(CENARIOS).map(([key, c]) => ({ key, ...c, i: indicadoresEnxuto(cenarioEnxuto(BASE_ENXUTO, c.fator)) }));
  return (
    <Section eyebrow="5 · Cenários" title="Com pouco capital, o que importa é não ficar sem caixa"
      intro="Mesmos preços e custos, variando só o volume de lavagens e de locações de box.">
      <div className="grid gap-4 md:grid-cols-3">
        {dados.map(({ key, nome, descricao, i }) => {
          const ok = i.caixaMinimo >= 0;
          return (
            <div key={key} className={`rounded-2xl border p-5 ${key === "base" ? "border-teal-700 ring-2 ring-teal-700/20" : "border-slate-200"}`}>
              <p className="text-lg font-extrabold">{nome}</p>
              <p className="text-sm text-slate-500">{descricao}</p>
              <dl className="mt-4 space-y-1.5 text-sm">
                {[
                  ["Faturamento mensal", r0(i.maduro.receitaTotal)],
                  ["EBITDA mensal", r0(i.maduro.ebitda)],
                  ["Caixa mínimo no ano 1", r0(i.caixaMinimo)],
                  ["Os R$ 25 mil voltam no", mesTxt(i.mesPayback)],
                  ["VPL @ 14% (5 anos)", k(i.vpl)],
                ].map(([a, b]) => (
                  <div key={a} className="flex justify-between gap-2"><dt className="text-slate-600">{a}</dt><dd className="font-semibold tabular-nums">{b}</dd></div>
                ))}
              </dl>
              <p className={`mt-4 flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold ${ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
                {ok ? <CheckCircle2 className="h-4 w-4 flex-none" /> : <AlertTriangle className="h-4 w-4 flex-none" />}
                {ok ? "Os R$ 25 mil sustentam a fase inicial" : `Falta ${r0(-i.caixaMinimo)}: negocie carência ou reserve um aporte`}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ------------------------------ Risco do contrato ------------------------------ */
function Risco() {
  const clausulas = [
    "Carência de 2 a 3 meses na mensalidade (ou mensalidade reduzida na fase de rampa).",
    "Saída antecipada com multa limitada (ex.: 3 mensalidades), caso a demanda não se confirme.",
    "Manutenção com prazo de atendimento (ex.: 24 h) e desconto na mensalidade se o pórtico ficar parado.",
    "Opção de compra do equipamento, abatendo parte das mensalidades já pagas.",
    "Alternativa: mensalidade menor + valor por lavagem, dividindo o risco com a locadora.",
    "No posto: aluguel em % do faturamento nos primeiros 6 meses e contrato de pelo menos 3 anos, casado com a locação.",
  ];
  return (
    <Section id="risco" tone="slate" eyebrow="6 · Onde está o risco" title="O risco não é perder os R$ 25 mil, é o contrato de locação"
      intro={`Ao locar o pórtico, você assume uma mensalidade fixa por ${PRAZO_LOCACAO_MESES} meses. No cenário base isso soma cerca de ${k(compromissoLocacao(BASE_ENXUTO))}, devidos mesmo que o movimento seja fraco. Leia cada cláusula com um advogado antes de assinar.`}>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="flex items-center gap-2 font-bold"><FileSignature className="h-5 w-5 text-teal-700" /> Negocie no contrato</p>
          <ul className="mt-3 space-y-2">
            {clausulas.map((c) => <li key={c} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-teal-700" />{c}</li>)}
          </ul>
        </div>
        <div className="grid gap-3">
          {[
            { t: "Demanda abaixo do esperado", d: "Conte os carros do posto por 2 semanas antes de assinar. Abaixo de 15 lavagens/dia a operação não paga os custos fixos." },
            { t: "Dano a veículos", d: "Sensores do pórtico, regras de acessórios (antena, bagageiro), termo aceito no app e seguro de responsabilidade civil." },
            { t: "Vandalismo e uso indevido 24h", d: "Acesso só com pagamento identificado (CPF/placa), câmeras com gravação em nuvem e boa iluminação." },
            { t: "Equipamento parado", d: "Cláusula de manutenção com prazo e desconto por dia parado, mais alerta remoto de falha." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="flex items-center gap-2 font-semibold"><ShieldCheck className="h-5 w-5 text-teal-700" />{x.t}</p>
              <p className="mt-1 text-sm text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------ Contábil ------------------------------ */
function Contabil() {
  const rb = indicadoresEnxuto(BASE_ENXUTO).maduro.receitaTotal * 12;
  return (
    <Section id="contabil" eyebrow="7 · Contábil e tributário" title="Empresa simples, no Simples Nacional">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 p-5">
          <Landmark className="h-6 w-6 text-teal-700" />
          <p className="mt-2 font-bold">Formato</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>• O MEI não serve: o faturamento previsto ({k(rb)}/ano) passa do limite de R$ 81 mil.</li>
            <li>• Sociedade Limitada Unipessoal (ME) no <strong>Simples Nacional</strong>.</li>
            <li>• CNAE <strong>4520-0/05</strong> (lavagem de veículos), Anexo III, com alíquota efetiva ≈ {pct(aliquotaEfetiva(rb, "III"))} no ano maduro.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 p-5">
          <ListChecks className="h-6 w-6 text-teal-700" />
          <p className="mt-2 font-bold">Contabilização</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>• A locação do pórtico é <strong>despesa mensal</strong> e o equipamento não entra no imobilizado.</li>
            <li>• Caução: ativo (depósito em garantia), devolvida no fim do contrato.</li>
            <li>• Imobilizado pequeno (cancela, box, adequações), depreciado em 5 anos.</li>
            <li>• Receitas separadas por serviço: lavagem e box.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 p-5">
          <ListChecks className="h-6 w-6 text-teal-700" />
          <p className="mt-2 font-bold">Obrigações</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>• DAS mensal, DEFIS anual e NFS-e emitida automaticamente pelo app a cada pagamento.</li>
            <li>• Conciliação semanal: app × maquininha/PIX × banco.</li>
            <li>• Contrato com o posto e com a locadora guardados na contabilidade.</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------ Crescimento e passos ------------------------------ */
function Crescimento() {
  const i = indicadoresEnxuto(BASE_ENXUTO);
  const fases = [
    { t: "Fase 1 · meses 1–12", d: "Lavagem automática locada + 1 box. Foco em formar clientela e manter o caixa positivo." },
    { t: "Fase 2 · ano 2", d: "Com o caixa sobrando, segundo box de limpeza interna (≈ R$ 2.500) e planos mensais de lavagem para motoristas de app." },
    { t: "Fase 3 · após ~" + Math.ceil(i.mesesParaComprarPortico ?? 0) + " meses maduros", d: `Juntar R$ 150 mil e comprar o pórtico (seminovo ou pela opção de compra), eliminando a locação de ${r0(BASE_ENXUTO.aluguelEquipamento)}/mês.` },
    { t: "Fase 4", d: "Lavanderia self-service e conveniência: chegar ao Plano 1 completo, pago com o lucro da operação." },
  ];
  const passos = [
    "Contar carros no posto por 2 semanas (dia útil, fim de semana e após as 22h).",
    "Negociar com o posto: espaço, uso do separador água-óleo, medidores e acesso 24h.",
    "Cotar a locação com 3 fornecedores de pórtico e comparar mensalidade, manutenção e opção de compra.",
    "Abrir a ME no Simples e tirar o alvará (com o licenciamento ambiental do posto).",
    "Instalar a cancela com QR/PIX, as câmeras e o box; testar por uma semana.",
    "Inaugurar com promoção para quem abastece no posto e planos mensais de lavagem.",
  ];
  return (
    <Section id="crescimento" tone="slate" eyebrow="8 · Começar e crescer" title="Começa pequeno e cresce com o próprio lucro">
      <div className="grid gap-3 md:grid-cols-4">
        {fases.map((f) => (
          <div key={f.t} className="rounded-2xl border border-slate-200 bg-white p-5">
            <Rocket className="h-5 w-5 text-teal-700" />
            <p className="mt-2 font-bold">{f.t}</p>
            <p className="mt-1 text-sm text-slate-600">{f.d}</p>
          </div>
        ))}
      </div>
      <h3 className="mt-10 font-bold">Passo a passo para começar (≈ 2 a 3 meses)</h3>
      <ol className="mt-3 grid gap-3 md:grid-cols-2">
        {passos.map((p, n) => (
          <li key={p} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
            <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-teal-700 text-xs font-bold text-white">{n + 1}</span>{p}
          </li>
        ))}
      </ol>
      <div className="mt-8 rounded-2xl bg-emerald-50 p-5 text-sm text-emerald-900">
        <strong>Conclusão:</strong> com R$ 25 mil o negócio é viável só porque o pórtico é locado. No cenário base o capital volta no {mesTxt(i.mesPayback)} e a
        operação madura gera cerca de {r0(i.maduro.ebitda)} por mês, já pagando o seu pró-labore. A margem de segurança, porém, é pequena: o caixa chega a{" "}
        {r0(i.caixaMinimo)} no pior mês, e com 30% menos movimento o dinheiro acaba no 1º ano. Antes de assinar, confirme a demanda no posto e negocie carência
        e saída antecipada no contrato de locação.
      </div>
      <Link to="/lp/lava-jato-self-service" className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline print:hidden">
        Ver o Plano 1 completo (com lavanderia e conveniência) <ArrowRight className="h-4 w-4" />
      </Link>
    </Section>
  );
}

/* ------------------------------ Página ------------------------------ */
export default function LavaJatoEnxutoLanding() {
  useEffect(() => { document.title = "Lava-jato com R$ 25 mil · Plano de negócio"; }, []);
  return (
    <div className="bg-white text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <span className="flex items-center gap-2 font-extrabold text-teal-900"><Droplets className="h-5 w-5" /> Lava-Jato com R$ 25 mil</span>
          <nav className="hidden gap-5 text-sm font-medium text-slate-600 md:flex">
            <a href="#estrategia" className="hover:text-teal-800">Estratégia</a>
            <a href="#investimento" className="hover:text-teal-800">Investimento</a>
            <a href="#simulador" className="hover:text-teal-800">Simulador</a>
            <a href="#risco" className="hover:text-teal-800">Risco</a>
            <a href="#crescimento" className="hover:text-teal-800">Crescer</a>
            <Link to="/lp/lava-jato-self-service" className="text-teal-800 hover:underline">Plano 1</Link>
          </nav>
        </div>
      </header>
      <Hero />
      <Estrategia />
      <Produtos />
      <Investimento />
      <Simulador />
      <Cenarios />
      <Risco />
      <Contabil />
      <Crescimento />
      <footer className="bg-teal-950 py-8 text-center text-xs text-teal-100">
        Instituto Hernandes · Estudo de viabilidade com premissas estimadas, não é recomendação de investimento. Valide os números com fornecedores, com o posto e com seu contador.
      </footer>
    </div>
  );
}
