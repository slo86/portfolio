import type { Locale } from '@/lib/locales';
import type {
  Project,
  ProjectCover,
  ProjectImage,
  ProjectResult,
} from '@/types/content';
import type { CaseStudySlug } from './case-studies/registry';

interface ProjectTranslation {
  category: string;
  summary: string;
  role: string;
  period: string;
  covers: readonly {
    alt: string;
    summary: string;
    linkLabels: readonly string[];
  }[];
  showcase: {
    desktopAlt: string;
    mobileAlt: string;
    galleryAlts?: readonly string[];
  };
  overview: { title: string; accent: string };
  outcome: string;
  resultsLabel: string;
  resultLabels: readonly [string, string, string, string];
}

const ruProjects: Record<CaseStudySlug, ProjectTranslation> = {
  'shopify-theme': {
    category: 'Интернет-магазин',
    summary:
      'Гибкая тема Shopify для современных брендов: переиспользуемые секции и адаптивные витрины.',
    role: 'Frontend-разработка · Архитектура темы',
    period: 'Демонстрационный концепт',
    covers: [
      {
        alt: 'Тема Shopify Tiles для аксессуаров питомцев на ноутбуке и телефоне на оранжевом студийном фоне.',
        summary:
          'Гибкая тема Shopify для современных брендов: переиспользуемые секции и адаптивные витрины.',
        linkLabels: ['Открыть демо', 'Исходный код'],
      },
      {
        alt: 'Модная тема Shopify Bricks на ноутбуке и телефоне на тёмно-зелёном студийном фоне.',
        summary:
          'Гибкая тема Shopify для современных брендов: переиспользуемые секции и адаптивные витрины.',
        linkLabels: ['Открыть демо', 'Исходный код'],
      },
    ],
    showcase: {
      desktopAlt:
        'Витрины Shopify на ноутбуке в студии тёмного графитового цвета.',
      mobileAlt:
        'Адаптивная витрина аксессуаров для питомцев на телефоне в тёмной студии.',
      galleryAlts: [
        'Тема Tiles на ноутбуке и телефоне на оранжевом студийном фоне.',
        'Витрина Tiles с главным экраном, коллекциями, историями и фотографиями товаров.',
        'Корзина, блок Complete the Look и страница товара в теме Tiles.',
        'Сетки товаров, галерея, промо-блок и страница корзины темы Tiles.',
        'Тема Bricks на ноутбуке и телефоне на тёмно-зелёном студийном фоне.',
        'Корзина, фильтры товаров, скидки и настройки доставки темы Bricks.',
        'Витрина одежды Bricks рядом с интерфейсом ИИ-помощника по покупкам.',
        'Страница товара и редакционные секции коллекции темы Bricks.',
      ],
    },
    overview: { title: 'Создано для современных', accent: 'брендов.' },
    outcome: 'Гибкая коммерция',
    resultsLabel: 'Целевые показатели',
    resultLabels: [
      'Цель Lighthouse',
      'Цель LCP',
      'Адаптивные шаблоны',
      'Цель доступности',
    ],
  },
  'vision-vpn': {
    category: 'VPN-сервис по подписке',
    summary:
      'Сервис, который упрощает выбор, покупку и управление безопасным VPN-доступом.',
    role: 'Продуктовый дизайн · Full-stack-разработка',
    period: 'Самостоятельный проект',
    covers: [
      {
        alt: 'Мобильные экраны подключения и выбора локации VisionVPN рядом с административной панелью на фоне глобальной сети.',
        summary:
          'Выберите тариф, активируйте безопасный доступ и управляйте подпиской в одном понятном сервисе.',
        linkLabels: ['Изучить сервис', 'Смотреть галерею'],
      },
    ],
    showcase: {
      desktopAlt:
        'Административная панель VisionVPN с метриками процессов, памяти и пропускной способности.',
      mobileAlt:
        'Мобильный клиент VisionVPN с активным подключением и списком серверных локаций.',
      galleryAlts: [
        'Сервис VisionVPN в мобильных приложениях и административной панели.',
        'Страница подписки VisionVPN со статусом, трафиком, клиентами и инструкциями.',
        'Административная панель VisionVPN с метриками процессов, памяти и трафика.',
        'Список стеков Portainer для прокси, подписок, мониторинга и региональных узлов VisionVPN.',
        'Мобильный клиент VisionVPN с активным подключением и списком локаций.',
        'Telegram-бот Vision VPN с доступом к мини-приложению.',
      ],
    },
    overview: { title: 'Безопасный доступ,', accent: 'просто и понятно.' },
    outcome: 'Простое управление подпиской',
    resultsLabel: 'Целевые показатели',
    resultLabels: [
      'Основные шаги покупки',
      'Цель по времени покупки',
      'Покрытие клавиатурных сценариев',
      'Цель доступности',
    ],
  },
  'range-rover-hmi': {
    category: 'Автомобильный HMI',
    summary:
      'Концепт нижнего экрана, где климат, сиденья и настройки комфорта легко считываются с первого взгляда.',
    role: 'HMI-концепт · Дизайн взаимодействия',
    period: 'Концепт интерфейса',
    covers: [
      {
        alt: 'Концепт нижнего экрана Range Rover с двухзонным климатом сидений в тёмной центральной консоли.',
        summary:
          'Климат, сиденья и комфорт — для быстрого распознавания и уверенного управления.',
        linkLabels: ['Смотреть обзор', 'Смотреть галерею'],
      },
    ],
    showcase: {
      desktopAlt:
        'Концепт нижнего экрана с двумя активными сиденьями и меню режимов массажа.',
      mobileAlt:
        'Концепт нижнего экрана с зонами вентиляции и настройками положения массажа.',
      galleryAlts: [
        'Нижний экран с независимыми красными и синими зонами климата сидений.',
        'Нижний экран с зонами вентиляции и настройками положения массажа.',
        'Нижний экран с двумя активными сиденьями и меню режимов массажа.',
      ],
    },
    overview: { title: 'Повседневные функции,', accent: 'всегда под рукой.' },
    outcome: 'Понятное управление комфортом',
    resultsLabel: 'Целевые показатели',
    resultLabels: [
      'Независимые зоны сидений',
      'Цель для частых действий',
      'Исследованные режимы массажа',
      'Цель по контрасту',
    ],
  },
  'zoe-admin': {
    category: 'Платформа управления круизным судном',
    summary:
      'Консоль для управления Zoe в 2 000+ каютах: роли доступа и телеметрия речевых сервисов.',
    role: 'Разработка админ-приложения · Работа в команде',
    period: 'Рабочая платформа',
    covers: [
      {
        alt: 'Панель Zoe Admin на ноутбуке рядом с устройством Zoe в каюте круизного судна.',
        summary:
          'Единый центр управления 2 000+ каютами с RBAC и инфраструктурой речевых сервисов Zoe.',
        linkLabels: ['Смотреть обзор', 'Масштаб платформы'],
      },
    ],
    showcase: {
      desktopAlt:
        'Экран управления устройствами Zoe со статусами, фильтрами и назначениями кают.',
      mobileAlt:
        'Экран управления пользователями Zoe с ролями, статусами и расположением кают.',
      galleryAlts: [
        'Панель Zoe Admin на ноутбуке рядом с устройством Zoe в каюте круизного судна.',
        'Управление устройствами Zoe с общими показателями, состояниями, поиском и фильтрами.',
        'Список пользователей Zoe с ролями экипажа и гостей и статусами активности.',
      ],
    },
    overview: { title: 'Управление каютами,', accent: 'в едином центре.' },
    outcome: 'Единая операционная консоль',
    resultsLabel: 'Масштаб платформы',
    resultLabels: [
      'Кают под управлением',
      'Ролевое управление доступом',
      'Сервисы синтеза речи',
      'Сервисы распознавания речи',
    ],
  },
  relay: {
    category: 'Рабочее пространство команды',
    summary:
      'Сфокусированное пространство, объединяющее статусы, приоритеты и решения проекта в одном представлении.',
    role: 'Концепция продукта · Дизайн интерфейса',
    period: 'Демонстрационный концепт',
    covers: [
      {
        alt: 'Иллюстрация рабочего пространства Relay с доской проекта, лентой активности и карточками приоритетов.',
        summary:
          'Сфокусированное пространство, объединяющее статусы, приоритеты и решения проекта в одном представлении.',
        linkLabels: ['Открыть демо', 'Исходный код'],
      },
    ],
    showcase: {
      desktopAlt:
        'Рабочее пространство Relay с доской проекта, лентой активности и карточками приоритетов.',
      mobileAlt: 'Адаптивное представление рабочего пространства Relay.',
    },
    overview: { title: 'Весь контекст команды,', accent: 'в одном месте.' },
    outcome: 'Более ясная координация',
    resultsLabel: 'Целевые показатели',
    resultLabels: [
      'Основные представления',
      'Цель добавления обновления',
      'Доступность с клавиатуры',
      'Цель доступности',
    ],
  },
  lumen: {
    category: 'Платформа поиска событий',
    summary:
      'Спокойный интерфейс для поиска, сравнения и сохранения интересных событий рядом.',
    role: 'Концепция продукта · Дизайн опыта',
    period: 'Демонстрационный концепт',
    covers: [
      {
        alt: 'Иллюстрация платформы Lumen с карточками событий, фильтрами и городским гидом.',
        summary:
          'Спокойный интерфейс для поиска, сравнения и сохранения интересных событий рядом.',
        linkLabels: ['Открыть демо', 'Исходный код'],
      },
    ],
    showcase: {
      desktopAlt:
        'Платформа Lumen с карточками событий, фильтрами и городским гидом.',
      mobileAlt: 'Адаптивное представление платформы событий Lumen.',
    },
    overview: { title: 'События рядом,', accent: 'легко выбирать.' },
    outcome: 'Спокойный поиск',
    resultsLabel: 'Целевые показатели',
    resultLabels: [
      'Основные сценарии поиска',
      'Шаги до сохранения события',
      'Цель адаптивности',
      'Цель по контрасту',
    ],
  },
};

function translateProject(project: Project, translation: ProjectTranslation) {
  const cover = project.cover.map((item, coverIndex) => {
    const translatedCover = translation.covers[coverIndex];

    if (!translatedCover) return item;

    return {
      ...item,
      alt: translatedCover.alt,
      summary: translatedCover.summary,
      links: item.links.map((link, linkIndex) => ({
        ...link,
        label: translatedCover.linkLabels[linkIndex] ?? link.label,
      })),
    };
  }) as [ProjectCover, ...ProjectCover[]];

  const results = project.caseStudy.results.map((result, index) => ({
    ...result,
    label: translation.resultLabels[index] ?? result.label,
  })) as [ProjectResult, ProjectResult, ProjectResult, ProjectResult];
  const gallery = project.caseStudy.showcase.gallery?.map((image, index) => ({
    ...image,
    alt: translation.showcase.galleryAlts?.[index] ?? image.alt,
  })) as [ProjectImage, ...ProjectImage[]] | undefined;

  return {
    ...project,
    category: translation.category,
    summary: translation.summary,
    role: translation.role,
    period: translation.period,
    cover,
    caseStudy: {
      ...project.caseStudy,
      overview: translation.overview,
      outcome: translation.outcome,
      resultsLabel: translation.resultsLabel,
      results,
      showcase: {
        ...project.caseStudy.showcase,
        desktop: {
          ...project.caseStudy.showcase.desktop,
          alt: translation.showcase.desktopAlt,
        },
        mobile: {
          ...project.caseStudy.showcase.mobile,
          alt: translation.showcase.mobileAlt,
        },
        ...(gallery ? { gallery } : {}),
      },
    },
  } satisfies Project;
}

export function localizeProjects(
  projects: readonly Project[],
  locale: Locale,
): readonly Project[] {
  if (locale === 'en') return projects;

  return projects.map((project) => {
    const translation = ruProjects[project.slug as CaseStudySlug];
    return translation ? translateProject(project, translation) : project;
  });
}
