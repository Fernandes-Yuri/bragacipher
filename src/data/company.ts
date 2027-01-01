export const COMPANY_INFO = {
  brandName: 'Braga Cipher',
  legalName: '68.988.543 YURI FERNANDES DOS SANTOS',
  cnpj: '68.988.543/0001-00',
  cnpjDigits: '68988543000100',
  email: 'workfjsyuri@gmail.com',
  phoneDisplay: '+55 (11) 96780-8252',
  whatsappUrl: 'https://wa.me/5511967808252',
  githubUrl: 'https://github.com/Fernandes-Yuri',
  githubHandle: 'github.com/Fernandes-Yuri',
  logoSrc: '/assets/bragacipher-logo.webp?v=2',
  logoFallbackSrc: '/assets/bragacipher-logo.png?v=2',
  jurisdictionNote:
    'Regida pela legislação brasileira, com foro na comarca de domicílio do usuário ou consumidor. Endereço físico omitido publicamente por privacidade cadastral de MEI.',
  institutionalNote:
    'Operação independente que centraliza desenvolvimento, publicação no Google Play Console, código aberto e suporte direto sob a titularidade abaixo.',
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
    category: 'Finanças · Open Source',
    platform: 'Android Nativo · Google Play',
    status: 'development',
    statusLabel: 'Em validação · Destaque',
    featured: true,
    summary:
      'Controle financeiro gratuito e 100% no aparelho — sem anúncios, paywalls, rastreadores ou servidores próprios.',
    description:
      'Principal aplicativo da Braga Cipher, em validação para o Google Play. Opera com arquitetura local-first e zero-knowledge: os registros ficam cifrados no aparelho (Room + SQLCipher) e o backup opcional usa envelope .vault (Argon2id + AES-256-GCM) via armazenamento local ou pasta privada appDataFolder do Google Drive.',
    distributionChannel: 'cido.web.app · GitHub · Google Play',
    packageName: 'br.com.cido',
    license: 'Apache License 2.0',
    highlights: [
      'Criptografia local com Room + SQLCipher e backup .vault (Argon2id + AES-256-GCM)',
      'Zero telemetria, zero anúncios e zero coleta remota de dados financeiros',
      'Migrações de banco explícitas e testadas para preservar dados entre versões',
      'Código aberto sob licença Apache 2.0 com documentação pública',
    ],
    privacySummary:
      'Todos os dados permanecem no dispositivo do usuário. Não existem servidores próprios nem SDKs de rastreamento.',
    deletionGuidance:
      'Limpe os dados do app ou desinstale para apagar tudo localmente; backups opcionais no Google Drive podem ser removidos pelo próprio usuário.',
    storeActionLabel: 'Falar sobre o Cido',
    websiteUrl: 'https://cido.web.app',
    websiteLabel: 'Acessar cido.web.app',
    repoUrl: 'https://github.com/Fernandes-Yuri/cido',
    repoLabel: 'Código no GitHub',
    privacyUrl: 'https://cido.web.app/privacidade',
  },
  {
    id: 'braga-web-apis',
    name: 'Sistemas Web & Integrações',
    category: 'Engenharia Web',
    platform: 'Web · APIs',
    status: 'published',
    statusLabel: 'Em produção',
    summary:
      'Sites responsivos, portais de documentação, painéis administrativos e integrações em produção.',
    description:
      'Aplicações web construídas com TypeScript, React e Node.js, pensadas para velocidade, acessibilidade e manutenção simples em longo prazo.',
    distributionChannel: 'Web & Hospedagem Gerenciada',
    highlights: [
      'TypeScript, React e Node.js com semântica acessível e performance móvel',
      'Documentação técnica clara e entrega contínua automatizada',
      'Cabeçalhos rígidos de segurança, HTTPS e monitoramento básico',
    ],
    privacySummary:
      'Tráfego criptografado (HTTPS), coleta mínima e acesso restrito.',
    deletionGuidance:
      'Solicitações de informação ou remoção podem ser enviadas diretamente para workfjsyuri@gmail.com.',
    storeActionLabel: 'Discutir um projeto',
    repoUrl: 'https://github.com/Fernandes-Yuri',
    repoLabel: 'Ver no GitHub',
  },
  {
    id: 'braga-mobile-utilities',
    name: 'Utilitários Android',
    category: 'Produtividade',
    platform: 'Android · Google Play',
    status: 'development',
    statusLabel: 'Em desenvolvimento',
    summary:
      'Novas ferramentas leves para organização diária, com funcionamento offline e interface direta.',
    description:
      'Frente contínua de aplicativos nativos para Android sob a conta Braga Cipher, priorizando baixo consumo, acessibilidade e autonomia sem nuvem obrigatória.',
    distributionChannel: 'Google Play Console',
    highlights: [
      'Interfaces enxutas, adaptadas a diferentes tamanhos de tela',
      'Privacy by Design: minimização de permissões e dados',
      'Testes automatizados antes de cada publicação',
    ],
    privacySummary:
      'Todos os novos utilitários seguem a política de privacidade publicada neste portal.',
    deletionGuidance:
      'Se algum app futuro usar conta remota, haverá opção direta de exclusão no app e pelo e-mail oficial.',
    storeActionLabel: 'Consultar lançamentos',
  },
];

export interface EngineeringCapability {
  index: string;
  title: string;
  summary: string;
  wide?: boolean;
}

export const ENGINEERING_CAPABILITIES: EngineeringCapability[] = [
  {
    index: '01',
    title: 'Android nativo com foco offline',
    summary:
      'Aplicativos construídos para funcionar sem depender de rede, com criptografia local, migrações testadas e publicação limpa no Google Play.',
    wide: true,
  },
  {
    index: '02',
    title: 'Web rápida e acessível',
    summary:
      'Interfaces responsivas em React e TypeScript, pensadas para legibilidade, baixo peso e boa indexação.',
  },
  {
    index: '03',
    title: 'Privacidade desde o desenho',
    summary:
      'Coleta mínima, documentação transparente e canais claros para remoção de dados conforme a LGPD.',
  },
  {
    index: '04',
    title: 'Código aberto e suporte direto',
    summary:
      'Repositórios públicos no GitHub e contato direto com quem escreve, testa e mantém cada versão.',
    wide: true,
  },
];

export interface ChapterItem {
  id: string;
  label: string;
}

export const PAGE_CHAPTERS: ChapterItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'destaque', label: 'Cido' },
  { id: 'portfolio', label: 'Portfólio' },
  { id: 'engenharia', label: 'Engenharia' },
  { id: 'institucional', label: 'Institucional' },
  { id: 'privacidade', label: 'Legal' },
  { id: 'contato', label: 'Contato' },
];
