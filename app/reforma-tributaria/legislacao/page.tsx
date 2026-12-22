import type { Metadata } from 'next';
import Link from 'next/link';
import AdSlot from '@/components/ads/AdSlot';
import { ADSENSE_SLOTS } from '@/_config/adsense';
import { RT_BASE } from '@/_config/reformaTributaria';
import { RtHero, RtFaq, RtRodape } from '../_components/RtParts';

const URL = `${RT_BASE}/legislacao`;
const ATUALIZADO_EM = '21/12/2026';

export const metadata: Metadata = {
  title: { absolute: 'Leis da Reforma Tributária: LC 214, LC 227, LC 238 e o que está em andamento' },
  description:
    'Todas as normas da Reforma Tributária em um lugar: EC 132/2023, LC 214/2025, LC 227/2026, LC 238/2026 (MEI), decretos e resoluções, com os artigos mais importantes explicados e o que ainda falta regulamentar.',
  alternates: { canonical: URL },
  openGraph: { title: 'Leis da Reforma Tributária, artigo por artigo', url: URL, type: 'article' },
};

interface Norma {
  nome: string;
  data: string;
  url: string;
  resumo: string;
  artigos: { ref: string; texto: string; pagina?: string }[];
}

const normas: Norma[] = [
  {
    nome: 'Emenda Constitucional nº 132/2023',
    data: '20/12/2023',
    url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm',
    resumo: 'Muda a Constituição e cria a base da reforma: CBS (federal), IBS (estados e municípios) e Imposto Seletivo, no lugar de PIS, Cofins, IPI, ICMS e ISS.',
    artigos: [],
  },
  {
    nome: 'Lei Complementar nº 214/2025',
    data: '16/01/2025',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm',
    resumo: 'A lei principal: institui o IBS, a CBS e o Imposto Seletivo e define quem paga, como calcula, créditos, split payment e regimes especiais. Foi alterada pela LC 227/2026.',
    artigos: [
      { ref: 'Art. 21', texto: 'Quem é contribuinte: quem fornece bens ou serviços como atividade econômica, de modo habitual ou de forma profissional. O § 1º obriga o contribuinte a se inscrever nos cadastros do IBS e da CBS.', pagina: '/reforma-tributaria/cnpj-tecnico' },
      { ref: 'Arts. 31 a 36', texto: 'Split payment: o imposto é separado e recolhido na liquidação do pagamento. A implantação é gradual e pode ser facultativa em alguns casos, por ato conjunto da Receita e do Comitê Gestor (art. 35, § 2º).', pagina: '/reforma-tributaria/split-payment' },
      { ref: 'Arts. 39 e 40', texto: 'Ressarcimento do saldo credor em até 30, 60 ou 180 dias.', pagina: '/reforma-tributaria/creditos-ibs-cbs' },
      { ref: 'Arts. 47 a 57', texto: 'Não cumulatividade: quando nasce o crédito, a ordem de compensação, o prazo de 5 anos e o que não gera crédito.', pagina: '/reforma-tributaria/creditos-ibs-cbs' },
    ],
  },
  {
    nome: 'Lei Complementar nº 227/2026',
    data: '13/01/2026',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp227.htm',
    resumo: 'Cria o Comitê Gestor do IBS, que vai editar o regulamento único do imposto, coordenar a arrecadação e dividir o dinheiro entre estados e municípios. Também altera a LC 214/2025. Foi sancionada com vetos.',
    artigos: [],
  },
  {
    nome: 'Lei Complementar nº 238/2026',
    data: '21/10/2026',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm',
    resumo: 'Lei do MEI: limite de R$ 110 mil em 2027 e R$ 140 mil em 2028, até 2 empregados e perdão das dívidas federais do MEI até 13/10/2026.',
    artigos: [
      { ref: 'Arts. 5º e 6º', texto: 'Remissão (perdão) das dívidas do INSS do MEI com a União vencidas até 13/10/2026, com a condição de manter o DAS em dia nos 6 meses seguintes.', pagina: '/reforma-tributaria/mei/perdao-de-dividas' },
      { ref: 'Art. 9º', texto: 'Regulamentação do perdão: feita pela Portaria Conjunta RFB/PGFN nº 740/2026 (veja abaixo).', pagina: '/reforma-tributaria/mei/perdao-de-dividas' },
      { ref: 'Art. 10', texto: 'Efeitos em 1º/01/2027 (perdão e limite de R$ 110 mil) e em 1º/01/2028 (limite de R$ 140 mil).', pagina: '/reforma-tributaria/mei' },
    ],
  },
  {
    nome: 'Portaria Conjunta RFB/PGFN nº 740/2026',
    data: '22/10/2026',
    url: 'https://www.gov.br/pgfn/pt-br/servicos/perguntas-frequentes/perguntas-frequentes-perdao-do-mei',
    resumo: 'Regulamenta o perdão de dívidas do MEI da LC 238/2026: o perdão é automático, sem pedido, e as dívidas são extintas em 1º/01/2027. Para não perder o benefício, o MEI precisa pagar em dia o DAS de janeiro a junho de 2027.',
    artigos: [{ ref: 'Portaria', texto: 'Perdão automático, condição de pagamento em dia e o caso de quem tem ação na Justiça.', pagina: '/reforma-tributaria/mei/perdao-de-dividas' }],
  },
  {
    nome: 'Decreto nº 13.140/2026',
    data: '21/10/2026',
    url: 'https://legis.senado.leg.br/norma/44277094',
    resumo: 'Simplifica obrigações de nanoempreendedores e MEIs: dispensa de CNPJ e de nota fiscal eletrônica nas obrigações federais para o nanoempreendedor, salvo opção pelo regime regular.',
    artigos: [{ ref: 'Decreto', texto: 'Regras de nota fiscal do MEI e do nanoempreendedor.', pagina: '/reforma-tributaria/mei' }],
  },
  {
    nome: 'Resoluções CGSN nº 195 e 196/2026',
    data: 'Out. e nov. de 2026',
    url: 'https://agenciagov.ebc.com.br/noticias/202611/comite-gestor-do-simples-nacional-publica-novas-regras-para-o-simples-nacional-e-para-a-transicao-da-reforma-tributaria',
    resumo: 'Comitê Gestor do Simples Nacional: DASN-Simei como documento fiscal nas vendas do MEI a pessoa física e regras do Simples na transição.',
    artigos: [{ ref: 'Resoluções', texto: 'Nota fiscal do MEI a partir de 2027 e Simples na transição.', pagina: '/reforma-tributaria/simples-nacional' }],
  },
  {
    nome: 'Resolução do Senado Federal nº 61/2026 (alíquota da CBS)',
    data: '10/12/2026 (DOU de 11/12/2026)',
    url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/176876',
    resumo: 'Fixa a alíquota de referência da CBS de 2027 em 10,5% (o TCU havia calculado 11,3%) e o redutor de 39,7% nas compras do governo. Aprovada pelo Senado em 09/12/2026 como PRS 76/2026 e promulgada em 10/12/2026.',
    artigos: [
      { ref: 'Art. 1º', texto: '"A alíquota de referência da Contribuição Social sobre Bens e Serviços (CBS) é de 10,5%" em 2027. Com o desconto de 0,1 ponto da lei, a CBS cheia fica em 10,4%.', pagina: '/reforma-tributaria/cbs' },
      { ref: 'Art. 2º', texto: 'Redutor de 39,7% em 2027 nas compras da União, autarquias e fundações.', pagina: '/reforma-tributaria/cbs' },
    ],
  },
  {
    nome: 'Ato Conjunto RFB/CGIBS nº 15/2026 (prazos de pagamento em 2027)',
    data: '14/12/2026',
    url: 'https://www.cgibs.gov.br/upload/arquivos/202612/16081724-ato-conjunto-rfb-cgibs-15-14-12-dou.pdf',
    resumo: 'Define quando pagar a CBS e o IBS apurados de janeiro a outubro de 2027: um valor estimado até o último dia útil do mês seguinte e o saldo no 2º mês seguinte (último dia útil até maio; dia 15 de junho em diante).',
    artigos: [{ ref: 'Arts. 2º a 4º', texto: 'Prazos do saldo e do valor estimado. Exemplo: CBS de janeiro de 2027, estimativa até 26/02/2027 e saldo até 31/03/2027.', pagina: '/reforma-tributaria/cronograma' }],
  },
  {
    nome: 'Ato Conjunto RFB/CGIBS nº 8/2026 (dispensa de CNPJ até 2028)',
    data: '13/11/2026',
    url: 'https://www.cgibs.gov.br/upload/arquivos/202611/18223257-ato-conjunto-n-8-2026-dispensa-cnpj-pf-2028-e-tac-assinado-1.pdf',
    resumo: 'Dispensa da inscrição no CNPJ, de 1º/01/2027 a 31/12/2028, o produtor rural pessoa física e o transportador autônomo de carga que não são contribuintes do IBS e da CBS.',
    artigos: [{ ref: 'Art. 2º', texto: 'Vale para quem "não tenha optado pelo regime regular do IBS e da CBS".', pagina: '/reforma-tributaria/cnpj-tecnico' }],
  },
  {
    nome: 'Medida Provisória nº 1.399/2026',
    data: '2026',
    url: 'https://legis.senado.leg.br/norma/44331919',
    resumo: 'Prevê o início do Imposto Seletivo em 2 de fevereiro de 2027 e as alíquotas. Precisa ser aprovada pelo Congresso.',
    artigos: [{ ref: 'MP', texto: 'Produtos e alíquotas do Imposto Seletivo.', pagina: '/reforma-tributaria/imposto-seletivo' }],
  },
];

const emAndamento = [
  { tema: 'Implantação gradual do split payment', situacao: 'Depende de ato conjunto da Receita e do Comitê Gestor do IBS (art. 35, § 2º, da LC 214/2025).', prazo: 'Testes previstos para 2027', pagina: '/reforma-tributaria/split-payment' },
  { tema: 'Imposto Seletivo', situacao: 'MP 1.399/2026 em análise na comissão mista do Congresso, sem votação registrada. Tranca a pauta desde 19/12/2026.', prazo: 'Votação até 12/02/2027; início previsto em 02/02/2027', pagina: '/reforma-tributaria/imposto-seletivo' },
  { tema: 'Vetos da LC 227/2026', situacao: 'Veto nº 8/2026 ainda não votado pelo Congresso; tranca a pauta desde 04/03/2026.', prazo: 'Sem data', pagina: '/reforma-tributaria/ibs' },
  { tema: 'CNPJ da pessoa física (2ª versão)', situacao: 'A Receita prevê a 2ª versão do cadastro, com baixa, comprovantes e a categoria de transportador autônomo de carga.', prazo: '1º trimestre de 2027', pagina: '/reforma-tributaria/cnpj-tecnico' },
];

const mudancas = [
  { data: '16/12/2026', texto: 'Publicado o Ato Conjunto RFB/CGIBS nº 15/2026 (assinado em 14/12), com os prazos para pagar CBS e IBS em 2027. Cronograma atualizado em 21/12.' },
  { data: '15/12/2026', texto: 'Receita publica página de orientação sobre o CNPJ técnico, com o teste "Preciso de CNPJ?".' },
  { data: '11/12/2026', texto: 'Publicada no Diário Oficial a Resolução do Senado nº 61/2026: CBS de 10,5% em 2027 e redutor de 39,7% nas compras públicas.' },
  { data: '09/12/2026', texto: 'Senado aprova a alíquota de referência da CBS de 2027 em 10,5% (PRS 76/2026). Calculadora e páginas atualizadas em 14/12.' },
  { data: '04/12/2026', texto: 'Novas páginas: perdão de dívidas do MEI e créditos de IBS e CBS. Calendário de testes do split payment atualizado.' },
  { data: '30/11/2026', texto: 'Receita abre a primeira versão do cadastro do CNPJ da pessoa física (PFAE).' },
  { data: '18/11/2026', texto: 'Publicado o Ato Conjunto RFB/CGIBS nº 8/2026: produtor rural pessoa física e transportador autônomo de carga não contribuintes dispensados do CNPJ até 31/12/2028.' },
  { data: '28/10/2026', texto: 'TCU calcula a alíquota de referência da CBS de 2027 em 11,3%.' },
  { data: '22/10/2026', texto: 'Portaria Conjunta RFB/PGFN nº 740/2026 regulamenta o perdão automático das dívidas do MEI.' },
  { data: '21/10/2026', texto: 'Sancionada a LC 238/2026 (MEI) e publicado o Decreto 13.140/2026.' },
  { data: '13/01/2026', texto: 'Sancionada a LC 227/2026, que cria o Comitê Gestor do IBS.' },
];

const faq = [
  {
    q: 'Qual é a lei da Reforma Tributária?',
    a: 'A base está na Emenda Constitucional nº 132/2023. As regras práticas estão na Lei Complementar nº 214/2025, alterada pela LC nº 227/2026, que também criou o Comitê Gestor do IBS.',
  },
  {
    q: 'A Reforma Tributária já está valendo?',
    a: 'Sim, em fase de teste. Em 2026 a CBS e o IBS aparecem na nota com alíquotas simbólicas. A CBS passa a ser cobrada em 2027, e a troca de ICMS e ISS pelo IBS vai até 2033.',
  },
  {
    q: 'Onde leio o texto oficial das leis?',
    a: 'No site do Planalto (planalto.gov.br). Todos os links desta página levam para o texto oficial.',
  },
];

export default function Page() {
  return (
    <main className="page-shell">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <RtHero
          crumb="Leis da Reforma Tributária"
          atualizadoEm={ATUALIZADO_EM}
          titulo="Leis da Reforma Tributária: o que cada norma diz e o que está em andamento"
          intro="As normas da Reforma Tributária em um só lugar, com link para o texto oficial, os artigos que mais afetam autônomos, MEIs e pequenas empresas e a lista do que ainda depende de regulamentação."
          semCta
        />

        <article className="space-y-8 text-stone-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O que ainda está em andamento</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-stone-500">
                    <th className="py-2 pr-3">Tema</th><th className="py-2 pr-3">Situação</th><th className="py-2">Prazo</th>
                  </tr>
                </thead>
                <tbody>
                  {emAndamento.map((e) => (
                    <tr key={e.tema} className="border-b last:border-0 align-top">
                      <td className="py-2 pr-3 font-semibold text-stone-900">
                        <Link href={e.pagina} className="text-amber-700 underline">{e.tema}</Link>
                      </td>
                      <td className="py-2 pr-3">{e.situacao}</td>
                      <td className="py-2">{e.prazo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">As normas, uma por uma</h2>
            <div className="space-y-5">
              {normas.map((n) => (
                <div key={n.nome} className="ml-card p-5">
                  <h3 className="text-lg font-bold text-stone-900">
                    <a href={n.url} target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">{n.nome}</a>
                  </h3>
                  <p className="text-xs text-stone-500 mt-1">{n.data}</p>
                  <p className="mt-2">{n.resumo}</p>
                  {n.artigos.length > 0 && (
                    <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm">
                      {n.artigos.map((a) => (
                        <li key={a.ref}>
                          <strong>{a.ref}:</strong> {a.texto}{' '}
                          {a.pagina && <Link href={a.pagina} className="text-amber-700 underline">Entenda</Link>}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          <AdSlot slot={ADSENSE_SLOTS.articleMiddle} />

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O que mudou</h2>
            <ul className="space-y-2">
              {mudancas.map((m) => (
                <li key={m.data + m.texto} className="flex gap-3">
                  <span className="font-semibold text-stone-900 whitespace-nowrap">{m.data}</span>
                  <span>{m.texto}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-stone-500">
              Acompanhamos essas normas toda semana. As datas mostram quando cada mudança aconteceu, não quando entra em vigor.
            </p>
          </section>
        </article>

        <RtFaq faq={faq} />
        <RtRodape atual="/reforma-tributaria/legislacao" />
      </div>
    </main>
  );
}
