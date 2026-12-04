import type { Metadata } from 'next';
import Link from 'next/link';
import AdSlot from '@/components/ads/AdSlot';
import { ADSENSE_SLOTS } from '@/_config/adsense';
import { RT_BASE } from '@/_config/reformaTributaria';
import { RtHero, RtFaq, RtRodape } from '../_components/RtParts';

const URL = `${RT_BASE}/creditos-ibs-cbs`;
const ATUALIZADO_EM = '04/12/2026';
const LC214 = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm';

export const metadata: Metadata = {
  title: { absolute: 'Créditos de IBS e CBS: como funciona a compensação e o ressarcimento' },
  description:
    'Como a empresa desconta o IBS e a CBS pagos nas compras (não cumulatividade), a ordem de compensação, o prazo de 5 anos e os prazos de ressarcimento de 30, 60 e 180 dias da LC 214/2025.',
  alternates: { canonical: URL },
  openGraph: { title: 'Créditos de IBS e CBS: compensação e ressarcimento', url: URL, type: 'article' },
};

const regras = [
  { regra: 'Quando o crédito nasce', base: 'Art. 47, caput', explica: 'Quando o imposto da compra foi efetivamente pago (extinto), por qualquer forma do art. 27, como o split payment.' },
  { regra: 'Nota fiscal obrigatória', base: 'Art. 47, § 1º, II', explica: 'Sem documento fiscal eletrônico idôneo, não há crédito.' },
  { regra: 'IBS com IBS, CBS com CBS', base: 'Art. 47, § 1º, I', explica: 'Crédito de IBS não paga CBS, e vice-versa.' },
  { regra: 'Sem crédito em compra isenta', base: 'Art. 49', explica: 'Compras imunes, isentas, com alíquota zero, diferimento ou suspensão não geram crédito, salvo crédito presumido.' },
  { regra: 'Sem crédito de uso pessoal', base: 'Art. 47 e art. 57', explica: 'Bens e serviços de uso ou consumo pessoal não geram crédito.' },
  { regra: 'Prazo para usar', base: 'Art. 54', explica: 'O crédito vence em 5 anos.' },
  { regra: 'Sem correção', base: 'Art. 53, § 2º', explica: 'O crédito é usado pelo valor nominal, sem atualização.' },
  { regra: 'Não pode vender o crédito', base: 'Art. 55', explica: 'É proibido transferir crédito para outra pessoa, salvo fusão, cisão ou incorporação.' },
];

const prazos = [
  { prazo: 'Até 30 dias', quem: 'Contribuinte em programa de conformidade, em pedidos que se enquadrem no art. 40', base: 'Art. 39, § 3º, I' },
  { prazo: 'Até 60 dias', quem: 'Pedidos que se enquadrem no art. 40 (ativo imobilizado ou valor até 150% da média dos últimos 24 meses)', base: 'Art. 39, § 3º, II' },
  { prazo: 'Até 180 dias', quem: 'Demais casos, contados da data do pedido', base: 'Art. 39, § 3º, III' },
];

const faq = [
  {
    q: 'O que é crédito de IBS e CBS?',
    a: 'É o valor de IBS e CBS que a empresa pagou nas compras e pode descontar do imposto das suas vendas. É a chamada não cumulatividade: cada etapa paga imposto só sobre o valor que acrescentou.',
  },
  {
    q: 'Posso usar crédito de IBS para pagar CBS?',
    a: 'Não. O art. 47, § 1º, I, da LC 214/2025 proíbe, em qualquer hipótese, compensar crédito de IBS com CBS devida, e vice-versa.',
  },
  {
    q: 'Quanto tempo a Receita tem para devolver o saldo credor?',
    a: 'Até 30, 60 ou 180 dias, conforme o caso (art. 39, § 3º). Se não houver resposta no prazo, o crédito é ressarcido nos 15 dias seguintes (art. 39, § 4º).',
  },
  {
    q: 'Empresa do Simples Nacional gera ou usa crédito?',
    a: 'Quem paga CBS e IBS dentro do DAS não pode apropriar créditos desses tributos (art. 47, § 9º, I). Para quem compra de uma empresa do Simples que paga tudo no DAS, o crédito recebido tende a ser pequeno. A empresa do Simples pode optar por pagar CBS e IBS por fora, no regime regular, para gerar e usar créditos.',
  },
  {
    q: 'O crédito perde validade?',
    a: 'Sim. O direito de usar o crédito acaba em 5 anos (art. 54).',
  },
];

export default function Page() {
  return (
    <main className="page-shell">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <RtHero
          crumb="Créditos de IBS e CBS"
          atualizadoEm={ATUALIZADO_EM}
          titulo="Créditos de IBS e CBS: como funciona a compensação e o ressarcimento"
          intro="No sistema novo, a empresa desconta o IBS e a CBS que pagou nas compras do imposto das suas vendas. Veja quando o crédito nasce, em que ordem ele é usado e em quanto tempo o saldo é devolvido, artigo por artigo da LC 214/2025."
        />

        <article className="space-y-8 text-stone-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Como funciona, com um exemplo</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>Uma loja compra mercadorias por R$ 1.000, com R$ 100 de CBS e IBS destacados na nota.</li>
              <li>A loja vende essas mercadorias por R$ 2.000, com R$ 200 de CBS e IBS.</li>
              <li>Ela desconta os R$ 100 da compra e recolhe só a diferença: R$ 100.</li>
            </ol>
            <p className="mt-3 text-sm text-stone-500">
              Valores ilustrativos, com alíquota de 10% para facilitar a conta. Na prática, o crédito de CBS e o de IBS são
              calculados e usados separadamente.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Quando a empresa tem direito ao crédito</h2>
            <p>O ponto de partida é o art. 47 da <a href={LC214} target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">LC nº 214/2025</a>:</p>
            <blockquote className="mt-3 border-l-4 border-amber-400 bg-amber-50 p-4 text-stone-800">
              O contribuinte &ldquo;poderá apropriar créditos do IBS e da CBS quando ocorrer a extinção por qualquer das
              modalidades previstas no art. 27&rdquo; dos débitos das operações em que for adquirente.
            </blockquote>
            <p className="mt-3">
              Em palavras simples: o crédito existe quando o imposto da compra foi pago, seja pelo fornecedor, seja pelo{' '}
              <Link href="/reforma-tributaria/split-payment" className="text-amber-700 underline">split payment</Link>. Enquanto o
              split payment não funciona, o art. 48 dispensa essa exigência, desde que a nota da compra tenha os valores
              corretos de IBS e CBS destacados.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-stone-500">
                    <th className="py-2 pr-3">Regra</th><th className="py-2 pr-3">Artigo</th><th className="py-2">O que significa</th>
                  </tr>
                </thead>
                <tbody>
                  {regras.map((r) => (
                    <tr key={r.regra} className="border-b last:border-0 align-top">
                      <td className="py-2 pr-3 font-semibold text-stone-900">{r.regra}</td>
                      <td className="py-2 pr-3 whitespace-nowrap">{r.base}</td>
                      <td className="py-2">{r.explica}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <AdSlot slot={ADSENSE_SLOTS.articleMiddle} />

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Em que ordem o crédito é usado (compensação)</h2>
            <p>
              O art. 53 diz que os créditos de cada período &ldquo;poderão ser utilizados, na seguinte ordem&rdquo;:
            </p>
            <ol className="mt-3 list-decimal pl-5 space-y-1.5">
              <li>para pagar saldo a recolher já vencido de meses anteriores;</li>
              <li>para pagar o imposto do próprio mês;</li>
              <li>para pagar o imposto dos meses seguintes, ou, no lugar disso, pedir o ressarcimento (art. 53, § 1º).</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Ressarcimento: quando sobra crédito</h2>
            <p>
              Quem acumula mais crédito do que imposto a pagar pode pedir a devolução do saldo (art. 39). Os prazos máximos são:
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-stone-500">
                    <th className="py-2 pr-3">Prazo</th><th className="py-2 pr-3">Para quem</th><th className="py-2">Artigo</th>
                  </tr>
                </thead>
                <tbody>
                  {prazos.map((p) => (
                    <tr key={p.prazo} className="border-b last:border-0 align-top">
                      <td className="py-2 pr-3 font-semibold text-stone-900 whitespace-nowrap">{p.prazo}</td>
                      <td className="py-2 pr-3">{p.quem}</td>
                      <td className="py-2 whitespace-nowrap">{p.base}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              Se o Fisco não responder no prazo, &ldquo;o crédito será ressarcido ao contribuinte nos 15 (quinze) dias
              subsequentes&rdquo; (art. 39, § 4º).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">E o Simples Nacional e o MEI?</h2>
            <p>
              Quem paga CBS e IBS dentro do DAS não apropria créditos desses tributos (art. 47, § 9º, I). Para quem compra
              deles, o crédito recebido tende a ser pequeno, porque a parcela de CBS e IBS dentro do DAS é menor. Veja como isso afeta
              o preço em{' '}
              <Link href="/reforma-tributaria/simples-nacional" className="text-amber-700 underline">Reforma Tributária no Simples Nacional</Link>{' '}
              e em <Link href="/reforma-tributaria/mei" className="text-amber-700 underline">MEI em 2027</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Quando isso começa</h2>
            <p>
              Em 2026 o IBS e a CBS estão em fase de teste. A CBS passa a ser cobrada em 2027, e o IBS sobe aos poucos até 2033.
              Veja cada etapa no <Link href="/reforma-tributaria/cronograma" className="text-amber-700 underline">cronograma</Link>{' '}
              e as leis em <Link href="/reforma-tributaria/legislacao" className="text-amber-700 underline">Leis da Reforma Tributária</Link>.
              Detalhes de operação, como o pedido de ressarcimento, dependem de regulamento da Receita Federal e do Comitê
              Gestor do IBS.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Fontes desta página</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li>
                <a href={LC214} target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">
                  Lei Complementar nº 214/2025, arts. 39, 40, 47 a 49 e 53 a 57 (Planalto, texto compilado)
                </a>
              </li>
            </ul>
            <p className="mt-3 text-sm text-stone-500">
              Conteúdo informativo, baseado no texto da lei. Para a apuração da sua empresa, consulte um contador.
            </p>
          </section>
        </article>

        <RtFaq faq={faq} />
        <RtRodape atual="/reforma-tributaria/creditos-ibs-cbs" />
      </div>
    </main>
  );
}
