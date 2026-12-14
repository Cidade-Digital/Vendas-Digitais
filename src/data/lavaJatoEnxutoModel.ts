/**
 * Plano 2 — Lava-Jato Self-Service ENXUTO (capital disponível: R$ 25.000).
 *
 * Só dois produtos:
 *  1. Lavagem externa automática (pórtico de escovas/"buchas")
 *  2. Box de limpeza interna (30/60 min), seguido da lavagem externa inclusa
 *
 * Um pórtico novo custa de R$ 180 mil a R$ 350 mil, então com R$ 25 mil o
 * equipamento NÃO é comprado: é LOCADO do fabricante/locadora (mensalidade com
 * manutenção inclusa), e o espaço do posto já tem área de lavagem e
 * separador água-óleo. Valores estimados: confirme com cotações reais.
 */
import { aliquotaEfetiva, vpl, tir, payback, DIAS_MES } from "./lavaJatoModel";

export const CAPITAL_DISPONIVEL = 25_000;

export type PremissasEnxuto = {
  lavagensDia: number;
  ticketLavagem: number;
  custoLavagem: number;
  locacoesDia: number;
  mix60: number;
  preco30: number;
  preco60: number;
  custoBox: number;
  taxaMeios: number;
  aluguelEquipamento: number; // locação mensal do pórtico, manutenção inclusa
  aluguelEspaco: number; // pago ao posto, inclui uso do separador água-óleo
  rampaInicial: number;
  rampaFinal: number;
  crescimentoVolume: number;
  inflacao: number;
  tma: number;
};

export const BASE_ENXUTO: PremissasEnxuto = {
  lavagensDia: 30,
  ticketLavagem: 38,
  custoLavagem: 7,
  locacoesDia: 8,
  mix60: 0.4,
  preco30: 30,
  preco60: 50,
  custoBox: 3,
  taxaMeios: 0.025,
  aluguelEquipamento: 5_500,
  aluguelEspaco: 2_500,
  rampaInicial: 0.4,
  rampaFinal: 0.95,
  crescimentoVolume: 0.05,
  inflacao: 0.045,
  tma: 0.14,
};

export type ItemEnxuto = { item: string; valor: number; vidaUtil: number; recuperavel?: boolean; nota: string };

/** Uso dos R$ 25 mil. */
export const INVESTIMENTO_ENXUTO: ItemEnxuto[] = [
  { item: "Caução da locação do pórtico (1 mensalidade)", valor: 5_500, vidaUtil: 0, recuperavel: true, nota: "devolvida no fim do contrato; negocie carência ou isenção" },
  { item: "Adequação do espaço: canal-guia de rodas, piso, sinalização, iluminação", valor: 4_000, vidaUtil: 5, nota: "aproveita a área de lavagem e a drenagem do posto" },
  { item: "Acesso pago 24h: cancela automática, leitor QR/PIX, câmera em nuvem", valor: 4_000, vidaUtil: 5, nota: "pagamento pelo celular libera a cancela" },
  { item: "Box de limpeza interna: aspirador industrial, compressor, iluminação", valor: 2_500, vidaUtil: 5, nota: "1 box no início" },
  { item: "Abertura da empresa, alvará e licenças", valor: 1_500, vidaUtil: 0, nota: "usa o separador água-óleo já licenciado do posto" },
  { item: "Placas, fachada e campanha de inauguração", valor: 1_500, vidaUtil: 0, nota: "" },
  { item: "Capital de giro (caixa para os primeiros meses)", valor: 6_000, vidaUtil: 0, recuperavel: true, nota: "cobre o prejuízo da fase de formação de clientela" },
];

export const custosFixosEnxuto = (p: PremissasEnxuto) => [
  { item: "Locação do pórtico automático (manutenção inclusa)", valor: p.aluguelEquipamento, nota: "maior custo do plano: cote com 3 locadoras" },
  { item: "Aluguel do espaço ao posto", valor: p.aluguelEspaco, nota: "ou % do faturamento (ex.: 8–10%)" },
  { item: "Energia elétrica (parte fixa)", valor: 1_200, nota: "medidor próprio ou rateio combinado" },
  { item: "Água — tarifa mínima / rateio", valor: 200, nota: "" },
  { item: "Pró-labore do sócio (opera, limpa e repõe produtos)", valor: 3_000, nota: "o próprio dono faz 2 visitas por dia" },
  { item: "Internet, app de pagamento e câmeras", valor: 500, nota: "" },
  { item: "Seguro de responsabilidade civil", valor: 400, nota: "danos a veículos" },
  { item: "Contabilidade", valor: 400, nota: "" },
  { item: "Marketing digital", valor: 600, nota: "" },
  { item: "Taxas e licenças rateadas", valor: 200, nota: "" },
];

export const investimentoEnxuto = () => INVESTIMENTO_ENXUTO.reduce((s, i) => s + i.valor, 0);
export const capitalGiroEnxuto = () => INVESTIMENTO_ENXUTO.filter((i) => i.recuperavel).reduce((s, i) => s + i.valor, 0);
export const fixosEnxuto = (p: PremissasEnxuto) => custosFixosEnxuto(p).reduce((s, c) => s + c.valor, 0);
export const depreciacaoEnxuto = () =>
  INVESTIMENTO_ENXUTO.filter((i) => i.vidaUtil > 0).reduce((s, i) => s + i.valor / i.vidaUtil, 0) / 12;

export type MesEnxuto = {
  receitaLavagem: number;
  receitaBox: number;
  receitaTotal: number;
  impostos: number;
  custoLavagens: number;
  custoBox: number;
  taxaMeios: number;
  custosVariaveis: number;
  custosFixos: number;
  ebitda: number;
  depreciacao: number;
  lucroLiquido: number;
  lavagensMes: number;
};

export function mesEnxuto(p: PremissasEnxuto, util = 1, fp = 1, rbt12?: number): MesEnxuto {
  const d = DIAS_MES * util;
  const lav = p.lavagensDia * d;
  const loc = p.locacoesDia * d;
  const ticketBox = p.mix60 * p.preco60 + (1 - p.mix60) * p.preco30;
  const receitaLavagem = lav * p.ticketLavagem * fp;
  const receitaBox = loc * ticketBox * fp;
  const receitaTotal = receitaLavagem + receitaBox;
  const custoLavagens = (lav + loc) * p.custoLavagem * fp; // box inclui lavagem externa
  const custoBox = loc * p.custoBox * fp;
  const taxaMeios = receitaTotal * p.taxaMeios;
  const custosVariaveis = custoLavagens + custoBox + taxaMeios;
  const impostos = receitaTotal * aliquotaEfetiva(rbt12 ?? receitaTotal * 12, "III");
  const custosFixos = fixosEnxuto(p) * fp;
  const ebitda = receitaTotal - impostos - custosVariaveis - custosFixos;
  const depreciacao = depreciacaoEnxuto();
  return {
    receitaLavagem, receitaBox, receitaTotal, impostos, custoLavagens, custoBox, taxaMeios,
    custosVariaveis, custosFixos, ebitda, depreciacao, lucroLiquido: ebitda - depreciacao,
    lavagensMes: lav + loc,
  };
}

const utilMes = (p: PremissasEnxuto, m: number) => p.rampaInicial + ((p.rampaFinal - p.rampaInicial) * (m - 1)) / 11;

/** Ano 1 mês a mês. `caixa` = saldo de caixa começando com o capital de giro. */
export function ano1Enxuto(p: PremissasEnxuto) {
  const utils = Array.from({ length: 12 }, (_, i) => utilMes(p, i + 1));
  const rbt12 = utils.reduce((s, u) => s + mesEnxuto(p, u).receitaTotal, 0);
  let caixa = INVESTIMENTO_ENXUTO.find((i) => i.item.startsWith("Capital de giro"))!.valor;
  return utils.map((u, i) => {
    const r = mesEnxuto(p, u, 1, rbt12);
    caixa += r.ebitda;
    return { ...r, m: i + 1, util: u, caixa };
  });
}

export function projecaoEnxuto(p: PremissasEnxuto) {
  let acumulado = -investimentoEnxuto();
  return [1, 2, 3, 4, 5].map((a) => {
    const fp = Math.pow(1 + p.inflacao, a - 1);
    let meses: MesEnxuto[];
    let util: number;
    if (a === 1) {
      meses = ano1Enxuto(p);
      util = meses.reduce((t, _m, i) => t + utilMes(p, i + 1), 0) / 12;
    } else {
      util = Math.pow(1 + p.crescimentoVolume, a - 2);
      const rbt12 = mesEnxuto(p, util, fp).receitaTotal * 12;
      meses = Array.from({ length: 12 }, () => mesEnxuto(p, util, fp, rbt12));
    }
    const s = (key: keyof MesEnxuto) => meses.reduce((t, x) => t + x[key], 0);
    const receitaBruta = s("receitaTotal");
    const impostos = s("impostos");
    const custosVariaveis = s("custosVariaveis");
    const custosFixos = s("custosFixos");
    const ebitda = s("ebitda");
    const depreciacao = s("depreciacao");
    let fluxoCaixa = ebitda;
    if (a === 5) fluxoCaixa += capitalGiroEnxuto(); // caução + giro voltam
    acumulado += fluxoCaixa;
    return {
      ano: a, util, receitaBruta, impostos, receitaLiquida: receitaBruta - impostos, custosVariaveis,
      lucroBruto: receitaBruta - impostos - custosVariaveis, custosFixos, ebitda, depreciacao,
      lucroLiquido: ebitda - depreciacao, fluxoCaixa, acumulado,
    };
  });
}

export function indicadoresEnxuto(p: PremissasEnxuto) {
  const investimento = investimentoEnxuto();
  const maduro = mesEnxuto(p);
  const contrib = maduro.receitaTotal - maduro.custosVariaveis - maduro.impostos;
  const margemContribuicao = contrib / maduro.receitaTotal;
  const pontoEquilibrio = maduro.custosFixos / margemContribuicao;
  const pontoEquilibrioLavagens = (pontoEquilibrio / maduro.receitaTotal) * p.lavagensDia;
  const meses = ano1Enxuto(p);
  const caixaMinimo = Math.min(...meses.map((m) => m.caixa));
  const mesPayback = (() => {
    let acc = -investimento;
    for (const m of meses) { acc += m.ebitda; if (acc >= 0) return m.m; }
    return null;
  })();
  const proj = projecaoEnxuto(p);
  const fluxos = [-investimento, ...proj.map((a) => a.fluxoCaixa)];
  return {
    investimento, maduro, margemContribuicao, pontoEquilibrio, pontoEquilibrioLavagens,
    margemEbitda: maduro.ebitda / maduro.receitaTotal,
    caixaMinimo, mesPayback,
    vpl: vpl(p.tma, fluxos), tir: tir(fluxos), payback: payback(fluxos), fluxos,
    // meses de lucro (operação madura) para juntar R$ 150 mil e comprar um pórtico seminovo
    mesesParaComprarPortico: maduro.ebitda > 0 ? 150_000 / maduro.ebitda : null,
  };
}

export function cenarioEnxuto(p: PremissasEnxuto, fator: number): PremissasEnxuto {
  return { ...p, lavagensDia: p.lavagensDia * fator, locacoesDia: p.locacoesDia * fator };
}

/** Prazo típico de contrato de locação de equipamento. */
export const PRAZO_LOCACAO_MESES = 36;
/** Quanto o empreendedor se compromete a pagar pela locação no contrato inteiro. */
export const compromissoLocacao = (p: PremissasEnxuto) => p.aluguelEquipamento * PRAZO_LOCACAO_MESES;
