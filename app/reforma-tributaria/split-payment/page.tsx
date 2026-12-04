import type { Metadata } from 'next';
import AdSlot from '@/components/ads/AdSlot';
import { ADSENSE_SLOTS } from '@/_config/adsense';
import { RT_BASE } from '@/_config/reformaTributaria';
import { RtHero, RtFaq, RtRodape } from '../_components/RtParts';

const URL = `${RT_BASE}/split-payment`;
const ATUALIZADO_EM = '04/12/2026';
const LC214 = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm';

const pilotos = [
  { quando: 'Março de 2027', oque: 'Piloto com transferência entre contas do mesmo banco (TEF).' },
  { quando: 'Abril de 2027', oque: 'Testes com TED e Pix estático.' },
  { quando: 'Julho de 2027', oque: 'Piloto com boleto, Pix dinâmico e Pix automático; TEF passa ao modelo definitivo.' },
  { quando: 'Agosto de 2027', oque: 'TED e Pix estático no modelo definitivo.' },
  { quando: 'Outubro de 2027', oque: 'Boleto, Pix dinâmico e Pix automático disponíveis para todas as empresas clientes dos bancos.' },
];

export const metadata: Metadata = {
  title: { absolute: 'Split payment na Reforma Tributária: o que é, quando começa e exemplo' },
  description: 'Split payment é a separação da CBS e do IBS na hora do pagamento. Veja um exemplo, o calendário de testes de 2027 por Pix, TED e boleto, o que diz a LC 214/2025 e o que muda para quem vende.',
  alternates: { canonical: URL },
  openGraph: { title: 'Split payment: o que é e como funciona', url: URL, type: 'article' },
};

const faq = [
  { q: 'O split payment já está valendo?', a: 'Não. A Receita Federal prevê disponibilizar o sistema no segundo semestre de 2027, de forma opcional e só para vendas entre empresas.' },
  { q: 'Quando o split payment fica obrigatório?', a: 'Ainda não há data confirmada. A Receita trabalha com a obrigatoriedade nas vendas entre empresas a partir de 2028, mas diz que depende de bancos e meios de pagamento estarem prontos.' },
  { q: 'O consumidor vai pagar mais por causa do split payment?', a: 'Não. O split payment não cria imposto novo: só muda o momento e a forma de recolher a CBS e o IBS. Segundo a Receita, o consumidor final não deve perceber diferença.' },
  { q: 'Vale para Pix e cartão?', a: 'Na primeira fase, o split vale para operações entre empresas feitas por transferência, boleto e Pix. No calendário de testes apresentado pelos bancos, TED e Pix estático entram em abril de 2027 e boleto e Pix dinâmico em julho. Cartões e vendas para pessoa física ficam para depois.' },
  { q: 'Qual lei criou o split payment?', a: 'A Lei Complementar nº 214/2025, nos arts. 31 a 36. O art. 35 deixa a implantação gradual para um ato conjunto da Receita Federal e do Comitê Gestor do IBS.' },
];

export default function Page() {
  return (
    <main className="page-shell">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <RtHero
          crumb="Split payment"
          atualizadoEm={ATUALIZADO_EM}
          titulo="Split payment: o que é e como funciona"
          intro="Split payment é a separação do imposto no momento do pagamento: a parte da CBS e do IBS vai direto para o governo, e o vendedor recebe o restante. Veja um exemplo e quando começa."
        />

        <article className="space-y-8 text-stone-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Como funciona, com um exemplo</h2>
            <p>Hoje a empresa recebe o valor inteiro da venda e paga os impostos depois, na apuração do mês. Com o split payment:</p>
            <ol className="mt-3 list-decimal pl-5 space-y-1.5">
              <li>Uma empresa compra R$ 1.113 de outra: R$ 1.000 do produto e R$ 113 de CBS e IBS.</li>
              <li>Na hora do pagamento (Pix, boleto ou transferência), o sistema separa os R$ 113.</li>
              <li>Os R$ 113 vão direto para o governo; o vendedor recebe R$ 1.000.</li>
              <li>Quem comprou fica com o crédito garantido, porque o imposto já foi pago.</li>
            </ol>
            <p className="mt-3 text-sm text-stone-500">Valores ilustrativos, com a alíquota de 2027 usada na nossa calculadora.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Quando começa</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>2026:</strong> testes internos, sem cobrança.</li>
              <li><strong>Segundo semestre de 2027:</strong> o sistema fica disponível de forma <strong>opcional</strong>, só entre empresas, por transferência, boleto e Pix.</li>
              <li><strong>Depois:</strong> a Receita trabalha com a obrigatoriedade entre empresas a partir de 2028, mas ainda não há data confirmada.</li>
              <li><strong>Mais adiante:</strong> ampliação para vendas a consumidores.</li>
            </ul>
            <h3 className="mt-5 text-lg font-bold text-stone-900">Calendário de testes dos bancos (previsão)</h3>
            <p className="mt-2">
              Em 10/11/2026, representantes dos bancos apresentaram um calendário de pilotos para 2027, sempre com adesão
              facultativa e só entre empresas:
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-stone-500">
                    <th className="py-2 pr-3">Quando</th><th className="py-2">O que</th>
                  </tr>
                </thead>
                <tbody>
                  {pilotos.map((p) => (
                    <tr key={p.quando} className="border-b last:border-0 align-top">
                      <td className="py-2 pr-3 font-semibold text-stone-900 whitespace-nowrap">{p.quando}</td>
                      <td className="py-2">{p.oque}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-stone-600">
              É uma previsão operacional dos bancos, não uma obrigação definida pelo governo. Vendas a consumidor final e
              pagamentos com cartão ficaram fora desse calendário.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O que diz a lei</h2>
            <p>
              O split payment está nos arts. 31 a 36 da <a href={LC214} target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">LC nº 214/2025</a>.
              Pelo art. 31, os prestadores de serviço de pagamento &ldquo;deverão segregar e recolher ao Comitê Gestor do IBS e à
              RFB, no momento da liquidação financeira da transação&rdquo; os valores de IBS e CBS.
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5">
              <li><strong>Procedimento padrão (art. 32):</strong> o banco consulta o sistema da Receita e do Comitê Gestor e separa só o imposto que ainda falta pagar.</li>
              <li><strong>Procedimento simplificado (art. 33):</strong> opcional, com um percentual fixo. O valor recolhido assim não gera crédito para a empresa que compra.</li>
              <li><strong>Implantação (art. 35, § 2º):</strong> um ato conjunto da Receita e do Comitê Gestor &ldquo;estabelecerá a implementação gradual do split payment&rdquo; e pode prever casos em que ele será facultativo.</li>
            </ul>
            <p className="mt-3">
              Para entender o crédito que o split payment garante a quem compra, veja{' '}
              <a href="/reforma-tributaria/creditos-ibs-cbs" className="text-amber-700 underline">Créditos de IBS e CBS</a>.
            </p>
          </section>

          <AdSlot slot={ADSENSE_SLOTS.articleMiddle} />

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O que muda para quem vende</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Caixa:</strong> o dinheiro do imposto não passa mais pela conta da empresa. Quem usava esse valor como capital de giro até a data do pagamento precisa se planejar.</li>
              <li><strong>Sistemas:</strong> a nota fiscal e o pagamento precisam estar ligados, para o banco saber quanto separar.</li>
              <li><strong>Menos risco para o cliente:</strong> quem compra tem o crédito garantido mesmo se o fornecedor não pagar os impostos.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">E o MEI e o Simples Nacional?</h2>
            <p>
              A primeira fase começa pelas empresas que pagam CBS e IBS pelo regime regular, incluindo as do Simples que
              escolheram o modelo híbrido. Para o MEI e para o Simples que paga tudo no DAS, a regra ainda não está fechada:
              a Receita informou que a previsão é que o split alcance também a parcela de CBS e IBS que vai no DAS, mas não
              os demais tributos. Acompanhe esta página: vamos atualizar quando sair a regulamentação.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O que não muda para quem compra</h2>
            <p>
              Para o consumidor, nada muda na hora de pagar: o preço é o mesmo e o pagamento é feito do jeito de sempre. O
              split payment não cria imposto novo; só muda <em>quando</em> e <em>como</em> a CBS e o IBS chegam ao governo.
            </p>
            <p className="mt-3">
              Quer saber quanto de CBS e IBS há num valor? Use a{' '}
              <a href="/reforma-tributaria/calculadora" className="text-amber-700 underline">calculadora da reforma tributária</a>.
            </p>
          </section>
        </article>

        <RtFaq faq={faq} />
        <RtRodape atual="/reforma-tributaria/split-payment" />
      </div>
    </main>
  );
}
