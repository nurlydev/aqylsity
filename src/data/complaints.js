// Mock данные — 300 жалоб по г. Алматы (8 районов)

const DISTRICTS = [
  { name: "Алмалинский",   centerLat: 43.2565, centerLng: 76.9285 },
  { name: "Бостандыкский", centerLat: 43.2190, centerLng: 76.8890 },
  { name: "Медеуский",     centerLat: 43.2380, centerLng: 76.9450 },
  { name: "Алатауский",    centerLat: 43.3120, centerLng: 76.8760 },
  { name: "Турксибский",   centerLat: 43.3250, centerLng: 77.0120 },
  { name: "Жетысуский",    centerLat: 43.2900, centerLng: 77.0400 },
  { name: "Ауэзовский",    centerLat: 43.2450, centerLng: 76.8500 },
  { name: "Наурызбайский", centerLat: 43.2050, centerLng: 76.8100 },
];

const CATEGORIES = {
  "ЖКХ": {
    subcategories: ["Водоснабжение", "Отопление", "Электроснабжение", "Лифт", "Канализация", "Газоснабжение"],
    descriptions: [
      "Нет горячей воды уже {n} дн.",
      "Прорыв трубы на ул. {street}",
      "Холодные батареи в доме №{n}",
      "Нет воды с утра, весь подъезд",
      "Отключение света на {n} часа",
      "Лифт не работает {n} дней",
      "Полностью отключили отопление",
      "Запах канализации в подъезде",
      "Течёт кровля — вода в квартиру",
      "Нет холодной воды третий день",
      "Сломан домофон, дверь не закрывается",
      "Авария на газопроводе ул. {street}",
      "Перебои с электричеством каждый день",
      "Вода с ржавчиной из крана",
      "Батареи горячие только в одной комнате",
    ],
  },
  "Дороги": {
    subcategories: ["Яма", "Разметка", "Освещение", "Тротуар", "Дорожный знак", "Бордюр"],
    descriptions: [
      "Огромная яма на пр. {street}, глубина {n} см",
      "Стёрлась дорожная разметка на перекрёстке",
      "Не работает уличное освещение {n} дней",
      "Разбитый тротуар, опасно для пешеходов",
      "Сломан дорожный знак на ул. {street}",
      "Выбоины после зимы — машины ломают подвески",
      "Яма посреди проезжей части, аварийная",
      "Бордюр разрушен, вода затапливает дорогу",
      "Отсутствует освещение на всём квартале",
      "Тротуар не убирается от снега и льда",
      "Ямы на дороге не ремонтируют 2 месяца",
      "Разметка на пешеходном переходе не видна",
    ],
  },
  "Мусор": {
    subcategories: ["Не вывезли", "Несанкционированная свалка", "Контейнер", "Крупногабаритный"],
    descriptions: [
      "Мусор не вывозили {n} дня",
      "Несанкционированная свалка у дороги",
      "Переполненные мусорные контейнеры",
      "Мусор сваливают рядом с гаражами",
      "Старая мебель брошена во дворе {n} недели",
      "Мусорные баки сломаны, мусор рассыпается",
      "Не вывезли крупногабаритный мусор",
      "Мусор горит — дышать нечем",
      "Контейнерная площадка не убрана",
      "Рядом с детской площадкой куча мусора",
      "Мусоровоз не приезжал всю неделю",
    ],
  },
  "Безопасность": {
    subcategories: ["Освещение", "Хулиганство", "Парковка", "Бродячие собаки", "Вандализм"],
    descriptions: [
      "Тёмный двор, страшно ходить ночью",
      "Шумные компании у подъезда после 23:00",
      "Вандализм в подъезде — разбиты лампочки",
      "Стая бродячих собак нападает на жителей",
      "Машины паркуются на газоне и детской площадке",
      "Не работает видеонаблюдение во дворе",
      "Подозрительные личности у школы",
      "Разбиты окна в подъезде, никто не реагирует",
      "Собаки покусали ребёнка во дворе",
      "Тёмный переход под дорогой — страшно идти",
      "Машина заблокировала выезд из двора",
      "Граффити на фасаде дома, закрасить некому",
    ],
  },
};

const STREETS = [
  "Абая", "Аль-Фараби", "Достык", "Сейфуллина", "Розыбакиева",
  "Тимирязева", "Байзакова", "Фурманова", "Панфилова", "Гоголя",
  "Жибек Жолы", "Момышулы", "Рыскулова", "Суюнбая", "Райымбека",
];

const SOURCES = ["Мобильное приложение", "e-Otinish", "Телефон 109", "Email"];
const SOURCE_WEIGHTS = [0.42, 0.31, 0.18, 0.09];

const STATUSES = ["открыта", "в работе", "просрочена", "решена"];
const STATUS_WEIGHTS = [0.35, 0.30, 0.15, 0.20]; // вероятности

const PRIORITIES = ["высокий", "средний", "низкий"];

// Веса приоритетов по категории — Безопасность и ЖКХ серьёзнее
const PRIORITY_WEIGHTS_BY_CATEGORY = {
  "Безопасность": [0.55, 0.35, 0.10],
  "ЖКХ":          [0.40, 0.45, 0.15],
  "Дороги":       [0.25, 0.50, 0.25],
  "Мусор":        [0.15, 0.45, 0.40],
};

function weightedRandom(items, weights) {
  const r = Math.random();
  let cum = 0;
  for (let i = 0; i < items.length; i++) {
    cum += weights[i];
    if (r <= cum) return items[i];
  }
  return items[items.length - 1];
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatDate(daysAgo) {
  const d = new Date("2026-04-03");
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split("T")[0];
}

function jitter(center, range) {
  return center + (Math.random() - 0.5) * range * 2;
}

function buildDescription(template) {
  return template
    .replace("{n}", randInt(1, 14))
    .replace("{street}", randFrom(STREETS));
}

// Генерируем 300 жалоб
const generated = [];
let id = 1;

// Распределение по районам (Алмалинский — самый нагруженный)
const districtWeights = [0.22, 0.16, 0.12, 0.12, 0.12, 0.10, 0.10, 0.06];
const totalComplaints = 300;

DISTRICTS.forEach((district, di) => {
  const count = Math.round(totalComplaints * districtWeights[di]);
  const catKeys = Object.keys(CATEGORIES);

  for (let i = 0; i < count; i++) {
    const category = randFrom(catKeys);
    const catData = CATEGORIES[category];
    const subcategory = randFrom(catData.subcategories);
    const description = buildDescription(randFrom(catData.descriptions));
    const status = weightedRandom(STATUSES, STATUS_WEIGHTS);
    const priority = weightedRandom(PRIORITIES, PRIORITY_WEIGHTS_BY_CATEGORY[category]);
    const daysAgo = randInt(0, 14);
    const date = formatDate(daysAgo);

    // Просроченные жалобы — только старше 3 дней
    const finalStatus = status === "просрочена" && daysAgo < 3 ? "открыта" : status;

    generated.push({
      id: id++,
      category,
      subcategory,
      district: district.name,
      status: finalStatus,
      priority,
      date,
      description,
      source: weightedRandom(SOURCES, SOURCE_WEIGHTS),
      lat: parseFloat(jitter(district.centerLat, 0.025).toFixed(4)),
      lng: parseFloat(jitter(district.centerLng, 0.030).toFixed(4)),
    });
  }
});

// Перемешиваем
generated.sort(() => Math.random() - 0.5);
// Переназначаем id по порядку
generated.forEach((c, i) => { c.id = i + 1; });

export const complaints = generated;

// Недельная статистика (последние 7 дней)
export const weeklyData = (() => {
  const days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
  return days.map((day) => ({
    day,
    жкх:          randInt(28, 52),
    дороги:       randInt(14, 28),
    мусор:        randInt(10, 22),
    безопасность: randInt(8, 18),
  }));
})();

// Статистика по районам
export const districts = DISTRICTS.map((d) => {
  const distComplaints = complaints.filter((c) => c.district === d.name);
  return {
    name:  d.name,
    total: distComplaints.length,
    high:  distComplaints.filter((c) => c.priority === "высокий").length,
  };
});
