'use client';

import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { gerarBrCodeEstatico, normalizarChavePix, valorBrCode } from '../../../lib/pix-brcode';
import { parseValorBR } from '../../../lib/valor-extenso';
import { avisarDocumentoPronto } from '@/lib/documento-pronto';
import { yieldToMain } from '../../../lib/yield-to-main';

interface DadosPlaca {
  nomeEmpresa: string;
  nomeTitular: string;
  chavePix: string;
  cidade: string;
  valor: string;
  descricao: string;
  mensagem: string;
  whatsapp: string;
  site: string;
  cor: string;
  tamanho: 'a4' | 'a5';
}

const CORES = [
  { id: 'verde', nome: 'Verde', hex: '#047857' },
  { id: 'azul', nome: 'Azul', hex: '#1d4ed8' },
  { id: 'preto', nome: 'Preto', hex: '#111827' },
  { id: 'laranja', nome: 'Laranja', hex: '#c2410c' },
];

/** QR Code Pix estático da placa. Sem valor, o cliente digita o valor da compra no app do banco. */
function brCodePlaca(d: DadosPlaca): string {
  const chave = normalizarChavePix(d.chavePix);
  if (!chave || !d.nomeTitular.trim()) return '';
  const valor = valorBrCode(parseValorBR(d.valor));
  return gerarBrCodeEstatico({ chave, nome: d.nomeTitular, cidade: d.cidade, valor, descricao: d.descricao });
}

const campo = 'mt-1 w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent';

export default function PlacaPix() {
  const [d, setD] = useState<DadosPlaca>({
    nomeEmpresa: '',
    nomeTitular: '',
    chavePix: '',
    cidade: '',
    valor: '',
    descricao: '',
    mensagem: 'Obrigado pela preferência!',
    whatsapp: '',
    site: '',
    cor: CORES[0].hex,
    tamanho: 'a4',
  });
  const [qr, setQr] = useState('');
  const [gerando, setGerando] = useState(false);
  const placaRef = useRef<HTMLDivElement>(null);

  const brCode = brCodePlaca(d);
  const valorNum = parseValorBR(d.valor);
  const temValor = valorNum !== null && valorNum > 0;

  useEffect(() => {
    let ativo = true;
    if (!brCode) { setQr(''); return; }
    QRCode.toDataURL(brCode, { width: 600, margin: 1, errorCorrectionLevel: 'M' })
      .then((url: string) => { if (ativo) setQr(url); })
      .catch((err: unknown) => console.error('Falha ao gerar QR Code:', err));
    return () => { ativo = false; };
  }, [brCode]);

  const mudar = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setD((prev) => ({ ...prev, [name]: value }));
  };

  const baixarPdf = async () => {
    if (!placaRef.current || !brCode || gerando) return;
    setGerando(true);
    try {
      await yieldToMain();
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import('html2canvas'), import('jspdf')]);
      const canvas = await html2canvas(placaRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#ffffff',
        windowWidth: 1024,
        onclone: (doc) => {
          const el = doc.getElementById('placa-pix');
          if (el) { el.style.width = '420px'; el.style.maxWidth = '420px'; }
        },
      });
      const img = canvas.toDataURL('image/jpeg', 0.92);
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
      // A4 inteira: uma placa grande. A5: duas placas por folha (corte na linha do meio).
      const larguraMax = d.tamanho === 'a4' ? 170 : 120;
      const alturaMax = d.tamanho === 'a4' ? 257 : 128;
      const escala = Math.min(larguraMax / canvas.width, alturaMax / canvas.height);
      const w = canvas.width * escala;
      const h = canvas.height * escala;
      if (d.tamanho === 'a4') {
        pdf.addImage(img, 'JPEG', (210 - w) / 2, (297 - h) / 2, w, h);
      } else {
        pdf.addImage(img, 'JPEG', (210 - w) / 2, (148.5 - h) / 2, w, h);
        pdf.addImage(img, 'JPEG', (210 - w) / 2, 148.5 + (148.5 - h) / 2, w, h);
        pdf.setDrawColor(180);
        pdf.setLineDashPattern([2, 2], 0);
        pdf.line(10, 148.5, 200, 148.5);
      }
      pdf.save(`placa-qr-code-pix-${d.tamanho}.pdf`);
      avisarDocumentoPronto();
    } finally {
      setGerando(false);
    }
  };

  const baixarPng = () => {
    if (!qr) return;
    const a = document.createElement('a');
    a.href = qr;
    a.download = 'qr-code-pix.png';
    a.click();
  };

  const chaveInvalida = d.chavePix.trim() !== '' && !normalizarChavePix(d.chavePix);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="space-y-5 p-4 sm:p-6 border border-gray-200 rounded-lg shadow-sm">
        <h3 className="text-xl font-semibold text-gray-800">Dados da placa</h3>

        <div className="border-b border-gray-200 pb-4 space-y-3">
          <h4 className="text-lg font-semibold text-emerald-700">Dados do Pix</h4>
          <div>
            <label htmlFor="nomeTitular" className="block text-sm font-medium text-gray-900">Nome do titular da conta *</label>
            <input id="nomeTitular" name="nomeTitular" value={d.nomeTitular} onChange={mudar} className={campo} placeholder="Ex: Padaria Pão Quente Ltda ou Maria Souza" />
            <p className="mt-1 text-xs text-gray-500">Use o nome que o banco mostra ao cliente na hora de pagar. Ele aparece na placa para o cliente conferir.</p>
          </div>
          <div>
            <label htmlFor="chavePix" className="block text-sm font-medium text-gray-900">Chave Pix *</label>
            <input id="chavePix" name="chavePix" value={d.chavePix} onChange={mudar} className={campo} placeholder="CNPJ, CPF, celular, e-mail ou chave aleatória" />
            {chaveInvalida && (
              <p className="mt-1 text-xs text-amber-700" role="status">Não reconhecemos essa chave Pix. Confira se digitou certo.</p>
            )}
          </div>
          <div>
            <label htmlFor="cidade" className="block text-sm font-medium text-gray-900">Cidade</label>
            <input id="cidade" name="cidade" value={d.cidade} onChange={mudar} className={campo} placeholder="Ex: Campinas" />
          </div>
          <div>
            <label htmlFor="valor" className="block text-sm font-medium text-gray-900">Valor fixo (opcional)</label>
            <input id="valor" name="valor" value={d.valor} onChange={mudar} className={campo} placeholder="Deixe em branco para o cliente digitar" inputMode="decimal" />
            <p className="mt-1 text-xs text-gray-500">No balcão, o normal é deixar em branco: o cliente digita o valor da compra. Use valor fixo só para um produto ou serviço de preço único.</p>
          </div>
          <div>
            <label htmlFor="descricao" className="block text-sm font-medium text-gray-900">Descrição no QR Code (opcional)</label>
            <input id="descricao" name="descricao" value={d.descricao} onChange={mudar} className={campo} maxLength={40} placeholder="Ex: Compra na Padaria Pão Quente" />
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-lg font-semibold text-emerald-700">Dados da empresa na placa</h4>
          <div>
            <label htmlFor="nomeEmpresa" className="block text-sm font-medium text-gray-900">Nome da empresa ou do negócio</label>
            <input id="nomeEmpresa" name="nomeEmpresa" value={d.nomeEmpresa} onChange={mudar} className={campo} placeholder="Ex: Padaria Pão Quente" />
          </div>
          <div>
            <label htmlFor="mensagem" className="block text-sm font-medium text-gray-900">Mensagem</label>
            <input id="mensagem" name="mensagem" value={d.mensagem} onChange={mudar} className={campo} maxLength={60} />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-900">WhatsApp</label>
              <input id="whatsapp" name="whatsapp" value={d.whatsapp} onChange={mudar} className={campo} placeholder="(11) 91234-5678" />
            </div>
            <div>
              <label htmlFor="site" className="block text-sm font-medium text-gray-900">Instagram ou site</label>
              <input id="site" name="site" value={d.site} onChange={mudar} className={campo} placeholder="@padariapaoquente" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="cor" className="block text-sm font-medium text-gray-900">Cor da placa</label>
              <select id="cor" name="cor" value={d.cor} onChange={mudar} className={campo}>
                {CORES.map((c) => <option key={c.id} value={c.hex}>{c.nome}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="tamanho" className="block text-sm font-medium text-gray-900">Tamanho para imprimir</label>
              <select id="tamanho" name="tamanho" value={d.tamanho} onChange={mudar} className={campo}>
                <option value="a4">Folha A4 inteira</option>
                <option value="a5">Meia folha (2 placas por A4)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:sticky top-8 self-start">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Pré-visualização da placa</h3>
        <div ref={placaRef} className="mx-auto w-full max-w-[420px]">
          <div id="placa-pix" className="w-full overflow-hidden rounded-2xl border-4 bg-white text-center" style={{ borderColor: d.cor }}>
            <div className="px-6 py-5 text-white" style={{ backgroundColor: d.cor }}>
              {d.nomeEmpresa.trim() && <p className="text-lg font-bold leading-tight break-words">{d.nomeEmpresa}</p>}
              <p className="mt-1 text-3xl font-black tracking-tight">Pague com Pix</p>
            </div>
            <div className="px-6 py-5">
              {qr ? (
                <img src={qr} alt="QR Code Pix" className="mx-auto w-64 h-64" />
              ) : (
                <div className="mx-auto flex w-64 h-64 items-center justify-center rounded-lg bg-slate-100 p-4 text-sm text-slate-500">
                  Preencha o nome do titular e a chave Pix para gerar o QR Code
                </div>
              )}
              <p className="mt-3 text-base font-semibold text-slate-800">
                {temValor ? `Valor: R$ ${d.valor}` : 'Abra o app do seu banco, escolha Pix e aponte a câmera'}
              </p>
              {temValor && <p className="text-sm text-slate-600">Abra o app do seu banco, escolha Pix e aponte a câmera</p>}
              <div className="mt-4 rounded-lg border-2 border-dashed p-3 text-sm text-slate-800" style={{ borderColor: d.cor }}>
                <p className="font-bold">Antes de pagar, confira o nome:</p>
                <p className="mt-1 text-base font-black break-words">{d.nomeTitular || '[NOME DO TITULAR]'}</p>
              </div>
              <p className="mt-3 text-xs text-slate-600 break-all">Chave Pix: {d.chavePix || '[CHAVE PIX]'}</p>
              {d.mensagem.trim() && <p className="mt-3 text-base font-semibold" style={{ color: d.cor }}>{d.mensagem}</p>}
              {(d.whatsapp.trim() || d.site.trim()) && (
                <p className="mt-2 text-sm text-slate-700 break-words">
                  {d.whatsapp.trim() && <span>WhatsApp {d.whatsapp}</span>}
                  {d.whatsapp.trim() && d.site.trim() && <span> · </span>}
                  {d.site.trim() && <span>{d.site}</span>}
                </p>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={baixarPdf}
          disabled={!brCode || gerando}
          className="mt-6 w-full rounded-lg bg-emerald-600 py-4 px-4 font-bold text-white shadow-md transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-300 flex items-center justify-center gap-3"
        >
          <i className="fa-solid fa-print" aria-hidden="true"></i>
          {gerando ? 'Gerando PDF...' : 'Baixar placa em PDF para imprimir'}
        </button>
        <button
          onClick={baixarPng}
          disabled={!qr}
          className="mt-3 w-full rounded-lg border border-slate-300 bg-white py-3 px-4 font-bold text-slate-800 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-400"
        >
          Baixar só o QR Code (imagem PNG)
        </button>
        <p className="mt-3 text-xs text-gray-600 text-center">
          Ao baixar, você declara que a chave Pix é sua. Faça um Pix de teste de R$ 0,01 antes de colocar a placa no balcão.
        </p>
      </div>
    </div>
  );
}
