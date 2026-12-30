/**
 * Banner da Via Certa Viagens, tratado como o de um anunciante: rótulo "Publicidade",
 * rel="sponsored" e distância dos blocos do AdSense/AdsKeeper. Tem altura própria
 * (sem pulo de layout), não é pop-up e não aparece na impressão nem no PDF.
 * As etiquetas utm_* dizem de qual página veio cada visita.
 */
const SITE = 'https://viacertaviagens.com.br';

const TEMAS = {
  geral: {
    caminho: '/',
    titulo: 'Vai viajar? Compare os voos antes de comprar',
    texto: 'Passagens pelo Brasil e entre Brasil e Estados Unidos, com atendimento em português pelo WhatsApp.',
    botao: 'Buscar passagens',
  },
  menor: {
    caminho: '/voos-no-brasil',
    titulo: 'Autorização pronta? Agora falta a passagem',
    texto: 'Compare voos nacionais para a família e tire dúvidas pelo WhatsApp antes de comprar.',
    botao: 'Ver voos no Brasil',
  },
} as const;

export default function ViaCertaBanner({ tema = 'geral', local }: { tema?: keyof typeof TEMAS; local: string }) {
  const t = TEMAS[tema];
  const href = `${SITE}${t.caminho}?utm_source=recibonahora&utm_medium=banner&utm_campaign=sites-proprios&utm_content=${local}`;
  return (
    <aside aria-label="Publicidade: Via Certa Viagens" className="no-print print:hidden my-10">
      <p className="mb-1.5 text-center text-[11px] uppercase tracking-wider text-slate-500">Publicidade</p>
      <div className="overflow-hidden rounded-2xl bg-[#0b2240] text-white sm:flex sm:items-stretch">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/anuncios/via-certa-rio.webp"
          alt=""
          width={720}
          height={396}
          loading="lazy"
          className="h-32 w-full object-cover sm:h-auto sm:w-2/5"
        />
        <div className="p-5 sm:flex-1 sm:p-6">
          <p className="text-sm font-semibold text-sky-200">Via Certa Viagens</p>
          <p className="mt-1 text-xl font-bold leading-snug sm:text-2xl">{t.titulo}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">{t.texto}</p>
          <a
            href={href}
            target="_blank"
            rel="sponsored noopener"
            className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-[#ff5722] px-5 py-2.5 font-bold text-[#0b1b33] hover:bg-[#ff7a4f]"
          >
            {t.botao}
          </a>
        </div>
      </div>
    </aside>
  );
}

/** Versão comprida e baixa, para a página inicial, abaixo dos destaques. */
export function ViaCertaFaixa({ local }: { local: string }) {
  const href = `${SITE}/?utm_source=recibonahora&utm_medium=banner&utm_campaign=sites-proprios&utm_content=${local}`;
  return (
    <aside aria-label="Publicidade: Via Certa Viagens" className="no-print print:hidden">
      <p className="mb-1 text-[11px] uppercase tracking-wider text-slate-500">Publicidade</p>
      <div className="flex items-stretch overflow-hidden rounded-2xl bg-[#0b2240] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/anuncios/via-certa-rio.webp"
          alt=""
          width={720}
          height={396}
          loading="lazy"
          className="hidden w-48 flex-none object-cover sm:block sm:h-[96px]"
        />
        <div className="flex min-w-0 flex-1 items-center justify-between gap-3 px-4 py-3 sm:gap-6 sm:px-6">
          <p className="min-w-0 leading-snug">
            <span className="block text-sm font-bold sm:text-lg">Vai viajar? Compare os voos antes de comprar</span>
            <span className="block text-xs text-slate-200 sm:text-sm">
              Via Certa Viagens<span className="hidden lg:inline">: passagens pelo Brasil e entre Brasil e Estados Unidos</span>
            </span>
          </p>
          <a
            href={href}
            target="_blank"
            rel="sponsored noopener"
            className="inline-flex min-h-[44px] flex-none items-center rounded-lg bg-[#ff5722] px-4 text-sm font-bold text-[#0b1b33] hover:bg-[#ff7a4f] sm:px-5 sm:text-base"
          >
            Buscar<span className="hidden sm:inline">&nbsp;passagens</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
