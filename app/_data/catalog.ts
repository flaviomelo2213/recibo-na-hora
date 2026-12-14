export type ToolCategoryId =
  | "recibos"
  | "contratos"
  | "orcamentos"
  | "requerimentos"
  | "mei"
  | "outros";

export type Badge = "Popular" | "Novo" | "Grátis" | "Beta" | "Em breve";

export type IconKey =
  | "receipt"
  | "fileText"
  | "fileSignature"
  | "clipboard"
  | "scale"
  | "shield"
  | "sparkles"
  | "home"
  | "contact"
  | "calculator";

export type ToolCategory = {
  id: ToolCategoryId;
  label: string;
  description?: string;
};

export type ToolItem = {
  id: string;
  name: string;
  description: string;
  categoryId: ToolCategoryId;
  href?: string;           // quando rota existe
  comingSoon?: boolean;    // true quando NÃO existe rota
  badges?: Badge[];
  iconKey?: IconKey;
  mostUsed?: boolean;      // “Mais usados”
};

export const CATEGORIES: ToolCategory[] = [
  { id: "recibos", label: "Recibos", description: "Modelos de recibo prontos para preencher e baixar." },
  { id: "contratos", label: "Contratos", description: "Contratos simples e objetivos para o dia a dia." },
  { id: "orcamentos", label: "Orçamentos", description: "Gere propostas e orçamentos profissionais." },
  { id: "requerimentos", label: "Requerimentos", description: "Modelos formais para órgãos e solicitações." },
  { id: "mei", label: "MEI", description: "Ferramentas e guias rápidos para MEI." },
  { id: "outros", label: "Outros", description: "Documentos e utilitários diversos." },
];

// Importante: só coloque href quando tiver certeza que a rota existe.
// Caso contrário: comingSoon: true e sem href.
export const TOOLS: ToolItem[] = [
  {
    id: "recibos-landing",
    name: "Recibos",
    description: "Acesse modelos de recibo e gere versões prontas para imprimir.",
    categoryId: "recibos",
    href: "/recibos",
    badges: ["Grátis", "Popular"],
    iconKey: "receipt",
    mostUsed: true,
  },
  {
    id: "contratos-landing",
    name: "Contratos",
    description: "Modelos essenciais com linguagem clara e objetiva.",
    categoryId: "contratos",
    href: "/contratos",
    badges: ["Novo"],
    iconKey: "fileSignature",
    mostUsed: true,
  },
  {
    id: "orcamentos-landing",
    name: "Orçamentos",
    description: "Crie orçamentos com aparência profissional e pronta para enviar.",
    categoryId: "orcamentos",
    href: "/orcamentos",
    badges: ["Grátis", "Popular"],
    iconKey: "clipboard",
    mostUsed: true,
  },
  {
    id: "mei-landing",
    name: "MEI",
    description: "Página pilar com recursos e atalhos para MEI.",
    categoryId: "mei",
    href: "/mei",
    badges: ["Novo"],
    iconKey: "shield",
  },
  {
    id: "lai-pedido",
    name: "Pedido via Lei de Acesso à Informação (LAI)",
    description: "Solicite informações a órgãos públicos com modelo formal e PDF.",
    categoryId: "requerimentos",
    href: "/requerimentos/lai-pedido",
    badges: ["Novo", "Grátis"],
    iconKey: "fileText",
    mostUsed: true,
  },
  {
    id: "declaracao-endereco",
    name: "Declaração de Endereço",
    description: "Gere uma declaração simples de endereço, pronta para baixar.",
    categoryId: "requerimentos",
    href: "/requerimentos/declaracao-endereco",
    badges: ["Grátis"],
    iconKey: "home",
  },
  {
    id: "itbi-modelo",
    name: "Requerimento de Benefício no ITBI",
    description: "Modelo para solicitar benefício/redução/isenção de ITBI.",
    categoryId: "requerimentos",
    href: "/requerimentos/itbi-modelo",
    badges: ["Grátis"],
    iconKey: "scale",
  },
  {
    id: "prefeitura",
    name: "Central do Cidadão (Requerimentos à Prefeitura)",
    description: "Requerimento geral, recurso de multa de trânsito e zeladoria urbana em PDF.",
    categoryId: "requerimentos",
    href: "/ferramentas/prefeitura",
    badges: ["Grátis"],
    iconKey: "fileText",
  },
  {
    id: "cobranca-pix",
    name: "Cobrança via Pix",
    description: "Gere o QR Code Pix com valor e descrição, baixe em PDF ou envie a cobrança pelo WhatsApp.",
    categoryId: "recibos",
    href: "/ferramentas/cobranca-pix",
    badges: ["Novo"],
    iconKey: "sparkles",
  },
  {
    id: "qr-code-pix-balcao",
    name: "QR Code Pix para Balcão",
    description: "Placa com QR Code Pix e os dados da sua empresa para imprimir e deixar no caixa.",
    categoryId: "recibos",
    href: "/ferramentas/qr-code-pix-balcao",
    badges: ["Novo"],
    iconKey: "sparkles",
  },
  {
    id: "recibo-simples",
    name: "Recibo Simples",
    description: "Modelo básico de recibo para qualquer tipo de pagamento.",
    categoryId: "recibos",
    href: "/ferramentas/recibo-simples",
    badges: ["Grátis", "Popular"],
    iconKey: "receipt",
  },
  {
    id: "recibo-rpa",
    name: "Recibo RPA (Autônomo)",
    description: "Recibo de Pagamento a Autônomo com cálculo de impostos (INSS, IRRF, ISS).",
    categoryId: "recibos",
    href: "/ferramentas/recibo-rpa",
    badges: ["Novo", "Grátis"],
    iconKey: "receipt",
  },
  {
    id: "recibo-aluguel",
    name: "Recibo de Aluguel",
    description: "Recibo específico para locação de imóveis.",
    categoryId: "recibos",
    href: "/ferramentas/imobiliario",
    badges: ["Grátis"],
    iconKey: "receipt",
  },
  {
    id: "contrato-locacao",
    name: "Contrato de Locação Residencial",
    description: "Contrato completo para locação de imóvel residencial.",
    categoryId: "contratos",
    href: "/contrato-locacao",
    badges: ["Novo", "Grátis"],
    iconKey: "fileSignature",
  },
  {
    id: "procuracao-plenos-poderes",
    name: "Procuração de Plenos Poderes",
    description: "Procuração ampla para representação legal geral.",
    categoryId: "contratos",
    href: "/ferramentas/procuracao-plenos-poderes",
    badges: ["Novo", "Grátis"],
    iconKey: "fileSignature",
  },
  {
    id: "procuracao-inss",
    name: "Procuração para INSS",
    description: "Procuração específica para trâmites no INSS.",
    categoryId: "contratos",
    href: "/ferramentas/procuracao-inss",
    badges: ["Novo", "Grátis"],
    iconKey: "fileSignature",
  },
  {
    id: "procuracao-bancaria",
    name: "Procuração Bancária",
    description: "Procuração para movimentação e transações bancárias.",
    categoryId: "contratos",
    href: "/ferramentas/procuracao-bancaria",
    badges: ["Novo", "Grátis"],
    iconKey: "fileSignature",
  },
  {
    id: "procuracao-imoveis",
    name: "Procuração para Imóveis e Inventário",
    description: "Procuração para transações imobiliárias e inventário.",
    categoryId: "contratos",
    href: "/ferramentas/procuracao-imoveis",
    badges: ["Novo", "Grátis"],
    iconKey: "fileSignature",
  },
  {
    id: "procuracao-simples",
    name: "Procuração Simples",
    description: "Procuração básica personalizável.",
    categoryId: "contratos",
    href: "/ferramentas/procuracao",
    badges: ["Grátis"],
    iconKey: "fileSignature",
  },
  {
    id: "procuracao-profissional",
    name: "Procuração Profissional",
    description: "Procuração com recursos avançados de personalização.",
    categoryId: "contratos",
    href: "/ferramentas/procuracao-profissional",
    badges: ["Grátis"],
    iconKey: "fileSignature",
  },
  {
    id: "curriculo",
    name: "Gerador de Currículo",
    description: "Crie um currículo enxuto e profissional em minutos.",
    categoryId: "outros",
    href: "/ferramentas/curriculo-profissional",
    badges: ["Novo"],
    iconKey: "contact",
  },
  {
    id: "rescisao-clt",
    name: "Calculadora de Rescisão CLT",
    description: "Estimativa rápida de verbas rescisórias.",
    categoryId: "outros",
    href: "/ferramentas/calculadora-rescisao",
    badges: ["Popular"],
    iconKey: "calculator",
  },
  {
    id: "autorizacao-viagem",
    name: "Autorização de Viagem para Menor",
    description: "Autorização de viagem nacional para menores, conforme a Resolução 131/2011 do CNJ.",
    categoryId: "outros",
    href: "/ferramentas/autorizacao-viagem",
    badges: ["Grátis"],
    iconKey: "fileSignature",
  },
  {
    id: "recibo-salario",
    name: "Recibo de Salário e Diarista",
    description: "Recibo de pagamento de salário ou diária em duas vias, com descontos e valor líquido.",
    categoryId: "recibos",
    href: "/gerar/recibo-salario",
    badges: ["Grátis"],
    iconKey: "receipt",
  },
  {
    id: "recibo-venda-veiculo",
    name: "Recibo de Compra e Venda de Veículo",
    description: "Recibo de venda de carro ou moto com RENAVAM, placa, chassi e dados de comprador e vendedor.",
    categoryId: "recibos",
    href: "/gerar/venda-veiculo",
    badges: ["Grátis"],
    iconKey: "receipt",
  },
];