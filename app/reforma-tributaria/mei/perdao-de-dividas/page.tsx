import type { Metadata } from 'next';
import Link from 'next/link';
import AdSlot from '@/components/ads/AdSlot';
import { ADSENSE_SLOTS } from '@/_config/adsense';
import { RT_BASE } from '@/_config/reformaTributaria';
import { RtHero, RtFaq, RtRodape } from '../../_components/RtParts';

const URL = `${RT_BASE}/mei/perdao-de-dividas`;
const ATUALIZADO_EM = '14/12/2026';
const PGFN_FAQ = 'https://www.gov.br/pgfn/pt-br/servicos/perguntas-frequentes/perguntas-frequentes-perdao-do-mei';
const PGFN_NOTICIA = 'https://www.gov.br/pgfn/pt-br/assuntos/noticias/2026/pgfn-esclarece-regras-sobre-perdao-de-dividas-tributarias-para-meis';
const LC238 = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm';

export const metadata: Metadata = {
  title: { absolute: 'Perdão de dívidas do MEI (LC 238/2026): é automático? Quem tem direito' },
  description:
    'O perdão das dívidas do INSS do MEI vencidas até 13/10/2026 é automático, sem pedido (Portaria Conjunta RFB/PGFN 740/2026). Veja o que entra, o que fica de fora e a condição de pagar o DAS em dia de janeiro a junho de 2027.',
  alternates: { canonical: URL },
  openGraph: { title: 'Perdão de dívidas do MEI: quem tem direito e o que fazer', url: URL, type: 'article' },
};

const entra = [
  'Dívidas do MEI com a União de responsabilidade do próprio MEI, vencidas até 13 de outubro de 2026.',
  'A parte federal do DAS (a contribuição ao INSS), com juros, multas e encargos.',
  'Dívidas inscritas ou não em Dívida Ativa, em cobrança administrativa ou na Justiça.',
  'Dívidas que estavam em parcelamento, transação ou outro acordo, ativo ou já rescindido.',
];

const foraDoPerdao = [
  'ICMS e ISS que vão no DAS: são tributos do estado e do município, não da União.',
  'Dívidas com bancos e cartões: não são tributos. Para elas, o governo anunciou o Desenrola 3.0.',
  'O que já foi pago: a lei diz que o perdão não dá direito a restituição, compensação ou ressarcimento.',
  'Dívidas vencidas depois de 13 de outubro de 2026.',
];

const fontes = [
  { nome: 'Lei Complementar nº 238, de 21/10/2026, arts. 5º a 10 (Planalto)', url: LC238 },
  { nome: 'Lei Complementar nº 123/2006, art. 18-A (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm' },
  { nome: 'PGFN: perguntas frequentes sobre o perdão do MEI', url: PGFN_FAQ },
  { nome: 'PGFN: notícia "PGFN esclarece regras sobre perdão de dívidas tributárias para MEIs"', url: PGFN_NOTICIA },
  { nome: 'PGFN: portal Regularize (consulta de dívidas inscritas)', url: 'https://www.regularize.pgfn.gov.br/' },
  { nome: 'Portal do Simples Nacional: PGMEI (consulta de DAS em aberto)', url: 'https://www8.receita.fazenda.gov.br/SimplesNacional/' },
];

const faq = [
  {
    q: 'O perdão das dívidas do MEI é automático?',
    a: 'Sim. A Portaria Conjunta RFB/PGFN nº 740/2026, que regulamenta a LC 238/2026, tornou o perdão automático: o MEI não precisa fazer nenhum pedido, e as dívidas são extintas em 1º de janeiro de 2027. A exceção é quem discute a dívida na Justiça: nesse caso é preciso desistir da ação.',
  },
  {
    q: 'Quais dívidas do MEI são perdoadas?',
    a: 'As dívidas com a União de responsabilidade do MEI, vencidas até 13/10/2026, com juros, multas e encargos, inclusive as parceladas, inscritas em dívida ativa ou cobradas na Justiça. ICMS e ISS, que são de estados e municípios, não entram.',
  },
  {
    q: 'O que acontece se eu atrasar o DAS depois do perdão?',
    a: 'Para manter o perdão, o MEI precisa pagar em dia o DAS dos 6 meses seguintes: pela Portaria 740/2026, as competências de janeiro a junho de 2027. Se não pagar, o perdão é cancelado e a dívida antiga volta a ser cobrada.',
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
          intro="A Lei Complementar nº 238/2026 perdoa as dívidas do INSS do MEI vencidas até 13 de outubro de 2026. O perdão é automático, sem pedido. Veja o que entra, o que fica de fora e a condição para não perder o benefício."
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
              <strong>1º de janeiro de 2027</strong> (art. 10, II).
            </p>
            <p className="mt-3">
              A regulamentação saiu na <strong>Portaria Conjunta RFB/PGFN nº 740, de 22/10/2026</strong>. Ela tornou o perdão{' '}
              <strong>automático</strong>: segundo a{' '}
              <a href={PGFN_NOTICIA} target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">PGFN</a>, os
              microempreendedores &ldquo;não precisam fazer nenhum pedido&rdquo;. As dívidas são canceladas pela própria Receita
              e pela PGFN.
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
              O § 4º do art. 5º da lei exige que o MEI mantenha em dia a contribuição do DAS nos 6 meses seguintes. A Portaria
              740/2026 definiu quais são esses meses: as <strong>competências de janeiro a junho de 2027</strong> (DAS que vencem
              de fevereiro a julho de 2027). Se atrasar, o perdão é cancelado e a dívida antiga volta a ser cobrada.
            </p>
            <p className="mt-3">
              A exigência vale para os meses em que você ainda paga como MEI. Quem já deu baixa no MEI ou deixou de ser MEI não
              perde o perdão das dívidas da época em que era MEI.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Passo a passo</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                <strong>Não precisa pedir nada.</strong> O perdão é automático e as dívidas são extintas em 1º/01/2027.
              </li>
              <li>
                <strong>Confira o que você deve.</strong> DAS em aberto: no PGMEI, no Portal do Simples Nacional. Dívida já
                inscrita: no portal Regularize da PGFN. Depois de janeiro de 2027, confira se as dívidas perdoadas sumiram.
              </li>
              <li>
                <strong>Pague em dia o DAS de janeiro a junho de 2027.</strong> É a condição para manter o perdão.
              </li>
              <li>
                <strong>Tem processo na Justiça sobre a dívida?</strong> Nesse caso o perdão depende de você desistir da ação.
                Segundo a PGFN, a desistência não gera honorários advocatícios contra você. Veja como fazer nas{' '}
                <a href={PGFN_FAQ} target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">perguntas frequentes da PGFN</a>.
              </li>
              <li>
                <strong>Tinha parcelamento?</strong> Pela Portaria 740/2026, o parcelamento que só tinha dívidas perdoadas é
                encerrado em 1º/01/2027, e o que mistura dívidas perdoadas e não perdoadas é revisto sem pedido.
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
