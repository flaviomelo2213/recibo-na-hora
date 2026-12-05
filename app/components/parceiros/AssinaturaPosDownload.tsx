'use client';

import { useEffect, useState } from 'react';
import { EVENTO_DOCUMENTO_PRONTO } from '@/lib/documento-pronto';
import { PARCEIRO_ASSINATURA as P } from '@/_config/parceiros';

/**
 * Sugestão de assinatura eletrônica para documentos que a outra parte precisa assinar.
 * Altura mínima desde o início; só cresce depois do clique em baixar (não conta como pulo de layout). Antes é só uma dica,
 * depois mostra o parceiro com aviso de comissão. Não é pop-up nem elemento fixo e não entra no PDF.
 */
export default function AssinaturaPosDownload() {
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const mostrar = () => setPronto(true);
    window.addEventListener(EVENTO_DOCUMENTO_PRONTO, mostrar);
    return () => window.removeEventListener(EVENTO_DOCUMENTO_PRONTO, mostrar);
  }, []);

  return (
    <div className="no-print print:hidden my-6 min-h-[150px]">
      <section
        aria-label="Assinatura eletrônica"
        className="h-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm text-slate-700"
      >
        {!pronto ? (
          <p>
            <span className="font-semibold text-slate-900">Precisa que a outra parte assine?</span> Depois de baixar o
            PDF, você pode imprimir e assinar à mão ou enviar para assinatura eletrônica, sem precisar se encontrar.
          </p>
        ) : (
          <div className="space-y-2">
            <p className="font-semibold text-slate-900">Precisa que a outra parte assine?</p>
            <p>
              Envie o PDF pela <strong>{P.nome}</strong>: {P.descricao}. {P.beneficio}.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={P.href}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
              >
                Assinar com a {P.nome}
              </a>
              <a href="/parcerias" className="text-xs text-slate-500 underline">Ver parceiros</a>
            </div>
            <p className="text-xs text-slate-500">{P.aviso}</p>
          </div>
        )}
      </section>
    </div>
  );
}
