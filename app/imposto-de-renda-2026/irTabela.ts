/**
 * Tabelas do IRPF de 2026 (Receita Federal, "Tributação de 2026"):
 * https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026
 * Redução mensal: art. 3º-A da Lei 9.250/1995, incluído pela Lei 15.270/2025.
 */

export const FAIXAS_MENSAIS = [
  { ate: 2428.8, aliquota: 0, deduzir: 0 },
  { ate: 2826.65, aliquota: 0.075, deduzir: 182.16 },
  { ate: 3751.05, aliquota: 0.15, deduzir: 394.16 },
  { ate: 4664.68, aliquota: 0.225, deduzir: 675.49 },
  { ate: Infinity, aliquota: 0.275, deduzir: 908.73 },
];

export const DESCONTO_SIMPLIFICADO_MENSAL = 607.2;

const arred = (v: number) => Math.round(v * 100) / 100;

export function impostoTabelaMensal(base: number): number {
  const f = FAIXAS_MENSAIS.find((x) => base <= x.ate)!;
  return Math.max(0, arred(base * f.aliquota - f.deduzir));
}

/** Redução mensal da Lei 15.270/2025: calculada sobre o rendimento tributável e limitada ao imposto. */
export function reducaoMensal(rendimento: number, imposto: number): number {
  let r = 0;
  if (rendimento <= 5000) r = 312.89;
  else if (rendimento <= 7350) r = arred(978.62 - 0.133145 * rendimento);
  return Math.max(0, Math.min(r, imposto));
}

export function calcularIrMensal(rendimento: number, deducoes: number, simplificado: boolean) {
  const desc = simplificado ? Math.min(DESCONTO_SIMPLIFICADO_MENSAL, rendimento) : deducoes;
  const base = Math.max(0, arred(rendimento - desc));
  const impostoTabela = impostoTabelaMensal(base);
  const reducao = reducaoMensal(rendimento, impostoTabela);
  return { base, impostoTabela, reducao, imposto: arred(impostoTabela - reducao) };
}
