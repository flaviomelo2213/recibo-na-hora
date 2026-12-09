import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';

const URL = 'https://www.recibonahora.com.br/verificar-recibo';

export const metadata: Metadata = {
  title: { absolute: 'Recebi um recibo Pix do ReciboNaHora: como conferir | ReciboNaHora' },
  description:
    'Recebeu um recibo de Pix com código RNH? Entenda o que o código significa, por que o recibo não é comprovante bancário e como confirmar o pagamento no extrato.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Recebi um recibo Pix do ReciboNaHora: como conferir',
    description: 'O recibo não é comprovante bancário. Veja como confirmar um Pix com segurança.',
    url: URL,
    type: 'article',
  },
};

export default function VerificarReciboPage() {
  return (
    <main className="page-shell bg-white min-h-screen">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 text-stone-700">
        <Breadcrumb
          className="mb-8"
          items={[
            { label: 'Início', href: '/' },
            { label: 'Ferramentas', href: '/ferramentas' },
            { label: 'Verificar recibo' },
          ]}
        />

        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 leading-tight mb-4">
            Recebi um recibo Pix do ReciboNaHora: como conferir
          </h1>
          <p className="text-lg leading-relaxed border-l-4 border-amber-400 pl-4">
            Os recibos de Pix gerados neste site trazem um código no rodapé (por exemplo, <span className="font-mono">RNH-7K2P-9QXD</span>),
            a data e a hora em que foram gerados e a marca d&apos;água &quot;Não é comprovante bancário&quot;. Veja abaixo o que isso
            significa e como confirmar um pagamento com segurança.
          </p>
        </header>

        <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-5 mb-10">
          <h2 className="text-xl font-bold text-stone-900 mb-2">O recibo não prova que o Pix foi pago</h2>
          <p className="leading-relaxed">
            O recibo é preenchido por quem vai receber e funciona como pedido de pagamento e registro do motivo. Ele não
            confirma, sozinho, que o dinheiro foi transferido. Quem recebe confirma o pagamento pelo extrato da própria conta;
            quem paga guarda o comprovante emitido pelo aplicativo do banco.
          </p>
        </div>

        <article className="space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-4">O que o código significa</h2>
            <p className="leading-relaxed">
              O código identifica aquele PDF e ajuda as duas partes a falar do mesmo documento. O ReciboNaHora não guarda os
              nomes, documentos, chaves Pix nem valores digitados: o recibo é montado no aparelho de quem o gerou. Por isso o
              site não tem como consultar um código nem confirmar se um pagamento aconteceu, e nenhum site de terceiros tem.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-4">Se você vai receber</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Só entregue o produto ou serviço depois que o valor aparecer no extrato da sua conta.</li>
              <li>Pix agendado ainda não é pagamento: ele pode ser cancelado antes da data.</li>
              <li>Desconfie de pressa para &quot;liberar logo&quot; com base em um print ou PDF.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-4">Se você vai pagar</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Escaneie o QR Code ou use o Pix Copia e Cola no aplicativo do seu banco.</li>
              <li>Antes de confirmar, confira se o nome e o valor mostrados pelo banco são os mesmos do recibo. Se o nome for diferente, não pague.</li>
              <li>Guarde o recibo junto com o comprovante emitido pelo seu banco.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-stone-900 mb-4">Saiba mais</h2>
            <ul className="space-y-2">
              <li><a href="/guias/como-saber-se-comprovante-pix-e-falso" className="font-semibold underline">Pix falso: como saber se o comprovante é verdadeiro</a></li>
              <li><a href="/guias/golpe-do-pix-agendado" className="font-semibold underline">Golpe do Pix agendado: o comprovante que é cancelado depois</a></li>
              <li><a href="/guias/como-conferir-recebedor-antes-de-pagar-pix" className="font-semibold underline">Como conferir quem vai receber antes de pagar um Pix</a></li>
              <li><a href="/ferramentas/recibo-pix" className="font-semibold underline">Gerador de comprovante de pagamento Pix (recibo)</a></li>
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
