
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { flushSync } from 'react-dom';
import PreviewReciboPix, { brCodePedido, type DadosReciboPix, type ProtecaoRecibo } from './PreviewReciboPix';
import { verificarCpfCnpj } from '../../../lib/documento-br';
import AdsKeeperWidget from '../../../components/ads/AdsKeeperWidget';
import { yieldToMain } from '../../../lib/yield-to-main';
import { ApoioPosDownload } from '@/components/apoio/ApoioPix';
import { avisarDocumentoPronto } from '@/lib/documento-pronto';
import { normalizarChavePix } from '../../../lib/pix-brcode';

/** Código curto e aleatório para identificar cada PDF (ex.: RNH-7K2P-9QXD). O site não guarda os dados. */
function novoCodigo(): string {
  const alfabeto = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  const c = Array.from(bytes, (b) => alfabeto[b % alfabeto.length]).join('');
  return `RNH-${c.slice(0, 4)}-${c.slice(4)}`;
}

function agoraFormatado(): string {
  const d = new Date();
  return `${d.toLocaleDateString('pt-BR')} às ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
}

// Componente principal que une o formulário e a pré-visualização
export default function FerramentaReciboPix() {
  // Estados para todos os campos do formulário
  const [formData, setFormData] = useState<DadosReciboPix>({
    id: '0001',
    chavePix: '',
    nomeBeneficiario: '',
    cpfBeneficiario: '',
    nomePagador: '',
    cpfCnpjPagador: '',
    valor: '',
    cidade: '',
    referente: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [protecao, setProtecao] = useState<ProtecaoRecibo>({ codigo: '', geradoEm: '' });
  const previewRef = useRef(null);

  // Código só no cliente, para não divergir entre servidor e navegador.
  useEffect(() => {
    setProtecao({ codigo: novoCodigo(), geradoEm: '' });
  }, []);

  // Aviso amigável quando o CPF/CNPJ (opcional) não confere nos dígitos verificadores
  const avisoDocumento = (valor: string) =>
    verificarCpfCnpj(valor) === 'invalido' ? (
      <p className="mt-1 text-xs text-amber-700" role="status">
        Este CPF/CNPJ não parece válido (os dígitos verificadores não conferem). Confira os números ou deixe o campo em branco: ele é opcional.
      </p>
    ) : null;

  // Função para atualizar o estado do formulário
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const copiaECola = brCodePedido(formData);

  /** Mensagem pronta para o WhatsApp: valor, descrição, Pix Copia e Cola e o aviso para conferir o nome. */
  const mensagemWhatsApp = () => {
    const linhas = [
      `Olá${formData.nomePagador.trim() ? `, ${formData.nomePagador.trim()}` : ''}! Segue a cobrança via Pix:`,
      `Valor: R$ ${formData.valor}`,
      formData.referente.trim() ? `Referente a: ${formData.referente.trim()}` : '',
      '',
      'Pix Copia e Cola:',
      copiaECola,
      '',
      `Antes de confirmar, confira no app do banco se quem recebe é ${formData.nomeBeneficiario.trim()}.`,
    ];
    return linhas.filter((l, i) => l !== '' || i === 3 || i === 6).join('\n');
  };

  const copiarCodigo = async () => {
    if (!copiaECola) return;
    try {
      await navigator.clipboard.writeText(copiaECola);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  };

  // Função para gerar o PDF
  const handleDownloadPdf = async () => {
    if (!previewRef.current || isGenerating) return;
    setIsGenerating(true);

    try {
      // Cada PDF sai com um código novo e a data/hora exata em que foi gerado.
      flushSync(() => setProtecao({ codigo: novoCodigo(), geradoEm: agoraFormatado() }));
      await yieldToMain();
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ]);

      // Escala 2,5 sobre a prévia (~512 px) ≈ 170 dpi na largura útil do A4: nítido na impressão.
      // Captura só o cartão do recibo (sem a sobra do contêiner), para centralizar bem no A4.
      const alvo = (previewRef.current as HTMLElement).querySelector<HTMLElement>('#recibo-pix-preview') ?? previewRef.current;
      const canvas = await html2canvas(alvo, {
        scale: 2.5,
        useCORS: true,
        backgroundColor: '#ffffff',
        // Mesmo layout em qualquer aparelho: a cópia capturada usa largura de computador (512 px, breakpoints sm).
        windowWidth: 1024,
        onclone: (doc) => {
          const el = doc.getElementById('recibo-pix-preview');
          if (el) { el.style.width = '512px'; el.style.maxWidth = '512px'; }
        },
      });

      // JPEG em vez de PNG: o PDF cai de ~6 MB para algumas centenas de KB.
      const imgData = canvas.toDataURL('image/jpeg', 0.85);
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });

      // Encaixa a imagem em A4 (210 × 297 mm) com margem de 10 mm, mantendo a proporção.
      const margem = 10;
      const larguraMax = 210 - margem * 2;
      const alturaMax = 297 - margem * 2;
      const escala = Math.min(larguraMax / canvas.width, alturaMax / canvas.height);
      const largura = canvas.width * escala;
      const altura = canvas.height * escala;
      pdf.addImage(imgData, 'JPEG', (210 - largura) / 2, margem, largura, altura);
      pdf.save(`cobranca-pix-${formData.id || 'doc'}.pdf`);
      avisarDocumentoPronto();
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

      {/* Coluna 1: Formulário de Entrada */}
      <div className="lg:col-span-1">
        <div className="space-y-5 p-4 sm:p-6 border border-gray-200 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-gray-800">Preencha os dados da cobrança</h3>

          {/* Seção: Beneficiário (Quem Recebe) */}
          <div className="border-b border-gray-200 pb-4">
            <h4 className="text-lg font-semibold text-blue-700 mb-3">Quem cobra (recebe o Pix)</h4>

            <div className="space-y-3">
              <div>
                <label htmlFor="nomeBeneficiario" className="block text-sm font-medium text-gray-900">Nome completo ou nome da empresa *</label>
                <input type="text" name="nomeBeneficiario" id="nomeBeneficiario" value={formData.nomeBeneficiario} onChange={handleInputChange} className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Ex: João da Silva" required />
              </div>

              <div>
                <label htmlFor="cpfBeneficiario" className="block text-sm font-medium text-gray-900">CPF/CNPJ (opcional)</label>
                <input type="text" name="cpfBeneficiario" id="cpfBeneficiario" value={formData.cpfBeneficiario} onChange={handleInputChange} className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="000.000.000-00" aria-invalid={verificarCpfCnpj(formData.cpfBeneficiario) === 'invalido'} />
                {avisoDocumento(formData.cpfBeneficiario)}
              </div>

              <div>
                <label htmlFor="chavePix" className="block text-sm font-medium text-gray-900">Chave PIX de Destino *</label>
                <input type="text" name="chavePix" id="chavePix" value={formData.chavePix} onChange={handleInputChange} className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="CPF, CNPJ, Celular, E-mail ou Chave Aleatória" required />
                <p className="mt-1 text-xs text-gray-500">Use uma chave sua, no mesmo nome informado acima. Celular com DDD (ex.: (11) 91234-5678), CPF/CNPJ, e-mail ou chave aleatória.</p>
                {formData.chavePix.trim() && !normalizarChavePix(formData.chavePix) && (
                  <p className="mt-1 text-xs text-amber-700" role="status">
                    Não reconhecemos essa chave Pix, então o QR Code de pagamento não será gerado. Confira se digitou certo.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Seção: Pagador (Quem Paga) */}
          <div className="border-b border-gray-200 pb-4">
            <h4 className="text-lg font-semibold text-green-700 mb-3">Quem paga (opcional)</h4>

            <div className="space-y-3">
              <div>
                <label htmlFor="nomePagador" className="block text-sm font-medium text-gray-900">Nome do cliente</label>
                <input type="text" name="nomePagador" id="nomePagador" value={formData.nomePagador} onChange={handleInputChange} className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Ex: Maria Oliveira" />
              </div>

              <div>
                <label htmlFor="cpfCnpjPagador" className="block text-sm font-medium text-gray-900">CPF/CNPJ (opcional)</label>
                <input type="text" name="cpfCnpjPagador" id="cpfCnpjPagador" value={formData.cpfCnpjPagador} onChange={handleInputChange} className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="000.000.000-00" aria-invalid={verificarCpfCnpj(formData.cpfCnpjPagador) === 'invalido'} />
                {avisoDocumento(formData.cpfCnpjPagador)}
              </div>
            </div>
          </div>

          {/* Seção: Detalhes do Pagamento */}
          <div>
            <h4 className="text-lg font-semibold text-gray-700 mb-3">O que está sendo cobrado</h4>

            <div className="space-y-3">
              <div>
                <label htmlFor="valor" className="block text-sm font-medium text-gray-900">Valor (R$) *</label>
                <input type="text" name="valor" id="valor" value={formData.valor} onChange={handleInputChange} className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="150,00" required />
              </div>

              <div>
                <label htmlFor="referente" className="block text-sm font-medium text-gray-900">Referente a *</label>
                <input type="text" name="referente" id="referente" value={formData.referente} onChange={handleInputChange} className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Ex: Aula de violão - dezembro" required />
                <p className="mt-1 text-xs text-gray-500">Vai no PDF e dentro do QR Code (até 40 letras, sem acento). Muitos apps de banco mostram esse texto a quem paga.</p>
              </div>

              <div>
                <label htmlFor="cidade" className="block text-sm font-medium text-gray-900">Sua cidade</label>
                <input type="text" name="cidade" id="cidade" value={formData.cidade} onChange={handleInputChange} className="mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Ex: São Paulo" />
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Coluna 2: Pré-visualização e Ações */}
      <div className="lg:col-span-1 lg:sticky top-8 self-start">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Pré-visualização da cobrança</h3>
        <div ref={previewRef} className="mb-6">
          <PreviewReciboPix data={formData} protecao={protecao} />
        </div>
        <button 
          onClick={handleDownloadPdf}
          disabled={isGenerating}
          className="w-full bg-blue-600 text-white font-bold py-4 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
          <i className="fa-solid fa-file-arrow-down"></i>
          {isGenerating ? 'Gerando PDF...' : 'Baixar cobrança em PDF'}
        </button>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={copiaECola ? `https://wa.me/?text=${encodeURIComponent(mensagemWhatsApp())}` : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!copiaECola}
            className={`flex items-center justify-center gap-2 rounded-lg py-3 px-4 font-bold text-white shadow-md transition-colors ${copiaECola ? 'bg-green-600 hover:bg-green-700' : 'pointer-events-none bg-green-300'}`}
          >
            <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
            Enviar no WhatsApp
          </a>
          <button
            type="button"
            onClick={copiarCodigo}
            disabled={!copiaECola}
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white py-3 px-4 font-bold text-slate-800 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-400"
          >
            <i className="fa-regular fa-copy" aria-hidden="true"></i>
            {copiado ? 'Código copiado!' : 'Copiar Pix Copia e Cola'}
          </button>
        </div>
        {!copiaECola && (
          <p className="mt-2 text-xs text-gray-600 text-center">Preencha seu nome, a chave Pix e o valor para liberar o QR Code, o WhatsApp e o código.</p>
        )}
        <p className="mt-3 text-xs text-gray-600 text-center">
          Ao baixar, você declara que os dados são verdadeiros e que a chave Pix informada é sua.
        </p>
        <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-semibold">
            <i className="fa-solid fa-shield-halved mr-2" aria-hidden="true"></i>
            Cobrança não é comprovante de pagamento
          </p>
          <p className="mt-1">
            O documento é um pedido de pagamento. O pagamento só se confirma pelo comprovante da transação emitido pelo
            banco e pelo valor no extrato de quem recebe. Usá-lo para enganar alguém é proibido pelos{' '}
            <a href="/termos-uso" className="underline font-medium">Termos de Uso</a> e pode configurar estelionato (art. 171 do Código Penal).
          </p>
          <p className="mt-2">
            <a href="/guias/como-saber-se-comprovante-pix-e-falso" className="font-semibold underline">
              Recebeu um comprovante e ficou em dúvida? Veja como saber se um comprovante Pix é falso →
            </a>
          </p>
          <p className="mt-1">
            <a href="/guias/como-conferir-recebedor-antes-de-pagar-pix" className="font-semibold underline">
              Vai pagar? Veja como conferir quem vai receber antes de confirmar o Pix →
            </a>
          </p>
        </div>
        <ApoioPosDownload />
        <AdsKeeperWidget />
      </div>

    </div>
  );
}
