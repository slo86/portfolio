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
  resultValues?: readonly [string, string, string, string];
  resultLabels: readonly [string, string, string, string];
}

const ruProjects: Record<CaseStudySlug, ProjectTranslation> = {
  'shopify-theme': {
    category: 'Интернет-магазин',
    summary:
      'Полноценная тема Shopify как система из 200+ переиспользуемых компонентов с адаптивными пресетами Bricks и Tiles в Theme Store.',
    role: 'Frontend-разработка · Архитектура темы',
    period: '2025-2026',
    covers: [
      {
        alt: 'Тема Shopify Tiles для аксессуаров питомцев на ноутбуке и телефоне на оранжевом студийном фоне.',
        summary:
          'Часть Bricks • Гибкая тема Shopify с вложенными блоками для ярких, запоминающихся зоомагазинов.',
        linkLabels: ['Демо', 'Открыть в Shopify'],
      },
      {
        alt: 'Модная тема Shopify Bricks на ноутбуке и телефоне на тёмно-зелёном студийном фоне.',
        summary:
          'Bricks — один из двух адаптивных пресетов на базе 200+ переиспользуемых компонентов темы, опубликованных после проверки Shopify.',
        linkLabels: ['Демо', 'Открыть в Shopify'],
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
    resultsLabel: 'Качество реализации',
    resultValues: ['200+', '2', '100%', 'Опубликовано'],
    resultLabels: [
      'Секции и блоки',
      'Пресеты темы',
      'Адаптивность',
      'Shopify Theme Store',
    ],
  },
  'vision-vpn': {
    category: 'VPN-платформа и инфраструктура',
    summary:
      'VPN-платформа на базе Remnawave для управления пользователями и Xray-нодами, продажи подписок через Telegram.',
    role: 'Брендинг · Архитектура платформы · DevOps',
    period: '2025',
    covers: [
      {
        alt: 'Мобильные экраны подключения и выбора локации VisionVPN рядом с административной панелью на фоне глобальной сети.',
        summary:
          'VPN-платформа на базе Remnawave объединяет систему продажи подписок через Telegram, отдельную страницу подписки, мониторинг и автоматическое резервное копирование.',
        linkLabels: ['Обзор', 'Смотреть галерею'],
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
    overview: {
      title: 'VPN-инфраструктура,',
      accent: 'под единым управлением.',
    },
    outcome: 'Управляемая VPN-платформа',
    resultsLabel: 'Операционный контур',
    resultValues: ['15+', '99,9%', '24/7', '1 Гбит/с'],
    resultLabels: [
      'Серверных локаций',
      'Доступность сервиса',
      'Мониторинг инфраструктуры',
      'Максимальная скорость загрузки',
    ],
  },
  'range-rover-hmi': {
    category: 'Автомобильный интерфейс',
    summary:
      'Приложение для управления климатом и сиденьями с нижнего экрана Range Rover Velar. Работал над фронтендом в Harman.',
    role: 'Фронтенд-разработчик',
    period: '2018',
    covers: [
      {
        alt: 'Нижний экран Range Rover Velar в тёмной консоли: отдельные настройки сидений водителя и пассажира.',
        summary:
          'Управление климатом, подогревом, вентиляцией и массажем сидений с нижнего экрана Range Rover Velar.',
        linkLabels: ['Обзор', 'Смотреть галерею'],
      },
    ],
    showcase: {
      desktopAlt:
        'Светлая тема нижнего экрана Range Rover Velar: охлаждение сиденья и выбранный режим массажа Down.',
      mobileAlt:
        'Нижний экран Range Rover Velar: оба сиденья подсвечены бирюзовым, для каждого выбран уровень 5.',
      galleryAlts: [
        'Range Rover Velar и три экрана Touch Pro Duo с настройками климата, автомобиля и сидений.',
        'Нижний экран Range Rover Velar: оба сиденья подсвечены бирюзовым, для каждого выбран уровень 5.',
        'Нижний экран Range Rover Velar: подогрев левого сиденья на уровне +3, охлаждение правого на уровне -3.',
        'Светлая тема нижнего экрана Range Rover Velar: охлаждение сиденья и выбранный режим массажа Down.',
        'Нижний экран Range Rover Velar под углом: оба сиденья подсвечены красным, подогрев на уровне +3.',
      ],
    },
    overview: { title: 'Климат и сиденья', accent: 'на нижнем экране.' },
    outcome: 'В серийных Range Rover Velar',
    resultsLabel: 'Характеристики приложения',
    resultValues: ['60 FPS', '<100 мс', '<2 с', 'RTL'],
    resultLabels: [
      'Частота кадров',
      'Отклик на нажатие',
      'Время запуска',
      'Интерфейс справа налево',
    ],
  },
  'zoe-admin': {
    category: 'Управление голосовыми ассистентами',
    summary:
      'Админка для управления колонками с голосовым ассистентом Zoe и связанными сервисами в 2 000+ каютах круизного судна.',
    role: 'Full-stack-разработчик',
    period: '2019-2020',
    covers: [
      {
        alt: 'Панель Zoe Admin на ноутбуке рядом с колонкой Zoe в каюте круизного судна.',
        summary:
          'Единая админка для управления колонками Zoe, доступом пользователей и распределённой сервисной инфраструктурой в 2 000+ каютах.',
        linkLabels: ['Обзор', 'Масштаб платформы'],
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
    role: 'Full-stack-разработчик · Архитектура',
    period: '2021',
    covers: [
      {
        alt: 'Сервис Get content на ноутбуке и телефоне с подбором блогеров, охватом кампании и метриками эффективности.',
        summary:
          'Запуск кампаний у блогеров, сбор откликов и путь от брифа до публикации в одном сервисе.',
        linkLabels: ['Обзор', 'Смотреть галерею'],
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
    resultValues: ['2×', '1 день', 'iOS + Android', '6+'],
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
    role: 'Концепция продукта · Проектирование пользовательского опыта',
    period: 'Демонстрационный концепт',
    covers: [
      {
        alt: 'Иллюстрация платформы Lumen с карточками событий, фильтрами и городским гидом.',
        summary:
          'Спокойный интерфейс для поиска, сравнения и сохранения интересных событий рядом.',
        linkLabels: ['Изучить концепт', 'Галерея'],
      },
    ],
    showcase: {
      desktopAlt:
        'Платформа Lumen с карточками событий, фильтрами и городским гидом.',
      mobileAlt: 'Адаптивное представление платформы событий Lumen.',
    },
    overview: { title: 'События рядом —', accent: 'выбирать легко.' },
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

function translateProject(
  project: Project,
  translation: ProjectTranslation,
): Project {
  if (
    translation.covers.length !== project.cover.length ||
    translation.covers.some(
      (cover, index) =>
        cover.linkLabels.length !== project.cover[index].links.length ||
        cover.linkLabels.some((label) => !label.trim()),
    ) ||
    (project.caseStudy.showcase.gallery?.length ?? 0) !==
      (translation.showcase.galleryAlts?.length ?? 0)
  ) {
    throw new Error(
      `Incomplete Russian translation for project "${project.slug}".`,
    );
  }
  const translateCover = (
    item: ProjectCover,
    coverIndex: number,
  ): ProjectCover => {
    const translatedCover = translation.covers[coverIndex];

    return {
      ...item,
      alt: translatedCover.alt,
      summary: translatedCover.summary,
      links: item.links.map((link, linkIndex) => ({
        ...link,
        label: translatedCover.linkLabels[linkIndex],
      })),
    };
  };
  const cover: Project['cover'] = [
    translateCover(project.cover[0], 0),
    ...project.cover
      .slice(1)
      .map((item, index) => translateCover(item, index + 1)),
  ];

  const results = project.caseStudy.results.map((result, index) => ({
    ...result,
    value: translation.resultValues?.[index] ?? result.value,
    label: translation.resultLabels[index],
  })) as [ProjectResult, ProjectResult, ProjectResult, ProjectResult];
  const gallery = project.caseStudy.showcase.gallery?.map((image, index) => ({
    ...image,
    alt: translation.showcase.galleryAlts![index],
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
    if (!Object.hasOwn(ruProjects, project.slug)) {
      throw new Error(
        `Missing Russian translation for project "${project.slug}".`,
      );
    }
    return translateProject(project, ruProjects[project.slug as CaseStudySlug]);
  });
}
