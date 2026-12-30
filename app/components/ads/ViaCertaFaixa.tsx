"use client";

import { usePathname } from "next/navigation";

/**
 * Faixa da Via Certa Viagens (site do mesmo dono), tratada como publicidade:
 * rótulo visível, rel="sponsored", sem pop-up e fora da impressão/PDF.
 * No layout ela entra no fim do conteúdo; as rotas em FORA não a recebem
 * (institucionais, e as que já têm a faixa colocada à mão, passando "fixa").
 */
const FORA = ["/", "/ferramentas/cobranca-pix", "/ferramentas/autorizacao-viagem", "/sobre", "/contato", "/politica-privacidade", "/politica-editorial", "/termos-uso", "/como-ganhamos-dinheiro", "/parcerias", "/apoie"];

const CSS = `.vcv{max-width:1120px;margin:36px auto;padding:0 16px;box-sizing:border-box;width:100%}.vcv *{box-sizing:border-box}.vcv-r{margin:0 0 5px;font-size:11px;line-height:1.4;letter-spacing:.06em;text-transform:uppercase;color:#5b6675}.vcv-c{display:flex;align-items:stretch;overflow:hidden;border-radius:16px;background:#0b2240}.vcv-c img{display:block;width:192px;height:auto;min-height:96px;max-width:none;flex:none;object-fit:cover}.vcv-t{display:flex;flex:1;min-width:0;align-items:center;justify-content:space-between;gap:20px;padding:14px 24px}.vcv-t p{margin:0;min-width:0;line-height:1.4;color:#dbe4ef;font-size:14px}.vcv-t b{display:block;color:#fff;font-size:18px;font-weight:700;line-height:1.3}.vcv-t a{display:inline-flex;flex:none;align-items:center;min-height:44px;padding:0 20px;border-radius:8px;background:#ff5722;color:#0b1b33;font-size:16px;font-weight:700;text-decoration:none}.vcv-t a:hover{background:#ff7a4f;color:#0b1b33}.vcv-t a:focus-visible{outline:3px solid #fff;outline-offset:2px}@media(max-width:700px){.vcv-c img,.vcv-m{display:none}.vcv-t{gap:12px;padding:12px 16px}.vcv-t p{font-size:12px}.vcv-t b{font-size:14px}.vcv-t a{padding:0 16px;font-size:14px}}@media print{.vcv{display:none!important}}`;

export default function ViaCertaFaixa({ fixa = false }: { fixa?: boolean }) {
  const rota = (usePathname() || "/").replace(/\/$/, "") || "/";
  if (!fixa && FORA.some((r) => rota === r || (r !== "/" && rota.startsWith(r + "/")))) return null;
  const local = rota === "/" ? "inicio" : rota.slice(1).replace(/\//g, "-");
  const href = `https://viacertaviagens.com.br/?utm_source=recibonahora&utm_medium=banner&utm_campaign=sites-proprios&utm_content=${local}`;
  return (
    <aside className="vcv" aria-label="Publicidade: Via Certa Viagens">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <p className="vcv-r">Publicidade</p>
      <div className="vcv-c">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/anuncios/via-certa-faixa.webp" alt="" width={400} height={200} loading="lazy" />
        <div className="vcv-t">
          <p>
            <b>Vai viajar? Compare os voos antes de comprar</b>
            Via Certa Viagens<span className="vcv-m">: passagens pelo Brasil e entre Brasil e Estados Unidos</span>
          </p>
          <a href={href} target="_blank" rel="sponsored noopener">
            Buscar<span className="vcv-m">&nbsp;passagens</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
