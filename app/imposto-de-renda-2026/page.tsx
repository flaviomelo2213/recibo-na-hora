import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AdSlot from '@/components/ads/AdSlot';
import { ADSENSE_SLOTS } from '@/_config/adsense';
import { buildOpenGraph } from '@/lib/metadata';
import { buildFAQPage } from '@/lib/schema';
import CalculadoraIr from './CalculadoraIr';

const PATH = '/imposto-de-renda-2026';
const title = 'Imposto de Renda 2026 para autônomos: isenção até R$ 5 mil';
const description =
  'Como fica o IR de 2026 para autônomos: isenção até R$ 5 mil por mês, redução até R$ 7.350, tabelas oficiais, carnê-leão, RPA e calculadora grátis.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `https://www.recibonahora.com.br${PATH}` },
  openGraph: buildOpenGraph({ title, description, path: PATH, type: 'article' }),
};

const faq = [
  { q: 'Autônomo que recebe até R$ 5 mil por mês paga Imposto de Renda em 2026?', a: 'Em regra, não paga no mês. A Lei 15.270/2025 criou uma redução de até R$ 312,89 que zera o imposto para rendimentos tributáveis de até R$ 5 mil, contando o desconto simplificado ou deduções equivalentes. Vale para o carnê-leão e para o IR retido no RPA.' },
  { q: 'Quem ganha entre R$ 5 mil e R$ 7.350 tem desconto?', a: 'Sim. A redução é parcial: R$ 978,62 menos 0,133145 vezes o rendimento tributável do mês. Ela diminui até zerar em R$ 7.350. Acima disso vale a tabela progressiva normal.' },
  { q: 'A tabela do IR mudou em 2026?', a: 'As faixas e alíquotas da tabela mensal continuam as mesmas (isenção até R$ 2.428,80 de base e alíquota máxima de 27,5%). A novidade é a redução, aplicada depois do cálculo pela tabela.' },
  { q: 'Recebo de duas fontes, cada uma abaixo de R$ 5 mil. Fico isento?', a: 'Não necessariamente. Cada fonte pode não reter imposto no mês, mas na declaração anual a Receita soma tudo e pode cobrar a diferença. A isenção anual vai até R$ 60 mil de rendimentos tributáveis em 2026.' },
  { q: 'Quando a mudança aparece na declaração?', a: 'Na declaração de 2027, que considera os rendimentos de 2026. Nela vale a redução anual: imposto zerado até R$ 60 mil e redução parcial até R$ 88.200.' },
];

const thc = 'border border-stone-200 bg-stone-100 px-3 py-2 text-left font-semibold';
const tdc = 'border border-stone-200 px-3 py-2';

export default function Page() {
  return (
    <main className="page-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFAQPage(faq)) }} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <header className="article-hero mb-8">
          <Breadcrumb className="mb-6" items={[{ label: 'Início', href: '/' }, { label: 'Imposto de Renda 2026' }]} />
          <p className="text-xs font-medium text-stone-500 mb-3">Atualizado em 03/12/2026</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-900">{title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">
            Desde janeiro de 2026, quem tem rendimento tributável de até R$ 5 mil por mês deixa de pagar Imposto de Renda no
            mês, e quem recebe até R$ 7.350 paga menos. Veja como isso funciona no carnê-leão e no RPA, com as tabelas
            oficiais e uma calculadora.
          </p>
        </header>

        <CalculadoraIr />

        <article className="mt-10 space-y-8 text-stone-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O que mudou em 2026</h2>
            <p>
              A <strong>Lei 15.270/2025</strong> não mexeu nas faixas da tabela. Ela criou uma <strong>redução do imposto</strong>,
              aplicada depois do cálculo normal:
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead><tr><th className={thc}>Rendimento tributável no mês</th><th className={thc}>Redução do imposto</th></tr></thead>
                <tbody>
                  <tr><td className={tdc}>Até R$ 5.000,00</td><td className={tdc}>Até R$ 312,89, limitada ao imposto do mês</td></tr>
                  <tr><td className={tdc}>De R$ 5.000,01 a R$ 7.350,00</td><td className={tdc}>R$ 978,62 − (0,133145 × rendimento)</td></tr>
                  <tr><td className={tdc}>Acima de R$ 7.350,00</td><td className={tdc}>Sem redução</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              Atenção: a redução é calculada sobre o <strong>rendimento</strong> do mês, não sobre a base depois das deduções.
              Com o desconto simplificado (R$ 607,20), quem recebe R$ 5 mil chega a imposto zero.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Tabela progressiva mensal de 2026</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead><tr><th className={thc}>Base de cálculo</th><th className={thc}>Alíquota</th><th className={thc}>Parcela a deduzir</th></tr></thead>
                <tbody>
                  <tr><td className={tdc}>Até R$ 2.428,80</td><td className={tdc}>Isento</td><td className={tdc}>—</td></tr>
                  <tr><td className={tdc}>R$ 2.428,81 a R$ 2.826,65</td><td className={tdc}>7,5%</td><td className={tdc}>R$ 182,16</td></tr>
                  <tr><td className={tdc}>R$ 2.826,66 a R$ 3.751,05</td><td className={tdc}>15%</td><td className={tdc}>R$ 394,16</td></tr>
                  <tr><td className={tdc}>R$ 3.751,06 a R$ 4.664,68</td><td className={tdc}>22,5%</td><td className={tdc}>R$ 675,49</td></tr>
                  <tr><td className={tdc}>Acima de R$ 4.664,68</td><td className={tdc}>27,5%</td><td className={tdc}>R$ 908,73</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm">Dedução por dependente: R$ 189,59 por mês. Desconto simplificado mensal: R$ 607,20.</p>
          </section>

          <AdSlot slot={ADSENSE_SLOTS.articleMiddle} />

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Exemplo oficial: R$ 6.000 no mês</h2>
            <p>Usando o desconto simplificado, como no exemplo publicado pela Receita Federal:</p>
            <ol className="mt-3 list-decimal pl-5 space-y-1.5">
              <li>Base: R$ 6.000,00 − R$ 607,20 = R$ 5.392,80.</li>
              <li>Tabela (27,5%): R$ 5.392,80 × 27,5% − R$ 908,73 = R$ 574,29.</li>
              <li>Redução: R$ 978,62 − (0,133145 × R$ 6.000) = R$ 179,75.</li>
              <li>Imposto do mês: R$ 574,29 − R$ 179,75 = <strong>R$ 394,54</strong>.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Autônomo: carnê-leão e RPA</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Recebe de pessoa física:</strong> o imposto é pago todo mês pelo carnê-leão, já com a redução. Guarde os <Link href="/ferramentas/recibo-simples" className="text-amber-700 underline">recibos</Link> de cada pagamento.</li>
              <li><strong>Recebe de empresa sem ter CNPJ:</strong> a empresa retém o IR no <Link href="/ferramentas/recibo-rpa" className="text-amber-700 underline">RPA</Link>, também aplicando a redução sobre o valor do mês.</li>
              <li><strong>CNPJ técnico em 2027:</strong> parte dos autônomos precisará do <Link href="/reforma-tributaria/cnpj-tecnico" className="text-amber-700 underline">CNPJ da pessoa física</Link>, que não muda o Imposto de Renda.</li>
              <li><strong>Várias fontes no mesmo mês:</strong> cada uma calcula sozinha. Se a soma passar dos limites, a diferença aparece na declaração anual.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Declaração de 2027: isenção até R$ 60 mil no ano</h2>
            <p>Na declaração entregue em 2027 (rendimentos de 2026), vale a redução anual:</p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead><tr><th className={thc}>Rendimento tributável no ano</th><th className={thc}>Redução do imposto</th></tr></thead>
                <tbody>
                  <tr><td className={tdc}>Até R$ 60.000,00</td><td className={tdc}>Até R$ 2.694,15, limitada ao imposto do ano</td></tr>
                  <tr><td className={tdc}>De R$ 60.000,01 a R$ 88.200,00</td><td className={tdc}>R$ 8.429,73 − (0,095575 × rendimento)</td></tr>
                  <tr><td className={tdc}>Acima de R$ 88.200,00</td><td className={tdc}>Sem redução</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm">
              Para rendas muito altas (acima de R$ 600 mil por ano), a mesma lei criou um imposto mínimo e a retenção de 10%
              sobre dividendos acima de R$ 50 mil por mês pagos por uma mesma empresa.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Fontes desta página</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li><a href="https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026" className="text-amber-700 underline" target="_blank" rel="noopener noreferrer">Tributação de 2026</a> (Receita Federal: tabelas mensais e anuais)</li>
              <li><a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm" className="text-amber-700 underline" target="_blank" rel="noopener noreferrer">Lei nº 15.270/2025</a> (Planalto)</li>
            </ul>
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Conteúdo informativo. Para o seu caso, confira no simulador da Receita Federal ou com um contador.
            </p>
          </section>
        </article>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-stone-900 mb-4">Perguntas frequentes</h2>
          <div className="space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="ml-card p-4">
                <summary className="cursor-pointer font-semibold text-stone-900">{f.q}</summary>
                <p className="mt-2 text-stone-700">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
