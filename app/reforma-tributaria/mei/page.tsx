import type { Metadata } from 'next';
import Link from 'next/link';
import AdSlot from '@/components/ads/AdSlot';
import { ADSENSE_SLOTS } from '@/_config/adsense';
import { RT_BASE } from '@/_config/reformaTributaria';
import { RtHero, RtFaq, RtRodape } from '../_components/RtParts';

const URL = `${RT_BASE}/mei`;
const ATUALIZADO_EM = '14/12/2026';

export const metadata: Metadata = {
  title: { absolute: 'MEI 2027: limite de R$ 110 mil, nota fiscal e DAS na reforma' },
  description:
    'O limite do MEI sobe para R$ 110 mil em 2027 (LC 238/2026). Veja quando a DASN-Simei substitui a nota fiscal na venda para pessoa física, o DAS com CBS e IBS e o que é o nanoempreendedor.',
  alternates: { canonical: URL },
  openGraph: { title: 'MEI em 2027: novo limite, nota fiscal e DAS', url: URL, type: 'article' },
};

const limites = [
  { ano: '2026', limite: 'R$ 81.000', base: 'Regra atual' },
  { ano: '2027', limite: 'R$ 110.000', base: 'LC nº 238/2026, art. 2º' },
  { ano: '2028 em diante', limite: 'R$ 140.000', base: 'LC nº 238/2026 (art. 18-A, § 1º da LC 123/2006)' },
];

const das = [
  { ano: '2027 e 2028', cbs: 'R$ 0,994', ibs: 'R$ 0,006', total: 'R$ 1,00', obs: 'ICMS e ISS continuam como hoje' },
  { ano: '2033 em diante', cbs: 'R$ 1,00', ibs: 'R$ 2,00', total: 'R$ 3,00', obs: 'ICMS e ISS deixam de existir' },
];

const fontes = [
  { nome: 'Lei Complementar nº 238, de 21/10/2026 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/LEIS/LCP/lcp238.htm' },
  { nome: 'Decreto nº 13.140, de 21/10/2026 (Senado)', url: 'https://legis.senado.leg.br/norma/44277094' },
  {
    nome: 'Receita Federal: medidas para nanoempreendedores e MEIs (Decreto 13.140 e Resolução CGSN 195)',
    url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/outubro/novas-medidas-simplificam-obrigacoes-da-reforma-tributaria-para-nanoempreendedores-e-meis',
  },
  {
    nome: 'Receita Federal: Resolução CGSN nº 196/2026 (Simples Nacional na transição)',
    url: 'https://agenciagov.ebc.com.br/noticias/202611/comite-gestor-do-simples-nacional-publica-novas-regras-para-o-simples-nacional-e-para-a-transicao-da-reforma-tributaria',
  },
];

const faq = [
  {
    q: 'Qual é o limite de faturamento do MEI em 2027?',
    a: 'R$ 110 mil por ano, pela Lei Complementar nº 238/2026. Em 2026 continua R$ 81 mil, e a partir de 2028 o limite passa a R$ 140 mil. Quem abrir o MEI em 2027 tem limite proporcional de R$ 9.166,67 por mês de atividade.',
  },
  {
    q: 'O MEI vai ter que emitir nota fiscal para pessoa física em 2027?',
    a: 'Não necessariamente. A partir de 1º de janeiro de 2027, nas vendas e serviços para consumidor final pessoa física sem CNPJ, o MEI pode usar a DASN-Simei como documento fiscal eletrônico (Resolução CGSN nº 195/2026) ou emitir um documento fiscal mensal consolidado (Resolução CGSN nº 196/2026). Para empresas com CNPJ, a nota continua obrigatória.',
  },
  {
    q: 'O que é o nanoempreendedor?',
    a: 'É a pessoa física com receita bruta anual inferior à metade do limite do MEI. Com o limite de R$ 110 mil de 2027, a metade é R$ 55 mil. Ele não é contribuinte de CBS e IBS e, pelo Decreto nº 13.140/2026, fica dispensado de CNPJ e de nota fiscal eletrônica nas obrigações federais, salvo se optar pelo regime regular.',
  },
  {
    q: 'A LC 238/2026 perdoa dívidas do MEI?',
    a: 'Sim. A lei concede remissão de débitos do MEI com a União relativos ao DAS, constituídos até 13 de outubro de 2026, incluindo juros e multas, e o perdão é automático, sem pedido (Portaria Conjunta RFB/PGFN 740/2026). A condição é pagar em dia o DAS de janeiro a junho de 2027; quem discute a dívida na Justiça precisa desistir da ação. Valores já pagos não são devolvidos. Veja o passo a passo em /reforma-tributaria/mei/perdao-de-dividas.',
  },
  {
    q: 'O MEI vai pagar mais imposto com a reforma?',
    a: 'O DAS ganha uma parcela fixa de CBS e IBS de R$ 1,00 por mês em 2027 e 2028. Até 2033, as parcelas de ICMS e ISS diminuem e somem, e a parte de CBS e IBS chega a R$ 3,00. O INSS continua no DAS.',
  },
];

export default function Page() {
  return (
    <main className="page-shell">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <RtHero
          crumb="MEI"
          atualizadoEm={ATUALIZADO_EM}
          titulo="MEI em 2027: novo limite, nota fiscal e DAS na Reforma Tributária"
          intro="O MEI continua existindo, com DAS de valor fixo. Para 2027 mudam o limite de faturamento, as regras de nota fiscal na venda para pessoa física e a pequena parcela de CBS e IBS na guia."
        />

        <article className="space-y-8 text-stone-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Novo limite de faturamento</h2>
            <p>
              A <strong>Lei Complementar nº 238/2026</strong>, sancionada em 21 de outubro de 2026, aumentou o limite de receita
              bruta anual do MEI em duas etapas:
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-stone-500">
                    <th className="py-2 pr-3">Ano</th><th className="py-2 pr-3">Limite anual</th><th className="py-2">Base</th>
                  </tr>
                </thead>
                <tbody>
                  {limites.map((l) => (
                    <tr key={l.ano} className="border-b last:border-0">
                      <td className="py-2 pr-3 font-semibold text-stone-900">{l.ano}</td>
                      <td className="py-2 pr-3 font-semibold">{l.limite}</td>
                      <td className="py-2">{l.base}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-4 list-disc pl-5 space-y-1.5">
              <li>
                Quem abrir o MEI durante 2027 tem limite proporcional de <strong>R$ 9.166,67 por mês</strong> de atividade (o mês
                de abertura conta inteiro).
              </li>
              <li>
                A lei condiciona o aumento à previsão da perda de arrecadação nas leis orçamentárias. Vale acompanhar a
                confirmação no Portal do Empreendedor antes de planejar faturar acima de R$ 81 mil.
              </li>
              <li>O pagamento segue pelo <strong>DAS de valor fixo</strong>, com INSS e os direitos previdenciários de hoje.</li>
              <li>O MEI não pode pagar CBS e IBS pelo regime regular: fica sempre no DAS.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Perdão de dívidas do DAS</h2>
            <p>
              A mesma lei concede <strong>remissão</strong> (perdão) dos débitos do MEI com a União relativos ao DAS vencidos
              até <strong>13 de outubro de 2026</strong>, com juros, multas e encargos, inclusive os inscritos em dívida ativa ou
              parcelados. O perdão é <strong>automático</strong>, sem pedido, pela Portaria Conjunta RFB/PGFN nº 740/2026. Para manter o
              benefício, o MEI precisa pagar em dia o DAS de janeiro a junho de 2027 (quem tem ação na Justiça sobre a dívida
              precisa desistir dela). O que já foi pago não é devolvido.
            </p>
            <p className="mt-3">
              Veja o passo a passo completo em{' '}
              <Link href="/reforma-tributaria/mei/perdao-de-dividas" className="text-amber-700 underline">
                Perdão de dívidas do MEI: quem tem direito e o que fazer
              </Link>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Quanto o DAS ganha de CBS e IBS</h2>
            <p>A partir de 2027 o DAS passa a ter parcelas fixas dos tributos novos, por mês:</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-stone-500">
                    <th className="py-2 pr-3">Ano</th><th className="py-2 pr-3">CBS</th><th className="py-2 pr-3">IBS</th><th className="py-2 pr-3">Total</th><th className="py-2">Observação</th>
                  </tr>
                </thead>
                <tbody>
                  {das.map((d) => (
                    <tr key={d.ano} className="border-b last:border-0">
                      <td className="py-2 pr-3 font-semibold text-stone-900">{d.ano}</td>
                      <td className="py-2 pr-3">{d.cbs}</td>
                      <td className="py-2 pr-3">{d.ibs}</td>
                      <td className="py-2 pr-3 font-semibold">{d.total}</td>
                      <td className="py-2">{d.obs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              De 2029 a 2032, as parcelas de ICMS e ISS diminuem aos poucos enquanto a de IBS sobe. Em 2026 nada muda no DAS.
            </p>
          </section>

          <AdSlot slot={ADSENSE_SLOTS.articleMiddle} />

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Nota fiscal: o que vale a partir de 2027</h2>
            <p>
              Hoje o MEI só é obrigado a emitir nota quando vende para empresas. Em agosto de 2026, a Resolução CGSN nº 190
              previu nota fiscal também nas vendas a consumidor final a partir de 2027. Em outubro, o governo e o Comitê Gestor
              do Simples Nacional simplificaram essa regra:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5">
              <li>
                <strong>Venda ou serviço para pessoa física sem CNPJ:</strong> a partir de 1º de janeiro de 2027, o MEI pode usar a
                própria <strong>DASN-Simei</strong> (a declaração anual) como documento fiscal eletrônico, sem emitir NF-e, NFC-e ou
                NFS-e a cada venda (Decreto nº 13.140/2026 e Resolução CGSN nº 195/2026).
              </li>
              <li>
                <strong>Alternativa mensal:</strong> a Resolução CGSN nº 196/2026 permite emitir, até o último dia do mês, um
                documento fiscal consolidado com as vendas a pessoas físicas sem CNPJ, sem identificar cada comprador.
              </li>
              <li>
                <strong>Venda ou serviço para empresa (CNPJ):</strong> a nota fiscal continua obrigatória, com os dados do
                comprador.
              </li>
            </ul>
            <p className="mt-3">
              Usar a DASN-Simei como documento fiscal não dispensa o controle do faturamento mês a mês nem a entrega da
              declaração no prazo. Para esse controle, você pode usar o{' '}
              <Link href="/ferramentas/mei-relatorio" className="text-amber-700 underline">relatório mensal do MEI</Link> e emitir{' '}
              <Link href="/recibos" className="text-amber-700 underline">recibos</Link> dos pagamentos recebidos. Recibo, porém,
              não substitui a nota fiscal quando ela for obrigatória.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O crédito que você passa para quem compra</h2>
            <p>
              No sistema novo, a empresa que compra pode descontar a CBS e o IBS que vieram na nota. Como o MEI paga um valor
              fixo pequeno, o crédito que ele passa é simbólico. Se você vende para empresas, isso pode entrar na negociação de
              preço: o cliente pode comparar com fornecedores que geram crédito maior.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Nanoempreendedor</h2>
            <p>
              A reforma criou a figura do <strong>nanoempreendedor</strong>: a pessoa física com receita bruta anual inferior à
              <strong> metade do limite do MEI</strong>. Com o limite de R$ 110 mil em 2027, a metade é{' '}
              <strong>R$ 55 mil</strong>.
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5">
              <li>Não é contribuinte de CBS e IBS sobre o que vende.</li>
              <li>
                Pelo Decreto nº 13.140/2026, fica dispensado, nas obrigações federais, de inscrição no CNPJ e de emissão dos
                documentos fiscais eletrônicos da reforma. A dispensa não vale para quem optar pelo regime regular de CBS e IBS.
              </li>
              <li>
                Não tem os direitos previdenciários do MEI: para contar tempo no INSS, precisa contribuir por conta própria.
              </li>
            </ul>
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
              Conteúdo informativo. Confirme sua situação com um contador ou no Portal do Empreendedor.
            </p>
          </section>
        </article>

        <RtFaq faq={faq} />
        <RtRodape atual="/reforma-tributaria/mei" />
      </div>
    </main>
  );
}
