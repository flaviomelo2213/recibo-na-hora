import type { Metadata } from 'next';
import Link from 'next/link';
import AdSlot from '@/components/ads/AdSlot';
import { ADSENSE_SLOTS } from '@/_config/adsense';
import { RT_BASE } from '@/_config/reformaTributaria';
import { RtHero, RtFaq, RtRodape } from '../_components/RtParts';
import SouContribuinte from './SouContribuinte';

const URL = `${RT_BASE}/aluguel`;

export const metadata: Metadata = {
  title: { absolute: 'Aluguel na Reforma Tributária: IBS, CBS e CNPJ em 2027' },
  description: 'Quem aluga imóveis precisa de CNPJ em 2027? Veja quando a pessoa física paga IBS e CBS, como pedir o CNPJ gratuito da Receita, a redução de 70% e o redutor de R$ 600.',
  alternates: { canonical: URL },
  openGraph: { title: 'Aluguel na Reforma Tributária: IBS, CBS e CNPJ em 2027', url: URL, type: 'article' },
};

const faq = [
  { q: 'Quem tem um ou dois imóveis alugados vai pagar IBS e CBS?', a: 'Não. A pessoa física só paga se, no ano anterior, alugou mais de 3 imóveis e recebeu mais de R$ 240 mil com aluguéis (valor corrigido pelo IPCA: R$ 260,5 mil para 2027, segundo a Receita). As duas condições precisam acontecer juntas.' },
  { q: 'Todo dono de imóvel alugado vai precisar de CNPJ em 2027?', a: 'Não. O CNPJ só é obrigatório para a pessoa física que é contribuinte do IBS e da CBS, ou seja, quem alugou mais de 3 imóveis e recebeu mais de R$ 240 mil com aluguéis no ano anterior (corrigidos pelo IPCA: R$ 260,5 mil para 2027). Quem não se enquadra continua só com o CPF.' },
  { q: 'Ter CNPJ transforma o proprietário em empresa?', a: 'Não. Segundo a Receita Federal, a inscrição tem finalidade cadastral e de identificação da atividade, não substitui o CPF e não transforma a pessoa física em pessoa jurídica. O pedido é gratuito.' },
  { q: 'Como pedir o CNPJ de locador pessoa física?', a: 'No Portal de Serviços da Receita Federal, aplicativo "CNPJ Pessoa Física com Atividade Econômica", com conta gov.br prata ou ouro. Escolha a categoria de pessoa física contribuinte de CBS/IBS nas operações com bens imóveis.' },
  { q: 'E quem aluga pelo Airbnb?', a: 'A locação por temporada, de até 90 dias, é tratada como hospedagem. Mas a pessoa física só paga se também cumprir as duas condições: mais de 3 imóveis e receita acima de R$ 240 mil, corrigidos pelo IPCA (R$ 260,5 mil para 2027).' },
  { q: 'Empresa que aluga imóvel paga?', a: 'Sim. A pessoa jurídica que aluga imóveis paga IBS e CBS, com redução de 70% na alíquota e, no residencial, o redutor social de R$ 600 por imóvel.' },
  { q: 'O inquilino vai pagar mais?', a: 'Depende do contrato e de quem aluga. Para a maioria dos proprietários pessoa física nada muda, porque eles não se tornam contribuintes. O Imposto de Renda sobre o aluguel continua como hoje.' },
];

export default function Page() {
  return (
    <main className="page-shell">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <RtHero
          crumb="Aluguel"
          titulo="Aluguel na Reforma Tributária: IBS, CBS e CNPJ em 2027"
          intro="A reforma coloca o aluguel de imóveis no IBS e na CBS, e a partir de 2027 o locador que for contribuinte precisa de CNPJ. Mas a maioria dos proprietários pessoa física fica de fora. Veja as regras e faça o teste."
          atualizadoEm="21/12/2026"
        />

        <SouContribuinte />

        <article className="mt-10 space-y-8 text-stone-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Pessoa física: as duas condições</h2>
            <p>
              A pessoa física só passa a pagar IBS e CBS sobre aluguel se, no ano anterior, cumpriu <strong>as duas</strong>{' '}
              condições ao mesmo tempo:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5">
              <li>alugou <strong>mais de 3 imóveis</strong> diferentes; e</li>
              <li>recebeu <strong>mais de R$ 240 mil</strong> com aluguéis no ano. Esse valor é corrigido pelo IPCA: para 2027, a Receita usa <strong>R$ 260,5 mil</strong>, olhando os aluguéis recebidos em 2026.</li>
            </ul>
            <p className="mt-3">
              Quem tem 4 imóveis e recebe R$ 120 mil por ano, por exemplo, não é contribuinte. Quem não se enquadra continua
              apenas com o Imposto de Renda.
            </p>
            <p className="mt-3">
              Há uma exceção para receitas muito altas: se, no próprio ano, os aluguéis passarem em mais de 20% o limite (cerca
              de R$ 288 mil, antes da correção), a pessoa física vira contribuinte já naquele ano (LC 214/2025, art. 251, § 2º).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">CNPJ para quem aluga imóveis: obrigatório a partir de 2027</h2>
            <p>
              A partir de <strong>1º de janeiro de 2027</strong>, a pessoa física que for contribuinte do IBS e da CBS precisa
              de inscrição no CNPJ para emitir os documentos fiscais. A Receita Federal liberou o pedido em{' '}
              <strong>30 de novembro de 2026</strong>, numa categoria própria para quem opera com imóveis. Esse cadastro ficou
              conhecido como &quot;CNPJ técnico&quot; (veja também o{' '}
              <Link href="/reforma-tributaria/cnpj-tecnico" className="text-amber-700 underline">CNPJ técnico para autônomos</Link>).
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5">
              <li><strong>Quem precisa:</strong> só quem cumpre as duas condições acima (4 ou mais imóveis e mais de R$ 260,5 mil em aluguéis em 2026, segundo o guia da Receita). Quem tem poucos imóveis alugados não precisa.</li>
              <li><strong>Não é abrir empresa:</strong> a inscrição é cadastral, não substitui o CPF e não transforma o proprietário em pessoa jurídica.</li>
              <li><strong>É gratuito:</strong> a Receita não cobra taxa pela inscrição.</li>
            </ul>
            <h3 className="mt-5 text-lg font-semibold text-stone-900">Como pedir</h3>
            <ol className="mt-2 list-decimal pl-5 space-y-1.5">
              <li>Acesse o Portal de Serviços da Receita Federal e entre com a conta gov.br nível prata ou ouro.</li>
              <li>Abra o aplicativo &quot;CNPJ Pessoa Física com Atividade Econômica&quot;.</li>
              <li>Escolha a categoria &quot;pessoa física contribuinte de CBS/IBS nas operações com bens imóveis&quot;.</li>
              <li>Informe telefone, e-mail, endereço de correspondência e o endereço da atividade no Brasil, e conclua o pedido.</li>
            </ol>
            <p className="mt-3 text-sm text-stone-600">
              Até 31 de dezembro de 2026, os mecanismos atuais de identificação pelo CPF continuam valendo. Na dúvida sobre o
              enquadramento, confirme com um contador.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Pessoa jurídica: sempre paga</h2>
            <p>
              A empresa que aluga imóveis é contribuinte do IBS e da CBS, sem piso de quantidade de imóveis ou de receita.
            </p>
          </section>

          <AdSlot slot={ADSENSE_SLOTS.articleMiddle} />

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Redução de 70% e redutor de R$ 600</h2>
            <p>Para quem paga, a lei prevê dois alívios:</p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5">
              <li><strong>Redução de 70% na alíquota</strong> na locação, cessão onerosa e arrendamento de imóveis: paga-se 30% da alíquota cheia.</li>
              <li><strong>Redutor social de R$ 600 por imóvel</strong> na locação residencial: esse valor é descontado do aluguel antes do cálculo. Ele não vale para a locação por temporada.</li>
            </ul>
            <p className="mt-3">
              Exemplo: aluguel residencial de R$ 2.000. Com o redutor, a base passa a ser R$ 1.400, e sobre ela incide a alíquota
              com redução de 70%. Para simular a alíquota com a redução, use a{' '}
              <a href="/reforma-tributaria/calculadora" className="text-amber-700 underline">calculadora</a> e escolha
              &quot;Locação de imóvel&quot; (ela não aplica o redutor de R$ 600).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Aluguel por temporada</h2>
            <p>
              A locação de até 90 dias, comum em plataformas como o Airbnb, é tratada como hospedagem. Isso só importa para quem
              já é contribuinte: a pessoa física continua precisando cumprir as duas condições (mais de 3 imóveis e mais de
              R$ 260,5 mil por ano em 2027).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Recibo de aluguel continua valendo</h2>
            <p>
              Para registrar os pagamentos do dia a dia, use o{' '}
              <Link href="/ferramentas/imobiliario" className="text-amber-700 underline">gerador de recibo de aluguel</Link>.
              Quem for contribuinte de IBS e CBS também precisa emitir nota fiscal, e a partir de 2027 com o CNPJ.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-3">Fontes desta página</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li><a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm" className="text-amber-700 underline" target="_blank" rel="noopener noreferrer">Lei Complementar nº 214/2025, art. 251</a> (Planalto)</li>
              <li><a href="https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-da-pessoa-fisica" className="text-amber-700 underline" target="_blank" rel="noopener noreferrer">CNPJ da Pessoa Física</a> (Receita Federal: cronograma e guia de perguntas e respostas)</li>
              <li><a href="https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-da-pessoa-fisica/cnpj_para_pessoas_fisicas_guia_perguntas_respostas_1.2.pdf" className="text-amber-700 underline" target="_blank" rel="noopener noreferrer">Guia de perguntas e respostas do CNPJ da pessoa física, versão 1.2</a> (Receita Federal, dez. 2026: pergunta 21, critério dos imóveis)</li>
            </ul>
          </section>
        </article>

        <RtFaq faq={faq} />
        <RtRodape atual="/reforma-tributaria/aluguel" />
      </div>
    </main>
  );
}
