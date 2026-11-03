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
      'Полноценная тема Shopify как система из 200+ переиспользуемых компонентов с адаптивными пресетами Bricks и Tiles в Theme Store.',
    role: 'Frontend-разработка · Архитектура темы',
    period: 'Опубликованная тема',
    covers: [
      {
        alt: 'Тема Shopify Tiles для аксессуаров питомцев на ноутбуке и телефоне на оранжевом студийном фоне.',
        summary:
          'Tiles — один из двух адаптивных пресетов на базе 200+ переиспользуемых компонентов темы, опубликованных после проверки Shopify.',
        linkLabels: ['Демо Tiles', 'Открыть в Shopify'],
      },
      {
        alt: 'Модная тема Shopify Bricks на ноутбуке и телефоне на тёмно-зелёном студийном фоне.',
        summary:
          'Bricks — один из двух адаптивных пресетов на базе 200+ переиспользуемых компонентов темы, опубликованных после проверки Shopify.',
        linkLabels: ['Демо Bricks', 'Открыть в Shopify'],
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
    outcome: 'Публикация в Shopify Theme Store',
    resultsLabel: 'Результат публикации',
    resultLabels: [
      'Официальный Shopify Theme Store',
      'Пресеты Bricks и Tiles',
      '217 всего: 63 секции · 154 блока',
      'Производительность, доступность и локализация',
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
    category: 'Управление голосовыми ассистентами',
    summary:
      'Админка для управления колонками с голосовым ассистентом Zoe и связанными сервисами в 2 000+ каютах круизного судна.',
    role: 'Разработка админ-приложения · Работа в команде',
    period: 'Рабочая платформа',
    covers: [
      {
        alt: 'Панель Zoe Admin на ноутбуке рядом с колонкой Zoe в каюте круизного судна.',
        summary:
          'Единая админка для управления колонками Zoe, доступом пользователей и распределённой сервисной инфраструктурой в 2 000+ каютах.',
        linkLabels: ['Смотреть обзор', 'Масштаб платформы'],
      },
    ],
    showcase: {
      desktopAlt:
        'Экран управления колонками Zoe со статусами, фильтрами и назначениями кают.',
      mobileAlt:
        'Экран управления пользователями Zoe с ролями, статусами и расположением кают.',
      galleryAlts: [
        'Панель Zoe Admin на ноутбуке рядом с колонкой Zoe в каюте круизного судна.',
        'Управление колонками Zoe с общими показателями, состояниями, поиском и фильтрами.',
        'Список пользователей Zoe с ролями экипажа и гостей и статусами активности.',
      ],
    },
    overview: { title: 'Колонки Zoe,', accent: 'под единым управлением.' },
    outcome: 'Единое управление колонками',
    resultsLabel: 'Масштаб платформы',
    resultLabels: [
      'Кают под управлением',
      'Ролевое управление доступом',
      'Типизированная интеграция сервисов',
      'Оркестрация контейнеров',
    ],
  },
  relay: {
    category: 'Платформа рекламы у блогеров',
    summary:
      'Платформа, с помощью которой бренды могут разместить рекламу у сотен блогеров и микроинфлюенсеров всего за несколько кликов.',
    role: 'Сооснователь · Продуктовая стратегия',
    period: '2019-2020',
    covers: [
      {
        alt: 'Сервис Get content на ноутбуке и телефоне с подбором блогеров, охватом кампании и метриками эффективности.',
        summary:
          'Запуск кампаний у блогеров, сбор откликов и путь от брифа до публикации в одном сервисе.',
        linkLabels: ['О продукте', 'Смотреть галерею'],
      },
    ],
    showcase: {
      desktopAlt:
        'Панель Get content с активными рекламными кампаниями на экране ноутбука.',
      mobileAlt:
        'Мобильное приложение Get content со списком кампаний и страницей ресторанной кампании.',
      galleryAlts: [
        'Сервис Get content на ноутбуке и телефоне с подбором блогеров, охватом кампании и метриками эффективности.',
        'Мобильный бриф Get content с фотографиями ресторана, требованиями к контенту и хештегами кампании.',
        'Список мобильных кампаний Get content и экран подачи заявки на ресторанную кампанию.',
        'Панель Get content с активными рекламными кампаниями и показателями кампаний.',
        'Панель кампании Get content для просмотра и одобрения блогеров.',
      ],
    },
    overview: {
      title: 'Рекламные кампании,',
      accent: 'за несколько кликов.',
    },
    outcome: 'Быстрый запуск кампаний',
    resultsLabel: 'Факты из презентации 2020 года',
    resultLabels: [
      'Средний CPM в 2 раза ниже Facebook по данным презентации',
      'Заявленный путь от подключения до публикации рекламы',
      'Мобильные приложения, представленные в апреле 2020 года',
      'Первые рестораны и площадки, указанные как рекламодатели',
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
