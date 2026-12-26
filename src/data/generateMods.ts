import type { ArtVariant, ModCategory, ModItem, PackFormat, Platform } from './catalog';

const CATEGORY_META: Record<
  ModCategory,
  {
    label: string;
    formatPool: PackFormat[];
    artPool: ArtVariant[];
    prefixes: string[];
    cores: string[];
    suffixes: string[];
    shortTemplates: string[];
    featurePool: string[];
    sizeRange: [number, number];
    experimentsChance: number;
  }
> = {
  gameplay: {
    label: 'Геймплей',
    formatPool: ['.mcaddon', '.mcaddon', '.mcpack'],
    artPool: ['emerald-ore', 'compass-map', 'basalt-shield'],
    prefixes: [
      'Улучшенный',
      'Расширенный',
      'Реалистичный',
      'Балансный',
      'Быстрый',
      'Продвинутый',
      'Классический',
      'Хардкорный',
      'Динамичный',
      'Компактный',
      'Тактический',
      'Удобный',
    ],
    cores: [
      'Рюкзак',
      'Крафт',
      'Арсенал',
      'Щиты',
      'Сундуки',
      'Лагерь',
      'Фермер',
      'Торговец',
      'Рыбалка',
      'Зачарования',
      'Зельеварение',
      'Наковальня',
      'Компас',
      'Телепорты',
      'Грабли и Косы',
      'Инвентарь',
      'Капкан',
      'Лодки',
      'Колчаны',
      'Мастерская',
    ],
    suffixes: [
      'Плюс',
      'Про',
      'Выживания',
      'Севера',
      'Странника',
      'Бастиона',
      'Ремесленника',
      'Ветерана',
      'Экспедиции',
      'Легенд',
    ],
    shortTemplates: [
      'Расширяет привычные механики выживания без нарушения ванильного баланса.',
      'Добавляет удобные инструменты, новые рецепты и сбалансированный прогресс.',
      'Ускоряет рутинные действия в шахте и на базе, отлично подходит для серверов.',
      'Вводит свежие тактические возможности для одиночной игры и кооператива.',
      'Оптимизированный аддон с понятным крафтом и лёгкой настройкой под свой мир.',
    ],
    featurePool: [
      'Новые рецепты на верстаке и в камнерезе с понятной прогрессией',
      'Стабильная работа в одиночной игре и по сети с друзьями',
      'Поддержка сенсорного управления на Android и горячих клавиш на ПК',
      'Минимальная нагрузка на оперативную память даже на бюджетных устройствах',
      'Аккуратно вписан в стиль ванильного Minecraft Bedrock',
      'Встроенная памятка по крафту и настройке параметров прямо в пакете',
      'Совместимость с большинством текстурпаков и ресурспаков',
      'Честный баланс ресурсов без ломающих выживание предметов',
    ],
    sizeRange: [0.8, 12.5],
    experimentsChance: 0.45,
  },
  biomes: {
    label: 'Биомы и мобы',
    formatPool: ['.mcaddon'],
    artPool: ['emerald-ore', 'compass-map', 'basalt-shield'],
    prefixes: [
      'Древний',
      'Забытый',
      'Дикий',
      'Северный',
      'Тропический',
      'Сумеречный',
      'Мистический',
      'Затерянный',
      'Горный',
      'Подземный',
      'Багровый',
      'Изумрудный',
    ],
    cores: [
      'Лес',
      'Оазис',
      'Архипелаг',
      'Пещеры',
      'Каньон',
      'Звери',
      'Драконы',
      'Големы',
      'Птицы',
      'Глубины',
      'Тундра',
      'Саванна',
      'Цитадель',
      'Руины',
      'Джунгли',
      'Океан',
      'Топи',
      'Пчелы и Духи',
      'Кочевники',
      'Хищники',
    ],
    suffixes: [
      'Мира',
      'Энда',
      'Незера',
      'Вершин',
      'Долины',
      'Предела',
      'Окраин',
      'Горизонта',
      'Империи',
      'Закатов',
    ],
    shortTemplates: [
      'Обогащает генерацию мира новыми ландшафтами, постройками и редкими существами.',
      'Заселяет биомы атмосферными животными, нейтральными жителями и опасными боссами.',
      'Добавляет десятки природных блоков, деревьев, грибов и скрытых сокровищниц.',
      'Превращает привычное исследование карты в насыщенное приключение с находками.',
      'Оптимизированная генерация новых структур без заметного падения FPS.',
    ],
    featurePool: [
      'Уникальная генерация растений, деревьев и декоративных камней',
      'Плавные анимации поведения и естественные звуки существ',
      'Новые виды древесины, плит и фонарей для строительства базы',
      'Скрытые лагеря, башни и подземные залы с полезным лутом',
      'Корректный спавн на новых и уже созданных чанках мира',
      'Настроенная плотность существ без перегрузки мира',
      'Поддержка Android 9–15 и Windows 10/11',
      'Собственные иконки яиц призыва и трофеи',
    ],
    sizeRange: [4.2, 34.0],
    experimentsChance: 0.72,
  },
  shaders: {
    label: 'Шейдеры',
    formatPool: ['.mcpack'],
    artPool: ['lantern-ui', 'compass-map', 'emerald-ore'],
    prefixes: [
      'Чистый',
      'Мягкий',
      'Янтарный',
      'Холодный',
      'Реалистичный',
      'Атмосферный',
      'Объёмный',
      'Кристальный',
      'Кинематографичный',
      'Лёгкий',
      'Ночной',
      'Туманный',
    ],
    cores: [
      'Рассвет',
      'Горизонт',
      'Свет',
      'Отражения',
      'Туман',
      'Вода',
      'Облака',
      'Небо',
      'RenderDragon',
      'Закат',
      'Тени',
      'Сияние',
      'Лето',
      'Зима',
      'Вечер',
      'Фонари',
      'Блики',
      'Глубина',
      'Каустика',
      'Освещение',
    ],
    suffixes: [
      'Лайт',
      'Ультра',
      'Баланс',
      'PBR',
      'Плюс',
      'Эко',
      'Ночь',
      'Небо',
      'Мобильный',
      'Классик',
    ],
    shortTemplates: [
      'Настраивает мягкое глобальное освещение, цвет неба и чистую воду без пересвета.',
      'Оптимизированный графический пакет с тёплыми закатами и читаемыми ночными пещерами.',
      'Добавляет плавную дымку на горизонте, естественные облака и живое колыхание листвы.',
      'Хорошо держит стабильные 60 FPS на смартфонах со средним процессором.',
      'Подчёркивает объём блоков и мягкий свет от факелов, ламп и лавы.',
    ],
    featurePool: [
      'Поддержка режима RenderDragon и Deferred Technical Preview',
      'Естественная цветопередача без кислотных перенасыщенных теней',
      'Улучшенная прозрачность рек, озёр и прибрежной воды',
      'Мягкий тёплый свет от факелов, костров и фонарей в темноте',
      'Стабильная частота кадров на смартфонах с 4 ГБ ОЗУ',
      'Плавные переходы рассвета, полдня, заката и лунной ночи',
      'Не требует включения экспериментального геймплея',
      'Быстрая установка одним нажатием на файл .mcpack',
    ],
    sizeRange: [1.5, 16.4],
    experimentsChance: 0.15,
  },
  textures: {
    label: 'Текстуры',
    formatPool: ['.mcpack', '.mcaddon'],
    artPool: ['lantern-ui', 'emerald-ore', 'compass-map'],
    prefixes: [
      'Скандинавский',
      'Минималистичный',
      'Тёмный',
      'Детальный',
      'Уютный',
      'Чёткий',
      'Средневековый',
      'Архитектурный',
      'Деревянный',
      'Гладкий',
      'Ретро',
      'Контрастный',
    ],
    cores: [
      'Интерфейс',
      'Пакет Блоков',
      'Мебель',
      'Декор',
      'Стекло',
      'Листва',
      'Руды',
      'Шрифт',
      'Хотбар',
      'Сундуки',
      'Инструменты',
      'Кирпич',
      'Кровля',
      'Освещение',
      'Зелья',
      'Броня',
      'Инвентарь',
      'Вода и Песок',
      'Плитки',
      'Мастерская',
    ],
    suffixes: [
      '16x',
      '32x',
      '64x',
      'HD',
      'Элит',
      'Классик',
      'Комфорт',
      'Стиль',
      'Компакт',
      'Арт',
    ],
    shortTemplates: [
      'Обновляет внешний вид блоков, меню и иконок в спокойной современной палитре.',
      'Добавляет аккуратный декор, чистое стекло без стыков и выразительные материалы.',
      'Делает интерфейс инвентаря и крафта удобнее на экранах телефонов и мониторов.',
      'Улучшает читаемость руд и инструментов при сохранении духа оригинальной игры.',
      'Лёгкий ресурспак, не мешающий сетевой игре и достижениям.',
    ],
    featurePool: [
      'Чистые границы блоков и аккуратное соединение стекла',
      'Единая визуальная система для меню, инвентаря и верстака',
      'Поддержка Android и Windows без потери производительности',
      'Подсвеченные контуры редких руд для удобной добычи в пещерах',
      'Не отключает получение достижений в мире выживания',
      'Удобные крупные иконки для сенсорного экрана',
      'Совместимость со сторонними аддонами на новые предметы',
      'Оптимизированный размер архива для быстрой загрузки',
    ],
    sizeRange: [1.2, 24.8],
    experimentsChance: 0.12,
  },
  machines: {
    label: 'Механизмы',
    formatPool: ['.mcaddon'],
    artPool: ['basalt-shield', 'emerald-ore', 'lantern-ui'],
    prefixes: [
      'Индустриальный',
      'Медный',
      'Паровой',
      'Автоматический',
      'Редстоун',
      'Энергетический',
      'Модульный',
      'Инженерный',
      'Механический',
      'Железный',
      'Солнечный',
      'Компактный',
    ],
    cores: [
      'Конвейер',
      'Реактор',
      'Генератор',
      'Дробилка',
      'Сортировщик',
      'Трубы',
      'Лифт',
      'Турели',
      'Автокрафтер',
      'Бур',
      'Помпа',
      'Плавильня',
      'Аккумулятор',
      'Ветряк',
      'Датчики',
      'Транспорт',
      'Рельсы',
      'Кран',
      'Завод',
      'Станция',
    ],
    suffixes: [
      'МК-2',
      'Плюс',
      'Про',
      'Цеха',
      'Кузни',
      'Линии',
      'Фабрики',
      'Модуль',
      'Сети',
      'Авто',
    ],
    shortTemplates: [
      'Позволяет автоматизировать сортировку ресурсов, добычу руды и переплавку блоков.',
      'Добавляет трубы, генераторы энергии и удобные станки для крупной базы.',
      'Расширяет возможности редстоуна компактными логическими блоками и датчиками.',
      'Помогает строить рабочие фабрики, лифты и линии доставки без лагов.',
      'Все механизмы сбалансированы под поэтапное развитие в выживании.',
    ],
    featurePool: [
      'Простая схема подключения труб и передачи энергии между блоками',
      'Режим автоматической сортировки предметов по категориям',
      'Чёткие анимации вращения, пара и работы индикаторов',
      'Безопасная оптимизация тиков для больших баз и мультиплеера',
      'Пошаговые рецепты крафта доступны через стандартный верстак',
      'Компактные блоки заменяют громоздкие схемы редстоуна',
      'Подходит для кооперативных индустриальных сборок',
      'Поддержка Bedrock 1.20–26.4 на смартфонах и ПК',
    ],
    sizeRange: [2.6, 22.0],
    experimentsChance: 0.68,
  },
};

const AUTHORS = [
  'Северный Куб',
  'Kvadrat Lab',
  'Бронза и Редстоун',
  'Архипелаг Модов',
  'Мастерская Ольги',
  'Ремесло Bedrock',
  'Картограф Студио',
  'Пиксель Цех',
  'Кузня Востока',
  'МодКрафт Команда',
  'Зелёный Блок',
  'Обсидиан Студио',
  'Тайга Аддонс',
  'БлокМастер',
  'РесурсБюро',
  'Грань Куба',
  'ШейдерЛаб',
  'Невский Портал',
  'Кварц Индастриз',
  'Логово Строителя',
  'Тихий Уголок',
  'Светлый Биом',
  'Стальной Поршень',
  'Вектор Плюс',
];

const MONTHS_RU = [
  'янв',
  'фев',
  'мар',
  'апр',
  'май',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
];

const CATEGORY_IMAGES: Record<ModCategory, string[]> = {
  gameplay: [
    '/src/assets/images/mod_veinminer_ores_1798282702955.jpg',
    '/src/assets/images/mod_minimap_village_1798282704206.jpg',
    '/src/assets/images/mod_arsenal_weapons_1798282705619.jpg',
  ],
  biomes: [
    '/src/assets/images/mod_biomes_realm_1798281632614.jpg',
    '/src/assets/images/mod_dragons_peaks_1798281632762.jpg',
    '/src/assets/images/mod_ocean_coral_1798282704806.jpg',
  ],
  shaders: [
    '/src/assets/images/mod_shaders_dawn_1798281634291.jpg',
    '/src/assets/images/mod_ocean_coral_1798282704806.jpg',
    '/src/assets/images/mod_biomes_realm_1798281632614.jpg',
  ],
  textures: [
    '/src/assets/images/mod_furniture_cabin_1798281635240.jpg',
    '/src/assets/images/mod_dark_ui_alchemist_1798282705887.jpg',
    '/src/assets/images/mod_minimap_village_1798282704206.jpg',
  ],
  machines: [
    '/src/assets/images/mod_machines_foundry_1798281633135.jpg',
    '/src/assets/images/mod_redstone_rails_1798282705475.jpg',
  ],
};

function pickPreviewImage(
  title: string,
  category: ModCategory,
  rand: () => number
): string {
  const lower = title.toLowerCase();
  if (/арсенал|щит|оружи|коп|топор|бой|капкан|тактич/.test(lower)) {
    return '/src/assets/images/mod_arsenal_weapons_1798282705619.jpg';
  }
  if (/океан|вода|корал|каустик|лодк|рыбал|глубин|топи|оазис/.test(lower)) {
    return '/src/assets/images/mod_ocean_coral_1798282704806.jpg';
  }
  if (/дракон|вершин|горн|цитадел|тундр|зим/.test(lower)) {
    return '/src/assets/images/mod_dragons_peaks_1798281632762.jpg';
  }
  if (/зель|чар|зачар|интерфейс|хотбар|шрифт|наковальн/.test(lower)) {
    return '/src/assets/images/mod_dark_ui_alchemist_1798282705887.jpg';
  }
  if (/мебел|декор|дом|сундук|инвентар|уютн|деревян|скандинав/.test(lower)) {
    return '/src/assets/images/mod_furniture_cabin_1798281635240.jpg';
  }
  if (/руд|бур|шахт|пещер|крафт/.test(lower)) {
    return '/src/assets/images/mod_veinminer_ores_1798282702955.jpg';
  }
  if (/конвейер|рельс|транспорт|лифт|редстоун|станци|автомат/.test(lower)) {
    return '/src/assets/images/mod_redstone_rails_1798282705475.jpg';
  }
  if (/фермер|лагерь|торговец|компас|деревн|архипелаг|каньон|саванн/.test(lower)) {
    return '/src/assets/images/mod_minimap_village_1798282704206.jpg';
  }
  if (/лес|гриб|джунгл|сумереч|биом|звер|птиц/.test(lower)) {
    return '/src/assets/images/mod_biomes_realm_1798281632614.jpg';
  }
  if (/закат|рассвет|туман|небо|облак|свет|отражен|сияни|горизонт/.test(lower)) {
    return '/src/assets/images/mod_shaders_dawn_1798281634291.jpg';
  }
  if (/завод|кузн|паров|медн|плавильн|реактор|генератор/.test(lower)) {
    return '/src/assets/images/mod_machines_foundry_1798281633135.jpg';
  }

  const pool = CATEGORY_IMAGES[category];
  return pool[Math.floor(rand() * pool.length)];
}

const MIN_VERSIONS = [
  '1.18.30',
  '1.19.80',
  '1.20.50',
  '1.20.80',
  '1.21.20',
  '1.21.50',
  '1.21.80',
  '26.0',
];

const MAX_VERSIONS = ['26.0', '26.1', '26.2', '26.3', '26.4', '26.4', '26.4'];

// Deterministic PRNG (Mulberry32) so catalog order/stats are stable across reloads
function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function slugifyId(index: number, category: ModCategory): string {
  return `mod_${category}_${String(index).padStart(4, '0')}`;
}

export function generateCatalogMods(
  featuredMods: ModItem[],
  targetTotal: number = 1200
): ModItem[] {
  const rand = mulberry32(20261226);
  const categories: ModCategory[] = [
    'gameplay',
    'biomes',
    'shaders',
    'textures',
    'machines',
  ];

  const usedTitles = new Set<string>(featuredMods.map((m) => m.title.toLowerCase()));
  const result: ModItem[] = [...featuredMods];

  let index = 1;
  let attempts = 0;

  while (result.length < targetTotal && attempts < targetTotal * 12) {
    attempts++;
    const category = categories[(result.length + Math.floor(rand() * 2)) % categories.length];
    const meta = CATEGORY_META[category];

    const prefix = meta.prefixes[Math.floor(rand() * meta.prefixes.length)];
    const core = meta.cores[Math.floor(rand() * meta.cores.length)];
    const suffix = meta.suffixes[Math.floor(rand() * meta.suffixes.length)];

    const useSuffix = rand() > 0.28;
    const title = useSuffix ? `${prefix} ${core}: ${suffix}` : `${prefix} ${core}`;

    if (usedTitles.has(title.toLowerCase())) continue;
    usedTitles.add(title.toLowerCase());

    const author = AUTHORS[Math.floor(rand() * AUTHORS.length)];
    const format = meta.formatPool[Math.floor(rand() * meta.formatPool.length)];
    const artVariant = meta.artPool[Math.floor(rand() * meta.artPool.length)];
    const imageUrl = pickPreviewImage(title, category, rand);

    const major = 1 + Math.floor(rand() * 4);
    const minor = Math.floor(rand() * 10);
    const patch = Math.floor(rand() * 8);
    const modVersion = `${major}.${minor}.${patch}`;

    const [minSize, maxSize] = meta.sizeRange;
    const sizeMB = Number((minSize + rand() * (maxSize - minSize)).toFixed(1));

    // Skew downloads realistically: many popular mods, fewer niche ones
    const popularityFactor = Math.pow(rand(), 1.9);
    const downloadsCount = Math.floor(1400 + popularityFactor * 340000);

    const monthIdx = Math.floor(rand() * 12);
    const day = 1 + Math.floor(rand() * 28);
    const year = rand() > 0.2 ? 2026 : 2025;
    const updatedAt = `${String(day).padStart(2, '0')} ${MONTHS_RU[monthIdx]} ${year}`;
    const updatedTimestamp = year * 10000 + (monthIdx + 1) * 100 + day;

    const minBedrockVersion = MIN_VERSIONS[Math.floor(rand() * MIN_VERSIONS.length)];
    const maxBedrockVersion = MAX_VERSIONS[Math.floor(rand() * MAX_VERSIONS.length)];

    const platforms: Platform[] =
      rand() > 0.08 ? ['android', 'windows'] : rand() > 0.5 ? ['android'] : ['windows'];

    const requiresExperiments = rand() < meta.experimentsChance;

    const shortDesc =
      meta.shortTemplates[Math.floor(rand() * meta.shortTemplates.length)];

    // Pick 4 unique features
    const shuffledFeatures = [...meta.featurePool].sort(() => rand() - 0.5);
    const features = shuffledFeatures.slice(0, 4);

    const fullDesc = `${title} — модификация категории «${meta.label}» от автора ${author}. ${shortDesc} Пакет подходит для Minecraft Bedrock версий ${minBedrockVersion}–${maxBedrockVersion} и поставляется в удобном формате ${format} для импорта на ${
      platforms.length === 2
        ? 'Android и Windows ПК'
        : platforms[0] === 'android'
        ? 'Android'
        : 'Windows ПК'
    }.`;

    const id = slugifyId(index, category);
    index++;

    result.push({
      id,
      title,
      author,
      category,
      categoryLabel: meta.label,
      format,
      modVersion,
      sizeMB,
      downloadsCount,
      updatedAt,
      updatedTimestamp,
      minBedrockVersion,
      maxBedrockVersion,
      platforms,
      requiresExperiments,
      shortDesc,
      fullDesc,
      features,
      imageUrl,
      artVariant,
      paletteIndex: Math.floor(rand() * 6),
      packIdentifier: id,
    });
  }

  return result;
}
