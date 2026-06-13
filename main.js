const PRODUCTS = [
  // PHONES
  {
    id: 1,
    name: "iPhone 16 Pro Max 256GB",
    brand: "Apple",
    price: 10900000,
    oldPrice: 12000000,
    category: "phones",
    rating: 4.9,
    reviews: 2341,
    badge: "new",
    img: "https://www.dateks.lv/images/pic/2400/2400/097/1808.jpg",
    desc: "Новейший флагман Apple с чипом A18 Pro, камерой 48 МП и экраном ProMotion 120 Гц. Titanium корпус, Action Button, USB-C 3.0.",
  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    price: 12000000,
    oldPrice: 16900000,
    category: "phones",
    rating: 4.8,
    reviews: 1876,
    badge: "hot",
    img: "https://cdn.mtscdn.ru/upload/iblock/fc8/sm_s938_galaxys25ultra_devicepenback_titaniumblack_241107.jpg",
    desc: "Samsung Galaxy S25 Ultra — флагман с S Pen, камерой 200 МП и мощным процессором Snapdragon 8 Elite.",
  },
  {
    id: 3,
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    price: 3299000,
    category: "phones",
    rating: 4.7,
    reviews: 987,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&q=80",
    desc: "Камера Leica, AMOLED 2K экран, 90 Вт зарядка. Профессиональный уровень фотографии.",
  },
  {
    id: 4,
    name: "Google Pixel 9 Pro",
    brand: "Google",
    price: 3799000,
    category: "phones",
    rating: 4.6,
    reviews: 654,
    img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&q=80",
    desc: "Чистый Android с AI-функциями Google Gemini, лучшая ночная съёмка на рынке.",
  },
  {
    id: 5,
    name: "OnePlus 12 Pro",
    brand: "OnePlus",
    price: 2799000,
    oldPrice: 3199000,
    category: "phones",
    rating: 4.5,
    reviews: 432,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&q=80",
    desc: "120 Гц экран, 100 Вт зарядка за 23 минуты. Hasselblad камера нового поколения.",
  },
  {
    id: 6,
    name: "iPhone 15",
    brand: "Apple",
    price: 3199000,
    category: "phones",
    rating: 4.7,
    reviews: 3102,
    img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80",
    desc: "Dynamic Island, USB-C, 48 МП основная камера. Надёжный выбор для ценителей Apple.",
  },
  {
    id: 7,
    name: "Samsung Galaxy A55 5G",
    brand: "Samsung",
    price: 1499000,
    oldPrice: 1699000,
    category: "phones",
    rating: 4.4,
    reviews: 876,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",
    desc: "Доступный смартфон среднего класса с AMOLED экраном и 50 МП камерой.",
  },
  {
    id: 8,
    name: "Xiaomi Redmi Note 13 Pro",
    brand: "Xiaomi",
    price: 999000,
    category: "phones",
    rating: 4.3,
    reviews: 1234,
    img: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&q=80",
    desc: "200 МП камера, 5000 мАч, AMOLED 120 Гц. Лучший выбор в бюджетном сегменте.",
  },
  {
    id: 9,
    name: "Huawei Pura 70 Ultra",
    brand: "Huawei",
    price: 3899000,
    category: "phones",
    rating: 4.5,
    reviews: 234,
    img: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=400&q=80",
    desc: "Переменная диафрагма, перескопический объектив 5x, IPS/OLED дисплей.",
  },
  {
    id: 10,
    name: "Sony Xperia 1 VI",
    brand: "Sony",
    price: 3599000,
    oldPrice: 3999000,
    category: "phones",
    rating: 4.4,
    reviews: 312,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=400&q=80",
    desc: "4K OLED экран, Zeiss оптика, профессиональные видеовозможности.",
  },

  // TABLETS
  {
    id: 11,
    name: 'iPad Pro M4 13"',
    brand: "Apple",
    price: 5999000,
    category: "tablets",
    rating: 4.9,
    reviews: 876,
    badge: "new",
    img: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=400&q=80",
    desc: "Тончайший планшет Apple с чипом M4, OLED экраном и поддержкой Apple Pencil Pro.",
  },
  {
    id: 12,
    name: "Samsung Galaxy Tab S9 Ultra",
    brand: "Samsung",
    price: 4499000,
    oldPrice: 4999000,
    category: "tablets",
    rating: 4.8,
    reviews: 543,
    badge: "hot",
    img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80",
    desc: '14.6" AMOLED экран, S Pen в комплекте, идеален для творчества и работы.',
  },
  {
    id: 13,
    name: "iPad Air M2",
    brand: "Apple",
    price: 3299000,
    category: "tablets",
    rating: 4.7,
    reviews: 654,
    img: "https://images.unsplash.com/photo-1589739900266-43b2843f4c12?w=400&q=80",
    desc: "Мощный и компактный планшет для учёбы и работы на чипе Apple M2.",
  },
  {
    id: 14,
    name: "Xiaomi Pad 6 Pro",
    brand: "Xiaomi",
    price: 1799000,
    oldPrice: 1999000,
    category: "tablets",
    rating: 4.5,
    reviews: 321,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&q=80",
    desc: "144 Гц экран, Snapdragon 8+ Gen 1, 8600 мАч аккумулятор.",
  },

  // LAPTOPS
  {
    id: 15,
    name: 'MacBook Air 15" M3',
    brand: "Apple",
    price: 8999000,
    category: "laptops",
    rating: 4.9,
    reviews: 1234,
    badge: "new",
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",
    desc: "18 часов автономной работы, Liquid Retina дисплей, молчаливая работа без вентилятора.",
  },
  {
    id: 16,
    name: 'MacBook Pro 14" M3 Pro',
    brand: "Apple",
    price: 12999000,
    oldPrice: 13999000,
    category: "laptops",
    rating: 5.0,
    reviews: 876,
    badge: "hot",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
    desc: "ProMotion 120 Гц, Mini-LED, профессиональная производительность для творцов.",
  },
  {
    id: 17,
    name: "Dell XPS 15 OLED",
    brand: "Dell",
    price: 7999000,
    category: "laptops",
    rating: 4.7,
    reviews: 432,
    img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
    desc: "OLED экран 3.5K, Intel Core i7, NVIDIA RTX 4060, 32 ГБ RAM.",
  },
  {
    id: 18,
    name: "Lenovo ThinkPad X1 Carbon",
    brand: "Lenovo",
    price: 6499000,
    oldPrice: 7299000,
    category: "laptops",
    rating: 4.6,
    reviews: 654,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80",
    desc: "Бизнес-ноутбук с военной сертификацией, 20 часов работы, сверхлёгкий корпус.",
  },
  {
    id: 19,
    name: "ASUS ROG Zephyrus G16",
    brand: "ASUS",
    price: 9499000,
    category: "laptops",
    rating: 4.8,
    reviews: 321,
    img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&q=80",
    desc: "240 Гц OLED, RTX 4070, AMD Ryzen 9 — максимальная игровая мощь в тонком корпусе.",
  },
  {
    id: 20,
    name: "HP Spectre x360 14",
    brand: "HP",
    price: 5999000,
    oldPrice: 6499000,
    category: "laptops",
    rating: 4.5,
    reviews: 234,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&q=80",
    desc: "2-в-1 трансформер, OLED тачскрин, Intel Core Ultra 7, 2 ТБ SSD.",
  },

  // TVs
  {
    id: 21,
    name: 'Samsung QN900D Neo QLED 8K 75"',
    brand: "Samsung",
    price: 15999000,
    category: "tvs",
    rating: 4.9,
    reviews: 234,
    badge: "new",
    img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=400&q=80",
    desc: "8K разрешение, Neural Quantum Processor 8K, Dolby Atmos, беспроводной Sound Connect.",
  },
  {
    id: 22,
    name: 'LG C4 OLED 65"',
    brand: "LG",
    price: 7999000,
    oldPrice: 8999000,
    category: "tvs",
    rating: 4.8,
    reviews: 543,
    badge: "hot",
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
    desc: "OLED evo панель, α9 AI Processor, идеален для кино и игр (0.1 мс задержка).",
  },
  {
    id: 23,
    name: 'Sony Bravia XR A95L OLED 55"',
    brand: "Sony",
    price: 6499000,
    category: "tvs",
    rating: 4.7,
    reviews: 321,
    img: "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=400&q=80",
    desc: "QD-OLED технология, XR Triluminos Pro, Google TV, Dolby Vision & Atmos.",
  },
  {
    id: 24,
    name: 'Xiaomi TV S Pro 85" Mini-LED',
    brand: "Xiaomi",
    price: 4999000,
    oldPrice: 5499000,
    category: "tvs",
    rating: 4.5,
    reviews: 187,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1571415060716-baff5ea4b8f3?w=400&q=80",
    desc: "4K Mini-LED, 1000 зон подсветки, 120 Гц, Dolby Vision, отличное соотношение цена/качество.",
  },

  // APPLIANCES
  {
    id: 25,
    name: "Dyson V15 Detect Absolute",
    brand: "Dyson",
    price: 2999000,
    oldPrice: 3499000,
    category: "appliances",
    rating: 4.8,
    reviews: 876,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    desc: "Лазерное обнаружение пыли, HEPA-фильтрация, 60 мин автономии, идеален для аллергиков.",
  },
  {
    id: 26,
    name: "Samsung Bespoke French Door холодильник",
    brand: "Samsung",
    price: 5999000,
    category: "appliances",
    rating: 4.7,
    reviews: 234,
    img: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&q=80",
    desc: "AI Energy Mode, Family Hub дисплей, No Frost, объём 560 л, современный дизайн.",
  },
  {
    id: 27,
    name: "Bosch WGB256A40 стиральная машина",
    brand: "Bosch",
    price: 2499000,
    oldPrice: 2799000,
    category: "appliances",
    rating: 4.6,
    reviews: 543,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&q=80",
    desc: "9 кг, 1600 об/мин, инвертор, класс A, AntiStain, EcoSilence Drive.",
  },
  {
    id: 28,
    name: "Xiaomi Smart Air Fryer 6.5L",
    brand: "Xiaomi",
    price: 699000,
    oldPrice: 899000,
    category: "appliances",
    rating: 4.4,
    reviews: 1234,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    desc: "Без масла, управление с телефона, 6.5 л, 100+ рецептов, 360° горячий воздух.",
  },
  {
    id: 29,
    name: "Nespresso Vertuo Next",
    brand: "Nespresso",
    price: 899000,
    category: "appliances",
    rating: 4.5,
    reviews: 654,
    img: "https://ir.ozone.ru/s3/multimedia-u/6058291878.jpg",
    desc: "5 размеров кофе, центрифужное заваривание, Wi-Fi, 17 секунд до первой чашки.",
  },
  {
    id: 30,
    name: "Philips Airfryer XXL HD9860",
    brand: "Philips",
    price: 1299000,
    oldPrice: 1499000,
    category: "appliances",
    rating: 4.6,
    reviews: 432,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&q=80",
    desc: "7.3 л, Fat Removal Technology, Smart Sensing, приложение NutriU.",
  },

  // FURNITURE
  {
    id: 31,
    name: "IKEA SÖDERHAMN диван 3-местный",
    brand: "IKEA",
    price: 3499000,
    oldPrice: 3999000,
    category: "furniture",
    rating: 4.6,
    reviews: 432,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
    desc: "Скандинавский дизайн, съёмные чехлы, низкий профиль, 6 цветов ткани в наличии.",
  },
  {
    id: 32,
    name: "Кровать King Size с подъёмным механизмом",
    brand: "Ashley",
    price: 4999000,
    category: "furniture",
    rating: 4.7,
    reviews: 234,
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&q=80",
    desc: "Ортопедическое основание 160х200, мягкое изголовье, встроенное освещение, ящики.",
  },
  {
    id: 33,
    name: "Компьютерный стол L-образный",
    brand: "Flexispot",
    price: 1899000,
    oldPrice: 2199000,
    category: "furniture",
    rating: 4.5,
    reviews: 543,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
    desc: "Регулируемая высота 72-120 см, карбоновое покрытие, кабель-менеджмент, 200 кг нагрузка.",
  },
  {
    id: 34,
    name: "Herman Miller Aeron кресло",
    brand: "Herman Miller",
    price: 5499000,
    category: "furniture",
    rating: 4.9,
    reviews: 321,
    badge: "hot",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",
    desc: "Эргономичное офисное кресло, регулировка 12 параметров, алюминиевая рама, 12-летняя гарантия.",
  },
  {
    id: 35,
    name: "Стеллаж IKEA KALLAX 4x4",
    brand: "IKEA",
    price: 999000,
    oldPrice: 1199000,
    category: "furniture",
    rating: 4.4,
    reviews: 876,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&q=80",
    desc: "16 отсеков, мультифункциональный, можно использовать горизонтально и вертикально.",
  },

  // AUDIO
  {
    id: 36,
    name: "AirPods Pro 2 (USB-C)",
    brand: "Apple",
    price: 1999000,
    oldPrice: 2199000,
    category: "audio",
    rating: 4.8,
    reviews: 3456,
    badge: "hot",
    img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=80",
    desc: "Adaptive Audio, Transparency mode 2.0, Personalised Spatial Audio, IP54.",
  },
  {
    id: 37,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    price: 1799000,
    category: "audio",
    rating: 4.8,
    reviews: 2134,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    desc: "Лучший ANC на рынке, 30 часов, LDAC, многоточечное подключение, Auto NC Optimizer.",
  },
  {
    id: 38,
    name: "Sonos Arc Ultra",
    brand: "Sonos",
    price: 3499000,
    category: "audio",
    rating: 4.7,
    reviews: 432,
    badge: "new",
    img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&q=80",
    desc: "Dolby Atmos саундбар, 14 динамиков, голосовой ассистент, Trueplay настройка.",
  },
  {
    id: 39,
    name: "JBL Charge 5 Wi-Fi",
    brand: "JBL",
    price: 899000,
    oldPrice: 999000,
    category: "audio",
    rating: 4.6,
    reviews: 1234,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",
    desc: "360° звук, IPX7, 20 часов, Power Bank функция, Multi-Speaker режим.",
  },
  {
    id: 40,
    name: "Bose QuietComfort 45",
    brand: "Bose",
    price: 1599000,
    oldPrice: 1799000,
    category: "audio",
    rating: 4.7,
    reviews: 876,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80",
    desc: "Легендарные наушники с ANC, 24 часа работы, мягкие амбушюры, режим Aware.",
  },

  // CAMERAS
  {
    id: 41,
    name: "Sony Alpha A7R V",
    brand: "Sony",
    price: 12999000,
    category: "cameras",
    rating: 4.9,
    reviews: 321,
    badge: "new",
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80",
    desc: "61 МП BSI CMOS, AI-автофокус, 8-осевая стабилизация, 8K RAW через HDMI.",
  },
  {
    id: 42,
    name: "Canon EOS R8 Kit",
    brand: "Canon",
    price: 4999000,
    oldPrice: 5499000,
    category: "cameras",
    rating: 4.7,
    reviews: 432,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80",
    desc: "24.2 МП, полный кадр, Dual Pixel CMOS AF II, 6K видео, компактный корпус.",
  },
  {
    id: 43,
    name: "GoPro Hero 13 Black",
    brand: "GoPro",
    price: 1899000,
    category: "cameras",
    rating: 4.6,
    reviews: 654,
    img: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&q=80",
    desc: "5.3K 60fps, HDR видео, HyperSmooth 6.0, магнитные крепления, 4K 120fps.",
  },
  {
    id: 44,
    name: "DJI Osmo Pocket 3",
    brand: "DJI",
    price: 1499000,
    oldPrice: 1699000,
    category: "cameras",
    rating: 4.7,
    reviews: 321,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=400&q=80",
    desc: '1" CMOS, 4K 120fps, ActiveTrack 6.0, интеллектуальный стедикам для влогов.',
  },

  // GAMING
  {
    id: 45,
    name: "PlayStation 5 Pro",
    brand: "Sony",
    price: 5999000,
    category: "gaming",
    rating: 4.9,
    reviews: 2341,
    badge: "hot",
    img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&q=80",
    desc: "PlayStation Spectral Super Resolution, 60 fps Ray Tracing, 8K поддержка, 2 ТБ SSD.",
  },
  {
    id: 46,
    name: "Xbox Series X",
    brand: "Microsoft",
    price: 4999000,
    oldPrice: 5499000,
    category: "gaming",
    rating: 4.8,
    reviews: 1234,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=400&q=80",
    desc: "12 TFLOPS, Quick Resume, 4K 120fps, Xbox Game Pass Ultimate, 1 ТБ SSD.",
  },
  {
    id: 47,
    name: "Nintendo Switch 2",
    brand: "Nintendo",
    price: 2999000,
    category: "gaming",
    rating: 4.7,
    reviews: 876,
    badge: "new",
    img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&q=80",
    desc: "Улучшенный дисплей 1080p, 4K в доке, мышиный контроль Joy-Con, обратная совместимость.",
  },
  {
    id: 48,
    name: "Razer DeathAdder V3 Pro",
    brand: "Razer",
    price: 799000,
    oldPrice: 899000,
    category: "gaming",
    rating: 4.6,
    reviews: 543,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&q=80",
    desc: "Сенсор Focus Pro 30K, 90 часов без зарядки, Razer HyperSpeed, 5 кнопок.",
  },

  // ACCESSORIES
  {
    id: 49,
    name: "Apple Watch Ultra 3",
    brand: "Apple",
    price: 3499000,
    category: "accessories",
    rating: 4.8,
    reviews: 654,
    badge: "new",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    desc: "Titanium корпус, 3000 нит яркость, новый S10 чип, двойной дисплей.",
  },
  {
    id: 50,
    name: "Samsung Galaxy Watch 7",
    brand: "Samsung",
    price: 1299000,
    oldPrice: 1499000,
    category: "accessories",
    rating: 4.6,
    reviews: 432,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80",
    desc: "BioActive сенсор нового поколения, AI Health Coach, Wear OS 5, 5 дней работы.",
  },
  {
    id: 51,
    name: "Logitech MX Master 3S",
    brand: "Logitech",
    price: 699000,
    category: "accessories",
    rating: 4.7,
    reviews: 1234,
    img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&q=80",
    desc: "8000 DPI, тихие клики, MagSpeed колесо, 70 дней от зарядки, 3 устройства.",
  },
  {
    id: 52,
    name: "Anker 200W GaN зарядное устройство",
    brand: "Anker",
    price: 499000,
    oldPrice: 599000,
    category: "accessories",
    rating: 4.5,
    reviews: 876,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
    desc: "6 портов, 200 Вт суммарно, IQ 4 технология, защита от перегрева.",
  },

  // SMART HOME
  {
    id: 53,
    name: "Amazon Echo Show 15",
    brand: "Amazon",
    price: 1299000,
    category: "smart",
    rating: 4.5,
    reviews: 543,
    img: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=400&q=80",
    desc: '15.6" смарт-дисплей, Alexa, Fire TV, управление умным домом.',
  },
  {
    id: 54,
    name: "Philips Hue Starter Kit",
    brand: "Philips",
    price: 899000,
    oldPrice: 999000,
    category: "smart",
    rating: 4.6,
    reviews: 321,
    badge: "sale",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    desc: "4 лампочки E27, Bridge, 16 миллионов цветов, голосовое управление, сцены.",
  },
  {
    id: 55,
    name: "Xiaomi Robot Vacuum X20 Pro",
    brand: "Xiaomi",
    price: 1999000,
    category: "smart",
    rating: 4.7,
    reviews: 432,
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    desc: "LDS лидар, 7000 Па всасывание, самоопустошение, 5200 мАч, карта 3D.",
  },
  {
    id: 56,
    name: "Ring Video Doorbell Pro 2",
    brand: "Ring",
    price: 799000,
    category: "smart",
    rating: 4.4,
    reviews: 234,
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    desc: "3D обнаружение движения, 1536p, Bird's Eye View, двусторонняя связь.",
  },
];

const CATEGORIES = [
  { id: "phones", name: "Смартфоны", icon: "📱", count: 10 },
  { id: "tablets", name: "Планшеты", icon: "📟", count: 4 },
  { id: "laptops", name: "Ноутбуки", icon: "💻", count: 6 },
  { id: "tvs", name: "Телевизоры", icon: "📺", count: 4 },
  { id: "appliances", name: "Бытовая техника", icon: "🏠", count: 6 },
  { id: "furniture", name: "Мебель", icon: "🛋️", count: 5 },
  { id: "audio", name: "Аудио", icon: "🎧", count: 5 },
  { id: "cameras", name: "Фото и видео", icon: "📷", count: 4 },
  { id: "gaming", name: "Игры", icon: "🎮", count: 4 },
  { id: "accessories", name: "Аксессуары", icon: "⌚", count: 4 },
  { id: "smart", name: "Умный дом", icon: "🏡", count: 4 },
];

const REVIEWS = [
  {
    name: "Алишер Каримов",
    avatar: "А",
    color: "#6c63ff",
    rating: 5,
    date: "12 мая 2025",
    text: "Отличный сервис! Заказал iPhone 16 Pro, доставили на следующий день. Телефон оригинальный, полная комплектация.",
    product: "iPhone 16 Pro Max",
  },
  {
    name: "Мадина Юсупова",
    avatar: "М",
    color: "#ff6584",
    rating: 5,
    date: "8 мая 2025",
    text: "Купила робот-пылесос Xiaomi. Работает безупречно, карту квартиры построил за 15 минут. Рекомендую!",
    product: "Xiaomi Robot Vacuum X20 Pro",
  },
  {
    name: "Жамшид Рахимов",
    avatar: "Ж",
    color: "#43e97b",
    rating: 4,
    date: "3 мая 2025",
    text: "MacBook Pro получил быстро, упаковка отличная. Цена немного выше других магазинов, но зато гарантия и оригинал.",
    product: 'MacBook Pro 14" M3 Pro',
  },
  {
    name: "Нилуфар Исмаилова",
    avatar: "Н",
    color: "#f59e0b",
    rating: 5,
    date: "28 апр 2025",
    text: "Диван SÖDERHAMN — просто мечта! Привезли, собрали, увезли мусор. Очень доволен покупкой!",
    product: "IKEA SÖDERHAMN диван",
  },
  {
    name: "Баходир Ташматов",
    avatar: "Б",
    color: "#ec4899",
    rating: 5,
    date: "25 апр 2025",
    text: "AirPods Pro звучат невероятно, шумодав на высшем уровне. Быстро прислали, дали чек с гарантией.",
    product: "AirPods Pro 2",
  },
  {
    name: "Зарина Хасанова",
    avatar: "З",
    color: "#14b8a6",
    rating: 4,
    date: "20 апр 2025",
    text: "Samsung OLED телевизор — картинка как в кино. Настройка заняла час, всё интуитивно понятно.",
    product: 'LG C4 OLED 65"',
  },
];

// ==================== STATE ====================
let cart = JSON.parse(localStorage.getItem("tm_cart") || "[]");
let favorites = JSON.parse(localStorage.getItem("tm_favs") || "[]");
let currentCategory = "all";
let currentTab = "all";
let visibleCount = 16;
let sortBy = "default";
let currentUser = null;

// ==================== REGISTRATION ====================
function handleRegister() {
  const name = document.getElementById("reg-name").value.trim();
  const surname = document.getElementById("reg-surname").value.trim();
  let valid = true;
  document.getElementById("reg-name").classList.remove("error");
  document.getElementById("reg-surname").classList.remove("error");
  document.getElementById("err-name").style.display = "none";
  document.getElementById("err-surname").style.display = "none";

  if (!name) {
    document.getElementById("reg-name").classList.add("error");
    document.getElementById("err-name").style.display = "block";
    valid = false;
  }
  if (!surname) {
    document.getElementById("reg-surname").classList.add("error");
    document.getElementById("err-surname").style.display = "block";
    valid = false;
  }
  if (!valid) return;

  // progress animation
  const progress = document.getElementById("reg-progress");
  progress.style.width = "100%";
  const btn = document.getElementById("reg-btn");
  btn.textContent = "⏳ Загрузка...";
  btn.disabled = true;

  setTimeout(() => {
    currentUser = { name, surname };
    document.getElementById("user-avatar-nav").textContent =
      name[0].toUpperCase();
    document.getElementById("reg-overlay").style.transition = "opacity 0.5s";
    document.getElementById("reg-overlay").style.opacity = "0";
    setTimeout(() => {
      document.getElementById("reg-overlay").style.display = "none";
      document.getElementById("main-site").style.display = "block";
      initSite();
      animateStats();
      showToast(`Добро пожаловать, ${name}! 🎉`, "success");
    }, 500);
  }, 1200);
}

// Ripple effect on button
document.getElementById("reg-btn").addEventListener("click", function (e) {
  const rect = this.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "btn-ripple";
  const size = Math.max(rect.width, rect.height);
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
  this.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

// Progress bar on input
["reg-name", "reg-surname"].forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    const n = document.getElementById("reg-name").value.trim();
    const s = document.getElementById("reg-surname").value.trim();
    const pct = ((n ? 1 : 0) + (s ? 1 : 0)) * 50;
    document.getElementById("reg-progress").style.width = pct + "%";
  });
});

// Enter key
document.addEventListener("keydown", (e) => {
  if (
    e.key === "Enter" &&
    document.getElementById("reg-overlay").style.display !== "none"
  ) {
    handleRegister();
  }
});

// ==================== INIT ====================
function initSite() {
  renderCategories();
  renderFlashSale();
  renderProducts();
  renderReviews();
  updateCartBadge();
  startCountdown();
  initScrollEffects();
}

function renderCategories() {
  const grid = document.getElementById("categories-grid");
  grid.innerHTML = CATEGORIES.map(
    (c) => `
    <div class="cat-card" onclick="filterCategory('${c.id}')">
      <span class="cat-card-icon">${c.icon}</span>
      <div class="cat-card-name">${c.name}</div>
      <div class="cat-card-count">${c.count} товаров</div>
    </div>
  `,
  ).join("");
}

function renderFlashSale() {
  const saleProducts = PRODUCTS.filter(
    (p) => p.badge === "sale" || p.oldPrice,
  ).slice(0, 8);
  const grid = document.getElementById("flash-sale-grid");
  grid.innerHTML = saleProducts.map((p) => renderProductCard(p)).join("");
}

function getFilteredProducts() {
  let prods =
    currentCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === currentCategory);
  if (currentTab === "new") prods = prods.filter((p) => p.badge === "new");
  else if (currentTab === "sale")
    prods = prods.filter((p) => p.badge === "sale" || p.oldPrice);
  else if (currentTab === "popular")
    prods = prods.filter((p) => p.reviews > 500);

  if (sortBy === "price-asc") prods.sort((a, b) => a.price - b.price);
  else if (sortBy === "price-desc") prods.sort((a, b) => b.price - a.price);
  else if (sortBy === "rating") prods.sort((a, b) => b.rating - a.rating);
  else if (sortBy === "name")
    prods.sort((a, b) => a.name.localeCompare(b.name));

  return prods;
}

function renderProducts() {
  const prods = getFilteredProducts();
  const visible = prods.slice(0, visibleCount);
  const grid = document.getElementById("products-grid");
  grid.innerHTML = visible.map((p) => renderProductCard(p)).join("");

  if (prods.length > visibleCount) {
    document.getElementById("load-more-area").style.display = "block";
  } else {
    document.getElementById("load-more-area").style.display = "none";
  }

  // Animate cards in
  Array.from(grid.children).forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    setTimeout(() => {
      card.style.transition = "opacity 0.4s, transform 0.4s";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, i * 40);
  });
}

function renderProductCard(p) {
  const isFav = favorites.includes(p.id);
  const discount = p.oldPrice
    ? Math.round((1 - p.price / p.oldPrice) * 100)
    : 0;
  return `
    <div class="product-card" onclick="openProduct(${p.id})">
      <div class="product-card-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&q=80'">
        ${p.badge ? `<div class="product-badge ${p.badge}">${p.badge === "new" ? "NEW" : p.badge === "hot" ? "ХИТ" : "СКИДКА"}</div>` : ""}
        <button class="product-card-fav ${isFav ? "active" : ""}" onclick="toggleFav(event,${p.id})">${isFav ? "❤️" : "🤍"}</button>
      </div>
      <div class="product-card-info">
        <div class="product-card-brand">${p.brand}</div>
        <div class="product-card-name">${p.name}</div>
        <div class="product-card-rating">
          <span class="stars">${"★".repeat(Math.round(p.rating))}${"☆".repeat(5 - Math.round(p.rating))}</span>
          <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-card-price">
          <span class="price-current">${p.price.toLocaleString()} сум</span>
          ${p.oldPrice ? `<span class="price-old">${p.oldPrice.toLocaleString()}</span><span class="price-discount">-${discount}%</span>` : ""}
        </div>
        <button class="product-card-btn" onclick="addToCart(event,${p.id})">В корзину</button>
      </div>
    </div>`;
}

function renderReviews() {
  const grid = document.getElementById("reviews-grid");
  grid.innerHTML = REVIEWS.map(
    (r) => `
    <div class="review-card">
      <div class="review-header">
        <div class="review-avatar" style="background:${r.color}20;color:${r.color}">${r.avatar}</div>
        <div><div class="review-name">${r.name}</div><div class="review-date">${r.date}</div></div>
      </div>
      <div class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
      <div class="review-text">${r.text}</div>
      <div class="review-product">📦 ${r.product}</div>
    </div>`,
  ).join("");
}

// ==================== FILTERS & SORT ====================
function filterCategory(cat) {
  currentCategory = cat;
  visibleCount = 16;
  const titles = {
    all: "Все товары",
    phones: "Смартфоны",
    tablets: "Планшеты",
    laptops: "Ноутбуки",
    tvs: "Телевизоры",
    appliances: "Бытовая техника",
    furniture: "Мебель",
    audio: "Аудио",
    cameras: "Фото и видео",
    gaming: "Игры",
    accessories: "Аксессуары",
    smart: "Умный дом",
  };
  document.getElementById("products-title").innerHTML =
    `<span>${titles[cat] || cat}</span>`;
  renderProducts();
  document
    .getElementById("products-section")
    .scrollIntoView({ behavior: "smooth", block: "start" });
}

function setActiveCat(el) {
  document
    .querySelectorAll(".cat-nav-item")
    .forEach((i) => i.classList.remove("active"));
  el.classList.add("active");
}

function setTab(el, tab) {
  currentTab = tab;
  visibleCount = 16;
  document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  renderProducts();
}

function sortProducts() {
  sortBy = document.getElementById("sort-select").value;
  renderProducts();
}

function loadMore() {
  visibleCount += 8;
  renderProducts();
}

// ==================== CART ====================
function addToCart(e, id) {
  e.stopPropagation();
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...prod, qty: 1 });
  saveCart();
  updateCartBadge();
  showToast(`🛒 ${prod.name} добавлен в корзину`, "success");
  // Animate button
  event.target.textContent = "✓ Добавлено";
  event.target.style.background = "var(--accent3)";
  event.target.style.color = "#000";
  setTimeout(() => {
    event.target.textContent = "В корзину";
    event.target.style.background = "";
    event.target.style.color = "";
  }, 1500);
}

function saveCart() {
  localStorage.setItem("tm_cart", JSON.stringify(cart));
}

function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById("cart-badge");
  if (total > 0) {
    badge.style.display = "flex";
    badge.textContent = total;
  } else {
    badge.style.display = "none";
  }
  document.getElementById("cart-count-badge").textContent =
    total > 0 ? `(${total})` : "";
  renderCartItems();
}

function renderCartItems() {
  const list = document.getElementById("cart-items-list");
  if (cart.length === 0) {
    list.innerHTML =
      '<div style="text-align:center;padding:40px;color:var(--text2)"><div style="font-size:48px;margin-bottom:16px">🛒</div><div>Корзина пуста</div></div>';
    document.getElementById("cart-total").textContent = "0 сум";
    return;
  }
  list.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${item.img}" alt="" onerror="this.style.display='none'"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${(item.price * item.qty).toLocaleString()} сум</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          <button onclick="removeFromCart(${item.id})" style="background:none;border:none;color:var(--text3);cursor:pointer;font-size:16px;margin-left:4px">🗑️</button>
        </div>
      </div>
    </div>`,
    )
    .join("");
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById("cart-total").textContent =
    total.toLocaleString() + " сум";
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
  saveCart();
  updateCartBadge();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  saveCart();
  updateCartBadge();
  showToast("Товар удалён из корзины", "info");
}

function openCart() {
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-overlay").classList.add("open");
}
function closeCart() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("cart-overlay").classList.remove("open");
}

function checkout() {
  if (cart.length === 0) {
    showToast("Добавьте товары в корзину", "error");
    return;
  }
  showToast("🎉 Заказ оформлен! Спасибо за покупку!", "success");
  cart = [];
  saveCart();
  updateCartBadge();
  closeCart();
}

// ==================== FAVORITES ====================
function toggleFav(e, id) {
  e.stopPropagation();
  if (favorites.includes(id)) {
    favorites = favorites.filter((f) => f !== id);
    showToast("Убрано из избранного", "info");
  } else {
    favorites.push(id);
    showToast("❤️ Добавлено в избранное", "success");
  }
  localStorage.setItem("tm_favs", JSON.stringify(favorites));
  renderProducts();
}

// ==================== PRODUCT MODAL ====================
function openProduct(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("modal-img").src = p.img;
  document.getElementById("modal-brand").textContent = p.brand;
  document.getElementById("modal-name").textContent = p.name;
  document.getElementById("modal-price").textContent =
    p.price.toLocaleString() + " сум";
  document.getElementById("modal-desc").textContent = p.desc;
  document.getElementById("modal-stars").innerHTML =
    `<span style="color:#f59e0b">${"★".repeat(Math.round(p.rating))}</span><span style="color:var(--text3)">${"☆".repeat(5 - Math.round(p.rating))}</span><span style="font-size:13px;color:var(--text2);margin-left:6px">${p.rating} (${p.reviews.toLocaleString()} отзывов)</span>`;
  document.getElementById("modal-add-btn").onclick = () => {
    addToCartDirect(p);
    closeModal();
  };
  document.getElementById("product-modal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function addToCartDirect(prod) {
  const existing = cart.find((c) => c.id === prod.id);
  if (existing) existing.qty++;
  else cart.push({ ...prod, qty: 1 });
  saveCart();
  updateCartBadge();
  showToast(`🛒 ${prod.name} добавлен в корзину`, "success");
}

function closeModal() {
  document.getElementById("product-modal").classList.remove("open");
  document.body.style.overflow = "";
}
document.getElementById("product-modal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("product-modal")) closeModal();
});

// ==================== SEARCH ====================
function liveSearch() {
  const q = document.getElementById("search-input").value.toLowerCase().trim();
  const res = document.getElementById("search-results");
  if (!q) {
    res.style.display = "none";
    return;
  }
  const matches = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q),
  ).slice(0, 6);
  if (!matches.length) {
    res.style.display = "none";
    return;
  }
  res.style.display = "block";
  res.innerHTML = matches
    .map(
      (p) => `
    <div class="nav-search-result-item" onclick="openProduct(${p.id})">
      <img src="${p.img}" style="width:36px;height:36px;border-radius:6px;object-fit:cover" onerror="this.style.display='none'">
      <div>
        <div style="font-weight:600">${p.name}</div>
        <div style="font-size:12px;color:var(--text3)">${p.price.toLocaleString()} сум</div>
      </div>
    </div>`,
    )
    .join("");
}

function hideSearch() {
  document.getElementById("search-results").style.display = "none";
}

// ==================== TOAST ====================
function showToast(msg, type = "info") {
  const container = document.getElementById("toast-container");
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  const icons = { success: "✅", error: "❌", info: "ℹ️" };
  t.innerHTML = `<span class="toast-icon">${icons[type] || "ℹ️"}</span><span>${msg}</span>`;
  container.appendChild(t);
  setTimeout(() => {
    t.style.transition = "opacity 0.3s";
    t.style.opacity = "0";
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

// ==================== COUNTDOWN ====================
function startCountdown() {
  const endTime = Date.now() + 8 * 3600000 + 23 * 60000 + 45000;
  function update() {
    const left = Math.max(0, endTime - Date.now());
    const h = Math.floor(left / 3600000);
    const m = Math.floor((left % 3600000) / 60000);
    const s = Math.floor((left % 60000) / 1000);
    document.getElementById("cd-hours").textContent = String(h).padStart(
      2,
      "0",
    );
    document.getElementById("cd-mins").textContent = String(m).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(s).padStart(2, "0");
  }
  update();
  setInterval(update, 1000);
}

// ==================== STATS ANIMATION ====================
function animateStats() {
  const targets = [
    { id: "stat-products", end: 56000, suffix: "" },
    { id: "stat-brands", end: 120, suffix: "+" },
    { id: "stat-customers", end: 180000, suffix: "+" },
    { id: "stat-reviews", end: 95000, suffix: "+" },
  ];
  targets.forEach((t) => {
    let current = 0;
    const step = t.end / 80;
    const interval = setInterval(() => {
      current = Math.min(current + step, t.end);
      document.getElementById(t.id).textContent =
        Math.floor(current).toLocaleString() + t.suffix;
      if (current >= t.end) clearInterval(interval);
    }, 20);
  });
}

// ==================== SCROLL EFFECTS ====================
function initScrollEffects() {
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y > 100) {
      document.getElementById("navbar").classList.add("scrolled");
      document.getElementById("back-to-top").classList.add("visible");
    } else {
      document.getElementById("navbar").classList.remove("scrolled");
      document.getElementById("back-to-top").classList.remove("visible");
    }
  });

  // Intersection observer for fade-in
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.opacity = "1";
          e.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(".feature-card, .review-card, .cat-card")
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.5s, transform 0.5s";
      observer.observe(el);
    });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==================== MOBILE MENU ====================
function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  const ham = document.getElementById("hamburger");
  menu.classList.toggle("open");
  ham.classList.toggle("open");
  const spans = ham.querySelectorAll("span");
  if (menu.classList.contains("open")) {
    spans[0].style.transform = "rotate(45deg) translateY(7px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translateY(-7px)";
  } else {
    spans.forEach((s) => {
      s.style.transform = "";
      s.style.opacity = "";
    });
  }
}
function closeMobileMenu() {
  document.getElementById("mobile-menu").classList.remove("open");
  const ham = document.getElementById("hamburger");
  ham.querySelectorAll("span").forEach((s) => {
    s.style.transform = "";
    s.style.opacity = "";
  });
}

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeCart();
    closeMobileMenu();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    document.getElementById("search-input")?.focus();
  }
});

// ==================== MARQUEE DUPLICATION ====================
const track = document.getElementById("marquee-track");
if (track) {
  track.innerHTML += track.innerHTML;
}
