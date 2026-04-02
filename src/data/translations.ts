export type Locale = "es" | "ru" | "en";

export const translations: Record<Locale, Record<string, string>> = {
  es: {
    // Nav
    nav_offers: "Ofertas",
    nav_why: "Por qué nosotros",
    nav_contact: "Contacto",

    // Hero
    hero_badge: "Mendoza, Argentina",
    hero_title: "Tu aventura en Mendoza comienza aquí",
    hero_subtitle:
      "Tours exclusivos por bodegas, los mejores hoteles y lugares que te dejarán sin palabras — todo organizado para ti",
    hero_cta: "Ver ofertas",
    hero_cta2: "WhatsApp",
    stat_clients: "clientes felices",
    stat_wineries: "bodegas asociadas",
    stat_rating: "valoración",

    // Offers
    offers_title: "Elige tu experiencia",
    offers_subtitle:
      "Cada propuesta está diseñada para que vivas Mendoza al máximo",
    tag_popular: "Más popular",
    tag_adventure: "Aventura",
    tag_exclusive: "Exclusivo",
    tag_savings: "Mejores precios",
    btn_details: "Ver detalles",
    btn_book: "Reservar ahora",
    modal_includes: "Incluye:",
    modal_note: "Te respondemos en menos de 15 minutos",

    // Offer 1 — Wine
    offer1_title: "Tours por bodegas",
    offer1_short:
      "Degustaciones privadas en las mejores bodegas de Mendoza con guía experto y transporte incluido.",
    offer1_h1: "🍷 Bodegas premium",
    offer1_h2: "🚐 Transporte incluido",
    offer1_h3: "👨‍🍳 Almuerzo gourmet",
    offer1_modal_title: "Tours exclusivos por las bodegas de Mendoza",
    offer1_modal_desc:
      "Mendoza es la capital del Malbec y hogar de más de 1.200 bodegas. Nuestros tours te llevan a las más prestigiosas, donde degustarás vinos excepcionales directamente de la barrica.\n\nCada tour es privado — solo tú y tu grupo con un guía experto que te revelará los secretos de la vinificación, la historia de cada bodega y los mejores maridajes.\n\nIncluimos almuerzo gourmet en una bodega con vistas a los Andes. Una experiencia que combina sabores, paisajes y cultura en un solo día perfecto.",
    offer1_inc1: "Transporte privado ida y vuelta",
    offer1_inc2: "Guía experto en vinos",
    offer1_inc3: "Visita a 3-4 bodegas premium",
    offer1_inc4: "Degustaciones en cada bodega",
    offer1_inc5: "Almuerzo gourmet con maridaje",
    offer1_inc6: "Fotos profesionales del tour",

    // Offer 2 — Potrerillos
    offer2_title: "Potrerillos",
    offer2_short:
      "Un paraíso natural con lago turquesa, montañas y actividades al aire libre a solo una hora de la ciudad.",
    offer2_h1: "🏔 Vistas increíbles",
    offer2_h2: "🚣 Rafting y kayak",
    offer2_h3: "🌄 Trekking",
    offer2_modal_title: "Potrerillos: el paraíso natural de Mendoza",
    offer2_modal_desc:
      "A solo 70 km de la ciudad, Potrerillos te recibe con un lago turquesa rodeado de montañas imponentes. Es el destino perfecto para quienes buscan naturaleza, aventura y tranquilidad.\n\nOrganizamos tu día completo: rafting en el río Mendoza, trekking por senderos con vistas al lago, o simplemente un almuerzo al aire libre contemplando uno de los paisajes más hermosos de Argentina.\n\nIdeal para familias, parejas y amantes de la naturaleza. Un lugar que parece de película y está a tu alcance.",
    offer2_inc1: "Transporte privado ida y vuelta",
    offer2_inc2: "Guía de aventura experimentado",
    offer2_inc3: "Actividad a elección (rafting/trekking/kayak)",
    offer2_inc4: "Almuerzo con vista al lago",
    offer2_inc5: "Paradas en miradores panorámicos",
    offer2_inc6: "Fotos de la experiencia",

    // Offer 3 — Aconcagua
    offer3_title: "Aconcagua",
    offer3_short:
      "Excursión al coloso de América. Ruta panorámica hasta el mirador con paisajes que te dejarán sin aliento.",
    offer3_h1: "⛰ 6.962 metros",
    offer3_h2: "📸 Puente del Inca",
    offer3_h3: "🏔 Mirador",
    offer3_modal_title: "Aconcagua: la cumbre de América a tu alcance",
    offer3_modal_desc:
      "Con 6.962 metros, el Aconcagua es la montaña más alta fuera de Asia. No necesitas ser alpinista para disfrutar de su majestuosidad — nuestro tour panorámico te lleva hasta el mirador con las mejores vistas.\n\nLa ruta atraviesa el histórico Puente del Inca, un monumento natural con aguas termales de colores, y la villa de Las Cuevas en la frontera con Chile. Cada kilómetro es una postal.\n\nUna experiencia que te conecta con la inmensidad de los Andes y que recordarás para siempre.",
    offer3_inc1: "Transporte privado 4x4",
    offer3_inc2: "Guía experto en alta montaña",
    offer3_inc3: "Parada en Puente del Inca",
    offer3_inc4: "Mirador del Aconcagua",
    offer3_inc5: "Almuerzo de montaña incluido",
    offer3_inc6: "Seguro de alta montaña",

    // Offer 4 — Transfer
    offer4_title: "Traslados",
    offer4_short:
      "Te trasladamos en nuestra Ford Ranger 4x4 — el vehículo ideal para las rutas de montaña y caminos de Mendoza.",
    offer4_h1: "🚙 Ford Ranger 4x4",
    offer4_h2: "✈️ Aeropuerto MDZ",
    offer4_h3: "🕐 24/7",
    offer4_modal_title: "Traslados en Ford Ranger 4x4",
    offer4_modal_desc:
      "En Mendoza los mejores destinos están entre montañas, viñedos y caminos de ripio. Por eso usamos una Ford Ranger 4x4 — la camioneta perfecta para recorrer con seguridad y comodidad cualquier ruta de la provincia.\n\nTe recogemos en el aeropuerto y te llevamos a tu hotel, a las bodegas, a Potrerillos, al Aconcagua o a cualquier punto que necesites. Sin esperas, sin complicaciones.\n\nConductor bilingüe, seguimiento de vuelo en tiempo real y la tranquilidad de viajar en un vehículo preparado para cada camino de Mendoza.",
    offer4_inc1: "Ford Ranger 4x4 con A/C",
    offer4_inc2: "Conductor profesional bilingüe",
    offer4_inc3: "Seguimiento de vuelo en tiempo real",
    offer4_inc4: "Servicio puerta a puerta",
    offer4_inc5: "Disponible 24/7",
    offer4_inc6: "Ideal para rutas de montaña y ripio",

    // Offer 5 — Hotels
    offer5_title: "Alojamiento",
    offer5_short:
      "Reservamos los mejores hoteles y cabañas al precio más conveniente. Desde boutique hasta lujo entre viñedos.",
    offer5_h1: "💰 Mejores precios",
    offer5_h2: "🏨 Hoteles selectos",
    offer5_h3: "🍇 Lodges en viñedos",
    offer5_modal_title: "Los mejores hoteles al mejor precio",
    offer5_modal_desc:
      "Tenemos acuerdos directos con los mejores hoteles de Mendoza — eso nos permite ofrecerte tarifas que no encontrarás en Booking ni en ninguna otra plataforma.\n\nBoutique hotels en el centro, apart hotels para familias, lodges entre viñedos con piscina y spa, o cabañas de montaña con chimenea. Conocemos cada propiedad personalmente y te recomendamos según tus gustos y presupuesto.\n\nReservar con nosotros es más fácil, más barato y con la garantía de que te espera exactamente lo que viste.",
    offer5_inc1: "Precios directos sin comisión",
    offer5_inc2: "Asesoramiento personalizado",
    offer5_inc3: "Reserva garantizada y confirmada",
    offer5_inc4: "Opciones para cada presupuesto",
    offer5_inc5: "Cancelación flexible",
    offer5_inc6: "Upgrades cuando disponibles",

    // Offer 6 — Custom
    offer6_title: "Tu viaje a medida",
    offer6_short:
      "¿Tienes algo especial en mente? Diseñamos un itinerario completamente personalizado para ti.",
    offer6_cta: "Contáctanos",

    // Why
    why_title: "¿Por qué elegirnos?",
    why1_title: "Expertos locales",
    why1_desc:
      "Vivimos en Mendoza y conocemos cada rincón. Te llevamos a los lugares que no salen en las guías turísticas.",
    why2_title: "Servicio premium",
    why2_desc:
      "Atención personal desde el primer mensaje. Nos encargamos de cada detalle para que solo te preocupes por disfrutar.",
    why3_title: "Mejor precio",
    why3_desc:
      "Acceso directo a tarifas locales sin intermediarios. Te garantizamos el mejor precio en hoteles y experiencias.",
    why4_title: "Multilingüe",
    why4_desc:
      "Hablamos español, ruso e inglés. Te atendemos en tu idioma para que la comunicación sea perfecta.",

    // Contact
    contact_title: "¿Listo para Mendoza?",
    contact_subtitle:
      "Escríbenos ahora y recibe una propuesta personalizada en minutos",
    contact_location: "Ubicación",

    // Footer
    footer_text: "© 2026 GuruTom Travel. Todos los derechos reservados.",
  },

  ru: {
    nav_offers: "Предложения",
    nav_why: "Почему мы",
    nav_contact: "Контакты",
    hero_badge: "Мендоса, Аргентина",
    hero_title: "Ваше приключение в Мендосе начинается здесь",
    hero_subtitle:
      "Эксклюзивные туры по винодельням, лучшие отели и места, от которых захватывает дух — всё организовано для вас",
    hero_cta: "Смотреть предложения",
    hero_cta2: "WhatsApp",
    stat_clients: "довольных клиентов",
    stat_wineries: "виноделен-партнёров",
    stat_rating: "рейтинг",
    offers_title: "Выберите впечатление",
    offers_subtitle:
      "Каждое предложение создано, чтобы вы прожили Мендосу на максимум",
    tag_popular: "Хит продаж",
    tag_adventure: "Приключение",
    tag_exclusive: "Эксклюзив",
    tag_savings: "Лучшие цены",
    btn_details: "Подробнее",
    btn_book: "Забронировать",
    modal_includes: "Включено:",
    modal_note: "Ответим вам за 15 минут",

    offer1_title: "Туры по винодельням",
    offer1_short:
      "Частные дегустации на лучших винодельнях Мендосы с экспертом-гидом и включённым транспортом.",
    offer1_h1: "🍷 Премиум-винодельни",
    offer1_h2: "🚐 Транспорт включён",
    offer1_h3: "👨‍🍳 Гурме-обед",
    offer1_modal_title: "Эксклюзивные туры по винодельням Мендосы",
    offer1_modal_desc:
      "Мендоса — столица Мальбека и дом более 1 200 виноделен. Наши туры доставят вас на самые престижные из них, где вы продегустируете исключительные вина прямо из бочки.\n\nКаждый тур приватный — только вы и ваша группа с экспертом-гидом, который раскроет секреты виноделия, историю каждой винодельни и лучшие гастрономические сочетания.\n\nВ стоимость входит гурме-обед на винодельне с видом на Анды. Впечатление, объединяющее вкусы, пейзажи и культуру в одном идеальном дне.",
    offer1_inc1: "Частный транспорт туда и обратно",
    offer1_inc2: "Эксперт-гид по винам",
    offer1_inc3: "Посещение 3-4 премиум-виноделен",
    offer1_inc4: "Дегустации на каждой винодельне",
    offer1_inc5: "Гурме-обед с подбором вин",
    offer1_inc6: "Профессиональные фото тура",

    offer2_title: "Потрерийос",
    offer2_short:
      "Природный рай с бирюзовым озером, горами и активным отдыхом всего в часе от города.",
    offer2_h1: "🏔 Невероятные виды",
    offer2_h2: "🚣 Рафтинг и каякинг",
    offer2_h3: "🌄 Трекинг",
    offer2_modal_title: "Потрерийос: природный рай Мендосы",
    offer2_modal_desc:
      "Всего в 70 км от города Потрерийос встречает вас бирюзовым озером в окружении величественных гор. Идеальное направление для тех, кто ищет природу, приключения и спокойствие.\n\nМы организуем ваш день целиком: рафтинг по реке Мендоса, трекинг по тропам с видом на озеро или просто обед на свежем воздухе с созерцанием одного из красивейших пейзажей Аргентины.\n\nИдеально для семей, пар и любителей природы. Место, которое выглядит как в кино, и оно доступно для вас.",
    offer2_inc1: "Частный транспорт туда и обратно",
    offer2_inc2: "Опытный гид",
    offer2_inc3: "Активность на выбор (рафтинг/трекинг/каякинг)",
    offer2_inc4: "Обед с видом на озеро",
    offer2_inc5: "Остановки на панорамных смотровых",
    offer2_inc6: "Фото впечатления",

    offer3_title: "Аконкагуа",
    offer3_short:
      "Экскурсия к великану Америки. Панорамный маршрут до смотровой площадки с захватывающими пейзажами.",
    offer3_h1: "⛰ 6 962 метра",
    offer3_h2: "📸 Мост Инков",
    offer3_h3: "🏔 Смотровая",
    offer3_modal_title: "Аконкагуа: вершина Америки в вашей досягаемости",
    offer3_modal_desc:
      "С высотой 6 962 метра Аконкагуа — самая высокая гора за пределами Азии. Не нужно быть альпинистом, чтобы насладиться её величием — наш панорамный тур доставит вас до смотровой площадки с лучшими видами.\n\nМаршрут проходит через исторический Мост Инков — природный памятник с цветными термальными водами — и деревню Лас-Куэвас на границе с Чили. Каждый километр — открытка.\n\nВпечатление, которое связывает вас с бескрайностью Анд и остаётся в памяти навсегда.",
    offer3_inc1: "Частный транспорт 4x4",
    offer3_inc2: "Эксперт-гид по высокогорью",
    offer3_inc3: "Остановка у Моста Инков",
    offer3_inc4: "Смотровая площадка Аконкагуа",
    offer3_inc5: "Горный обед включён",
    offer3_inc6: "Горная страховка",

    offer4_title: "Трансферы",
    offer4_short:
      "Перевозим на нашем Ford Ranger 4x4 — идеальный автомобиль для горных дорог и маршрутов Мендосы.",
    offer4_h1: "🚙 Ford Ranger 4x4",
    offer4_h2: "✈️ Аэропорт MDZ",
    offer4_h3: "🕐 24/7",
    offer4_modal_title: "Трансферы на Ford Ranger 4x4",
    offer4_modal_desc:
      "В Мендосе лучшие направления находятся среди гор, виноградников и гравийных дорог. Поэтому мы используем Ford Ranger 4x4 — идеальный пикап для безопасного и комфортного передвижения по любому маршруту провинции.\n\nВстречаем в аэропорту и доставляем в отель, на винодельни, в Потрерийос, к Аконкагуа или в любую нужную точку. Без ожиданий, без сложностей.\n\nДвуязычный водитель, отслеживание рейса в реальном времени и спокойствие поездки на автомобиле, готовом к любой дороге Мендосы.",
    offer4_inc1: "Ford Ranger 4x4 с кондиционером",
    offer4_inc2: "Профессиональный двуязычный водитель",
    offer4_inc3: "Отслеживание рейса в реальном времени",
    offer4_inc4: "Сервис от двери до двери",
    offer4_inc5: "Доступен 24/7",
    offer4_inc6: "Идеален для горных и гравийных дорог",

    offer5_title: "Проживание",
    offer5_short:
      "Бронируем лучшие отели и домики по самой выгодной цене. От бутик-отелей до люкса среди виноградников.",
    offer5_h1: "💰 Лучшие цены",
    offer5_h2: "🏨 Избранные отели",
    offer5_h3: "🍇 Лоджи в виноградниках",
    offer5_modal_title: "Лучшие отели по лучшей цене",
    offer5_modal_desc:
      "У нас прямые договоры с лучшими отелями Мендосы — это позволяет предлагать тарифы, которых вы не найдёте на Booking или любой другой платформе.\n\nБутик-отели в центре, апарт-отели для семей, лоджи среди виноградников с бассейном и спа, или горные домики с камином. Мы лично знаем каждый объект и порекомендуем по вашим вкусам и бюджету.\n\nБронировать через нас проще, дешевле и с гарантией, что вас ждёт именно то, что вы видели.",
    offer5_inc1: "Прямые цены без комиссии",
    offer5_inc2: "Персональный подбор",
    offer5_inc3: "Гарантированное бронирование",
    offer5_inc4: "Варианты на любой бюджет",
    offer5_inc5: "Гибкая отмена",
    offer5_inc6: "Повышение категории при наличии",

    offer6_title: "Индивидуальный тур",
    offer6_short:
      "Есть особые пожелания? Разработаем полностью персональный маршрут специально для вас.",
    offer6_cta: "Написать нам",

    why_title: "Почему выбирают нас?",
    why1_title: "Местные эксперты",
    why1_desc:
      "Мы живём в Мендосе и знаем каждый уголок. Покажем места, которых нет в путеводителях.",
    why2_title: "Премиум-сервис",
    why2_desc:
      "Персональное внимание с первого сообщения. Мы берём на себя все детали, а вы просто наслаждаетесь.",
    why3_title: "Лучшая цена",
    why3_desc:
      "Прямой доступ к местным тарифам без посредников. Гарантируем лучшую цену на отели и впечатления.",
    why4_title: "Мультиязычность",
    why4_desc:
      "Говорим на русском, испанском и английском. Общаемся на вашем языке для идеального понимания.",

    contact_title: "Готовы к Мендосе?",
    contact_subtitle:
      "Напишите нам сейчас и получите персональное предложение за считанные минуты",
    contact_location: "Местоположение",
    footer_text: "© 2026 GuruTom Travel. Все права защищены.",
  },

  en: {
    nav_offers: "Offers",
    nav_why: "Why us",
    nav_contact: "Contact",
    hero_badge: "Mendoza, Argentina",
    hero_title: "Your Mendoza adventure starts here",
    hero_subtitle:
      "Exclusive winery tours, top hotels and breathtaking destinations — all arranged for you",
    hero_cta: "See offers",
    hero_cta2: "WhatsApp",
    stat_clients: "happy clients",
    stat_wineries: "partner wineries",
    stat_rating: "rating",
    offers_title: "Choose your experience",
    offers_subtitle:
      "Each offer is designed to help you live Mendoza to the fullest",
    tag_popular: "Most popular",
    tag_adventure: "Adventure",
    tag_exclusive: "Exclusive",
    tag_savings: "Best prices",
    btn_details: "View details",
    btn_book: "Book now",
    modal_includes: "Includes:",
    modal_note: "We reply within 15 minutes",

    offer1_title: "Winery tours",
    offer1_short:
      "Private tastings at Mendoza's finest wineries with an expert guide and included transport.",
    offer1_h1: "🍷 Premium wineries",
    offer1_h2: "🚐 Transport included",
    offer1_h3: "👨‍🍳 Gourmet lunch",
    offer1_modal_title: "Exclusive Mendoza winery tours",
    offer1_modal_desc:
      "Mendoza is the Malbec capital and home to over 1,200 wineries. Our tours take you to the most prestigious ones, where you'll taste exceptional wines straight from the barrel.\n\nEach tour is private — just you and your group with an expert guide who will reveal winemaking secrets, the history of each winery, and the best pairings.\n\nWe include a gourmet lunch at a winery with Andes views. An experience that combines flavors, landscapes and culture in one perfect day.",
    offer1_inc1: "Private round-trip transport",
    offer1_inc2: "Expert wine guide",
    offer1_inc3: "Visit to 3-4 premium wineries",
    offer1_inc4: "Tastings at each winery",
    offer1_inc5: "Gourmet lunch with wine pairing",
    offer1_inc6: "Professional tour photos",

    offer2_title: "Potrerillos",
    offer2_short:
      "A natural paradise with a turquoise lake, mountains and outdoor activities just one hour from the city.",
    offer2_h1: "🏔 Incredible views",
    offer2_h2: "🚣 Rafting & kayak",
    offer2_h3: "🌄 Trekking",
    offer2_modal_title: "Potrerillos: Mendoza's natural paradise",
    offer2_modal_desc:
      "Just 70 km from the city, Potrerillos welcomes you with a turquoise lake surrounded by imposing mountains. It's the perfect destination for those seeking nature, adventure and tranquility.\n\nWe organize your full day: rafting on the Mendoza river, trekking on trails overlooking the lake, or simply an outdoor lunch while contemplating one of Argentina's most beautiful landscapes.\n\nIdeal for families, couples and nature lovers. A place that looks like it's from a movie — and it's within your reach.",
    offer2_inc1: "Private round-trip transport",
    offer2_inc2: "Experienced adventure guide",
    offer2_inc3: "Activity of choice (rafting/trekking/kayak)",
    offer2_inc4: "Lunch with lake views",
    offer2_inc5: "Stops at panoramic viewpoints",
    offer2_inc6: "Experience photos",

    offer3_title: "Aconcagua",
    offer3_short:
      "An excursion to the colossus of the Americas. Panoramic route to the viewpoint with breathtaking landscapes.",
    offer3_h1: "⛰ 6,962 meters",
    offer3_h2: "📸 Puente del Inca",
    offer3_h3: "🏔 Viewpoint",
    offer3_modal_title: "Aconcagua: the summit of the Americas within reach",
    offer3_modal_desc:
      "At 6,962 meters, Aconcagua is the highest mountain outside of Asia. You don't need to be a mountaineer to enjoy its majesty — our panoramic tour takes you to the viewpoint with the best views.\n\nThe route passes through the historic Puente del Inca, a natural monument with colorful thermal waters, and the village of Las Cuevas on the Chilean border. Every kilometer is a postcard.\n\nAn experience that connects you with the immensity of the Andes and that you'll remember forever.",
    offer3_inc1: "Private 4x4 transport",
    offer3_inc2: "Expert mountain guide",
    offer3_inc3: "Puente del Inca stop",
    offer3_inc4: "Aconcagua viewpoint",
    offer3_inc5: "Mountain lunch included",
    offer3_inc6: "Mountain insurance",

    offer4_title: "Transfers",
    offer4_short:
      "We drive you in our Ford Ranger 4x4 — the perfect vehicle for Mendoza's mountain roads and trails.",
    offer4_h1: "🚙 Ford Ranger 4x4",
    offer4_h2: "✈️ MDZ Airport",
    offer4_h3: "🕐 24/7",
    offer4_modal_title: "Transfers in a Ford Ranger 4x4",
    offer4_modal_desc:
      "In Mendoza, the best destinations are nestled between mountains, vineyards and gravel roads. That's why we use a Ford Ranger 4x4 — the perfect truck to travel safely and comfortably on any route in the province.\n\nWe pick you up at the airport and take you to your hotel, wineries, Potrerillos, Aconcagua or anywhere you need. No waiting, no hassle.\n\nBilingual driver, real-time flight tracking and the peace of mind of traveling in a vehicle built for every road in Mendoza.",
    offer4_inc1: "Ford Ranger 4x4 with A/C",
    offer4_inc2: "Professional bilingual driver",
    offer4_inc3: "Real-time flight tracking",
    offer4_inc4: "Door-to-door service",
    offer4_inc5: "Available 24/7",
    offer4_inc6: "Perfect for mountain and gravel roads",

    offer5_title: "Accommodation",
    offer5_short:
      "We book the best hotels and cabins at the most competitive price. From boutique to luxury among vineyards.",
    offer5_h1: "💰 Best prices",
    offer5_h2: "🏨 Select hotels",
    offer5_h3: "🍇 Vineyard lodges",
    offer5_modal_title: "Best hotels at the best price",
    offer5_modal_desc:
      "We have direct agreements with Mendoza's best hotels — this allows us to offer rates you won't find on Booking or any other platform.\n\nBoutique hotels downtown, apart hotels for families, vineyard lodges with pool and spa, or mountain cabins with fireplaces. We personally know every property and recommend based on your taste and budget.\n\nBooking with us is easier, cheaper, and with the guarantee that what awaits you is exactly what you saw.",
    offer5_inc1: "Direct prices, no commission",
    offer5_inc2: "Personalized advice",
    offer5_inc3: "Guaranteed confirmed booking",
    offer5_inc4: "Options for every budget",
    offer5_inc5: "Flexible cancellation",
    offer5_inc6: "Upgrades when available",

    offer6_title: "Custom trip",
    offer6_short:
      "Have something special in mind? We design a fully personalized itinerary just for you.",
    offer6_cta: "Contact us",

    why_title: "Why choose us?",
    why1_title: "Local experts",
    why1_desc:
      "We live in Mendoza and know every corner. We take you to places that aren't in the tourist guides.",
    why2_title: "Premium service",
    why2_desc:
      "Personal attention from the first message. We handle every detail so you only worry about enjoying.",
    why3_title: "Best price",
    why3_desc:
      "Direct access to local rates with no middlemen. We guarantee the best price on hotels and experiences.",
    why4_title: "Multilingual",
    why4_desc:
      "We speak Spanish, Russian and English. We assist you in your language for perfect communication.",

    contact_title: "Ready for Mendoza?",
    contact_subtitle:
      "Write to us now and receive a personalized proposal within minutes",
    contact_location: "Location",
    footer_text: "© 2026 GuruTom Travel. All rights reserved.",
  },
};

export interface OfferData {
  id: string;
  image: string;
  tagKey: string;
  tagStyle?: string;
  titleKey: string;
  shortKey: string;
  highlights: string[];
  modalTitleKey: string;
  modalDescKey: string;
  includes: string[];
}

export const offers: OfferData[] = [
  {
    id: "wine",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=85",
    tagKey: "tag_popular",
    tagStyle: "primary",
    titleKey: "offer1_title",
    shortKey: "offer1_short",
    highlights: ["offer1_h1", "offer1_h2", "offer1_h3"],
    modalTitleKey: "offer1_modal_title",
    modalDescKey: "offer1_modal_desc",
    includes: [
      "offer1_inc1",
      "offer1_inc2",
      "offer1_inc3",
      "offer1_inc4",
      "offer1_inc5",
      "offer1_inc6",
    ],
  },
  {
    id: "potrerillos",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b0/Embalse_Potrerillos_%28Mendoza%29_2022-11_%2802%29.jpg",
    tagKey: "tag_adventure",
    tagStyle: "blue",
    titleKey: "offer2_title",
    shortKey: "offer2_short",
    highlights: ["offer2_h1", "offer2_h2", "offer2_h3"],
    modalTitleKey: "offer2_modal_title",
    modalDescKey: "offer2_modal_desc",
    includes: [
      "offer2_inc1",
      "offer2_inc2",
      "offer2_inc3",
      "offer2_inc4",
      "offer2_inc5",
      "offer2_inc6",
    ],
  },
  {
    id: "aconcagua",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Monte_Aconcagua.jpg/1280px-Monte_Aconcagua.jpg",
    tagKey: "tag_exclusive",
    tagStyle: "dark",
    titleKey: "offer3_title",
    shortKey: "offer3_short",
    highlights: ["offer3_h1", "offer3_h2", "offer3_h3"],
    modalTitleKey: "offer3_modal_title",
    modalDescKey: "offer3_modal_desc",
    includes: [
      "offer3_inc1",
      "offer3_inc2",
      "offer3_inc3",
      "offer3_inc4",
      "offer3_inc5",
      "offer3_inc6",
    ],
  },
  {
    id: "transfer",
    image:
      "https://images.unsplash.com/photo-1641437636812-f0d219cc6e44?w=800&q=85",
    tagKey: "",
    titleKey: "offer4_title",
    shortKey: "offer4_short",
    highlights: ["offer4_h1", "offer4_h2", "offer4_h3"],
    modalTitleKey: "offer4_modal_title",
    modalDescKey: "offer4_modal_desc",
    includes: [
      "offer4_inc1",
      "offer4_inc2",
      "offer4_inc3",
      "offer4_inc4",
      "offer4_inc5",
      "offer4_inc6",
    ],
  },
  {
    id: "hotels",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=85",
    tagKey: "tag_savings",
    tagStyle: "green",
    titleKey: "offer5_title",
    shortKey: "offer5_short",
    highlights: ["offer5_h1", "offer5_h2", "offer5_h3"],
    modalTitleKey: "offer5_modal_title",
    modalDescKey: "offer5_modal_desc",
    includes: [
      "offer5_inc1",
      "offer5_inc2",
      "offer5_inc3",
      "offer5_inc4",
      "offer5_inc5",
      "offer5_inc6",
    ],
  },
];
