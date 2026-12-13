import { Fragment, useMemo, useState, type ReactNode } from "react";
import {
  Car, Droplets, Shirt, Coffee, Clock, QrCode, DoorOpen, Sparkles, ShieldCheck,
  TrendingUp, Calculator, FileText, Users, MapPin, AlertTriangle, CheckCircle2,
  Printer, Recycle, Timer, Landmark, ListChecks, CalendarRange,
} from "lucide-react";
import { brl } from "../../lib/format";
import {
  PREMISSAS_BASE, CENARIOS, INVESTIMENTO, CUSTOS_FIXOS, Premissas,
  indicadores, projecao, ano1, aplicarCenario, totalInvestimentoFixo,
  capitalDeGiro, reservaContingencia, custosFixosMes, aliquotaEfetiva,
} from "../../data/lavaJatoModel";

/* ------------------------------ helpers ------------------------------ */
const k = (v: number) => {
  const a = Math.abs(v);
  const s = a >= 1_000_000 ? `${(a / 1_000_000).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} mi` : `${Math.round(a / 1000).toLocaleString("pt-BR")} mil`;
  return `${v < 0 ? "−" : ""}R$ ${s}`;
};
const pct = (v: number, d = 1) => `${(v * 100).toLocaleString("pt-BR", { maximumFractionDigits: d, minimumFractionDigits: d })}%`;
const anos = (v: number | null) => (v === null ? "> 5 anos" : `${v.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} anos`);
const r0 = (v: number) => brl(Math.round(v)).replace(/,00$/, "");

function Section({ id, eyebrow, title, intro, children, tone = "white" }: {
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

function Kpi({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-slate-500">{sub}</p>}
    </div>
  );
}

/* ------------------------------ Hero ------------------------------ */
function Hero() {
  const i = useMemo(() => indicadores(PREMISSAS_BASE), []);
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-900 via-sky-800 to-cyan-700 text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
          <Sparkles className="h-3.5 w-3.5" /> Estudo de viabilidade · dez/2026
        </span>
        <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
          Lava-jato self-service 24h no posto de combustível: sem funcionário, com lavanderia e café enquanto o carro fica limpo.
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-sky-100">
          Plano de negócio completo (investimento, DRE, fluxo de caixa, tributação e contabilidade) para um espaço anexo ao posto que
          fecha às 22h, mas segue faturando a madrugada inteira com acesso pré-pago.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row print:hidden">
          <a href="#simulador" className="rounded-xl bg-white px-6 py-4 text-center font-bold text-sky-900 shadow-lg hover:bg-sky-50">
            Simular com meus números
          </a>
          <a href="#dicas" className="rounded-xl border border-white/40 px-6 py-4 text-center font-semibold hover:bg-white/10">
            Dicas para começar
          </a>
          <button onClick={() => window.print()} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-4 font-semibold hover:bg-white/10">
            <Printer className="h-4 w-4" /> Imprimir / salvar PDF
          </button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 text-slate-900 md:grid-cols-4">
          <Kpi label="Investimento total" value={k(i.investimento)} sub="inclui capital de giro" />
          <Kpi label="Faturamento maduro" value={`${k(i.maduro.receitaTotal)}/mês`} sub="a partir do 2º ano" />
          <Kpi label="EBITDA maduro" value={`${k(i.maduro.ebitda)}/mês`} sub={`margem ${pct(i.margemEbitda)}`} />
          <Kpi label="Payback · TIR (5 anos)" value={anos(i.payback)} sub={`TIR ${i.tir === null ? "n/d" : pct(i.tir)} a.a.`} />
        </div>
        <p className="mt-4 text-xs text-sky-200">Cenário base. Valores estimados: valide com orçamentos de fornecedores, o dono do posto e seu contador.</p>
      </div>
    </section>
  );
}

/* --------------------------- Modelo de negócio --------------------------- */
const SERVICOS = [
  { icon: Car, titulo: "Lavagem externa automática", texto: "O carro entra por um canal-guia e o pórtico de escovas gigantes cobre a lataria com água e espuma, enxágua e seca. Cerca de 6 a 8 minutos, sem ninguém para operar.", preco: "R$ 35 (simples) · R$ 45–50 (com cera e secagem)" },
  { icon: Timer, titulo: "Box de limpeza interna", texto: "Aluguel do box por 30 ou 60 minutos com aspirador, extratora de bancos e ar comprimido. Quem aluga o box ganha a lavagem externa.", preco: "30 min R$ 30 · 60 min R$ 50 (lavagem inclusa)" },
  { icon: Shirt, titulo: "Lavanderia self-service", texto: "Lavadoras e secadoras profissionais com sabão dosado automaticamente. O cliente põe a roupa para lavar enquanto cuida do carro e leva tudo seco.", preco: "Lavar R$ 18 · Secar R$ 16" },
  { icon: Coffee, titulo: "Conveniência por cartão", texto: "Café espresso, cappuccino, refrigerante e geladeira de lanches naturais com pagamento por cartão/PIX. Sala de espera climatizada com Wi-Fi.", preco: "Ticket médio ≈ R$ 9" },
];

const JORNADA = [
  { icon: QrCode, t: "Paga antes", d: "No app, no site ou no totem do portão: PIX, cartão ou créditos pré-pagos." },
  { icon: DoorOpen, t: "Portão abre", d: "O QR Code/placa liberam a cancela. Funciona 24h, mesmo com o posto fechado." },
  { icon: Car, t: "Lavagem ou box", d: "Lavagem automática direto ou box de limpeza interna pelo tempo contratado." },
  { icon: Shirt, t: "Roupa lavando", d: "Enquanto isso, lavadora e secadora rodam em paralelo." },
  { icon: Coffee, t: "Café e espera", d: "Sala de espera com café, lanche e Wi-Fi, com câmeras e interfone remoto." },
];

function Modelo() {
  return (
    <Section id="modelo" eyebrow="1 · O negócio" title="Quatro receitas no mesmo espaço, sem folha de pagamento"
      intro="O espaço anexo ao posto aproveita o fluxo de carros, a iluminação e a visibilidade do ponto. A operação é desassistida: o cliente paga antes, o portão libera o acesso e câmeras com interfone remoto dão suporte.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICOS.map(({ icon: Icon, titulo, texto, preco }) => (
          <div key={titulo} className="flex flex-col rounded-2xl border border-slate-200 p-5">
            <Icon className="h-8 w-8 text-sky-700" />
            <h3 className="mt-3 font-bold text-slate-900">{titulo}</h3>
            <p className="mt-2 flex-1 text-sm text-slate-600">{texto}</p>
            <p className="mt-4 rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-800">{preco}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-12 text-lg font-bold text-slate-900">Jornada do cliente, 24 horas</h3>
      <ol className="mt-4 grid gap-3 md:grid-cols-5">
        {JORNADA.map(({ icon: Icon, t, d }, n) => (
          <li key={t} className="rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-sky-700 text-xs font-bold text-white">{n + 1}</span>
              <Icon className="h-5 w-5 text-sky-700" />
            </div>
            <p className="mt-2 font-semibold text-slate-900">{t}</p>
            <p className="mt-1 text-sm text-slate-600">{d}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <p className="flex items-center gap-2 font-bold text-amber-900"><Clock className="h-5 w-5" /> Atenção ao encaixe dos tempos</p>
        <p className="mt-2 text-sm text-amber-900">
          A lavagem automática leva <strong>6–8 min</strong>, mas lavar e secar roupa leva <strong>60–75 min</strong>. Quem só lava o carro por fora não
          espera a roupa. Por isso o combo que funciona é <strong>box de 60 min + lavanderia</strong> (os tempos coincidem), e para os demais o modelo
          “deixe a roupa, lave o carro e volte”, com aviso no app quando a secadora termina. A lavanderia 24h também atende moradores do entorno
          que nem têm carro: é uma receita própria, não só um complemento.
        </p>
      </div>
    </Section>
  );
}

/* ------------------------------ Mercado ------------------------------ */
function Mercado() {
  const publicos = [
    { t: "Motoristas de app e táxi", d: "Lavam o carro toda semana, rodam à noite e valorizam preço baixo e rapidez. Pacotes mensais de créditos funcionam bem." },
    { t: "Trabalhador com horário apertado", d: "Não consegue deixar o carro no lava-jato tradicional em horário comercial. O 24h resolve." },
    { t: "Moradores de apartamento / kitnet", d: "Sem área de serviço nem secadora. Clientes recorrentes da lavanderia, com ou sem carro." },
    { t: "Frotas pequenas e representantes", d: "Contratos corporativos com créditos pré-pagos e nota fiscal mensal." },
  ];
  const pesquisa = [
    "Contar carros que abastecem no posto por hora (dia útil, sábado, domingo e após as 22h).",
    "Mapear lava-jatos e lavanderias num raio de 3 km: preço, horário, fila, avaliação no Google.",
    "Entrevistar 100 clientes do posto: quanto pagam hoje, com que frequência, se usariam 24h e lavanderia.",
    "Levantar condomínios, kitnets e repúblicas num raio de 1,5 km (público da lavanderia).",
    "Checar frotas locais: app, delivery, representantes, locadoras.",
  ];
  return (
    <Section id="mercado" tone="slate" eyebrow="2 · Mercado consumidor" title="Quem compra e como validar a demanda antes de investir"
      intro="O cenário base supõe 35 lavagens pagas por dia, cerca de 3% a 5% do fluxo de um posto urbano médio (800 a 1.200 abastecimentos/dia). Antes de investir, confirme esse número no seu ponto com a pesquisa abaixo.">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="grid gap-3 sm:grid-cols-2">
          {publicos.map((p) => (
            <div key={p.t} className="rounded-2xl border border-slate-200 bg-white p-4">
              <Users className="h-5 w-5 text-sky-700" />
              <p className="mt-2 font-semibold text-slate-900">{p.t}</p>
              <p className="mt-1 text-sm text-slate-600">{p.d}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="flex items-center gap-2 font-bold text-slate-900"><MapPin className="h-5 w-5 text-sky-700" /> Pesquisa de campo (2 a 3 semanas)</p>
          <ul className="mt-3 space-y-2">
            {pesquisa.map((x) => (
              <li key={x} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-sky-700" />{x}</li>
            ))}
          </ul>
          <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
            <strong>Regra prática:</strong> se a contagem indicar menos de 17 lavagens/dia possíveis, o negócio não paga os custos fixos (veja o ponto de equilíbrio no simulador).
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { t: "Vantagens do ponto", d: "Fluxo de carros já existente, iluminação, visibilidade, banheiro e segurança do posto durante o dia." },
          { t: "Sazonalidade", d: "Picos em sextas, sábados e após chuva; quedas em semanas chuvosas. Promoções de dia de semana equilibram a ocupação." },
          { t: "Diferencial competitivo", d: "24h, sem fila, preço fixo no app e combo carro + roupa + café: nenhum lava-jato tradicional oferece." },
        ].map((x) => (
          <div key={x.t} className="rounded-2xl bg-sky-900 p-5 text-white">
            <p className="font-bold">{x.t}</p>
            <p className="mt-1 text-sm text-sky-100">{x.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------- Investimento ---------------------------- */
function Investimento() {
  const p = PREMISSAS_BASE;
  const grupos = ["Equipamentos", "Obras e instalações", "Pré-operacional"] as const;
  const fixo = totalInvestimentoFixo(p);
  return (
    <Section id="investimento" eyebrow="3 · Investimento inicial" title={`Investimento estimado: ${r0(fixo + capitalDeGiro(p) + reservaContingencia(p))}`}
      intro="O pórtico automático é o maior item. Alternativas para reduzir o desembolso: leasing do equipamento, financiamento (BNDES, Pronampe, crédito do fabricante) ou pórtico seminovo revisado.">
      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr><th className="px-4 py-3">Item</th><th className="px-4 py-3 text-right">Vida útil</th><th className="px-4 py-3 text-right">Valor</th></tr>
          </thead>
          <tbody>
            {grupos.map((g) => (
              <Fragment key={g}>
                <tr className="bg-sky-50/60"><td colSpan={3} className="px-4 py-2 text-xs font-bold uppercase text-sky-800">{g}</td></tr>
                {INVESTIMENTO.filter((i) => i.grupo === g).map((i) => (
                  <tr key={i.item} className="border-t border-slate-100">
                    <td className="px-4 py-2 text-slate-700">{i.item}</td>
                    <td className="px-4 py-2 text-right text-slate-500">{i.vidaUtil ? `${i.vidaUtil} anos` : "—"}</td>
                    <td className="px-4 py-2 text-right tabular-nums">{r0(i.valor)}</td>
                  </tr>
                ))}
              </Fragment>
            ))}
            <tr className="border-t border-slate-200 font-semibold"><td className="px-4 py-2">Subtotal investimento fixo</td><td /><td className="px-4 py-2 text-right tabular-nums">{r0(fixo)}</td></tr>
            <tr className="border-t border-slate-100"><td className="px-4 py-2 text-slate-700">Capital de giro (3 meses de custos fixos)</td><td /><td className="px-4 py-2 text-right tabular-nums">{r0(capitalDeGiro(p))}</td></tr>
            <tr className="border-t border-slate-100"><td className="px-4 py-2 text-slate-700">Reserva para imprevistos (5%)</td><td /><td className="px-4 py-2 text-right tabular-nums">{r0(reservaContingencia(p))}</td></tr>
            <tr className="border-t-2 border-slate-300 bg-slate-50 text-base font-extrabold"><td className="px-4 py-3">Total</td><td /><td className="px-4 py-3 text-right tabular-nums">{r0(fixo + capitalDeGiro(p) + reservaContingencia(p))}</td></tr>
          </tbody>
        </table>
      </div>
    </Section>
  );
}

function CustosFixos() {
  const p = PREMISSAS_BASE;
  return (
    <Section eyebrow="4 · Custos fixos mensais" tone="slate" title={`${r0(custosFixosMes(p))} por mês, sem nenhum funcionário CLT`}
      intro="“Sem funcionário” não quer dizer sem gente: alguém precisa limpar, repor produtos e atender chamados. Aqui isso é feito por zeladoria terceirizada em poucas horas por dia, com manutenção contratada e gestão remota do sócio.">
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <tbody>
            {CUSTOS_FIXOS.map((c) => (
              <tr key={c.item} className="border-t border-slate-100 first:border-0">
                <td className="px-4 py-2 text-slate-700">{c.item}{c.nota && <span className="block text-xs text-slate-400">{c.nota}</span>}</td>
                <td className="px-4 py-2 text-right tabular-nums">{r0(c.valor)}</td>
              </tr>
            ))}
            <tr className="border-t-2 border-slate-300 bg-slate-50 font-extrabold"><td className="px-4 py-3">Total</td><td className="px-4 py-3 text-right tabular-nums">{r0(custosFixosMes(p))}</td></tr>
          </tbody>
        </table>
      </div>
    </Section>
  );
}

/* ----------------------------- Simulador ----------------------------- */
type Campo = { key: keyof Premissas; label: string; min: number; max: number; step: number; fmt: (v: number) => string };
const CAMPOS: Campo[] = [
  { key: "lavagensDia", label: "Lavagens externas pagas por dia", min: 5, max: 90, step: 1, fmt: (v) => `${Math.round(v)}` },
  { key: "ticketLavagem", label: "Ticket médio da lavagem", min: 20, max: 70, step: 1, fmt: r0 },
  { key: "locacoesDia", label: "Locações de box por dia", min: 0, max: 40, step: 1, fmt: (v) => `${Math.round(v)}` },
  { key: "ciclosDia", label: "Ciclos de lavanderia por dia", min: 0, max: 50, step: 1, fmt: (v) => `${Math.round(v)}` },
  { key: "vendasDia", label: "Vendas de conveniência por dia", min: 0, max: 120, step: 1, fmt: (v) => `${Math.round(v)}` },
  { key: "aluguel", label: "Aluguel ao posto (mês)", min: 0, max: 15000, step: 250, fmt: r0 },
  { key: "ajusteInvestimento", label: "Investimento fixo (% do orçado)", min: 0.6, max: 1.4, step: 0.05, fmt: (v) => pct(v, 0) },
];

function Simulador() {
  const [p, setP] = useState<Premissas>(PREMISSAS_BASE);
  const i = useMemo(() => indicadores(p), [p]);
  const m = i.maduro;
  const set = (key: keyof Premissas, v: number) => setP((s) => ({ ...s, [key]: v }));
  const linhas: [string, number, boolean?][] = [
    ["Lavagem externa", m.receitaLavagem],
    ["Box de limpeza interna", m.receitaBox],
    ["Lavanderia", m.receitaLavanderia],
    ["Conveniência", m.receitaVending],
    ["= Receita bruta", m.receitaTotal, true],
    ["(−) Simples Nacional", -m.impostos],
    ["(−) Custos variáveis (água, químicos, energia, CMV, taxas)", -m.custosVariaveis],
    ["(−) Custos fixos", -m.custosFixos],
    ["= EBITDA (geração de caixa)", m.ebitda, true],
    ["(−) Depreciação", -m.depreciacao],
    ["= Lucro líquido contábil", m.lucroLiquido, true],
  ];
  return (
    <Section id="simulador" eyebrow="5 · Simulador" title="Ajuste as premissas e veja a viabilidade mudar"
      intro="Resultados de um mês com a operação madura (a partir do 2º ano). A projeção de 5 anos e o gráfico abaixo também usam o cenário escolhido aqui.">
      <div className="mb-4 flex flex-wrap gap-2 print:hidden">
        {Object.entries(CENARIOS).map(([key, c]) => (
          <button key={key} onClick={() => setP(aplicarCenario(PREMISSAS_BASE, c.fator))}
            className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-700 hover:border-sky-700 hover:text-sky-800">
            Cenário {c.nome.toLowerCase()}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 rounded-2xl border border-slate-200 p-5 lg:col-span-2 print:hidden">
          <p className="flex items-center gap-2 font-bold text-slate-900"><Calculator className="h-5 w-5 text-sky-700" /> Premissas</p>
          {CAMPOS.map((c) => (
            <label key={c.key} className="block">
              <span className="flex justify-between text-sm text-slate-600"><span>{c.label}</span><strong className="tabular-nums text-slate-900">{c.fmt(p[c.key])}</strong></span>
              <input type="range" min={c.min} max={c.max} step={c.step} value={p[c.key]}
                onChange={(e) => set(c.key, Number(e.target.value))} className="mt-1 w-full accent-sky-700" />
            </label>
          ))}
        </div>
        <div className="lg:col-span-3">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            <Kpi label="EBITDA mensal" value={r0(m.ebitda)} sub={`margem ${pct(i.margemEbitda)}`} />
            <Kpi label="Ponto de equilíbrio" value={`${r0(i.pontoEquilibrio)}/mês`} sub={`≈ ${Math.ceil(i.pontoEquilibrioLavagens)} lavagens/dia no mix atual`} />
            <Kpi label="Retorno anual (ROI)" value={pct(i.roiAnual)} sub="lucro líquido ÷ investimento" />
            <Kpi label="Payback simples" value={anos(i.payback)} sub={`descontado: ${anos(i.paybackDescontado)}`} />
            <Kpi label="TIR (5 anos)" value={i.tir === null ? "n/d" : pct(i.tir)} sub={`TMA ${pct(p.tma, 0)} a.a.`} />
            <Kpi label="VPL @ TMA" value={k(i.vpl)} sub={i.vpl >= 0 ? "viável: cria valor" : "inviável neste cenário"} />
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-sm">
              <tbody>
                {linhas.map(([l, v, destaque]) => (
                  <tr key={l} className={`border-t border-slate-100 first:border-0 ${destaque ? "bg-slate-50 font-bold" : ""}`}>
                    <td className="px-4 py-2 text-slate-700">{l}</td>
                    <td className={`px-4 py-2 text-right tabular-nums ${v < 0 ? "text-slate-500" : "text-slate-900"}`}>{r0(v)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">Inclui {Math.round(m.lavagensBonus)} lavagens externas/mês dadas de bônus a quem aluga box (custo considerado).</p>
        </div>
      </div>
      <Projecao p={p} />
    </Section>
  );
}

/* --------------------------- Projeção 5 anos --------------------------- */
function BarChart({ titulo, dados, nota }: { titulo: string; dados: { rotulo: string; valor: number; detalhe: string }[]; nota: string }) {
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

function Projecao({ p }: { p: Premissas }) {
  const proj = useMemo(() => projecao(p), [p]);
  const meses = useMemo(() => ano1(p), [p]);
  const linhas: [string, keyof (typeof proj)[number], boolean?][] = [
    ["Receita bruta", "receitaBruta"],
    ["(−) Simples Nacional", "impostos"],
    ["= Receita líquida", "receitaLiquida", true],
    ["(−) Custos variáveis", "custosVariaveis"],
    ["= Lucro bruto", "lucroBruto", true],
    ["(−) Custos fixos", "custosFixos"],
    ["= EBITDA", "ebitda", true],
    ["(−) Depreciação", "depreciacao"],
    ["= Lucro líquido", "lucroLiquido", true],
    ["Fluxo de caixa do ano", "fluxoCaixa"],
    ["Saldo acumulado (após investimento)", "acumulado", true],
  ];
  const neg = new Set(["impostos", "custosVariaveis", "custosFixos", "depreciacao"]);
  return (
    <div className="mt-12">
      <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900"><TrendingUp className="h-5 w-5 text-sky-700" /> DRE e fluxo de caixa projetados — 5 anos</h3>
      <p className="mt-1 text-sm text-slate-600">
        Ano 1 com rampa de ocupação ({pct(p.rampaInicial, 0)} → {pct(p.rampaFinal, 0)}); a partir do ano 3, +{pct(p.crescimentoVolume, 0)} de volume ao ano; preços e custos
        reajustados em {pct(p.inflacao, 1)} a.a. O ano 5 inclui a recuperação do capital de giro e o valor residual dos equipamentos (20%).
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr><th className="px-4 py-3 text-left">R$</th>{proj.map((a) => <th key={a.ano} className="px-4 py-3 text-right">Ano {a.ano}</th>)}</tr>
          </thead>
          <tbody>
            {linhas.map(([l, key, destaque]) => (
              <tr key={key} className={`border-t border-slate-100 ${destaque ? "bg-slate-50 font-bold" : ""}`}>
                <td className="px-4 py-2 text-slate-700">{l}</td>
                {proj.map((a) => {
                  const v = (a[key] as number) * (neg.has(key) ? -1 : 1);
                  return <td key={a.ano} className={`px-4 py-2 text-right tabular-nums ${v < 0 ? "text-rose-700" : ""}`}>{k(v)}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <BarChart titulo="Ano 1: geração de caixa (EBITDA) por mês"
          dados={meses.map((x) => ({ rotulo: `M${x.m}`, valor: x.ebitda, detalhe: `ocupação ${pct(x.util, 0)} · receita ${k(x.receitaTotal)}` }))}
          nota="Os primeiros meses podem ser negativos enquanto a clientela se forma: por isso o capital de giro." />
        <BarChart titulo="Saldo de caixa acumulado (investimento + fluxos)"
          dados={[{ rotulo: "Início", valor: -indicadores(p).investimento, detalhe: "investimento total" }, ...proj.map((a) => ({ rotulo: `Ano ${a.ano}`, valor: a.acumulado, detalhe: `fluxo do ano ${k(a.fluxoCaixa)}` }))]}
          nota="Quando a barra passa para positivo, o investimento foi recuperado (payback)." />
      </div>
    </div>
  );
}

/* ------------------------------ Cenários ------------------------------ */
function Cenarios() {
  const dados = Object.entries(CENARIOS).map(([key, c]) => ({ key, ...c, i: indicadores(aplicarCenario(PREMISSAS_BASE, c.fator)) }));
  return (
    <Section eyebrow="6 · Análise de cenários" tone="slate" title="O que acontece se a demanda for menor (ou maior)"
      intro="Mesmos preços e custos, variando apenas os volumes de todos os serviços. TMA de 14% a.a., próxima do rendimento de aplicações conservadoras: o negócio precisa render mais que isso para valer o risco.">
      <div className="grid gap-4 md:grid-cols-3">
        {dados.map(({ key, nome, descricao, i }) => (
          <div key={key} className={`rounded-2xl border bg-white p-5 ${key === "base" ? "border-sky-700 ring-2 ring-sky-700/20" : "border-slate-200"}`}>
            <p className="text-lg font-extrabold text-slate-900">{nome}</p>
            <p className="text-sm text-slate-500">{descricao}</p>
            <dl className="mt-4 space-y-1.5 text-sm">
              {[
                ["Faturamento mensal", r0(i.maduro.receitaTotal)],
                ["EBITDA mensal", r0(i.maduro.ebitda)],
                ["Payback", anos(i.payback)],
                ["TIR (5 anos)", i.tir === null ? "n/d" : pct(i.tir)],
                ["VPL @ 14%", k(i.vpl)],
              ].map(([a, b]) => (
                <div key={a} className="flex justify-between"><dt className="text-slate-600">{a}</dt><dd className="font-semibold tabular-nums">{b}</dd></div>
              ))}
            </dl>
            <p className={`mt-4 flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold ${i.vpl >= 0 ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
              {i.vpl >= 0 ? <CheckCircle2 className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
              {i.vpl >= 0 ? "Viável: retorno acima da TMA" : "Não remunera o capital: revisar antes de investir"}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ----------------------- Estrutura contábil/tributária ----------------------- */
function Contabil() {
  const rb = indicadores(PREMISSAS_BASE).maduro.receitaTotal * 12;
  const planoContas = [
    ["1 Ativo", "1.1 Caixa e bancos · 1.1 Contas a receber (cartões/PIX D+1/D+30) · 1.1 Estoque (químicos, sabão, insumos da conveniência) · 1.2 Imobilizado (pórtico, lavanderia, vending, boxes, controle de acesso) · 1.2 Benfeitorias em imóvel de terceiros · (−) Depreciação acumulada"],
    ["2 Passivo", "2.1 Fornecedores · 2.1 Simples Nacional a recolher · 2.1 Aluguel e serviços a pagar · 2.2 Financiamento/leasing do equipamento · 2.3 Capital social e lucros acumulados"],
    ["3 Receitas", "3.1 Lavagem automática · 3.2 Locação de box · 3.3 Lavanderia · 3.4 Conveniência (mercadorias) · 3.9 (−) Simples Nacional"],
    ["4 Custos", "4.1 Água e esgoto · 4.2 Energia · 4.3 Químicos e sabão · 4.4 CMV conveniência · 4.5 Taxas de cartão/PIX/app"],
    ["5 Despesas", "5.1 Aluguel · 5.2 Zeladoria e manutenção · 5.3 Sistemas, internet e CFTV · 5.4 Seguro · 5.5 Pró-labore · 5.6 Contabilidade · 5.7 Marketing · 5.8 Depreciação"],
  ];
  return (
    <Section id="contabil" eyebrow="7 · Estrutura contábil e tributária" title="Como formalizar, tributar e contabilizar"
      intro="Proposta de enquadramento para discutir com o contador. Os números do estudo já descontam o Simples Nacional pela alíquota efetiva de cada anexo.">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 p-5">
          <Landmark className="h-6 w-6 text-sky-700" />
          <p className="mt-2 font-bold">Formato jurídico</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>• Sociedade Limitada (LTDA ou unipessoal), ME/EPP no <strong>Simples Nacional</strong>.</li>
            <li>• Faturamento estimado no ano maduro: <strong>{k(rb)}</strong>, acima do limite do MEI e dentro do Simples.</li>
            <li>• Empresa própria, separada do CNPJ do posto, com contrato de locação ou de parceria registrado.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 p-5">
          <FileText className="h-6 w-6 text-sky-700" />
          <p className="mt-2 font-bold">Atividades (CNAE) e anexos</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>• <strong>4520-0/05</strong> lavagem, lubrificação e polimento de veículos: Anexo III (alíquota efetiva ≈ {pct(aliquotaEfetiva(rb, "III"))}).</li>
            <li>• <strong>9601-7/01</strong> lavanderias: Anexo III.</li>
            <li>• Comércio de alimentos e bebidas por máquinas: Anexo I (≈ {pct(aliquotaEfetiva(rb, "I"))}). Confirme o CNAE com o contador.</li>
            <li>• Alternativa para a conveniência: <strong>comodato</strong> com operador de vending, recebendo 10–15% das vendas sem investir nas máquinas.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 p-5">
          <ListChecks className="h-6 w-6 text-sky-700" />
          <p className="mt-2 font-bold">Obrigações e controles</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>• DAS mensal, DEFIS anual, NFS-e automática pelo app nos serviços e NFC-e nas vendas de mercadorias (conforme o estado).</li>
            <li>• Conciliação diária: app/totem × adquirente × banco, com relatório por serviço e por horário.</li>
            <li>• Depreciação linear: equipamentos 10 anos; controle de acesso, TI e boxes 5 anos; benfeitorias pelo prazo do contrato.</li>
            <li>• Reforma tributária (CBS/IBS em transição a partir de 2026): avaliar com o contador o efeito para quem vende a empresas com crédito.</li>
          </ul>
        </div>
      </div>
      <h3 className="mt-10 font-bold text-slate-900">Plano de contas resumido</h3>
      <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200">
        <table className="w-full text-sm">
          <tbody>
            {planoContas.map(([g, d]) => (
              <tr key={g} className="border-t border-slate-100 first:border-0">
                <td className="w-32 px-4 py-3 align-top font-bold text-sky-800">{g}</td>
                <td className="px-4 py-3 text-slate-600">{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

/* --------------------------- Dicas para começar --------------------------- */
const PASSOS = [
  { t: "Negocie com o posto primeiro", d: "Aluguel fixo ou % do faturamento, prazo mínimo de 10 anos (para amortizar as obras), acesso 24h independente, uso de água/energia com medidor próprio e cláusula de indenização das benfeitorias." },
  { t: "Valide a demanda no ponto", d: "Faça a contagem de carros e a pesquisa com clientes do posto antes de pedir orçamentos. É o item que mais pesa no resultado." },
  { t: "Cote 3 fornecedores de pórtico", d: "Compare capacidade (carros/hora), consumo de água por lavagem, assistência técnica na região, garantia e financiamento do fabricante. Peça visita a clientes atuais." },
  { t: "Licenças antes da obra", d: "Alvará de funcionamento, licença ambiental (efluentes com óleo), outorga ou ligação de água/esgoto, AVCB dos bombeiros e adequação à NBR de separadores água-óleo. Lava-jato sem licença ambiental é multado e interditado." },
  { t: "Reúso de água desde o início", d: "Reaproveitar ~70% da água reduz custo e é argumento de marketing (“lavagem ecológica”). Em muitas cidades é exigência." },
  { t: "Escolha o sistema de acesso e pagamento", d: "App/site com créditos, totem PIX/cartão na entrada, cancela com QR Code ou leitura de placa, integração com as máquinas e emissão automática de nota." },
  { t: "Segurança da operação 24h", d: "CFTV com gravação em nuvem, interfone/vídeo remoto, botão de emergência, iluminação forte, regras de uso visíveis e seguro de responsabilidade civil para danos a veículos." },
  { t: "Contrate o suporte enxuto", d: "Zeladoria terceirizada (limpeza e reposição diárias), manutenção preventiva mensal e alguém de plantão remoto para destravar portão ou máquina." },
  { t: "Inaugure com assinatura", d: "Plano mensal de lavagens (ex.: 4 lavagens por R$ 120) para motoristas de app e moradores; combo box 60 min + lavanderia; cupom para quem abastece no posto." },
  { t: "Acompanhe os indicadores toda semana", d: "Lavagens/dia, ocupação por horário, ticket médio, custo de água por lavagem, chamados de suporte e avaliação no Google." },
];

function Dicas() {
  return (
    <Section id="dicas" eyebrow="8 · Dicas para iniciar" tone="slate" title="Passo a passo para tirar o projeto do papel">
      <ol className="grid gap-3 md:grid-cols-2">
        {PASSOS.map((p, n) => (
          <li key={p.t} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-sky-700 font-bold text-white">{n + 1}</span>
            <div><p className="font-bold text-slate-900">{p.t}</p><p className="mt-1 text-sm text-slate-600">{p.d}</p></div>
          </li>
        ))}
      </ol>
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5">
        <p className="flex items-center gap-2 font-bold text-slate-900"><CalendarRange className="h-5 w-5 text-sky-700" /> Cronograma de implantação (≈ 6 meses)</p>
        <div className="mt-4 grid gap-2 text-sm sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Mês 1", "Pesquisa de mercado e contrato com o posto"],
            ["Mês 2", "Projetos, empresa aberta, pedido das licenças"],
            ["Mês 3", "Compra/financiamento do pórtico e lavanderia"],
            ["Mês 4–5", "Obras civis, reúso de água, elétrica"],
            ["Mês 5", "Instalação, sistema de acesso, testes"],
            ["Mês 6", "Inauguração com campanha e planos mensais"],
          ].map(([m, d]) => (
            <div key={m} className="rounded-xl bg-sky-50 p-3"><p className="font-bold text-sky-800">{m}</p><p className="mt-1 text-slate-600">{d}</p></div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------ Riscos ------------------------------ */
function Riscos() {
  const riscos = [
    { r: "Demanda abaixo do esperado", m: "Pesquisa de campo antes de investir; planos mensais; parceria de desconto com o posto; o cenário pessimista mostra o limite." },
    { r: "Vandalismo e mau uso à noite", m: "Acesso só com pagamento identificado (CPF/placa), CFTV, iluminação, regras claras, seguro e bloqueio de usuários." },
    { r: "Danos a veículos no pórtico", m: "Sensores de altura, regras de acessórios (antena, bagageiro), termo de uso no app, seguro de RC e manutenção preventiva." },
    { r: "Parada de equipamento", m: "Contrato de manutenção com prazo de atendimento, peças críticas em estoque, alerta remoto de falha." },
    { r: "Água, energia e licença ambiental", m: "Reúso de água, horários de energia mais barata para a lavanderia, licenças em dia antes de abrir." },
    { r: "Fim do contrato com o posto", m: "Contrato longo registrado, direito de preferência e indenização das benfeitorias." },
  ];
  return (
    <Section eyebrow="9 · Riscos" title="Principais riscos e como reduzi-los">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {riscos.map((x) => (
          <div key={x.r} className="rounded-2xl border border-slate-200 p-5">
            <p className="flex items-center gap-2 font-bold text-slate-900"><ShieldCheck className="h-5 w-5 text-sky-700" />{x.r}</p>
            <p className="mt-2 text-sm text-slate-600">{x.m}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-start gap-3 rounded-2xl bg-emerald-50 p-5 text-sm text-emerald-900">
        <Recycle className="mt-0.5 h-5 w-5 flex-none" />
        <p><strong>Conclusão do estudo:</strong> no cenário base o negócio se paga em cerca de 3 anos e rende acima da TMA de 14% a.a. O resultado depende
          sobretudo do volume de lavagens: abaixo de ~17 lavagens/dia (mantido o mix dos demais serviços) a operação não cobre os custos fixos, e com volumes
          30% menores que o base o capital não é bem remunerado. Por isso a validação da demanda no ponto vem antes de qualquer compra.</p>
      </div>
    </Section>
  );
}

/* ------------------------------ Página ------------------------------ */
export default function LavaJatoSelfServiceLanding() {
  return (
    <div className="bg-white text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <span className="flex items-center gap-2 font-extrabold text-sky-900"><Droplets className="h-5 w-5" /> Lava-Jato Self-Service 24h</span>
          <nav className="hidden gap-5 text-sm font-medium text-slate-600 md:flex">
            <a href="#modelo" className="hover:text-sky-800">Negócio</a>
            <a href="#mercado" className="hover:text-sky-800">Mercado</a>
            <a href="#investimento" className="hover:text-sky-800">Investimento</a>
            <a href="#simulador" className="hover:text-sky-800">Simulador</a>
            <a href="#contabil" className="hover:text-sky-800">Contábil</a>
            <a href="#dicas" className="hover:text-sky-800">Dicas</a>
          </nav>
        </div>
      </header>
      <Hero />
      <Modelo />
      <Mercado />
      <Investimento />
      <CustosFixos />
      <Simulador />
      <Cenarios />
      <Contabil />
      <Dicas />
      <Riscos />
      <footer className="bg-sky-950 py-8 text-center text-xs text-sky-200">
        Instituto Hernandes · Estudo de viabilidade com premissas estimadas, não é recomendação de investimento. Valide os números com fornecedores e com seu contador.
      </footer>
    </div>
  );
}
