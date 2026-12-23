export const locales = ["uz", "ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const LOCALE_COOKIE = "comfi_locale";
export function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale);
}
const phrases: [string, string, string][] = [
  ["g", "г", "g"],
  ["kg", "кг", "kg"],
  ["ml", "мл", "ml"],
  ["l", "л", "l"],
  ["COMFI logotipi", "Логотип COMFI", "COMFI logo"],
  ["{name} logotipi", "Логотип {name}", "{name} logo"],
  ["Biz bilan bog‘laning", "Свяжитесь с нами", "Contact us"],
  ["Hozircha ma’lumot yo‘q.", "Информации пока нет.", "No information yet."],
  ["Konfet", "Конфеты", "Candy"],
  ["Saqich", "Жевательная резинка", "Chewing gum"],
  ["Gazak", "Снеки", "Snacks"],
  [
    "Brendlar olamini kashf eting",
    "Откройте мир брендов",
    "Discover the world of brands",
  ],
  [
    "Yuklashda xatolik yuz berdi",
    "Не удалось загрузить страницу",
    "The page could not be loaded",
  ],
  [
    "Birozdan keyin yana urinib ko‘ring.",
    "Попробуйте снова немного позже.",
    "Please try again in a moment.",
  ],
  ["Qayta urinish", "Попробовать снова", "Try again"],
  ["Bosh sahifa", "Главная", "Home"],
  ["Biz haqimizda", "О нас", "About us"],
  ["Mahsulotlar", "Продукция", "Products"],
  ["Kontakt", "Контакты", "Contact"],
  ["Kontaktlar", "Контакты", "Contacts"],
  ["KONTAKTLAR", "КОНТАКТЫ", "CONTACTS"],
  ["SAHIFALAR", "СТРАНИЦЫ", "PAGES"],
  ["BRENDLAR", "БРЕНДЫ", "BRANDS"],
  ["Brendlar", "Бренды", "Brands"],
  ["Hamkorlik", "Сотрудничество", "Partnership"],
  ["Hamkorlik ↗", "Сотрудничество ↗", "Partner with us ↗"],
  ["Til", "Язык", "Language"],
  ["Menyuni yopish", "Закрыть меню", "Close menu"],
  ["Menyuni ochish", "Открыть меню", "Open menu"],
  ["Asosiy navigatsiya", "Основная навигация", "Main navigation"],
  ["Mobil navigatsiya", "Мобильная навигация", "Mobile navigation"],
  ["COMFI FOODS bosh sahifa", "COMFI FOODS — главная", "COMFI FOODS home"],
  ["Asosiy mazmunga o‘tish", "Перейти к содержимому", "Skip to content"],
  [
    "Siz tanigan brendlar va yoqtirgan ta'mlar oilasi.",
    "Семья знакомых брендов и любимых вкусов.",
    "A family of familiar brands and favourite flavours.",
  ],
  ["brendlar", "брендов", "brands"],
  ["ta'mlar", "вкусов", "flavours"],
  [
    "COMFI FOODS - turli yo‘nalishdagi oziq-ovqat mahsulotlari ishlab chiqaruvchi ko'p tarmoqli kompaniya.",
    "COMFI FOODS — многопрофильная компания, производящая продукты питания различных категорий.",
    "COMFI FOODS is a diversified company producing food products across a range of categories.",
  ],
  ["Katalogni ko‘rish", "Смотреть каталог", "Explore the catalogue"],
  ["Mahsulotlar tasvirlari", "Изображения продукции", "Product images"],
  ["Bizning", "Наши", "Our"],
  ["Bizning brendlar", "Наши бренды", "Our brands"],
  ["Boshqa brendlar", "Другие бренды", "Other brands"],
  [
    "Boshqa brendlar mahsulotlari",
    "Продукция других брендов",
    "Products from other brands",
  ],
  [
    "Keks va biskvitlar assortimenti.",
    "Ассортимент кексов и бисквитов.",
    "A selection of cakes and sponge cakes.",
  ],
  ["Barcha brendlar ↗", "Все бренды ↗", "All brands ↗"],
  ["Brend bilan tanishing", "О бренде", "Explore the brand"],
  ["{name} haqida", "О бренде {name}", "About {name}"],
  [
    "{name} tasvirini ko‘rsatish",
    "Показать изображение: {name}",
    "Show {name} image",
  ],
  [
    "Katta ko'lam, yuqori sifat va ishonchli statistika",
    "Большие масштабы, высокое качество и надёжные показатели",
    "Large scale, high quality and reliable statistics",
  ],
  ["statistika", "показатели", "statistics"],
  ["Tajriba va ishonch", "Опыт и доверие", "Experience and trust"],
  [
    "2009-yildan buyon qandolat va gazaklar sohasida millionlab xaridorlar ishonchini qozondik.",
    "С 2009 года мы заслужили доверие миллионов покупателей кондитерских изделий и снеков.",
    "Since 2009, we have earned the trust of millions of confectionery and snack customers.",
  ],
  ["Zamonaviy fabrika", "Современная фабрика", "Modern factory"],
  [
    "Toshkent shahrida ilg'or Yevropa texnologiyalari va avtomatlashtirilgan liniyalar.",
    "Передовые европейские технологии и автоматизированные линии в Ташкенте.",
    "Advanced European technology and automated production lines in Tashkent.",
  ],
  ["Yillik quvvat", "Годовая мощность", "Annual capacity"],
  [
    "Ichki va xalqaro bozor talabini to'liq qondirishga imkon beradi.",
    "Позволяет удовлетворять спрос внутреннего и международного рынков.",
    "Capacity to meet demand in domestic and international markets.",
  ],
  ["Turdagi mahsulot", "Видов продукции", "Product varieties"],
  [
    "Pechenye, vafli, keks, shokolad, chips va turli gazaklar — har xil didlar uchun.",
    "Печенье, вафли, кексы, шоколад, чипсы и снеки на любой вкус.",
    "Biscuits, wafers, cakes, chocolate, crisps and snacks for every taste.",
  ],
  ["Eksport mamlakatlari", "Стран экспорта", "Export countries"],
  [
    'MDH, Yaqin Sharq va Osiyoda — "Made in Uzbekistan" sifati jahon sahnasida.',
    "В СНГ, на Ближнем Востоке и в Азии — качество «Made in Uzbekistan» на мировой арене.",
    "Across the CIS, the Middle East and Asia — “Made in Uzbekistan” quality on the world stage.",
  ],
  ["yil", "лет", "years"],
  ["gektar", "гектаров", "hectares"],
  ["t", "т", "t"],
  ["Hozirgi", "Сейчас", "Currently"],
  ["trenddagi", "популярные", "trending"],
  ["mahsulotlar", "товары", "products"],
  ["Hozirgi trenddagi mahsulotlar", "Популярные продукты", "Trending products"],
  ["Oldingi mahsulotlar", "Предыдущие продукты", "Previous products"],
  ["Keyingi mahsulotlar", "Следующие продукты", "Next products"],
  [
    "Katalogdagi barcha mahsulotlar ↗",
    "Вся продукция в каталоге ↗",
    "All products in the catalogue ↗",
  ],
  [
    "Do‘koningiz javonini COMFI bilan to‘ldiring!",
    "Наполните полки вашего магазина продукцией COMFI!",
    "Stock your shelves with COMFI!",
  ],
  [
    "Distribyutorlar, do‘konlar va ulgurji xaridorlarni hamkorlik bo‘yicha muloqotga taklif qilamiz. Tijoriy shartlarni kelishish uchun murojaat yuboring.",
    "Приглашаем дистрибьюторов, магазины и оптовых покупателей к сотрудничеству. Отправьте заявку, чтобы обсудить коммерческие условия.",
    "We welcome distributors, retailers and wholesale buyers to partner with us. Send an enquiry to discuss commercial terms.",
  ],
  [
    "Distribyutorlik imkoniyatlari",
    "Возможности дистрибуции",
    "Distribution opportunities",
  ],
  ["Mahsulot assortimenti", "Ассортимент продукции", "Product range"],
  ["Hamkorlik shartlari", "Условия сотрудничества", "Partnership terms"],
  ["Birga rivojlanamiz", "Развиваемся вместе", "Growing together"],
  [
    "Distribyutor va importyorlar",
    "Дистрибьюторы и импортёры",
    "Distributors and importers",
  ],
  [
    "Savdo tarmoqlari va do‘konlar",
    "Торговые сети и магазины",
    "Retail chains and stores",
  ],
  ["Ulgurji hamkorlar", "Оптовые партнёры", "Wholesale partners"],
  ["Distribyutorlik so‘rovi", "Заявка на дистрибуцию", "Distribution enquiry"],
  [
    "Distribyutorlik so‘rovi ↗",
    "Заявка на дистрибуцию ↗",
    "Distribution enquiry ↗",
  ],
  [
    "Telefon raqamingizni qoldiring, siz bilan bog‘lanamiz.",
    "Оставьте номер телефона, и мы свяжемся с вами.",
    "Leave your phone number and we will contact you.",
  ],
  [
    "Ism yoki kompaniya nomi",
    "Имя или название компании",
    "Name or company name",
  ],
  ["Masalan: Alfa Savdo", "Например: Альфа Трейд", "For example: Alfa Trade"],
  ["Telefon raqam", "Номер телефона", "Phone number"],
  ["Telefon", "Телефон", "Phone"],
  ["Email", "Электронная почта", "Email"],
  ["Manzil", "Адрес", "Address"],
  ["Viloyat / Shahar", "Область / город", "Region / city"],
  ["Toshkent shahri", "Город Ташкент", "Tashkent city"],
  ["Andijon viloyati", "Андижанская область", "Andijan region"],
  ["Buxoro viloyati", "Бухарская область", "Bukhara region"],
  ["Farg‘ona viloyati", "Ферганская область", "Fergana region"],
  ["Jizzax viloyati", "Джизакская область", "Jizzakh region"],
  ["Xorazm viloyati", "Хорезмская область", "Khorezm region"],
  ["Namangan viloyati", "Наманганская область", "Namangan region"],
  ["Navoiy viloyati", "Навоийская область", "Navoi region"],
  ["Qashqadaryo viloyati", "Кашкадарьинская область", "Kashkadarya region"],
  ["Samarqand viloyati", "Самаркандская область", "Samarkand region"],
  ["Sirdaryo viloyati", "Сырдарьинская область", "Syrdarya region"],
  ["Surxondaryo viloyati", "Сурхандарьинская область", "Surkhandarya region"],
  ["Toshkent viloyati", "Ташкентская область", "Tashkent region"],
  [
    "Qoraqalpog‘iston Respublikasi",
    "Республика Каракалпакстан",
    "Republic of Karakalpakstan",
  ],
  ["Boshqa hudud", "Другой регион", "Other region"],
  [
    "Tijoriy taklifni olish ↗",
    "Получить коммерческое предложение ↗",
    "Get a commercial offer ↗",
  ],
  ["Yuborilmoqda…", "Отправка…", "Sending…"],
  [
    "Rahmat! Murojaatingiz saqlandi.",
    "Спасибо! Ваша заявка сохранена.",
    "Thank you! Your enquiry has been saved.",
  ],
  [
    "Jamoamiz murojaatingizni ko‘rib chiqadi.",
    "Наша команда рассмотрит вашу заявку.",
    "Our team will review your enquiry.",
  ],
  ["Yana yozish", "Отправить ещё", "Send another enquiry"],
  [
    "Belgilangan maydonlarni tekshiring.",
    "Проверьте выделенные поля.",
    "Check the highlighted fields.",
  ],
  [
    "Internet aloqasini tekshirib, yana urinib ko‘ring.",
    "Проверьте подключение к интернету и повторите попытку.",
    "Check your internet connection and try again.",
  ],
  ["Bu maydonni to‘ldiring", "Заполните это поле", "Complete this field"],
  [
    "Telefon raqamni tekshiring",
    "Проверьте номер телефона",
    "Check the phone number",
  ],
  [
    "Email manzilni tekshiring",
    "Проверьте адрес электронной почты",
    "Check the email address",
  ],
  ["Maydonlarni tekshiring", "Проверьте поля", "Check the fields"],
  [
    "Juda ko‘p urinish. Biroz kutib qayta urinib ko‘ring.",
    "Слишком много попыток. Подождите и попробуйте снова.",
    "Too many attempts. Please wait and try again.",
  ],
  [
    "Serverda xatolik. Keyinroq urinib ko‘ring.",
    "Ошибка сервера. Попробуйте позже.",
    "Server error. Please try again later.",
  ],
  ["* Majburiy maydonlar", "* Обязательные поля", "* Required fields"],
  ["Murojaat yuborish", "Отправить обращение", "Send an enquiry"],
  ["Ism va familiya", "Имя и фамилия", "Full name"],
  ["Mavzu", "Тема", "Subject"],
  ["Xabar *", "Сообщение *", "Message *"],
  [
    "Bu maydonni bo‘sh qoldiring",
    "Оставьте это поле пустым",
    "Leave this field empty",
  ],
  ["Murojaatni yuborish ↗", "Отправить обращение ↗", "Send enquiry ↗"],
  [
    "Ma’lumotlaringiz murojaatingizga javob berish uchun ishlatiladi.",
    "Ваши данные используются для ответа на обращение.",
    "Your information is used to respond to your enquiry.",
  ],
  ["Mahsulot katalogi", "Каталог продукции", "Product catalogue"],
  [
    "COMFI FOODS mahsulotlarini brendi bo‘yicha toping.",
    "Найдите продукцию COMFI FOODS по бренду.",
    "Find COMFI FOODS products by brand.",
  ],
  ["COMFI katalogi", "Каталог COMFI", "COMFI catalogue"],
  [
    "O‘zingiz yoqtirgan lazzatni toping",
    "Найдите свой любимый вкус",
    "Find your favourite flavour",
  ],
  [
    "Brendlar va mahsulotlarni kashf eting. Hamkorlik uchun bizga murojaat qiling.",
    "Откройте для себя бренды и продукты. Свяжитесь с нами для сотрудничества.",
    "Discover our brands and products. Contact us to become a partner.",
  ],
  ["Brend bo‘yicha tanlash", "Выбор по бренду", "Filter by brand"],
  ["Barchasi", "Все", "All"],
  [
    "{page} / {pages} sahifa",
    "Страница {page} из {pages}",
    "Page {page} of {pages}",
  ],
  [
    "Ushbu filtrlarga mos mahsulot topilmadi.",
    "По выбранным фильтрам ничего не найдено.",
    "No products match these filters.",
  ],
  ["Katalog sahifalari", "Страницы каталога", "Catalogue pages"],
  ["← Oldingi", "← Назад", "← Previous"],
  ["Keyingi →", "Далее →", "Next →"],
  ["Katalog", "Каталог", "Catalogue"],
  ["Sahifa yo‘li", "Навигационная цепочка", "Breadcrumbs"],
  ["Mahsulot hujjati ↓", "Документ о продукте ↓", "Product document ↓"],
  ["Mahsulot tafsilotlari", "Информация о продукте", "Product details"],
  [
    "Ma’lumot hali kiritilmagan.",
    "Информация пока не добавлена.",
    "Details have not been added yet.",
  ],
  ["Variantlar va qadoqlash", "Варианты и упаковка", "Variants and packaging"],
  ["Og‘irlik", "Вес", "Weight"],
  ["Qadoq", "Упаковка", "Packaging"],
  ["Saqlash muddati", "Срок годности", "Shelf life"],
  ["Yana kashf eting", "Вам также может понравиться", "Discover more"],
  ["Tarkib", "Состав", "Ingredients"],
  ["Saqlash sharoiti", "Условия хранения", "Storage conditions"],
  ["Ishlab chiqarilgan mamlakat", "Страна производства", "Country of origin"],
  ["Qadoq turi", "Тип упаковки", "Packaging type"],
  ["Qutidagi miqdor", "Количество в коробке", "Quantity per carton"],
  ["Quti o‘lchami", "Размеры коробки", "Carton dimensions"],
  ["Brutto og‘irlik", "Вес брутто", "Gross weight"],
  ["Tasdiqlanmagan", "Не подтверждено", "Not confirmed"],
  [
    "Har bir brend — o‘ziga xos olam",
    "Каждый бренд — особый мир",
    "Every brand has its own world",
  ],
  [
    "Brend hikoyalarini kashf eting va mahsulotlar bilan tanishing.",
    "Узнайте истории брендов и познакомьтесь с продукцией.",
    "Discover our brand stories and explore their products.",
  ],
  ["COMFI FOODS brendi", "Бренд COMFI FOODS", "A COMFI FOODS brand"],
  ["Brend sayti ↗", "Сайт бренда ↗", "Brand website ↗"],
  ["Mahsulotlar ↗", "Продукция ↗", "Products ↗"],
  ["{name} mahsulotlari", "Продукция {name}", "{name} products"],
  [
    "Bu brend mahsulotlari hali qo‘shilmagan.",
    "Продукция этого бренда пока не добавлена.",
    "Products for this brand have not been added yet.",
  ],
  ["Ma’lumot topilmadi.", "Ничего не найдено.", "Nothing found."],
  [
    "COMFI FOODS brendlar oilasi bilan tanishing.",
    "Познакомьтесь с семейством брендов COMFI FOODS.",
    "Meet the COMFI FOODS family of brands.",
  ],
  [
    "COMFI FOODS telefon raqami, manzili va emaili.",
    "Телефон, адрес и электронная почта COMFI FOODS.",
    "COMFI FOODS phone number, address and email.",
  ],
  [
    "COMFI FOODS distribyutorlik va hamkorlik so‘rovi.",
    "Заявка на дистрибуцию и сотрудничество с COMFI FOODS.",
    "COMFI FOODS distribution and partnership enquiries.",
  ],
  [
    "COMFI FOODS — brendlar va mahsulotlar",
    "COMFI FOODS — бренды и продукция",
    "COMFI FOODS — brands and products",
  ],
  [
    "COMFI FOODS brendlari va mahsulot katalogi.",
    "Бренды и каталог продукции COMFI FOODS.",
    "COMFI FOODS brands and product catalogue.",
  ],
  [
    "Barcha huquqlar himoyalangan.",
    "Все права защищены.",
    "All rights reserved.",
  ],
  ["Open in Maps", "Открыть карту", "Open in Maps"],
  ["COMFI FOODS manzili", "Адрес COMFI FOODS", "COMFI FOODS location"],
  [
    "TOSHKENT SHAHRI, YANGIHAYOT TUMANI, FAYZLI MFY, RAYXON KO'CHASI, 107.",
    "Г. ТАШКЕНТ, ЯНГИХАЁТСКИЙ РАЙОН, МАХАЛЛЯ ФАЙЗЛИ, УЛ. РАЙХОН, 107.",
    "107 RAYXON STREET, FAYZLI NEIGHBOURHOOD, YANGIHAYOT DISTRICT, TASHKENT.",
  ],
  ["Sahifa topilmadi", "Страница не найдена", "Page not found"],
  [
    "Havolani tekshiring yoki bosh sahifaga qayting.",
    "Проверьте ссылку или вернитесь на главную.",
    "Check the link or return to the home page.",
  ],
  ["Bosh sahifa ↗", "На главную ↗", "Home ↗"],
  ["Yuklanmoqda…", "Загрузка…", "Loading…"],
  [
    "{number}-rasmni ko‘rsatish",
    "Показать изображение {number}",
    "Show image {number}",
  ],
  ["Mevali quvonch", "Фруктовая радость", "Fruity delight"],
  ["Lollipop mix", "Ассорти леденцов", "Lollipop mix"],
  ["Mevali saqich", "Фруктовая жевательная резинка", "Fruit chewing gum"],
  ["Qarsildoq chips", "Хрустящие чипсы", "Crispy chips"],
  ["Issiq lapsha", "Горячая лапша", "Hot noodles"],
  [
    "Paprika & Pishloq Crunch",
    "Хрустящие снеки с паприкой и сыром",
    "Paprika & Cheese Crunch",
  ],
  ["Yalpizli Muz Bo‘roni", "Мятная ледяная буря", "Mint ice storm"],
  ["Mint mix", "Мятное ассорти", "Mint mix"],
  ["Nordik Mevali Ayiqchalar", "Нордик фруктовые мишки", "Nordic fruit bears"],
  [
    "Karamelli Meva Buketi",
    "Карамельный фруктовый букет",
    "Caramel fruit bouquet",
  ],
  ["Shirinliklar", "Сладости", "Sweets"],
  [
    "Saqichlar, lollipopl ar va qandolat mahsulotlari.",
    "Жевательная резинка, леденцы и кондитерские изделия.",
    "Chewing gum, lollipops and confectionery.",
  ],
  [
    "Saqichlar, lollipoplar va qandolat mahsulotlari.",
    "Жевательная резинка, леденцы и кондитерские изделия.",
    "Chewing gum, lollipops and confectionery.",
  ],
  [
    "Mevali saqich va lollipoplar.",
    "Фруктовая жевательная резинка и леденцы.",
    "Fruit chewing gum and lollipops.",
  ],
  ["Rang-barang shirinliklar.", "Разноцветные сладости.", "Colourful sweets."],
  [
    "Chips va tez tayyorlanadigan taomlar.",
    "Чипсы и блюда быстрого приготовления.",
    "Chips and instant meals.",
  ],
  [
    "Tez tayyorlanadigan lapsha.",
    "Лапша быстрого приготовления.",
    "Instant noodles.",
  ],
  ["Qarsildoq gazaklar.", "Хрустящие снеки.", "Crunchy snacks."],
  [
    "Tetiklantiruvchi saqichlar.",
    "Освежающая жевательная резинка.",
    "Refreshing chewing gum.",
  ],
  [
    "Yalpizli shirinliklar va saqichlar.",
    "Мятные сладости и жевательная резинка.",
    "Mint sweets and chewing gum.",
  ],
  ["Yangiliklar", "Новости", "News"],
  ["← Yangiliklar", "← Новости", "← News"],
  ["COMFI kundaligi", "Дневник COMFI", "COMFI journal"],
  ["Yangiliklar va voqealar", "Новости и события", "News and events"],
  ["O‘qish ↗", "Читать ↗", "Read more ↗"],
  [
    "Yangiliklar hali e’lon qilinmagan.",
    "Новости пока не опубликованы.",
    "No news has been published yet.",
  ],
  ["COMFI FOODS yangiliklari.", "Новости COMFI FOODS.", "COMFI FOODS news."],
  ["COMFI FOODS yangiliklari", "Новости COMFI FOODS", "COMFI FOODS news"],
  [
    "Ishlab chiqarish va sifat",
    "Производство и качество",
    "Production and quality",
  ],
  [
    "Sifat har bir bosqichda",
    "Качество на каждом этапе",
    "Quality at every stage",
  ],
  [
    "COMFI FOODS ishlab chiqarish va sifat nazorati.",
    "Производство и контроль качества COMFI FOODS.",
    "COMFI FOODS production and quality control.",
  ],
  [
    "Ishlab chiqarish jarayonlari",
    "Производственные процессы",
    "Production processes",
  ],
  [
    "Sifat nazorati va hujjatlar",
    "Контроль качества и документация",
    "Quality control and documentation",
  ],
  ["Qadoqlash va saqlash", "Упаковка и хранение", "Packaging and storage"],
  [
    "Ishlab chiqarish jarayonlari, qadoqlash va sifat nazorati haqida tasdiqlangan ma’lumotlar tayyorlanmoqda. Sertifikatlar va ishlab chiqarish ko‘rsatkichlari tekshirilgan hujjatlar asosida qo‘shiladi.",
    "Подтверждённая информация о производстве, упаковке и контроле качества готовится. Сертификаты и показатели будут добавлены на основе проверенных документов.",
    "Verified information about production, packaging and quality control is being prepared. Certificates and production figures will be added based on verified documentation.",
  ],
  [
    "Texnologik liniyalar va ishlab chiqarish imkoniyatlari haqidagi tasdiqlangan ma’lumotlar shu bo‘limga qo‘shiladi.",
    "В этом разделе появится подтверждённая информация о технологических линиях и производственных возможностях.",
    "Verified information about production lines and capacity will be added here.",
  ],
  [
    "Sertifikatlar faqat tekshirilgan hujjatlar asosida e’lon qilinadi. Hozircha tasdiqlangan sertifikatlar joylanmagan.",
    "Сертификаты публикуются только на основе проверенных документов. Подтверждённые сертификаты пока не добавлены.",
    "Certificates are published only from verified documents. No verified certificates have been added yet.",
  ],
  [
    "Mahsulotga xos qadoqlash va saqlash shartlari katalogdagi mahsulot sahifalarida ko‘rsatiladi.",
    "Условия упаковки и хранения указаны на страницах продукции в каталоге.",
    "Product-specific packaging and storage conditions are listed on product pages in the catalogue.",
  ],
];
const normalize = (text: string) =>
  text.trim().replace(/[‘’]/g, "'").replace(/\s+/g, " ");
const dictionary = new Map(
  phrases.map(([uz, ru, en]) => [normalize(uz), { ru, en }]),
);
export function translate(
  text: string,
  locale: Locale,
  values: Record<string, string | number> = {},
) {
  const translated =
    locale === "uz" ? undefined : dictionary.get(normalize(text))?.[locale];
  const result =
    translated === undefined
      ? text
      : `${text.match(/^\s*/)?.[0] || ""}${translated}${text.match(/\s*$/)?.[0] || ""}`;
  return result.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match,
  );
}
export const translator =
  (locale: Locale) =>
  (text: string, values?: Record<string, string | number>) =>
    translate(text, locale, values);
export function productCount(count: number, locale: Locale) {
  if (locale === "uz") return `${count} ta mahsulot`;
  if (locale === "en")
    return `${count} ${count === 1 ? "product" : "products"}`;
  const form = new Intl.PluralRules("ru").select(count);
  return `${count} ${form === "one" ? "товар" : form === "few" ? "товара" : "товаров"}`;
}
export function localizeRecord<T>(value: T, locale: Locale): T {
  if (locale === "uz" || value == null || value instanceof Date) return value;
  if (typeof value === "string") return translate(value, locale) as T;
  if (Array.isArray(value))
    return value.map((item) => localizeRecord(item, locale)) as T;
  if (typeof value !== "object") return value;
  const record = value as Record<string, unknown>;
  const fixedKeys = [
    "id",
    "key",
    "slug",
    "brandId",
    "categoryId",
    "productId",
    "sku",
    "barcode",
    "icon",
    "value",
    "url",
    "imageUrl",
    "featuredImage",
    "heroImage",
    "logo",
    "specificationFile",
    "websiteUrl",
    "instagramUrl",
    "email",
    "phone",
    "translations",
    "relatedIds",
  ];
  const result = Object.fromEntries(
    Object.entries(record).map(([key, item]) => [
      key,
      fixedKeys.includes(key) ? item : localizeRecord(item, locale),
    ]),
  );
  const translations = record.translations as
    Record<string, unknown> | undefined;
  const override = translations?.[locale];
  if (override && typeof override === "object" && !Array.isArray(override)) {
    for (const [key, text] of Object.entries(override))
      if (
        [
          "name",
          "title",
          "body",
          "shortDescription",
          "description",
          "seoTitle",
          "seoDescription",
          "imageAlt",
          "excerpt",
          "content",
          "data",
        ].includes(key) &&
        text !== "" &&
        text != null
      )
        if (
          key === "data" &&
          typeof text === "object" &&
          !Array.isArray(text)
        ) {
          const base = result.data as Record<string, unknown>;
          const translated = text as Record<string, unknown>;
          result.data = { ...base, ...translated };
          if (
            Array.isArray(base?.statistics) &&
            Array.isArray(translated.statistics)
          ) {
            (result.data as Record<string, unknown>).statistics =
              base.statistics.map((stat, index) => {
                const custom = (translated.statistics as unknown[])[index];
                return {
                  ...stat,
                  ...(custom && typeof custom === "object"
                    ? Object.fromEntries(
                        Object.entries(custom).filter(
                          ([key, value]) =>
                            ["unit", "label", "description"].includes(key) &&
                            value !== "",
                        ),
                      )
                    : {}),
                };
              });
          }
        } else result[key] = text;
  }
  return result as T;
}
