'use client';

import { useState } from 'react';
import { calcularIrMensal } from './irTabela';

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const num = (s: string) => {
  const n = parseFloat(s.replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export default function CalculadoraIr() {
  const [rendimento, setRendimento] = useState('');
  const [deducoes, setDeducoes] = useState('');
  const [simplificado, setSimplificado] = useState(false);

  const r = calcularIrMensal(num(rendimento), num(deducoes), simplificado);
  const temValor = num(rendimento) > 0;

  return (
    <section className="ml-card p-5 sm:p-6">
      <h2 className="text-xl font-bold text-stone-900">Calcule o IR do mês (2026)</h2>
      <p className="mt-1 text-sm text-stone-600">Vale para o carnê-leão e para o IR retido no RPA. O cálculo roda só no seu navegador.</p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-stone-700">
          Rendimento tributável no mês (R$)
          <input inputMode="decimal" value={rendimento} onChange={(e) => setRendimento(e.target.value)} placeholder="Ex.: 6.000,00"
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2" />
        </label>
        <label className="block text-sm font-medium text-stone-700">
          Deduções do mês (R$)
          <input inputMode="decimal" value={deducoes} onChange={(e) => setDeducoes(e.target.value)} placeholder="INSS, dependentes, livro-caixa"
            disabled={simplificado} className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 disabled:bg-stone-100" />
        </label>
      </div>
      <label className="mt-3 flex items-center gap-2 text-sm text-stone-700">
        <input type="checkbox" checked={simplificado} onChange={(e) => setSimplificado(e.target.checked)} />
        Usar o desconto simplificado mensal (R$ 607,20) no lugar das deduções
      </label>

      {temValor && (
        <div className="mt-5 rounded-xl bg-stone-50 p-4 text-sm">
          <dl className="space-y-1.5">
            <div className="flex justify-between"><dt>Base de cálculo</dt><dd>{brl(r.base)}</dd></div>
            <div className="flex justify-between"><dt>Imposto pela tabela</dt><dd>{brl(r.impostoTabela)}</dd></div>
            <div className="flex justify-between"><dt>(−) Redução da Lei 15.270/2025</dt><dd>{brl(r.reducao)}</dd></div>
            <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-bold text-stone-900"><dt>Imposto a pagar no mês</dt><dd>{brl(r.imposto)}</dd></div>
          </dl>
          <p className="mt-3 text-xs text-stone-500">
            Estimativa com as tabelas oficiais de 2026. A redução é calculada sobre o rendimento tributável, não sobre a base.
            Na declaração anual o imposto é recalculado com todas as suas rendas do ano.
          </p>
        </div>
      )}
    </section>
  );
}
