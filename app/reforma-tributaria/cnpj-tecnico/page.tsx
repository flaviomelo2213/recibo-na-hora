import type { Metadata } from 'next';
import Link from 'next/link';
import AdSlot from '@/components/ads/AdSlot';
import { ADSENSE_SLOTS } from '@/_config/adsense';
import { RT_BASE } from '@/_config/reformaTributaria';
import { RtHero, RtFaq, RtRodape } from '../_components/RtParts';

const URL = `${RT_BASE}/cnpj-tecnico`;
const GUIA_RFB =
  'https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-da-pessoa-fisica';

export const metadata: Metadata = {
  title: { absolute: 'Pessoa física vai precisar de CNPJ em 2027? O que é o CNPJ técnico e quem precisa' },
  description:
    'Não, nem toda pessoa física vai precisar de CNPJ. Veja o que é o CNPJ técnico (PFAE), quais autônomos precisam a partir de 1º de janeiro de 2027, quem fica dispensado e o passo a passo gratuito na Receita.',
  alternates: { canonical: URL },
  openGraph: { title: 'CNPJ técnico para autônomos em 2027', url: URL, type: 'article' },
};

const faq = [
  { q: 'Toda pessoa física vai precisar de CNPJ em 2027?', a: 'Não. A obrigação vale só para a pessoa física que é contribuinte do IBS e da CBS, isto é, quem vende ou presta serviço como atividade econômica, de modo habitual ou profissional (art. 21 da LC 214/2025). Quem só tem salário, aposentadoria ou faz uma venda eventual não precisa. O nanoempreendedor está dispensado até 31/12/2028.' },
  { q: 'O CNPJ técnico abre uma empresa?', a: 'Não. Segundo a Receita Federal, a inscrição tem finalidade cadastral, não substitui o CPF e não transforma a pessoa física em pessoa jurídica. Você continua autônomo.' },
  { q: 'Todo autônomo precisa fazer o CNPJ técnico?', a: 'Não. Ele é exigido da pessoa física que é contribuinte do IBS e da CBS. O nanoempreendedor, que fatura menos da metade do limite do MEI (menos de R$ 55 mil em 2027) e não é MEI, está dispensado até 31/12/2028, salvo se optar pelo regime regular.' },
  { q: 'Quanto custa?', a: 'Nada. A Receita Federal informa que a inscrição é gratuita.' },
  { q: 'Quem é MEI precisa do CNPJ técnico?', a: 'O MEI já tem o próprio CNPJ e segue as regras do MEI. A Receita trata o CNPJ da pessoa física e o MEI como cadastros diferentes; o CNPJ técnico é para quem trabalha como pessoa física.' },
  { q: 'Meu Imposto de Renda muda?', a: 'O cadastro em si não muda o Imposto de Renda: os rendimentos continuam na declaração da pessoa física, com carnê-leão ou retenção no RPA como hoje.' },
  { q: 'Até quando posso usar só o CPF?', a: 'Até 31 de dezembro de 2026 valem os mecanismos atuais de identificação pelo CPF. A obrigatoriedade começa em 1º de janeiro de 2027.' },
];

export default function Page() {
  return (
    <main className="page-shell">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <RtHero
          crumb="CNPJ técnico"
          titulo="CNPJ técnico para autônomos em 2027: quem precisa e como fazer"
          intro="A Receita Federal abriu em 30 de novembro de 2026 o cadastro do CNPJ da pessoa física, apelidado de CNPJ técnico. Ele será obrigatório a partir de 1º de janeiro de 2027 para parte dos autônomos. Veja se é o seu caso."
          atualizadoEm="04/12/2026"
          semCta
        />

        <article className="space-y-8 text-stone-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">O que é o CNPJ técnico</h2>
            <p>
              É uma inscrição no CNPJ ligada ao seu CPF, criada pela Reforma Tributária para identificar quem trabalha como
              pessoa física e é contribuinte dos novos tributos sobre o consumo, o <strong>IBS</strong> e a{' '}
              <strong>CBS</strong>. O nome oficial é CNPJ da <strong>Pessoa Física com Atividade Econômica</strong> (PFAE).
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5">
              <li><strong>Não é abrir empresa:</strong> você continua pessoa física, e o cadastro não substitui o CPF.</li>
              <li><strong>É gratuito:</strong> a Receita não cobra taxa.</li>
              <li><strong>Não é MEI:</strong> são cadastros diferentes, com regras diferentes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Quem precisa a partir de 2027</h2>
            <p>
              A obrigação vale para a pessoa física que é <strong>contribuinte do IBS e da CBS</strong>. Em geral, é quem
              presta serviços ou vende de forma habitual, profissional ou em volume de atividade econômica, sem ser MEI e
              acima do limite do nanoempreendedor. A base está no art. 21 da{' '}
              <a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm" target="_blank" rel="noopener noreferrer" className="text-amber-700 underline">LC 214/2025</a>,
              que define como contribuinte quem atua &ldquo;de modo habitual&rdquo; ou &ldquo;de forma profissional, ainda que a
              profissão não seja regulamentada&rdquo;. O § 1º diz que esse contribuinte &ldquo;é obrigado a se inscrever nos
              cadastros relativos ao IBS e à CBS&rdquo;. Na primeira versão do cadastro, a Receita abriu estas categorias:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5">
              <li>profissional autônomo ou liberal (médicos, advogados, consultores, prestadores em geral);</li>
              <li>pessoa física contribuinte de CBS/IBS nas operações com imóveis (veja <Link href="/reforma-tributaria/aluguel" className="text-amber-700 underline">aluguel</Link>);</li>
              <li>titular de cartório;</li>
              <li>demais pessoas físicas sujeitas à CBS e ao IBS.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Quem está dispensado</h2>
            <p>
              O <strong>nanoempreendedor</strong> é a pessoa física que não é MEI e fatura menos da metade do limite do MEI.
              Com o novo limite do MEI de R$ 110 mil em 2027, isso significa <strong>menos de R$ 55 mil por ano</strong>. Pelo
              guia da Receita, ele fica dispensado da inscrição até <strong>31 de dezembro de 2028</strong>, a não ser que
              opte pelo regime regular do IBS e da CBS.
            </p>
            <p className="mt-3">
              Também não precisam: quem só tem salário com carteira assinada e quem já atua como{' '}
              <Link href="/reforma-tributaria/mei" className="text-amber-700 underline">MEI</Link>.
            </p>
          </section>

          <AdSlot slot={ADSENSE_SLOTS.articleMiddle} />

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Passo a passo para pedir</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>Acesse o Portal de Serviços da Receita Federal com a conta gov.br nível prata ou ouro.</li>
              <li>Abra o aplicativo &quot;CNPJ Pessoa Física com Atividade Econômica&quot;.</li>
              <li>Escolha a categoria e a ocupação. Se a profissão exige registro em conselho (OAB, CRM, CREA etc.), você faz uma autodeclaração de regularidade.</li>
              <li>Informe a forma de atuação: estabelecimento fixo, internet ou atendimento fora (no cliente).</li>
              <li>Preencha telefone, e-mail, endereço de correspondência e endereço da atividade no Brasil, e conclua.</li>
            </ol>
            <p className="mt-3 text-sm text-stone-600">
              O pedido pode ser assinado pelo próprio titular ou por procurador. Não pode haver dois CNPJs ativos com a mesma
              ocupação e o mesmo endereço.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Cronograma</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>30/11/2026:</strong> primeira versão do cadastro (inscrição e alteração).</li>
              <li><strong>Até 31/12/2026:</strong> continua valendo a identificação pelo CPF.</li>
              <li><strong>01/01/2027:</strong> começa a obrigatoriedade para os contribuintes do IBS e da CBS.</li>
              <li><strong>1º trimestre de 2027:</strong> segunda versão, com baixa, consultas e comprovantes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">E o recibo e o RPA?</h2>
            <p>
              O cadastro não muda o Imposto de Renda: o autônomo continua com o carnê-leão ou com a retenção no{' '}
              <Link href="/ferramentas/recibo-rpa" className="text-amber-700 underline">RPA</Link>. Quem for contribuinte de
              IBS e CBS passa a ter também a obrigação de emitir documento fiscal. Para o IR de 2026, veja a página{' '}
              <Link href="/imposto-de-renda-2026" className="text-amber-700 underline">Imposto de Renda 2026 para autônomos</Link>.
            </p>
            <p className="mt-3 text-sm text-stone-600">
              O enquadramento depende da sua atividade e do seu faturamento. Na dúvida, confirme com um contador.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Fontes desta página</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li><a href={GUIA_RFB} className="text-amber-700 underline" target="_blank" rel="noopener noreferrer">CNPJ da Pessoa Física</a> (Receita Federal: cronograma e guia de perguntas e respostas)</li>
              <li><a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm" className="text-amber-700 underline" target="_blank" rel="noopener noreferrer">Lei Complementar nº 214/2025</a> (Planalto)</li>
            </ul>
          </section>
        </article>

        <RtFaq faq={faq} />
        <RtRodape atual="/reforma-tributaria/cnpj-tecnico" />
      </div>
    </main>
  );
}
