/**
 * Modelo financeiro do Plano de Negócio — Lava-Jato Self-Service 24h
 * (anexo a posto de combustível, sem funcionários fixos).
 *
 * Todas as premissas são estimativas de mercado (dez/2026, cidade média
 * brasileira) e devem ser validadas com orçamentos reais de fornecedores,
 * com o dono do posto e com o contador antes de qualquer decisão.
 */

export type Premissas = {
  // Lavagem externa automática (pórtico de escovas)
  lavagensDia: number;
  ticketLavagem: number;
  custoLavagem: number; // água (com reúso), químicos, energia por lavagem
  // Boxes de limpeza interna (aluguel 30/60 min) — ganham lavagem externa
  locacoesDia: number;
  mix60: number; // fração das locações que são de 60 min
  preco30: number;
  preco60: number;
  custoBox: number; // energia/aspiração/produtos por locação
  // Lavanderia self-service
  ciclosDia: number; // ciclo = lavar + secar
  precoLavar: number;
  precoSecar: number;
  custoCiclo: number; // água, energia, gás, sabão dosado
  // Conveniência (café, refrigerante, lanches naturais)
  vendasDia: number;
  ticketVending: number;
  cmvVending: number; // custo da mercadoria em % do preço
  // Gerais
  taxaMeios: number; // cartão / PIX / app, % da receita
  aluguel: number; // espaço anexo ao posto (R$/mês)
  ajusteInvestimento: number; // 1 = orçamento base
  rampaInicial: number; // utilização no mês 1
  rampaFinal: number; // utilização no mês 12
  crescimentoVolume: number; // a.a. a partir do ano 3
  inflacao: number; // reajuste de preços e custos a.a.
  tma: number; // taxa mínima de atratividade a.a.
};

export const PREMISSAS_BASE: Premissas = {
  lavagensDia: 35,
  ticketLavagem: 40,
  custoLavagem: 7,
  locacoesDia: 12,
  mix60: 0.4,
  preco30: 30,
  preco60: 50,
  custoBox: 3,
  ciclosDia: 15,
  precoLavar: 18,
  precoSecar: 16,
  custoCiclo: 7,
  vendasDia: 40,
  ticketVending: 9,
  cmvVending: 0.45,
  taxaMeios: 0.025,
  aluguel: 6000,
  ajusteInvestimento: 1,
  rampaInicial: 0.35,
  rampaFinal: 0.95,
  crescimentoVolume: 0.05,
  inflacao: 0.045,
  tma: 0.14,
};

export const CENARIOS: Record<"pessimista" | "base" | "otimista", { nome: string; fator: number; descricao: string }> = {
  pessimista: { nome: "Pessimista", fator: 0.7, descricao: "Volumes 30% abaixo do base" },
  base: { nome: "Base", fator: 1, descricao: "Premissas de mercado" },
  otimista: { nome: "Otimista", fator: 1.25, descricao: "Volumes 25% acima do base" },
};

export const DIAS_MES = 30;

/* ------------------------------ Investimento ------------------------------ */

export type ItemInvestimento = {
  grupo: "Equipamentos" | "Obras e instalações" | "Pré-operacional";
  item: string;
  valor: number;
  vidaUtil: number; // anos (0 = não deprecia / amortiza)
};

export const INVESTIMENTO: ItemInvestimento[] = [
  { grupo: "Equipamentos", item: "Pórtico de lavagem automática com escovas (rollover) + secador", valor: 290_000, vidaUtil: 10 },
  { grupo: "Equipamentos", item: "Lavanderia: 3 lavadoras + 3 secadoras profissionais com pagamento", valor: 90_000, vidaUtil: 10 },
  { grupo: "Equipamentos", item: "Conveniência: máquina de café/cappuccino, refrigerante e geladeira smart", valor: 58_000, vidaUtil: 10 },
  { grupo: "Equipamentos", item: "2 boxes de limpeza interna: aspiradores, extratora, compressor", valor: 30_000, vidaUtil: 5 },
  { grupo: "Equipamentos", item: "Acesso 24h: portão/cancela, totem PIX/cartão, app, CFTV, interfone remoto", valor: 55_000, vidaUtil: 5 },
  { grupo: "Obras e instalações", item: "Adaptação do anexo: piso, canaletas, cobertura, boxes, fachada", valor: 120_000, vidaUtil: 10 },
  { grupo: "Obras e instalações", item: "Tratamento e reúso de água (separador água-óleo + reúso ~70%)", valor: 45_000, vidaUtil: 10 },
  { grupo: "Obras e instalações", item: "Elétrica trifásica, hidráulica e gás da lavanderia", valor: 50_000, vidaUtil: 10 },
  { grupo: "Obras e instalações", item: "Sala de espera climatizada: mobiliário, Wi-Fi, banheiro", valor: 25_000, vidaUtil: 10 },
  { grupo: "Pré-operacional", item: "Projetos, licenças (alvará, ambiental, bombeiros), abertura da empresa", valor: 20_000, vidaUtil: 0 },
  { grupo: "Pré-operacional", item: "Marca, sinalização e campanha de inauguração", valor: 20_000, vidaUtil: 0 },
];

/* ------------------------------ Custos fixos ------------------------------ */

export const CUSTOS_FIXOS: { item: string; valor: number; nota: string }[] = [
  { item: "Aluguel do espaço anexo ao posto", valor: 6_000, nota: "ou % do faturamento em parceria com o posto" },
  { item: "Energia elétrica (demanda, iluminação 24h, climatização)", valor: 2_500, nota: "parte fixa; o consumo por uso está nos custos variáveis" },
  { item: "Água/esgoto — tarifa mínima", valor: 400, nota: "" },
  { item: "Zeladoria terceirizada (2 h/dia) e reposição", valor: 2_800, nota: "limpeza, troca de químicos, abastecer vending" },
  { item: "Manutenção preventiva contratada", valor: 2_500, nota: "pórtico, lavanderia e cancela" },
  { item: "Internet, app/sistema de gestão, monitoramento CFTV", valor: 1_200, nota: "" },
  { item: "Seguro patrimonial e responsabilidade civil", valor: 1_000, nota: "cobre danos a veículos" },
  { item: "Pró-labore do sócio-gestor", valor: 5_000, nota: "gestão remota, compras, financeiro" },
  { item: "Contabilidade", valor: 900, nota: "" },
  { item: "Marketing digital (Google, Instagram, Waze)", valor: 1_500, nota: "" },
  { item: "Taxas, licenças e IPTU rateados", valor: 400, nota: "" },
];

/* --------------------------- Simples Nacional ----------------------------- */

type Faixa = { ate: number; aliquota: number; deducao: number };

// LC 123/2006 (redação da LC 155/2016)
const ANEXO_I: Faixa[] = [
  { ate: 180_000, aliquota: 0.04, deducao: 0 },
  { ate: 360_000, aliquota: 0.073, deducao: 5_940 },
  { ate: 720_000, aliquota: 0.095, deducao: 13_860 },
  { ate: 1_800_000, aliquota: 0.107, deducao: 22_500 },
  { ate: 3_600_000, aliquota: 0.143, deducao: 87_300 },
  { ate: 4_800_000, aliquota: 0.19, deducao: 378_000 },
];
const ANEXO_III: Faixa[] = [
  { ate: 180_000, aliquota: 0.06, deducao: 0 },
  { ate: 360_000, aliquota: 0.112, deducao: 9_360 },
  { ate: 720_000, aliquota: 0.135, deducao: 17_640 },
  { ate: 1_800_000, aliquota: 0.16, deducao: 35_640 },
  { ate: 3_600_000, aliquota: 0.21, deducao: 125_640 },
  { ate: 4_800_000, aliquota: 0.33, deducao: 648_000 },
];

export function aliquotaEfetiva(rbt12: number, anexo: "I" | "III"): number {
  const tabela = anexo === "I" ? ANEXO_I : ANEXO_III;
  if (rbt12 <= 0) return tabela[0].aliquota;
  const f = tabela.find((x) => rbt12 <= x.ate) ?? tabela[tabela.length - 1];
  return (rbt12 * f.aliquota - f.deducao) / rbt12;
}

/* ------------------------------ Cálculos ---------------------------------- */

export type Mes = {
  receitaLavagem: number;
  receitaBox: number;
  receitaLavanderia: number;
  receitaVending: number;
  receitaServicos: number;
  receitaTotal: number;
  custoLavagens: number; // inclui as lavagens-bônus de quem aluga box
  custoBox: number;
  custoLavanderia: number;
  cmvVending: number;
  taxaMeios: number;
  custosVariaveis: number;
  impostos: number;
  custosFixos: number;
  ebitda: number;
  depreciacao: number;
  lucroLiquido: number;
  lavagensBonus: number;
};

export function totalInvestimentoFixo(p: Premissas) {
  return INVESTIMENTO.reduce((s, i) => s + i.valor, 0) * p.ajusteInvestimento;
}

export function custosFixosMes(p: Premissas) {
  return CUSTOS_FIXOS.reduce((s, c, i) => s + (i === 0 ? p.aluguel : c.valor), 0);
}

export function depreciacaoMes(p: Premissas) {
  return (
    INVESTIMENTO.filter((i) => i.vidaUtil > 0).reduce((s, i) => s + i.valor / i.vidaUtil, 0) *
    p.ajusteInvestimento /
    12
  );
}

export function capitalDeGiro(p: Premissas) {
  return Math.round((custosFixosMes(p) * 3) / 1000) * 1000; // 3 meses de custos fixos
}

export function reservaContingencia(p: Premissas) {
  return Math.round((totalInvestimentoFixo(p) * 0.05) / 1000) * 1000;
}

export function investimentoTotal(p: Premissas) {
  return totalInvestimentoFixo(p) + capitalDeGiro(p) + reservaContingencia(p);
}

/**
 * Resultado de um mês.
 * @param util     fração do volume "maduro" (rampa / crescimento)
 * @param fp       fator de preços e custos (inflação acumulada)
 * @param rbt12    receita bruta 12 meses para a alíquota do Simples
 */
export function mes(p: Premissas, util = 1, fp = 1, rbt12?: number): Mes {
  const d = DIAS_MES * util;
  const lav = p.lavagensDia * d;
  const loc = p.locacoesDia * d;
  const cic = p.ciclosDia * d;
  const ven = p.vendasDia * d;

  const ticketBox = p.mix60 * p.preco60 + (1 - p.mix60) * p.preco30;
  const receitaLavagem = lav * p.ticketLavagem * fp;
  const receitaBox = loc * ticketBox * fp;
  const receitaLavanderia = cic * (p.precoLavar + p.precoSecar) * fp;
  const receitaVending = ven * p.ticketVending * fp;
  const receitaServicos = receitaLavagem + receitaBox + receitaLavanderia;
  const receitaTotal = receitaServicos + receitaVending;

  const custoLavagens = (lav + loc) * p.custoLavagem * fp;
  const custoBox = loc * p.custoBox * fp;
  const custoLavanderia = cic * p.custoCiclo * fp;
  const cmvVending = receitaVending * p.cmvVending;
  const taxaMeios = receitaTotal * p.taxaMeios;
  const custosVariaveis = custoLavagens + custoBox + custoLavanderia + cmvVending + taxaMeios;

  const rb = rbt12 ?? receitaTotal * 12;
  const impostos =
    receitaServicos * aliquotaEfetiva(rb, "III") + receitaVending * aliquotaEfetiva(rb, "I");

  const custosFixos = custosFixosMes(p) * fp;
  const ebitda = receitaTotal - impostos - custosVariaveis - custosFixos;
  const depreciacao = depreciacaoMes(p);
  return {
    receitaLavagem,
    receitaBox,
    receitaLavanderia,
    receitaVending,
    receitaServicos,
    receitaTotal,
    custoLavagens,
    custoBox,
    custoLavanderia,
    cmvVending,
    taxaMeios,
    custosVariaveis,
    impostos,
    custosFixos,
    ebitda,
    depreciacao,
    lucroLiquido: ebitda - depreciacao,
    lavagensBonus: loc,
  };
}

export function utilizacaoMesAno1(p: Premissas, m: number) {
  return p.rampaInicial + ((p.rampaFinal - p.rampaInicial) * (m - 1)) / 11;
}

/** Ano 1 mês a mês (rampa de maturação). */
export function ano1(p: Premissas): (Mes & { m: number; util: number; acumulado: number })[] {
  const utils = Array.from({ length: 12 }, (_, i) => utilizacaoMesAno1(p, i + 1));
  const rbt12 = utils.reduce((s, u) => s + mes(p, u).receitaTotal, 0);
  let acumulado = -investimentoTotal(p);
  return utils.map((u, i) => {
    const r = mes(p, u, 1, rbt12);
    acumulado += r.ebitda;
    return { ...r, m: i + 1, util: u, acumulado };
  });
}

export type Ano = {
  ano: number;
  util: number;
  receitaBruta: number;
  impostos: number;
  receitaLiquida: number;
  custosVariaveis: number;
  lucroBruto: number;
  custosFixos: number;
  ebitda: number;
  depreciacao: number;
  lucroLiquido: number;
  fluxoCaixa: number;
  acumulado: number;
};

function somaAno(meses: Mes[]) {
  const s = (k: keyof Mes) => meses.reduce((t, x) => t + (x[k] as number), 0);
  return {
    receitaBruta: s("receitaTotal"),
    impostos: s("impostos"),
    custosVariaveis: s("custosVariaveis"),
    custosFixos: s("custosFixos"),
    ebitda: s("ebitda"),
    depreciacao: s("depreciacao"),
  };
}

/** Projeção de 5 anos (DRE + fluxo de caixa). */
export function projecao(p: Premissas): Ano[] {
  const anos: Ano[] = [];
  let acumulado = -investimentoTotal(p);
  for (let a = 1; a <= 5; a++) {
    const fp = Math.pow(1 + p.inflacao, a - 1);
    let meses: Mes[];
    let util: number;
    if (a === 1) {
      meses = ano1(p);
      util = meses.reduce((t, _m, i) => t + utilizacaoMesAno1(p, i + 1), 0) / 12;
    } else {
      util = Math.pow(1 + p.crescimentoVolume, a - 2);
      const rbt12 = mes(p, util, fp).receitaTotal * 12;
      meses = Array.from({ length: 12 }, () => mes(p, util, fp, rbt12));
    }
    const s = somaAno(meses);
    const receitaLiquida = s.receitaBruta - s.impostos;
    const lucroBruto = receitaLiquida - s.custosVariaveis;
    const lucroLiquido = s.ebitda - s.depreciacao;
    let fluxoCaixa = s.ebitda;
    if (a === 5) {
      // recupera capital de giro + valor residual (20% dos ativos fixos)
      fluxoCaixa += capitalDeGiro(p) + totalInvestimentoFixo(p) * 0.2;
    }
    acumulado += fluxoCaixa;
    anos.push({
      ano: a,
      util,
      receitaBruta: s.receitaBruta,
      impostos: s.impostos,
      receitaLiquida,
      custosVariaveis: s.custosVariaveis,
      lucroBruto,
      custosFixos: s.custosFixos,
      ebitda: s.ebitda,
      depreciacao: s.depreciacao,
      lucroLiquido,
      fluxoCaixa,
      acumulado,
    });
  }
  return anos;
}

export function vpl(taxa: number, fluxos: number[]) {
  return fluxos.reduce((s, f, t) => s + f / Math.pow(1 + taxa, t), 0);
}

export function tir(fluxos: number[]): number | null {
  let lo = -0.99;
  let hi = 5;
  if (vpl(lo, fluxos) * vpl(hi, fluxos) > 0) return null;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (vpl(lo, fluxos) * vpl(mid, fluxos) <= 0) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}

/** Payback em anos (com interpolação). Se descontado, usa a TMA. */
export function payback(fluxos: number[], taxa = 0): number | null {
  let acc = fluxos[0];
  for (let t = 1; t < fluxos.length; t++) {
    const f = fluxos[t] / Math.pow(1 + taxa, t);
    if (acc + f >= 0) return t - 1 + -acc / f;
    acc += f;
  }
  return null;
}

export type Indicadores = {
  investimento: number;
  maduro: Mes;
  margemContribuicao: number; // % da receita
  pontoEquilibrio: number; // receita mensal
  pontoEquilibrioLavagens: number; // lavagens/dia equivalentes (mantido o mix)
  margemEbitda: number;
  vpl: number;
  tir: number | null;
  payback: number | null;
  paybackDescontado: number | null;
  roiAnual: number;
  fluxos: number[];
};

export function indicadores(p: Premissas): Indicadores {
  const investimento = investimentoTotal(p);
  const maduro = mes(p, 1, 1);
  const contrib = maduro.receitaTotal - maduro.custosVariaveis - maduro.impostos;
  const margemContribuicao = contrib / maduro.receitaTotal;
  const pontoEquilibrio = maduro.custosFixos / margemContribuicao;
  const pontoEquilibrioLavagens = (pontoEquilibrio / maduro.receitaTotal) * p.lavagensDia;
  const proj = projecao(p);
  const fluxos = [-investimento, ...proj.map((a) => a.fluxoCaixa)];
  return {
    investimento,
    maduro,
    margemContribuicao,
    pontoEquilibrio,
    pontoEquilibrioLavagens,
    margemEbitda: maduro.ebitda / maduro.receitaTotal,
    vpl: vpl(p.tma, fluxos),
    tir: tir(fluxos),
    payback: payback(fluxos),
    paybackDescontado: payback(fluxos, p.tma),
    roiAnual: (maduro.lucroLiquido * 12) / investimento,
    fluxos,
  };
}

export function aplicarCenario(p: Premissas, fator: number): Premissas {
  return {
    ...p,
    lavagensDia: p.lavagensDia * fator,
    locacoesDia: p.locacoesDia * fator,
    ciclosDia: p.ciclosDia * fator,
    vendasDia: p.vendasDia * fator,
  };
}
