import type { Metadata } from 'next';
import Link from 'next/link';
import AdSlot from '@/components/ads/AdSlot';
import { ADSENSE_SLOTS } from '@/_config/adsense';
import { RT_BASE } from '@/_config/reformaTributaria';
import { RtHero, RtFaq, RtRodape } from '../../_components/RtParts';

const URL = `${RT_BASE}/mei/perdao-de-dividas`;
const ATUALIZADO_EM = '04/12/2026';
const LC238 = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm';

export const metadata: Metadata = {
  title: { absolute: 'Perdão de dívidas do MEI (LC 238/2026): quem tem direito e o que fazer' },
  description:
    'A LC 238/2026 perdoa dívidas federais do MEI até 13/10/2026. Veja o que entra, o que fica de fora, a condição de manter o DAS em dia por 6 meses e o que fazer se você tem processo na Justiça.',
  alternates: { canonical: URL },
  openGraph: { title: 'Perdão de dívidas do MEI: quem tem direito e o que fazer', url: URL, type: 'article' },
};

const entra = [
  'Dívidas do MEI com a União de responsabilidade do próprio MEI, constituídas até 13 de outubro de 2026.',
  'A parte federal do DAS (a contribuição ao INSS), com juros, multas e encargos.',
  'Dívidas inscritas ou não em Dívida Ativa, em cobrança administrativa ou na Justiça.',
  'Dívidas que estavam em parcelamento, transação ou outro acordo, ativo ou já rescindido.',
];

const foraDoPerdao = [
  'ICMS e ISS que vão no DAS: são tributos do estado e do município, não da União.',
  'Dívidas com bancos e cartões: não são tributos. Para elas, o governo anunciou o Desenrola 3.0.',
  'O que já foi pago: a lei diz que o perdão não dá direito a restituição, compensação ou ressarcimento.',
  'Dívidas constituídas depois de 13 de outubro de 2026.',
];

const fontes = [
  { nome: 'Lei Complementar nº 238, de 21/10/2026, arts. 5º a 10 (Planalto)', url: LC238 },
  { nome: 'Lei Complementar nº 123/2006, art. 18-A (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm' },
  { nome: 'PGFN: portal Regularize (consulta de dívidas inscritas)', url: 'https://www.regularize.pgfn.gov.br/' },
  { nome: 'Portal do Simples Nacional: PGMEI (consulta de DAS em aberto)', url: 'https://www8.receita.fazenda.gov.br/SimplesNacional/' },
];

const faq = [
  {
    q: 'O perdão das dívidas do MEI é automático?',
    a: 'Em parte. A remissão é concedida pela própria lei (art. 5º da LC 238/2026), mas a baixa das dívidas, isto é, o cancelamento nos sistemas, depende de requerimento do MEI (art. 6º). Quem tem ação judicial sobre a dívida precisa comprovar a desistência no pedido. Como e onde pedir será definido por ato da PGFN, que ainda não foi publicado.',
  },
  {
    q: 'Quais dívidas do MEI são perdoadas?',
    a: 'As dívidas com a União de responsabilidade do MEI, constituídas até 13/10/2026, com juros, multas e encargos, inclusive as parceladas, inscritas em dívida ativa ou cobradas na Justiça. ICMS e ISS, que são de estados e municípios, não entram.',
  },
  {
    q: 'O que acontece se eu atrasar o DAS depois do perdão?',
    a: 'A lei exige manter em dia a contribuição do DAS com vencimento nos 6 meses seguintes à entrada em vigor da lei. Se não pagar, a remissão é cancelada.',
  },
  {
    q: 'Eu já paguei parte da dívida. Vou receber de volta?',
    a: 'Não. O § 3º do art. 5º diz que o perdão não dá direito a restituição, compensação ou ressarcimento do que já foi pago.',
  },
  {
    q: 'Deixei de ser MEI. Ainda tenho direito?',
    a: 'Sim, em regra. A lei diz que sair do MEI, ser excluído do Simples ou mudar o cadastro depois da publicação não tira o direito, salvo mudança com efeito retroativo que descaracterize o enquadramento.',
  },
  {
    q: 'Quando o perdão começa a valer?',
    a: 'A LC 238/2026 foi publicada em 21/10/2026 e produz efeitos a partir de 1º de janeiro de 2027 para o perdão das dívidas (art. 10, II).',
  },
];

export default function Page() {
  return (
    <main className="page-shell">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <RtHero
          crumb="Perdão de dívidas do MEI"
          atualizadoEm={ATUALIZADO_EM}
          titulo="Perdão de dívidas do MEI: quem tem direito e o que fazer"
          intro="A Lei Complementar nº 238/2026 perdoa as dívidas federais do MEI constituídas até 13 de outubro de 2026. Veja o que entra, o que fica de fora e a condição para não perder o benefício."
          semCta
        />

        <article className="space-y-8 text-stone-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O que diz a lei</h2>
            <p>
              O art. 5º da <a href={LC238} target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">LC nº 238/2026</a>{' '}
              concede <strong>remissão integral</strong> (perdão total) de dívidas com a União. O texto começa assim:
            </p>
            <blockquote className="mt-3 border-l-4 border-amber-400 bg-amber-50 p-4 text-stone-800">
              &ldquo;Fica concedida remissão integral dos créditos de titularidade da União, inscritos ou não em Dívida Ativa da
              União,&rdquo; [&hellip;] &ldquo;de responsabilidade de pessoas naturais regularmente enquadradas como
              microempreendedor individual (MEI)&rdquo; [&hellip;] &ldquo;até 13 de outubro de 2026&rdquo;.
            </blockquote>
            <p className="mt-3">
              Em palavras simples: se você é ou foi MEI e ficou devendo à União até 13/10/2026, essa dívida é perdoada, com
              juros e multas. A lei foi publicada em 21/10/2026 e o perdão produz efeitos a partir de{' '}
              <strong>1º de janeiro de 2027</strong> (art. 10, II). Para a dívida sair do sistema, porém, você vai precisar
              pedir a baixa (veja o passo a passo).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O que entra no perdão</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              {entra.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p className="mt-3 text-sm text-stone-600">
              A lei se refere à contribuição do art. 18-A, § 3º, V, &ldquo;a&rdquo;, da LC 123/2006, que é a parcela do INSS
              dentro do DAS, e às multas, juros e encargos ligados a ela.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O que fica de fora</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              {foraDoPerdao.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>

          <AdSlot slot={ADSENSE_SLOTS.articleMiddle} />

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">A condição para não perder o perdão</h2>
            <p>
              O § 4º do art. 5º exige que o MEI mantenha em dia a contribuição do DAS &ldquo;com vencimento nos 6 (seis) meses
              subsequentes à data de entrada em vigor desta Lei Complementar&rdquo;. Se atrasar, a remissão é cancelada.
            </p>
            <p className="mt-3">
              <strong>Atenção à data:</strong> a lei entrou em vigor na publicação (21/10/2026), mas o perdão só produz efeitos
              em 1º/01/2027. Ainda não há ato oficial dizendo qual é o primeiro dos 6 meses. Na prática, o mais seguro é{' '}
              <strong>pagar todo DAS em dia a partir de agora</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Passo a passo</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                <strong>Confira o que você deve.</strong> DAS em aberto: no PGMEI, no Portal do Simples Nacional. Dívida já
                inscrita: no portal Regularize da PGFN.
              </li>
              <li>
                <strong>Pague os DAS novos em dia.</strong> É a condição do § 4º para manter o perdão.
              </li>
              <li>
                <strong>Peça a baixa quando o pedido for aberto.</strong> O art. 6º diz que &ldquo;a baixa dos créditos
                remitidos&rdquo; fica &ldquo;condicionada a requerimento do beneficiário&rdquo;. Ou seja, a lei perdoa, mas a
                dívida só sai do sistema depois do seu pedido.
              </li>
              <li>
                <strong>Tem processo na Justiça sobre a dívida?</strong> No requerimento, você precisa comprovar que protocolou a
                desistência da ação e renunciou ao que pedia nela, só em relação às dívidas perdoadas. Essa extinção não gera
                honorários contra você só por esse motivo.
              </li>
              <li>
                <strong>Acompanhe a regulamentação.</strong> O art. 9º diz que um ato da Procuradoria-Geral da Fazenda Nacional
                (PGFN) vai disciplinar os arts. 5º a 7º. Até a publicação desse ato, não há formulário oficial nem prazo
                definido para o pedido.
              </li>
            </ol>
            <p className="mt-3 text-sm text-stone-600">
              Ninguém precisa pagar intermediário para receber o perdão. Desconfie de quem cobra para &ldquo;liberar&rdquo;
              o benefício.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Outras mudanças da mesma lei</h2>
            <p>
              A LC 238/2026 também aumenta o limite do MEI para R$ 110 mil em 2027 e R$ 140 mil em 2028, e muda as regras de nota
              fiscal e do nanoempreendedor. Veja em{' '}
              <Link href="/reforma-tributaria/mei" className="text-amber-700 underline">MEI em 2027: limite, nota fiscal e DAS</Link>.
              Todas as leis da reforma estão em{' '}
              <Link href="/reforma-tributaria/legislacao" className="text-amber-700 underline">Leis da Reforma Tributária</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Fontes desta página</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              {fontes.map((f) => (
                <li key={f.url}>
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">{f.nome}</a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-stone-500">
              Conteúdo informativo, baseado no texto da lei. Confirme sua situação com um contador ou na PGFN.
            </p>
          </section>
        </article>

        <RtFaq faq={faq} />
        <RtRodape atual="/reforma-tributaria/mei/perdao-de-dividas" />
      </div>
    </main>
  );
}
