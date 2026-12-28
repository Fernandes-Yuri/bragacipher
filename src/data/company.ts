export const COMPANY_INFO = {
  brandName: 'Braga Tech',
  legalName: '68.988.543 YURI FERNANDES DOS SANTOS',
  cnpj: '68.988.543/0001-00',
  cnpjDigits: '68988543000100',
  email: 'workfjsyuri@gmail.com',
  phoneDisplay: '+55 (11) 96780-8252',
  whatsappUrl: 'https://wa.me/5511967808252',
  githubUrl: 'https://github.com/Fernandes-Yuri',
  githubHandle: 'github.com/Fernandes-Yuri',
  logoSrc: '/assets/aistudio/image_a01848c0.png',
  jurisdictionNote:
    'Operação regida pela legislação brasileira vigente. Por privacidade cadastral de Microempreendedor Individual (MEI), o endereço físico não é exposto publicamente, aplicando-se o foro da comarca de domicílio do usuário ou consumidor.',
  institutionalNote:
    'A Braga Tech centraliza o desenvolvimento, a publicação no Google Play Console, o código aberto e a manutenção contínua dos softwares desenvolvidos sob a titularidade de 68.988.543 YURI FERNANDES DOS SANTOS.',
} as const;

export type AppStatus = 'published' | 'development';

export interface SoftwareProduct {
  id: string;
  name: string;
  category: string;
  platform: string;
  status: AppStatus;
  statusLabel: string;
  featured?: boolean;
  summary: string;
  description: string;
  distributionChannel: string;
  highlights: string[];
  privacySummary: string;
  deletionGuidance: string;
  storeActionLabel: string;
  websiteUrl?: string;
  websiteLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
  privacyUrl?: string;
  packageName?: string;
  license?: string;
}

export const PORTFOLIO_PRODUCTS: SoftwareProduct[] = [
  {
    id: 'cido',
    name: 'Cido — Finanças Pessoais Offline',
    category: 'Finanças Pessoais · Open Source',
    platform: 'Android Nativo · Google Play',
    status: 'development',
    statusLabel: 'Em desenvolvimento · Destaque',
    featured: true,
    summary:
      'Aplicativo Android nativo de finanças pessoais 100% on-device (local-first) e gratuito — sem paywalls, assinaturas, anúncios, login remoto ou servidores próprios.',
    description:
      'Principal produto em desenvolvimento pela Braga Tech, atualmente em fase de validação para publicação no Google Play. Projetado com arquitetura local-first e zero-knowledge, armazena os dados exclusivamente no dispositivo com criptografia Room + SQLCipher e oferece backup opcional cifrado (.vault com Argon2id + AES-256-GCM) localmente via Storage Access Framework ou na pasta privada appDataFolder do Google Drive.',
    distributionChannel: 'cido.web.app · GitHub · Google Play (em validação)',
    packageName: 'br.com.cido',
    license: 'Apache License 2.0',
    highlights: [
      '100% on-device (Room + SQLCipher) com backup opcional .vault cifrado via Argon2id + AES-256-GCM',
      'Sem rastreadores, sem telemetria, sem anúncios e sem envio automático de dados financeiros',
      'Migrações de banco de dados explícitas e testadas para garantir zero perda em atualizações',
      'Código aberto sob licença Apache 2.0 com documentação e política de privacidade públicas',
    ],
    privacySummary:
      'Os dados financeiros ficam integralmente no aparelho do usuário. Não há servidores próprios coletando informações pessoais, nem SDKs de rastreamento ou anúncios.',
    deletionGuidance:
      'Como o Cido opera 100% localmente, basta excluir os dados do aplicativo no aparelho ou desinstalá-lo; backups opcionais na pasta privada do Google Drive podem ser removidos diretamente pelo usuário.',
    storeActionLabel: 'Falar sobre o Cido',
    websiteUrl: 'https://cido.web.app',
    websiteLabel: 'Acessar cido.web.app',
    repoUrl: 'https://github.com/Fernandes-Yuri/cido',
    repoLabel: 'Repositório no GitHub',
    privacyUrl: 'https://cido.web.app/privacidade',
  },
  {
    id: 'braga-web-apis',
    name: 'Sistemas Web & Integrações Sob Medida',
    category: 'Engenharia Web',
    platform: 'Web · APIs em Nuvem',
    status: 'published',
    statusLabel: 'Em produção',
    summary:
      'Portais web responsivos, páginas institucionais de produtos, painéis administrativos e serviços de integração construídos para sustentar projetos digitais da Braga Tech.',
    description:
      'Além de aplicativos móveis nativos, a Braga Tech projeta e mantém aplicações web modernas, páginas oficiais de documentação de aplicativos e integrações seguras em produção.',
    distributionChannel: 'Web & Infraestrutura Gerenciada',
    highlights: [
      'Desenvolvimento full-stack em TypeScript, React e Node.js com foco em acessibilidade',
      'Documentação clara para verificação institucional e políticas de lojas de aplicativos',
      'Arquitetura limpa com entrega contínua e monitoramento de estabilidade',
    ],
    privacySummary:
      'Infraestrutura operada com conexões criptografadas (HTTPS), coleta mínima de dados e controle rigoroso de acesso.',
    deletionGuidance:
      'Titulares de dados podem acionar a Braga Tech diretamente pelo e-mail workfjsyuri@gmail.com para informações ou remoção de registros.',
    storeActionLabel: 'Conversar sobre um projeto',
    repoUrl: 'https://github.com/Fernandes-Yuri',
    repoLabel: 'Ver projetos no GitHub',
  },
  {
    id: 'braga-mobile-utilities',
    name: 'Linha Mobile — Utilitários Android',
    category: 'Produtividade',
    platform: 'Android · Google Play',
    status: 'development',
    statusLabel: 'Em desenvolvimento',
    summary:
      'Novas ferramentas móveis nativas voltadas à organização cotidiana, seguindo a mesma base de engenharia local-first, desempenho enxuto e respeito à privacidade.',
    description:
      'Frente contínua de pesquisa e desenvolvimento de aplicativos utilitários para Android sob a conta oficial Braga Tech no Google Play Console, priorizando simplicidade de uso e autonomia offline.',
    distributionChannel: 'Google Play Console (em preparação)',
    highlights: [
      'Interfaces leves, acessíveis e otimizadas para diferentes tamanhos de tela Android',
      'Coleta mínima de dados pessoais desde a concepção (Privacy by Design)',
      'Ciclo de testes automatizados e validação rigorosa antes de cada publicação',
    ],
    privacySummary:
      'Todos os aplicativos publicados pela Braga Tech seguem integralmente a Política de Privacidade institucional disponível neste portal.',
    deletionGuidance:
      'Quando houver criação de conta ou armazenamento remoto, o usuário contará com exclusão direta no aplicativo e pelo canal oficial workfjsyuri@gmail.com.',
    storeActionLabel: 'Consultar próximos lançamentos',
  },
];

export interface EngineeringCapability {
  index: string;
  title: string;
  summary: string;
  details: string;
  wide?: boolean;
}

export const ENGINEERING_CAPABILITIES: EngineeringCapability[] = [
  {
    index: '01.',
    title: 'Aplicativos Android Nativos & Google Play',
    summary:
      'Arquitetura mobile nativa com foco em arquitetura local-first, criptografia no dispositivo, estabilidade e conformidade no Google Play Console.',
    details:
      'Estruturamos cada produto com migrações seguras, testes automatizados, transparência de Data Safety e manutenção previsível de SDK.',
    wide: true,
  },
  {
    index: '02.',
    title: 'Interfaces Web de Alta Legibilidade',
    summary:
      'Construção de aplicações web rápidas, responsivas e claras para desktop e dispositivos móveis.',
    details:
      'Priorizamos semântica acessível, código sustentável e performance consistente em conexões móveis.',
  },
  {
    index: '03.',
    title: 'Privacidade & Conformidade LGPD',
    summary:
      'Modelagem orientada à minimização de dados, transparência documental e canais diretos de exclusão.',
    details:
      'Cada software nasce com documentação clara sobre finalidade de tratamento, segurança e direitos do titular.',
  },
  {
    index: '04.',
    title: 'Código Aberto, Suporte Direto & Evolução',
    summary:
      'Desenvolvimento transparente com repositórios públicos no GitHub e atendimento direto com quem escreve o código.',
    details:
      'Acompanhamos o ciclo de vida real dos softwares com correções ágeis, escuta ativa dos usuários e evolução incremental.',
    wide: true,
  },
];
