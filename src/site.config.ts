const mariaPhotoUrl = 'https://ugc.production.linktr.ee/b6b8a085-bb0c-40c6-a7d9-e2e875dbed2c_20250302-161955807-iOS.jpeg?io=true&size=avatar-v3_0';
// Foto de Maria Klopper: ver mariaPhotoUrl acima.
// Foto de Maria Klopper: ver mariaPhotoUrl acima.
import areaClinicaImg from './assets/images/area_nutricao_clinica_1796674476866.jpg';
import areaEsportivaImg from './assets/images/area_nutricao_esportiva_1796674476977.jpg';
import areaOrganizacaoImg from './assets/images/hero_nutrition_editorial_1796668997777.jpg';
import diferenciaisImg from './assets/images/sports_nutrition_flatlay_1796668999341.jpg';
import modalidadePresencialImg from './assets/images/consultation_space_detail_1796668998855.jpg';
import modalidadeOnlineImg from './assets/images/modalidade_online_editorial_1796674477885.jpg';
import localizacaoAmbienteImg from './assets/images/localizacao_ambiente_ilustrativo_1796674478036.jpg';

export type SectionKey =
  | 'presentation'
  | 'areas'
  | 'steps'
  | 'differentials'
  | 'modalities'
  | 'plans'
  | 'testimonials'
  | 'preContact'
  | 'faq'
  | 'location'
  | 'finalCta';

export interface NavItemConfig {
  label: string;
  href: string;
  sectionKey?: SectionKey;
}

export interface HeroVideoSource {
  mp4Url?: string;
  webmUrl?: string;
  aspectRatio: '16:9' | '9:16';
}

export interface SiteConfig {
  professional: {
    name: string;
    shortName: string;
    title: string;
    registration?: string;
    cityTag: string;
    bio: {
      eyebrow: string;
      heading: string;
      lead: string;
      paragraphs: string[];
      pillars: Array<{
        label: string;
        description: string;
      }>;
    };
    portrait: {
      src: string;
      alt: string;
      objectPosition: string;
      caption: string;
    };
  };
  brand: {
    logo: {
      wordmark: string;
      monogram: string;
      descriptor: string;
    };
    colors: {
      warmWhite: string;
      deepGreen: string;
      supportSand: string;
      darkText: string;
      lightGreen: string;
    };
    fonts: {
      serif: string;
      sans: string;
    };
  };
  hero: {
    identification: string;
    headline: string;
    subheadline: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    videos: {
      enabled: boolean;
      concept: string;
      desktop: HeroVideoSource;
      mobile: HeroVideoSource;
    };
    covers: {
      desktopSrc: string;
      desktopAlt: string;
      mobileSrc: string;
      mobileAlt: string;
    };
    framing: {
      desktopObjectPosition: string;
      mobileObjectPosition: string;
    };
  };
  content: {
    areas: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        number: string;
        title: string;
        shortDescription: string;
        details: string;
        focusPoints: string[];
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    steps: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        step: string;
        title: string;
        description: string;
      }>;
    };
    differentials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      image: {
        src: string;
        alt: string;
        objectPosition: string;
      };
      items: Array<{
        number: string;
        title: string;
        description: string;
      }>;
    };
    modalities: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: 'presencial' | 'online';
        enabled: boolean;
        label: string;
        title: string;
        description: string;
        ctaLabel: string;
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    plans: {
      eyebrow: string;
      title: string;
      subtitle: string;
      illustrativeNote: string;
      featureCatalog: Array<{
        id: string;
        label: string;
      }>;
      items: Array<{
        id: string;
        name: string;
        purpose: string;
        price: string;
        priceNote: string;
        description: string;
        highlight?: boolean;
        includedFeatureIds: string[];
        ctaLabel: string;
      }>;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        author: string;
        context: string;
        quote: string;
      }>;
    };
    preContact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      stepTitles: [string, string, string];
      objectives: string[];
      modalityOptions: string[];
      periodOptions: string[];
      demoNotice: string;
      labels: {
        back: string;
        next: string;
        finish: string;
        edit: string;
        copy: string;
        copied: string;
        whatsapp: string;
        nameLabel: string;
        namePlaceholder: string;
        notesLabel: string;
        notesPlaceholder: string;
        planPrefix: string;
      };
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        question: string;
        answer: string;
      }>;
    };
    finalCta: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      href: string;
    };
  };
  contact: {
    whatsapp: {
      number: string;
      display: string;
      defaultMessage: string;
      baseUrl: string;
    };
    instagram: {
      handle: string;
      url: string;
    };
    email: {
      address: string;
      mailto: string;
    };
    hours: string;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressConfirmed: boolean;
    demoTitle: string;
    demoSubtitle: string;
    demoMapLabel: string;
    clinicName: string;
    address: {
      street: string;
      complement: string;
      cityState: string;
      zipCode: string;
    };
    reference: string;
    image: {
      src: string;
      alt: string;
      caption: string;
    };
    map: {
      center: { lat: number; lng: number } | null;
      zoom: number;
      demoCenter: { lat: number; lng: number };
      demoZoom: number;
      mapId: string;
    };
    routeLinks: Array<{
      id: 'google-maps' | 'waze';
      label: string;
      url: string;
    }>;
  };
  settings: {
    demoMode: boolean;
    demoNotice: string;
    demoActionNotices: {
      whatsapp: string;
      instagram: string;
      maps: string;
    };
    headerCtaLabel: string;
    navigation: NavItemConfig[];
    sections: Record<SectionKey, boolean>;
  };
}

export function buildWhatsAppUrl(rawNumber: string, message?: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const siteConfig: SiteConfig = {
  professional: {
    name: 'Maria Klopper',
    shortName: 'Maria Klopper',
    title: 'Nutricionista Materno-Infantil',
    registration: '',
    cityTag: 'Atendimento online · Nutrição materno-infantil',
    bio: {
      eyebrow: 'Apresentação',
      heading: 'Conheça Maria Klopper',
      lead: 'Introdução alimentar, seletividade e rotina com ciência, escuta e respeito à realidade da sua família.',
      paragraphs: [
        'Nutricionista materno-infantil, especializada em Pediatria Nutricional (UFRJ) e Nutritional Therapist (NTOI, Irlanda).',
        'Atua com introdução alimentar, seletividade alimentar, nutrição infantil e rotina alimentar da família, com atendimento online.', 'Seu trabalho é ajudar famílias a construírem uma relação leve e saudável com a comida — sem pressão, sem culpa e sem radicalismo.', 'Seu trabalho é ajudar famílias a construírem uma relação leve e saudável com a comida — sem pressão, sem culpa e sem radicalismo.',
      ],
      pillars: [
        {
          label: 'Introdução alimentar',
          description: 'O início da alimentação do bebê com segurança, no tempo certo e sem pressa.',
        },
        {
          label: 'Seletividade alimentar',
          description: 'Estratégias práticas para ampliar o repertório alimentar da criança, sem batalha na hora das refeições.',
        },
        {
          label: 'Nutrição infantil e rotina',
          description: 'Rotina alimentar, lanches e organização da alimentação da família no dia a dia.',
        },
      ],
    },
    portrait: {
      src: mariaPhotoUrl,
      alt: 'Retrato de Maria Klopper, nutricionista materno-infantil.',
      objectPosition: '50% 18%',
      caption: 'Maria Klopper — Nutricionista Materno-Infantil',
    },
  },
  brand: {
    logo: {
      wordmark: 'Maria Klopper',
      monogram: 'MK',
      descriptor: 'Nutricionista Materno-Infantil',
    },
    colors: {
      warmWhite: '#F7F5EF',
      deepGreen: '#183D32',
      supportSand: '#B6A58A',
      darkText: '#202A25',
      lightGreen: '#E6EDE6',
    },
    fonts: {
      serif: '"Cormorant Garamond", Georgia, serif',
      sans: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    },
  },
  hero: {
    identification: 'Maria Klopper • Nutricionista Materno-Infantil',
    headline: 'A alimentação do seu filho com leveza e segurança.',
    subheadline:
      'Acompanhamento nutricional materno-infantil para introdução alimentar, seletividade e rotina — com escuta, ciência e respeito à realidade da sua família.',
    primaryCta: {
      label: 'Agendar uma conversa',
      href: '#pre-contato',
    },
    secondaryCta: {
      label: 'Conheça o acompanhamento',
      href: '#etapas',
    },
    videos: {
      enabled: false,
      concept:
        'Vídeo realista de atendimento nutricional, escuta e planejamento alimentar em consultório.',
      desktop: {
        mp4Url: './assets/aistudio/V_deo_Tecnologia_Desktop_16_9_-_30s_5884b30e.mp4',
        webmUrl: '',
        aspectRatio: '16:9',
      },
      mobile: {
        mp4Url: './assets/aistudio/V_deo_Tecnologia_Mobile_9_16_-_30s_be8c06fd.mp4',
        webmUrl: '',
        aspectRatio: '9:16',
      },
    },
    covers: {
      desktopSrc: mariaPhotoUrl,
      desktopAlt:
        'Maria Klopper, nutricionista materno-infantil.',
      mobileSrc: mariaPhotoUrl,
      mobileAlt:
        'Maria Klopper, nutricionista materno-infantil.',
    },
    framing: {
      desktopObjectPosition: '50% 20%',
      mobileObjectPosition: '50% 25%',
    },
  },
  content: {
    areas: {
      eyebrow: 'Áreas de atuação',
      title: 'Um cuidado para cada fase da infância.',
      subtitle:
        'Toque em uma área para conhecer o foco do acompanhamento e como ele se adapta a cada família.',
      items: [
        {
          id: 'introducao-alimentar',
          number: '01',
          title: 'Introdução alimentar',
          shortDescription:
            'O início da alimentação do bebê com segurança, no tempo certo e sem pressa.',
          details:
            'Sinais de prontidão, texturas, rotina das refeições e um começo sem pressa — com orientações claras para a família.',
          focusPoints: [
            'Sinais de prontidão e o momento certo de começar',
            'Texturas e evolução gradual das refeições',
            'Rotina e organização das refeições do bebê',
          ],
          image: {
            src: areaClinicaImg,
            alt: 'Caderno de anotações, xícara de chá e ramos de oliveira sobre mesa clara sob luz da manhã.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'seletividade-alimentar',
          number: '02',
          title: 'Seletividade alimentar',
          shortDescription:
            'Estratégias práticas para ampliar o repertório alimentar da criança, sem batalha na hora das refeições.',
          details:
            'Compreensão das recusas, exposição gradual aos alimentos e estratégias para ampliar o repertório sem pressão.',
          focusPoints: [
            'Exposição gradual e sem pressão aos alimentos',
            'Estratégias para o dia a dia e para as refeições em família',
            'Repertório alimentar mais variado, no ritmo da criança',
          ],
          image: {
            src: areaEsportivaImg,
            alt: 'Tigela artesanal com iogurte, frutas frescas, sementes e garrafa de água sobre pedra natural.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'nutricao-infantil-rotina',
          number: '03',
          title: 'Nutrição infantil e rotina',
          shortDescription:
            'Rotina alimentar, lanches e organização da alimentação da família no dia a dia.',
          details:
            'Lanches, cardápio da semana e organização prática para a rotina da família, sem rigidez.',
          focusPoints: [
            'Lanches práticos e nutritivos para a semana',
            'Organização do cardápio e das refeições em família',
            'Flexibilidade para a rotina real, sem culpa',
          ],
          image: {
            src: areaOrganizacaoImg,
            alt: 'Ingredientes frescos em tigelas de cerâmica com ervas aromáticas e linho sobre mesa iluminada.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    steps: {
      eyebrow: 'Como funciona',
      title: 'Quatro etapas que organizam todo o acompanhamento.',
      subtitle:
        'Um processo transparente, conduzido com calma, para que a família entenda o porquê de cada escolha desde o início.',
      items: [
        {
          step: '01',
          title: 'Primeiro contato',
          description:
            'Alinhamento inicial pelo pré-contato para entender a alimentação do seu filho hoje, a rotina da família e o que mais preocupa.',
        },
        {
          step: '02',
          title: 'Consulta e compreensão da rotina',
          description:
            'Conversa atenta sobre hábitos, horários das refeições, preferências, recusas e o contexto da família.',
        },
        {
          step: '03',
          title: 'Plano alimentar da família',
          description:
            'Elaboração de um plano viável para a realidade da sua família, com orientações diretas e ajustes ao longo do caminho.',
        },
        {
          step: '04',
          title: 'Acompanhamento e ajustes',
          description:
            'Retornos para acompanhar a evolução da criança e recalibrar o plano quando necessário.',
        },
      ],
    },
    differentials: {
      eyebrow: 'Diferenciais',
      title: 'Cuidado próximo, sem fórmulas prontas.',
      subtitle:
        'Cada decisão prioriza o que é viável para a sua família e respeita o momento do seu filho.',
      image: {
        src: diferenciaisImg,
        alt: 'Refeição natural colorida servida em prato de cerâmica sobre pedra clara sob luz suave.',
        objectPosition: '50% 50%',
      },
      items: [
        {
          number: '01',
          title: 'Escuta e contexto da família',
          description:
            'Nada de soluções prontas: o plano nasce da rotina da sua família e do momento do seu filho.',
        },
        {
          number: '02',
          title: 'Conhecimento aplicado',
          description:
            'O que aparece aqui tem base técnica e é traduzido para escolhas simples no dia a dia.',
        },
        {
          number: '03',
          title: 'Plano viável',
          description:
            'Orientações que cabem na rotina real — sem radicalismo e sem culpa.',
        },
      ],
    },
    modalities: {
      eyebrow: 'Atendimento',
      title: 'Atendimento online, de onde a sua família estiver.',
      subtitle:
        'Atendimento por videochamada, com a mesma escuta e atenção — para famílias de qualquer lugar.',
      items: [
        {
          id: 'presencial',
          enabled: false,
          label: 'Encontro em consultório',
          title: 'Atendimento presencial',
          description:
            'Consulta realizada pessoalmente em ambiente acolhedor e reservado, permitindo conversa aprofundada e acompanhamento presencial conforme a necessidade.',
          ctaLabel: 'Tenho interesse no presencial',
          image: {
            src: modalidadePresencialImg,
            alt: 'Imagem ilustrativa de sala acolhedora preparada para atendimento nutricional presencial.',
            objectPosition: '50% 45%',
          },
        },
        {
          id: 'online',
          enabled: true,
          label: 'Videochamada de onde estiver',
          title: 'Atendimento online',
          description:
            'Consulta por videochamada com a mesma escuta e atenção à rotina da família, ideal para quem busca praticidade e flexibilidade.',
          ctaLabel: 'Tenho interesse no online',
          image: {
            src: modalidadeOnlineImg,
            alt: 'Imagem ilustrativa de mesa organizada com notebook e caderno para atendimento nutricional online.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    plans: {
      eyebrow: 'Planos de acompanhamento',
      title: 'Três formatos para o seu momento de cuidado.',
      subtitle:
        'Compare o que está incluído em cada etapa — do planejamento inicial ao suporte continuado.',
      illustrativeNote:
        'Valores, nomenclaturas e benefícios exibidos em caráter ilustrativo para demonstração, totalmente configuráveis conforme cada atendimento.',
      featureCatalog: [
        {
          id: 'avaliacao-completa',
          label: 'Consulta detalhada de rotina, saúde e objetivos',
        },
        {
          id: 'plano-individualizado',
          label: 'Plano alimentar individualizado com substituições',
        },
        {
          id: 'guia-organizacao',
          label: 'Guia prático de compras e organização semanal',
        },
        {
          id: 'material-digital',
          label: 'Material digital de apoio após a consulta',
        },
        {
          id: 'retorno-ajustes',
          label: 'Consultas de retorno para revisão e ajustes',
        },
        {
          id: 'canal-duvidas',
          label: 'Canal de dúvidas entre consultas em dias úteis',
        },
        {
          id: 'estrategia-treinos',
          label: 'Estratégia nutricional periódica alinhada aos treinos',
        },
        {
          id: 'readequacoes-ciclo',
          label: 'Readequações contínuas ao longo de todo o ciclo',
        },
      ],
      items: [
        {
          id: 'acompanhamento-inicial',
          name: 'Acompanhamento Inicial',
          purpose: 'Ponto de partida',
          price: 'R$ 290',
          priceNote: 'Valor ilustrativo · consulta única',
          description:
            'Indicado para mapear sua rotina atual, estruturar as primeiras escolhas e sair com um planejamento claro e aplicável.',
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
          ],
          ctaLabel: 'Escolher plano Inicial',
        },
        {
          id: 'acompanhamento-intermediario',
          name: 'Acompanhamento Intermediário',
          purpose: 'Consolidação prática',
          price: 'R$ 690',
          priceNote: 'Valor ilustrativo · ciclo bimestral',
          description:
            'Pensado para acompanhar sua adaptação ao plano inicial, revisar dificuldades do cotidiano e calibrar estratégias.',
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
            'retorno-ajustes',
            'canal-duvidas',
          ],
          ctaLabel: 'Escolher plano Intermediário',
        },
        {
          id: 'acompanhamento-avancado',
          name: 'Acompanhamento Avançado',
          purpose: 'Suporte completo em ciclos',
          price: 'R$ 1.190',
          priceNote: 'Valor ilustrativo · ciclo trimestral',
          description:
            'Voltado a quem busca evolução contínua, ajustes recorrentes de rotina ou treinos e suporte próximo em todas as fases.',
          highlight: true,
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
            'retorno-ajustes',
            'canal-duvidas',
            'estrategia-treinos',
            'readequacoes-ciclo',
          ],
          ctaLabel: 'Escolher plano Avançado',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Depoimentos',
      title: 'Relatos de pacientes',
      subtitle:
        'Espaço reservado para depoimentos reais e devidamente autorizados.',
      items: [],
    },
    preContact: {
      eyebrow: 'Pré-contato',
      title: 'Prepare sua mensagem para o WhatsApp em três passos.',
      subtitle:
        'Responda às três perguntas rápidas para organizar sua mensagem antes de conversar.',
      stepTitles: [
        'Qual é o principal objetivo do contato?',
        'Qual modalidade você prefere?',
        'Qual é o melhor período para retorno?',
      ],
      objectives: ['Introdução alimentar', 'Seletividade alimentar', 'Nutrição infantil e rotina', 'Outro objetivo'],
      modalityOptions: ['Atendimento online', 'Ainda estou avaliando'],
      periodOptions: ['Manhã', 'Tarde', 'Início da noite'],
      demoNotice:
        'Modo demonstrativo ativo: a mensagem abaixo é uma prévia ilustrativa e nenhuma informação é enviada.',
      labels: {
        back: 'Voltar',
        next: 'Avançar',
        finish: 'Ver mensagem organizada',
        edit: 'Alterar escolhas',
        copy: 'Copiar prévia',
        copied: 'Prévia copiada',
        whatsapp: 'Abrir no WhatsApp',
        nameLabel: 'Seu nome (opcional)',
        namePlaceholder: 'Como gostaria de ser chamado(a)',
        notesLabel: 'Algo breve que queira acrescentar (opcional)',
        notesPlaceholder: 'Ex.: preferência por determinado dia da semana.',
        planPrefix: 'Modalidade consultada',
      },
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre o atendimento.',
      subtitle:
        'Esclarecimentos diretos sobre o funcionamento da consulta, o formato online e a organização inicial.',
      items: [
        {
          question: 'Como funciona a primeira consulta do meu filho?',
          answer:
            'O encontro começa com uma conversa detalhada sobre a rotina da família, a alimentação do seu filho, preferências, recusas e horários — para entender o contexto antes de qualquer orientação.',
        },
        {
          question: 'Como acontece o atendimento online?',
          answer:
            'A consulta é realizada por videochamada, em horário reservado, com o mesmo tempo de escuta e cuidado da consulta presencial — a família participa de onde estiver.',
        },
        {
          question: 'Meu filho é muito seletivo. Tem jeito?',
          answer:
            'Sim. A seletividade é um dos focos do atendimento, com estratégias graduais e sem pressão na hora de comer.',
        },
        {
          question: 'Como solicito o agendamento de um horário?',
          answer:
            'Você pode usar o fluxo de pré-contato nesta página para organizar o objetivo e abrir a conversa no WhatsApp.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Próximo passo',
      title: 'Vamos cuidar da alimentação do seu filho com leveza?',
      subtitle:
        'Agende uma conversa e receba os próximos passos no WhatsApp.',
      ctaLabel: 'Falar no WhatsApp',
      href: '#pre-contato',
    },
  },
  contact: {
    whatsapp: {
      number: '353833243274',
      display: '+353 83 324 3274',
      defaultMessage:
        'Olá, Maria! Vim pelo seu site e quero saber mais sobre o acompanhamento nutricional infantil.',
      baseUrl: '',
    },
    instagram: {
      handle: '@mariaklopperc',
      url: 'https://www.instagram.com/mariaklopperc/',
    },
    email: {
      address: '',
      mailto: '',
    },
    hours: 'Atendimento online · Horários agendados',
  },
  location: {
    eyebrow: 'Localização',
    title: 'Espaço de atendimento presencial.',
    subtitle:
      'Estrutura preparada para exibir endereço completo, fotografia do local, mapa interativo e links de rota quando configurados.',
    addressConfirmed: false,
    demoTitle: 'Localização demonstrativa — endereço configurável',
    demoSubtitle:
      'No ambiente demonstrativo, nenhum endereço real é atribuído. Ao personalizar este modelo, insira aqui o endereço confirmado do consultório para ativar o mapa e as rotas.',
    demoMapLabel:
      'Mapa interativo do Google Maps (visualização regional demonstrativa até a confirmação do endereço)',
    clinicName: '',
    address: {
      street: '',
      complement: '',
      cityState: '',
      zipCode: '',
    },
    reference: '',
    image: {
      src: localizacaoAmbienteImg,
      alt: 'Imagem ilustrativa de recepção tranquila com parede verde profunda, madeira clara e iluminação natural.',
      caption: 'Fotografia ilustrativa de ambientação.',
    },
    map: {
      center: null,
      zoom: 16,
      demoCenter: { lat: -14.235, lng: -51.9253 },
      demoZoom: 4,
      mapId: 'DEMO_MAP_ID',
    },
    routeLinks: [
      {
        id: 'google-maps',
        label: 'Google Maps',
        url: '',
      },
      {
        id: 'waze',
        label: 'Waze',
        url: '',
      },
    ],
  },
  settings: {
    demoMode: false,
    demoNotice: 'Projeto demonstrativo. Profissional e conteúdo ilustrativos.',
    demoActionNotices: {
      whatsapp:
        'Modo demonstrativo: nenhum número real foi vinculado. Quando configurado, este botão abrirá o WhatsApp com a mensagem contextual.',
      instagram:
        'Modo demonstrativo: nenhum perfil real foi vinculado. Quando configurado, este botão abrirá o Instagram da profissional.',
      maps:
        'Modo demonstrativo: nenhum endereço real foi configurado. Ao informar o endereço do consultório, Google Maps e Waze apontarão para a rota confirmada.',
    },
    headerCtaLabel: 'Agendar consulta',
    navigation: [
      { label: 'Sobre', href: '#apresentacao', sectionKey: 'presentation' },
      { label: 'Acompanhamento', href: '#etapas', sectionKey: 'steps' },
      { label: 'Atendimento', href: '#modalidades', sectionKey: 'modalities' },
      { label: 'Contato', href: '#pre-contato', sectionKey: 'preContact' },
    ],
    sections: {
      presentation: true,
      areas: true,
      steps: true,
      differentials: true,
      modalities: true,
      plans: false,
      testimonials: false,
      preContact: true,
      faq: true,
      location: false,
      finalCta: true,
    },
  },
};
