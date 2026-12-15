import { MetadataRoute } from 'next'
import { ALL_SLUGS } from './modelo/[tipo]/data'
import { ALL_BLOG_SLUGS } from './_data/blogPosts'
import { ALL_PROFISSAO_SLUGS, PROFISSOES_INDEXADAS } from './_data/profissoes'
import { ALL_GUIA_SLUGS } from './_data/guias'
import { ALL_PERGUNTA_SLUGS } from './_data/perguntas'
import { ALL_COMPARACAO_SLUGS } from './_data/comparacoes'

const BASE = 'https://www.recibonahora.com.br'

export default function sitemap(): MetadataRoute.Sitemap {

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: 'daily',   priority: 1.0 },
    { url: `${BASE}/ferramentas`, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE}/reforma-tributaria`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/calculadora`, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE}/reforma-tributaria/cronograma`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/cbs`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/simples-nacional`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/mei`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/aluguel`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/cnpj-tecnico`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/ibs`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/imposto-seletivo`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/creditos-ibs-cbs`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/mei/perdao-de-dividas`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/legislacao`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/reforma-tributaria/split-payment`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/recibos`, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE}/contratos`, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE}/orcamentos`, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE}/mei`, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE}/imposto-de-renda-2026`, changeFrequency: 'monthly', priority: 0.8 },
    // /recursos removida do sitemap na Fase 4A: diretório de links de afiliado,
    // agora `noindex, follow` (ver app/recursos/page.tsx). Continua acessível.
    { url: `${BASE}/blog`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/educacao-financeira`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/apoio-corretor`, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/requerimentos`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contato`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/sobre`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/parcerias`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/como-ganhamos-dinheiro`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/politica-privacidade`, changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${BASE}/termos-uso`, changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${BASE}/politica-editorial`, changeFrequency: 'yearly',  priority: 0.3 },
    // /mapa-de-perguntas removida do sitemap na Fase 4B: subconjunto estrito de
    // /perguntas (mesmas 19 perguntas, sem categorias nem resumos), agora
    // `noindex, follow`. Continua publicada e linkada no rodapé.
  ]

  const toolPages: MetadataRoute.Sitemap = [
    '/ferramentas/recibo-simples',
    '/ferramentas/cobranca-pix',
    '/ferramentas/qr-code-pix-balcao',
    '/verificar-recibo',
    '/ferramentas/imobiliario',
    '/ferramentas/recibo-rpa',
    '/ferramentas/orcamento',
    '/ferramentas/procuracao',
    '/ferramentas/procuracao-plenos-poderes',
    '/ferramentas/procuracao-inss',
    '/ferramentas/procuracao-bancaria',
    '/ferramentas/procuracao-imoveis',
    '/ferramentas/procuracao-profissional',
    '/ferramentas/nota-promissoria',
    '/ferramentas/contrato-completo',
    '/ferramentas/calculadora-rescisao',
    '/ferramentas/mei-relatorio',
    '/ferramentas/curriculo-profissional',
    '/ferramentas/vale-transporte',
    '/ferramentas/autorizacao-viagem',
    '/ferramentas/prefeitura',
    '/contrato-locacao',
    '/gerar/recibo-salario',
    '/gerar/venda-veiculo',
    '/requerimentos/declaracao-endereco',
    '/requerimentos/itbi-modelo',
    '/requerimentos/lai-pedido',
  ].map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Base modelo pages (index + 15 tipos)
  const modeloBasePages: MetadataRoute.Sitemap = [
    { url: `${BASE}/modelo`, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...ALL_SLUGS.map((slug) => ({
      url: `${BASE}/modelo/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]

  // Geo modelo pages (modelo/[tipo]/[cidade]) removidas do sitemap: noindex temporário
  // aplicado (ver app/modelo/[tipo]/[cidade]/page.tsx) por serem quase-duplicatas sem
  // link interno. Reintroduzir aqui somente após enriquecimento real de conteúdo.
  const modeloGeoPages: MetadataRoute.Sitemap = []

  // Static blog posts (directories)
  const blogStaticPages: MetadataRoute.Sitemap = [
    '/blog/como-fazer-recibo',
    // Auditoria nov/2026: recibo-tem-validade-legal e diferenca-recibo-nota-fiscal foram unidos
    // (redirect em next.config.js); os posts de consórcio ficaram com noindex (fora do tema do site).
  ].map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Dynamic blog posts (from blogPosts.ts)
  const blogDynamicPages: MetadataRoute.Sitemap = ALL_BLOG_SLUGS.map((slug) => ({
    url: `${BASE}/blog/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Profissoes base pages (30)
  const profissoesBasePages: MetadataRoute.Sitemap = [
    { url: `${BASE}/profissoes`, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...ALL_PROFISSAO_SLUGS.filter((slug) => PROFISSOES_INDEXADAS.has(slug)).map((slug) => ({
      url: `${BASE}/profissoes/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  // Profissoes geo pages (profissoes/[profissao]/[cidade]) removidas do sitemap:
  // noindex temporário aplicado (ver app/profissoes/[profissao]/[cidade]/page.tsx)
  // por serem quase-duplicatas sem link interno de navegação. Reintroduzir aqui
  // somente após enriquecimento real de conteúdo por cidade.

  // Guias pages (8)
  const guiasPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/guias`, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...ALL_GUIA_SLUGS.map((slug) => ({
      url: `${BASE}/guias/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  // Perguntas pages (20 Q&A + index)
  const perguntasPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/perguntas`, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...ALL_PERGUNTA_SLUGS.map((slug) => ({
      url: `${BASE}/perguntas/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  // Comparacoes pages (5 + index)
  const comparacoesPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/comparacoes`, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...ALL_COMPARACAO_SLUGS.map((slug) => ({
      url: `${BASE}/comparacoes/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  // Modelo format variant pages (/modelo/{tipo}-{formato}) removidas do sitemap:
  // ~73% do texto era idêntico entre as páginas de um mesmo formato e o conteúdo
  // herdado era genérico de recibo, aplicado também a contrato, procuração,
  // declaração e nota promissória. As variantes seguem acessíveis por
  // compatibilidade, mas com `noindex, follow` e canonical para /modelo/{tipo}
  // (ver app/modelo/[tipo]/page.tsx). Não reintroduzir aqui.
  const modeloFormatPages: MetadataRoute.Sitemap = []

  return [
    ...staticPages,
    ...toolPages,
    ...modeloBasePages,
    ...modeloGeoPages,
    ...modeloFormatPages,
    ...blogStaticPages,
    ...blogDynamicPages,
    ...profissoesBasePages,
    ...guiasPages,
    ...perguntasPages,
    ...comparacoesPages,
  ]
}
