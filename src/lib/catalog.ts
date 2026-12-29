export type IconKey =
  | "fridge"
  | "washer"
  | "dishwasher"
  | "oven"
  | "microwave"
  | "coffee"
  | "tv"
  | "ac"
  | "vacuum"
  | "heater";

export interface CatalogService {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: IconKey;
  fromPrice: number;
  repairTime: string;
  warrantyMonths: number;
  popular: boolean;
}

export const COMPANY = {
  name: "РемТех",
  tagline: "Сервис ремонта бытовой техники",
  phone: "+7 (495) 120-33-44",
  phoneHref: "tel:+74951203344",
  email: "hello@remtekh.ru",
  address: "Москва, ул. Бакунинская, д. 14, стр. 2",
  metro: "м. Бауманская, 7 минут пешком",
  hours: "Ежедневно с 8:00 до 22:00",
  since: 2009,
};

export const CATALOG: CatalogService[] = [
  {
    slug: "holodilnik",
    name: "Холодильники",
    short: "Холодильник",
    icon: "fridge",
    fromPrice: 1500,
    repairTime: "1–3 часа",
    warrantyMonths: 12,
    popular: true,
    description:
      "Не морозит, шумит или течёт? Ремонтируем на дому: заправка фреоном, замена компрессора, термостата и уплотнителя.",
  },
  {
    slug: "stiralnaya-mashina",
    name: "Стиральные машины",
    short: "Стиральная машина",
    icon: "washer",
    fromPrice: 1000,
    repairTime: "1–2 часа",
    warrantyMonths: 12,
    popular: true,
    description:
      "Не сливает воду, гремит при отжиме или не греет? Меняем ТЭНы, подшипники, насосы и ремни прямо у вас дома.",
  },
  {
    slug: "posudomoechnaya-mashina",
    name: "Посудомоечные машины",
    short: "Посудомоечная машина",
    icon: "dishwasher",
    fromPrice: 1500,
    repairTime: "1–2 часа",
    warrantyMonths: 12,
    popular: false,
    description:
      "Не сливает, не моет или течёт? Чистим форсунки, меняем ТЭНы и насосы, ремонтируем модули управления.",
  },
  {
    slug: "duhovka-plita",
    name: "Духовки и плиты",
    short: "Духовка или плита",
    icon: "oven",
    fromPrice: 1200,
    repairTime: "1–2 часа",
    warrantyMonths: 12,
    popular: true,
    description:
      "Не нагревается духовка, не зажигается конфорка? Ремонтируем газовые и электрические плиты, меняем ТЭНы и розжиг.",
  },
  {
    slug: "mikrovolnovka",
    name: "Микроволновки",
    short: "Микроволновка",
    icon: "microwave",
    fromPrice: 800,
    repairTime: "1 час",
    warrantyMonths: 6,
    popular: false,
    description:
      "Перестала греть, искрит или шумит? Меняем магнетроны, слюдяные пластины и предохранители за один визит.",
  },
  {
    slug: "kofemashina",
    name: "Кофемашины",
    short: "Кофемашина",
    icon: "coffee",
    fromPrice: 1500,
    repairTime: "1–2 часа",
    warrantyMonths: 6,
    popular: false,
    description:
      "Не подаёт воду, не пенит молоко, просит очистку? Декальцинация, замена помп и ремонт заварочных блоков.",
  },
  {
    slug: "televizor",
    name: "Телевизоры",
    short: "Телевизор",
    icon: "tv",
    fromPrice: 1500,
    repairTime: "1–3 часа",
    warrantyMonths: 6,
    popular: false,
    description:
      "Нет изображения, тёмные полосы, не включается? Восстанавливаем подсветку, T-con платы и блоки питания.",
  },
  {
    slug: "kondicioner",
    name: "Кондиционеры",
    short: "Кондиционер",
    icon: "ac",
    fromPrice: 1500,
    repairTime: "1–3 часа",
    warrantyMonths: 12,
    popular: true,
    description:
      "Плохо холодит, течёт или обмерзает? Чистим блоки, устраняем утечки и заправляем фреоном за один выезд.",
  },
  {
    slug: "pylesos",
    name: "Пылесосы",
    short: "Пылесос",
    icon: "vacuum",
    fromPrice: 1000,
    repairTime: "1 час",
    warrantyMonths: 6,
    popular: false,
    description:
      "Плохо всасывает, шумит или искрит? Чистим циклон, меняем щётки двигателя, шнуры и турбощётки.",
  },
  {
    slug: "vodonagrevatel",
    name: "Водонагреватели",
    short: "Водонагреватель",
    icon: "heater",
    fromPrice: 1500,
    repairTime: "1–2 часа",
    warrantyMonths: 12,
    popular: false,
    description:
      "Не греет воду, шумит или бьёт током? Меняем ТЭНы, аноды и термостаты, чистим бак от накипи.",
  },
];

export const BRANDS: Record<string, string[]> = {
  holodilnik: ["Samsung", "LG", "Bosch", "Atlant", "Indesit", "Haier", "Biryusa", "Liebherr", "Miele"],
  "stiralnaya-mashina": ["Samsung", "LG", "Bosch", "Indesit", "Candy", "Electrolux", "Atlant", "Haier", "Miele"],
  "posudomoechnaya-mashina": ["Bosch", "Siemens", "Samsung", "Electrolux", "Candy", "Hansa", "Miele"],
  "duhovka-plita": ["Bosch", "Hansa", "Gorenje", "Electrolux", "Gefest", "Indesit", "Darina", "Miele"],
  mikrovolnovka: ["Samsung", "LG", "BBK", "Midea", "Supra", "Panasonic"],
  kofemashina: ["Delonghi", "Philips", "Saeco", "Bosch", "Krups", "Jura", "Nivona"],
  televizor: ["Samsung", "LG", "Sony", "Philips", "Xiaomi", "Haier", "BBK"],
  kondicioner: ["Daikin", "Mitsubishi", "LG", "Samsung", "Ballu", "Haier", "Midea", "Fujitsu"],
  pylesos: ["Samsung", "LG", "Bosch", "Philips", "Dyson", "Thomas", "Karcher", "Xiaomi"],
  vodonagrevatel: ["Thermex", "Atlantic", "Electrolux", "Gorenje", "Ariston", "Zanussi", "Haier"],
};

export interface PriceSeed {
  name: string;
  priceMin: number;
  priceMax: number;
  warrantyMonths?: number;
}

export const SYMPTOMS: Record<string, PriceSeed[]> = {
  holodilnik: [
    { name: "Не морозит или слабо морозит", priceMin: 1800, priceMax: 7000 },
    { name: "Совсем не включается", priceMin: 1500, priceMax: 6500 },
    { name: "Течёт вода под холодильником", priceMin: 1200, priceMax: 4000 },
    { name: "Сильно шумит или вибрирует", priceMin: 1500, priceMax: 7000 },
    { name: "Работает без остановки", priceMin: 1800, priceMax: 3500 },
    { name: "Лёд на задней стенке", priceMin: 1500, priceMax: 4000 },
  ],
  "stiralnaya-mashina": [
    { name: "Не сливает воду", priceMin: 1500, priceMax: 4000 },
    { name: "Барабан не вращается", priceMin: 1500, priceMax: 8500 },
    { name: "Гремит и скачет при отжиме", priceMin: 2500, priceMax: 8500 },
    { name: "Не греет воду", priceMin: 2200, priceMax: 3500 },
    { name: "Течёт вода", priceMin: 1500, priceMax: 4500 },
    { name: "Не включается", priceMin: 1500, priceMax: 5000 },
    { name: "Дверца не открывается", priceMin: 1500, priceMax: 3000 },
  ],
  "posudomoechnaya-mashina": [
    { name: "Не сливает воду", priceMin: 1500, priceMax: 4500 },
    { name: "Не моет, остаётся грязь", priceMin: 1500, priceMax: 4000 },
    { name: "Течёт вода", priceMin: 1500, priceMax: 4500 },
    { name: "Не включается", priceMin: 1500, priceMax: 5500 },
    { name: "Не греет воду", priceMin: 2200, priceMax: 4000 },
    { name: "Шумит во время работы", priceMin: 1500, priceMax: 4500 },
  ],
  "duhovka-plita": [
    { name: "Не нагревается духовка", priceMin: 1200, priceMax: 4000 },
    { name: "Не работает конфорка", priceMin: 1000, priceMax: 3500 },
    { name: "Не зажигается газ", priceMin: 1200, priceMax: 2500 },
    { name: "Дверца не закрывается плотно", priceMin: 1500, priceMax: 4000 },
    { name: "Трещина на стекле", priceMin: 3000, priceMax: 6000 },
    { name: "Не работает гриль или конвекция", priceMin: 1500, priceMax: 4000 },
  ],
  mikrovolnovka: [
    { name: "Не греет, но работает", priceMin: 800, priceMax: 4000 },
    { name: "Не включается", priceMin: 800, priceMax: 2500 },
    { name: "Искрит внутри", priceMin: 900, priceMax: 2000 },
    { name: "Шумит или трещит", priceMin: 800, priceMax: 2500 },
    { name: "Не вращается тарелка", priceMin: 900, priceMax: 1500 },
  ],
  kofemashina: [
    { name: "Не подаёт воду", priceMin: 1500, priceMax: 4000 },
    { name: "Плохо пенит молоко", priceMin: 1500, priceMax: 3000 },
    { name: "Течёт вода", priceMin: 1200, priceMax: 3500 },
    { name: "Не включается", priceMin: 1500, priceMax: 4500 },
    { name: "Просит очистку от накипи", priceMin: 2000, priceMax: 3000 },
    { name: "Шумит и не варит кофе", priceMin: 1800, priceMax: 4500 },
  ],
  televizor: [
    { name: "Нет изображения, есть звук", priceMin: 2000, priceMax: 9000 },
    { name: "Половина экрана тёмная", priceMin: 3000, priceMax: 9000 },
    { name: "Не включается", priceMin: 1500, priceMax: 6500 },
    { name: "Полосы на экране", priceMin: 2000, priceMax: 6500 },
    { name: "Нет звука", priceMin: 1500, priceMax: 3500 },
  ],
  kondicioner: [
    { name: "Плохо холодит", priceMin: 1500, priceMax: 6000 },
    { name: "Течёт вода из внутреннего блока", priceMin: 1500, priceMax: 4000 },
    { name: "Не включается", priceMin: 1500, priceMax: 8000 },
    { name: "Обмерзает", priceMin: 2000, priceMax: 5000 },
    { name: "Шумит или вибрирует", priceMin: 1500, priceMax: 4500 },
    { name: "Неприятный запах", priceMin: 2000, priceMax: 3500 },
  ],
  pylesos: [
    { name: "Плохо всасывает", priceMin: 1000, priceMax: 2500 },
    { name: "Не включается", priceMin: 1000, priceMax: 3500 },
    { name: "Шумит и свистит", priceMin: 1000, priceMax: 2500 },
    { name: "Щётка не крутится", priceMin: 1200, priceMax: 2500 },
    { name: "Искрит", priceMin: 1200, priceMax: 2500 },
  ],
  vodonagrevatel: [
    { name: "Не греет воду", priceMin: 1500, priceMax: 4500 },
    { name: "Бьёт током", priceMin: 1500, priceMax: 4500 },
    { name: "Течёт из-под фланца", priceMin: 1500, priceMax: 6000 },
    { name: "Шумит при нагреве", priceMin: 1500, priceMax: 4000 },
    { name: "Вода плохо пахнет", priceMin: 1500, priceMax: 3500 },
  ],
};

export const PRICE_ITEMS: Record<string, PriceSeed[]> = {
  holodilnik: [
    { name: "Диагностика на дому", priceMin: 0, priceMax: 0 },
    { name: "Заправка фреоном", priceMin: 2500, priceMax: 4500 },
    { name: "Замена термостата", priceMin: 1800, priceMax: 3000 },
    { name: "Замена датчика температуры", priceMin: 1500, priceMax: 2500 },
    { name: "Замена уплотнителя двери", priceMin: 2000, priceMax: 4000 },
    { name: "Замена вентилятора", priceMin: 1800, priceMax: 3200 },
    { name: "Ремонт модуля управления", priceMin: 3500, priceMax: 6500 },
    { name: "Замена компрессора", priceMin: 7000, priceMax: 14000, warrantyMonths: 24 },
  ],
  "stiralnaya-mashina": [
    { name: "Диагностика на дому", priceMin: 0, priceMax: 0 },
    { name: "Чистка фильтра и патрубков", priceMin: 1000, priceMax: 1800 },
    { name: "Замена ремня привода", priceMin: 1500, priceMax: 2500 },
    { name: "Замена щёток двигателя", priceMin: 2000, priceMax: 3500 },
    { name: "Замена ТЭНа", priceMin: 2200, priceMax: 3500 },
    { name: "Замена сливного насоса", priceMin: 2500, priceMax: 4000 },
    { name: "Замена манжеты люка", priceMin: 2500, priceMax: 4000 },
    { name: "Замена подшипников", priceMin: 5000, priceMax: 8500, warrantyMonths: 24 },
  ],
  "posudomoechnaya-mashina": [
    { name: "Диагностика на дому", priceMin: 0, priceMax: 0 },
    { name: "Чистка форсунок и фильтров", priceMin: 1500, priceMax: 2200 },
    { name: "Замена разбрызгивателя", priceMin: 1500, priceMax: 2500 },
    { name: "Замена уплотнителя двери", priceMin: 2000, priceMax: 3500 },
    { name: "Замена ТЭНа", priceMin: 2500, priceMax: 4000 },
    { name: "Замена циркуляционного насоса", priceMin: 3500, priceMax: 5500 },
    { name: "Ремонт модуля управления", priceMin: 4000, priceMax: 7000 },
  ],
  "duhovka-plita": [
    { name: "Диагностика на дому", priceMin: 0, priceMax: 0 },
    { name: "Настройка газовой плиты", priceMin: 1200, priceMax: 2000 },
    { name: "Ремонт электророзжига", priceMin: 1500, priceMax: 2500 },
    { name: "Замена уплотнителя дверцы", priceMin: 1500, priceMax: 2500 },
    { name: "Замена термостата", priceMin: 1800, priceMax: 3000 },
    { name: "Замена ТЭНа духовки", priceMin: 2000, priceMax: 3500 },
    { name: "Замена конфорки", priceMin: 1500, priceMax: 3500 },
    { name: "Замена стекла дверцы", priceMin: 3000, priceMax: 5500 },
  ],
  mikrovolnovka: [
    { name: "Диагностика на дому", priceMin: 0, priceMax: 0 },
    { name: "Замена предохранителя", priceMin: 800, priceMax: 1200 },
    { name: "Замена слюдяной пластины", priceMin: 900, priceMax: 1500 },
    { name: "Замена двигателя поворотного стола", priceMin: 1000, priceMax: 1600 },
    { name: "Ремонт панели управления", priceMin: 1500, priceMax: 2500 },
    { name: "Замена магнетрона", priceMin: 2500, priceMax: 4000 },
  ],
  kofemashina: [
    { name: "Диагностика", priceMin: 0, priceMax: 0 },
    { name: "Замена уплотнителей", priceMin: 1500, priceMax: 2500 },
    { name: "Ремонт капучинатора", priceMin: 1500, priceMax: 3000 },
    { name: "Декальцинация (удаление накипи)", priceMin: 2000, priceMax: 3000 },
    { name: "Замена помпы", priceMin: 2500, priceMax: 4000 },
    { name: "Ремонт заварочного блока", priceMin: 3000, priceMax: 5000 },
  ],
  televizor: [
    { name: "Диагностика на дому", priceMin: 0, priceMax: 0 },
    { name: "Замена динамика", priceMin: 1500, priceMax: 2500 },
    { name: "Замена разъёма HDMI / антенны", priceMin: 1500, priceMax: 2500 },
    { name: "Прошивка / обновление ПО", priceMin: 1500, priceMax: 2500 },
    { name: "Ремонт блока питания", priceMin: 2500, priceMax: 4500 },
    { name: "Замена T-con платы", priceMin: 3000, priceMax: 6000 },
    { name: "Замена подсветки LED", priceMin: 4000, priceMax: 9000 },
  ],
  kondicioner: [
    { name: "Диагностика", priceMin: 0, priceMax: 0 },
    { name: "Устранение утечки хладагента", priceMin: 2500, priceMax: 4500 },
    { name: "Заправка фреоном", priceMin: 3000, priceMax: 6000 },
    { name: "Чистка внутреннего и наружного блока", priceMin: 3000, priceMax: 5000 },
    { name: "Замена вентилятора", priceMin: 3000, priceMax: 5000 },
    { name: "Ремонт платы управления", priceMin: 4500, priceMax: 8000 },
    { name: "Замена компрессора", priceMin: 12000, priceMax: 25000, warrantyMonths: 24 },
  ],
  pylesos: [
    { name: "Диагностика", priceMin: 0, priceMax: 0 },
    { name: "Чистка циклонного фильтра", priceMin: 1000, priceMax: 1500 },
    { name: "Замена сетевого шнура", priceMin: 1200, priceMax: 1800 },
    { name: "Замена щёток двигателя", priceMin: 1500, priceMax: 2500 },
    { name: "Ремонт турбощётки", priceMin: 1500, priceMax: 2500 },
    { name: "Замена подшипников двигателя", priceMin: 1500, priceMax: 3000 },
    { name: "Замена аккумулятора (беспроводные)", priceMin: 2500, priceMax: 4500 },
  ],
  vodonagrevatel: [
    { name: "Диагностика", priceMin: 0, priceMax: 0 },
    { name: "Замена магниевого анода", priceMin: 1200, priceMax: 2000 },
    { name: "Замена предохранительного клапана", priceMin: 1200, priceMax: 2000 },
    { name: "Замена термостата", priceMin: 1800, priceMax: 3000 },
    { name: "Замена ТЭНа", priceMin: 2500, priceMax: 4500 },
    { name: "Чистка бака от накипи", priceMin: 2500, priceMax: 4000 },
    { name: "Установка и подключение бойлера", priceMin: 2500, priceMax: 4000 },
  ],
};

export interface ReviewSeed {
  name: string;
  city: string;
  rating: number;
  text: string;
  service?: string;
}

export const REVIEWS: ReviewSeed[] = [
  {
    name: "Анна К.",
    city: "Москва",
    rating: 5,
    service: "holodilnik",
    text: "Холодильник Bosch перестал морозить. Мастер приехал через час после звонка, за 15 минут нашёл причину — утечка фреона. Заправил, работает уже три месяца. Спасибо за оперативность!",
  },
  {
    name: "Дмитрий С.",
    city: "Химки",
    rating: 5,
    service: "stiralnaya-mashina",
    text: "Стиралка LG гремела при отжиме так, что соседи жаловались. Заменили подшипники за два часа, дали гарантию. Итоговая цена совпала с озвученной по телефону.",
  },
  {
    name: "Марина В.",
    city: "Москва",
    rating: 4,
    service: "posudomoechnaya-mashina",
    text: "Ремонтировали посудомойку Electrolux — не сливала воду. Всё сделали быстро и аккуратно. Мастер опоздал минут на двадцать, но предупредил по телефону. В целом довольна.",
  },
  {
    name: "Игорь П.",
    city: "Мытищи",
    rating: 5,
    service: "duhovka-plita",
    text: "В духовке перестал работать нижний нагрев. Мастер Андрей разобрал, показал сгоревший ТЭН и заменил его при мне. Честно и прозрачно, без «навязывания» лишних работ.",
  },
  {
    name: "Ольга М.",
    city: "Москва",
    rating: 5,
    service: "kofemashina",
    text: "Кофемашина Delonghi выдавала ошибку и не варила кофе. В двух сервисах называли цену «после диагностики», а здесь сразу назвали диапазон — и в него уложились. Теперь пью капучино каждый день.",
  },
  {
    name: "Сергей Т.",
    city: "Реутов",
    rating: 5,
    service: "kondicioner",
    text: "Кондиционер перестал холодить перед жарой. Почистили, заправили, всё работает. Мастера вежливые, после работы убрали за собой. Отдельное спасибо за то, что приехали в день обращения.",
  },
  {
    name: "Екатерина Л.",
    city: "Москва",
    rating: 4,
    service: "televizor",
    text: "Телевизор Samsung — погасла половина экрана. Ремонт занял два дня, ждали подсветку. Всё время держали в курсе, потом привезли и повесили телевизор сами.",
  },
  {
    name: "Алексей Н.",
    city: "Балашиха",
    rating: 5,
    service: "vodonagrevatel",
    text: "Водонагреватель Thermex начал бить током. Мастер нашёл пробой ТЭНа, заменил ТЭН и анод за час. Работает тихо, вода горячая. Рекомендую.",
  },
  {
    name: "Наталья Р.",
    city: "Москва",
    rating: 5,
    service: "mikrovolnovka",
    text: "Микроволновка грела через раз и искрила. Оказалось, осыпалась слюдяная пластина. Заменили за 15 минут, взяли как в прайсе. Приятно, когда не накручивают цену на месте.",
  },
];

export const FAQ: { question: string; answer: string }[] = [
  {
    question: "Сколько стоит диагностика?",
    answer:
      "Диагностика бесплатна, если вы решаете продолжить ремонт. Если отказываетесь от ремонта или техника не подлежит восстановлению, выезд и диагностика стоят 500 ₽.",
  },
  {
    question: "Как быстро приезжает мастер?",
    answer:
      "В среднем через 47 минут после заявки в пределах Москвы, в Подмосковье — за 1,5–2 часа. Вы также можете выбрать удобное время визита при оформлении заявки.",
  },
  {
    question: "Какая гарантия на ремонт?",
    answer:
      "От 6 до 12 месяцев на работы и запчасти в зависимости от вида ремонта, на замену компрессоров и подшипников — до 24 месяцев. Гарантийный срок прописывается в квитанции и действует при соблюдении правил эксплуатации.",
  },
  {
    question: "Нужно ли везти технику в сервис?",
    answer:
      "Нет. 92 % поломок мы устраняем на дому: мастера возят с собой инструмент и ходовые запчасти. Если нужен стационарный ремонт, мы сами заберём и привезём технику — бесплатно.",
  },
  {
    question: "Какие запчасти вы используете?",
    answer:
      "Оригинальные или сертифицированные аналоги. Перед заменой мастер называет цену запчасти и получает ваше согласие. Без согласия мы ничего не меняем.",
  },
  {
    question: "Как оплачивается ремонт?",
    answer:
      "После завершения работы и проверки техники — наличными или картой. Вы получаете квитанцию с перечнем работ, запчастей и гарантийным сроком. Предоплата не требуется.",
  },
  {
    question: "Что делать, если техника ещё на гарантии производителя?",
    answer:
      "Если техника моложе гарантийного срока, лучше обратиться в авторизованный сервисный центр — иначе гарантия производителя может быть утрачена. Позвоните нам, и мы подскажем, как поступить в вашей ситуации.",
  },
];

export const PREFERRED_TIMES = [
  "Сегодня, 8:00–12:00",
  "Сегодня, 12:00–17:00",
  "Сегодня, 17:00–22:00",
  "Завтра, 8:00–12:00",
  "Завтра, 12:00–17:00",
  "Завтра, 17:00–22:00",
  "Время не важно",
];

export const BRANDS_MARQUEE = [
  "Samsung",
  "LG",
  "Bosch",
  "Indesit",
  "Electrolux",
  "Hansa",
  "Gorenje",
  "Atlant",
  "Haier",
  "Midea",
  "Daikin",
  "Philips",
  "Delonghi",
  "Thermex",
  "Dyson",
  "Miele",
];
