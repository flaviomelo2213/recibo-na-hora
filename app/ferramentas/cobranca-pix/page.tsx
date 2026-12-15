import type { Metadata } from "next";
import React from 'react';
import FerramentaReciboPix from "./_components/FerramentaReciboPix";
import LegalDisclaimer from "../../components/LegalDisclaimer";
import FaqAccordion from "../../components/FaqAccordion";
import Breadcrumb from "../../components/Breadcrumb";
import EditorialTrustBox from "../../components/EditorialTrustBox";
import RelatedDocuments from "../../components/RelatedDocuments";

const URL = "https://www.recibonahora.com.br/ferramentas/cobranca-pix";

export const metadata: Metadata = {
  title: { absolute: "Gerador de Cobrança via Pix: gere seu QR Code em segundos | ReciboNaHora" },
  description:
    "Gere a cobrança via Pix com QR Code, valor e descrição do que está sendo cobrado. Baixe em PDF ou envie pelo WhatsApp com o Pix Copia e Cola. Grátis e sem cadastro.",
  keywords: [
    "cobrança pix",
    "gerador de cobrança pix",
    "qr code pix com valor",
    "cobrar por pix",
    "pix copia e cola",
    "cobrança pix whatsapp",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "Gerador de Cobrança via Pix: gere seu QR Code em segundos",
    description:
      "QR Code Pix com valor e descrição, em PDF ou pelo WhatsApp. Grátis e sem cadastro.",
    url: URL,
    images: [{ url: "https://www.recibonahora.com.br/opengraph-image", width: 1200, height: 630, alt: "ReciboNaHora - Gerador gratuito de recibos e documentos" }],
  },
};

const faqItems = [
  {
    question: "Como gerar uma cobrança via Pix?",
    answer: "Preencha seu nome, a sua chave Pix, o valor e a que se refere a cobrança. A ferramenta gera na hora o QR Code e o Pix Copia e Cola. Depois é só baixar o PDF ou tocar em \"Enviar no WhatsApp\": a mensagem já vai com o valor, a descrição e o código para pagar."
  },
  {
    question: "A descrição da cobrança aparece para quem paga?",
    answer: "Ela vai no PDF e também dentro do QR Code, no campo de informação adicional previsto no padrão Pix do Banco Central. Muitos aplicativos de banco mostram esse texto antes de confirmar o pagamento, mas isso depende do banco de quem paga. No QR Code a descrição sai sem acentos e com até 40 caracteres."
  },
  {
    question: "Preciso informar o nome de quem vai pagar?",
    answer: "Não. O nome do cliente é opcional. Se você preencher, ele aparece no PDF e na mensagem do WhatsApp."
  },
  {
    question: "O QR Code da cobrança faz pagamento de verdade?",
    answer: "Sim. É um QR Code Pix estático, no padrão do Banco Central, com a sua chave e o valor. Antes de confirmar, o aplicativo do banco de quem paga mostra o nome de quem vai receber e o valor: por isso use sempre uma chave Pix sua, no mesmo nome informado na cobrança."
  },
  {
    question: "A cobrança serve como comprovante de pagamento?",
    answer: "Não. Ela é um pedido de pagamento. Só o comprovante emitido pelo banco e o valor no extrato de quem cobra confirmam que o Pix foi feito. Por isso todo PDF sai com a marca d'água \"Não é comprovante bancário\", um código próprio e a data e a hora em que foi gerado."
  },
  {
    question: "Quero deixar um QR Code fixo no balcão da minha loja. Uso esta ferramenta?",
    answer: "Para o caixa da loja, use o QR Code Pix para Balcão: ele gera uma placa para imprimir com o nome da empresa, a chave Pix e o QR Code, sem valor fixo, para o cliente digitar o valor da compra."
  },
  {
    question: "Usar comprovante de Pix falso é crime?",
    answer: "Sim. Usar um documento para convencer alguém de que um pagamento aconteceu sem que ele tenha acontecido pode configurar estelionato (art. 171 do Código Penal), além de falsidade documental. Esta ferramenta só cria cobranças: ela não gera comprovante de pagamento."
  },
  {
    question: "Os dados que eu preencho ficam guardados no site?",
    answer: "Não. A cobrança é montada no seu navegador: nomes, documentos, chave Pix e valores digitados não são enviados nem armazenados pelo ReciboNaHora. O PDF é gerado no seu próprio aparelho."
  },
  {
    question: "Este site tem ligação com o Banco Central ou com algum banco?",
    answer: "Não. O ReciboNaHora é uma plataforma independente. O Pix é um meio de pagamento criado pelo Banco Central, e esta ferramenta apenas monta a cobrança com a sua chave no padrão oficial do QR Code Pix."
  }
];

export default function CobrancaPixPage() {
  return (
    <main className="page-shell bg-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-7xl">

      <Breadcrumb
        className="mb-6"
        items={[
          { label: "Início", href: "/" },
          { label: "Ferramentas", href: "/ferramentas" },
          { label: "Cobrança via Pix" },
        ]}
      />

      <div className="page-hero text-center mb-12">
        <span className="bg-blue-100 text-blue-800 text-sm font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
          Grátis e sem cadastro
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
          Gerador de Cobrança via Pix
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Gere seu QR Code Pix em segundos, com valor e descrição do que está sendo cobrado. Baixe em PDF ou envie
          pelo WhatsApp com o Pix Copia e Cola.
          <strong className="block mt-2 text-slate-800">Cobrança não é comprovante: o pagamento só se confirma no extrato do banco.</strong>
        </p>
        <p className="mt-3 text-sm text-slate-600">
          Tem loja ou atende no balcão?{' '}
          <a href="/ferramentas/qr-code-pix-balcao" className="font-semibold text-amber-700 underline">Faça a placa de QR Code Pix para imprimir →</a>
        </p>
      </div>

      <div className="bg-white shadow-2xl shadow-slate-200/80 rounded-2xl p-6 md:p-10 mb-16 border border-slate-200 max-w-7xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-blue-50 rounded-full blur-2xl opacity-60"></div>
        <FerramentaReciboPix />
      </div>

      <div className="max-w-3xl mx-auto mb-16 space-y-8 text-slate-700">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Como funciona a cobrança via Pix</h2>
          <p className="leading-relaxed">
            Você informa a sua chave Pix, o valor e a que se refere a cobrança. A ferramenta monta o QR Code no padrão
            do Banco Central, com o valor já preenchido, e o Pix Copia e Cola. Quem paga só precisa escanear ou colar o
            código no aplicativo do banco. É o jeito mais rápido para prestadores de serviço, autônomos, professores,
            locadores e quem vende pelo WhatsApp cobrarem sem digitar a chave e o valor toda vez.
          </p>
          <p className="leading-relaxed mt-3">
            A descrição (por exemplo, &quot;Aula de violão - dezembro&quot;) vai no PDF e dentro do próprio QR Code. Para
            proteger você e quem paga, todo PDF sai com marca d&apos;água &quot;Não é comprovante bancário&quot;, um
            código próprio, a data e a hora em que foi gerado e o aviso para conferir o valor no extrato.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Três jeitos de enviar a cobrança</h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li><strong>WhatsApp:</strong> o botão abre a conversa com a mensagem pronta (valor, descrição e Pix Copia e Cola).</li>
            <li><strong>PDF:</strong> baixe e envie por e-mail ou imprima, com o QR Code e o valor por extenso.</li>
            <li><strong>Código:</strong> copie o Pix Copia e Cola e cole onde quiser, como no chat de uma loja virtual.</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-300 bg-white p-5">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Cobrança não é comprovante bancário</h2>
          <p className="leading-relaxed">
            Somente o aplicativo ou o internet banking da instituição emite o comprovante oficial de um Pix. A
            cobrança é preenchida por quem vai receber e não confirma que o dinheiro entrou na conta. Para ter
            certeza de que um Pix caiu, confira o extrato no aplicativo do seu banco, e não uma imagem enviada por
            mensagem.
          </p>
        </div>
        <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-5">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Como se proteger de golpes com Pix</h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li><strong>Confira sempre no extrato.</strong> Só entregue o produto ou serviço quando o valor aparecer na sua conta. Print e PDF não provam pagamento.</li>
            <li><strong>Cuidado com Pix agendado.</strong> O comprovante de agendamento não é pagamento: o golpista pode cancelar antes da data.</li>
            <li><strong>Desconfie de pressa.</strong> Pedido para &quot;liberar logo&quot; com base em um comprovante é o sinal mais comum de golpe.</li>
            <li><strong>Quem paga confere o nome no banco.</strong> Antes de confirmar, o aplicativo mostra quem vai receber.</li>
          </ul>
          <ul className="mt-4 space-y-1.5 text-sm">
            <li><a href="/guias/como-saber-se-comprovante-pix-e-falso" className="font-semibold underline">Pix falso: como saber se o comprovante é verdadeiro →</a></li>
            <li><a href="/guias/golpe-do-pix-agendado" className="font-semibold underline">Golpe do Pix agendado: o comprovante que é cancelado depois →</a></li>
            <li><a href="/guias/comprovante-pix-falso-e-crime" className="font-semibold underline">Gerar ou usar Pix falso é crime: o que diz a lei →</a></li>
            <li><a href="/guias/comprovante-pix-sem-propaganda-2027" className="font-semibold underline">Comprovante do Pix sem propaganda a partir de março de 2027 →</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Quando usar</h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Você prestou um serviço (diarista, aulas, consertos, freelas) e quer cobrar por Pix;</li>
            <li>Você vai receber aluguel, mensalidade ou uma parcela de um acordo;</li>
            <li>Você vende pelo WhatsApp ou pelo Instagram e quer mandar o valor certo para o cliente pagar;</li>
            <li>Quem vai pagar pediu um documento que descreva a cobrança.</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Quando não usar</h2>
          <p className="leading-relaxed">
            Nunca use a cobrança para convencer alguém de que um pagamento aconteceu, nem coloque uma chave Pix que
            não é sua: isso é proibido pelos <a href="/termos-uso" className="underline">Termos de Uso</a> e
            pode configurar crime. A cobrança também não substitui a Nota Fiscal quando a operação exige emissão
            fiscal. Depois que o Pix cair, se o cliente pedir quitação por escrito, use o{' '}
            <a href="/ferramentas/recibo-simples" className="underline">recibo simples</a>.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Como preencher</h2>
          <ol className="list-decimal pl-6 space-y-1.5">
            <li>Preencha seu nome e a sua chave Pix. O nome do cliente e os CPFs/CNPJs são opcionais, mas a ferramenta avisa se os números não conferem;</li>
            <li>Descreva a cobrança de forma específica (ex.: &quot;manutenção elétrica 10/03&quot;);</li>
            <li>Confira o valor e envie pelo WhatsApp, copie o código ou baixe o PDF;</li>
            <li>Quem paga escaneia o QR Code e confere no aplicativo do banco o nome e o valor antes de confirmar;</li>
            <li>Confira no extrato do seu banco que o Pix entrou antes de entregar o produto ou o serviço.</li>
          </ol>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Erros comuns</h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Dar o pagamento por feito sem conferir no extrato que o Pix caiu;</li>
            <li>Descrever o motivo de forma vaga demais (ex.: &quot;serviço&quot;), o que dificulta comprovar depois;</li>
            <li>Pagar pelo QR Code sem conferir no aplicativo do banco o nome de quem recebe e o valor;</li>
            <li>Tratar a cobrança como substituto do comprovante do banco ou da Nota Fiscal.</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-slate-200 pt-12">

        <div className="lg:col-span-2">
          <FaqAccordion items={faqItems} />
          <div className="mt-8 p-4 bg-white rounded-lg shadow-md border border-slate-200/80">
             <LegalDisclaimer />
          </div>
          <RelatedDocuments />
          <EditorialTrustBox />
        </div>

        <aside className="space-y-8 lg:sticky lg:top-8 self-start">
          <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-4 border-b border-slate-200 pb-3">Outras Ferramentas Úteis</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="/ferramentas/qr-code-pix-balcao" className="flex items-center gap-3 text-slate-600 hover:text-amber-600 group">
                  <span className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center group-hover:bg-amber-100 text-amber-600/80 group-hover:text-amber-700 transition-all">
                    <i className="fa-solid fa-qrcode"></i>
                  </span>
                  QR Code Pix para Balcão
                </a>
              </li>
              <li>
                <a href="/ferramentas/recibo-simples" className="flex items-center gap-3 text-slate-600 hover:text-amber-600 group">
                  <span className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center group-hover:bg-amber-100 text-amber-600/80 group-hover:text-amber-700 transition-all">
                    <i className="fa-solid fa-file-invoice"></i>
                  </span>
                  Gerador de Recibo Simples
                </a>
              </li>
              <li>
                <a href="/ferramentas/orcamento" className="flex items-center gap-3 text-slate-600 hover:text-amber-600 group">
                  <span className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center group-hover:bg-amber-100 text-amber-600/80 group-hover:text-amber-700 transition-all">
                    <i className="fa-solid fa-calculator"></i>
                  </span>
                  Gerador de Orçamento
                </a>
              </li>
              <li>
                <a href="/ferramentas/nota-promissoria" className="flex items-center gap-3 text-slate-600 hover:text-amber-600 group">
                  <span className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center group-hover:bg-amber-100 text-amber-600/80 group-hover:text-amber-700 transition-all">
                    <i className="fa-solid fa-file-contract"></i>
                  </span>
                  Nota Promissória Online
                </a>
              </li>
            </ul>
          </div>
        </aside>

      </div>
      </div>
    </main>
  );
}
