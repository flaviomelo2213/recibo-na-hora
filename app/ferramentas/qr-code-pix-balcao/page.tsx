import type { Metadata } from "next";
import React from 'react';
import PlacaPix from "./_components/PlacaPix";
import FaqAccordion from "../../components/FaqAccordion";
import Breadcrumb from "../../components/Breadcrumb";
import EditorialTrustBox from "../../components/EditorialTrustBox";
import RelatedDocuments from "../../components/RelatedDocuments";

const URL = "https://www.recibonahora.com.br/ferramentas/qr-code-pix-balcao";

export const metadata: Metadata = {
  title: { absolute: "QR Code Pix para Balcão: placa para imprimir grátis | ReciboNaHora" },
  description:
    "Crie a placa de QR Code Pix da sua loja com o nome da empresa, a chave Pix e o nome para o cliente conferir. Baixe em PDF (A4 ou meia folha), imprima e deixe no caixa. Grátis.",
  keywords: ["qr code pix para imprimir", "placa qr code pix", "qr code pix balcão", "plaquinha pix", "qr code pix loja"],
  alternates: { canonical: URL },
  openGraph: {
    title: "QR Code Pix para Balcão: placa para imprimir grátis",
    description: "Placa com QR Code Pix e os dados da sua empresa, pronta para imprimir e deixar no caixa.",
    url: URL,
    images: [{ url: "https://www.recibonahora.com.br/opengraph-image", width: 1200, height: 630, alt: "ReciboNaHora - Gerador gratuito de recibos e documentos" }],
  },
};

const faqItems = [
  {
    question: "Como fazer uma placa de QR Code Pix para o balcão?",
    answer: "Preencha o nome do titular da conta, a chave Pix e, se quiser, o nome da empresa, uma mensagem, o WhatsApp e o Instagram. Escolha a cor e o tamanho e baixe o PDF. Imprima, de preferência plastifique, e deixe no caixa."
  },
  {
    question: "Coloco valor no QR Code da placa?",
    answer: "No balcão, o normal é não colocar: o cliente aponta a câmera e digita o valor da compra no app do banco. Use valor fixo só quando tudo custa o mesmo preço, como um estacionamento ou um ingresso. Para cobrar um valor diferente de cada cliente, use a cobrança via Pix."
  },
  {
    question: "Por que a placa mostra o nome do titular?",
    answer: "Para o cliente conferir. Antes de confirmar o Pix, o app do banco mostra o nome de quem vai receber. Se o nome for diferente do que está na placa, o cliente não deve pagar. Isso protege a sua loja e o cliente do golpe do QR Code trocado."
  },
  {
    question: "O que é o golpe do QR Code trocado?",
    answer: "É quando alguém cola um adesivo com outro QR Code por cima da placa da loja, e o dinheiro vai para o golpista. Para se proteger, plastifique ou coloque a placa num suporte de acrílico, confira a placa todo dia e mantenha o nome do titular visível."
  },
  {
    question: "O QR Code da placa vence?",
    answer: "Não. É um QR Code Pix estático, no padrão do Banco Central: ele vale enquanto a sua chave Pix existir. Se você trocar ou apagar a chave no banco, faça uma placa nova."
  },
  {
    question: "Qual chave Pix usar no balcão?",
    answer: "Para empresa, a chave CNPJ ou uma chave aleatória da conta da empresa. Assim o cliente vê o nome da empresa ao pagar. Evite usar o seu CPF ou celular pessoal em uma placa exposta ao público."
  },
  {
    question: "Os dados que eu preencho ficam guardados no site?",
    answer: "Não. A placa é montada no seu navegador: nome, chave Pix e contatos não são enviados nem armazenados pelo ReciboNaHora."
  },
];

export default function QrCodePixBalcaoPage() {
  return (
    <main className="page-shell bg-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <Breadcrumb
          className="mb-6"
          items={[
            { label: "Início", href: "/" },
            { label: "Ferramentas", href: "/ferramentas" },
            { label: "QR Code Pix para Balcão" },
          ]}
        />

        <div className="page-hero text-center mb-12">
          <span className="bg-emerald-100 text-emerald-800 text-sm font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
            Grátis e sem cadastro
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            QR Code Pix para Balcão
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Gere a placa com o QR Code Pix e os dados da sua empresa, imprima e coloque no caixa para os clientes
            pagarem apontando a câmera.
          </p>
          <p className="mt-3 text-sm text-slate-600">
            Quer cobrar um valor específico de um cliente?{' '}
            <a href="/ferramentas/cobranca-pix" className="font-semibold text-amber-700 underline">Use a cobrança via Pix →</a>
          </p>
        </div>

        <div className="bg-white shadow-2xl shadow-slate-200/80 rounded-2xl p-6 md:p-10 mb-16 border border-slate-200">
          <PlacaPix />
        </div>

        <div className="max-w-3xl mx-auto mb-16 space-y-8 text-slate-700">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Como usar a placa no seu negócio</h2>
            <ol className="list-decimal pl-6 space-y-1.5">
              <li>Preencha o nome do titular e a chave Pix da conta que vai receber;</li>
              <li>Coloque o nome da empresa, uma mensagem e os contatos, se quiser;</li>
              <li>Baixe o PDF em folha inteira ou meia folha e imprima;</li>
              <li>Faça um Pix de teste de R$ 0,01 pelo QR Code impresso e confira se caiu na conta certa;</li>
              <li>Plastifique ou coloque num suporte de acrílico e deixe no caixa, à vista do cliente.</li>
            </ol>
          </div>
          <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-5">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Proteja a placa do golpe do QR Code trocado</h2>
            <ul className="list-disc pl-6 space-y-1.5">
              <li><strong>Mostre o nome do titular.</strong> A placa já traz o nome para o cliente conferir no app antes de pagar.</li>
              <li><strong>Plastifique ou use acrílico.</strong> Fica mais difícil colar um adesivo falso por cima.</li>
              <li><strong>Confira a placa todo dia</strong> e faça um Pix de teste se desconfiar de algo.</li>
              <li><strong>Confira no extrato.</strong> Só entregue a mercadoria quando o valor aparecer na sua conta: tela de celular não prova pagamento.</li>
            </ul>
            <p className="mt-3 text-sm">
              <a href="/guias/como-saber-se-comprovante-pix-e-falso" className="font-semibold underline">Veja como saber se um comprovante Pix é verdadeiro →</a>
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Placa no balcão ou cobrança por cliente?</h2>
            <p className="leading-relaxed">
              A placa tem um QR Code fixo, sem valor: serve para qualquer compra no caixa. Quando o valor é diferente para
              cada cliente e você quer mandar a cobrança por mensagem, com a descrição do que está sendo cobrado, use a{' '}
              <a href="/ferramentas/cobranca-pix" className="underline">cobrança via Pix</a>: ela gera o QR Code com o valor
              certo e envia pelo WhatsApp.
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto border-t border-slate-200 pt-12">
          <FaqAccordion items={faqItems} />
          <RelatedDocuments />
          <EditorialTrustBox />
        </div>
      </div>
    </main>
  );
}
