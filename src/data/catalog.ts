import { generateCatalogMods } from './generateMods';

export type Platform = 'android' | 'windows';
export type ReleaseChannel = 'release' | 'beta';

export interface BedrockBuild {
  platform: Platform;
  archLabel: string;
  sizeMB: number;
  sha256: string;
  packageName: string;
  minOs: string;
  storeUrl: string;
  storeLabel: string;
}

export interface BedrockVersion {
  id: string;
  version: string;
  codename: string;
  channel: ReleaseChannel;
  releaseDate: string;
  summary: string;
  changelog: string[];
  recommended?: boolean;
  builds: BedrockBuild[];
}

export type ModCategory =
  | 'gameplay'
  | 'biomes'
  | 'shaders'
  | 'textures'
  | 'machines';

export type PackFormat = '.mcaddon' | '.mcpack';

export type ArtVariant = 'emerald-ore' | 'compass-map' | 'lantern-ui' | 'basalt-shield';

export interface ModItem {
  id: string;
  title: string;
  author: string;
  category: ModCategory;
  categoryLabel: string;
  format: PackFormat;
  modVersion: string;
  sizeMB: number;
  downloadsCount: number;
  updatedAt: string;
  updatedTimestamp?: number;
  minBedrockVersion: string;
  maxBedrockVersion: string;
  platforms: Platform[];
  requiresExperiments: boolean;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  imageUrl?: string;
  artVariant?: ArtVariant;
  paletteIndex?: number;
  packIdentifier: string;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_bedrock_world_1798281633258.jpg';

export const MOD_CATEGORIES: { id: 'all' | ModCategory; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'gameplay', label: 'Геймплей' },
  { id: 'biomes', label: 'Биомы и мобы' },
  { id: 'shaders', label: 'Шейдеры' },
  { id: 'textures', label: 'Текстуры' },
  { id: 'machines', label: 'Механизмы' },
];

export const COMPATIBILITY_VERSIONS: { id: string; label: string }[] = [
  { id: '1.21.60', label: '1.21.60 (Preview)' },
  { id: '1.21.51', label: '1.21.51' },
  { id: '1.21.44', label: '1.21.44' },
  { id: '1.21.23', label: '1.21.23' },
  { id: '1.20.81', label: '1.20.81' },
  { id: '1.20.51', label: '1.20.51' },
  { id: '1.19.83', label: '1.19.83' },
  { id: '1.18.33', label: '1.18.33' },
];

const FEATURED_MODS: ModItem[] = [
  {
    id: 'enchanted-biomes',
    title: 'Живые Биомы: Сумеречные рощи',
    author: 'Северный Куб',
    category: 'biomes',
    categoryLabel: 'Биомы и мобы',
    format: '.mcaddon',
    modVersion: '2.4.0',
    sizeMB: 18.4,
    downloadsCount: 142800,
    updatedAt: '12 дек 2026',
    minBedrockVersion: '1.20.50',
    maxBedrockVersion: '26.4',
    platforms: ['android', 'windows'],
    requiresExperiments: true,
    shortDesc: 'Добавляет светящиеся грибные леса, мшистые дубравы, руины и новых лесных существ.',
    fullDesc:
      'Крупный аддон генерации мира, обогащающий исследование поверхности. В лесах появляются гигантские древние дубы, биолюминесцентные грибы, новые виды древесины для строительства и спокойные духи-светлячки, указывающие путь к скрытым полянам.',
    features: [
      '4 новых атмосферных биома с плавным переходом цветов листвы',
      'Более 35 строительных блоков, фонарей и декоративных корней',
      'Оптимизированная генерация без просадок FPS на Android',
      'Совместимость с выживанием и сетевой игрой Realms',
    ],
    imageUrl: '/src/assets/images/mod_biomes_realm_1798281632614.jpg',
    packIdentifier: 'living_biomes_twilight',
  },
  {
    id: 'dawn-horizon-shaders',
    title: 'Рассветный Горизонт (PBR / Fog)',
    author: 'Kvadrat Lab',
    category: 'shaders',
    categoryLabel: 'Шейдеры',
    format: '.mcpack',
    modVersion: '3.1.2',
    sizeMB: 6.8,
    downloadsCount: 289400,
    updatedAt: '15 дек 2026',
    minBedrockVersion: '1.20.80',
    maxBedrockVersion: '26.4',
    platforms: ['android', 'windows'],
    requiresExperiments: false,
    shortDesc: 'Мягкие рассветные отражения, реалистичный утренний туман и тёплый свет от факелов.',
    fullDesc:
      'Сбалансированный графический пакет для RenderDragon и режима Deferred Technical Preview. Не перегружает экран кислотными фильтрами: сохраняет классическую читаемость блоков, добавляя чистую воду, объёмные облака и естественные закаты.',
    features: [
      'Настроенная цветовая палитра для дня, заката и лунной ночи',
      'Чистая прозрачность воды и лёгкая рябь на поверхности озёр',
      'Отдельные профили качества для смартфонов и RTX/DX12 на ПК',
      'Не требует включения экспериментального геймплея',
    ],
    imageUrl: '/src/assets/images/mod_shaders_dawn_1798281634291.jpg',
    packIdentifier: 'dawn_horizon_shader',
  },
  {
    id: 'clockwork-foundry',
    title: 'Механизмы и Кузня',
    author: 'Бронза и Редстоун',
    category: 'machines',
    categoryLabel: 'Механизмы',
    format: '.mcaddon',
    modVersion: '1.9.5',
    sizeMB: 14.2,
    downloadsCount: 98300,
    updatedAt: '08 дек 2026',
    minBedrockVersion: '1.21.20',
    maxBedrockVersion: '26.4',
    platforms: ['android', 'windows'],
    requiresExperiments: true,
    shortDesc: 'Шестерёнки, медные трубы, паровые прессы и автопереплавка руд в стиле стимпанк.',
    fullDesc:
      'Инженерный аддон для любителей автоматизации. Постройте собственную мастерскую с вращающимися валами, конвейерами, сортировщиками и доменными печами, которые перерабатывают руду в два раза быстрее обычных плавилен.',
    features: [
      'Более 20 кинетических механизмов и соединительных труб',
      'Простая система передачи вращения без сложных схем редстоуна',
      'Собственные звуковые эффекты шестерёнок и пара',
      'Встроенная книга-справочник с рецептами крафта',
    ],
    imageUrl: '/src/assets/images/mod_machines_foundry_1798281633135.jpg',
    packIdentifier: 'clockwork_foundry_pack',
  },
  {
    id: 'wyvern-peaks',
    title: 'Крылья Вершин: Драконы',
    author: 'Архипелаг Модов',
    category: 'biomes',
    categoryLabel: 'Биомы и мобы',
    format: '.mcaddon',
    modVersion: '2.0.3',
    sizeMB: 24.6,
    downloadsCount: 176500,
    updatedAt: '02 дек 2026',
    minBedrockVersion: '1.19.80',
    maxBedrockVersion: '26.3',
    platforms: ['android', 'windows'],
    requiresExperiments: true,
    shortDesc: 'Приручаемые горные виверны, базальтовые цитадели и снаряжение из чешуи.',
    fullDesc:
      'Добавляет на заснеженные пики и в редкие горные руины диких виверн нескольких стихий. Вырастите собственного дракона из найденного яйца, изготовьте седло и отправляйтесь исследовать мир по воздуху.',
    features: [
      '5 разновидностей драконов со своими повадками и анимацией полёта',
      'Удобное сенсорное управление полётом для Android',
      'Генерация заброшенных сторожевых башен с ценной добычей',
      'Балансные комплекты брони и оружия для эндгейма',
    ],
    imageUrl: '/src/assets/images/mod_dragons_peaks_1798281632762.jpg',
    packIdentifier: 'wyvern_peaks_dragons',
  },
  {
    id: 'nordic-interior',
    title: 'Северный Интерьер',
    author: 'Мастерская Ольги',
    category: 'textures',
    categoryLabel: 'Текстуры',
    format: '.mcaddon',
    modVersion: '1.6.1',
    sizeMB: 11.7,
    downloadsCount: 119200,
    updatedAt: '29 ноя 2026',
    minBedrockVersion: '1.20.50',
    maxBedrockVersion: '26.4',
    platforms: ['android', 'windows'],
    requiresExperiments: false,
    shortDesc: 'Лаконичная деревянная мебель, подвесные фонари, камины и уютный текстиль.',
    fullDesc:
      'Коллекция мебели в скандинавском стиле без лишних полигонов и громоздких моделей. Все предметы идеально вписываются в сетку блоков Minecraft, поддерживают интерактивное сидение и реалистичное тёплое освещение.',
    features: [
      '60+ предметов: диваны, шкафы, столы, ковры и светильники',
      'Рабочие книжные полки, ящики и камины с эффектом огня',
      'Крафтится в обычном камнерезе из доступных видов дерева',
      'Не конфликтует с текстурпаками 16x и 32x',
    ],
    imageUrl: '/src/assets/images/mod_furniture_cabin_1798281635240.jpg',
    packIdentifier: 'nordic_interior_addon',
  },
  {
    id: 'emerald-vein-miner',
    title: 'Умная Добыча (VeinMiner)',
    author: 'Ремесло Bedrock',
    category: 'gameplay',
    categoryLabel: 'Геймплей',
    format: '.mcaddon',
    modVersion: '1.4.2',
    sizeMB: 1.9,
    downloadsCount: 214000,
    updatedAt: '16 дек 2026',
    minBedrockVersion: '1.18.30',
    maxBedrockVersion: '26.4',
    platforms: ['android', 'windows'],
    requiresExperiments: false,
    shortDesc: 'Добывает всю рудную жилу или срубает дерево целиком при зажатом приседании.',
    fullDesc:
      'Незаменимый помощник для комфортного выживания. Удерживайте кнопку приседания (Shift на ПК или присесть на Android), чтобы собрать всю жилу угля, железа или изумрудов одним движением с корректным расходом прочности кирки.',
    features: [
      'Поддержка всех руд, стволов деревьев и гравия',
      'Честный учёт зачарований «Удача» и «Шёлковое касание»',
      'Мгновенная настройка лимита блоков через книгу настроек',
      'Работает на версиях от 1.18.30 до 26.4',
    ],
    imageUrl: '/src/assets/images/mod_veinminer_ores_1798282702955.jpg',
    artVariant: 'emerald-ore',
    packIdentifier: 'smart_vein_miner',
  },
  {
    id: 'explorer-minimap',
    title: 'Компас и Метки Путешественника',
    author: 'Картограф Студио',
    category: 'gameplay',
    categoryLabel: 'Геймплей',
    format: '.mcaddon',
    modVersion: '2.2.0',
    sizeMB: 3.1,
    downloadsCount: 164900,
    updatedAt: '10 дек 2026',
    minBedrockVersion: '1.20.80',
    maxBedrockVersion: '26.4',
    platforms: ['android', 'windows'],
    requiresExperiments: false,
    shortDesc: 'Аккуратный экран координат, путевые точки дома и автоматическая метка смерти.',
    fullDesc:
      'Забудьте о потерянных базах и скриншотах координат. Добавляет компактный навигационный HUD, сохраняет до 30 именованных точек телепортации или ориентиров и указывает направление до последнего места гибели.',
    features: [
      'Компактный компас в верхней части экрана, не мешает бою',
      'Личные и общие метки для игры с друзьями',
      'Поддержка Верхнего мира, Нижнего мира и Энда',
      'Нулевая нагрузка на оперативную память телефона',
    ],
    imageUrl: '/src/assets/images/mod_minimap_village_1798282704206.jpg',
    artVariant: 'compass-map',
    packIdentifier: 'explorer_waypoints_hud',
  },
  {
    id: 'clean-slate-ui',
    title: 'Чистый Интерфейс 32x',
    author: 'Пиксель Цех',
    category: 'textures',
    categoryLabel: 'Текстуры',
    format: '.mcpack',
    modVersion: '4.0.1',
    sizeMB: 8.5,
    downloadsCount: 87400,
    updatedAt: '05 дек 2026',
    minBedrockVersion: '1.19.80',
    maxBedrockVersion: '26.4',
    platforms: ['android', 'windows'],
    requiresExperiments: false,
    shortDesc: 'Тёмное оформление инвентаря, удобные кнопки для телефона и чёткие иконки зелий.',
    fullDesc:
      'Перерабатывает стандартные окна меню, верстака и сундуков в спокойной тёмно-сланцевой гамме, снижая усталость глаз в ночных сессиях. Также улучшает видимость прочности инструментов и индикатор голода.',
    features: [
      'Единая тёмная тема для всех экранов меню и торговли',
      'Увеличенная точность сенсорных кнопок на Android',
      'Подсказки эффектов зелий и рецептов прямо в инвентаре',
      'Полная совместимость с серверами и достижениями',
    ],
    imageUrl: '/src/assets/images/mod_dark_ui_alchemist_1798282705887.jpg',
    artVariant: 'lantern-ui',
    packIdentifier: 'clean_slate_ui_32x',
  },
  {
    id: 'bastion-arsenal',
    title: 'Арсенал Бастиона',
    author: 'Кузня Востока',
    category: 'gameplay',
    categoryLabel: 'Геймплей',
    format: '.mcaddon',
    modVersion: '1.2.4',
    sizeMB: 5.4,
    downloadsCount: 73100,
    updatedAt: '21 ноя 2026',
    minBedrockVersion: '1.21.20',
    maxBedrockVersion: '26.4',
    platforms: ['windows', 'android'],
    requiresExperiments: true,
    shortDesc: 'Новые щиты, копья, тяжёлые топоры и улучшенная боевая отдача.',
    fullDesc:
      'Расширяет классический арсенал Minecraft сдержанным набором средневекового оружия: алебарды с увеличенной дистанцией удара, базальтовые башенные щиты и метательные ножи. Сбалансировано под ванильное выживание.',
    features: [
      '14 видов оружия и щитов с уникальными анимациями',
      'Проработанный баланс урона без ломающих игру предметов',
      'Чёткие звуки парирования и ударов по броне',
      'Поддержка зачарований наковальни',
    ],
    imageUrl: '/src/assets/images/mod_arsenal_weapons_1798282705619.jpg',
    artVariant: 'basalt-shield',
    packIdentifier: 'bastion_arsenal_pack',
  },
];

export const MOD_ITEMS: ModItem[] = generateCatalogMods(FEATURED_MODS, 1200);

export const INSTALL_GUIDES: Record<
  Platform,
  {
    title: string;
    subtitle: string;
    steps: { title: string; detail: string }[];
    tips: string[];
  }
> = {
  android: {
    title: 'Установка на Android',
    subtitle: 'Подходит для Android 9.0–15 и импорта .mcaddon / .mcpack',
    steps: [
      {
        title: 'Проверьте совместимость версии',
        detail:
          'На каждой карточке мода указано, на какие версии Minecraft Bedrock он подходит (например, 1.21 – 26.4).',
      },
      {
        title: 'Скачайте мод или готовую сборку',
        detail:
          'Нажмите «Скачать» в карточке мода или соберите несколько аддонов в разделе «Сборка» и загрузите единый архив.',
      },
      {
        title: 'Откройте файл через Minecraft',
        detail:
          'В проводнике Android нажмите на скачанный .mcpack или .mcaddon (при необходимости уберите .zip в конце имени) и выберите «Открыть с помощью Minecraft».',
      },
      {
        title: 'Активируйте пакет в настройках мира',
        detail:
          'Откройте редактирование нужного мира. Включите наборы в разделах «Наборы ресурсов» и «Наборы параметров», а для аддонов с пометкой отметьте экспериментальные функции.',
      },
    ],
    tips: [
      'Если браузер добавил расширение .zip к файлу .mcaddon, просто сотрите «.zip» в проводнике.',
      'Для старых телефонов с 3–4 ГБ ОЗУ ставьте не более одного пакета шейдеров за раз.',
      'Перед обновлением модов делайте резервную копию важного мира в настройках игры.',
    ],
  },
  windows: {
    title: 'Установка на Windows 10 / 11',
    subtitle: 'Для клиента Minecraft for Windows (Bedrock)',
    steps: [
      {
        title: 'Сверьте версию установленной игры',
        detail:
          'Номер версии (от 1.18 до 26.x) указан в правом нижнем углу главного меню — просто сверьте его с диапазоном на карточке мода.',
      },
      {
        title: 'Загрузите нужные аддоны',
        detail:
          'Скачайте отдельные файлы .mcaddon / .mcpack или соберите единую коллекцию в боковой панели «Сборка» и распакуйте ZIP-архив в удобную папку.',
      },
      {
        title: 'Импортируйте пакеты двойным кликом',
        detail:
          'Дважды щёлкните по любому .mcaddon или .mcpack файлу — Minecraft Bedrock запустится автоматически и импортирует набор в локальное хранилище.',
      },
      {
        title: 'Настройте порядок наборов в мире',
        detail:
          'Активируйте скачанные пакеты в параметрах мира. Если используете несколько текстурпаков, поднимите главный ресурспак выше остальных в списке.',
      },
    ],
    tips: [
      'Храните скачанные архивы в отдельной папке, чтобы быстро восстанавливать сборку после переустановки.',
      'Для работы PBR-шейдеров проверьте, что драйвер видеокарты поддерживает DirectX 12.',
      'Если двойной клик не срабатывает, выберите «Открыть с помощью → Minecraft».',
    ],
  },
};

export function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map((n) => parseInt(n, 10) || 0);
  const pb = b.split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const va = pa[i] ?? 0;
    const vb = pb[i] ?? 0;
    if (va !== vb) return va - vb;
  }
  return 0;
}

export function isModCompatible(mod: ModItem, bedrockVersion: string): boolean {
  return (
    compareVersions(bedrockVersion, mod.minBedrockVersion) >= 0 &&
    compareVersions(bedrockVersion, mod.maxBedrockVersion) <= 0
  );
}

export function formatDownloads(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1).replace('.', ',')} млн`;
  }
  if (count >= 1000) {
    return `${Math.round(count / 1000)} тыс.`;
  }
  return String(count);
}
