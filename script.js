const currencies = [
  { code: "EGP", name: "جنيه مصر", country: "مصر", flag: "🇪🇬", rate: 1 },
  { code: "USD", name: "دولار أمريكي", country: "الولايات المتحدة", flag: "🇺🇸", rate: 0.021 },
  { code: "EUR", name: "يورو", country: "أوروبا", flag: "🇪🇺", rate: 0.019 },
  { code: "GBP", name: "جنيه إسترليني", country: "المملكة المتحدة", flag: "🇬🇧", rate: 0.016 },
  { code: "SAR", name: "ريال سعودي", country: "السعودية", flag: "🇸🇦", rate: 0.079 },
  { code: "AED", name: "درهم إماراتي", country: "الإمارات", flag: "🇦🇪", rate: 0.077 },
  { code: "KWD", name: "دينار كويتي", country: "الكويت", flag: "🇰🇼", rate: 0.0064 },
  { code: "QAR", name: "ريال قطري", country: "قطر", flag: "🇶🇦", rate: 0.076 },
  { code: "BHD", name: "دينار بحريني", country: "البحرين", flag: "🇧🇭", rate: 0.0079 },
  { code: "OMR", name: "ريال عماني", country: "عُمان", flag: "🇴🇲", rate: 0.0081 },
  { code: "JOD", name: "دينار أردني", country: "الأردن", flag: "🇯🇴", rate: 0.015 },
  { code: "IQD", name: "دينار عراقي", country: "العراق", flag: "🇮🇶", rate: 27.5 },
  { code: "TRY", name: "ليرة تركية", country: "تركيا", flag: "🇹🇷", rate: 0.92 },
  { code: "RUB", name: "روبل روسي", country: "روسيا", flag: "🇷🇺", rate: 1.98 },
  { code: "CNY", name: "يوان صيني", country: "الصين", flag: "🇨🇳", rate: 0.15 },
  { code: "JPY", name: "ين ياباني", country: "اليابان", flag: "🇯🇵", rate: 3.25 },
  { code: "KRW", name: "وون كوري", country: "كوريا الجنوبية", flag: "🇰🇷", rate: 29.2 },
  { code: "INR", name: "روبية هندية", country: "الهند", flag: "🇮🇳", rate: 1.82 },
  { code: "CAD", name: "دولار كندي", country: "كندا", flag: "🇨🇦", rate: 0.029 },
  { code: "AUD", name: "دولار أسترالي", country: "أستراليا", flag: "🇦🇺", rate: 0.032 },
  { code: "CHF", name: "فرنك سويسري", country: "سويسرا", flag: "🇨🇭", rate: 0.017 },
  { code: "SEK", name: "كرونة سويدية", country: "السويد", flag: "🇸🇪", rate: 0.20 },
  { code: "NOK", name: "كرونة نرويجية", country: "النرويج", flag: "🇳🇴", rate: 0.21 },
  { code: "DKK", name: "كرونة دنماركية", country: "الدنمارك", flag: "🇩🇰", rate: 0.14 },
  { code: "BRL", name: "ريال برازيلي", country: "البرازيل", flag: "🇧🇷", rate: 0.11 },
  { code: "MXN", name: "بيزو مكسيكي", country: "المكسيك", flag: "🇲🇽", rate: 0.38 },
  { code: "ZAR", name: "راند جنوب أفريقي", country: "جنوب أفريقيا", flag: "🇿🇦", rate: 0.38 },
  { code: "NGN", name: "نايرا نيجيرية", country: "نيجيريا", flag: "🇳🇬", rate: 33.6 },
  { code: "MAD", name: "درهم مغربي", country: "المغرب", flag: "🇲🇦", rate: 0.19 },
  { code: "TND", name: "دينار تونسي", country: "تونس", flag: "🇹🇳", rate: 0.062 },
  { code: "DZD", name: "دينار جزائري", country: "الجزائر", flag: "🇩🇿", rate: 2.75 },
  { code: "LYD", name: "دينار ليبي", country: "ليبيا", flag: "🇱🇾", rate: 0.105 },
  { code: "PEN", name: "سول بيروفي", country: "بيرو", flag: "🇵🇪", rate: 0.078 },
  { code: "IDR", name: "روبية إندونيسية", country: "إندونيسيا", flag: "🇮🇩", rate: 350 },
  { code: "THB", name: "بات تايلاندي", country: "تايلاند", flag: "🇹🇭", rate: 0.68 },
  { code: "CZK", name: "كرونة تشيكية", country: "التشيك", flag: "🇨🇿", rate: 0.21 },
  { code: "PLN", name: "زلوتي بولندي", country: "بولندا", flag: "🇵🇱", rate: 12 },
  { code: "NZD", name: "دولار نيوزيلندي", country: "نيوزيلندا", flag: "🇳🇿", rate: 29 },
  { code: "VND", name: "دونغ فيتنامي", country: "فيتنام", flag: "🇻🇳", rate: 0.0019 },
  { code: "NPR", name: "روبية نيبالية", country: "نيبال", flag: "🇳🇵", rate: 0.36 },
  { code: "LKR", name: "روبية سريلانكية", country: "سريلانكا", flag: "🇱🇰", rate: 0.16 },
  { code: "KES", name: "شلن كيني", country: "كينيا", flag: "🇰🇪", rate: 0.38 },
  { code: "ARS", name: "بيزو أرجنتيني", country: "الأرجنتين", flag: "🇦🇷", rate: 0.035 },
  { code: "CLP", name: "بيزو تشيلي", country: "تشيلي", flag: "🇨🇱", rate: 0.054 },
  { code: "BOB", name: "بوليفيانو بوليفي", country: "بوليفيا", flag: "🇧🇴", rate: 7.3 },
  { code: "COP", name: "بيزو كولومبي", country: "كولومبيا", flag: "🇨🇴", rate: 0.012 },
  { code: "CRC", name: "كولون كوستاريكي", country: "كوستاريكا", flag: "🇨🇷", rate: 0.1 },
  { code: "GTQ", name: "كيتزال غواتيمالي", country: "غواتيمالا", flag: "🇬🇹", rate: 6.4 },
  { code: "JMD", name: "دولار جامايكي", country: "جامايكا", flag: "🇯🇲", rate: 0.3 },
  { code: "ISK", name: "كرونة آيسلندية", country: "آيسلندا", flag: "🇮🇸", rate: 0.37 },
  { code: "HUF", name: "فورنت مجري", country: "المجر", flag: "🇭🇺", rate: 0.13 },
  { code: "RON", name: "ليو روماني", country: "رومانيا", flag: "🇷🇴", rate: 10.1 },
  { code: "ETB", name: "بير إثيوبي", country: "إثيوبيا", flag: "🇪🇹", rate: 0.35 },
  { code: "TZS", name: "شلن تنزاني", country: "تنزانيا", flag: "🇹🇿", rate: 0.019 },
  { code: "UGX", name: "شلن أوغندي", country: "أوغندا", flag: "🇺🇬", rate: 0.012 },
  { code: "RWF", name: "فرنك رواندي", country: "رواندا", flag: "🇷🇼", rate: 0.036 },
  { code: "GHS", name: "سيدي غاني", country: "غانا", flag: "🇬🇭", rate: 3.2 },
  { code: "XOF", name: "فرنك غرب أفريقي", country: "السنغال", flag: "🇸🇳", rate: 0.083 },
  { code: "MGA", name: "أرياري مدغشقري", country: "مدغشقر", flag: "🇲🇬", rate: 0.01 },
  { code: "PHP", name: "بيزو فلبيني", country: "الفلبين", flag: "🇵🇭", rate: 0.85 },
  { code: "MYR", name: "رينغيت ماليزي", country: "ماليزيا", flag: "🇲🇾", rate: 11.3 },
  { code: "SGD", name: "دولار سنغافوري", country: "سنغافورة", flag: "🇸🇬", rate: 36.5 },
  { code: "LAK", name: "كيب لاوسي", country: "لاوس", flag: "🇱🇦", rate: 0.0023 },
  { code: "MMK", name: "كيات ميانماري", country: "ميانمار", flag: "🇲🇲", rate: 0.024 },
  { code: "BDT", name: "تاكا بنغلاديشي", country: "بنغلاديش", flag: "🇧🇩", rate: 0.43 },
  { code: "PKR", name: "روبية باكستانية", country: "باكستان", flag: "🇵🇰", rate: 0.18 },
  { code: "UZS", name: "سوم أوزبكي", country: "أوزبكستان", flag: "🇺🇿", rate: 0.0039 },
  { code: "KZT", name: "تينغ كازاخستاني", country: "كازاخستان", flag: "🇰🇿", rate: 0.1 },
  { code: "IRR", name: "ريال إيراني", country: "إيران", flag: "🇮🇷", rate: 0.00004 }
];

let activeCurrency = currencies[0];

const countryRegionCodes = {
  Egypt: "EG", Italy: "IT", Greece: "GR", China: "CN", India: "IN", Japan: "JP", Mexico: "MX",
  Peru: "PE", Turkey: "TR", France: "FR", Spain: "ES", "United States": "US", Brazil: "BR",
  Jordan: "JO", Morocco: "MA", Cambodia: "KH", Indonesia: "ID", Thailand: "TH",
  "United Kingdom": "GB", "Saudi Arabia": "SA"
};

const worldCountries = [
  { id: "egypt", name: { ar: "مصر", en: "Egypt", es: "Egipto", ru: "Египет", zh: "埃及" } },
  { id: "italy", name: { ar: "إيطاليا", en: "Italy", es: "Italia", ru: "Италия", zh: "意大利" } },
  { id: "greece", name: { ar: "اليونان", en: "Greece", es: "Grecia", ru: "Греция", zh: "希腊" } },
  { id: "china", name: { ar: "الصين", en: "China", es: "China", ru: "Китай", zh: "中国" } },
  { id: "india", name: { ar: "الهند", en: "India", es: "India", ru: "Индия", zh: "印度" } },
  { id: "japan", name: { ar: "اليابان", en: "Japan", es: "Japón", ru: "Япония", zh: "日本" } },
  { id: "mexico", name: { ar: "المكسيك", en: "Mexico", es: "México", ru: "Мексика", zh: "墨西哥" } },
  { id: "peru", name: { ar: "بيرو", en: "Peru", es: "Perú", ru: "Перу", zh: "秘鲁" } },
  { id: "turkey", name: { ar: "تركيا", en: "Turkey", es: "Turquía", ru: "Турция", zh: "土耳其" } },
  { id: "france", name: { ar: "فرنسا", en: "France", es: "Francia", ru: "Франция", zh: "法国" } },
  ...((window.WORLD_GUIDE_ADDITIONAL_DATA?.countries) || [])
];

const mapLabels = {
  ar: "الموقع",
  en: "Location",
  es: "Ubicación",
  ru: "Местоположение",
  zh: "位置",
  fr: "Emplacement",
  ja: "場所",
  ko: "위치"
};

const learnMoreLabels = {
  ar: "اعرف أكتر",
  en: "Learn more",
  es: "Saber más",
  ru: "Подробнее",
  zh: "了解更多",
  fr: "En savoir plus",
  ja: "詳しく見る",
  ko: "자세히 보기"
};

const worldLandmarks = [
  {
    id: "colosseum", country: "italy", name: { ar: "الكولوسيوم", en: "Colosseum" }, city: { ar: "روما", en: "Rome" },
    category: { ar: "مدرج روماني", en: "Roman amphitheatre" },
    description: { ar: "مدرج روماني ضخم في قلب روما، اشتهر بعمارته وأحداثه التاريخية.", en: "A monumental Roman amphitheatre in the heart of Rome, renowned for its architecture and history." },
    history: { ar: "افتُتح في القرن الأول الميلادي، واستضاف العروض العامة في روما القديمة.", en: "Opened in the first century CE, it hosted public spectacles in ancient Rome." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Colosseum_in_Rome-April_2007-1-_copie_2B.jpg/960px-Colosseum_in_Rome-April_2007-1-_copie_2B.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Colosseum_in_Rome%2C_Italy_-_April_2007.jpg/960px-Colosseum_in_Rome%2C_Italy_-_April_2007.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Cross_Colosseum_Rome_Italy.jpg/960px-Cross_Colosseum_Rome_Italy.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Rome_Colosseum_001.jpg/960px-Rome_Colosseum_001.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Colosseum_of_Rome%2C_Italy.jpg/960px-Colosseum_of_Rome%2C_Italy.jpg"
    ]
  },
  {
    id: "pompeii", country: "italy", name: { ar: "آثار بومبي", en: "Pompeii" }, city: { ar: "نابولي", en: "Naples" },
    category: { ar: "مدينة أثرية", en: "Ancient city" },
    description: { ar: "مدينة رومانية محفوظة على نحو استثنائي، تكشف تفاصيل الحياة اليومية قبل ثوران فيزوف.", en: "An exceptionally preserved Roman city revealing daily life before Mount Vesuvius erupted." },
    history: { ar: "دفنها ثوران بركان فيزوف عام 79 ميلاديًا، وحفظت طبقات الرماد شوارعها ومبانيها.", en: "The eruption of Mount Vesuvius buried the city in 79 CE, preserving streets and buildings beneath ash." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Amphitheatre_of_Pompeii%2C_Exterior%2C_Sunset.jpg/960px-Amphitheatre_of_Pompeii%2C_Exterior%2C_Sunset.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Amphitheatre_of_Pompeii%2C_Exterior%2C_Noon.jpg/960px-Amphitheatre_of_Pompeii%2C_Exterior%2C_Noon.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Entrance_to_Pompeii_IMG_0033.JPG/960px-Entrance_to_Pompeii_IMG_0033.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Entrance_to_Pompeii_IMG_0034.JPG/960px-Entrance_to_Pompeii_IMG_0034.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Ancient_Roman_Pompeii_-_Pompeji_-_Campania_-_Italy_-_July_10th_2013_-_06.jpg/960px-Ancient_Roman_Pompeii_-_Pompeji_-_Campania_-_Italy_-_July_10th_2013_-_06.jpg"
    ]
  },
  {
    id: "acropolis", country: "greece", name: { ar: "الأكروبوليس", en: "Acropolis of Athens" }, city: { ar: "أثينا", en: "Athens" },
    category: { ar: "موقع أثري", en: "Ancient citadel" },
    description: { ar: "قلعة أثرية تعلو أثينا وتضم البارثينون ومعابد ترمز إلى الحضارة الإغريقية.", en: "An ancient citadel above Athens, home to the Parthenon and temples of classical Greece." },
    history: { ar: "ازدهر مجمع الأكروبوليس في القرن الخامس قبل الميلاد، وأصبح رمزًا بارزًا للفن الإغريقي القديم.", en: "The Acropolis flourished in the fifth century BCE and became a defining monument of ancient Greek art." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Attica_06-13_Athens_50_View_from_Philopappos_-_Acropolis_Hill.jpg/960px-Attica_06-13_Athens_50_View_from_Philopappos_-_Acropolis_Hill.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Erechtheum_Acropolis_Athens_evening_moon.jpg/960px-Erechtheum_Acropolis_Athens_evening_moon.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/20101024_Acropolis_panoramic_view_from_Areopagus_hill_Athens_Greece.jpg/960px-20101024_Acropolis_panoramic_view_from_Areopagus_hill_Athens_Greece.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/1029_Acropolis_of_Athens_in_Greece_at_night_Photo_by_Giles_Laurent.jpg/960px-1029_Acropolis_of_Athens_in_Greece_at_night_Photo_by_Giles_Laurent.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Erechtheum_Acropolis_Athens.jpg/960px-Erechtheum_Acropolis_Athens.jpg"
    ]
  },
  {
    id: "delphi", country: "greece", name: { ar: "دلفي", en: "Delphi" }, city: { ar: "دلفي", en: "Delphi" },
    category: { ar: "معبد وموقع أثري", en: "Sanctuary and archaeological site" },
    description: { ar: "موقع جبلي مهيب كان من أهم مراكز العبادة والاستشارة في العالم الإغريقي.", en: "A dramatic mountain sanctuary that was one of the ancient Greek world's most important sacred sites." },
    history: { ar: "احتضن معبد أبولو وكاهنة دلفي، وقصده الزوار من مدن إغريقية كثيرة.", en: "Delphi housed the sanctuary of Apollo and its oracle, drawing visitors from across the Greek world." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Delphi_BW_2017-10-08_11-25-43.jpg/960px-Delphi_BW_2017-10-08_11-25-43.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Delphi_BW_2017-10-08_11-40-49.jpg/960px-Delphi_BW_2017-10-08_11-40-49.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Delphi_BW_2017-10-08_11-49-24.jpg/960px-Delphi_BW_2017-10-08_11-49-24.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Delphi_BW_2017-10-08_11-44-18.jpg/960px-Delphi_BW_2017-10-08_11-44-18.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Delphi_BW_2017-10-08_11-57-46.jpg/960px-Delphi_BW_2017-10-08_11-57-46.jpg"
    ]
  },
  {
    id: "great-wall", country: "china", name: { ar: "سور الصين العظيم", en: "Great Wall of China" }, city: { ar: "بادالينغ", en: "Badaling" },
    category: { ar: "تحصينات تاريخية", en: "Historic fortification" },
    description: { ar: "تحصينات متعرجة تمتد عبر الجبال والوديان، وتقدم مشاهد واسعة للريف الصيني.", en: "A vast chain of fortifications winding over mountains and valleys with sweeping countryside views." },
    history: { ar: "بُنيت أجزاء السور في عصور مختلفة، وأُعيد تشييد قطاعات بارزة في عهد أسرة مينغ.", en: "Sections were built across many eras, with major stretches rebuilt during the Ming dynasty." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Badaling_China_Great-Wall-of-China-01.jpg/960px-Badaling_China_Great-Wall-of-China-01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/20090529_Great_Wall_8185.jpg/960px-20090529_Great_Wall_8185.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Badaling_China_Great-Wall-of-China-06.jpg/960px-Badaling_China_Great-Wall-of-China-06.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Great_Wall_of_China_July_2006.JPG/960px-Great_Wall_of_China_July_2006.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Badaling_China_Great-Wall-of-China-07.jpg/960px-Badaling_China_Great-Wall-of-China-07.jpg"
    ]
  },
  {
    id: "forbidden-city", country: "china", name: { ar: "المدينة المحرمة", en: "Forbidden City" }, city: { ar: "بكين", en: "Beijing" },
    category: { ar: "قصر إمبراطوري", en: "Imperial palace" },
    description: { ar: "مجمع قصور وبوابات وساحات فخمة في قلب بكين، يعكس تقاليد العمارة الإمبراطورية.", en: "A grand complex of palaces, gates and courtyards in central Beijing, showcasing imperial architecture." },
    history: { ar: "كانت مقرًا للأباطرة الصينيين من القرن الخامس عشر حتى أوائل القرن العشرين.", en: "It served as the home of China's emperors from the fifteenth century until the early twentieth century." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Sunset_of_the_Forbidden_City_2006.JPG/960px-Sunset_of_the_Forbidden_City_2006.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Beijing_forbidden_city_Belvedere_of_Embodying_Benevolence-20071018-RM-142403.jpg/960px-Beijing_forbidden_city_Belvedere_of_Embodying_Benevolence-20071018-RM-142403.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/The_Forbidden_City_-_View_from_Coal_Hill.jpg/960px-The_Forbidden_City_-_View_from_Coal_Hill.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Beijing_Forbidden_City_water_vessel-20071018-RM-150052.jpg/960px-Beijing_Forbidden_City_water_vessel-20071018-RM-150052.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Beijing_Forbidden_City_Hall_of_Central_Harmony_terraces-20071018-RM-143736.jpg/960px-Beijing_Forbidden_City_Hall_of_Central_Harmony_terraces-20071018-RM-143736.jpg"
    ]
  },
  {
    id: "taj-mahal", country: "india", name: { ar: "تاج محل", en: "Taj Mahal" }, city: { ar: "أغرا", en: "Agra" },
    category: { ar: "ضريح تاريخي", en: "Historic mausoleum" },
    description: { ar: "ضريح من الرخام الأبيض تحيط به حدائق وبرك عاكسة على ضفاف نهر يامونا.", en: "A white-marble mausoleum set among gardens and reflecting pools beside the Yamuna River." },
    history: { ar: "أمر الإمبراطور شاه جهان ببنائه في القرن السابع عشر تخليدًا لذكرى زوجته ممتاز محل.", en: "Emperor Shah Jahan commissioned it in the seventeenth century in memory of Mumtaz Mahal." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Taj_Mahal%2C_Agra%2C_India_edit2.jpg/960px-Taj_Mahal%2C_Agra%2C_India_edit2.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Taj_Mahal_Sunset.jpg/960px-Taj_Mahal_Sunset.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Taj_Mahal_in_March_2004.jpg/960px-Taj_Mahal_in_March_2004.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/El_Taj_Mahal-Agra_India0023.JPG/960px-El_Taj_Mahal-Agra_India0023.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Taj_Mahal_N-UP-A28-a.jpg/960px-Taj_Mahal_N-UP-A28-a.jpg"
    ]
  },
  {
    id: "hampi", country: "india", name: { ar: "آثار هامبي", en: "Hampi" }, city: { ar: "كارناتاكا", en: "Karnataka" },
    category: { ar: "مدينة أثرية", en: "Ancient city" },
    description: { ar: "مدينة أثرية بين الصخور والمعابد والقصور، وسط مشهد طبيعي فريد في جنوب الهند.", en: "A historic city of temples, palaces and boulder-strewn landscapes in southern India." },
    history: { ar: "كانت هامبي عاصمة مملكة فيجاياناغارا، وازدهرت كمركز تجاري وثقافي في العصور الوسطى.", en: "Hampi was the capital of the Vijayanagara Empire and flourished as a medieval cultural and trading center." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Hampi%2C_India%2C_Rocky_landscape_of_Hampi%2C_Granite_rocks_of_Matanga_Hill.jpg/960px-Hampi%2C_India%2C_Rocky_landscape_of_Hampi%2C_Granite_rocks_of_Matanga_Hill.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Krishna_Pushkarani_-_Hampi_Ruins.jpg/960px-Krishna_Pushkarani_-_Hampi_Ruins.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Hampi_-_Uddana_Veerabhadra_Temple_-_Hanuman_-_2.jpg/960px-Hampi_-_Uddana_Veerabhadra_Temple_-_Hanuman_-_2.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Hampi%2C_India%2C_Temple_on_top_of_Matanga_Hill.jpg/960px-Hampi%2C_India%2C_Temple_on_top_of_Matanga_Hill.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Hampi%2C_India%2C_Lotus_Mahal.jpg/960px-Hampi%2C_India%2C_Lotus_Mahal.jpg"
    ]
  },
  {
    id: "fushimi-inari", country: "japan", name: { ar: "ضريح فوشيمي إيناري", en: "Fushimi Inari Shrine" }, city: { ar: "كيوتو", en: "Kyoto" },
    category: { ar: "ضريح شنتوي", en: "Shinto shrine" },
    description: { ar: "مسارات جبلية تصطف على جانبيها آلاف البوابات الحمراء في واحد من أشهر مشاهد كيوتو.", en: "Mountain paths lined with thousands of red torii gates create one of Kyoto's best-known sights." },
    history: { ar: "يعود تأسيس الضريح إلى القرن الثامن، وهو مكرس لإيناري إله الأرز والازدهار.", en: "Founded in the eighth century, the shrine is dedicated to Inari, deity of rice and prosperity." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Torii_path_with_lantern_at_Fushimi_Inari_Taisha_Shrine%2C_Kyoto%2C_Japan.jpg/960px-Torii_path_with_lantern_at_Fushimi_Inari_Taisha_Shrine%2C_Kyoto%2C_Japan.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/KyotoFushimiInariLarge.jpg/960px-KyotoFushimiInariLarge.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Inscriptions_on_torii%2C_Fushimi_Inari_shrine%2C_Kyoto.jpg/960px-Inscriptions_on_torii%2C_Fushimi_Inari_shrine%2C_Kyoto.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Fushimi_Inari-taisha%2C_Kyoto%2C_20240818_1343_4411.jpg/960px-Fushimi_Inari-taisha%2C_Kyoto%2C_20240818_1343_4411.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Torii_gate%2C_Fushimi_Inari-taisha%2C_Kyoto%2C_20240818_1342_4405.jpg/960px-Torii_gate%2C_Fushimi_Inari-taisha%2C_Kyoto%2C_20240818_1342_4405.jpg"
    ]
  },
  {
    id: "himeji-castle", country: "japan", name: { ar: "قلعة هيميجي", en: "Himeji Castle" }, city: { ar: "هيميجي", en: "Himeji" },
    category: { ar: "قلعة تاريخية", en: "Historic castle" },
    description: { ar: "قلعة يابانية بارزة بجدرانها البيضاء وأبراجها المتدرجة وحدائقها التاريخية.", en: "A landmark Japanese castle known for its white walls, layered towers and historic gardens." },
    history: { ar: "تطورت القلعة إلى شكلها الحالي في أوائل القرن السابع عشر، ونجت من الحروب والكوارث.", en: "The castle took its present form in the early seventeenth century and survived wars and disasters." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Ch%C3%A2teau_de_Himeji02.jpg/960px-Ch%C3%A2teau_de_Himeji02.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Himeji_Castle_0804_1.jpg/960px-Himeji_Castle_0804_1.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Himeji_Castle_The_Keep_Towers.jpg/960px-Himeji_Castle_The_Keep_Towers.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Himeji_Castle%2C_November_2016_-02.jpg/960px-Himeji_Castle%2C_November_2016_-02.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Japan_040416_Himeji_Castle_005.jpg/960px-Japan_040416_Himeji_Castle_005.jpg"
    ]
  },
  {
    id: "chichen-itza", country: "mexico", name: { ar: "تشيشن إيتزا", en: "Chichen Itza" }, city: { ar: "يوكاتان", en: "Yucatán" },
    category: { ar: "مدينة حضارة المايا", en: "Maya archaeological city" },
    description: { ar: "مدينة مايا أثرية تشتهر بهرم إل كاستيو وساحاتها الحجرية الواسعة.", en: "A major Maya archaeological city, famed for El Castillo and its broad ceremonial plazas." },
    history: { ar: "ازدهرت بين القرنين التاسع والثالث عشر، وأصبحت مركزًا سياسيًا وثقافيًا مهمًا.", en: "It flourished between the ninth and thirteenth centuries as an important political and cultural center." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/960px-Chichen_Itza_3.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Chichen_Itza_2.jpg/960px-Chichen_Itza_2.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Chichen_Itza_1.jpg/960px-Chichen_Itza_1.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Chichen_Itza_4.jpg/960px-Chichen_Itza_4.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Templo_el_Castillo_-_Chichen_Itza-Yucatan-Mexico0222.jpg/960px-Templo_el_Castillo_-_Chichen_Itza-Yucatan-Mexico0222.jpg"
    ]
  },
  {
    id: "teotihuacan", country: "mexico", name: { ar: "تيوتيهواكان", en: "Teotihuacan" }, city: { ar: "وادي المكسيك", en: "Valley of Mexico" },
    category: { ar: "مدينة أثرية", en: "Ancient city" },
    description: { ar: "مدينة قديمة ذات أهرامات ضخمة وساحة مركزية، كانت من أكبر مدن أمريكا الوسطى.", en: "An ancient city of monumental pyramids and plazas, once among the largest in Mesoamerica." },
    history: { ar: "بلغت المدينة أوج ازدهارها في القرون الأولى للميلاد، ولا يزال اسم مؤسسيها مجهولًا.", en: "The city reached its height in the early centuries CE; its original founders remain unknown." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Teotihuac%C3%A1n%2C_M%C3%A9xico%2C_2013-10-13%2C_DD_94.JPG/960px-Teotihuac%C3%A1n%2C_M%C3%A9xico%2C_2013-10-13%2C_DD_94.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Teotihuac%C3%A1n%2C_M%C3%A9xico%2C_2013-10-13%2C_DD_71.JPG/960px-Teotihuac%C3%A1n%2C_M%C3%A9xico%2C_2013-10-13%2C_DD_71.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Teotihuac%C3%A1n%2C_M%C3%A9xico%2C_2013-10-13%2C_DD_69.JPG/960px-Teotihuac%C3%A1n%2C_M%C3%A9xico%2C_2013-10-13%2C_DD_69.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Palacio_del_Sol_visto_desde_la_Pir%C3%A1mide_del_Sol%2C_Teotihuacan%2C_M%C3%A9xico..jpg/960px-Palacio_del_Sol_visto_desde_la_Pir%C3%A1mide_del_Sol%2C_Teotihuacan%2C_M%C3%A9xico..jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Skulls_Teotihuacan2020.jpg/960px-Skulls_Teotihuacan2020.jpg"
    ]
  },
  {
    id: "machu-picchu", country: "peru", name: { ar: "ماتشو بيتشو", en: "Machu Picchu" }, city: { ar: "كوسكو", en: "Cusco" },
    category: { ar: "مدينة إنكا أثرية", en: "Inca citadel" },
    description: { ar: "مدينة إنكا حجرية بين قمم الأنديز، تشتهر بمصاطبها وإطلالاتها الجبلية.", en: "A stone Inca citadel among Andean peaks, known for its terraces and mountain views." },
    history: { ar: "شُيدت في القرن الخامس عشر، ثم هُجرت بعد سقوط إمبراطورية الإنكا.", en: "Built in the fifteenth century, it was later abandoned after the fall of the Inca Empire." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_47.JPG/960px-Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_47.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Peru_Machu_Picchu_Sunrise.jpg/960px-Peru_Machu_Picchu_Sunrise.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_60.JPG/960px-Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_60.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Machu_Picchu.png/960px-Machu_Picchu.png",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg/960px-80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg"
    ]
  },
  {
    id: "sacsayhuaman", country: "peru", name: { ar: "ساكسايهوامان", en: "Sacsayhuaman" }, city: { ar: "كوسكو", en: "Cusco" },
    category: { ar: "حصن إنكا", en: "Inca fortress" },
    description: { ar: "مجمع حجري ضخم فوق كوسكو، يلفت النظر بجدرانه المتعرجة وكتله الصخرية الدقيقة.", en: "A monumental stone complex above Cusco, renowned for its zigzag walls and precisely fitted blocks." },
    history: { ar: "بناه الإنكا في القرن الخامس عشر ليكون حصنًا وموقعًا احتفاليًا يطل على عاصمتهم.", en: "Built by the Inca in the fifteenth century as a fortress and ceremonial site overlooking their capital." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_05.JPG/960px-Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_05.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_28-30_PAN.JPG/960px-Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_28-30_PAN.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_31.JPG/960px-Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_31.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_40.JPG/960px-Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_40.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_37.JPG/960px-Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_37.JPG"
    ]
  },
  {
    id: "hagia-sophia", country: "turkey", name: { ar: "آيا صوفيا", en: "Hagia Sophia" }, city: { ar: "إسطنبول", en: "Istanbul" },
    category: { ar: "معلم تاريخي", en: "Historic monument" },
    description: { ar: "معلم معماري بارز بقبة واسعة وفسيفساء، يجمع طبقات من تاريخ إسطنبول.", en: "An architectural landmark with a vast dome and mosaics, reflecting Istanbul's layered history." },
    history: { ar: "شُيدت ككاتدرائية في القرن السادس، ثم عرفت أدوارًا دينية وثقافية متعددة عبر القرون.", en: "Built as a cathedral in the sixth century, it has held several religious and cultural roles over time." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Hagia_Sophia_Mars_2013.jpg/960px-Hagia_Sophia_Mars_2013.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Gaspare_Fossati_-_Louis_Haghe_-_Vue_g%C3%A9n%C3%A9rale_de_la_grande_nef%2C_en_regardant_l%27occident_%28Hagia_Sophia_-_Ayasofya_Mosque_nave%29.jpg/960px-Gaspare_Fossati_-_Louis_Haghe_-_Vue_g%C3%A9n%C3%A9rale_de_la_grande_nef%2C_en_regardant_l%27occident_%28Hagia_Sophia_-_Ayasofya_Mosque_nave%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Hagia-Sophia-Laengsschnitt.jpg/960px-Hagia-Sophia-Laengsschnitt.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Hagia_Sophia_-_coupole.jpg/960px-Hagia_Sophia_-_coupole.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Deesis_mosaic_Hagia_Sophia.jpg/960px-Deesis_mosaic_Hagia_Sophia.jpg"
    ]
  },
  {
    id: "ephesus", country: "turkey", name: { ar: "أفسس", en: "Ephesus" }, city: { ar: "إزمير", en: "Izmir" },
    category: { ar: "مدينة أثرية", en: "Ancient city" },
    description: { ar: "مدينة أثرية واسعة تضم مكتبة سيلسوس والشوارع الرخامية والمدرج الكبير.", en: "A sprawling ancient city with the Library of Celsus, marble streets and a grand theatre." },
    history: { ar: "كانت أفسس مركزًا تجاريًا وثقافيًا مهمًا على ساحل بحر إيجة في العصور اليونانية والرومانية.", en: "Ephesus was an important commercial and cultural center on the Aegean coast in Greek and Roman times." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Ephesus_Celsus_Library_Fa%C3%A7ade.jpg/960px-Ephesus_Celsus_Library_Fa%C3%A7ade.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Ephesus_-_Prytaneion.jpg/960px-Ephesus_-_Prytaneion.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Ephesus_-_Celsus_Library.jpg/960px-Ephesus_-_Celsus_Library.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/8/88/Ephesus_Collosum%2C_Turkey_%2835011%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/b/b2/Ephesus_Collosum%2C_Turkey_%2867416%29.jpg"
    ]
  },
  {
    id: "eiffel-tower", country: "france", name: { ar: "برج إيفل", en: "Eiffel Tower" }, city: { ar: "باريس", en: "Paris" },
    category: { ar: "معلم معماري", en: "Architectural landmark" },
    description: { ar: "برج حديدي شهير يمنح زواره إطلالات واسعة على باريس ونهر السين.", en: "A celebrated iron tower offering sweeping views over Paris and the Seine." },
    history: { ar: "بُني لمعرض باريس العالمي وافتُتح عام 1889، ثم أصبح رمزًا للمدينة.", en: "Built for the 1889 World's Fair, it has become one of the defining symbols of Paris." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Tour_Eiffel_Wikimedia_Commons.jpg/960px-Tour_Eiffel_Wikimedia_Commons.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Paris_-_The_Eiffel_Tower_in_spring_-_2307.jpg/960px-Paris_-_The_Eiffel_Tower_in_spring_-_2307.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Lightning_striking_the_Eiffel_Tower_-_NOAA.jpg/960px-Lightning_striking_the_Eiffel_Tower_-_NOAA.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Reflet-tour-Eiffel-Paris-Luc-Viatour.jpg/960px-Reflet-tour-Eiffel-Paris-Luc-Viatour.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Louis-Emile_Durandelle%2C_The_Eiffel_Tower_-_State_of_the_Construction%2C_1888.jpg/960px-Louis-Emile_Durandelle%2C_The_Eiffel_Tower_-_State_of_the_Construction%2C_1888.jpg"
    ]
  },
  {
    id: "versailles", country: "france", name: { ar: "قصر فرساي", en: "Palace of Versailles" }, city: { ar: "فرساي", en: "Versailles" },
    category: { ar: "قصر وحدائق", en: "Palace and gardens" },
    description: { ar: "قصر ملكي واسع تشتهر قاعاته المزخرفة وحدائقه ونوافيره بتصميمها الباروكي.", en: "A vast royal estate famed for ornate halls, formal gardens and Baroque fountains." },
    history: { ar: "وسّع لويس الرابع عشر القصر في القرن السابع عشر ليصبح مقرًا للملكية الفرنسية.", en: "Louis XIV expanded the palace in the seventeenth century as a seat of the French monarchy." },
    images: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Chateau_Versailles_Galerie_des_Glaces.jpg/960px-Chateau_Versailles_Galerie_des_Glaces.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Palace_of_Versailles%2C_Detail_%282%29.jpg/960px-Palace_of_Versailles%2C_Detail_%282%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Palace_of_Versailles%2C_North_Detail.jpg/960px-Palace_of_Versailles%2C_North_Detail.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Water_reflection_of_the_Orangerie_garden_and_Palace_of_Versailles_with_blue_sky_in_France.jpg/960px-Water_reflection_of_the_Orangerie_garden_and_Palace_of_Versailles_with_blue_sky_in_France.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Main_Fa%C3%A7ade%2C_Palace_of_Versailles%2C_Cour_Royale.jpg/960px-Main_Fa%C3%A7ade%2C_Palace_of_Versailles%2C_Cour_Royale.jpg"
    ]
  }
];

const worldTranslations = {
  es: {
    colosseum: { name: "Coliseo", city: "Roma", category: "Anfiteatro romano", description: "Un monumental anfiteatro romano en el corazón de Roma, célebre por su arquitectura y su historia.", history: "Inaugurado en el siglo I, acogió espectáculos públicos de la antigua Roma." },
    pompeii: { name: "Pompeya", city: "Nápoles", category: "Ciudad antigua", description: "Una ciudad romana excepcionalmente conservada que revela la vida cotidiana antes de la erupción del Vesubio.", history: "La erupción del Vesubio la sepultó en el año 79 y preservó sus calles y edificios bajo la ceniza." },
    acropolis: { name: "Acrópolis de Atenas", city: "Atenas", category: "Ciudadela antigua", description: "Una ciudadela sobre Atenas, hogar del Partenón y de templos de la Grecia clásica.", history: "Floreció en el siglo V a. C. y se convirtió en un símbolo del arte griego antiguo." },
    delphi: { name: "Delfos", city: "Delfos", category: "Santuario arqueológico", description: "Un santuario de montaña que fue uno de los lugares sagrados más importantes de la antigua Grecia.", history: "Albergó el santuario de Apolo y su oráculo, visitados desde todo el mundo griego." },
    "great-wall": { name: "Gran Muralla China", city: "Badaling", category: "Fortificación histórica", description: "Una extensa cadena de fortificaciones que recorre montañas y valles con vistas panorámicas.", history: "Sus tramos se construyeron en distintas épocas y varios fueron reconstruidos durante la dinastía Ming." },
    "forbidden-city": { name: "Ciudad Prohibida", city: "Pekín", category: "Palacio imperial", description: "Un gran conjunto de palacios, puertas y patios en el centro de Pekín, ejemplo de arquitectura imperial.", history: "Fue residencia de los emperadores chinos desde el siglo XV hasta principios del XX." },
    "taj-mahal": { name: "Taj Mahal", city: "Agra", category: "Mausoleo histórico", description: "Un mausoleo de mármol blanco rodeado de jardines y estanques junto al río Yamuna.", history: "El emperador Shah Jahan lo encargó en el siglo XVII en memoria de Mumtaz Mahal." },
    hampi: { name: "Hampi", city: "Karnataka", category: "Ciudad antigua", description: "Una ciudad histórica de templos y palacios entre formaciones rocosas del sur de India.", history: "Fue capital del Imperio Vijayanagara y un importante centro cultural y comercial medieval." },
    "fushimi-inari": { name: "Santuario Fushimi Inari", city: "Kioto", category: "Santuario sintoísta", description: "Senderos de montaña flanqueados por miles de puertas torii rojas, una imagen emblemática de Kioto.", history: "Fundado en el siglo VIII, está dedicado a Inari, deidad del arroz y la prosperidad." },
    "himeji-castle": { name: "Castillo de Himeji", city: "Himeji", category: "Castillo histórico", description: "Un destacado castillo japonés conocido por sus muros blancos, torres escalonadas y jardines.", history: "Adquirió su forma actual a comienzos del siglo XVII y sobrevivió a guerras y desastres." },
    "chichen-itza": { name: "Chichén Itzá", city: "Yucatán", category: "Ciudad arqueológica maya", description: "Una importante ciudad maya, famosa por la pirámide de El Castillo y sus plazas ceremoniales.", history: "Floreció entre los siglos IX y XIII como centro político y cultural." },
    teotihuacan: { name: "Teotihuacán", city: "Valle de México", category: "Ciudad antigua", description: "Una antigua ciudad de grandes pirámides y plazas, entre las mayores de Mesoamérica.", history: "Alcanzó su esplendor en los primeros siglos de nuestra era; aún se desconoce quién la fundó." },
    "machu-picchu": { name: "Machu Picchu", city: "Cusco", category: "Ciudadela inca", description: "Una ciudadela inca de piedra entre los Andes, conocida por sus terrazas y vistas de montaña.", history: "Construida en el siglo XV, fue abandonada tras la caída del Imperio inca." },
    sacsayhuaman: { name: "Sacsayhuamán", city: "Cusco", category: "Fortaleza inca", description: "Un complejo monumental sobre Cusco, famoso por sus muros en zigzag y bloques de piedra encajados.", history: "Los incas lo construyeron en el siglo XV como fortaleza y centro ceremonial." },
    "hagia-sophia": { name: "Santa Sofía", city: "Estambul", category: "Monumento histórico", description: "Un hito arquitectónico de gran cúpula y mosaicos que refleja la historia de Estambul.", history: "Construida como catedral en el siglo VI, ha tenido diversos usos religiosos y culturales." },
    ephesus: { name: "Éfeso", city: "Esmirna", category: "Ciudad antigua", description: "Una extensa ciudad arqueológica con la Biblioteca de Celso, calles de mármol y un gran teatro.", history: "Fue un importante centro comercial y cultural de las épocas griega y romana." },
    "eiffel-tower": { name: "Torre Eiffel", city: "París", category: "Monumento arquitectónico", description: "La célebre torre de hierro ofrece amplias vistas de París y del río Sena.", history: "Construida para la Exposición Universal de 1889, se convirtió en símbolo de París." },
    versailles: { name: "Palacio de Versalles", city: "Versalles", category: "Palacio y jardines", description: "Una extensa residencia real, famosa por sus salones, jardines formales y fuentes barrocas.", history: "Luis XIV amplió el palacio en el siglo XVII como sede de la monarquía francesa." }
  },
  ru: {
    colosseum: { name: "Колизей", city: "Рим", category: "Римский амфитеатр", description: "Монументальный римский амфитеатр в центре Рима, известный своей архитектурой и историей.", history: "Открыт в I веке; здесь проходили зрелища Древнего Рима." },
    pompeii: { name: "Помпеи", city: "Неаполь", category: "Древний город", description: "Прекрасно сохранившийся римский город, показывающий жизнь до извержения Везувия.", history: "Извержение Везувия погребло город в 79 году и сохранило его улицы и здания под пеплом." },
    acropolis: { name: "Афинский Акрополь", city: "Афины", category: "Древняя цитадель", description: "Древняя цитадель над Афинами, где находятся Парфенон и храмы классической Греции.", history: "Расцвет Акрополя пришелся на V век до н. э.; он стал символом древнегреческого искусства." },
    delphi: { name: "Дельфы", city: "Дельфы", category: "Святилище и археологический комплекс", description: "Горное святилище — один из важнейших священных центров Древней Греции.", history: "Здесь находились святилище Аполлона и оракул, к которым приезжали со всего греческого мира." },
    "great-wall": { name: "Великая Китайская стена", city: "Бадалин", category: "Историческое укрепление", description: "Протяженная цепь укреплений среди гор и долин с панорамными видами.", history: "Стена строилась в разные эпохи; значительные участки были восстановлены при династии Мин." },
    "forbidden-city": { name: "Запретный город", city: "Пекин", category: "Императорский дворец", description: "Огромный комплекс дворцов, ворот и дворов в центре Пекина, образец императорской архитектуры.", history: "С XV до начала XX века здесь жили китайские императоры." },
    "taj-mahal": { name: "Тадж-Махал", city: "Агра", category: "Исторический мавзолей", description: "Мавзолей из белого мрамора среди садов и отражающих бассейнов у реки Ямуна.", history: "Император Шах-Джахан заказал его в XVII веке в память о Мумтаз-Махал." },
    hampi: { name: "Хампи", city: "Карнатака", category: "Древний город", description: "Исторический город храмов и дворцов среди скал на юге Индии.", history: "Хампи была столицей Виджаянагарской империи и важным средневековым культурным и торговым центром." },
    "fushimi-inari": { name: "Святилище Фусими Инари", city: "Киото", category: "Синтоистское святилище", description: "Горные тропы, обрамленные тысячами красных ворот тории, — один из символов Киото.", history: "Основано в VIII веке и посвящено Инари, божеству риса и процветания." },
    "himeji-castle": { name: "Замок Химэдзи", city: "Химэдзи", category: "Исторический замок", description: "Знаменитый японский замок с белыми стенами, ярусными башнями и историческими садами.", history: "Современный облик замок приобрел в начале XVII века и пережил войны и бедствия." },
    "chichen-itza": { name: "Чичен-Ица", city: "Юкатан", category: "Город майя", description: "Древний город майя, известный пирамидой Эль-Кастильо и церемониальными площадями.", history: "Расцвет города пришелся на IX–XIII века; он был важным политическим и культурным центром." },
    teotihuacan: { name: "Теотиуакан", city: "Долина Мехико", category: "Древний город", description: "Древний город с грандиозными пирамидами и площадями, один из крупнейших в Мезоамерике.", history: "Город достиг расцвета в первые века нашей эры; его основатели до сих пор неизвестны." },
    "machu-picchu": { name: "Мачу-Пикчу", city: "Куско", category: "Цитадель инков", description: "Каменный город инков среди Анд, известный террасами и горными пейзажами.", history: "Построен в XV веке и позднее заброшен после падения империи инков." },
    sacsayhuaman: { name: "Саксайуаман", city: "Куско", category: "Крепость инков", description: "Монументальный комплекс над Куско со стенами зигзагом и плотно подогнанными каменными блоками.", history: "Инки построили его в XV веке как крепость и церемониальный центр." },
    "hagia-sophia": { name: "Собор Святой Софии", city: "Стамбул", category: "Исторический памятник", description: "Архитектурная достопримечательность с огромным куполом и мозаиками, отражающая историю Стамбула.", history: "Построена как собор в VI веке и на протяжении веков выполняла разные религиозные и культурные функции." },
    ephesus: { name: "Эфес", city: "Измир", category: "Древний город", description: "Обширный археологический город с библиотекой Цельса, мраморными улицами и большим театром.", history: "Эфес был важным торговым и культурным центром в греческую и римскую эпохи." },
    "eiffel-tower": { name: "Эйфелева башня", city: "Париж", category: "Архитектурный памятник", description: "Знаменитая железная башня открывает широкие виды на Париж и Сену.", history: "Построена к Всемирной выставке 1889 года и стала символом Парижа." },
    versailles: { name: "Версальский дворец", city: "Версаль", category: "Дворец и сады", description: "Большая королевская резиденция с парадными залами, регулярными садами и фонтанами в стиле барокко.", history: "Людовик XIV расширил дворец в XVII веке, превратив его в резиденцию французской монархии." }
  },
  zh: {
    colosseum: { name: "罗马斗兽场", city: "罗马", category: "古罗马竞技场", description: "位于罗马市中心的宏伟古罗马竞技场，以建筑和历史闻名。", history: "斗兽场于公元1世纪开放，曾举办古罗马公共活动。" },
    pompeii: { name: "庞贝古城", city: "那不勒斯", category: "古城遗址", description: "保存完好的古罗马城市，展现维苏威火山喷发前的日常生活。", history: "公元79年火山喷发掩埋了这座城市，火山灰保存了街道和建筑。" },
    acropolis: { name: "雅典卫城", city: "雅典", category: "古代城堡", description: "矗立于雅典之上的古代城堡，拥有帕特农神庙和古希腊神庙。", history: "卫城在公元前5世纪兴盛，成为古希腊艺术的代表。" },
    delphi: { name: "德尔斐", city: "德尔斐", category: "圣地与考古遗址", description: "壮丽的山间圣地，曾是古希腊最重要的宗教中心之一。", history: "这里供奉阿波罗并设有神谕，吸引希腊各地的人们前来。" },
    "great-wall": { name: "中国长城", city: "八达岭", category: "历史防御工事", description: "蜿蜒穿越山岭与河谷的庞大防御建筑，可俯瞰辽阔景色。", history: "长城各段建于不同时期，明代重修了其中许多重要路段。" },
    "forbidden-city": { name: "故宫", city: "北京", category: "皇家宫殿", description: "位于北京中心的宏大宫殿群，由殿宇、城门和庭院组成。", history: "从15世纪到20世纪初，这里一直是中国皇帝的居所。" },
    "taj-mahal": { name: "泰姬陵", city: "阿格拉", category: "历史陵墓", description: "亚穆纳河畔的白色大理石陵墓，四周环绕花园和倒影池。", history: "沙贾汗皇帝于17世纪下令建造，以纪念穆塔兹·玛哈。" },
    hampi: { name: "汉皮遗址", city: "卡纳塔克邦", category: "古城遗址", description: "印度南部岩石景观中的古城，拥有寺庙和宫殿遗迹。", history: "汉皮曾是毗奢耶那伽罗帝国首都，也是中世纪的重要文化和贸易中心。" },
    "fushimi-inari": { name: "伏见稻荷大社", city: "京都", category: "神道神社", description: "山间步道两旁排列着数千座红色鸟居，是京都的著名景观。", history: "神社始建于8世纪，供奉掌管稻米与繁荣的稻荷神。" },
    "himeji-castle": { name: "姬路城", city: "姬路", category: "历史城堡", description: "日本著名城堡，以白色外墙、层叠天守和历史庭园闻名。", history: "城堡在17世纪初形成现有格局，并躲过了战争与灾害。" },
    "chichen-itza": { name: "奇琴伊察", city: "尤卡坦", category: "玛雅古城", description: "重要的玛雅古城，以库库尔坎金字塔和仪式广场闻名。", history: "古城在9至13世纪繁荣，是重要的政治与文化中心。" },
    teotihuacan: { name: "特奥蒂瓦坎", city: "墨西哥谷", category: "古城遗址", description: "拥有宏伟金字塔和广场的古城，曾是中美洲最大的城市之一。", history: "城市在公元初期达到鼎盛，最初的建造者至今不详。" },
    "machu-picchu": { name: "马丘比丘", city: "库斯科", category: "印加古城", description: "安第斯山脉中的印加石城，以梯田和山景闻名。", history: "建于15世纪，印加帝国衰亡后逐渐被废弃。" },
    sacsayhuaman: { name: "萨克塞瓦曼", city: "库斯科", category: "印加堡垒", description: "库斯科上方的宏伟石建筑群，以曲折城墙和严密拼接的巨石著称。", history: "印加人在15世纪将其建为堡垒和仪式场所。" },
    "hagia-sophia": { name: "圣索菲亚大教堂", city: "伊斯坦布尔", category: "历史地标", description: "拥有宏大穹顶与马赛克的建筑杰作，展现伊斯坦布尔的多层历史。", history: "建筑于6世纪作为大教堂建成，之后承担过多种宗教与文化用途。" },
    ephesus: { name: "以弗所古城", city: "伊兹密尔", category: "古城遗址", description: "广阔的古城遗址，拥有塞尔苏斯图书馆、大理石街道和大型剧场。", history: "以弗所曾是希腊和罗马时期重要的贸易与文化中心。" },
    "eiffel-tower": { name: "埃菲尔铁塔", city: "巴黎", category: "建筑地标", description: "著名的铁塔可俯瞰巴黎全景与塞纳河。", history: "铁塔为1889年世界博览会建造，后来成为巴黎的象征。" },
    versailles: { name: "凡尔赛宫", city: "凡尔赛", category: "宫殿与花园", description: "宏大的皇家宫苑，以华丽厅堂、规整花园和巴洛克喷泉闻名。", history: "路易十四在17世纪扩建宫殿，使其成为法国王室的居所。" }
  }
};

const ticketPrices = {
  colosseum: { amount: 18, currency: "EUR" },
  pompeii: { amount: 18, currency: "EUR" },
  acropolis: { amount: 30, currency: "EUR" },
  delphi: { amount: 20, currency: "EUR" },
  "great-wall": { amount: 40, currency: "CNY" },
  "forbidden-city": { amount: 60, currency: "CNY" },
  "taj-mahal": { amount: 1100, currency: "INR" },
  hampi: { amount: 600, currency: "INR" },
  "fushimi-inari": { amount: 0, currency: "JPY" },
  "himeji-castle": { amount: 1000, currency: "JPY" },
  "chichen-itza": { amount: 676, currency: "MXN" },
  teotihuacan: { amount: 95, currency: "MXN" },
  "machu-picchu": { amount: 152, currency: "PEN" },
  sacsayhuaman: { amount: 70, currency: "PEN" },
  "hagia-sophia": { amount: 25, currency: "EUR" },
  ephesus: { amount: 40, currency: "EUR" },
  "eiffel-tower": { amount: 14.8, currency: "EUR" },
  versailles: { amount: 24, currency: "EUR" }
};

const coreLandmarkFeatures = {
  colosseum: { moods: ["culture", "family", "romance"] },
  pompeii: { moods: ["adventure", "culture", "family"] },
  acropolis: { moods: ["culture", "romance"], cheaperAlternative: { id: "meteora", savingPercent: 83 } },
  delphi: { moods: ["relaxation", "culture", "romance"] },
  "great-wall": { moods: ["adventure", "culture", "family"] },
  "forbidden-city": { moods: ["culture", "family"] },
  "taj-mahal": { moods: ["romance", "culture"] },
  hampi: { moods: ["adventure", "culture"] },
  "fushimi-inari": { moods: ["relaxation", "culture", "budget"] },
  "himeji-castle": { moods: ["culture", "family"], cheaperAlternative: { id: "fushimi-inari", savingPercent: 100 } },
  "chichen-itza": { moods: ["adventure", "culture"] },
  teotihuacan: { moods: ["adventure", "culture", "family"] },
  "machu-picchu": { moods: ["adventure", "romance", "culture"], cheaperAlternative: { id: "sacsayhuaman", savingPercent: 54 } },
  sacsayhuaman: { moods: ["adventure", "culture"], cheaperAlternative: { id: "nazca-lines", savingPercent: 33 } },
  "hagia-sophia": { moods: ["culture", "romance"] },
  ephesus: { moods: ["adventure", "culture", "family"] },
  "eiffel-tower": { moods: ["romance", "culture"], cheaperAlternative: { id: "mont-saint-michel", savingPercent: 12 } },
  versailles: { moods: ["romance", "culture", "family"], cheaperAlternative: { id: "mont-saint-michel", savingPercent: 46 } },
  pyramids: { moods: ["adventure", "culture", "family"], cheaperAlternative: { id: "saqqara", savingPercent: 17 } },
  khan: { moods: ["culture", "romance", "budget"] },
  karnak: { moods: ["culture", "family"] },
  valley: { moods: ["adventure", "culture"], cheaperAlternative: { id: "luxor-temple", savingPercent: 43 } },
  philae: { moods: ["relaxation", "romance", "culture"] },
  qaitbay: { moods: ["culture", "family", "budget"] },
  gem: { moods: ["culture", "family"], cheaperAlternative: { id: "museum", savingPercent: 54 } },
  museum: { moods: ["culture", "family"] }
};
const landmarkFeatures = {
  ...(window.WORLD_GUIDE_ADDITIONAL_DATA?.landmarkFeatures || {}),
  ...coreLandmarkFeatures
};
const landmarkExperiences = window.WORLD_GUIDE_ADDITIONAL_DATA?.landmarkExperiences || {};

const additionalCategoryLabels = {
  temple: { ar: "معبد", en: "sacred site", es: "templo", ru: "храм", zh: "寺庙", fr: "site sacré", ja: "聖地", ko: "성지" },
  palace: { ar: "قصر", en: "palace", es: "palacio", ru: "дворец", zh: "宫殿", fr: "palais", ja: "宮殿", ko: "궁전" },
  museum: { ar: "متحف", en: "museum", es: "museo", ru: "музей", zh: "博物馆", fr: "musée", ja: "博物館", ko: "박물관" },
  ruins: { ar: "موقع أثري", en: "archaeological site", es: "yacimiento arqueológico", ru: "археологический комплекс", zh: "考古遗址", fr: "site archéologique", ja: "遺跡", ko: "고고 유적지" },
  monument: { ar: "معلم تاريخي", en: "heritage landmark", es: "monumento histórico", ru: "историческая достопримечательность", zh: "历史地标", fr: "monument patrimonial", ja: "歴史的名所", ko: "역사 명소" },
  nature: { ar: "موقع طبيعي", en: "natural site", es: "espacio natural", ru: "природная достопримечательность", zh: "自然景区", fr: "site naturel", ja: "自然景勝地", ko: "자연 명소" },
  fortress: { ar: "قلعة", en: "fortress", es: "fortaleza", ru: "крепость", zh: "堡垒", fr: "forteresse", ja: "要塞", ko: "요새" },
  market: { ar: "حي تاريخي", en: "historic district", es: "barrio histórico", ru: "исторический район", zh: "历史街区", fr: "quartier historique", ja: "歴史地区", ko: "역사 지구" },
  garden: { ar: "حديقة تاريخية", en: "historic garden", es: "jardín histórico", ru: "исторический сад", zh: "历史园林", fr: "jardin historique", ja: "歴史庭園", ko: "역사 정원" }
};
const additionalLandmarkCopy = {
  description: {
    ar: (name, city, country) => `يقع ${name} في ${city}، ويُعد من معالم ${country} البارزة ومقصدًا للمهتمين بالتاريخ والثقافة.`,
    en: (name, city, country, category) => `${name} is a notable ${category} in ${city} and a popular place to explore the heritage of ${country}.`,
    es: (name, city, country, category) => `${name} es un destacado ${category} de ${city} y un lugar ideal para descubrir el patrimonio de ${country}.`,
    ru: (name, city, country, category) => `${name} — известная ${category} в городе ${city}, знакомящая с наследием страны ${country}.`,
    zh: (name, city, country, category) => `${name}位于${city}，是${country}具有代表性的${category}，展现当地历史与文化。`,
    fr: (name, city, country, category) => `${name} est un ${category} remarquable de ${city}, où l’on découvre le patrimoine de ${country}.`,
    ja: (name, city, country, category) => `${name}は${city}にある${country}を代表する${category}で、地域の歴史と文化を伝えています。`,
    ko: (name, city, country, category) => `${name}은(는) ${city}에 있는 ${country}의 대표 ${category}로, 지역의 역사와 문화를 보여 줍니다.`
  },
  history: {
    ar: (name, country) => `يرتبط ${name} بتاريخ ${country} وتراثها الثقافي، ويقدم لمحة عن هوية المنطقة.`,
    en: (name, country) => `${name} is part of the historical and cultural heritage of ${country}.`,
    es: (name, country) => `${name} forma parte del patrimonio histórico y cultural de ${country}.`,
    ru: (name, country) => `${name} входит в историческое и культурное наследие страны ${country}.`,
    zh: (name, country) => `${name}是${country}历史与文化遗产的一部分。`,
    fr: (name, country) => `${name} fait partie du patrimoine historique et culturel de ${country}.`,
    ja: (name, country) => `${name}は${country}の歴史と文化遺産の一部です。`,
    ko: (name, country) => `${name}은(는) ${country}의 역사와 문화유산의 일부입니다.`
  }
};
const additionalLandmarks = (window.WORLD_GUIDE_ADDITIONAL_DATA?.landmarks || []).map(
  ([id, countryId, categoryKey, cityAr, cityEn, nameAr, nameEn, nameEs, nameRu, nameZh, amount, currency, nameFr, nameJa, nameKo]) => {
    const country = worldCountries.find(item => item.id === countryId);
    const name = { ar: nameAr, en: nameEn, es: nameEs, ru: nameRu, zh: nameZh, fr: nameFr, ja: nameJa, ko: nameKo };
    const city = {
      ar: cityAr,
      en: cityEn,
      ...(window.WORLD_GUIDE_ADDITIONAL_DATA?.cities?.[cityEn] || {})
    };
    const category = additionalCategoryLabels[categoryKey];
    const description = {};
    const history = {};
    ["ar", "en", "es", "ru", "zh", "fr", "ja", "ko"].forEach(lang => {
      const localizedName = name[lang];
      const localizedCity = city[lang];
      const localizedCountry = country.name[lang];
      description[lang] = additionalLandmarkCopy.description[lang](
        localizedName, localizedCity, localizedCountry, category[lang]
      );
      history[lang] = additionalLandmarkCopy.history[lang](localizedName, localizedCountry);
    });
    ticketPrices[id] = { amount, currency };
    return {
      id, country: countryId, name, city, category, description, history, images: [],
      worldHeritage: Boolean(window.WORLD_GUIDE_ADDITIONAL_DATA?.landmarkFeatures?.[id]?.worldHeritage)
    };
  }
);
worldLandmarks.push(...additionalLandmarks);

let activeCountry = "all";
let activeMood = null;
let lastMoodPrompt = "";

const translationUnavailableText = {
  ar: "الترجمة بهذه اللغة غير متاحة بعد",
  en: "Translation in this language is not available yet",
  es: "La traducción a este idioma aún no está disponible",
  ru: "Перевод на этот язык пока недоступен",
  zh: "暂未提供此语言的翻译",
  fr: "La traduction dans cette langue n’est pas encore disponible",
  ja: "この言語への翻訳はまだありません",
  ko: "이 언어 번역은 아직 제공되지 않습니다"
};

function localizedWorldText(value, landmark, field) {
  const lang = document.documentElement.lang || "ar";
  const additionalData = window.WORLD_GUIDE_ADDITIONAL_DATA;
  const cityTranslation = field === "city"
    ? additionalData?.cityNames?.[lang]?.[value.en] || additionalData?.cities?.[value.en]?.[lang]
    : undefined;
  const landmarkTranslation = additionalData?.landmarkNames?.[landmark?.id]?.[lang];
  if (value[lang]) return value[lang];
  if (field === "name" && (landmarkTranslation || worldTranslations[lang]?.[landmark?.id]?.name)) {
    return landmarkTranslation || worldTranslations[lang][landmark.id].name;
  }
  if (worldTranslations[lang]?.[landmark?.id]?.[field]) return worldTranslations[lang][landmark.id][field];
  if (cityTranslation) return cityTranslation;
  if (field === "city") return value.en;
  if (field === undefined) {
    const regionCode = countryRegionCodes[value.en];
    if (regionCode && typeof Intl.DisplayNames === "function") {
      return new Intl.DisplayNames([lang === "ja" ? "ja-JP" : lang === "ko" ? "ko-KR" : lang,], { type: "region" }).of(regionCode);
    }
  }
  if (["es", "ru", "zh", "fr", "ja", "ko"].includes(lang)) {
    const name = landmark
      ? additionalData?.landmarkNames?.[landmark.id]?.[lang] || worldTranslations[lang]?.[landmark.id]?.name || landmark.name.en
      : "";
    const country = worldCountries.find(item => item.id === landmark?.country);
    const countryName = country ? localizedWorldText(country.name) : "";
    const city = landmark ? localizedWorldText(landmark.city, landmark, "city") : "";
    if (field === "category") {
      return {
        es: "Lugar histórico", ru: "Историческое место", zh: "历史遗址",
        fr: "Site historique", ja: "歴史的な名所", ko: "역사 명소"
      }[lang];
    }
    if (field === "description") {
      return {
        es: `${name} es un lugar destacado de ${countryName}, conocido por su patrimonio y su importancia histórica.`,
        ru: `${name} — известная достопримечательность ${countryName}, ценная своим наследием и историческим значением.`,
        zh: `${name}是${countryName}的重要景点，以丰富的文化遗产和历史价值闻名。`,
        fr: `${name} est un site remarquable de ${countryName}, connu pour son patrimoine et son importance historique.`,
        ja: `${name}は${countryName}を代表する名所で、豊かな文化遺産と歴史を伝えています。`,
        ko: `${name}은(는) 풍부한 문화유산과 역사를 간직한 ${countryName}의 대표 명소입니다.`
      }[lang];
    }
    if (field === "history") {
      return {
        es: "Este lugar refleja la historia y las tradiciones de la región.",
        ru: "Это место хранит память об истории и традициях региона.",
        zh: "这处景点展现了当地的历史与传统。",
        fr: `Situé à ${city}, ${countryName}, ce lieu témoigne de l’histoire et des traditions de la région.`,
        ja: `${city}にあるこの名所は、${countryName}の歴史と地域の伝統を伝えています。`,
        ko: `${city}에 위치한 이 명소는 ${countryName}의 역사와 지역 전통을 보여 줍니다.`
      }[lang];
    }
    if (field === "name") return name;
  }
  return ["description", "history", "category"].includes(field)
    ? translationUnavailableText[lang] || value.en
    : value.en;
}

function renderWorldLandmarks() {
  const cardsGrid = document.getElementById("cardsGrid");
  worldLandmarks.forEach(landmark => {
    const country = worldCountries.find(item => item.id === landmark.country);
    const translated = worldTranslations;
    const card = document.createElement("article");
    card.className = "landmark-card";
    card.dataset.landmark = landmark.id;
    card.dataset.country = landmark.country;
    const searchableNames = Object.values(landmark.name);
    card.dataset.name = [
      landmark.id, ...Object.values(landmark.city), ...Object.values(country.name), ...searchableNames,
      ...Object.values(landmark.city),
      ...Object.values(translated).flatMap(items => [items[landmark.id]?.city]).filter(Boolean),
      ...Object.values(window.WORLD_GUIDE_ADDITIONAL_DATA?.landmarkNames?.[landmark.id] || {}),
      ...Object.values(window.WORLD_GUIDE_ADDITIONAL_DATA?.cityNames || {})
        .map(names => names[landmark.city.en]).filter(Boolean)
    ].join(" ");

    const imageWrap = document.createElement("div");
    imageWrap.className = "card-image";
    const image = document.createElement("img");
    image.src = landmark.images[0] || createImageFallback(localizedWorldText(landmark.name, landmark, "name"));
    image.alt = localizedWorldText(landmark.name, landmark, "name");
    image.loading = "lazy";
    imageWrap.appendChild(image);

    const location = document.createElement("span");
    location.className = "location-badge";
    const locationName = document.createElement("b");
    locationName.textContent = localizedWorldText(landmark.city, landmark, "city");
    location.appendChild(locationName);
    imageWrap.appendChild(location);
    if (landmark.worldHeritage) {
      const heritageBadge = document.createElement("span");
      heritageBadge.className = "world-heritage-badge";
      heritageBadge.textContent = "UNESCO";
      heritageBadge.setAttribute(
        "aria-label",
        translations[document.documentElement.lang || "ar"]?.unescoLabel || "UNESCO World Heritage Site"
      );
      imageWrap.appendChild(heritageBadge);
    }

    const body = document.createElement("div");
    body.className = "card-body";
    const text = document.createElement("div");
    const label = document.createElement("p");
    label.className = "card-label";
    label.textContent = localizedWorldText(landmark.category, landmark, "category");
    const title = document.createElement("h3");
    title.textContent = localizedWorldText(landmark.name, landmark, "name");
    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = localizedWorldText(landmark.description, landmark, "description");
    text.append(label, title, description);

    const footer = document.createElement("div");
    footer.className = "card-footer";
    const priceInfo = document.createElement("div");
    priceInfo.className = "price";
    const priceLabel = document.createElement("span");
    priceLabel.textContent = translations[document.documentElement.lang || "ar"].ticketLabel;
    const price = ticketPrices[landmark.id];
    const priceValue = document.createElement("strong");
    priceValue.dataset.worldPrice = price.amount;
    priceValue.dataset.worldCurrency = price.currency;
    priceInfo.append(priceLabel, priceValue);
    const learnButton = document.createElement("button");
    learnButton.type = "button";
    learnButton.className = "learn-button";
    learnButton.dataset.landmark = landmark.id;
    learnButton.textContent = learnMoreLabels[document.documentElement.lang] || learnMoreLabels.en;
    const mapButton = document.createElement("a");
    mapButton.className = "maps-button";
    mapButton.target = "_blank";
    mapButton.rel = "noopener noreferrer";
    mapButton.setAttribute("aria-label", `${mapLabels[document.documentElement.lang || "ar"]}: ${localizedWorldText(landmark.name, landmark, "name")}`);
    mapButton.href = googleMapsUrl(
      localizedWorldText(landmark.name, landmark, "name"),
      localizedWorldText(landmark.city, landmark, "city"),
      localizedWorldText(country.name)
    );
    mapButton.textContent = mapLabels[document.documentElement.lang || "ar"];
    const cardActions = document.createElement("div");
    cardActions.className = "card-actions";
    cardActions.append(learnButton, mapButton);
    footer.append(priceInfo, cardActions);
    body.append(text, footer);
    card.append(imageWrap, body);
    cardsGrid.appendChild(card);
  });
}

function renderCountryFilters() {
  const filters = document.getElementById("countryFilters");
  const search = document.getElementById("countrySearch");
  const emptyState = document.getElementById("countrySearchEmpty");
  const lang = document.documentElement.lang || "ar";
  const labels = translations[lang] || translations.en;
  filters.setAttribute("aria-label", labels.selectCountry);
  search.setAttribute("aria-label", labels.searchCountries);
  const query = normalizePrompt(search.value);
  const landmarkCards = [...document.querySelectorAll(".landmark-card")];
  const countryCounts = landmarkCards.reduce((counts, card) => {
    const countryId = card.dataset.country;
    if (countryId) counts[countryId] = (counts[countryId] || 0) + 1;
    return counts;
  }, {});
  const totalLandmarks = landmarkCards.length;
  const allCountryNames = Object.fromEntries(
    Object.entries(translations).map(([language, translation]) => [language, translation.allCountries])
  );
  const allCountry = { id: "all", name: allCountryNames };
  const collator = new Intl.Collator(lang, { sensitivity: "base", numeric: true });
  const sortedCountries = [...worldCountries].sort((a, b) =>
    collator.compare(localizedWorldText(a.name), localizedWorldText(b.name))
  );
  const matchesCountry = country => {
    if (!query) return true;
    const searchable = [country.id, ...Object.values(country.name)].join(" ");
    return normalizePrompt(searchable).includes(query);
  };
  const countries = [
    ...(matchesCountry(allCountry) ? [allCountry] : []),
    ...sortedCountries.filter(matchesCountry)
  ];
  filters.replaceChildren();
  emptyState.hidden = countries.length > 0;
  countries.forEach(country => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `country-filter${country.id === activeCountry ? " active" : ""}`;
    button.dataset.country = country.id;
    button.setAttribute("aria-pressed", country.id === activeCountry ? "true" : "false");
    const name = document.createElement("span");
    name.className = "country-filter-name";
    name.textContent = localizedWorldText(country.name);
    const count = document.createElement("span");
    count.className = "country-filter-count";
    count.textContent = `${(country.id === "all" ? totalLandmarks : countryCounts[country.id] || 0).toLocaleString(lang)} ${labels.places}`;
    button.append(name, count);
    button.addEventListener("click", () => {
      activeCountry = country.id;
      renderCountryFilters();
      filterLandmarks();
    });
    filters.appendChild(button);
  });
}

function filterLandmarks(query = document.getElementById("destinationSearch").value) {
  const normalized = query.trim().toLocaleLowerCase();
  let count = 0;
  document.querySelectorAll(".landmark-card").forEach(card => {
    const matchesCountry = activeCountry === "all" || card.dataset.country === activeCountry;
    const searchable = `${card.dataset.name || ""} ${card.textContent}`.toLocaleLowerCase();
    const matchesQuery = !normalized || searchable.includes(normalized);
    const matchesDiscovery = typeof window.homeDiscoveryMatches !== "function" || window.homeDiscoveryMatches(card);
    const visible = matchesCountry && matchesQuery && matchesDiscovery;
    card.classList.toggle("hidden", !visible);
    if (visible) count++;
  });
  document.getElementById("resultCount").textContent = count;
  document.getElementById("noResults").hidden = count !== 0;
  if (typeof window.sortHomeLandmarkCards === "function") window.sortHomeLandmarkCards();
}

const landmarkDetails = {
  pyramids: {
    key: "pyramids", price: 540,
    main: "https://images.unsplash.com/photo-1539650116574-6ec015d7c9fc?auto=format&fit=crop&w=1600&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=900&q=85"
    ]
  },
  khan: {
    key: "khan", price: 0,
    main: "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&w=1600&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1577739505314-9859c5162fcb?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=900&q=85"
    ]
  },
  karnak: {
    key: "karnak", price: 400,
    main: "https://images.unsplash.com/photo-1553913861-b4cae3cf6d3a?auto=format&fit=crop&w=1600&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1601963018639-d2c7d4d6d6c6?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=900&q=85"
    ]
  },
  valley: {
    key: "valley", price: 700,
    main: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1600&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=900&q=85"
    ]
  },
  philae: {
    key: "philae", price: 230,
    main: "https://images.unsplash.com/photo-1548018560-c7196548e84d?auto=format&fit=crop&w=1600&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=900&q=85"
    ]
  },
  qaitbay: {
    key: "qaitbay", price: 180,
    main: "https://images.unsplash.com/photo-1569842549412-cc69e2c7d7ed?auto=format&fit=crop&w=1600&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85"
    ]
  },
  gem: {
    key: "gem", price: 650,
    main: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1600&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=900&q=85"
    ]
  },
  museum: {
    key: "museum", price: 300,
    main: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1600&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=900&q=85"
    ]
  }
};

const translations = {
  ar: {
    documentTitle: "دليلك إلى العالم — معالم وثقافات",
    brandTitle: "دليلك إلى العالم",
    eyebrow: "دليلك لاكتشاف العالم", heroTitle: "اكتشف العالم<br>حكايات حضاراته",
    heroSubtitle: "من أهرامات مصر إلى سور الصين العظيم، اكتشف أشهر المعالم التي صنعت تاريخ العالم.",
    explore: "استكشف المعالم", mustSee: "وجهات يجب رؤيتها", discover: "اكتشف معالم العالم", places: "معالم",
    unescoLabel: "موقع مدرج على قائمة اليونسكو للتراث العالمي",
    searchPlaces: "ابحث عن دولة أو معلم...", searchCountries: "ابحث عن دولة...", noCountryResults: "لا توجد دول مطابقة للبحث.", allCountries: "كل الدول", selectCountry: "اختر دولة", ticketLabel: "سعر تذكرة تقديري", noResults: "لا توجد معالم مطابقة لبحثك.",
    plannerButton: "منظم الرحلات", signInButton: "تسجيل الدخول", signInWithGitHub: "تسجيل الدخول باستخدام GitHub", myAccount: "حسابي",
    plannerKicker: "خطط رحلتك بمساعدة Gemini", plannerTitle: "منظم الرحلات الذكي",
    accountKicker: "حسابك ورحلاتك", accountTitle: "تسجيل الدخول", emailLabel: "البريد الإلكتروني",
    passwordLabel: "كلمة المرور", signUpButton: "إنشاء الحساب", createAccount: "إنشاء حساب جديد",
    hasAccount: "لديك حساب؟ تسجيل الدخول", signOut: "تسجيل الخروج", myTrips: "رحلاتي المحفوظة",
    accountDashboard: "لوحة حسابك", accountAvatarAlt: "الصورة الشخصية للحساب", profileNameLabel: "الاسم الظاهر", saveProfile: "حفظ الملف",
    changePhoto: "تغيير الصورة", savedTripsCount: "رحلات محفوظة", plannedDaysCount: "أيام مخططة",
    accountSummary: "ملخص حسابك", savingProfile: "جارٍ حفظ الملف الشخصي...", profileUpdated: "تم تحديث الملف الشخصي.", profileSaveFailed: "تعذر حفظ الملف الشخصي.",
    avatarTypeError: "اختر صورة بصيغة JPG أو PNG أو WebP أو GIF.", avatarSizeError: "يجب ألا يتجاوز حجم الصورة 5 ميجابايت.",
    avatarUploadFailed: "تعذر رفع الصورة. تحقق من bucket الصور وسياسات التخزين في Supabase.",
    destinationLabel: "الوجهة", startDateLabel: "تاريخ البداية", durationLabel: "عدد الأيام",
    budgetLabel: "الميزانية", budgetLow: "اقتصادية", budgetMedium: "متوسطة", budgetHigh: "مريحة",
    interestsLabel: "اهتماماتك", interestsPlaceholder: "مثال: التاريخ، الأكل المحلي، الطبيعة",
    generateTrip: "أنشئ خطة الرحلة", saveTrip: "احفظ الرحلة في حسابي",
    configMissing: "إعداد Supabase غير مكتمل. أكمل الخطوات في ملف SUPABASE_SETUP.md.",
    sdkMissing: "تعذر تحميل مكتبة Supabase. تحقق من اتصال الإنترنت ثم أعد تحميل الصفحة.",
    fileProtocol: "افتح الموقع عبر خادم محلي أو استضافة، وليس مباشرة من ملف index.html.",
    invalidSupabaseConfig: "إعداد Supabase غير صالح:",
    plannerFunctionMissing: "وظيفة مخطط الرحلات غير منشورة. اتبع خطوات النشر في ملف SUPABASE_SETUP.md.",
    signInRequired: "سجّل الدخول أولًا لحفظ رحلاتك واستخدام مساعد التخطيط.",
    signupCheckEmail: "تحقق من بريدك الإلكتروني لتأكيد الحساب، ثم سجّل الدخول.",
    authSuccess: "تم تسجيل الدخول.", signOutSuccess: "تم تسجيل الخروج.",
    loadingTrips: "جارٍ تحميل رحلاتك...", tripsLoadFailed: "تعذر تحميل الرحلات.",
    noTrips: "لا توجد رحلات محفوظة بعد.", viewTrip: "عرض", deleteTrip: "حذف",
    confirmDeleteTrip: "هل تريد حذف هذه الرحلة؟", tripDeleted: "تم حذف الرحلة.",
    tripSaved: "تم حفظ الرحلة في حسابك.", generatingPlan: "جارٍ إعداد خطة رحلتك...",
    savingTrip: "جارٍ حفظ الرحلة...", plannerSignInRequired: "سجّل الدخول أولًا لتخطيط الرحلات وحفظها.",
    tripDays: "أيام", dateNotSet: "التاريخ غير محدد", dayLabel: "اليوم",
    invalidItinerary: "وصلت خطة رحلة غير صالحة. حاول مرة أخرى.",
    photosLoading: "جارٍ تحميل الصور...", photosLoadFailed: "تعذر تحميل صور هذا المعلم.",
    recommendedDuration: "المدة المقترحة: 2–3 ساعات",
    seasonCheck: "تحقق من الطقس المحلي ومواعيد الزيارة الموسمية.",
    photoLabel: "صورة", photoCredit: "صور من Wikimedia Commons", openPhoto: "فتح الصورة",
    chooseLanguage: "اختر اللغة", searchAria: "البحث", searchLandmarksAria: "البحث عن معلم", closeAria: "إغلاق",
    authError: "تعذر تسجيل الدخول. تحقق من بياناتك وحاول مجددًا.",
    planError: "تعذر إنشاء خطة الرحلة. حاول مرة أخرى.",
    ancientWonder: "أحد عجائب الدنيا القديمة", pyramid: "الأهرامات", historicMarket: "سوق تاريخي", temple: "معبد فرعوني",
    royalNecropolis: "مقبرة ملكية", islandTemple: "معبد جزيرة", coastalFortress: "قلعة ساحلية", modernMuseum: "متحف عصري", classicMuseum: "متحف كلاسيكي",
    from: "تبدأ من", entry: "الدخول", tickets: "التذاكر", explorePlace: "استكشف",
    pyramidsDesc: "أقدم عظمة في العالم، وشواهد على عبقرية الحضارة المصرية القديمة.",
    khanDesc: "متاهة ساحرة من الحرف اليدوية والمقاهي والمساحات التي تحمل روح القاهرة القديمة.",
    karnakDesc: "أكبر مجمع ديني في العالم القديم، تحيط به أعمدة ضخمة ونقوش فرعونية.",
    valleyDesc: "تابع رحلة الفراعنة إلى الحياة الآخرة عبر مقابر محفورة بألوانها النادرة.",
    philaeDesc: "معبد مكرس للإلهة إيزيس، يرتفع فوق مياه النيل في مشهد هادئ لا يُنسى.",
    qaitbayDesc: "حصن مملوكي عند الميناء الشرقي، يطل على المتوسط ويجسد تاريخ الإسكندرية.",
    gemDesc: "أكبر متحف آثار في العالم، يجمع كنوز مصر القديمة في عرض معاصر استثنائي.",
    museumDesc: "كنوز توت عنخ آمون والتحف النادرة في قلب ميدان التحرير التاريخي.",
    guideLabel: "دليل الزيارة", guideTitle: "قبل أن تذهب", bestTimeTitle: "أفضل وقت للزيارة",
    historyTitle: "نبذة وتاريخ", visitorTipsTitle: "نصيحة للزيارة",
    bestTime: "يختلف أفضل وقت باختلاف الوجهة؛ راجع الطقس ومواسم الزيارة قبل الحجز.", dressTitle: "الملابس المناسبة",
    dress: "اختر ملابس مريحة ومناسبة للطقس المحلي، واحمل ماءً وحماية من الشمس عند الحاجة.", photoTitle: "تصوير فوتوغرافي",
    photo: "تصوير الكاميرات له قواعد داخلية؛ اسأل قبل التصوير والتصوير التجاري يحتاج إذنًا.", transportTitle: "التنقل",
    transport: "استخدم وسائل النقل المحلية المعتمدة واحجز الزيارات مسبقًا في مواسم الذروة.",
    quote: "كل حجر هنا يحكي حكاية، وكل طريق يقود إلى فصل جديد من التاريخ.", currencyLabel: "تحويل العملات", currencyTitle: "اختر عملتك",
    currencySearchPlaceholder: "ابحث عن دولة أو عملة...",
    pyramidsName: "الأهرامات", khanName: "خان الخليلي", karnakName: "معبد الكرنك",
    valleyName: "وادي الملوك والملكات", philaeName: "معبد فيلة", qaitbayName: "قلعة قايتباي",
    gemName: "المتحف المصري الجديد", museumName: "المتحف المصري بالتحرير",
    giza: "الجيزة", cairo: "القاهرة", luxor: "الأقصر", aswan: "أسوان", alexandria: "الإسكندرية"
  },
  en: {
    documentTitle: "Your Guide to the World — Landmarks & Cultures",
    brandTitle: "Your Guide to the World",
    eyebrow: "Your guide to the world", heroTitle: "Discover the world<br>through its history",
    heroSubtitle: "From Egypt's pyramids to the Great Wall of China, explore the landmarks that shaped our world.",
    explore: "Explore landmarks", mustSee: "Must-see destinations", discover: "Discover the world", places: "landmarks",
    unescoLabel: "UNESCO World Heritage Site",
    searchPlaces: "Search countries or landmarks...", searchCountries: "Search countries...", noCountryResults: "No countries match your search.", allCountries: "All countries", selectCountry: "Choose a country", ticketLabel: "Estimated ticket", noResults: "No landmarks match your search.",
    plannerButton: "Trip planner", signInButton: "Sign in", signInWithGitHub: "Sign in with GitHub", myAccount: "My account",
    plannerKicker: "Plan with Gemini", plannerTitle: "AI trip planner",
    accountKicker: "Your account and trips", accountTitle: "Sign in", emailLabel: "Email address",
    passwordLabel: "Password", signUpButton: "Create account", createAccount: "Create a new account",
    hasAccount: "Already have an account? Sign in", signOut: "Sign out", myTrips: "My saved trips",
    accountDashboard: "Your account dashboard", accountAvatarAlt: "Account profile photo", profileNameLabel: "Display name", saveProfile: "Save profile",
    changePhoto: "Change photo", savedTripsCount: "Saved trips", plannedDaysCount: "Planned days",
    accountSummary: "Account summary", savingProfile: "Saving your profile...", profileUpdated: "Profile updated.", profileSaveFailed: "Could not save your profile.",
    avatarTypeError: "Choose a JPG, PNG, WebP, or GIF image.", avatarSizeError: "The image must be 5 MB or smaller.",
    avatarUploadFailed: "Could not upload the photo. Check the avatars bucket and its Supabase Storage policies.",
    destinationLabel: "Destination", startDateLabel: "Start date", durationLabel: "Number of days",
    budgetLabel: "Budget", budgetLow: "Budget", budgetMedium: "Moderate", budgetHigh: "Comfortable",
    interestsLabel: "Your interests", interestsPlaceholder: "For example: history, local food, nature",
    generateTrip: "Create trip plan", saveTrip: "Save trip to my account",
    configMissing: "Supabase is not configured. Follow the steps in SUPABASE_SETUP.md.",
    sdkMissing: "The Supabase library did not load. Check your internet connection and reload.",
    fileProtocol: "Open the site through a local web server or hosting, not directly from index.html.",
    invalidSupabaseConfig: "Supabase configuration is invalid:",
    plannerFunctionMissing: "The trip-planner function is not deployed. Follow SUPABASE_SETUP.md.",
    signInRequired: "Sign in first to save trips and use the planner.",
    signupCheckEmail: "Check your email to confirm your account, then sign in.",
    authSuccess: "You are signed in.", signOutSuccess: "You are signed out.",
    loadingTrips: "Loading your trips...", tripsLoadFailed: "Could not load trips.",
    noTrips: "You have no saved trips yet.", viewTrip: "View", deleteTrip: "Delete",
    confirmDeleteTrip: "Delete this trip?", tripDeleted: "Trip deleted.",
    tripSaved: "Trip saved to your account.", generatingPlan: "Creating your trip plan...",
    savingTrip: "Saving trip...", plannerSignInRequired: "Sign in first to plan and save trips.",
    tripDays: "days", dateNotSet: "Date not set", dayLabel: "Day",
    invalidItinerary: "The generated itinerary is invalid. Please try again.",
    photosLoading: "Loading photos...", photosLoadFailed: "Could not load photos for this landmark.",
    recommendedDuration: "Suggested duration: 2–3 hours",
    seasonCheck: "Check local weather and seasonal opening times.",
    photoLabel: "Photo", photoCredit: "Photos from Wikimedia Commons", openPhoto: "Open image",
    chooseLanguage: "Choose language", searchAria: "Search", searchLandmarksAria: "Search landmarks", closeAria: "Close",
    authError: "Could not sign in. Check your details and try again.",
    planError: "Could not create the trip plan. Please try again.",
    ancientWonder: "Ancient wonder", historicMarket: "Historic market", temple: "Pharaonic temple", royalNecropolis: "Royal necropolis",
    islandTemple: "Island temple", coastalFortress: "Coastal fortress", modernMuseum: "Modern museum", classicMuseum: "Classic museum",
    from: "From", entry: "Entry", tickets: "Tickets", explorePlace: "Explore",
    pyramidsDesc: "The world's oldest wonder and a testament to ancient Egyptian genius.",
    khanDesc: "A magical maze of crafts, cafés and places alive with old Cairo's spirit.",
    karnakDesc: "The largest ancient religious complex, surrounded by immense columns and hieroglyphs.",
    valleyDesc: "Explore the pharaohs' journey to the afterlife through richly painted royal tombs.",
    philaeDesc: "A temple dedicated to Isis, rising from the Nile in a tranquil, unforgettable setting.",
    qaitbayDesc: "A Mamluk fortress in Alexandria's eastern harbor overlooking the Mediterranean.",
    gemDesc: "The world's largest archaeological museum, presenting Egypt's treasures in a modern setting.",
    museumDesc: "Treasures of Tutankhamun and rare artifacts in the heart of historic Tahrir Square.",
    guideLabel: "Visitor guide", guideTitle: "Before you go", bestTimeTitle: "Best time to visit",
    historyTitle: "Overview and history", visitorTipsTitle: "Visitor tip",
    bestTime: "The best season varies by destination; check local weather and visitor seasons before booking.", dressTitle: "What to wear",
    dress: "Choose comfortable clothes suited to local weather, and bring water and sun protection when needed.", photoTitle: "Photography",
    photo: "Interior photography rules vary. Ask before shooting; commercial photography requires permission.", transportTitle: "Getting around",
    transport: "Use trusted local transport and reserve popular visits ahead during peak season.",
    quote: "Every stone tells a story; every path leads to another chapter of history.", currencyLabel: "Currency converter", currencyTitle: "Choose your currency",
    currencySearchPlaceholder: "Search country or currency...",
    pyramidsName: "The Pyramids", khanName: "Khan el-Khalili", karnakName: "Karnak Temple",
    valleyName: "Valley of the Kings and Queens", philaeName: "Philae Temple", qaitbayName: "Qaitbay Citadel",
    gemName: "Grand Egyptian Museum", museumName: "Egyptian Museum in Tahrir",
    giza: "Giza", cairo: "Cairo", luxor: "Luxor", aswan: "Aswan", alexandria: "Alexandria"
  },
  es: {
    documentTitle: "Tu guía del mundo — Monumentos y culturas",
    brandTitle: "Tu guía del mundo",
    eyebrow: "Tu guía para descubrir el mundo", heroTitle: "Descubre el mundo<br>a través de su historia",
    heroSubtitle: "Desde las pirámides de Egipto hasta la Gran Muralla China, descubre los monumentos que dieron forma al mundo.",
    explore: "Explorar lugares", mustSee: "Destinos imprescindibles", discover: "Descubre el mundo", places: "lugares",
    unescoLabel: "Lugar Patrimonio Mundial de la UNESCO",
    searchPlaces: "Buscar países o lugares...", searchCountries: "Buscar países...", noCountryResults: "No hay países que coincidan con la búsqueda.", allCountries: "Todos los países", selectCountry: "Elige un país", ticketLabel: "Entrada estimada", noResults: "No hay lugares que coincidan con la búsqueda.",
    plannerButton: "Organizar viaje", signInButton: "Iniciar sesión", signInWithGitHub: "Iniciar sesión con GitHub", myAccount: "Mi cuenta",
    plannerKicker: "Planifica con Gemini", plannerTitle: "Planificador inteligente",
    accountKicker: "Tu cuenta y tus viajes", accountTitle: "Iniciar sesión", emailLabel: "Correo electrónico",
    passwordLabel: "Contraseña", signUpButton: "Crear cuenta", createAccount: "Crear una cuenta nueva",
    hasAccount: "¿Ya tienes una cuenta? Inicia sesión", signOut: "Cerrar sesión", myTrips: "Mis viajes guardados",
    accountDashboard: "Panel de tu cuenta", accountAvatarAlt: "Foto de perfil de la cuenta", profileNameLabel: "Nombre visible", saveProfile: "Guardar perfil",
    changePhoto: "Cambiar foto", savedTripsCount: "Viajes guardados", plannedDaysCount: "Días planificados",
    accountSummary: "Resumen de la cuenta", savingProfile: "Guardando tu perfil...", profileUpdated: "Perfil actualizado.", profileSaveFailed: "No se pudo guardar el perfil.",
    avatarTypeError: "Elige una imagen JPG, PNG, WebP o GIF.", avatarSizeError: "La imagen debe pesar 5 MB o menos.",
    avatarUploadFailed: "No se pudo subir la foto. Comprueba el bucket avatars y sus políticas de almacenamiento en Supabase.",
    destinationLabel: "Destino", startDateLabel: "Fecha de inicio", durationLabel: "Número de días",
    budgetLabel: "Presupuesto", budgetLow: "Económico", budgetMedium: "Moderado", budgetHigh: "Cómodo",
    interestsLabel: "Tus intereses", interestsPlaceholder: "Por ejemplo: historia, comida local, naturaleza",
    generateTrip: "Crear itinerario", saveTrip: "Guardar viaje en mi cuenta",
    configMissing: "Supabase no está configurado. Sigue los pasos de SUPABASE_SETUP.md.",
    sdkMissing: "No se cargó la biblioteca de Supabase. Comprueba Internet y vuelve a cargar.",
    fileProtocol: "Abre el sitio con un servidor local o alojamiento, no directamente desde index.html.",
    invalidSupabaseConfig: "La configuración de Supabase no es válida:",
    plannerFunctionMissing: "La función de planificación no está publicada. Sigue SUPABASE_SETUP.md.",
    signInRequired: "Inicia sesión para guardar viajes y usar el planificador.",
    signupCheckEmail: "Confirma tu cuenta desde el correo electrónico y luego inicia sesión.",
    authSuccess: "Has iniciado sesión.", signOutSuccess: "Has cerrado sesión.",
    loadingTrips: "Cargando tus viajes...", tripsLoadFailed: "No se pudieron cargar los viajes.",
    noTrips: "Todavía no tienes viajes guardados.", viewTrip: "Ver", deleteTrip: "Eliminar",
    confirmDeleteTrip: "¿Eliminar este viaje?", tripDeleted: "Viaje eliminado.",
    tripSaved: "Viaje guardado en tu cuenta.", generatingPlan: "Creando tu itinerario...",
    savingTrip: "Guardando viaje...", plannerSignInRequired: "Inicia sesión para planificar y guardar viajes.",
    tripDays: "días", dateNotSet: "Fecha no indicada", dayLabel: "Día",
    invalidItinerary: "El itinerario no es válido. Inténtalo de nuevo.",
    photosLoading: "Cargando imágenes...", photosLoadFailed: "No se pudieron cargar las imágenes de este lugar.",
    recommendedDuration: "Duración recomendada: 2–3 horas",
    seasonCheck: "Consulta el clima local y los horarios según la temporada.",
    photoLabel: "Foto", photoCredit: "Fotos de Wikimedia Commons", openPhoto: "Abrir imagen",
    chooseLanguage: "Elegir idioma", searchAria: "Buscar", searchLandmarksAria: "Buscar lugares", closeAria: "Cerrar",
    authError: "No se pudo iniciar sesión. Revisa tus datos e inténtalo de nuevo.",
    planError: "No se pudo crear el itinerario. Inténtalo de nuevo.",
    ancientWonder: "Maravilla antigua", historicMarket: "Mercado histórico", temple: "Templo faraónico",
    royalNecropolis: "Necrópolis real", islandTemple: "Templo insular", coastalFortress: "Fortaleza costera",
    modernMuseum: "Museo moderno", classicMuseum: "Museo clásico", from: "Desde", entry: "Entrada",
    tickets: "Entradas", explorePlace: "Explorar",
    pyramidsDesc: "La maravilla más antigua del mundo y un testimonio del genio del antiguo Egipto.",
    khanDesc: "Un encantador laberinto de artesanía, cafés y rincones que conservan el espíritu del viejo El Cairo.",
    karnakDesc: "El mayor complejo religioso de la antigüedad, rodeado de enormes columnas y jeroglíficos.",
    valleyDesc: "Recorre el viaje de los faraones al más allá a través de tumbas reales ricamente pintadas.",
    philaeDesc: "Templo dedicado a Isis, sobre las aguas del Nilo en un entorno sereno e inolvidable.",
    qaitbayDesc: "Fortaleza mameluca en el puerto oriental de Alejandría, con vistas al Mediterráneo.",
    gemDesc: "El mayor museo arqueológico del mundo, con tesoros de Egipto en una presentación contemporánea.",
    museumDesc: "Tesoros de Tutankamón y objetos únicos en el corazón de la histórica plaza Tahrir.",
    guideLabel: "Guía del visitante", guideTitle: "Antes de ir", bestTimeTitle: "Mejor época para visitar",
    historyTitle: "Descripción e historia", visitorTipsTitle: "Consejo de visita",
    bestTime: "La mejor temporada depende del destino; consulta el clima y la temporada local antes de reservar.", dressTitle: "Ropa adecuada",
    dress: "Lleva ropa cómoda adecuada al clima local y agua y protección solar cuando sea necesario.", photoTitle: "Fotografía",
    photo: "Las normas fotográficas varían en el interior. Pregunta antes de fotografiar.", transportTitle: "Cómo desplazarse",
    transport: "Utiliza transporte local de confianza y reserva con antelación en temporada alta.",
    quote: "Cada piedra cuenta una historia; cada camino conduce a un nuevo capítulo de la historia.",
    currencyLabel: "Conversor de moneda", currencyTitle: "Elige tu moneda",
    currencySearchPlaceholder: "Buscar país o moneda...",
    pyramidsName: "Las Pirámides", khanName: "Jan el-Jalili", karnakName: "Templo de Karnak",
    valleyName: "Valle de los Reyes y las Reinas", philaeName: "Templo de File", qaitbayName: "Ciudadela de Qaitbay",
    gemName: "Gran Museo Egipcio", museumName: "Museo Egipcio de Tahrir",
    giza: "Guiza", cairo: "El Cairo", luxor: "Luxor", aswan: "Asuán", alexandria: "Alejandría"
  },
  ru: {
    documentTitle: "Путеводитель по миру — Памятники и культура",
    brandTitle: "Путеводитель по миру",
    eyebrow: "Путеводитель по всему миру", heroTitle: "Откройте мир<br>через его историю",
    heroSubtitle: "От пирамид Египта до Великой Китайской стены — откройте памятники, сформировавшие наш мир.",
    explore: "Исследовать достопримечательности", mustSee: "Обязательные места", discover: "Откройте мир", places: "мест",
    searchPlaces: "Поиск стран и достопримечательностей...", searchCountries: "Поиск стран...", noCountryResults: "Страны по вашему запросу не найдены.", allCountries: "Все страны", selectCountry: "Выберите страну", ticketLabel: "Примерная цена билета", noResults: "Ничего не найдено.",
    unescoLabel: "Объект Всемирного наследия ЮНЕСКО",
    plannerButton: "План поездки", signInButton: "Войти", signInWithGitHub: "Войти через GitHub", myAccount: "Мой аккаун트",
    plannerKicker: "Планирование с Gemini", plannerTitle: "Умный планировщик поездок",
    accountKicker: "Ваш аккаунт и поездки", accountTitle: "Войти", emailLabel: "Электронная почта",
    passwordLabel: "Пароль", signUpButton: "Создать аккаунт", createAccount: "Создать новый аккаунт",
    hasAccount: "Уже есть аккаунт? Войти", signOut: "Выйти", myTrips: "Мои сохраненные поездки",
    accountDashboard: "Панель аккаунта", accountAvatarAlt: "Фото профиля аккаунта", profileNameLabel: "Отображаемое имя", saveProfile: "Сохранить профиль",
    changePhoto: "Изменить фото", savedTripsCount: "Сохраненные поездки", plannedDaysCount: "Запланировано дней",
    accountSummary: "Сводка аккаунта", savingProfile: "Сохранение профиля...", profileUpdated: "Профиль обновлен.", profileSaveFailed: "Не удалось сохранить профиль.",
    avatarTypeError: "Выберите изображение JPG, PNG, WebP или GIF.", avatarSizeError: "Размер изображения не должен превышать 5 МБ.",
    avatarUploadFailed: "Не удалось загрузить фото. Проверьте bucket avatars и политики Supabase Storage.",
    destinationLabel: "Направление", startDateLabel: "Дата начала", durationLabel: "Количество дней",
    budgetLabel: "Бюджет", budgetLow: "Экономный", budgetMedium: "Средний", budgetHigh: "Комфортный",
    interestsLabel: "Ваши интересы", interestsPlaceholder: "Например: история, местная кухня, природа",
    generateTrip: "Создать план поездки", saveTrip: "Сохранить поездку в аккаунте",
    configMissing: "Supabase не настроен. Выполните инструкции из SUPABASE_SETUP.md.",
    sdkMissing: "Не удалось загрузить библиотеку Supabase. Проверьте интернет и обновите страницу.",
    fileProtocol: "Откройте сайт через локальный сервер или хостинг, а не напрямую из index.html.",
    invalidSupabaseConfig: "Некорректная конфигурация Supabase:",
    plannerFunctionMissing: "Функция планирования не опубликована. Выполните инструкции SUPABASE_SETUP.md.",
    signInRequired: "Войдите, чтобы сохранять поездки и пользоваться планировщиком.",
    signupCheckEmail: "Подтвердите аккаунт по электронной почте, затем войдите.",
    authSuccess: "Вы вошли в систему.", signOutSuccess: "Вы вышли из системы.",
    loadingTrips: "Загрузка поездок...", tripsLoadFailed: "Не удалось загрузить поездки.",
    noTrips: "Сохраненных поездок пока нет.", viewTrip: "Открыть", deleteTrip: "Удалить",
    confirmDeleteTrip: "Удалить эту поездку?", tripDeleted: "Поездка удалена.",
    tripSaved: "Поездка сохранена в аккаунте.", generatingPlan: "Создание плана поездки...",
    savingTrip: "Сохранение поездки...", plannerSignInRequired: "Войдите, чтобы планировать и сохранять поездки.",
    tripDays: "дн.", dateNotSet: "Дата не указана", dayLabel: "День",
    invalidItinerary: "План поездки некорректен. Попробуйте еще раз.",
    photosLoading: "Загрузка изображений...", photosLoadFailed: "Не удалось загрузить фотографии этого места.",
    recommendedDuration: "Рекомендуемое время: 2–3 часа",
    seasonCheck: "Проверьте местную погоду и сезонный график работы.",
    photoLabel: "Фото", photoCredit: "Фотографии с Wikimedia Commons", openPhoto: "Открыть изображение",
    chooseLanguage: "Выбрать язык", searchAria: "Поиск", searchLandmarksAria: "Поиск достопримечательностей", closeAria: "Закрыть",
    authError: "Не удалось войти. Проверьте данные и повторите попытку.",
    planError: "Не удалось создать план поездки. Попробуйте еще раз.",
    ancientWonder: "Древнее чудо", historicMarket: "Исторический рынок", temple: "Фараонов храм",
    royalNecropolis: "Царский некрополь", islandTemple: "Островной храм", coastalFortress: "Прибрежная крепость",
    modernMuseum: "Современный музей", classicMuseum: "Классический музей", from: "От", entry: "Вход",
    tickets: "Билеты", explorePlace: "Исследовать",
    pyramidsDesc: "Древнейшее чудо света и свидетельство гениальности древних египтян.",
    khanDesc: "Удивительный лабиринт ремесел, кафе и уголков со духом старого Каира.",
    karnakDesc: "Крупнейший древний религиозный комплекс с огромными колоннами и иероглифами.",
    valleyDesc: "Исследуйте путь фараонов в загробный мир через богато расписанные царские гробницы.",
    philaeDesc: "Храм богини Исиды на Ниле в спокойной и незабываемой обстановке.",
    qaitbayDesc: "Мамлюкская крепость в восточной гавани Александрии у Средиземного моря.",
    gemDesc: "Крупнейший археологический музей мира с сокровищами Египта в современном оформлении.",
    museumDesc: "Сокровища Тутанхамона и редкие артефакты в сердце исторической площади Тахрир.",
    guideLabel: "Гид для посетителей", guideTitle: "Перед поездкой", bestTimeTitle: "Лучшее время для посещения",
    historyTitle: "Обзор и история", visitorTipsTitle: "Совет для посещения",
    bestTime: "Лучший сезон зависит от места; перед поездкой проверьте местную погоду и туристический сезон.", dressTitle: "Одежда",
    dress: "Выбирайте удобную одежду по погоде и при необходимости берите воду и защиту от солнца.", photoTitle: "Фотосъемка",
    photo: "Внутри действуют свои правила съемки. Спросите разрешение перед фотографией.", transportTitle: "Передвижение",
    transport: "Пользуйтесь надежным местным транспортом и заранее бронируйте популярные места.",
    quote: "Каждый камень рассказывает историю, а каждый путь ведет к новой главе.",
    currencyLabel: "Конвертер валют", currencyTitle: "Выберите валюту",
    currencySearchPlaceholder: "Найти страну или валюту...",
    pyramidsName: "Пирамиды Гизы", khanName: "Хан эль-Халили", karnakName: "Храм Карнака",
    valleyName: "Долина царей и цариц", philaeName: "Храм Филе", qaitbayName: "Крепость Кайтбей",
    gemName: "Большой Египетский музей", museumName: "Египетский музей на площади Тахрир",
    giza: "Гиза", cairo: "Каир", luxor: "Луксор", aswan: "Асуан", alexandria: "Александрия"
  },
  zh: {
    documentTitle: "世界旅行指南 — 地标与文化",
    brandTitle: "世界旅行指南",
    eyebrow: "世界旅行指南", heroTitle: "探索世界<br>走进历史文明",
    heroSubtitle: "从埃及金字塔到中国长城，探索塑造世界历史的著名地标。",
    explore: "探索景点", mustSee: "必游目的地", discover: "探索世界", places: "个景点",
    searchPlaces: "搜索国家或景点...", searchCountries: "搜索国家...", noCountryResults: "没有找到匹配的国家。", allCountries: "所有国家", selectCountry: "选择国家", ticketLabel: "门票参考价", noResults: "没有找到匹配的景点。",
    unescoLabel: "联合国教科文组织世界遗产",
    plannerButton: "行程规划", signInButton: "登录", signInWithGitHub: "使用 GitHub 登录", myAccount: "我的账户",
    plannerKicker: "使用 Gemini 规划行程", plannerTitle: "智能旅行规划",
    accountKicker: "您的账户与行程", accountTitle: "登录", emailLabel: "电子邮箱",
    passwordLabel: "密码", signUpButton: "创建账户", createAccount: "创建新账户",
    hasAccount: "已有账户？登录", signOut: "退出登录", myTrips: "我保存的行程",
    accountDashboard: "账户面板", accountAvatarAlt: "账户头像", profileNameLabel: "显示名称", saveProfile: "保存资料",
    changePhoto: "更换照片", savedTripsCount: "已保存行程", plannedDaysCount: "计划天数",
    accountSummary: "账户摘要", savingProfile: "正在保存资料...", profileUpdated: "资料已更新。", profileSaveFailed: "无法保存资料。",
    avatarTypeError: "请选择 JPG、PNG、WebP 或 GIF 图片。", avatarSizeError: "图片大小不能超过 5 MB。",
    avatarUploadFailed: "无法上传照片。请检查 Supabase 中的 avatars 存储桶及其策略。",
    destinationLabel: "目的地", startDateLabel: "出发日期", durationLabel: "旅行天数",
    budgetLabel: "预算", budgetLow: "经济", budgetMedium: "适中", budgetHigh: "舒适",
    interestsLabel: "您的兴趣", interestsPlaceholder: "例如：历史、当地美食、自然风光",
    generateTrip: "生成行程计划", saveTrip: "将行程保存到账户",
    configMissing: "尚未配置 Supabase。请按照 SUPABASE_SETUP.md 完成设置。",
    sdkMissing: "无法加载 Supabase 库。请检查网络连接并刷新页面。",
    fileProtocol: "请通过本地服务器或网站托管打开页面，不要直接打开 index.html。",
    invalidSupabaseConfig: "Supabase 配置无效：",
    plannerFunctionMissing: "行程规划函数尚未部署。请按照 SUPABASE_SETUP.md 操作。",
    signInRequired: "请先登录以保存行程并使用规划工具。",
    signupCheckEmail: "请查看电子邮箱并确认账户，然后登录。",
    authSuccess: "登录成功。", signOutSuccess: "已退出登录。",
    loadingTrips: "正在加载行程...", tripsLoadFailed: "无法加载行程。",
    noTrips: "尚无已保存的行程。", viewTrip: "查看", deleteTrip: "删除",
    confirmDeleteTrip: "确定删除此行程吗？", tripDeleted: "行程已删除。",
    tripSaved: "行程已保存到账户。", generatingPlan: "正在生成行程计划...",
    savingTrip: "正在保存行程...", plannerSignInRequired: "请先登录以规划并保存行程。",
    tripDays: "天", dateNotSet: "未设置日期", dayLabel: "第",
    invalidItinerary: "行程计划无效，请重试。",
    photosLoading: "正在加载图片...", photosLoadFailed: "无法加载此景点的图片。",
    recommendedDuration: "建议游览：2–3小时",
    seasonCheck: "请查看当地天气和景点季节性开放时间。",
    photoLabel: "照片", photoCredit: "图片来自 Wikimedia Commons", openPhoto: "打开图片",
    chooseLanguage: "选择语言", searchAria: "搜索", searchLandmarksAria: "搜索景点", closeAria: "关闭",
    authError: "登录失败，请检查信息后重试。",
    planError: "无法生成行程计划，请重试。",
    ancientWonder: "古代奇迹", historicMarket: "历史集市", temple: "法老神庙",
    royalNecropolis: "皇家墓地", islandTemple: "岛屿神庙", coastalFortress: "海岸堡垒",
    modernMuseum: "现代博物馆", classicMuseum: "经典博物馆", from: "起价", entry: "入场",
    tickets: "门票", explorePlace: "探索",
    pyramidsDesc: "世界最古老的奇迹之一，见证古埃及文明的卓越智慧。",
    khanDesc: "迷人的手工艺品、咖啡馆和街巷，处处流淌着老开罗的气息。",
    karnakDesc: "古代最大的宗教建筑群，矗立着宏伟的圆柱和象形文字。",
    valleyDesc: "穿行于色彩丰富的皇家陵墓，探索法老通往来世的旅程。",
    philaeDesc: "供奉伊西斯女神的神庙，坐落于尼罗河水中，宁静而难忘。",
    qaitbayDesc: "位于亚历山大东港的马穆鲁克堡垒，可俯瞰地中海。",
    gemDesc: "世界最大的考古博物馆，以现代方式集中展示埃及珍宝。",
    museumDesc: "图坦卡蒙珍宝与稀有文物汇聚于历史悠久的解放广场。",
    guideLabel: "游客指南", guideTitle: "出发前须知", bestTimeTitle: "最佳旅行时间",
    historyTitle: "简介与历史", visitorTipsTitle: "游览提示",
    bestTime: "最佳季节因目的地而异，出行前请查看当地天气和旅游季节。", dressTitle: "着装建议",
    dress: "根据当地天气穿着舒适衣物，并按需携带饮用水和防晒用品。", photoTitle: "摄影须知",
    photo: "馆内摄影规定不同，请先询问；商业摄影需获得许可。", transportTitle: "出行方式",
    transport: "选择可靠的当地交通方式，并在旺季提前预订热门景点。",
    quote: "每一块石头都在讲述故事，每条道路都通向历史的新篇章。",
    currencyLabel: "货币换算", currencyTitle: "选择货币",
    currencySearchPlaceholder: "搜索国家或货币...",
    pyramidsName: "吉萨金字塔", khanName: "汗·哈利利市场", karnakName: "卡尔纳克神庙",
    valleyName: "帝王谷与王后谷", philaeName: "菲莱神庙", qaitbayName: "盖特拜堡",
    gemName: "大埃及博物馆", museumName: "解放广场埃及博物馆",
    giza: "吉萨", cairo: "开罗", luxor: "卢克索", aswan: "阿斯旺", alexandria: "亚历山大"
  }
};

const addedLanguageTranslations = {
  fr: {
    documentTitle: "Votre guide du monde — Monuments et cultures",
    brandTitle: "Votre guide du monde",
    eyebrow: "Votre guide pour découvrir le monde", heroTitle: "Découvrez le monde<br>à travers son histoire",
    heroSubtitle: "Des pyramides d’Égypte à la Grande Muraille de Chine, découvrez les sites qui ont marqué l’histoire.",
    explore: "Explorer les sites", mustSee: "Destinations incontournables", discover: "Découvrez les monuments du monde",
    places: "sites", unescoLabel: "Site du patrimoine mondial de l’UNESCO",
    searchPlaces: "Rechercher un pays ou un monument...", searchCountries: "Rechercher un pays...", noCountryResults: "Aucun pays ne correspond à la recherche.", allCountries: "Tous les pays",
    selectCountry: "Choisir un pays", ticketLabel: "Prix estimé du billet", noResults: "Aucun monument ne correspond à votre recherche.",
    plannerButton: "Organiser un voyage", signInButton: "Se connecter", signInWithGitHub: "Se connecter avec GitHub", myAccount: "Mon compte",
    plannerKicker: "Planifiez avec Gemini", plannerTitle: "Organisateur de voyage IA",
    accountKicker: "Votre compte et vos voyages", accountTitle: "Se connecter", emailLabel: "Adresse e-mail",
    passwordLabel: "Mot de passe", signUpButton: "Créer un compte", createAccount: "Créer un nouveau compte",
    hasAccount: "Vous avez déjà un compte ? Connectez-vous", signOut: "Se déconnecter", myTrips: "Mes voyages enregistrés",
    accountDashboard: "Tableau de bord", accountAvatarAlt: "Photo de profil du compte", profileNameLabel: "Nom affiché", saveProfile: "Enregistrer le profil",
    changePhoto: "Changer la photo", savedTripsCount: "Voyages enregistrés", plannedDaysCount: "Jours planifiés",
    accountSummary: "Résumé du compte", savingProfile: "Enregistrement du profil...", profileUpdated: "Profil mis à jour.", profileSaveFailed: "Impossible d’enregistrer le profil.",
    avatarTypeError: "Choisissez une image JPG, PNG, WebP ou GIF.", avatarSizeError: "L’image ne doit pas dépasser 5 Mo.",
    avatarUploadFailed: "Impossible d’envoyer la photo. Vérifiez le bucket avatars et ses règles Supabase Storage.",
    destinationLabel: "Destination", startDateLabel: "Date de départ", durationLabel: "Nombre de jours",
    budgetLabel: "Budget", budgetLow: "Économique", budgetMedium: "Modéré", budgetHigh: "Confortable",
    interestsLabel: "Vos centres d’intérêt", interestsPlaceholder: "Ex. : histoire, cuisine locale, nature",
    generateTrip: "Créer l’itinéraire", saveTrip: "Enregistrer dans mon compte",
    configMissing: "Supabase n’est pas configuré. Suivez les étapes du fichier SUPABASE_SETUP.md.",
    sdkMissing: "La bibliothèque Supabase n’a pas pu être chargée. Vérifiez votre connexion puis actualisez la page.",
    fileProtocol: "Ouvrez le site depuis un serveur local ou un hébergement, et non directement depuis index.html.",
    invalidSupabaseConfig: "La configuration Supabase est invalide :",
    plannerFunctionMissing: "La fonction de planification n’est pas déployée. Suivez SUPABASE_SETUP.md.",
    signInRequired: "Connectez-vous pour enregistrer vos voyages et utiliser le planificateur.",
    signupCheckEmail: "Vérifiez votre e-mail pour confirmer votre compte, puis connectez-vous.",
    authSuccess: "Vous êtes connecté.", signOutSuccess: "Vous êtes déconnecté.",
    loadingTrips: "Chargement de vos voyages...", tripsLoadFailed: "Impossible de charger les voyages.",
    noTrips: "Aucun voyage enregistré pour le moment.", viewTrip: "Voir", deleteTrip: "Supprimer",
    confirmDeleteTrip: "Supprimer ce voyage ?", tripDeleted: "Voyage supprimé.",
    tripSaved: "Voyage enregistré dans votre compte.", generatingPlan: "Création de votre itinéraire...",
    savingTrip: "Enregistrement du voyage...", plannerSignInRequired: "Connectez-vous pour planifier et enregistrer vos voyages.",
    tripDays: "jours", dateNotSet: "Date non définie", dayLabel: "Jour",
    invalidItinerary: "L’itinéraire généré est invalide. Veuillez réessayer.",
    photosLoading: "Chargement des photos...", photosLoadFailed: "Impossible de charger les photos de ce site.",
    recommendedDuration: "Durée conseillée : 2 à 3 heures",
    seasonCheck: "Vérifiez la météo locale et les horaires saisonniers.",
    photoLabel: "Photo", photoCredit: "Photos de Wikimedia Commons", openPhoto: "Ouvrir l’image",
    chooseLanguage: "Choisir la langue", searchAria: "Rechercher", searchLandmarksAria: "Rechercher des monuments", closeAria: "Fermer",
    authError: "Connexion impossible. Vérifiez vos informations et réessayez.",
    planError: "Impossible de créer l’itinéraire. Veuillez réessayer.",
    ancientWonder: "Merveille antique", historicMarket: "Marché historique", temple: "Temple pharaonique",
    royalNecropolis: "Nécropole royale", islandTemple: "Temple insulaire", coastalFortress: "Forteresse côtière",
    modernMuseum: "Musée moderne", classicMuseum: "Musée classique", from: "À partir de", entry: "Entrée",
    tickets: "Billets", explorePlace: "Explorer", pyramidsName: "Pyramides de Gizeh",
    khanName: "Khan el-Khalili", karnakName: "Temple de Karnak", valleyName: "Vallée des Rois et des Reines",
    philaeName: "Temple de Philae", qaitbayName: "Citadelle de Qaitbay",
    gemName: "Grand Musée égyptien", museumName: "Musée égyptien du Caire",
    pyramidsDesc: "Les pyramides de Gizeh témoignent du génie de l’Égypte ancienne.",
    khanDesc: "Un dédale animé d’artisanat, de cafés et de ruelles au cœur du vieux Caire.",
    karnakDesc: "Le vaste complexe religieux de l’Antiquité, célèbre pour ses colonnes et ses hiéroglyphes.",
    valleyDesc: "Découvrez les tombeaux royaux richement décorés des pharaons.",
    philaeDesc: "Un temple dédié à Isis, posé sur les eaux du Nil dans un cadre paisible.",
    qaitbayDesc: "Une forteresse mamelouke sur le port d’Alexandrie, face à la Méditerranée.",
    gemDesc: "Un musée moderne consacré aux trésors de l’Égypte ancienne, près des pyramides.",
    museumDesc: "Des trésors de Toutânkhamon et des antiquités au cœur du Caire historique.",
    guideLabel: "Guide de visite", guideTitle: "Avant de partir", bestTimeTitle: "Meilleure période",
    historyTitle: "Présentation et histoire", visitorTipsTitle: "Conseil de visite",
    bestTime: "La meilleure saison dépend de la destination ; vérifiez la météo avant de réserver.",
    dressTitle: "Tenue conseillée", dress: "Portez des vêtements confortables adaptés à la météo et prévoyez de l’eau et une protection solaire.",
    photoTitle: "Photographie", photo: "Les règles de photographie varient selon les lieux. Demandez l’autorisation avant de prendre des photos.",
    transportTitle: "Se déplacer", transport: "Privilégiez les transports locaux fiables et réservez à l’avance en haute saison.",
    quote: "Chaque pierre raconte une histoire ; chaque chemin ouvre un nouveau chapitre.",
    currencyLabel: "Convertisseur de devises", currencyTitle: "Choisissez votre devise",
    currencySearchPlaceholder: "Rechercher un pays ou une devise...",
    giza: "Gizeh", cairo: "Le Caire", luxor: "Louxor", aswan: "Assouan", alexandria: "Alexandrie"
  },
  ja: {
    documentTitle: "世界旅行ガイド — 名所と文化",
    brandTitle: "世界旅行ガイド",
    eyebrow: "世界を巡る旅のガイド", heroTitle: "世界を発見しよう<br>歴史と文化をたどって",
    heroSubtitle: "エジプトのピラミッドから万里の長城まで、世界の歴史を彩る名所を紹介します。",
    explore: "名所を見る", mustSee: "必見の旅行先", discover: "世界の名所を見つけよう",
    places: "件の名所", unescoLabel: "ユネスコ世界遺産",
    searchPlaces: "国や名所を検索...", searchCountries: "国を検索...", noCountryResults: "一致する国が見つかりません。", allCountries: "すべての国",
    selectCountry: "国を選択", ticketLabel: "入場料の目安", noResults: "検索条件に一致する名所はありません。",
    plannerButton: "旅行を計画", signInButton: "ログイン", signInWithGitHub: "GitHub でログイン", myAccount: "アカウント",
    plannerKicker: "Geminiで旅行を計画", plannerTitle: "AI旅行プランナー",
    accountKicker: "アカウントと旅行", accountTitle: "ログイン", emailLabel: "メールアドレス",
    passwordLabel: "パスワード", signUpButton: "アカウントを作成", createAccount: "新しいアカウントを作成",
    hasAccount: "アカウントをお持ちですか？ログイン", signOut: "ログアウト", myTrips: "保存した旅行",
    accountDashboard: "アカウントダッシュボード", accountAvatarAlt: "アカウントのプロフィール写真", profileNameLabel: "表示名", saveProfile: "プロフィールを保存",
    changePhoto: "写真を変更", savedTripsCount: "保存した旅行", plannedDaysCount: "計画日数",
    accountSummary: "アカウント概要", savingProfile: "プロフィールを保存中...", profileUpdated: "プロフィールを更新しました。", profileSaveFailed: "プロフィールを保存できませんでした。",
    avatarTypeError: "JPG、PNG、WebP、GIF形式の画像を選択してください。", avatarSizeError: "画像サイズは5MB以下にしてください。",
    avatarUploadFailed: "写真をアップロードできません。Supabase の avatars バケットと Storage ポリシーを確認してください。",
    destinationLabel: "目的地", startDateLabel: "出発日", durationLabel: "旅行日数",
    budgetLabel: "予算", budgetLow: "節約", budgetMedium: "標準", budgetHigh: "ゆったり",
    interestsLabel: "興味・関心", interestsPlaceholder: "例：歴史、郷土料理、自然",
    generateTrip: "旅行プランを作成", saveTrip: "アカウントに保存",
    configMissing: "Supabase が設定されていません。SUPABASE_SETUP.md の手順に従ってください。",
    sdkMissing: "Supabase ライブラリを読み込めませんでした。接続を確認してページを再読み込みしてください。",
    fileProtocol: "index.html を直接開かず、ローカルサーバーまたはホスティングから開いてください。",
    invalidSupabaseConfig: "Supabase の設定が無効です：",
    plannerFunctionMissing: "旅行プラン機能がデプロイされていません。SUPABASE_SETUP.md を確認してください。",
    signInRequired: "旅行を保存してプランナーを使うにはログインしてください。",
    signupCheckEmail: "メールを確認してアカウントを認証してからログインしてください。",
    authSuccess: "ログインしました。", signOutSuccess: "ログアウトしました。",
    loadingTrips: "旅行を読み込み中...", tripsLoadFailed: "旅行を読み込めませんでした。",
    noTrips: "保存された旅行はまだありません。", viewTrip: "表示", deleteTrip: "削除",
    confirmDeleteTrip: "この旅行を削除しますか？", tripDeleted: "旅行を削除しました。",
    tripSaved: "旅行をアカウントに保存しました。", generatingPlan: "旅行プランを作成中...",
    savingTrip: "旅行を保存中...", plannerSignInRequired: "旅行の計画と保存にはログインしてください。",
    tripDays: "日間", dateNotSet: "日付未設定", dayLabel: "日目",
    invalidItinerary: "旅行プランが正しくありません。もう一度お試しください。",
    photosLoading: "写真を読み込み中...", photosLoadFailed: "この名所の写真を読み込めませんでした。",
    recommendedDuration: "見学の目安：2～3時間",
    seasonCheck: "現地の天気と季節ごとの開館時間をご確認ください。",
    photoLabel: "写真", photoCredit: "Wikimedia Commons の写真", openPhoto: "画像を開く",
    chooseLanguage: "言語を選択", searchAria: "検索", searchLandmarksAria: "名所を検索", closeAria: "閉じる",
    authError: "ログインできません。入力内容を確認して再度お試しください。",
    planError: "旅行プランを作成できませんでした。もう一度お試しください。",
    ancientWonder: "古代の驚異", historicMarket: "歴史ある市場", temple: "古代エジプトの神殿",
    royalNecropolis: "王家の墓地", islandTemple: "島の神殿", coastalFortress: "海岸の要塞",
    modernMuseum: "近代的な博物館", classicMuseum: "歴史博物館", from: "料金", entry: "入場",
    tickets: "チケット", explorePlace: "見る", pyramidsName: "ギザのピラミッド",
    khanName: "ハン・ハリーリ市場", karnakName: "カルナック神殿", valleyName: "王家の谷と王妃の谷",
    philaeName: "フィラエ神殿", qaitbayName: "カーイト・ベイ要塞",
    gemName: "大エジプト博物館", museumName: "カイロ・エジプト博物館",
    pyramidsDesc: "ギザのピラミッドは古代エジプト文明の偉大さを今に伝えています。",
    khanDesc: "旧カイロの雰囲気が残る、工芸品やカフェが並ぶ活気ある市場です。",
    karnakDesc: "巨大な列柱と碑文で知られる、古代最大級の宗教建築群です。",
    valleyDesc: "色鮮やかな装飾が残る王家の墓を訪ね、ファラオの歴史に触れましょう。",
    philaeDesc: "ナイル川の島に建つ、女神イシスを祀った美しい神殿です。",
    qaitbayDesc: "地中海を望むアレクサンドリア港のマムルーク朝時代の要塞です。",
    gemDesc: "ピラミッド近くにある、古代エジプトの至宝を展示する現代的な博物館です。",
    museumDesc: "歴史あるタハリール広場の博物館で、ツタンカーメンの財宝などを鑑賞できます。",
    guideLabel: "旅行ガイド", guideTitle: "出発前に", bestTimeTitle: "おすすめの時期",
    historyTitle: "概要と歴史", visitorTipsTitle: "見学のヒント",
    bestTime: "おすすめの時期は目的地によって異なります。予約前に現地の天候をご確認ください。",
    dressTitle: "服装", dress: "天候に合った動きやすい服装を選び、必要に応じて水や日よけを用意しましょう。",
    photoTitle: "写真撮影", photo: "施設内の撮影ルールをご確認ください。撮影前に許可をお尋ねください。",
    transportTitle: "交通", transport: "信頼できる現地交通を利用し、繁忙期は早めに予約しましょう。",
    quote: "一つ一つの石が物語を語り、道の先には歴史の新たな一章が待っています。",
    currencyLabel: "通貨換算", currencyTitle: "通貨を選択",
    currencySearchPlaceholder: "国または通貨を検索...",
    giza: "ギザ", cairo: "カイロ", luxor: "ルクソール", aswan: "アスワン", alexandria: "アレクサンドリア"
  },
  ko: {
    documentTitle: "세계 여행 가이드 — 명소와 문화",
    brandTitle: "세계 여행 가이드",
    eyebrow: "세계를 발견하는 여행 안내", heroTitle: "세계의 역사와<br>문화를 만나보세요",
    heroSubtitle: "이집트 피라미드부터 만리장성까지, 세계의 역사를 만든 명소를 만나보세요.",
    explore: "명소 둘러보기", mustSee: "꼭 가봐야 할 여행지", discover: "세계의 명소를 만나보세요",
    places: "개 명소", unescoLabel: "유네스코 세계유산",
    searchPlaces: "국가 또는 명소 검색...", searchCountries: "국가 검색...", noCountryResults: "검색과 일치하는 국가가 없습니다.", allCountries: "모든 국가",
    selectCountry: "국가 선택", ticketLabel: "예상 입장료", noResults: "검색 결과와 일치하는 명소가 없습니다.",
    plannerButton: "여행 계획", signInButton: "로그인", signInWithGitHub: "GitHub로 로그인", myAccount: "내 계정",
    plannerKicker: "Gemini로 여행 계획하기", plannerTitle: "AI 여행 플래너",
    accountKicker: "계정 및 여행", accountTitle: "로그인", emailLabel: "이메일 주소",
    passwordLabel: "비밀번호", signUpButton: "계정 만들기", createAccount: "새 계정 만들기",
    hasAccount: "이미 계정이 있나요? 로그인", signOut: "로그아웃", myTrips: "저장한 여행",
    accountDashboard: "계정 대시보드", accountAvatarAlt: "계정 프로필 사진", profileNameLabel: "표시 이름", saveProfile: "프로필 저장",
    changePhoto: "사진 변경", savedTripsCount: "저장한 여행", plannedDaysCount: "계획한 일수",
    accountSummary: "계정 요약", savingProfile: "프로필 저장 중...", profileUpdated: "프로필이 업데이트되었습니다.", profileSaveFailed: "프로필을 저장하지 못했습니다.",
    avatarTypeError: "JPG, PNG, WebP 또는 GIF 이미지를 선택하세요.", avatarSizeError: "이미지는 5MB 이하여야 합니다.",
    avatarUploadFailed: "사진을 업로드하지 못했습니다. Supabase의 avatars 버킷과 Storage 정책을 확인하세요.",
    destinationLabel: "여행지", startDateLabel: "출발 날짜", durationLabel: "여행 일수",
    budgetLabel: "예산", budgetLow: "절약형", budgetMedium: "보통", budgetHigh: "여유로운",
    interestsLabel: "관심사", interestsPlaceholder: "예: 역사, 현지 음식, 자연",
    generateTrip: "여행 일정 만들기", saveTrip: "내 계정에 저장",
    configMissing: "Supabase가 설정되지 않았습니다. SUPABASE_SETUP.md의 안내를 따르세요.",
    sdkMissing: "Supabase 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인하고 페이지를 새로고침하세요.",
    fileProtocol: "index.html 파일을 직접 열지 말고 로컬 서버나 호스팅을 통해 사이트를 여세요.",
    invalidSupabaseConfig: "Supabase 설정이 올바르지 않습니다:",
    plannerFunctionMissing: "여행 플래너 함수가 배포되지 않았습니다. SUPABASE_SETUP.md를 확인하세요.",
    signInRequired: "여행을 저장하고 플래너를 이용하려면 로그인하세요.",
    signupCheckEmail: "이메일을 확인하여 계정을 인증한 다음 로그인하세요.",
    authSuccess: "로그인되었습니다.", signOutSuccess: "로그아웃되었습니다.",
    loadingTrips: "여행을 불러오는 중...", tripsLoadFailed: "여행을 불러오지 못했습니다.",
    noTrips: "저장된 여행이 아직 없습니다.", viewTrip: "보기", deleteTrip: "삭제",
    confirmDeleteTrip: "이 여행을 삭제할까요?", tripDeleted: "여행을 삭제했습니다.",
    tripSaved: "여행을 계정에 저장했습니다.", generatingPlan: "여행 일정을 만드는 중...",
    savingTrip: "여행 저장 중...", plannerSignInRequired: "여행을 계획하고 저장하려면 로그인하세요.",
    tripDays: "일", dateNotSet: "날짜 미정", dayLabel: "일차",
    invalidItinerary: "생성된 여행 일정이 올바르지 않습니다. 다시 시도하세요.",
    photosLoading: "사진을 불러오는 중...", photosLoadFailed: "이 명소의 사진을 불러오지 못했습니다.",
    recommendedDuration: "추천 관람 시간: 2~3시간",
    seasonCheck: "현지 날씨와 계절별 운영 시간을 확인하세요.",
    photoLabel: "사진", photoCredit: "Wikimedia Commons 사진", openPhoto: "이미지 열기",
    chooseLanguage: "언어 선택", searchAria: "검색", searchLandmarksAria: "명소 검색", closeAria: "닫기",
    authError: "로그인할 수 없습니다. 정보를 확인하고 다시 시도하세요.",
    planError: "여행 일정을 만들 수 없습니다. 다시 시도하세요.",
    ancientWonder: "고대의 불가사의", historicMarket: "역사적인 시장", temple: "고대 이집트 신전",
    royalNecropolis: "왕실 묘역", islandTemple: "섬의 신전", coastalFortress: "해안 요새",
    modernMuseum: "현대 박물관", classicMuseum: "역사 박물관", from: "요금", entry: "입장",
    tickets: "입장권", explorePlace: "둘러보기", pyramidsName: "기자 피라미드",
    khanName: "칸 엘칼릴리 시장", karnakName: "카르나크 신전", valleyName: "왕가의 계곡과 왕비의 계곡",
    philaeName: "필레 신전", qaitbayName: "카이트베이 요새",
    gemName: "대이집트박물관", museumName: "카이로 이집트 박물관",
    pyramidsDesc: "기자 피라미드는 고대 이집트 문명의 위대함을 보여주는 대표적인 유적입니다.",
    khanDesc: "옛 카이로의 정취와 공예품, 카페가 어우러진 활기찬 시장입니다.",
    karnakDesc: "거대한 기둥과 상형문자로 유명한 고대 최대 규모의 종교 유적지입니다.",
    valleyDesc: "화려한 벽화가 남아 있는 왕릉에서 파라오의 역사를 만나보세요.",
    philaeDesc: "나일강의 섬에 자리한 이시스 여신의 아름다운 신전입니다.",
    qaitbayDesc: "지중해를 바라보는 알렉산드리아 항구의 맘루크 시대 요새입니다.",
    gemDesc: "피라미드 인근에서 고대 이집트의 보물을 만날 수 있는 현대 박물관입니다.",
    museumDesc: "역사적인 타흐리르 광장에서 투탕카멘의 보물과 고대 유물을 만나보세요.",
    guideLabel: "여행 안내", guideTitle: "출발 전에", bestTimeTitle: "방문하기 좋은 시기",
    historyTitle: "개요와 역사", visitorTipsTitle: "방문 팁",
    bestTime: "방문하기 좋은 시기는 여행지마다 다르니 예약 전에 현지 날씨를 확인하세요.",
    dressTitle: "복장", dress: "날씨에 맞는 편안한 옷을 입고 필요하면 물과 자외선 차단 용품을 준비하세요.",
    photoTitle: "사진 촬영", photo: "시설별 촬영 규정을 확인하고 사진을 찍기 전에 허가를 요청하세요.",
    transportTitle: "교통", transport: "믿을 수 있는 현지 교통수단을 이용하고 성수기에는 미리 예약하세요.",
    quote: "돌 하나하나가 이야기를 전하고, 길마다 역사의 새로운 장이 펼쳐집니다.",
    currencyLabel: "환율 계산기", currencyTitle: "통화 선택",
    currencySearchPlaceholder: "국가 또는 통화 검색...",
    giza: "기자", cairo: "카이로", luxor: "룩소르", aswan: "아스완", alexandria: "알렉산드리아"
  }
};

Object.entries(addedLanguageTranslations).forEach(([language, dictionary]) => {
  translations[language] = { ...translations.en, ...dictionary };
});

const interactiveFeatureTranslations = {
  ar: {
    languageLabel: "اللغة:",
    languageSearchPlaceholder: "ابحث عن لغة...",
    languageNoResults: "لا توجد لغة مطابقة.",
    moodKicker: "اختيار ذكي لرحلتك", moodTitle: "سافر حسب مزاجك",
    moodIntro: "اختر مزاجك أو اكتب ما تبحث عنه لنقترح لك 3 معالم مناسبة.",
    moodRelaxation: "هدوء واسترخاء", moodAdventure: "مغامرة وأدرينالين",
    moodCulture: "تاريخ وثقافة", moodRomance: "رومانسية", moodFamily: "عائلي", moodBudget: "اقتصادي",
    moodPromptLabel: "اكتب وصف رحلتك المثالية", moodPromptPlaceholder: "مثال: عايز مكان هادي ومش غالي",
    moodSubmit: "اقترح لي", moodWelcomeSelected: "اختيارات تناسب مزاج {mood}:",
    moodWelcomePrompt: "اختيارات مناسبة لما تبحث عنه:", moodNoResults: "لم نجد معالم مناسبة. جرّب كلمات مثل هادئ أو مغامرة أو اقتصادي.",
    moodView: "اعرف أكتر", moodFallback: "رحلات ثقافية مقترحة لك:",
    dupeTitle: "بديل أرخص", dupeMessage: "وفّر حوالي {percent}% مع {alternative} بدلًا من {landmark}. التوفير تقديري.",
    dupeButton: "شاهد البديل", workDaysKicker: "خطط ميزانيتك",
    workDaysTitle: "كم يوم عمل أحتاج للسفر؟",
    workDaysHelp: "الحساب يعتمد على سعر التذكرة التقديري فقط، ولا يشمل السفر أو الإقامة. لا يتم حفظ بياناتك.",
    monthlySalaryLabel: "راتبك الشهري", salaryCurrencyLabel: "العملة",
    currencyEGP: "جنيه مصري (EGP)", currencySAR: "ريال سعودي (SAR)", currencyUSD: "دولار أمريكي (USD)",
    salaryPlaceholder: "مثال: 15000", calculatorPrompt: "أدخل راتبك الشهري لعرض التقدير.",
    calculatorInvalid: "أدخل راتبًا شهريًا صحيحًا أكبر من صفر.",
    calculatorResult: "بتكلفة تذكرة تقديرية {cost}، تحتاج إلى نحو {days} يوم عمل. وإذا ادخرت 20% من راتبك، فستحتاج إلى {months} شهر.",
    calculatorFree: "مجاني", calculatorDisclaimer: "تقدير تقريبي لسعر التذكرة فقط."
  },
  en: {
    languageLabel: "Language:", languageSearchPlaceholder: "Search languages...",
    languageNoResults: "No matching languages found.",
    moodKicker: "A smarter way to choose", moodTitle: "Travel by mood",
    moodIntro: "Choose a mood or describe your ideal trip to get three matching landmarks.",
    moodRelaxation: "Relaxation", moodAdventure: "Adventure", moodCulture: "History & culture",
    moodRomance: "Romance", moodFamily: "Family", moodBudget: "Budget-friendly",
    moodPromptLabel: "Describe your ideal trip", moodPromptPlaceholder: "For example: a quiet place that isn't expensive",
    moodSubmit: "Find places", moodWelcomeSelected: "A few {mood} picks for you:",
    moodWelcomePrompt: "Suggestions based on what you described:",
    moodNoResults: "No matching landmarks found. Try words like quiet, adventure, or budget-friendly.",
    moodView: "Learn more", moodFallback: "Cultural picks for you:",
    dupeTitle: "A more affordable alternative",
    dupeMessage: "Save around {percent}% with {alternative} instead of {landmark}. Savings are estimates.",
    dupeButton: "View alternative", workDaysKicker: "Plan your budget",
    workDaysTitle: "How many workdays to afford this visit?",
    workDaysHelp: "Based on the estimated entry ticket only; travel and accommodation are excluded. Your data is not saved.",
    monthlySalaryLabel: "Monthly salary", salaryCurrencyLabel: "Currency",
    currencyEGP: "Egyptian pound (EGP)", currencySAR: "Saudi riyal (SAR)", currencyUSD: "US dollar (USD)",
    salaryPlaceholder: "For example: 15000", calculatorPrompt: "Enter your monthly salary for an estimate.",
    calculatorInvalid: "Enter a valid monthly salary greater than zero.",
    calculatorResult: "At an estimated ticket cost of {cost}, you need about {days} workdays. Saving 20% of your salary each month would take {months} months.",
    calculatorFree: "Free", calculatorDisclaimer: "Entry-ticket estimate only."
  },
  es: {
    languageLabel: "Idioma:", moodKicker: "Una forma más inteligente de elegir", moodTitle: "Viaja según tu estado de ánimo",
    moodIntro: "Elige un estado de ánimo o describe tu viaje ideal para recibir tres sugerencias.",
    moodRelaxation: "Tranquilidad", moodAdventure: "Aventura", moodCulture: "Historia y cultura",
    moodRomance: "Romántico", moodFamily: "Familiar", moodBudget: "Económico",
    moodPromptLabel: "Describe tu viaje ideal", moodPromptPlaceholder: "Por ejemplo: un lugar tranquilo y económico",
    moodSubmit: "Buscar lugares", moodWelcomeSelected: "Lugares para un viaje {mood}:",
    moodWelcomePrompt: "Sugerencias según tu descripción:", moodNoResults: "No encontramos lugares adecuados. Prueba tranquilidad, aventura o económico.",
    moodView: "Saber más", moodFallback: "Lugares culturales para ti:",
    dupeTitle: "Una alternativa más económica",
    dupeMessage: "Ahorra aproximadamente un {percent}% con {alternative} en lugar de {landmark}. Es una estimación.",
    dupeButton: "Ver alternativa", workDaysKicker: "Planifica tu presupuesto",
    workDaysTitle: "¿Cuántos días de trabajo necesitas?",
    workDaysHelp: "Solo incluye la entrada estimada; no incluye viaje ni alojamiento. No guardamos tus datos.",
    monthlySalaryLabel: "Salario mensual", salaryCurrencyLabel: "Moneda", currencyEGP: "Libra egipcia (EGP)",
    currencySAR: "Riyal saudí (SAR)", currencyUSD: "Dólar estadounidense (USD)", salaryPlaceholder: "Ejemplo: 15000",
    calculatorPrompt: "Introduce tu salario mensual para ver una estimación.", calculatorInvalid: "Introduce un salario válido mayor que cero.",
    calculatorResult: "Con una entrada estimada de {cost}, necesitas unos {days} días laborables. Ahorrando el 20% mensual, necesitarías {months} meses.",
    calculatorFree: "Gratis", calculatorDisclaimer: "Estimación solo de la entrada."
  },
  ru: {
    languageLabel: "Язык:", moodKicker: "Умный выбор путешествия", moodTitle: "Путешествие по настроению",
    moodIntro: "Выберите настроение или опишите поездку, чтобы получить три рекомендации.",
    moodRelaxation: "Отдых", moodAdventure: "Приключения", moodCulture: "История и культура",
    moodRomance: "Романтика", moodFamily: "Для семьи", moodBudget: "Недорого",
    moodPromptLabel: "Опишите идеальную поездку", moodPromptPlaceholder: "Например: тихое и недорогое место",
    moodSubmit: "Найти места", moodWelcomeSelected: "Идеи для настроения «{mood}»:",
    moodWelcomePrompt: "Идеи по вашему описанию:", moodNoResults: "Подходящих мест не найдено. Попробуйте «тихо», «приключения» или «недорого».",
    moodView: "Подробнее", moodFallback: "Культурные места для вас:",
    dupeTitle: "Более доступная альтернатива",
    dupeMessage: "Сэкономьте около {percent}% с «{alternative}» вместо «{landmark}». Экономия приблизительная.",
    dupeButton: "Посмотреть альтернативу", workDaysKicker: "Планируйте бюджет",
    workDaysTitle: "Сколько рабочих дней нужно на поездку?",
    workDaysHelp: "Учитывается только примерная стоимость билета, без дороги и проживания. Данные не сохраняются.",
    monthlySalaryLabel: "Зарплата в месяц", salaryCurrencyLabel: "Валюта", currencyEGP: "Египетский фунт (EGP)",
    currencySAR: "Саудовский риял (SAR)", currencyUSD: "Доллар США (USD)", salaryPlaceholder: "Например: 15000",
    calculatorPrompt: "Введите месячную зарплату для расчёта.", calculatorInvalid: "Введите зарплату больше нуля.",
    calculatorResult: "При стоимости билета {cost} потребуется около {days} рабочих дней. При сбережении 20% зарплаты понадобится {months} мес.",
    calculatorFree: "Бесплатно", calculatorDisclaimer: "Только примерная стоимость билета."
  },
  zh: {
    languageLabel: "语言：", moodKicker: "更聪明地选择旅程", moodTitle: "按心情旅行",
    moodIntro: "选择旅行心情或描述理想行程，为你推荐三个景点。",
    moodRelaxation: "放松休闲", moodAdventure: "冒险刺激", moodCulture: "历史文化",
    moodRomance: "浪漫之旅", moodFamily: "家庭出游", moodBudget: "经济实惠",
    moodPromptLabel: "描述理想的旅行", moodPromptPlaceholder: "例如：安静又实惠的地方",
    moodSubmit: "推荐景点", moodWelcomeSelected: "适合“{mood}”的景点：",
    moodWelcomePrompt: "根据你的描述推荐：", moodNoResults: "没有找到合适的景点。试试“安静”“冒险”或“实惠”。",
    moodView: "了解更多", moodFallback: "为你推荐的文化景点：",
    dupeTitle: "更实惠的替代景点", dupeMessage: "选择{alternative}而不是{landmark}，预计可节省约{percent}%。仅供参考。",
    dupeButton: "查看替代景点", workDaysKicker: "规划预算", workDaysTitle: "需要工作多少天才能旅行？",
    workDaysHelp: "仅按预计门票计算，不含交通和住宿。不会保存你的数据。", monthlySalaryLabel: "月薪",
    salaryCurrencyLabel: "货币", currencyEGP: "埃及镑 (EGP)", currencySAR: "沙特里亚尔 (SAR)", currencyUSD: "美元 (USD)",
    salaryPlaceholder: "例如：15000", calculatorPrompt: "输入月薪以查看估算。", calculatorInvalid: "请输入大于零的有效月薪。",
    calculatorResult: "预计门票费用为{cost}，约需工作{days}天。每月存下工资的20%，需要{months}个月。",
    calculatorFree: "免费", calculatorDisclaimer: "仅为门票估算。"
  },
  fr: {
    languageLabel: "Langue :", moodKicker: "Choisir plus intelligemment", moodTitle: "Voyagez selon votre humeur",
    moodIntro: "Choisissez une humeur ou décrivez votre voyage idéal pour recevoir trois suggestions.",
    moodRelaxation: "Calme et détente", moodAdventure: "Aventure", moodCulture: "Histoire et culture",
    moodRomance: "Romantique", moodFamily: "En famille", moodBudget: "Petit budget",
    moodPromptLabel: "Décrivez votre voyage idéal", moodPromptPlaceholder: "Par exemple : un endroit calme et abordable",
    moodSubmit: "Trouver des lieux", moodWelcomeSelected: "Quelques idées pour une humeur {mood} :",
    moodWelcomePrompt: "Suggestions selon votre description :", moodNoResults: "Aucun lieu correspondant. Essayez calme, aventure ou petit budget.",
    moodView: "En savoir plus", moodFallback: "Suggestions culturelles :",
    dupeTitle: "Une alternative plus abordable",
    dupeMessage: "Économisez environ {percent}% avec {alternative} au lieu de {landmark}. Estimation indicative.",
    dupeButton: "Voir l’alternative", workDaysKicker: "Planifiez votre budget",
    workDaysTitle: "Combien de jours de travail pour voyager ?",
    workDaysHelp: "Le calcul porte uniquement sur le billet estimé, hors transport et hébergement. Vos données ne sont pas enregistrées.",
    monthlySalaryLabel: "Salaire mensuel", salaryCurrencyLabel: "Devise", currencyEGP: "Livre égyptienne (EGP)",
    currencySAR: "Riyal saoudien (SAR)", currencyUSD: "Dollar américain (USD)", salaryPlaceholder: "Exemple : 15000",
    calculatorPrompt: "Saisissez votre salaire mensuel pour une estimation.", calculatorInvalid: "Saisissez un salaire valide supérieur à zéro.",
    calculatorResult: "Pour un billet estimé à {cost}, comptez environ {days} jours de travail. En épargnant 20%, il faudrait {months} mois.",
    calculatorFree: "Gratuit", calculatorDisclaimer: "Estimation du billet uniquement."
  },
  ja: {
    languageLabel: "言語：", moodKicker: "気分に合わせて賢く選ぶ", moodTitle: "気分で旅先を選ぼう",
    moodIntro: "気分を選ぶか理想の旅を入力すると、おすすめの名所を3か所紹介します。",
    moodRelaxation: "癒やし・リラックス", moodAdventure: "冒険", moodCulture: "歴史・文化",
    moodRomance: "ロマンチック", moodFamily: "家族旅行", moodBudget: "お手頃",
    moodPromptLabel: "理想の旅を入力", moodPromptPlaceholder: "例：静かで費用を抑えられる場所",
    moodSubmit: "名所を探す", moodWelcomeSelected: "「{mood}」におすすめの名所：",
    moodWelcomePrompt: "入力内容に合わせたおすすめ：", moodNoResults: "条件に合う名所が見つかりません。「静か」「冒険」「お手頃」などをお試しください。",
    moodView: "詳しく見る", moodFallback: "おすすめの文化スポット：",
    dupeTitle: "お手頃な代替スポット", dupeMessage: "{landmark}の代わりに{alternative}を訪れると、約{percent}%節約できます（目安）。",
    dupeButton: "代替スポットを見る", workDaysKicker: "予算を計画",
    workDaysTitle: "旅行には何日分の勤務が必要？",
    workDaysHelp: "推定入場料のみで計算し、交通費や宿泊費は含みません。入力内容は保存されません。",
    monthlySalaryLabel: "月収", salaryCurrencyLabel: "通貨", currencyEGP: "エジプト・ポンド (EGP)",
    currencySAR: "サウジ・リヤル (SAR)", currencyUSD: "米ドル (USD)", salaryPlaceholder: "例：15000",
    calculatorPrompt: "月収を入力すると目安を計算します。", calculatorInvalid: "0より大きい有効な月収を入力してください。",
    calculatorResult: "推定チケット料金は{cost}です。約{days}日分の勤務が必要です。月収の20%を貯める場合、{months}か月かかります。",
    calculatorFree: "無料", calculatorDisclaimer: "入場料のみの目安です。"
  },
  ko: {
    languageLabel: "언어:", moodKicker: "더 스마트한 여행 선택", moodTitle: "기분에 맞는 여행",
    moodIntro: "여행 기분을 선택하거나 원하는 여행을 입력하면 명소 세 곳을 추천합니다.",
    moodRelaxation: "휴식과 여유", moodAdventure: "모험", moodCulture: "역사와 문화",
    moodRomance: "로맨틱", moodFamily: "가족 여행", moodBudget: "가성비",
    moodPromptLabel: "원하는 여행을 설명해 주세요", moodPromptPlaceholder: "예: 조용하고 저렴한 곳",
    moodSubmit: "명소 추천", moodWelcomeSelected: "{mood} 여행에 어울리는 명소:",
    moodWelcomePrompt: "입력한 내용에 맞춘 추천:", moodNoResults: "조건에 맞는 명소가 없습니다. 조용한 곳, 모험, 가성비 등을 입력해 보세요.",
    moodView: "자세히 보기", moodFallback: "추천 문화 명소:",
    dupeTitle: "더 저렴한 대안", dupeMessage: "{landmark} 대신 {alternative}을(를) 방문하면 약 {percent}% 절약할 수 있습니다. 예상치입니다.",
    dupeButton: "대안 보기", workDaysKicker: "예산 계획",
    workDaysTitle: "여행 비용을 마련하려면 며칠 일해야 할까요?",
    workDaysHelp: "예상 입장권 가격만 계산하며 교통과 숙박은 포함되지 않습니다. 입력한 정보는 저장되지 않습니다.",
    monthlySalaryLabel: "월급", salaryCurrencyLabel: "통화", currencyEGP: "이집트 파운드 (EGP)",
    currencySAR: "사우디 리얄 (SAR)", currencyUSD: "미국 달러 (USD)", salaryPlaceholder: "예: 15000",
    calculatorPrompt: "월급을 입력하면 예상 금액을 계산합니다.", calculatorInvalid: "0보다 큰 올바른 월급을 입력하세요.",
    calculatorResult: "예상 입장권 가격은 {cost}이며 약 {days}일 일해야 합니다. 월급의 20%를 저축하면 {months}개월이 필요합니다.",
    calculatorFree: "무료", calculatorDisclaimer: "입장권 가격만 추정합니다."
  }
};
Object.entries(interactiveFeatureTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});

const experienceUiTranslations = {
  ar: {
    themeLabel: "الوضع", themeLight: "فاتح", themeNight: "ليلي", themePitchDark: "مظلم تمامًا",
    themeToggleAria: "تغيير وضع الإضاءة",
    dayViewLabel: "النهار", nightViewLabel: "الليل",
    scaleKicker: "شاهد الحجم الحقيقي", scaleTitle: "قارن الحجم",
    scaleDescription: "ابحث بين 50 عنصرًا أو اختر أحدها لمقارنة الأحجام بمقياس نسبي.",
    scaleReferencesLabel: "عناصر المقارنة",
    scaleSearchPlaceholder: "ابحث عن اسم أو تصنيف...",
    scaleSearchClear: "مسح",
    scaleNoResults: "لا توجد عناصر مطابقة. امسح البحث لعرض العناصر كلها.",
    scaleHuman: "إنسان بالغ", scaleGiraffe: "زرافة بالغة", scaleAirplane: "بوينج 747",
    scaleLiberty: "تمثال الحرية", scaleBurj: "برج خليفة",
    scaleDataUnavailable: "لا تتوفر أبعاد موثوقة لهذا المعلم.",
    scaleLandmarkLabel: "المعلم", scaleReferenceLabel: "العنصر المرجعي",
    scaleHeight: "الارتفاع", scaleLength: "الطول", scaleWidth: "العرض", scaleFeet: "قدم",
    scaleGreaterThan: "قياس {landmark} يساوي {ratio} مرة قياس {reference}.",
    scaleFractionOf: "قياس {landmark} يساوي {ratio} من قياس {reference}.",
    scaleTaller: "{landmark} أطول من {reference} بـ {ratio} مرة.",
    scaleFraction: "يعادل {landmark} نسبة {ratio} من ارتفاع {reference}.",
    scaleApproximate: "بعض أبعاد المعالم تقديرية؛ راجع المصدر الرسمي قبل الاعتماد عليها.",
    povKicker: "تجوّل من منزلك", povTitle: "جولة مباشرة ولقطات POV",
    povSound: "تشغيل الصوت", povMute: "كتم الصوت", povFullscreen: "ملء الشاشة",
    povYoutube: "مشاهدة الجولة على يوتيوب", povUnavailable: "لا يتوفر فيديو مضمّن موثّق لهذا المعلم بعد. يمكنك البحث عن جولة مشي على يوتيوب.",
    popCultureKicker: "ظهرت في الثقافة الشعبية", popCultureTitle: "أفلام وألعاب ارتبطت بالمكان",
    popCultureMovie: "فيلم", popCultureGame: "لعبة", popCultureAnime: "أنمي",
    popCultureEmpty: "لا تتوفر لدينا معلومات موثقة عن أعمال مرتبطة بهذا المعلم حاليًا.",
    weatherKicker: "الطقس واللبس المناسب", weatherTitle: "ماذا أرتدي الآن؟",
    weatherLoading: "جارٍ جلب توقعات الطقس...", weatherCurrent: "درجة الحرارة الحالية: {temperature}°م",
    weatherUnavailable: "تعذر جلب الطقس الحالي. تحقّق من الطقس المحلي قبل الزيارة.",
    wearCold: "ارتدِ ملابس شتوية ثقيلة ومعطفًا ووشاحًا.", wearCool: "ارتدِ جاكيتًا خفيفًا أو سترة بأكمام طويلة.",
    wearMild: "اختر ملابس قطنية مريحة وحذاءً مناسبًا للمشي.", wearHot: "اختر ملابس صيفية خفيفة وقبعة ونظارة شمسية.",
    weatherIconCold: "🧣", weatherIconCool: "🧥", weatherIconMild: "👟", weatherIconHot: "🧢",
    vibeKicker: "الموسيقى المناسبة للوجهة", vibeTitle: "قائمة أجواء المكان",
    vibeSearchDescription: "اختيار موسيقي مستوحى من أجواء الوجهة (اقتراح بحث، وليس بثًا مباشرًا).",
    searchYouTubeMusic: "ابحث في YouTube Music", searchSpotify: "ابحث في Spotify",
    dayNightTransition: "التبديل بين النهار والليل"
  },
  en: {
    themeLabel: "Theme", themeLight: "Light", themeNight: "Site night", themePitchDark: "Pitch dark",
    themeToggleAria: "Change site lighting mode",
    dayViewLabel: "Day", nightViewLabel: "Night",
    scaleKicker: "See the real-world scale", scaleTitle: "Compare landmark sizes",
    scaleDescription: "Search 50 objects or choose one to compare sizes to scale.",
    scaleReferencesLabel: "Comparison objects",
    scaleSearchPlaceholder: "Search by name or category...",
    scaleSearchClear: "Clear",
    scaleNoResults: "No matching objects. Clear the search to show all references.",
    scaleHuman: "Adult human", scaleGiraffe: "Adult giraffe", scaleAirplane: "Boeing 747",
    scaleLiberty: "Statue of Liberty", scaleBurj: "Burj Khalifa",
    scaleDataUnavailable: "Reliable dimensions are not available for this landmark.",
    scaleLandmarkLabel: "Landmark", scaleReferenceLabel: "Reference",
    scaleHeight: "Height", scaleLength: "Length", scaleWidth: "Width", scaleFeet: "ft",
    scaleGreaterThan: "{landmark} measures {ratio} times the size of {reference}.",
    scaleFractionOf: "{landmark}'s measurement is {ratio} of {reference}'s.",
    scaleTaller: "{landmark} is {ratio} times taller than {reference}.",
    scaleFraction: "{landmark} is {ratio} of the height of {reference}.",
    scaleApproximate: "Some landmark dimensions are estimates; verify with an official source before relying on them.",
    povKicker: "Explore from home", povTitle: "Live street walk & POV video",
    povSound: "Turn sound on", povMute: "Mute sound", povFullscreen: "Full screen",
    povYoutube: "Watch a walk on YouTube", povUnavailable: "No verified embeddable video is available for this landmark yet. Search YouTube for a walking tour.",
    popCultureKicker: "In popular culture", popCultureTitle: "Films and games linked to this place",
    popCultureMovie: "Movie", popCultureGame: "Game", popCultureAnime: "Anime",
    popCultureEmpty: "No verified film or game connections are listed for this landmark yet.",
    weatherKicker: "Weather & what to wear", weatherTitle: "What should I wear right now?",
    weatherLoading: "Fetching the local forecast...", weatherCurrent: "Current temperature: {temperature}°C",
    weatherUnavailable: "Current weather is unavailable. Check a local forecast before visiting.",
    wearCold: "Wear heavy winter layers, a coat, and a scarf.", wearCool: "Wear a light jacket or a long-sleeved layer.",
    wearMild: "Wear comfortable cotton clothing and walking shoes.", wearHot: "Wear light summer clothing, a hat, and sunglasses.",
    weatherIconCold: "🧣", weatherIconCool: "🧥", weatherIconMild: "👟", weatherIconHot: "🧢",
    vibeKicker: "Music for the destination", vibeTitle: "Destination vibe playlist",
    vibeSearchDescription: "A music search inspired by this destination (a search suggestion, not a stream).",
    searchYouTubeMusic: "Search YouTube Music", searchSpotify: "Search Spotify",
    dayNightTransition: "Toggle day and night view"
  }
};
Object.entries(experienceUiTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});
const additionalExperienceTranslations = {
  es: {
    themeLabel: "Tema", themeLight: "Claro", themeNight: "Nocturno", themePitchDark: "Oscuro total", themeToggleAria: "Cambiar modo de iluminación",
    dayViewLabel: "Día", nightViewLabel: "Noche", scaleKicker: "Mira la escala real", scaleTitle: "Compara tamaños",
    scaleDescription: "Busca entre 50 objetos o elige uno para comparar tamaños a escala.", scaleReferencesLabel: "Objetos de comparación",
    scaleSearchPlaceholder: "Buscar por nombre o categoría...", scaleSearchClear: "Borrar",
    scaleNoResults: "No hay objetos coincidentes. Borra la búsqueda para verlos todos.",
    scaleHuman: "Persona adulta", scaleGiraffe: "Jirafa adulta", scaleAirplane: "Boeing 747", scaleLiberty: "Estatua de la Libertad", scaleBurj: "Burj Khalifa",
    scaleDataUnavailable: "No hay dimensiones fiables para este lugar.", scaleLandmarkLabel: "Monumento", scaleReferenceLabel: "Referencia",
    scaleHeight: "Altura", scaleLength: "Longitud", scaleWidth: "Anchura", scaleFeet: "pies",
    scaleGreaterThan: "La medida de {landmark} equivale a {ratio} veces la de {reference}.",
    scaleFractionOf: "La medida de {landmark} equivale a {ratio} de la de {reference}.",
    scaleTaller: "{landmark} es {ratio} veces más alto que {reference}.", scaleFraction: "{landmark} equivale a {ratio} de la altura de {reference}.",
    scaleApproximate: "Algunas dimensiones son estimaciones; verifícalas con una fuente oficial.",
    povKicker: "Explora desde casa", povTitle: "Paseo y vídeo POV", povSound: "Activar sonido", povMute: "Silenciar", povFullscreen: "Pantalla completa",
    povYoutube: "Ver paseo en YouTube", povUnavailable: "Aún no hay un vídeo incrustable verificado. Busca un recorrido a pie en YouTube.",
    popCultureKicker: "Cultura popular", popCultureTitle: "Películas y juegos relacionados", popCultureMovie: "Película",
    popCultureGame: "Videojuego", popCultureAnime: "Anime", popCultureEmpty: "Aún no hay conexiones verificadas con películas o juegos.",
    weatherKicker: "Tiempo y ropa", weatherTitle: "¿Qué ropa llevo ahora?", weatherLoading: "Consultando el tiempo local...",
    weatherCurrent: "Temperatura actual: {temperature}°C", weatherUnavailable: "No se pudo consultar el tiempo. Revisa una previsión local antes de ir.",
    wearCold: "Usa ropa de invierno, abrigo y bufanda.", wearCool: "Usa una chaqueta ligera o una prenda de manga larga.",
    wearMild: "Usa ropa cómoda de algodón y calzado para caminar.", wearHot: "Usa ropa ligera, sombrero y gafas de sol.",
    weatherIconCold: "🧣", weatherIconCool: "🧥", weatherIconMild: "👟", weatherIconHot: "🧢",
    vibeKicker: "Música para el destino", vibeTitle: "Ambiente musical del lugar",
    vibeSearchDescription: "Búsqueda musical inspirada en el destino; no es una reproducción en directo.",
    searchYouTubeMusic: "Buscar en YouTube Music", searchSpotify: "Buscar en Spotify", dayNightTransition: "Cambiar vista de día y noche"
  },
  ru: {
    themeLabel: "Тема", themeLight: "Светлая", themeNight: "Ночная", themePitchDark: "Полная темнота", themeToggleAria: "Изменить режим освещения",
    dayViewLabel: "День", nightViewLabel: "Ночь", scaleKicker: "Настоящий масштаб", scaleTitle: "Сравнение размеров",
    scaleDescription: "Найдите один из 50 объектов или выберите его для сравнения размеров в масштабе.", scaleReferencesLabel: "Объекты сравнения",
    scaleSearchPlaceholder: "Поиск по названию или категории...", scaleSearchClear: "Очистить",
    scaleNoResults: "Совпадений нет. Очистите поиск, чтобы увидеть все объекты.",
    scaleHuman: "Взрослый человек", scaleGiraffe: "Взрослый жираф", scaleAirplane: "Boeing 747", scaleLiberty: "Статуя Свободы", scaleBurj: "Бурдж-Халифа",
    scaleDataUnavailable: "Надёжные размеры этого места неизвестны.", scaleLandmarkLabel: "Достопримечательность", scaleReferenceLabel: "Объект сравнения",
    scaleHeight: "Высота", scaleLength: "Длина", scaleWidth: "Ширина", scaleFeet: "футов",
    scaleGreaterThan: "Размер {landmark} составляет {ratio} размера {reference}.",
    scaleFractionOf: "Размер {landmark} составляет {ratio} размера {reference}.",
    scaleTaller: "{landmark} выше {reference} в {ratio} раза.", scaleFraction: "{landmark} составляет {ratio} высоты объекта «{reference}».",
    scaleApproximate: "Некоторые размеры приблизительны; уточняйте их по официальным источникам.",
    povKicker: "Путешествие из дома", povTitle: "Прогулка и видео от первого лица", povSound: "Включить звук", povMute: "Выключить звук",
    povFullscreen: "На весь экран", povYoutube: "Смотреть прогулку на YouTube",
    povUnavailable: "Проверенное видео для встраивания пока не найдено. Найдите пешую экскурсию на YouTube.",
    popCultureKicker: "Поп-культура", popCultureTitle: "Связанные фильмы и игры", popCultureMovie: "Фильм",
    popCultureGame: "Игра", popCultureAnime: "Аниме", popCultureEmpty: "Проверенные связи с фильмами или играми пока не добавлены.",
    weatherKicker: "Погода и одежда", weatherTitle: "Что надеть сейчас?", weatherLoading: "Загружаем местный прогноз...",
    weatherCurrent: "Сейчас: {temperature}°C", weatherUnavailable: "Не удалось получить погоду. Проверьте местный прогноз перед поездкой.",
    wearCold: "Наденьте тёплую зимнюю одежду, пальто и шарф.", wearCool: "Наденьте лёгкую куртку или одежду с длинным рукавом.",
    wearMild: "Выберите удобную хлопковую одежду и обувь для прогулки.", wearHot: "Выберите лёгкую одежду, шляпу и солнцезащитные очки.",
    weatherIconCold: "🧣", weatherIconCool: "🧥", weatherIconMild: "👟", weatherIconHot: "🧢",
    vibeKicker: "Музыка для места", vibeTitle: "Музыкальное настроение",
    vibeSearchDescription: "Музыкальный поиск по мотивам места, а не потоковое воспроизведение.",
    searchYouTubeMusic: "Искать в YouTube Music", searchSpotify: "Искать в Spotify", dayNightTransition: "Переключить день и ночь"
  },
  zh: {
    themeLabel: "主题", themeLight: "浅色", themeNight: "夜间", themePitchDark: "纯黑", themeToggleAria: "切换网站显示模式",
    dayViewLabel: "白天", nightViewLabel: "夜晚", scaleKicker: "真实比例", scaleTitle: "比较实际尺寸",
    scaleDescription: "搜索或选择 50 种参照物，按比例比较尺寸。", scaleReferencesLabel: "比较对象",
    scaleSearchPlaceholder: "按名称或类别搜索...", scaleSearchClear: "清除",
    scaleNoResults: "没有匹配的对象。清除搜索即可显示全部对象。",
    scaleHuman: "成年人", scaleGiraffe: "成年长颈鹿", scaleAirplane: "波音747", scaleLiberty: "自由女神像", scaleBurj: "哈利法塔",
    scaleDataUnavailable: "暂无可靠的景点尺寸数据。", scaleLandmarkLabel: "景点", scaleReferenceLabel: "参照物",
    scaleHeight: "高度", scaleLength: "长度", scaleWidth: "宽度", scaleFeet: "英尺",
    scaleGreaterThan: "{landmark}的尺寸是{reference}的{ratio}倍。",
    scaleFractionOf: "{landmark}的尺寸相当于{reference}的{ratio}。",
    scaleTaller: "{landmark}比{reference}高{ratio}倍。", scaleFraction: "{landmark}约为{reference}高度的{ratio}。",
    scaleApproximate: "部分尺寸为估算值，请以官方来源为准。",
    povKicker: "在家探索", povTitle: "街景漫步与第一视角视频", povSound: "开启声音", povMute: "静音",
    povFullscreen: "全屏", povYoutube: "在 YouTube 观看漫步视频",
    povUnavailable: "暂无经过验证的可嵌入视频，可在 YouTube 搜索步行导览。",
    popCultureKicker: "流行文化", popCultureTitle: "相关电影与游戏", popCultureMovie: "电影",
    popCultureGame: "游戏", popCultureAnime: "动画", popCultureEmpty: "暂无已核实的电影或游戏关联信息。",
    weatherKicker: "天气与穿着", weatherTitle: "现在穿什么？", weatherLoading: "正在获取当地天气...",
    weatherCurrent: "当前气温：{temperature}°C", weatherUnavailable: "无法获取当前天气，出行前请查看当地预报。",
    wearCold: "穿着厚实冬装、外套并带上围巾。", wearCool: "穿轻便夹克或长袖衣物。",
    wearMild: "穿舒适的棉质衣物和步行鞋。", wearHot: "穿轻薄夏装，戴帽子和太阳镜。",
    weatherIconCold: "🧣", weatherIconCool: "🧥", weatherIconMild: "👟", weatherIconHot: "🧢",
    vibeKicker: "目的地音乐", vibeTitle: "目的地氛围歌单",
    vibeSearchDescription: "根据目的地氛围生成音乐搜索建议，并非直接播放。",
    searchYouTubeMusic: "在 YouTube Music 搜索", searchSpotify: "在 Spotify 搜索", dayNightTransition: "切换昼夜视图"
  },
  fr: {
    themeLabel: "Thème", themeLight: "Clair", themeNight: "Nocturne", themePitchDark: "Noir profond", themeToggleAria: "Changer le mode d’éclairage",
    dayViewLabel: "Jour", nightViewLabel: "Nuit", scaleKicker: "Voir l’échelle réelle", scaleTitle: "Comparer les dimensions",
    scaleDescription: "Recherchez parmi 50 objets ou choisissez-en un pour comparer les dimensions à l’échelle.", scaleReferencesLabel: "Objets de comparaison",
    scaleSearchPlaceholder: "Rechercher par nom ou catégorie...", scaleSearchClear: "Effacer",
    scaleNoResults: "Aucun objet correspondant. Effacez la recherche pour tout afficher.",
    scaleHuman: "Adulte", scaleGiraffe: "Girafe adulte", scaleAirplane: "Boeing 747", scaleLiberty: "Statue de la Liberté", scaleBurj: "Burj Khalifa",
    scaleDataUnavailable: "Les dimensions fiables de ce site ne sont pas disponibles.", scaleLandmarkLabel: "Monument", scaleReferenceLabel: "Référence",
    scaleHeight: "Hauteur", scaleLength: "Longueur", scaleWidth: "Largeur", scaleFeet: "pieds",
    scaleGreaterThan: "La mesure de {landmark} équivaut à {ratio} fois celle de {reference}.",
    scaleFractionOf: "La mesure de {landmark} représente {ratio} de celle de {reference}.",
    scaleTaller: "{landmark} est {ratio} fois plus haut que {reference}.", scaleFraction: "{landmark} représente {ratio} de la hauteur de {reference}.",
    scaleApproximate: "Certaines dimensions sont estimées ; vérifiez-les auprès d’une source officielle.",
    povKicker: "Explorez depuis chez vous", povTitle: "Balade et vidéo à la première personne",
    povSound: "Activer le son", povMute: "Couper le son", povFullscreen: "Plein écran", povYoutube: "Voir la balade sur YouTube",
    povUnavailable: "Aucune vidéo intégrable vérifiée pour le moment. Recherchez une visite à pied sur YouTube.",
    popCultureKicker: "Culture populaire", popCultureTitle: "Films et jeux associés", popCultureMovie: "Film",
    popCultureGame: "Jeu", popCultureAnime: "Animé", popCultureEmpty: "Aucun lien vérifié avec un film ou un jeu pour le moment.",
    weatherKicker: "Météo et vêtements", weatherTitle: "Que porter maintenant ?", weatherLoading: "Récupération de la météo locale...",
    weatherCurrent: "Température actuelle : {temperature}°C", weatherUnavailable: "Météo indisponible. Consultez les prévisions locales avant votre visite.",
    wearCold: "Portez des vêtements d’hiver chauds, un manteau et une écharpe.", wearCool: "Portez une veste légère ou un haut à manches longues.",
    wearMild: "Choisissez des vêtements en coton confortables et des chaussures de marche.", wearHot: "Portez des vêtements légers, un chapeau et des lunettes de soleil.",
    weatherIconCold: "🧣", weatherIconCool: "🧥", weatherIconMild: "👟", weatherIconHot: "🧢",
    vibeKicker: "Musique de destination", vibeTitle: "Ambiance musicale du lieu",
    vibeSearchDescription: "Une recherche musicale inspirée du lieu, sans lecture directe.",
    searchYouTubeMusic: "Chercher sur YouTube Music", searchSpotify: "Chercher sur Spotify", dayNightTransition: "Basculer entre jour et nuit"
  },
  ja: {
    themeLabel: "テーマ", themeLight: "ライト", themeNight: "ナイト", themePitchDark: "完全な暗闇", themeToggleAria: "画面の明るさモードを切り替え",
    dayViewLabel: "昼", nightViewLabel: "夜", scaleKicker: "実際の大きさを比較", scaleTitle: "サイズを比べる",
    scaleDescription: "50種類の基準物から検索・選択して、実寸を比例比較できます。", scaleReferencesLabel: "比較対象",
    scaleSearchPlaceholder: "名前または種類で検索...", scaleSearchClear: "クリア",
    scaleNoResults: "一致する物体がありません。検索をクリアするとすべて表示されます。",
    scaleHuman: "成人", scaleGiraffe: "成体のキリン", scaleAirplane: "ボーイング747", scaleLiberty: "自由の女神像", scaleBurj: "ブルジュ・ハリファ",
    scaleDataUnavailable: "信頼できる寸法データがありません。", scaleLandmarkLabel: "名所", scaleReferenceLabel: "比較対象",
    scaleHeight: "高さ", scaleLength: "長さ", scaleWidth: "幅", scaleFeet: "フィート",
    scaleGreaterThan: "{landmark}の寸法は{reference}の{ratio}倍です。",
    scaleFractionOf: "{landmark}の寸法は{reference}の{ratio}に相当します。",
    scaleTaller: "{landmark}は{reference}の{ratio}倍の高さです。", scaleFraction: "{landmark}は{reference}の高さの約{ratio}です。",
    scaleApproximate: "一部の寸法は推定値です。公式情報をご確認ください。",
    povKicker: "自宅から旅する", povTitle: "街歩き・POV動画", povSound: "音声をオン", povMute: "ミュート",
    povFullscreen: "全画面表示", povYoutube: "YouTubeで街歩きを見る",
    povUnavailable: "確認済みの埋め込み動画はありません。YouTubeでウォーキングツアーを検索できます。",
    popCultureKicker: "ポップカルチャー", popCultureTitle: "関連する映画・ゲーム", popCultureMovie: "映画",
    popCultureGame: "ゲーム", popCultureAnime: "アニメ", popCultureEmpty: "確認済みの映画・ゲームとの関連情報はありません。",
    weatherKicker: "天気と服装", weatherTitle: "今の服装は？", weatherLoading: "現地の天気を取得中...",
    weatherCurrent: "現在の気温：{temperature}°C", weatherUnavailable: "現在の天気を取得できません。訪問前に現地予報をご確認ください。",
    wearCold: "厚手の冬服、コート、マフラーを着用してください。", wearCool: "薄手のジャケットまたは長袖を着用してください。",
    wearMild: "快適な綿の服と歩きやすい靴がおすすめです。", wearHot: "軽い夏服、帽子、サングラスを着用してください。",
    weatherIconCold: "🧣", weatherIconCool: "🧥", weatherIconMild: "👟", weatherIconHot: "🧢",
    vibeKicker: "旅先の音楽", vibeTitle: "目的地の雰囲気プレイリスト",
    vibeSearchDescription: "目的地の雰囲気に合わせた検索候補です。音楽の直接再生ではありません。",
    searchYouTubeMusic: "YouTube Musicで検索", searchSpotify: "Spotifyで検索", dayNightTransition: "昼と夜を切り替える"
  },
  ko: {
    themeLabel: "테마", themeLight: "라이트", themeNight: "야간", themePitchDark: "완전 암전", themeToggleAria: "화면 조명 모드 변경",
    dayViewLabel: "낮", nightViewLabel: "밤", scaleKicker: "실제 크기 비교", scaleTitle: "크기 비교",
    scaleDescription: "50개 기준 물체를 검색하거나 선택해 실제 크기를 비례 비교하세요.", scaleReferencesLabel: "비교 기준",
    scaleSearchPlaceholder: "이름 또는 분류로 검색...", scaleSearchClear: "지우기",
    scaleNoResults: "일치하는 물체가 없습니다. 검색을 지우면 전체 목록이 표시됩니다.",
    scaleHuman: "성인", scaleGiraffe: "성체 기린", scaleAirplane: "보잉 747", scaleLiberty: "자유의 여신상", scaleBurj: "부르즈 할리파",
    scaleDataUnavailable: "신뢰할 수 있는 크기 정보가 없습니다.", scaleLandmarkLabel: "명소", scaleReferenceLabel: "비교 기준",
    scaleHeight: "높이", scaleLength: "길이", scaleWidth: "너비", scaleFeet: "피트",
    scaleGreaterThan: "{landmark}의 치수는 {reference}의 {ratio}배입니다.",
    scaleFractionOf: "{landmark}의 치수는 {reference}의 {ratio}입니다.",
    scaleTaller: "{landmark}은(는) {reference}보다 {ratio}배 높습니다.", scaleFraction: "{landmark}은(는) {reference} 높이의 {ratio}입니다.",
    scaleApproximate: "일부 크기는 추정치입니다. 공식 자료를 확인하세요.",
    povKicker: "집에서 떠나는 여행", povTitle: "거리 산책 및 POV 영상", povSound: "소리 켜기", povMute: "음소거",
    povFullscreen: "전체 화면", povYoutube: "YouTube에서 산책 영상 보기",
    povUnavailable: "확인된 삽입 영상이 없습니다. YouTube에서 도보 투어를 검색해 보세요.",
    popCultureKicker: "대중문화", popCultureTitle: "관련 영화와 게임", popCultureMovie: "영화",
    popCultureGame: "게임", popCultureAnime: "애니메이션", popCultureEmpty: "확인된 영화·게임 관련 정보가 아직 없습니다.",
    weatherKicker: "날씨와 옷차림", weatherTitle: "지금 무엇을 입을까요?", weatherLoading: "현지 날씨를 불러오는 중...",
    weatherCurrent: "현재 기온: {temperature}°C", weatherUnavailable: "현재 날씨를 가져올 수 없습니다. 방문 전 현지 예보를 확인하세요.",
    wearCold: "두꺼운 겨울옷과 코트, 목도리를 착용하세요.", wearCool: "얇은 재킷이나 긴팔 옷을 착용하세요.",
    wearMild: "편안한 면 소재 옷과 걷기 좋은 신발을 추천합니다.", wearHot: "가벼운 여름옷과 모자, 선글라스를 착용하세요.",
    weatherIconCold: "🧣", weatherIconCool: "🧥", weatherIconMild: "👟", weatherIconHot: "🧢",
    vibeKicker: "여행지 음악", vibeTitle: "여행지 분위기 플레이리스트",
    vibeSearchDescription: "여행지 분위기에 맞춘 음악 검색 제안이며 직접 재생되지는 않습니다.",
    searchYouTubeMusic: "YouTube Music 검색", searchSpotify: "Spotify 검색", dayNightTransition: "낮과 밤 보기 전환"
  }
};
Object.entries(additionalExperienceTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});

const travelFeatureTranslations = {
  ar: {
    quizOpen: "اكتشف وجهتك المثالية", quizKicker: "اختبار شخصية السفر", quizTitle: "أي وجهة تشبه شخصيتك؟",
    quizQ1: "متى تحب بدء يومك في السفر؟", quizMorning: "مع شروق الشمس", quizNight: "أحب السهر",
    quizQ2: "كيف تخطط لرحلتك؟", quizPlanned: "خطة دقيقة", quizSpontaneous: "أترك مساحة للعفوية",
    quizQ3: "أي أجواء تفضّل؟", quizCalm: "هدوء واسترخاء", quizVibrant: "حيوية وحركة",
    quizQ4: "ما النشاط الأقرب لك؟", quizHistory: "التاريخ والآثار", quizFood: "الطعام والأسواق",
    quizNature: "الطبيعة", quizSea: "البحر والساحل", quizSubmit: "اعثر على وجهتي",
    quizAnswerAll: "أجب عن الأسئلة الأربعة أولاً.", quizMatchPercent: "تطابق الشخصية: {percent}%",
    quizMatchReason: "تطابق {count} من اختياراتك الأربعة. قد تناسبك هذه الوجهة بسبب {tags}.",
    quizOpenLandmark: "افتح تفاصيل المعلم", quizNoMatch: "لم نجد تطابقاً واضحاً؛ جرّب إجابات أخرى.",
    travelInsightsTitle: "دليل تفاعلي إضافي", companionTitle: "وضع الرفقة", companionGroupLabel: "اختر رفيق السفر",
    companionSolo: "فردي", companionFriends: "أصدقاء", companionFamily: "عائلة",
    timelineTitle: "الخط الزمني عبر العصور", cultureShockTitle: "مؤشر الصدمة الثقافية",
    dailyScheduleLabel: "مواعيد الحياة اليومية", socialStyleLabel: "أسلوب التعامل",
    surpriseLabel: "مفاجأة اليوم الأول", benchmarkTitle: "المقارنة ببلدك",
    souvenirTitle: "الهدايا الأصلية", souvenirItemLabel: "تذكار مقترح",
    souvenirAuthenticityLabel: "كيف تتحقق من الحرفة", souvenirPriceLabel: "نطاق سعري إرشادي",
    tippingTitle: "البقشيش والرسوم", tippingRuleLabel: "قاعدة البقشيش",
    tipPercentageLabel: "النسبة المعتادة", hiddenTaxLabel: "الرسوم والضرائب",
    connectivityTitle: "الإنترنت والاتصال", wifiLabel: "الواي فاي",
    connectivityOptionLabel: "الخيار المقترح", connectivityRating: "تقييم تغطية تقريبي: {rating}/5",
    fineAlertsTitle: "تنبيهات قواعد الموقع", fineSiteNote: "ملاحظة: لا توجد هنا مبالغ غرامات موحدة موثقة؛ تحقق من اللوحات والجهات الرسمية.",
    penaltyLabel: "العاقبة المحتملة", timezoneTitle: "الوقت المحلي وفارق التوقيت",
    localTimeTemplate: "الوقت المحلي الآن في {city}: {time}.",
    timeDifferenceTemplate: "فرق التوقيت عن جهازك: {difference} ساعة {direction}.",
    jetLagSmall: "الفارق بسيط؛ حافظ على مواعيد نومك المعتادة.", jetLagModerate: "قد تحتاج يوماً للتأقلم؛ تعرّض لضوء النهار محلياً.",
    jetLagLarge: "خطط لتعديل النوم تدريجياً قبل السفر وبعد الوصول.", hoursAhead: "تقدّم", hoursBehind: "تأخّر", sameTime: "لا يوجد فرق",
    localPhrasesTitle: "عبارات محلية مفيدة", phraseMeaningLabel: "المعنى",
    copyPhrase: "نسخ", phraseCopied: "تم نسخ العبارة.", phraseCopyFailed: "تعذر النسخ؛ انسخ العبارة يدوياً.",
    weatherWarmer: "الجو اليوم أدفأ من متوسط هذا الشهر بنحو {delta}°م.", weatherColder: "الجو اليوم أبرد من متوسط هذا الشهر بنحو {delta}°م.",
    weatherNearNormal: "الجو اليوم قريب من متوسط هذا الشهر.", climateEstimateNote: "متوسط مناخي تقريبي وليس توقعاً يومياً.",
    storyLaunch: "قصة المكان في 30 ثانية", storyPrevious: "السابق", storyNext: "التالي",
    quizTagHistory: "التاريخ", quizTagFood: "الأسواق والطعام", quizTagNature: "الطبيعة", quizTagSea: "البحر",
    quizTagCalm: "الهدوء", quizTagVibrant: "الحيوية", quizTagEarly: "البدايات المبكرة",
    quizTagNight: "السهر", quizTagPlanned: "التخطيط", quizTagSpontaneous: "العفوية"
  },
  en: {
    quizOpen: "Find Your Match", quizKicker: "Travel personality quiz", quizTitle: "Which destination fits your personality?",
    quizQ1: "When do you like to start your travel day?", quizMorning: "At sunrise", quizNight: "I like staying out late",
    quizQ2: "How do you plan a trip?", quizPlanned: "A detailed plan", quizSpontaneous: "Room for spontaneity",
    quizQ3: "Which atmosphere do you prefer?", quizCalm: "Calm and relaxed", quizVibrant: "Lively and energetic",
    quizQ4: "Which activity sounds most like you?", quizHistory: "History and archaeology", quizFood: "Food and markets",
    quizNature: "Nature", quizSea: "The sea and coast", quizSubmit: "Find my destination",
    quizAnswerAll: "Answer all four questions first.", quizMatchPercent: "Personality match: {percent}%",
    quizMatchReason: "It matches {count} of your four choices. This destination may suit you for {tags}.",
    quizOpenLandmark: "Open landmark details", quizNoMatch: "No clear match yet; try another set of answers.",
    travelInsightsTitle: "More interactive travel notes", companionTitle: "Travel companion mode", companionGroupLabel: "Choose your travel party",
    companionSolo: "Solo", companionFriends: "Friends", companionFamily: "Family",
    timelineTitle: "Evolution through the ages", cultureShockTitle: "Culture shock radar",
    dailyScheduleLabel: "Daily schedule", socialStyleLabel: "Social style",
    surpriseLabel: "A first-day surprise", benchmarkTitle: "Compare with home",
    souvenirTitle: "Authentic souvenirs", souvenirItemLabel: "Suggested souvenir",
    souvenirAuthenticityLabel: "How to check authenticity", souvenirPriceLabel: "Indicative price range",
    tippingTitle: "Tipping and fees", tippingRuleLabel: "Tipping rule",
    tipPercentageLabel: "Common range", hiddenTaxLabel: "Fees and taxes",
    connectivityTitle: "Wi-Fi and connectivity", wifiLabel: "Wi-Fi",
    connectivityOptionLabel: "Recommended option", connectivityRating: "Indicative coverage rating: {rating}/5",
    fineAlertsTitle: "Site rule alerts", fineSiteNote: "Note: no uniform verified fine amounts are listed here; check official signs and authorities.",
    penaltyLabel: "Possible consequence", timezoneTitle: "Local time and time difference",
    localTimeTemplate: "Local time in {city}: {time}.",
    timeDifferenceTemplate: "Difference from your device: {difference} hours {direction}.",
    jetLagSmall: "The difference is small; keep your usual sleep schedule.", jetLagModerate: "You may need a day to adjust; get daylight at your destination.",
    jetLagLarge: "Consider shifting your sleep gradually before and after the trip.", hoursAhead: "ahead", hoursBehind: "behind", sameTime: "no difference",
    localPhrasesTitle: "Useful local phrases", phraseMeaningLabel: "Meaning",
    copyPhrase: "Copy", phraseCopied: "Phrase copied.", phraseCopyFailed: "Could not copy; please copy it manually.",
    weatherWarmer: "Today is about {delta}°C warmer than this month's average.", weatherColder: "Today is about {delta}°C cooler than this month's average.",
    weatherNearNormal: "Today's temperature is close to this month's average.", climateEstimateNote: "Approximate climate normal, not a daily forecast.",
    storyLaunch: "30-second story", storyPrevious: "Previous", storyNext: "Next",
    quizTagHistory: "history", quizTagFood: "markets and food", quizTagNature: "nature", quizTagSea: "the sea",
    quizTagCalm: "a calm pace", quizTagVibrant: "lively energy", quizTagEarly: "early starts",
    quizTagNight: "late evenings", quizTagPlanned: "planning", quizTagSpontaneous: "spontaneity"
  }
};
Object.entries(travelFeatureTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});
const additionalTravelFeatureTranslations = {
  es: {
    quizOpen: "Encuentra tu destino ideal", quizKicker: "Test de personalidad viajera",
    quizTitle: "¿Qué destino encaja con tu personalidad?", quizQ1: "¿A qué hora te gusta empezar el día de viaje?",
    quizMorning: "Al amanecer", quizNight: "Me gusta trasnochar", quizQ2: "¿Cómo planificas un viaje?",
    quizPlanned: "Un plan detallado", quizSpontaneous: "Dejo espacio para improvisar", quizQ3: "¿Qué ambiente prefieres?",
    quizCalm: "Tranquilo y relajado", quizVibrant: "Animado y lleno de energía", quizQ4: "¿Qué actividad te atrae más?",
    quizHistory: "Historia y arqueología", quizFood: "Comida y mercados", quizNature: "Naturaleza",
    quizSea: "Mar y costa", quizSubmit: "Encontrar mi destino", quizAnswerAll: "Responde primero las cuatro preguntas.",
    quizMatchPercent: "Compatibilidad: {percent}%", quizMatchReason: "Coincide con {count} de tus cuatro respuestas. Puede gustarte por {tags}.",
    quizOpenLandmark: "Ver detalles del lugar", quizNoMatch: "No encontramos una coincidencia clara; prueba otras respuestas.",
    travelInsightsTitle: "Más información interactiva", companionTitle: "Modo de compañía",
    companionGroupLabel: "Elige con quién viajas", companionSolo: "En solitario", companionFriends: "Amigos",
    companionFamily: "Familia", timelineTitle: "Evolución a través del tiempo", cultureShockTitle: "Choque cultural",
    dailyScheduleLabel: "Horario diario", socialStyleLabel: "Estilo de trato", surpriseLabel: "Una sorpresa del primer día",
    benchmarkTitle: "Comparación con tu país", souvenirTitle: "Recuerdos auténticos", souvenirItemLabel: "Recuerdo recomendado",
    souvenirAuthenticityLabel: "Cómo comprobar su autenticidad", souvenirPriceLabel: "Precio orientativo",
    tippingTitle: "Propinas y cargos", tippingRuleLabel: "Regla sobre propinas", tipPercentageLabel: "Porcentaje habitual",
    hiddenTaxLabel: "Cargos e impuestos", connectivityTitle: "Wi-Fi y conectividad", wifiLabel: "Wi-Fi",
    connectivityOptionLabel: "Opción recomendada", connectivityRating: "Cobertura estimada: {rating}/5",
    fineAlertsTitle: "Normas del lugar", fineSiteNote: "Nota: no se indican multas verificadas y uniformes; consulta los avisos oficiales.",
    penaltyLabel: "Posible consecuencia", timezoneTitle: "Hora local y diferencia horaria",
    localTimeTemplate: "Hora local en {city}: {time}.", timeDifferenceTemplate: "Diferencia con tu dispositivo: {difference} horas {direction}.",
    jetLagSmall: "La diferencia es pequeña; mantén tu horario habitual de sueño.",
    jetLagModerate: "Quizá necesites un día para adaptarte; aprovecha la luz del día local.",
    jetLagLarge: "Ajusta gradualmente el sueño antes y después del viaje.",
    hoursAhead: "por delante", hoursBehind: "por detrás", sameTime: "sin diferencia",
    localPhrasesTitle: "Frases locales útiles", phraseMeaningLabel: "Significado", copyPhrase: "Copiar",
    phraseCopied: "Frase copiada.", phraseCopyFailed: "No se pudo copiar; cópiala manualmente.",
    weatherWarmer: "Hoy hace unos {delta}°C más que la media del mes.", weatherColder: "Hoy hace unos {delta}°C menos que la media del mes.",
    weatherNearNormal: "La temperatura de hoy se acerca a la media mensual.",
    climateEstimateNote: "Media climática aproximada, no un pronóstico diario.",
    storyLaunch: "Historia del lugar en 30 segundos", storyPrevious: "Anterior", storyNext: "Siguiente",
    quizTagHistory: "historia", quizTagFood: "mercados y comida", quizTagNature: "naturaleza", quizTagSea: "mar",
    quizTagCalm: "ritmo tranquilo", quizTagVibrant: "energía animada", quizTagEarly: "madrugar",
    quizTagNight: "trasnochar", quizTagPlanned: "planificación", quizTagSpontaneous: "improvisación"
  },
  ru: {
    quizOpen: "Найдите своё идеальное направление", quizKicker: "Тест о характере путешественника",
    quizTitle: "Какое направление подходит вашему характеру?", quizQ1: "Когда вы любите начинать день в поездке?",
    quizMorning: "На рассвете", quizNight: "Люблю поздние вечера", quizQ2: "Как вы планируете поездку?",
    quizPlanned: "Подробный план", quizSpontaneous: "Оставляю место спонтанности", quizQ3: "Какая атмосфера вам ближе?",
    quizCalm: "Спокойная и расслабленная", quizVibrant: "Оживлённая и энергичная", quizQ4: "Какое занятие вам ближе?",
    quizHistory: "История и археология", quizFood: "Еда и рынки", quizNature: "Природа",
    quizSea: "Море и побережье", quizSubmit: "Найти направление", quizAnswerAll: "Сначала ответьте на все четыре вопроса.",
    quizMatchPercent: "Совпадение: {percent}%", quizMatchReason: "Совпало {count} из четырёх ответов. Вам может понравиться это место: {tags}.",
    quizOpenLandmark: "Открыть описание достопримечательности", quizNoMatch: "Явного совпадения нет; попробуйте другие ответы.",
    travelInsightsTitle: "Дополнительные советы путешественнику", companionTitle: "Режим поездки с попутчиками",
    companionGroupLabel: "Выберите компанию", companionSolo: "В одиночку", companionFriends: "С друзьями",
    companionFamily: "С семьёй", timelineTitle: "История развития", cultureShockTitle: "Культурные особенности",
    dailyScheduleLabel: "Распорядок дня", socialStyleLabel: "Стиль общения", surpriseLabel: "Неожиданность первого дня",
    benchmarkTitle: "Сравнение с родной страной", souvenirTitle: "Подлинные сувениры", souvenirItemLabel: "Идея сувенира",
    souvenirAuthenticityLabel: "Как проверить подлинность", souvenirPriceLabel: "Примерный диапазон цен",
    tippingTitle: "Чаевые и сборы", tippingRuleLabel: "Правила чаевых", tipPercentageLabel: "Обычный размер",
    hiddenTaxLabel: "Сборы и налоги", connectivityTitle: "Wi-Fi и связь", wifiLabel: "Wi-Fi",
    connectivityOptionLabel: "Рекомендуемый вариант", connectivityRating: "Примерное качество связи: {rating}/5",
    fineAlertsTitle: "Правила на территории", fineSiteNote: "Примечание: единые подтверждённые штрафы не указаны; проверяйте официальные знаки.",
    penaltyLabel: "Возможное последствие", timezoneTitle: "Местное время и разница часовых поясов",
    localTimeTemplate: "Местное время в городе {city}: {time}.",
    timeDifferenceTemplate: "Разница с вашим устройством: {difference} ч. {direction}.",
    jetLagSmall: "Разница небольшая; придерживайтесь привычного режима сна.",
    jetLagModerate: "На адаптацию может уйти день; проводите время при дневном свете.",
    jetLagLarge: "Постепенно меняйте режим сна до поездки и после прибытия.",
    hoursAhead: "впереди", hoursBehind: "позади", sameTime: "разницы нет",
    localPhrasesTitle: "Полезные местные фразы", phraseMeaningLabel: "Значение", copyPhrase: "Копировать",
    phraseCopied: "Фраза скопирована.", phraseCopyFailed: "Не удалось скопировать; скопируйте вручную.",
    weatherWarmer: "Сегодня примерно на {delta}°C теплее среднемесячной нормы.",
    weatherColder: "Сегодня примерно на {delta}°C холоднее среднемесячной нормы.",
    weatherNearNormal: "Сегодняшняя температура близка к среднемесячной норме.",
    climateEstimateNote: "Приблизительная климатическая норма, а не прогноз на день.",
    storyLaunch: "История места за 30 секунд", storyPrevious: "Назад", storyNext: "Далее",
    quizTagHistory: "история", quizTagFood: "рынки и еда", quizTagNature: "природа", quizTagSea: "море",
    quizTagCalm: "спокойный отдых", quizTagVibrant: "оживлённая атмосфера", quizTagEarly: "ранние подъёмы",
    quizTagNight: "поздние вечера", quizTagPlanned: "планирование", quizTagSpontaneous: "спонтанность"
  },
  zh: {
    quizOpen: "寻找理想目的地", quizKicker: "旅行性格测试", quizTitle: "哪个目的地适合你的性格？",
    quizQ1: "旅行时你喜欢几点开始一天？", quizMorning: "日出时分", quizNight: "我喜欢夜生活",
    quizQ2: "你如何规划旅行？", quizPlanned: "制定详细计划", quizSpontaneous: "留出即兴安排的空间",
    quizQ3: "你更喜欢哪种氛围？", quizCalm: "安静放松", quizVibrant: "热闹有活力",
    quizQ4: "哪种活动最吸引你？", quizHistory: "历史与考古", quizFood: "美食与市集",
    quizNature: "自然", quizSea: "海洋与海岸", quizSubmit: "寻找我的目的地",
    quizAnswerAll: "请先回答全部四个问题。", quizMatchPercent: "性格匹配度：{percent}%",
    quizMatchReason: "与你的四项选择中有{count}项匹配。推荐理由：{tags}。",
    quizOpenLandmark: "查看景点详情", quizNoMatch: "暂未找到明显匹配，请尝试其他答案。",
    travelInsightsTitle: "更多旅行指南", companionTitle: "同行模式", companionGroupLabel: "选择同行人员",
    companionSolo: "独自旅行", companionFriends: "朋友同行", companionFamily: "家庭同行",
    timelineTitle: "历史沿革", cultureShockTitle: "文化差异提示", dailyScheduleLabel: "日常作息",
    socialStyleLabel: "社交方式", surpriseLabel: "第一天可能遇到的意外", benchmarkTitle: "与家乡比较",
    souvenirTitle: "特色纪念品", souvenirItemLabel: "推荐纪念品", souvenirAuthenticityLabel: "辨别真伪的方法",
    souvenirPriceLabel: "参考价格范围", tippingTitle: "小费与其他费用", tippingRuleLabel: "小费规则",
    tipPercentageLabel: "常见比例", hiddenTaxLabel: "费用与税费", connectivityTitle: "网络与连接",
    wifiLabel: "Wi-Fi", connectivityOptionLabel: "推荐方案", connectivityRating: "预计信号评分：{rating}/5",
    fineAlertsTitle: "景点规则提醒", fineSiteNote: "提示：此处未列出统一且已核实的罚款，请查看官方告示。",
    penaltyLabel: "可能的后果", timezoneTitle: "当地时间与时差",
    localTimeTemplate: "{city}当地时间：{time}。", timeDifferenceTemplate: "与设备时间相差{difference}小时，{direction}。",
    jetLagSmall: "时差较小，保持平时的睡眠时间即可。",
    jetLagModerate: "可能需要一天适应；尽量在当地白天接触自然光。",
    jetLagLarge: "建议在出行前后逐步调整睡眠时间。",
    hoursAhead: "快", hoursBehind: "慢", sameTime: "无时差",
    localPhrasesTitle: "实用当地短语", phraseMeaningLabel: "含义", copyPhrase: "复制",
    phraseCopied: "短语已复制。", phraseCopyFailed: "复制失败，请手动复制。",
    weatherWarmer: "今天比本月平均气温高约{delta}°C。",
    weatherColder: "今天比本月平均气温低约{delta}°C。",
    weatherNearNormal: "今天的气温接近本月平均水平。",
    climateEstimateNote: "此为近似气候平均值，并非每日天气预报。",
    storyLaunch: "30秒了解景点故事", storyPrevious: "上一页", storyNext: "下一页",
    quizTagHistory: "历史", quizTagFood: "市集与美食", quizTagNature: "自然", quizTagSea: "海洋",
    quizTagCalm: "悠闲", quizTagVibrant: "活力", quizTagEarly: "早起", quizTagNight: "夜生活",
    quizTagPlanned: "计划", quizTagSpontaneous: "随性"
  },
  fr: {
    quizOpen: "Trouvez votre destination idéale", quizKicker: "Quiz de personnalité de voyage",
    quizTitle: "Quelle destination vous ressemble ?", quizQ1: "À quelle heure aimez-vous commencer vos journées en voyage ?",
    quizMorning: "Au lever du soleil", quizNight: "J’aime veiller tard", quizQ2: "Comment préparez-vous un voyage ?",
    quizPlanned: "Un programme détaillé", quizSpontaneous: "Une place à l’improvisation",
    quizQ3: "Quelle ambiance préférez-vous ?", quizCalm: "Calme et reposante", quizVibrant: "Animée et dynamique",
    quizQ4: "Quelle activité vous attire le plus ?", quizHistory: "Histoire et archéologie",
    quizFood: "Cuisine et marchés", quizNature: "Nature", quizSea: "Mer et littoral",
    quizSubmit: "Trouver ma destination", quizAnswerAll: "Répondez d’abord aux quatre questions.",
    quizMatchPercent: "Correspondance : {percent}%", quizMatchReason: "Cette destination correspond à {count} de vos quatre réponses : {tags}.",
    quizOpenLandmark: "Voir les détails du site", quizNoMatch: "Aucune correspondance évidente ; essayez d’autres réponses.",
    travelInsightsTitle: "Conseils de voyage interactifs", companionTitle: "Mode de voyage accompagné",
    companionGroupLabel: "Choisissez vos compagnons", companionSolo: "En solo", companionFriends: "Entre amis",
    companionFamily: "En famille", timelineTitle: "Évolution au fil des siècles",
    cultureShockTitle: "Repères culturels", dailyScheduleLabel: "Rythme quotidien",
    socialStyleLabel: "Style relationnel", surpriseLabel: "Une surprise du premier jour",
    benchmarkTitle: "Comparaison avec chez vous", souvenirTitle: "Souvenirs authentiques",
    souvenirItemLabel: "Souvenir suggéré", souvenirAuthenticityLabel: "Vérifier l’authenticité",
    souvenirPriceLabel: "Fourchette de prix indicative", tippingTitle: "Pourboires et frais",
    tippingRuleLabel: "Règle des pourboires", tipPercentageLabel: "Pourcentage habituel",
    hiddenTaxLabel: "Frais et taxes", connectivityTitle: "Wi-Fi et réseau", wifiLabel: "Wi-Fi",
    connectivityOptionLabel: "Option recommandée", connectivityRating: "Qualité de réseau estimée : {rating}/5",
    fineAlertsTitle: "Règles du site", fineSiteNote: "Remarque : aucun montant d’amende uniforme vérifié n’est indiqué ; consultez les panneaux officiels.",
    penaltyLabel: "Conséquence possible", timezoneTitle: "Heure locale et décalage horaire",
    localTimeTemplate: "Heure locale à {city} : {time}.",
    timeDifferenceTemplate: "Écart avec votre appareil : {difference} h {direction}.",
    jetLagSmall: "Le décalage est faible ; gardez vos horaires de sommeil habituels.",
    jetLagModerate: "Une journée d’adaptation peut être nécessaire ; profitez de la lumière du jour.",
    jetLagLarge: "Décalez progressivement votre sommeil avant et après le voyage.",
    hoursAhead: "d’avance", hoursBehind: "de retard", sameTime: "aucun décalage",
    localPhrasesTitle: "Expressions locales utiles", phraseMeaningLabel: "Signification", copyPhrase: "Copier",
    phraseCopied: "Expression copiée.", phraseCopyFailed: "Copie impossible ; copiez l’expression manuellement.",
    weatherWarmer: "Il fait aujourd’hui environ {delta}°C de plus que la moyenne du mois.",
    weatherColder: "Il fait aujourd’hui environ {delta}°C de moins que la moyenne du mois.",
    weatherNearNormal: "La température du jour est proche de la moyenne mensuelle.",
    climateEstimateNote: "Normale climatique indicative, pas une prévision quotidienne.",
    storyLaunch: "L’histoire du site en 30 secondes", storyPrevious: "Précédent", storyNext: "Suivant",
    quizTagHistory: "histoire", quizTagFood: "marchés et cuisine", quizTagNature: "nature", quizTagSea: "mer",
    quizTagCalm: "calme", quizTagVibrant: "dynamisme", quizTagEarly: "départs matinaux",
    quizTagNight: "soirées tardives", quizTagPlanned: "organisation", quizTagSpontaneous: "improvisation"
  },
  ja: {
    quizOpen: "自分にぴったりの旅先を見つける", quizKicker: "旅行スタイル診断",
    quizTitle: "あなたの性格に合う旅先は？", quizQ1: "旅行中は何時ごろ一日を始めたいですか？",
    quizMorning: "日の出とともに", quizNight: "夜遅くまで楽しみたい", quizQ2: "旅行の計画はどう立てますか？",
    quizPlanned: "細かく計画する", quizSpontaneous: "臨機応変に楽しむ", quizQ3: "どんな雰囲気が好きですか？",
    quizCalm: "静かで落ち着いた場所", quizVibrant: "活気がありにぎやかな場所",
    quizQ4: "どんな活動に惹かれますか？", quizHistory: "歴史と考古学",
    quizFood: "食と市場", quizNature: "自然", quizSea: "海と海岸",
    quizSubmit: "おすすめを探す", quizAnswerAll: "まず4つの質問すべてに回答してください。",
    quizMatchPercent: "性格との一致度：{percent}%", quizMatchReason: "4つの回答のうち{count}項目が一致しました。おすすめの理由：{tags}。",
    quizOpenLandmark: "名所の詳細を見る", quizNoMatch: "明確な候補がありません。別の回答をお試しください。",
    travelInsightsTitle: "旅の追加情報", companionTitle: "同行者モード",
    companionGroupLabel: "同行者を選択", companionSolo: "一人旅", companionFriends: "友人と",
    companionFamily: "家族と", timelineTitle: "時代ごとの変遷", cultureShockTitle: "文化の違いガイド",
    dailyScheduleLabel: "一日の生活時間", socialStyleLabel: "人との接し方",
    surpriseLabel: "初日に驚くこと", benchmarkTitle: "身近な場所と比較",
    souvenirTitle: "本物のお土産", souvenirItemLabel: "おすすめのお土産",
    souvenirAuthenticityLabel: "本物を見分ける方法", souvenirPriceLabel: "参考価格帯",
    tippingTitle: "チップと追加料金", tippingRuleLabel: "チップの習慣",
    tipPercentageLabel: "一般的な割合", hiddenTaxLabel: "手数料と税金",
    connectivityTitle: "Wi-Fiと通信", wifiLabel: "Wi-Fi", connectivityOptionLabel: "おすすめの通信手段",
    connectivityRating: "通信状況の目安：{rating}/5", fineAlertsTitle: "施設内のルール",
    fineSiteNote: "注：一律に確認された罰金額は掲載していません。現地の公式案内をご確認ください。",
    penaltyLabel: "想定される結果", timezoneTitle: "現地時刻と時差",
    localTimeTemplate: "{city}の現地時刻：{time}。", timeDifferenceTemplate: "端末との時差は{difference}時間{direction}です。",
    jetLagSmall: "時差は小さいため、普段の睡眠時間を保ちましょう。",
    jetLagModerate: "慣れるまで1日ほどかかる場合があります。現地の日光を浴びましょう。",
    jetLagLarge: "旅行の前後に、睡眠時間を少しずつ調整しましょう。",
    hoursAhead: "進んでいます", hoursBehind: "遅れています", sameTime: "時差なし",
    localPhrasesTitle: "現地ですぐ使えるフレーズ", phraseMeaningLabel: "意味", copyPhrase: "コピー",
    phraseCopied: "フレーズをコピーしました。", phraseCopyFailed: "コピーできませんでした。手動でコピーしてください。",
    weatherWarmer: "今日は今月の平均より約{delta}°C高い気温です。",
    weatherColder: "今日は今月の平均より約{delta}°C低い気温です。",
    weatherNearNormal: "今日の気温は今月の平均に近いです。",
    climateEstimateNote: "おおよその平年値であり、今日の予報ではありません。",
    storyLaunch: "30秒で読む名所の物語", storyPrevious: "前へ", storyNext: "次へ",
    quizTagHistory: "歴史", quizTagFood: "市場と食", quizTagNature: "自然", quizTagSea: "海",
    quizTagCalm: "落ち着いた雰囲気", quizTagVibrant: "活気", quizTagEarly: "早起き",
    quizTagNight: "夜更かし", quizTagPlanned: "計画的", quizTagSpontaneous: "気まま"
  },
  ko: {
    quizOpen: "나에게 맞는 여행지 찾기", quizKicker: "여행 성향 퀴즈",
    quizTitle: "내 성격과 잘 맞는 여행지는?", quizQ1: "여행 중 하루를 언제 시작하고 싶나요?",
    quizMorning: "해가 뜰 때", quizNight: "늦은 밤까지 즐겨요", quizQ2: "여행을 어떻게 계획하나요?",
    quizPlanned: "꼼꼼한 계획", quizSpontaneous: "즉흥적인 여유", quizQ3: "어떤 분위기를 선호하나요?",
    quizCalm: "조용하고 편안한 분위기", quizVibrant: "활기차고 생동감 있는 분위기",
    quizQ4: "어떤 활동에 가장 끌리나요?", quizHistory: "역사와 고고학",
    quizFood: "음식과 시장", quizNature: "자연", quizSea: "바다와 해안",
    quizSubmit: "여행지 찾기", quizAnswerAll: "먼저 네 가지 질문에 모두 답해 주세요.",
    quizMatchPercent: "성향 일치도: {percent}%", quizMatchReason: "네 가지 답변 중 {count}개가 일치합니다. 추천 이유: {tags}.",
    quizOpenLandmark: "명소 상세 보기", quizNoMatch: "뚜렷한 일치 항목이 없습니다. 다른 답변을 선택해 보세요.",
    travelInsightsTitle: "추가 여행 정보", companionTitle: "동행 유형",
    companionGroupLabel: "여행 동행자 선택", companionSolo: "혼자", companionFriends: "친구와",
    companionFamily: "가족과", timelineTitle: "시대별 변화", cultureShockTitle: "문화 차이 안내",
    dailyScheduleLabel: "일상 시간대", socialStyleLabel: "현지 소통 방식",
    surpriseLabel: "첫날의 뜻밖의 점", benchmarkTitle: "고향과 비교",
    souvenirTitle: "정품 기념품", souvenirItemLabel: "추천 기념품",
    souvenirAuthenticityLabel: "정품 확인 방법", souvenirPriceLabel: "참고 가격대",
    tippingTitle: "팁과 추가 요금", tippingRuleLabel: "팁 규칙",
    tipPercentageLabel: "일반적인 비율", hiddenTaxLabel: "수수료와 세금",
    connectivityTitle: "Wi-Fi와 통신", wifiLabel: "Wi-Fi", connectivityOptionLabel: "추천 통신 방법",
    connectivityRating: "예상 통신 품질: {rating}/5", fineAlertsTitle: "명소 이용 규칙",
    fineSiteNote: "참고: 확인된 일괄 벌금액은 제공하지 않습니다. 현지 공식 안내를 확인하세요.",
    penaltyLabel: "발생 가능한 결과", timezoneTitle: "현지 시각과 시차",
    localTimeTemplate: "{city} 현지 시각: {time}.", timeDifferenceTemplate: "기기와 {difference}시간 {direction} 차이입니다.",
    jetLagSmall: "시차가 크지 않으니 평소 수면 시간을 유지하세요.",
    jetLagModerate: "적응에 하루 정도 걸릴 수 있습니다. 현지 낮 시간에 햇빛을 쬐세요.",
    jetLagLarge: "여행 전후로 수면 시간을 조금씩 조정해 보세요.",
    hoursAhead: "빠름", hoursBehind: "느림", sameTime: "시차 없음",
    localPhrasesTitle: "유용한 현지 표현", phraseMeaningLabel: "뜻", copyPhrase: "복사",
    phraseCopied: "표현을 복사했습니다.", phraseCopyFailed: "복사하지 못했습니다. 직접 복사해 주세요.",
    weatherWarmer: "오늘은 이달 평균보다 약 {delta}°C 더 따뜻합니다.",
    weatherColder: "오늘은 이달 평균보다 약 {delta}°C 더 춥습니다.",
    weatherNearNormal: "오늘 기온은 이달 평균과 비슷합니다.",
    climateEstimateNote: "대략적인 기후 평균이며 오늘의 일기예보는 아닙니다.",
    storyLaunch: "30초로 보는 명소 이야기", storyPrevious: "이전", storyNext: "다음",
    quizTagHistory: "역사", quizTagFood: "시장과 음식", quizTagNature: "자연", quizTagSea: "바다",
    quizTagCalm: "차분함", quizTagVibrant: "활기", quizTagEarly: "이른 아침",
    quizTagNight: "늦은 밤", quizTagPlanned: "계획", quizTagSpontaneous: "즉흥"
  }
};
Object.entries(additionalTravelFeatureTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});

const detailLabels = {
  ar: { back: "العودة للمعالم", history: "نبذة وتاريخ", gallery: "معرض الصور", plan: "خطتك للزيارة", ticket: "تفاصيل التذكرة", hours: "ساعات الزيارة", duration: "المدة المقترحة", reserve: "احجز الزيارة", note: "قد تختلف أسعار الدخول بالموسم وبحسب نوع الزيارة.", age: "العمر", style: "التصنيف", access: "الوصول" },
  en: { back: "Back to landmarks", history: "Overview and history", gallery: "Photo gallery", plan: "Your visit plan", ticket: "Ticket details", hours: "Opening hours", duration: "Recommended time", reserve: "Reserve visit", note: "Entry prices may vary by season and tour type.", age: "Age", style: "Category", access: "Access" },
  es: { back: "Volver a los lugares", history: "Descripción e historia", gallery: "Galería de fotos", plan: "Planifica tu visita", ticket: "Detalles de entrada", hours: "Horario", duration: "Tiempo recomendado", reserve: "Reservar visita", note: "Los precios pueden variar según la temporada y el tipo de visita.", age: "Antigüedad", style: "Categoría", access: "Acceso" },
  ru: { back: "Назад к достопримечательностям", history: "Обзор и история", gallery: "Фотогалерея", plan: "План посещения", ticket: "Информация о билете", hours: "Часы работы", duration: "Рекомендуемое время", reserve: "Забронировать", note: "Цены могут меняться в зависимости от сезона и типа экскурсии.", age: "Возраст", style: "Категория", access: "Доступ" },
  zh: { back: "返回景点", history: "简介与历史", gallery: "图片画廊", plan: "参观计划", ticket: "门票详情", hours: "开放时间", duration: "建议游览时长", reserve: "预订参观", note: "门票价格可能随季节和参观方式而变化。", age: "年代", style: "类别", access: "交通" },
  fr: { back: "Retour aux sites", history: "Présentation et histoire", gallery: "Galerie photos", plan: "Votre visite", ticket: "Billets", hours: "Horaires", duration: "Durée conseillée", reserve: "Réserver la visite", note: "Les tarifs peuvent varier selon la saison et le type de visite.", age: "Époque", style: "Catégorie", access: "Accès" },
  ja: { back: "名所一覧に戻る", history: "概要と歴史", gallery: "フォトギャラリー", plan: "見学プラン", ticket: "チケット情報", hours: "営業時間", duration: "見学時間の目安", reserve: "見学を予約", note: "料金は季節や見学方法によって異なる場合があります。", age: "年代", style: "種類", access: "アクセス" },
  ko: { back: "명소 목록으로", history: "개요와 역사", gallery: "사진 갤러리", plan: "방문 계획", ticket: "입장권 정보", hours: "운영 시간", duration: "추천 관람 시간", reserve: "방문 예약", note: "요금은 계절과 관람 방식에 따라 달라질 수 있습니다.", age: "시대", style: "분류", access: "교통" }
};

const detailExtraLabels = {
  ar: { best: "أفضل وقت", tip: "نصيحة الزائر", area: "الموقع", access: "الوصول المناسب", season: "موسم الزيارة" },
  en: { best: "Best time", tip: "Visitor tip", area: "Location", access: "Getting there", season: "Ideal season" },
  es: { best: "Mejor hora", tip: "Consejo", area: "Ubicación", access: "Cómo llegar", season: "Temporada ideal" },
  ru: { best: "Лучшее время", tip: "Совет", area: "Местоположение", access: "Как добраться", season: "Лучший сезон" },
  zh: { best: "最佳时间", tip: "游客提示", area: "位置", access: "交通方式", season: "理想季节" },
  fr: { best: "Meilleur moment", tip: "Conseil", area: "Emplacement", access: "Accès", season: "Saison idéale" },
  ja: { best: "おすすめの時間", tip: "見学のヒント", area: "場所", access: "アクセス", season: "おすすめの季節" },
  ko: { best: "추천 시간", tip: "방문 팁", area: "위치", access: "교통", season: "추천 계절" }
};

const detailContent = {
  ar: {
    pyramids: { subtitle: "أحد أعظم آثار الإنسان", description: "أهرامات الجيزة هي أعظم شاهد على عظمة الحضارة المصرية القديمة، وتضم هرم خوفو والهرمين الأكبرين في التاريخ.", history: "أُنشئت خلال الأسرة الرابعة في القرن السادس والعشرين قبل الميلاد، وكانت مقابر ملكية مصممة لتوصيل الملك إلى الحياة الآخرة.", facts: ["قبل الميلاد", "مقابر ملكية", "متر", "حديقة حافلات"] },
    khan: { subtitle: "قلب القاهرة القديم", description: "سوق خان الخليلي وجهة نابضة بالحياة للشراء والاستمتاع بالمقاهي والحركة والعمارة الإسلامية الأصيلة.", history: "أُسس السوق في القرن الرابع عشر على يد الأمير جركس الخلطي، وأصبح مركزًا للتجارة والحرف والفنون والقهوة في القاهرة.", facts: ["القرن 14", "سوق تراثي", "مشاة", "الميدان والأزقة"] },
    karnak: { subtitle: "مدينة المعابد الكبرى", description: "مجمّع الكرنك يضم صالات الأعمدة والنقوش والمعابد التي أُقيمت وتوسعت عبر قرون من حكم الفراعنة.", history: "بُني للمعبود آمون في طيبة القديمة، وكان مركزًا دينيًا رئيسيًا يضيف إليه ملوك مصر على مدار أكثر من ألف سنة.", facts: ["قبل الميلاد", "معابد فرعونية", "مشاة", "موقع مركزي"] },
    valley: { subtitle: "المقابر التي حفظت الأسرار", description: "وادي الملوك والملكات يضم مقابر منحوتة بدقة ومزينة برسومات ملونة تحكي رحلة الملك إلى العالم الآخر.", history: "استخدمه حكام الأسرات 18 و19 و20 كمقابر ملكية؛ ويقع في جبال طيبة غرب نهر النيل.", facts: ["الأسرة 18–20", "مقابر ملكية", "مشاة", "مقابر داخلية"] },
    philae: { subtitle: "جزيرة إيزيس الساحرة", description: "معبد فيلة مكرس للإلهة إيزيس ويعلو جزيرة نيلية بمناظره الجميلة وانتقاله المسرحي عبر إبحار القارب.", history: "شُيّد المعبد في العصور البطلمية والرومانية، ونُقل حجرًا حجرًا لحمايته بعد إنشاء السد العالي.", facts: ["العصر البطلمي", "معبد جزيرة", "قارب", "جزيرة أجيليكا"] },
    qaitbay: { subtitle: "قلعة المتوسط الأسطورية", description: "تقف قلعة قايتباي على نقطة كانت تحتضن منارة الإسكندرية القديمة وتطل على ميناء الإسكندرية الشرقي.", history: "بناها السلطان قايتباي عام 1477 فوق موقع المنارة القديمة، ثم خضعت لعمليات ترميمات متعددة.", facts: ["1477 ميلادي", "قلعة مملوكية", "مشاة", "موقع ساحلي"] },
    gem: { subtitle: "مستقبل يروي حضارة عريقة", description: "المتحف المصري الكبير يقدم مجموعة واسعة من آثار مصر في فراغات حديثة قرب أهرامات الجيزة.", history: "صُمم ليجمع آلاف القطع من حضارات مصر مع عرض شامل لمجموعات توت عنخ آمون وعناصر أثرية نادرة.", facts: ["القرن 21", "متحف عالمي", "حافلة/سيارة", "موقع قرب الأهرامات"] },
    museum: { subtitle: "كنوز في قلب القاهرة", description: "متحف التحرير يضم قطعًا أثرية شهيرة عرضت في قاعات تاريخية من تصاميم القرن التاسع عشر.", history: "افتُتح عام 1902 ليكون واحدًا من أول متاحف العالم الأثرية، ويعرض كنوزًا من العصور الفرعونية.", facts: ["1902 ميلادي", "متحف آثار", "مشاة/مترو", "ميدان التحرير"] }
  },
  en: {
    pyramids: { subtitle: "One of humanity's greatest monuments", description: "The Giza Pyramids are an enduring symbol of ancient Egyptian achievement, including the monumental pyramid of Khufu.", history: "Built during the Fourth Dynasty in the 26th century BCE as royal tombs designed for the pharaoh's journey to the afterlife.", facts: ["26th c. BCE", "Royal tomb", "On foot", "Bus parking"] },
    khan: { subtitle: "The heart of historic Cairo", description: "Khan el-Khalili is a lively destination for shopping, cafés, authentic architecture and local street life.", history: "Founded in the 14th century by Emir Djaharks al-Khalili, it grew into Cairo's leading market for craft, trade and coffee.", facts: ["14th century", "Historic market", "Walking", "Alleyways"] },
    karnak: { subtitle: "The great temple city", description: "The Karnak complex contains immense halls, pylons, shrines and hieroglyph-covered spaces built across dynasties.", history: "Dedicated to Amun in ancient Thebes, it became Egypt's principal religious center with more than a thousand years of expansion.", facts: ["Ancient era", "Pharaonic temple", "Walking", "Central Luxor"] },
    valley: { subtitle: "Royal tombs carved in stone", description: "The Valley of the Kings and Queens contains carefully decorated tombs charting the pharaohs' route to the afterlife.", history: "Used by rulers of the 18th to 20th Dynasties, the valley lies among the hills west of the Nile at ancient Thebes.", facts: ["18th–20th dyn.", "Royal tomb", "Walking", "Interior steps"] },
    philae: { subtitle: "The enchanting island of Isis", description: "Philae Temple rises above the Nile on Agilkia Island and is reached by a scenic boat crossing.", history: "Built in the Ptolemaic and Roman eras, the complex was moved stone by stone to protect it after the Aswan High Dam.", facts: ["Ptolemaic era", "Island temple", "Boat", "Agilkia Island"] },
    qaitbay: { subtitle: "An iconic Mediterranean fortress", description: "Qaitbay Citadel stands near the site of Alexandria's ancient lighthouse, overlooking the eastern harbor.", history: "Sultan Al-Ashraf Qaitbay built the fortress in 1477 over the lighthouse site, and later rulers restored it.", facts: ["1477 CE", "Mamluk fortress", "Walking", "Seaside"] },
    gem: { subtitle: "A modern window into antiquity", description: "The Grand Egyptian Museum presents Egypt's treasures in a vast contemporary complex beside the Giza Plateau.", history: "Designed to unite major archaeological collections, including the complete treasures of Tutankhamun and rare royal artifacts.", facts: ["21st century", "World museum", "Bus/car", "Giza Plateau"] },
    museum: { subtitle: "Treasures in the heart of Cairo", description: "The Egyptian Museum in Tahrir displays world-famous antiquities in a historic 19th-century building.", history: "Opened in 1902, it was one of the world's first major museums devoted to ancient Egyptian antiquities.", facts: ["1902 CE", "Archaeology museum", "Walk/metro", "Tahrir Square"] }
  },
  es: {
    pyramids: { subtitle: "Una obra maestra de la humanidad", description: "Las pirámides de Guiza son un símbolo perdurable del logro egipcio antiguo, incluida la pirámide de Keops.", history: "Construidas durante la IV dinastía como tumbas reales para el viaje del faraón hacia el más allá.", facts: ["Siglo XXVI a.C.", "Tumba real", "A pie", "Parking"] },
    khan: { subtitle: "El corazón del Cairo histórico", description: "Jan el-Jalili es un mercado vivo para comprar artesanía, disfrutar cafés y descubrir arquitectura árabe.", history: "Fundado en el siglo XIV, se convirtió en el gran mercado cairota de comercio, artesanía y café.", facts: ["Siglo XIV", "Mercado histórico", "A pie", "Callejones"] },
    karnak: { subtitle: "La gran ciudad de templos", description: "El complejo de Karnak reúne enormes salas, pilonos y capillas cubiertas de jeroglíficos.", history: "Dedicado al dios Amón en Tebas, fue el principal centro religioso de Egipto durante muchos siglos.", facts: ["Edad antigua", "Templo faraónico", "A pie", "Luxor"] },
    valley: { subtitle: "Tumbas reales talladas", description: "El Valle de los Reyes y las Reinas contiene tumbas decoradas que narran el viaje faraónico al más allá.", history: "Fue usado por soberanos de las dinastías XVIII a XX, al oeste de Tebas y del río Nilo.", facts: ["Din. XVIII–XX", "Tumba real", "A pie", "Escaleras"] },
    philae: { subtitle: "La encantadora isla de Isis", description: "El templo de File se alza sobre una isla del Nilo y se visita cruzando tranquilas aguas en barco.", history: "Construido en épocas ptolemaica y romana, fue trasladado piedra a piedra tras la construcción del embalse.", facts: ["Época ptolemaica", "Templo insular", "Barco", "Agilkia"] },
    qaitbay: { subtitle: "Fortaleza junto al Mediterráneo", description: "La ciudadela de Qaitbay está cerca del antiguo faro de Alejandría y domina el puerto oriental.", history: "El sultán Qaitbay la edificó en 1477 sobre el emplazamiento del antiguo faro.", facts: ["1477 d.C.", "Fortaleza mameluca", "A pie", "Costa"] },
    gem: { subtitle: "Una ventana moderna a la antigüedad", description: "El Gran Museo Egipcio presenta las colecciones faraónicas en un gran complejo junto a Guiza.", history: "Reúne colecciones monumentales, incluido el tesoro completo de Tutankamón y piezas reales únicas.", facts: ["Siglo XXI", "Museo mundial", "Bus/coche", "Meseta de Guiza"] },
    museum: { subtitle: "Tesoro del centro de El Cairo", description: "El Museo Egipcio de Tahrir exhibe antigüedades famosas en un edificio histórico del siglo XIX.", history: "Inaugurado en 1902, fue uno de los grandes museos dedicados desde el origen al patrimonio faraónico.", facts: ["1902 d.C.", "Museo arqueológico", "A pie/metro", "Tahrir"] }
  },
  ru: {
    pyramids: { subtitle: "Великое творение человечества", description: "Пирамиды Гизы — вечный символ достижений Древнего Египта, включая пирамиду Хеопса.", history: "Построены в эпоху IV династии как царские гробницы для путешествия фараона в загробный мир.", facts: ["XXVI век до н.э.", "Царская гробница", "Пешком", "Стоянка"] },
    khan: { subtitle: "Сердце старого Каира", description: "Хан эль-Халили — оживленный рынок ремесел, кафе и средневековой архитектуры.", history: "Основан в XIV веке эмиром Джархасом аль-Халили и стал главным торговым и ремесленным центром Каира.", facts: ["XIV век", "Исторический рынок", "Пешком", "Переулки"] },
    karnak: { subtitle: "Город древних храмов", description: "Карнак объединяет огромные залы, пилоны и святилища с многочисленными иероглифами.", history: "Посвящен богу Амону в древних Фивах и развивался как религиозный центр более тысячи лет.", facts: ["Античная эпоха", "Фараонов храм", "Пешком", "Центр Луксора"] },
    valley: { subtitle: "Царские усыпальницы", description: "Долина царей и цариц хранит расписные гробницы с изображениями загробного пути.", history: "Использовалась правителями XVIII–XX династий в горах западного берега Нила.", facts: ["XVIII–XX династии", "Царская гробница", "Пешком", "Лестницы"] },
    philae: { subtitle: "Остров богини Исиды", description: "Храм Филе возвышается над Нилом на острове Агилкиа и доступен через живописную переправу.", history: "Создан в эллинистическую и римскую эпохи, а после строительства плотины был перенесен камень за камнем.", facts: ["Эллинистическая эпоха", "Островной храм", "Лодка", "Агилкиа"] },
    qaitbay: { subtitle: "Средиземноморская крепость", description: "Крепость Кайтбей стоит на месте древнего маяка Александра и смотрит на восточную гавань.", history: "Султан Кайтбей построил крепость в 1477 году над руинами легендарного маяка.", facts: ["1477 год", "Мамлюкская крепость", "Пешком", "Набережная"] },
    gem: { subtitle: "Современное окно в древность", description: "Большой Египетский музей представляет сокровища возле плато Гиза в современном выставочном комплексе.", history: "Создан для объединения главных археологических коллекций, включая сокровища Тутанхамона.", facts: ["XXI век", "Мировой музей", "Автобус/машина", "Плато Гиза"] },
    museum: { subtitle: "Сокровища в центре Каира", description: "Египетский музей на площади Тахрир хранит известные экспонаты в здании XIX века.", history: "Открыт в 1902 году и стал одним из крупнейших музеев древнеегипетского наследия.", facts: ["1902 год", "Археологический музей", "Пешком/метро", "Площадь Тахрир"] }
  },
  zh: {
    pyramids: { subtitle: "人类最伟大的纪念建筑之一", description: "吉萨金字塔是古埃及文明的永恒象征，其中包括宏伟的胡夫金字塔。", history: "建于公王朝时代第四王朝，用作法老通往来世的皇家陵墓。", facts: ["公元前26世纪", "皇家陵墓", "步行", "旅游车停靠"] },
    khan: { subtitle: "历史开罗的中心", description: "汗·哈利利是一个充满活力的传统市场，可购买手工艺品并体验老咖啡馆文化。", history: "该市场建于14世纪，逐渐成为开罗手工艺品、贸易和咖啡的重要中心。", facts: ["14世纪", "历史市场", "步行", "传统街巷"] },
    karnak: { subtitle: "宏伟的神庙城市", description: "卡尔纳克建筑群包含巨大柱厅、牌楼、圣祠及遍布象形文字的空间。", history: "神庙供奉阿蒙神，是古底比斯最重要的宗教中心，历经千余年不断扩建。", facts: ["古代时期", "法老神庙", "步行", "卢克索市中心"] },
    valley: { subtitle: "镌刻于岩石中的王陵", description: "帝王谷与王后谷保存着精美彩绘墓室，讲述法老通往来世的旅程。", history: "该地用于第十八至二十王朝统治者的陵墓，位于尼罗河西岸古底比斯山地中。", facts: ["第18至20王朝", "皇家陵墓", "步行", "墓内台阶"] },
    philae: { subtitle: "伊西斯女神的岛屿神庙", description: "菲莱神庙矗立于尼罗河中的阿吉利基亚岛，需要乘船抵达。", history: "建于托勒密和罗马时期，为躲避阿斯旺高坝蓄水，整个建筑被逐块迁移保护。", facts: ["托勒密时期", "岛屿神庙", "轮渡", "阿吉利基亚岛"] },
    qaitbay: { subtitle: "地中海海岸的堡垒", description: "盖特拜堡临近古亚历山大灯塔旧址，俯瞰亚历山大东港。", history: "苏丹盖特拜于1477年在灯塔遗址上修建堡垒，后经多次修缮。", facts: ["1477年", "马穆鲁克堡垒", "步行", "海滨"] },
    gem: { subtitle: "通往古埃及的现代窗口", description: "大埃及博物馆位于吉萨高原附近，以现代展陈集中展示古埃及珍宝。", history: "博物馆整合多项重要考古收藏，包括图坦卡蒙全部珍宝及稀有皇家文物。", facts: ["21世纪", "世界级博物馆", "公交/汽车", "吉萨高原"] },
    museum: { subtitle: "开罗心脏中的珍宝", description: "解放广场埃及博物馆在一座历史悠久的19世纪建筑中展出闻名世界的文物。", history: "博物馆于1902年开放，是最早集中展示古埃及遗产的大型博物馆之一。", facts: ["1902年", "考古博物馆", "步行/地铁", "解放广场"] }
  }
};

const egyptDetailKeys = ["pyramids", "khan", "karnak", "valley", "philae", "qaitbay", "gem", "museum"];
for (const language of ["fr", "ja", "ko"]) {
  const dictionary = translations[language];
  const historyCopy = {
    fr: "Ce site fait partie du riche patrimoine historique et culturel de l’Égypte.",
    ja: "この名所は、エジプトの豊かな歴史と文化遺産を伝えています。",
    ko: "이 명소는 이집트의 풍부한 역사와 문화유산을 보여줍니다."
  }[language];
  detailContent[language] = Object.fromEntries(egyptDetailKeys.map(key => [
    key,
    {
      subtitle: dictionary.guideLabel,
      description: dictionary[`${key}Desc`],
      history: historyCopy,
      facts: []
    }
  ]));
}

const detailedVisitorInfo = {
  pyramids: {
    ar: ["الصباح الباكر", "احمل ماءً وقبعة وابتعد عن شراء التذاكر من الوسطاء.", "هضبة الجيزة، 11 كم من وسط القاهرة", "سيارة خاصة أو حافلة سياحية أو مترو إلى الجيزة", "أكتوبر إلى أبريل"],
    en: ["Early morning", "Bring water and sun protection; avoid unofficial ticket sellers.", "Giza Plateau, about 11 km from central Cairo", "Taxi, tourist bus or metro to Giza", "October to April"],
    es: ["A primera hora", "Lleva agua y protección solar; evita vendedores no oficiales.", "Meseta de Guiza, a 11 km del centro", "Taxi, autobús turístico o metro", "De octubre a abril"],
    ru: ["Раннее утро", "Возьмите воду и головной убор; покупайте билеты официально.", "Плато Гиза, 11 км от центра Каира", "Такси, туристический автобус или метро", "С октября по апрель"],
    zh: ["清晨", "携带饮用水、防晒用品，并从官方渠道购买门票。", "吉萨高原，距开罗市中心约11公里", "出租车、旅游巴士或地铁", "10月至4月"]
  },
  khan: {
    ar: ["في وقت متأخر من الصباح أو المساء", "تفاوض بهدوء عند التسوق واحترم الدخول للورش والمقاهي.", "حسين، القاهرة القديمة", "مشياً أو تاكسي داخلي", "من أكتوبر إلى أبريل"],
    en: ["Late morning or evening", "Bargain politely and keep an eye on your belongings.", "Al-Hussein district, historic Cairo", "Walking or local taxi", "October to April"],
    es: ["Finales de mañana o tarde", "Negocia con amabilidad y cuida tus pertenencias.", "Barrio Al-Hussein, Cairo histórico", "A pie o taxi local", "De octubre a abril"],
    ru: ["Позднее утро или вечер", "Торгуйтесь спокойно и следите за личными вещами.", "район Аль-Хусейн, старый Каир", "Пешком или местное такси", "С октября по апрель"],
    zh: ["上午晚些时候或傍晚", "礼貌讲价，并注意保管随身物品。", "开罗老城侯赛因区", "步行或当地出租车", "10月至4月"]
  },
  karnak: {
    ar: ["قبل الظهر", "احجز وقتاً للصالة الكبرى وحديثة الأقدام، وفحص الملامح الليلية المنفصلة.", "شرق الأقصر، على الضفة الشرقية للنيل", "تاكسي أو حافلة أو جولة نيلية", "أكتوبر إلى مارس"],
    en: ["Before noon", "Allow time for the Hypostyle Hall and check optional evening sound-and-light sessions.", "East bank of Luxor", "Taxi, bus or organized Nile tour", "October to March"],
    es: ["Antes del mediodía", "Reserva tiempo para la sala hipóstila y consulta las sesiones nocturnas opcionales.", "Orilla oriental de Luxor", "Taxi, autobús o excursión por el Nilo", "De octubre a marzo"],
    ru: ["До полудня", "Отведите время на Большой гипостильный зал и светозвуковое шоу.", "Восточный берег Луксора", "Такси, автобус или экскурсия по Нилу", "С октября по март"],
    zh: ["中午前", "预留参观大型柱厅的时间，并可了解夜间声光秀。", "卢克索东岸", "出租车、巴士或尼罗河旅行团", "10月至3月"]
  },
  valley: {
    ar: ["8 ص إلى 11 ص", "تحمل قبعة وماءً؛ الدرج والمسارات داخل المقابر ضيقة وحارة.", "البر الغربي للأقصر", "حافلة أو سيارة من الأقصر عبر الضفة الغربية", "أكتوبر إلى مارس"],
    en: ["8–11 AM", "Wear good shoes and bring water; tomb routes can be steep and warm.", "West Bank, Luxor", "Tour bus or taxi from Luxor", "October to March"],
    es: ["De 8:00 a 11:00", "Usa calzado cómodo y lleva agua; las tumbas pueden ser estrechas y cálidas.", "Margen occidental de Luxor", "Autobús o taxi desde Luxor", "De octubre a marzo"],
    ru: ["С 8 до 11 утра", "Наденьте удобную обувь и возьмите воду; в гробницах жарко.", "Западный берег Луксора", "Автобус или такси из Луксора", "С октября по март"],
    zh: ["上午8至11时", "穿舒适鞋并携带饮用水；墓室内台阶多且较热。", "卢克索西岸", "从卢克索乘旅游巴士或出租车", "10月至3月"]
  },
  philae: {
    ar: ["الصباح الباكر", "احجز العبارة المنتظمة، وتحقق من جدول تشغيل الصوت والضوء.", "جزيرة أجيليكا قرب أسوان", "عبارة عامة أو قارب مشترك من الميناء", "أكتوبر إلى أبريل"],
    en: ["Early morning", "Use the regular ferry and confirm the optional sound-and-light schedule.", "Agilkia Island near Aswan", "Public ferry or shared boat", "October to April"],
    es: ["A primera hora", "Usa el ferry regular y consulta el espectáculo opcional nocturno.", "Isla Agilkia, cerca de Asuán", "Ferry público o barco compartido", "De octubre a abril"],
    ru: ["Раннее утро", "Используйте регулярный паром и уточните расписание шоу.", "Остров Агилкиа близ Асуана", "Паром или общий катер", "С октября по апрель"],
    zh: ["清晨", "乘正规渡船，并提前确认夜间声光秀时间。", "阿斯旺附近阿吉利基亚岛", "公共渡船或拼船", "10月至4月"]
  },
  qaitbay: {
    ar: ["الصباح أو قرب الغروب", "فحص شروط الدخول والمناطق الداخلية، وأحضر واقي الشمس.", "الطابية، كورنيش الإسكندرية الشرقي", "تاكسي أو ترام إلى المنشية ثم مشياً", "الربيع والخريف"],
    en: ["Morning or near sunset", "Check interior access restrictions and bring sun protection.", "Eastern Corniche, Alexandria", "Taxi or tram to Manshia, then walk", "Spring and autumn"],
    es: ["Por la mañana o al atardecer", "Consulta las zonas interiores abiertas y lleva protección solar.", "Corniche oriental de Alejandría", "Taxi o tranvía a Manshia y luego a pie", "Primavera y otoño"],
    ru: ["Утром или на закате", "Уточните доступ в помещения и возьмите защиту от солнца.", "Восточный корниш Александрии", "Такси или трамвай до Маншьи", "Весна и осень"],
    zh: ["上午或日落前后", "确认内部开放区域并做好防晒。", "亚历山大东滨海路", "出租车或有轨电车至曼夏区后步行", "春季和秋季"]
  },
  gem: {
    ar: ["الصباح الباكر", "خصص يوماً كاملاً وانظر إلى خريطة الصالات المتاحة قبل الدخول.", "محطة أهرام الجيزة، قرب هضبة الجيزة", "تاكسي أو حافلة سياحية أو حافلة خاصة", "على مدار العام"],
    en: ["Early morning", "Allow a full day and review the gallery map before visiting.", "Giza Plateau, beside the Pyramids", "Taxi, tour bus or shuttle", "Year-round"],
    es: ["A primera hora", "Reserva un día completo y revisa el plano de galerías.", "Meseta de Guiza, junto a las pirámides", "Taxi, autobús turístico o lanzadera", "Todo el año"],
    ru: ["Раннее утро", "Запланируйте целый день и изучите карту залов заранее.", "Плато Гиза рядом с пирамидами", "Такси, автобус или шаттл", "Круглый год"],
    zh: ["清晨", "建议预留全天，并提前查看展厅地图。", "吉萨高原金字塔附近", "出租车、旅游巴士或接驳巴士", "全年开放"]
  },
  museum: {
    ar: ["الصباح الباكر", "ابدأ بقاعات توت عنخ آمون وتحقق من القاعات المغلقة مؤقتاً.", "ميدان التحرير، وسط القاهرة", "مترو أنفاق إلى السادات أو مشياً من وسط البلد", "من أكتوبر إلى أبريل"],
    en: ["Early morning", "Start with Tutankhamun galleries and check temporary closure notices.", "Tahrir Square, central Cairo", "Metro to Sadat station or central Cairo walk", "October to April"],
    es: ["A primera hora", "Empieza por las salas de Tutankamón y consulta cierres temporales.", "Plaza Tahrir, centro de El Cairo", "Metro a Sadat o a pie desde el centro", "De octubre a abril"],
    ru: ["Раннее утро", "Начните с залов Тутанхамона и проверьте временные закрытия.", "Площадь Тахрир в центре Каира", "Метро до Садат или пешком", "С октября по апрель"],
    zh: ["清晨", "建议先参观图坦卡蒙展厅，并查看临时闭馆公告。", "开罗市中心解放广场", "乘地铁至萨达特站或市中心步行", "10月至4月"]
  }
};

const translatedVisitorDefaults = {
  fr: ["Le matin", "Vérifiez les horaires d’ouverture et les consignes sur place.", "Égypte", "Transports locaux ou taxi", "D’octobre à avril"],
  ja: ["午前中", "開館時間と現地の案内をご確認ください。", "エジプト", "現地の交通機関またはタクシー", "10月から4月"],
  ko: ["오전", "운영 시간과 현장 안내를 확인하세요.", "이집트", "현지 대중교통 또는 택시", "10월부터 4월"]
};
Object.values(detailedVisitorInfo).forEach(visitorInfo => {
  Object.entries(translatedVisitorDefaults).forEach(([language, visitor]) => {
    visitorInfo[language] = visitor;
  });
});

const localeTags = {
  ar: "ar", en: "en", es: "es", ru: "ru", zh: "zh-CN", fr: "fr-FR", ja: "ja-JP", ko: "ko-KR"
};
const currencyDisplayNameCache = new Map();
const currencyRegions = {
  EGP: "EG", USD: "US", EUR: "EU", GBP: "GB", SAR: "SA", AED: "AE", KWD: "KW", QAR: "QA",
  BHD: "BH", OMR: "OM", JOD: "JO", IQD: "IQ", TRY: "TR", RUB: "RU", CNY: "CN", JPY: "JP",
  KRW: "KR", INR: "IN", CAD: "CA", AUD: "AU", CHF: "CH", SEK: "SE", NOK: "NO", DKK: "DK",
  BRL: "BR", MXN: "MX", ZAR: "ZA", NGN: "NG", MAD: "MA", TND: "TN", DZD: "DZ", LYD: "LY",
  PEN: "PE", IDR: "ID", THB: "TH"
};
function getCurrencyDisplayNames(currency) {
  const locale = localeTags[document.documentElement.lang] || "en";
  if (typeof Intl.DisplayNames !== "function") return { name: currency.name, country: currency.country };
  let displayNames = currencyDisplayNameCache.get(locale);
  if (!displayNames) {
    displayNames = {
      currency: new Intl.DisplayNames([locale], { type: "currency" }),
      region: new Intl.DisplayNames([locale], { type: "region" })
    };
    currencyDisplayNameCache.set(locale, displayNames);
  }
  const name = displayNames.currency.of(currency.code);
  const regionCode = currencyRegions[currency.code];
  const country = regionCode ? displayNames.region.of(regionCode) : undefined;
  return {
    name: name && name !== currency.code ? name : currency.name,
    country: country && country !== currencyRegions[currency.code] ? country : currency.country
  };
}

const currencyList = document.getElementById("currencyList");
function renderCurrencies(query = "") {
  const normalized = query.trim().toLowerCase();
  const filtered = currencies.map(currency => ({
    currency,
    labels: getCurrencyDisplayNames(currency)
  })).filter(({ currency, labels }) =>
    [currency.code, currency.name, currency.country, labels.name, labels.country]
      .join(" ").toLowerCase().includes(normalized)
  );
  currencyList.innerHTML = filtered.map(({ currency, labels }) => `
    <button class="currency-option ${currency.code === activeCurrency.code ? "selected" : ""}" type="button" data-code="${currency.code}">
      <span class="flag">${currency.flag}</span>
      <span class="currency-info"><strong>${labels.country}</strong><small>${labels.name}</small></span>
      <span class="code">${currency.code}</span>
    </button>
  `).join("");
}
renderWorldLandmarks();
renderCountryFilters();
filterLandmarks();
renderCurrencies();

function formatPrice(egp) {
  if (egp === 0) {
    const freeLabels = {
      ar: "مجاني", en: "Free", es: "Gratis", ru: "Бесплатно", zh: "免费",
      fr: "Gratuit", ja: "無料", ko: "무료"
    };
    return freeLabels[document.documentElement.lang] || "Free";
  }
  const converted = egp * activeCurrency.rate;
  const digits = converted >= 100 ? 0 : converted >= 10 ? 1 : 2;
  const locale = localeTags[document.documentElement.lang] || "en";
  return `${converted.toLocaleString(locale, { maximumFractionDigits: digits })} ${activeCurrency.code}`;
}

function formatLocalPrice(amount, currencyCode) {
  if (amount === 0) return formatPrice(0);
  const sourceCurrency = currencies.find(currency => currency.code === currencyCode);
  if (!sourceCurrency) throw new Error(`Missing exchange rate for ${currencyCode}`);
  const converted = (amount / sourceCurrency.rate) * activeCurrency.rate;
  const digits = converted >= 100 ? 0 : converted >= 10 ? 1 : 2;
  const locale = localeTags[document.documentElement.lang] || "en";
  return `${converted.toLocaleString(locale, { maximumFractionDigits: digits })} ${activeCurrency.code}`;
}

function updatePrices() {
  document.querySelectorAll("[data-egypt-price]").forEach(el => {
    const egp = Number(el.dataset.egyptPrice);
    el.innerHTML = formatPrice(egp);
  });
  document.querySelectorAll("[data-world-price]").forEach(el => {
    el.textContent = formatLocalPrice(Number(el.dataset.worldPrice), el.dataset.worldCurrency);
  });
  document.querySelector("#currencyToggle span").textContent = activeCurrency.code;
}
updatePrices();

const drawer = document.getElementById("currencyDrawer");
const backdrop = document.getElementById("drawerBackdrop");
function openCurrency() { drawer.classList.add("open"); backdrop.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); }
function closeCurrency() { drawer.classList.remove("open"); backdrop.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); }
document.getElementById("currencyToggle").addEventListener("click", openCurrency);
document.getElementById("closeCurrency").addEventListener("click", closeCurrency);
backdrop.addEventListener("click", closeCurrency);
document.getElementById("currencySearch").addEventListener("input", e => renderCurrencies(e.target.value));

currencyList.addEventListener("click", e => {
  const button = e.target.closest(".currency-option");
  if (!button) return;
  activeCurrency = currencies.find(c => c.code === button.dataset.code);
  renderCurrencies(document.getElementById("currencySearch").value);
  updatePrices();
  closeCurrency();
});

const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");
const destinationSearch = document.getElementById("destinationSearch");
const countrySearch = document.getElementById("countrySearch");
function openSearch() {
  searchInput.value = destinationSearch.value;
  searchOverlay.classList.add("open");
  searchOverlay.setAttribute("aria-hidden", "false");
  setTimeout(() => searchInput.focus(), 50);
}
function closeSearch() { searchOverlay.classList.remove("open"); searchOverlay.setAttribute("aria-hidden", "true"); }
document.getElementById("searchToggle").addEventListener("click", openSearch);
document.getElementById("closeSearch").addEventListener("click", closeSearch);
searchOverlay.addEventListener("click", e => { if (e.target === searchOverlay) closeSearch(); });
searchInput.addEventListener("input", e => {
  destinationSearch.value = e.target.value;
  filterLandmarks(e.target.value);
});
destinationSearch.addEventListener("input", e => {
  searchInput.value = e.target.value;
  filterLandmarks(e.target.value);
});
countrySearch.addEventListener("input", renderCountryFilters);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeSearch(); closeCurrency(); }
});

const languageCodes = "aa ab ae af ak am an ar as av ay az ba be bg bh bi bm bn bo br bs ca ce ch co cr cs cu cv cy da de dv dz ee el en eo es et eu fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi ho hr ht hu hy hz ia id ie ig ii ik io is it iu ja jv ka kg ki kj kk kl km kn ko kr ks ku kv kw ky la lb lg li ln lo lt lu lv mg mh mi mk ml mn mr ms mt my na nb nd ne ng nl nn no nr nv ny oc oj om or os pa pi pl ps pt qu rm rn ro ru rw sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt tw ty ug uk ur uz ve vi vo wa wo xh yi yo za zh zu".split(" ");
const languageDisplayNames = typeof Intl.DisplayNames === "function"
  ? new Intl.DisplayNames(["en"], { type: "language" })
  : null;
const languageFallbackNames = {
  aa: "Afar", ab: "Abkhazian", ae: "Avestan", av: "Avaric", ba: "Bashkir",
  bi: "Bislama", bo: "Tibetan", ce: "Chechen", ch: "Chamorro", cr: "Cree",
  cu: "Church Slavic", cv: "Chuvash", dz: "Dzongkha", ff: "Fulah", fj: "Fijian",
  gv: "Manx", ho: "Hiri Motu", hz: "Herero", ie: "Interlingue", io: "Ido",
  ii: "Sichuan Yi", ik: "Inupiaq", iu: "Inuktitut", kg: "Kongo", ki: "Kikuyu",
  kj: "Kuanyama", kl: "Kalaallisut",
  kr: "Kanuri", ks: "Kashmiri", kv: "Komi", kw: "Cornish", li: "Limburgan",
  lu: "Luba-Katanga", mh: "Marshallese", na: "Nauru", nd: "North Ndebele",
  ng: "Ndonga", nr: "South Ndebele", nv: "Navajo", oj: "Ojibwa", os: "Ossetian",
  pi: "Pali", rn: "Rundi", sc: "Sardinian", se: "Northern Sami", sg: "Sango",
  ss: "Swati", ty: "Tahitian", ve: "Venda", vo: "Volapük", za: "Zhuang"
};
const languageOptions = languageCodes.map(code => {
  const resolvedName = languageDisplayNames?.of(code);
  const englishName = languageFallbackNames[code] || (resolvedName === code ? code.toUpperCase() : resolvedName) || code.toUpperCase();
  let nativeName = englishName;
  if (typeof Intl.DisplayNames === "function") {
    try {
      const localizedName = new Intl.DisplayNames([code], { type: "language" }).of(code);
      nativeName = localizedName && localizedName !== code ? localizedName : englishName;
    } catch (error) {
      console.warn(`Could not resolve the native name for language ${code}.`, error);
    }
  }
  return { code, englishName, nativeName };
}).sort((a, b) => a.englishName.localeCompare(b.englishName, "en"));
const languagePickerTranslations = {
  ar: { languageSearchPlaceholder: "ابحث عن لغة...", languageNoResults: "لا توجد لغة مطابقة." },
  en: { languageSearchPlaceholder: "Search languages...", languageNoResults: "No matching languages found." },
  es: { languageSearchPlaceholder: "Buscar idiomas...", languageNoResults: "No se encontraron idiomas." },
  ru: { languageSearchPlaceholder: "Поиск языков...", languageNoResults: "Языки не найдены." },
  zh: { languageSearchPlaceholder: "搜索语言...", languageNoResults: "没有找到匹配的语言。" },
  fr: { languageSearchPlaceholder: "Rechercher une langue...", languageNoResults: "Aucune langue correspondante." },
  ja: { languageSearchPlaceholder: "言語を検索...", languageNoResults: "一致する言語がありません。" },
  ko: { languageSearchPlaceholder: "언어 검색...", languageNoResults: "일치하는 언어가 없습니다." }
};
Object.entries(languagePickerTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});
const languageSearch = document.getElementById("languageSearch");
const languageOptionsList = document.getElementById("languageOptions");
const languageNoResultsLabel = translations.en.languageNoResults;

function renderLanguageOptions(query = "") {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matches = languageOptions.filter(language =>
    !normalizedQuery ||
    language.code.includes(normalizedQuery) ||
    language.englishName.toLocaleLowerCase().includes(normalizedQuery) ||
    language.nativeName.toLocaleLowerCase().includes(normalizedQuery)
  );
  languageOptionsList.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "language-empty";
    empty.textContent = translations[document.documentElement.lang]?.languageNoResults || languageNoResultsLabel;
    languageOptionsList.appendChild(empty);
  } else {
    matches.forEach(language => {
      const option = document.createElement("button");
      option.className = "language-option";
      option.type = "button";
      option.role = "option";
      option.dataset.lang = language.code;
      option.textContent = language.nativeName === language.englishName
        ? language.englishName
        : `${language.englishName} — ${language.nativeName}`;
      languageOptionsList.appendChild(option);
    });
  }
  languageOptionsList.hidden = false;
  languageSearch.setAttribute("aria-expanded", "true");
}

function closeLanguageOptions() {
  languageOptionsList.hidden = true;
  languageSearch.setAttribute("aria-expanded", "false");
}

function setLanguagePickerValue(lang) {
  const language = languageOptions.find(option => option.code === lang);
  languageSearch.value = language?.englishName || "English";
}

languageSearch.addEventListener("focus", () => renderLanguageOptions(""));
languageSearch.addEventListener("input", () => renderLanguageOptions(languageSearch.value));
languageSearch.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLanguageOptions();
  if (event.key === "Enter" && !languageOptionsList.hidden) {
    const firstOption = languageOptionsList.querySelector(".language-option");
    if (firstOption) {
      event.preventDefault();
      firstOption.click();
    }
  }
});
languageOptionsList.addEventListener("click", event => {
  const option = event.target.closest(".language-option");
  if (!option) return;
  const lang = option.dataset.lang;
  applyLanguage(lang);
  setLanguagePickerValue(lang);
  closeLanguageOptions();
  try {
    localStorage.setItem("siteLanguage", lang);
  } catch (error) {
    console.warn("Could not save the selected language.", error);
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".language-picker")) closeLanguageOptions();
});

const siteThemeModes = ["light", "night", "pitch-dark"];
function applySiteTheme(theme, persist = true) {
  const selectedTheme = siteThemeModes.includes(theme) ? theme : "light";
  document.documentElement.dataset.theme = selectedTheme;
  const labels = {
    light: ["themeLight", "☀"],
    night: ["themeNight", "☾"],
    "pitch-dark": ["themePitchDark", "●"]
  };
  const [labelKey, icon] = labels[selectedTheme];
  document.getElementById("themeToggleLabel").textContent =
    `${featureTranslation("themeLabel")}: ${featureTranslation(labelKey)}`;
  document.querySelector("#themeToggle span:first-child").textContent = icon;
  document.getElementById("themeToggle").setAttribute("aria-label", featureTranslation("themeToggleAria"));
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = selectedTheme === "light" ? "#f8fafc" : selectedTheme === "night" ? "#131b2e" : "#000000";
  if (persist) {
    try {
      localStorage.setItem("siteTheme", selectedTheme);
    } catch (error) {
      console.warn("Could not save the selected site theme.", error);
    }
  }
}
document.getElementById("themeToggle").addEventListener("click", () => {
  const currentIndex = siteThemeModes.indexOf(document.documentElement.dataset.theme);
  applySiteTheme(siteThemeModes[(currentIndex + 1) % siteThemeModes.length]);
});
applySiteTheme(document.documentElement.dataset.theme || "light", false);

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = ["ar", "dv", "fa", "he", "ks", "ps", "sd", "ug", "ur", "yi"].includes(lang) ? "rtl" : "ltr";
  const dict = translations[lang] || translations.en;
  document.title = dict.documentTitle;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(el => {
    const key = el.dataset.i18nAriaLabel;
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });
  destinationSearch.setAttribute("aria-label", dict.searchPlaces);
  renderCountryFilters();
  worldLandmarks.forEach(landmark => {
    const card = document.querySelector(`.landmark-card[data-landmark="${landmark.id}"]`);
    if (!card) return;
    card.querySelector(".card-label").textContent = localizedWorldText(landmark.category, landmark, "category");
    card.querySelector("h3").textContent = localizedWorldText(landmark.name, landmark, "name");
    card.querySelector(".card-description").textContent = localizedWorldText(landmark.description, landmark, "description");
    card.querySelector(".location-badge b").textContent = localizedWorldText(landmark.city, landmark, "city");
    card.querySelector(".price span").textContent = dict.ticketLabel;
    card.querySelector(".learn-button").textContent = learnMoreLabels[lang] || learnMoreLabels.en;
    card.querySelector(".maps-button").textContent = mapLabels[lang] || mapLabels.en;
    const country = worldCountries.find(item => item.id === landmark.country);
    card.querySelector(".maps-button").href = googleMapsUrl(
      localizedWorldText(landmark.name, landmark, "name"),
      localizedWorldText(landmark.city, landmark, "city"),
      localizedWorldText(country.name)
    );
    card.querySelector(".card-image img").alt = localizedWorldText(landmark.name, landmark, "name");
    const heritageBadge = card.querySelector(".world-heritage-badge");
    if (heritageBadge) heritageBadge.setAttribute("aria-label", dict.unescoLabel);
  });
  document.querySelectorAll("[data-location]").forEach(el => {
    if (dict[el.dataset.location]) el.textContent = dict[el.dataset.location];
  });
  document.querySelectorAll(".card-image img").forEach(img => {
    const cardTitle = img.closest(".landmark-card")?.querySelector("h3");
    if (cardTitle) {
      img.alt = cardTitle.textContent;
      if (img.dataset.fallbackApplied && img.src.startsWith("data:image/svg+xml")) {
        img.src = createImageFallback(cardTitle.textContent);
      }
    }
  });
  document.querySelector(".search-box input").placeholder = dict.searchPlaces;
  document.querySelector(".search-box input").setAttribute("aria-label", dict.searchPlaces);
  renderCurrencies(document.getElementById("currencySearch").value);
  document.querySelectorAll(".learn-button").forEach(button => {
    button.textContent = learnMoreLabels[lang] || learnMoreLabels.en;
  });
  document.querySelectorAll(".maps-button").forEach(button => {
    const label = mapLabels[lang] || mapLabels.en;
    button.textContent = label;
    button.setAttribute("aria-label", `${label}: ${button.closest(".landmark-card")?.querySelector("h3")?.textContent || ""}`);
  });
  document.querySelectorAll(".landmark-card").forEach(card => {
    if (card.dataset.country !== "egypt") return;
    const title = card.querySelector("h3")?.textContent || "";
    const location = card.querySelector("[data-location]")?.textContent || "";
    const mapButton = card.querySelector(".maps-button");
    if (mapButton) {
      const countryName = localizedWorldText(worldCountries.find(country => country.id === "egypt").name);
      mapButton.href = googleMapsUrl(title, location, countryName);
    }
  });
  setAuthMode(authMode);
  updateAccountView();
  if (activeUser) renderTripHistory(savedTrips);
  if (currentGeneratedTrip) renderGeneratedItinerary(currentGeneratedTrip);
  const infoModal = document.getElementById("infoModal");
  if (infoModal.classList.contains("open")) {
    const currentLandmarkCard = document.querySelector(`.landmark-card[data-landmark="${infoModal.dataset.landmark}"]`);
    if (currentLandmarkCard) openInfoModal(currentLandmarkCard);
  }
  updatePrices();
  applySiteTheme(document.documentElement.dataset.theme || "light", false);
  renderMoodRecommendations();
  refreshHomepageFeatures();
  filterLandmarks(destinationSearch.value);
}

function googleMapsUrl(name, city, countryName) {
  const query = [name, city, countryName].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

document.querySelectorAll(".landmark-card").forEach(card => {
  const footer = card.querySelector(".card-footer");
  const ticket = card.querySelector(".ticket-button");
  if (!footer || !ticket) return;
  if (card.querySelector(".card-actions")) return;

  const learnButton = document.createElement("button");
  learnButton.type = "button";
  learnButton.className = "learn-button";
  learnButton.dataset.landmark = card.dataset.landmark;
  learnButton.textContent = learnMoreLabels[document.documentElement.lang || "ar"];

  const mapButton = document.createElement("a");
  mapButton.className = "maps-button";
  mapButton.target = "_blank";
  mapButton.rel = "noopener noreferrer";
  mapButton.textContent = mapLabels[document.documentElement.lang || "ar"];
  const title = card.querySelector("h3")?.textContent || "";
  const location = card.querySelector("[data-location]")?.textContent || "";
  const countryName = localizedWorldText(worldCountries.find(country => country.id === "egypt").name);
  mapButton.href = googleMapsUrl(title, location, countryName);
  mapButton.setAttribute("aria-label", `${mapLabels[document.documentElement.lang || "ar"]}: ${title}`);

  const cardActions = document.createElement("div");
  cardActions.className = "card-actions";
  cardActions.append(learnButton, mapButton);
  ticket.before(cardActions);
});

function openInfoModal(card) {
  const key = card.dataset.landmark;
  const lang = document.documentElement.lang || "ar";
  const dict = translations[lang] || translations.en;
  const worldLandmark = worldLandmarks.find(landmark => landmark.id === key);
  if (worldLandmark) {
    const country = worldCountries.find(item => item.id === worldLandmark.country);
    const title = localizedWorldText(worldLandmark.name, worldLandmark, "name");
    const countryName = localizedWorldText(country.name);
    const city = localizedWorldText(worldLandmark.city, worldLandmark, "city");
    const duration = dict.recommendedDuration;
    const labels = {
      ar: ["أبرز معالم الزيارة", "الموقع والوصول", "الوقت المقترح", "الموسم الأفضل"],
      en: ["Highlights", "Location and access", "Recommended time", "Best season"],
      es: ["Aspectos destacados", "Ubicación y acceso", "Hora recomendada", "Mejor temporada"],
      ru: ["Главные особенности", "Местоположение и доступ", "Рекомендуемое время", "Лучший сезон"],
      zh: ["参观亮点", "位置与交通", "推荐时间", "最佳季节"],
      fr: ["À découvrir", "Emplacement et accès", "Durée conseillée", "Meilleure saison"],
      ja: ["見どころ", "場所とアクセス", "見学時間の目安", "おすすめの季節"],
      ko: ["주요 볼거리", "위치 및 교통", "추천 관람 시간", "추천 계절"]
    }[lang] || ["Highlights", "Location and access", "Recommended time", "Best season"];
    document.getElementById("infoModalTitle").textContent = title;
    document.getElementById("infoModalLocation").textContent = `${city} · ${countryName}`;
    const landmarkImages = worldLandmark.images || [];
    const modalImage = document.getElementById("infoModalImage");
    const infoModal = document.getElementById("infoModal");
    modalImage.src = landmarkImages[0] || createImageFallback(title);
    modalImage.alt = title;
    document.getElementById("infoModalKicker").textContent = localizedWorldText(worldLandmark.category, worldLandmark, "category");
    document.getElementById("infoModalDescription").textContent = localizedWorldText(worldLandmark.description, worldLandmark, "description");
    document.getElementById("infoModalHistory").textContent = localizedWorldText(worldLandmark.history, worldLandmark, "history");
    document.getElementById("infoModalTip").textContent = {
      ar: "تحقق من مواعيد الزيارة؛ سعر التذكرة تقديري وقد يتغير.",
      en: "Check current opening hours; ticket prices are estimates and may change.",
      es: "Consulta los horarios; los precios son estimados y pueden cambiar.",
      ru: "Проверьте часы работы; цены ориентировочные и могут измениться.",
      zh: "请查看开放时间；门票价格为估算值，可能会变动。",
      fr: "Vérifiez les horaires d’ouverture ; les tarifs indiqués sont estimatifs et peuvent changer.",
      ja: "開館時間をご確認ください。入場料は目安であり、変更される場合があります。",
      ko: "운영 시간을 확인하세요. 입장료는 예상 금액이며 변경될 수 있습니다."
    }[lang] || "Check current opening hours; ticket prices are estimates and may change.";
    document.getElementById("infoModalHighlights").textContent =
      `${localizedWorldText(worldLandmark.description, worldLandmark, "description")} ${dict.ticketLabel}: ${formatLocalPrice(ticketPrices[key].amount, ticketPrices[key].currency)}`;
    document.getElementById("infoModalLocationInfo").textContent = `${city} · ${countryName}`;
    document.getElementById("infoModalTime").textContent = duration;
    document.getElementById("infoModalSeason").textContent = dict.seasonCheck;
    document.getElementById("infoModalHighlightsLabel").textContent = labels[0];
    document.getElementById("infoModalLocationLabel").textContent = labels[1];
    document.getElementById("infoModalTimeLabel").textContent = labels[2];
    document.getElementById("infoModalSeasonLabel").textContent = labels[3];
    renderInfoGallery(landmarkImages.slice(1, 5), title);
    infoModal.dataset.landmark = key;
    updateDetailFeatures(key, title, card);
    infoModal.classList.add("open");
    infoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (landmarkImages.length < 5) {
      document.getElementById("infoModalGallery").textContent = featureTranslation("photosLoading");
      loadCommonsLandmarkImages(worldLandmark, country).then(images => {
        worldLandmark.images = images;
        const cardImage = card.querySelector(".card-image img");
        if (cardImage) {
          delete cardImage.dataset.fallbackApplied;
          cardImage.src = images[0];
        }
        if (infoModal.dataset.landmark !== key) return;
        dayImageSource = images[0];
        if (!activeNightView) modalImage.src = images[0];
        const currentTitle = localizedWorldText(worldLandmark.name, worldLandmark, "name");
        modalImage.alt = currentTitle;
        renderInfoGallery(images.slice(1, 5), currentTitle);
      }).catch(() => {
        if (infoModal.dataset.landmark === key) {
          document.getElementById("infoModalGallery").textContent = featureTranslation("photosLoadFailed");
        }
      });
    }
    return;
  }

  const copy = detailContent[lang]?.[key] || detailContent.en[key];
  const visitor = detailedVisitorInfo[key]?.[lang] || detailedVisitorInfo[key]?.en;
  const titleKey = card.querySelector("h3")?.dataset.i18n;
  const title = dict[titleKey] || card.querySelector("h3")?.textContent || "";
  const locationKey = card.querySelector("[data-location]")?.dataset.location;
  document.getElementById("infoModal").dataset.landmark = key;

  document.getElementById("infoModalTitle").textContent = title;
  document.getElementById("infoModalLocation").textContent = dict[locationKey] || "";
  document.getElementById("infoModalImage").src = card.querySelector(".card-image img").src;
  document.getElementById("infoModalImage").alt = title;
  updateDetailFeatures(key, title, card);
  renderInfoGallery([landmarkDetails[key].main, ...landmarkDetails[key].gallery], title);
  document.getElementById("infoModalKicker").textContent = copy.subtitle;
  document.getElementById("infoModalDescription").textContent = copy.description;
  document.getElementById("infoModalHistory").textContent = copy.history;
  document.getElementById("infoModalTip").textContent = visitor ? `${visitor[1]} ${visitor[0]}.` : "";
  document.getElementById("infoModalHighlights").textContent =
    `${copy.description} ${copy.facts ? copy.facts.slice(0, 3).join(" • ") : ""}`;
  document.getElementById("infoModalLocationInfo").textContent =
    visitor ? `${visitor[2]} — ${visitor[3]}.` : "";
  document.getElementById("infoModalTime").textContent =
    visitor ? `${visitor[0]} • ${dict.recommendedDuration}` : "";
  document.getElementById("infoModalSeason").textContent = visitor?.[4] || "";

  const modalLabels = {
    ar: ["أبرز معالم الزيارة", "الموقع والوصول", "الوقت المقترح", "الموسم الأفضل"],
    en: ["Highlights", "Location and access", "Recommended time", "Best season"],
    es: ["Aspectos destacados", "Ubicación y acceso", "Hora recomendada", "Mejor temporada"],
    ru: ["Главные особенности", "Местоположение и доступ", "Рекомендуемое время", "Лучший сезон"],
    zh: ["参观亮点", "位置与交通", "推荐时间", "最佳季节"],
    fr: ["À découvrir", "Emplacement et accès", "Durée conseillée", "Meilleure saison"],
    ja: ["見どころ", "場所とアクセス", "見学時間の目安", "おすすめの季節"],
    ko: ["주요 볼거리", "위치 및 교통", "추천 관람 시간", "추천 계절"]
  }[lang] || ["Highlights", "Location and access", "Recommended time", "Best season"];
  document.getElementById("infoModalHighlightsLabel").textContent = modalLabels[0];
  document.getElementById("infoModalLocationLabel").textContent = modalLabels[1];
  document.getElementById("infoModalTimeLabel").textContent = modalLabels[2];
  document.getElementById("infoModalSeasonLabel").textContent = modalLabels[3];

  document.getElementById("infoModal").classList.add("open");
  document.getElementById("infoModal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

const moodKeywords = {
  relaxation: [
    "هادئ", "هادي", "هدوء", "استرخاء", "راحة", "طبيعة", "relax", "quiet", "calm", "peaceful", "nature",
    "tranquilo", "relaj", "ruhig", "спокой", "отдых", "安静", "放松", "静か", "癒", "조용", "휴식", "calme", "détente"
  ],
  adventure: [
    "مغامر", "أدرينالين", "اثارة", "إثارة", "تسلق", "adventure", "adrenaline", "thrill", "hiking",
    "aventura", "abenteuer", "приключ", "冒险", "アドベンチャー", "모험", "aventure"
  ],
  culture: [
    "تاريخ", "ثقاف", "حضار", "اثار", "آثار", "تاريخي", "history", "culture", "historic", "heritage", "museum",
    "historia", "cultura", "geschichte", "kultur", "истори", "культур", "历史", "文化", "歴史", "文化", "역사", "문화"
  ],
  romance: [
    "رومانسي", "رومانسية", "حب", "honeymoon", "romantic", "romance", "pareja", "romantisch",
    "романтик", "情人", "浪漫", "ロマンチック", "데이트", "romantique"
  ],
  family: [
    "عائلي", "عائلة", "اسرة", "أسرة", "اطفال", "أطفال", "أولاد", "family", "kids", "children",
    "familia", "kinder", "семь", "дет", "家庭", "家族", "가족", "en famille"
  ],
  budget: [
    "مش غالي", "مش مكلف", "رخيص", "اقتصادي", "بميزانية", "ببلاش", "مجاني", "cheap", "affordable",
    "low cost", "budget", "inexpensive", "not expensive", "not too expensive", "free", "no cost",
    "barato", "gratis", "económico", "günstig", "billig", "недорог", "дешев", "бесплат",
    "便宜", "实惠", "免费", "安い", "お手頃", "無料", "저렴", "가성비", "무료", "abordable", "petit budget", "gratuit"
  ]
};

function normalizePrompt(value) {
  return value.toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g, "")
    .trim();
}

function inferMoodsFromPrompt(prompt) {
  const normalized = normalizePrompt(prompt);
  return Object.entries(moodKeywords)
    .filter(([, keywords]) => keywords.some(keyword => normalized.includes(normalizePrompt(keyword))))
    .map(([mood]) => mood);
}

function getLandmarkCard(key) {
  return [...document.querySelectorAll(".landmark-card")]
    .find(card => card.dataset.landmark === key);
}

function getLandmarkTitle(card) {
  const landmark = worldLandmarks.find(item => item.id === card.dataset.landmark);
  return landmark
    ? localizedWorldText(landmark.name, landmark, "name")
    : card.querySelector("h3")?.textContent || "";
}

function getTicketPrice(key) {
  if (ticketPrices[key]) return ticketPrices[key];
  const card = getLandmarkCard(key);
  const amount = Number(card?.querySelector("[data-egypt-price]")?.dataset.egyptPrice);
  return Number.isFinite(amount) ? { amount, currency: "EGP" } : null;
}

function getTicketCostEGP(key) {
  const price = getTicketPrice(key);
  if (!price) return null;
  const currency = currencies.find(item => item.code === price.currency);
  if (!currency) throw new Error(`Missing exchange rate for ${price.currency}`);
  return price.amount / currency.rate;
}

function formatCurrencyAmount(amount, currencyCode) {
  const locale = localeTags[document.documentElement.lang] || "en";
  const digits = amount >= 100 ? 0 : amount >= 10 ? 1 : 2;
  return `${amount.toLocaleString(locale, { maximumFractionDigits: digits })} ${currencyCode}`;
}

function replaceTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
}

function renderMoodRecommendations() {
  const results = document.getElementById("moodResults");
  if (!results) return;
  results.replaceChildren();
  const prompt = lastMoodPrompt || document.getElementById("moodPrompt").value.trim();
  if (!activeMood && !prompt) {
    document.getElementById("moodWelcome").textContent = "";
    return;
  }

  const inferredMoods = activeMood ? [activeMood] : inferMoodsFromPrompt(prompt);
  const usedFallback = inferredMoods.length === 0;
  const targetMoods = usedFallback ? ["culture"] : inferredMoods;
  const ranked = [...document.querySelectorAll(".landmark-card")]
    .map(card => {
      const key = card.dataset.landmark;
      const moods = landmarkFeatures[key]?.moods || [];
      const cost = getTicketCostEGP(key);
      const matchedMoods = targetMoods.filter(mood => moods.includes(mood)).length;
      return { card, key, moods, cost, matchedMoods };
    })
    .filter(item => item.matchedMoods > 0)
    .sort((a, b) => {
      if (a.matchedMoods !== b.matchedMoods) return b.matchedMoods - a.matchedMoods;
      if (targetMoods.includes("budget") && a.cost !== b.cost) return (a.cost ?? Infinity) - (b.cost ?? Infinity);
      return (a.cost ?? Infinity) - (b.cost ?? Infinity);
    })
    .slice(0, 3);

  if (!ranked.length) {
    document.getElementById("moodWelcome").textContent = "";
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "mood-no-results";
    emptyMessage.textContent = featureTranslation("moodNoResults");
    results.appendChild(emptyMessage);
    return;
  }

  const moodLabel = featureTranslation(`mood${targetMoods[0][0].toUpperCase()}${targetMoods[0].slice(1)}`);
  const welcomeKey = activeMood ? "moodWelcomeSelected" : usedFallback ? "moodFallback" : "moodWelcomePrompt";
  document.getElementById("moodWelcome").textContent = activeMood
    ? replaceTemplate(featureTranslation(welcomeKey), { mood: moodLabel })
    : featureTranslation(welcomeKey);

  ranked.forEach(({ card, key, cost }) => {
    const result = document.createElement("article");
    result.className = "mood-result-card";
    const title = document.createElement("h3");
    title.textContent = getLandmarkTitle(card);
    const description = document.createElement("p");
    description.textContent = card.querySelector(".card-description")?.textContent || "";
    const meta = document.createElement("div");
    meta.className = "mood-result-meta";
    const country = document.createElement("span");
    const countryInfo = worldCountries.find(item => item.id === card.dataset.country);
    country.textContent = countryInfo ? localizedWorldText(countryInfo.name) : "";
    const price = document.createElement("span");
    const ticketPrice = getTicketPrice(key);
    price.textContent = cost === 0
      ? featureTranslation("calculatorFree")
      : cost === null
        ? featureTranslation("calculatorDisclaimer")
        : formatLocalPrice(ticketPrice.amount, ticketPrice.currency);
    meta.append(country, price);
    const button = document.createElement("button");
    button.className = "mood-result-action mood-view-button";
    button.type = "button";
    button.dataset.landmark = key;
    button.textContent = featureTranslation("moodView");
    result.append(title, description, meta, button);
    results.appendChild(result);
  });
}

const scaleReferences = window.WORLD_GUIDE_ADDITIONAL_DATA.scaleReferenceObjects;
if (!Array.isArray(scaleReferences) || scaleReferences.length !== 50) {
  throw new Error("The scale visualizer requires exactly 50 reference objects.");
}
let activeScaleReference = "human";
let activeExperienceLandmark = "";
let activeNightView = false;
let povIsMuted = true;
let dayImageSource = "";
const weatherCache = new Map();
let localTimeTimer = null;
let storyTimer = null;
let activeStorySlides = [];
let activeStoryIndex = 0;
let selectedQuizAnswers = {};

function localizedExperience(value) {
  const lang = document.documentElement.lang || "ar";
  if (typeof value === "string") return value;
  return value?.[lang] || translationUnavailableText[lang] || "";
}

function formatExperienceNumber(value, digits = 1) {
  const locale = localeTags[document.documentElement.lang] || "en";
  return Number(value).toLocaleString(locale, { maximumFractionDigits: digits });
}

function renderScaleReferences() {
  const container = document.getElementById("scaleReferences");
  const search = document.getElementById("scaleSearch");
  const clearButton = document.getElementById("scaleSearchClear");
  const emptyMessage = document.getElementById("scaleReferenceEmpty");
  const query = normalizePrompt(search.value.trim());
  const filteredReferences = scaleReferences.filter(reference => {
    const searchableText = [
      reference.id,
      reference.ar,
      reference.en,
      ...Object.values(reference.names),
      ...Object.values(reference.category)
    ].join(" ");
    return normalizePrompt(searchableText).includes(query);
  });
  container.replaceChildren();
  clearButton.hidden = !search.value;
  emptyMessage.hidden = filteredReferences.length > 0;
  filteredReferences.forEach(reference => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `scale-reference${reference.id === activeScaleReference ? " active" : ""}`;
    button.dataset.reference = reference.id;
    button.setAttribute("aria-pressed", String(reference.id === activeScaleReference));
    const lang = document.documentElement.lang || "en";
    const name = document.createElement("span");
    name.textContent = reference.names[lang] || reference.en;
    const category = document.createElement("small");
    category.textContent = reference.category[lang] || reference.category.en;
    button.append(name, category);
    container.appendChild(button);
  });
}

function getScaleReferenceName(reference) {
  const lang = document.documentElement.lang || "en";
  return reference.names[lang] || reference.en;
}

function getScaleReferenceMeasurement(reference) {
  return Number.isFinite(reference.lengthMeters)
    ? reference.lengthMeters
    : reference.heightMeters;
}

function renderScaleComparison(key, title) {
  const experience = landmarkExperiences[key];
  const dimensions = experience?.dimensions;
  const chart = document.getElementById("scaleChart");
  const comparison = document.getElementById("scaleComparison");
  chart.replaceChildren();
  const reference = scaleReferences.find(item => item.id === activeScaleReference) || scaleReferences[0];
  const referenceMeters = getScaleReferenceMeasurement(reference);
  if (!dimensions || !Number.isFinite(dimensions.heightMeters) || dimensions.heightMeters <= 0) {
    comparison.textContent = featureTranslation("scaleDataUnavailable");
    return;
  }

  const height = dimensions.heightMeters;
  const referenceName = getScaleReferenceName(reference);
  const maxHeight = Math.max(height, referenceMeters);
  const renderBar = (name, meters, isReference) => {
    const column = document.createElement("div");
    column.className = `scale-column${isReference ? " reference" : ""}`;
    const track = document.createElement("div");
    track.className = "scale-bar-track";
    const bar = document.createElement("div");
    bar.className = "scale-bar";
    bar.style.setProperty("--bar-height", `${Math.max(6, meters / maxHeight * 240)}px`);
    track.appendChild(bar);
    const label = document.createElement("strong");
    label.textContent = name;
    const metrics = document.createElement("span");
    const feet = meters * 3.28084;
    const width = isReference || !dimensions.widthMeters
      ? ""
      : ` · ${featureTranslation("scaleWidth")}: ${dimensions.estimated ? "≈ " : ""}${formatExperienceNumber(dimensions.widthMeters)} m`;
    metrics.className = "scale-metrics";
    const isLength = isReference && Number.isFinite(reference.lengthMeters);
    const measurementLabel = featureTranslation(isLength ? "scaleLength" : "scaleHeight");
    const approximate = isReference ? reference.estimated : dimensions.estimated;
    const estimateMark = approximate ? "≈ " : "";
    metrics.textContent = `${measurementLabel}: ${estimateMark}${formatExperienceNumber(meters)} m · ${estimateMark}${formatExperienceNumber(feet)} ${featureTranslation("scaleFeet")}${width}`;
    column.append(track, label, metrics);
    chart.appendChild(column);
  };
  renderBar(title, height, false);
  renderBar(referenceName, referenceMeters, true);

  const ratio = height / referenceMeters;
  const approximateRatio = dimensions.estimated || reference.estimated;
  const ratioText = `${approximateRatio ? "≈ " : ""}${formatExperienceNumber(ratio, 2)}`;
  comparison.textContent = replaceTemplate(featureTranslation(ratio >= 1 ? "scaleGreaterThan" : "scaleFractionOf"), {
      landmark: title,
      reference: referenceName,
      ratio: ratioText
    });
  document.getElementById("scaleFootnote").textContent = dimensions.estimated
    || reference.estimated
    ? featureTranslation("scaleApproximate")
    : "";
}

function renderPopCulture(experience) {
  const list = document.getElementById("popCultureList");
  list.replaceChildren();
  const items = Array.isArray(experience?.popCulture) ? experience.popCulture : [];
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "pop-culture-empty";
    empty.textContent = featureTranslation("popCultureEmpty");
    list.appendChild(empty);
    return;
  }
  const types = {
    movie: ["🎬", "popCultureMovie"],
    game: ["🎮", "popCultureGame"],
    anime: ["🎞️", "popCultureAnime"]
  };
  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "pop-culture-item";
    const header = document.createElement("header");
    const [icon, labelKey] = types[item.type] || types.movie;
    const kind = document.createElement("span");
    kind.textContent = `${icon} ${featureTranslation(labelKey)}`;
    const year = document.createElement("span");
    year.textContent = Number.isFinite(item.year) ? String(item.year) : "";
    header.append(kind, year);
    const title = document.createElement("strong");
    title.textContent = localizedExperience(item.title);
    const note = document.createElement("p");
    note.textContent = localizedExperience(item.note);
    card.append(header, title, note);
    list.appendChild(card);
  });
}

function renderPovWalk(experience, title, city) {
  const player = document.getElementById("povPlayer");
  const soundButton = document.getElementById("povSoundToggle");
  const fullscreenButton = document.getElementById("povFullscreen");
  const youtubeLink = document.getElementById("povYoutubeLink");
  const pov = experience?.povWalk;
  const videoId = typeof pov?.youtubeId === "string" && /^[A-Za-z0-9_-]{11}$/.test(pov.youtubeId)
    ? pov.youtubeId
    : "";
  player.replaceChildren();
  soundButton.disabled = !videoId;
  fullscreenButton.disabled = !videoId;
  povIsMuted = true;
  soundButton.textContent = featureTranslation("povSound");
  if (videoId) {
    const startSeconds = Number.isFinite(pov.startSeconds) ? Math.max(0, Math.floor(pov.startSeconds)) : 0;
    const parameters = new URLSearchParams({
      start: String(startSeconds),
      autoplay: "1",
      mute: "1",
      controls: "0",
      loop: "1",
      playlist: videoId,
      modestbranding: "1",
      rel: "0",
      enablejsapi: "1"
    });
    if (location.origin !== "null") parameters.set("origin", location.origin);
    const frame = document.createElement("iframe");
    frame.id = "povVideoFrame";
    frame.src = `https://www.youtube.com/embed/${videoId}?${parameters.toString()}`;
    frame.title = `${title} — ${featureTranslation("povTitle")}`;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    player.appendChild(frame);
    youtubeLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
  } else {
    const placeholder = document.createElement("p");
    placeholder.className = "pov-placeholder";
    placeholder.textContent = featureTranslation("povUnavailable");
    player.appendChild(placeholder);
    const query = `${title} ${city} walking tour POV`;
    youtubeLink.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  }
}

function updateDayNightView() {
  const frame = document.getElementById("infoModalImageFrame");
  const image = document.getElementById("infoModalImage");
  const button = document.getElementById("dayNightToggle");
  const label = document.getElementById("dayNightToggleLabel");
  const copy = document.getElementById("nightViewCopy");
  const experience = landmarkExperiences[activeExperienceLandmark];
  const nightView = experience?.nightView;
  activeNightView = !activeNightView;
  frame.classList.add("is-transitioning");
  if (activeNightView) {
    if (nightView?.image) {
      image.src = nightView.image;
      frame.classList.remove("night-filter");
    } else {
      image.src = dayImageSource;
      frame.classList.add("night-filter");
    }
    document.getElementById("nightViewDescription").textContent = localizedExperience(nightView?.description);
    document.getElementById("nightViewActivity").textContent = localizedExperience(nightView?.nightActivity);
    copy.hidden = false;
    label.textContent = featureTranslation("nightViewLabel");
    button.querySelector("[aria-hidden='true']").textContent = "🌙";
  } else {
    image.src = dayImageSource;
    frame.classList.remove("night-filter");
    copy.hidden = true;
    label.textContent = featureTranslation("dayViewLabel");
    button.querySelector("[aria-hidden='true']").textContent = "☀️";
  }
  button.setAttribute("aria-pressed", String(activeNightView));
  window.setTimeout(() => frame.classList.remove("is-transitioning"), 180);
}

function renderVibeTrack(experience, title, city) {
  const track = experience?.vibeTrack || {};
  const trackTitle = localizedExperience(track.title) || `${city} travel music`;
  const artist = localizedExperience(track.artist);
  const mood = localizedExperience(track.mood);
  document.getElementById("vibeTrackTitle").textContent = trackTitle;
  document.getElementById("vibeTrackArtist").textContent = artist;
  document.getElementById("vibeTrackMood").textContent = mood;
  const query = `${trackTitle} ${artist} ${title}`.trim();
  document.getElementById("vibeYoutubeMusic").href = `https://music.youtube.com/search?q=${encodeURIComponent(query)}`;
  document.getElementById("vibeSpotify").href = `https://open.spotify.com/search/${encodeURIComponent(query)}`;
}

function renderLocalTravelGuides(experience) {
  const section = document.getElementById("travelInsights");
  const hasGuidance = Array.isArray(experience?.personalityTags) && experience.personalityTags.length > 0;
  section.hidden = !hasGuidance;
  document.getElementById("storyLaunchButton").hidden = !Array.isArray(experience?.quickStories) || !experience.quickStories.length;
  if (!hasGuidance) {
    if (localTimeTimer) window.clearInterval(localTimeTimer);
    localTimeTimer = null;
    return;
  }

  const companionModes = document.querySelectorAll("[data-companion-mode]");
  const defaultMode = "solo";
  companionModes.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.companionMode === defaultMode)));
  document.getElementById("companionAdvice").textContent = localizedExperience(experience.companionAdvice?.[defaultMode]);

  const timeline = document.getElementById("evolutionTimeline");
  timeline.replaceChildren();
  (experience.evolutionTimeline || []).forEach(stage => {
    const item = document.createElement("li");
    const heading = document.createElement("strong");
    heading.textContent = `${localizedExperience(stage.era)} · ${stage.year}`;
    const description = document.createElement("span");
    description.textContent = localizedExperience(stage.event);
    item.append(heading, description);
    timeline.appendChild(item);
  });

  const culture = experience.cultureShock || {};
  document.getElementById("cultureDailySchedule").textContent =
    `${featureTranslation("dailyScheduleLabel")}: ${localizedExperience(culture.dailySchedule)}`;
  document.getElementById("cultureSocialStyle").textContent =
    `${featureTranslation("socialStyleLabel")}: ${localizedExperience(culture.socialStyle)}`;
  document.getElementById("cultureBiggestSurprise").textContent =
    `${featureTranslation("surpriseLabel")}: ${localizedExperience(culture.biggestSurprise)}`;
  document.getElementById("localBenchmark").textContent = localizedExperience(experience.localBenchmark);

  const souvenirs = experience.souvenirGuide || {};
  document.getElementById("souvenirItem").textContent =
    `${featureTranslation("souvenirItemLabel")}: ${localizedExperience(souvenirs.item)}`;
  document.getElementById("souvenirAuthenticity").textContent =
    `${featureTranslation("souvenirAuthenticityLabel")}: ${localizedExperience(souvenirs.howToSpotReal)}`;
  document.getElementById("souvenirPrice").textContent =
    `${featureTranslation("souvenirPriceLabel")}: ${localizedExperience(souvenirs.fairPriceUsd)}`;

  const fees = experience.tippingAndFees || {};
  document.getElementById("tippingRule").textContent =
    `${featureTranslation("tippingRuleLabel")}: ${localizedExperience(fees.tippingRule)}`;
  document.getElementById("hiddenTaxNote").textContent =
    `${featureTranslation("tipPercentageLabel")}: ${localizedExperience(fees.tipPercentage)}. ${featureTranslation("hiddenTaxLabel")}: ${localizedExperience(fees.hiddenTaxNote)}`;

  const connectivity = experience.connectivity || {};
  document.getElementById("wifiAvailability").textContent =
    `${featureTranslation("wifiLabel")}: ${localizedExperience(connectivity.wifiAvailability)}`;
  document.getElementById("connectivityOption").textContent =
    `${featureTranslation("connectivityOptionLabel")}: ${localizedExperience(connectivity.bestOption)}`;
  document.getElementById("connectivityRating").textContent =
    replaceTemplate(featureTranslation("connectivityRating"), { rating: connectivity.speedRating || 1 });

  const alertList = document.getElementById("fineAlerts");
  alertList.replaceChildren();
  (experience.fineAlerts || []).forEach(alert => {
    const item = document.createElement("li");
    item.append(document.createTextNode(localizedExperience(alert.rule)));
    const penalty = document.createElement("span");
    penalty.textContent = `${featureTranslation("penaltyLabel")}: ${localizedExperience(alert.penalty)}`;
    item.appendChild(penalty);
    alertList.appendChild(item);
  });
  document.getElementById("fineSiteNote").textContent =
    `${localizedExperience(experience.fineSiteNote)} ${featureTranslation("fineSiteNote")}`;

  const phrases = document.getElementById("localPhrases");
  phrases.replaceChildren();
  (experience.localPhrases || []).forEach((phrase, index) => {
    const card = document.createElement("article");
    card.className = "local-phrase-card";
    const local = document.createElement("strong");
    local.textContent = phrase.local;
    const pronunciation = document.createElement("small");
    pronunciation.textContent = phrase.pronunciation;
    const meaning = document.createElement("span");
    meaning.textContent = `${featureTranslation("phraseMeaningLabel")}: ${localizedExperience(phrase.meaning)}`;
    const copy = document.createElement("button");
    copy.type = "button";
    copy.dataset.copyPhrase = String(index);
    copy.textContent = featureTranslation("copyPhrase");
    card.append(local, pronunciation, meaning, copy);
    phrases.appendChild(card);
  });

  if (localTimeTimer) window.clearInterval(localTimeTimer);
  renderDestinationLocalTime(experience);
  if (experience.timeZone) {
    localTimeTimer = window.setInterval(() => {
      if (activeExperienceLandmark) renderDestinationLocalTime(experience);
    }, 60_000);
  }
}

function getTimeZoneOffsetHours(timeZone, date) {
  const zoneLabel = new Intl.DateTimeFormat("en", { timeZone, timeZoneName: "longOffset" })
    .formatToParts(date).find(part => part.type === "timeZoneName")?.value || "GMT+00:00";
  const match = zoneLabel.match(/GMT([+-])(\d{2}):(\d{2})/);
  if (!match) return 0;
  const hours = Number(match[2]) + Number(match[3]) / 60;
  return match[1] === "-" ? -hours : hours;
}

function renderDestinationLocalTime(experience) {
  const now = new Date();
  const timeZone = experience.timeZone;
  if (!timeZone) return;
  const locale = localeTags[document.documentElement.lang] || "en";
  const city = experience.city?.[document.documentElement.lang] || experience.city?.en || "";
  const time = new Intl.DateTimeFormat(locale, {
    timeZone,
    hour: "numeric",
    minute: "2-digit"
  }).format(now);
  const destinationOffset = getTimeZoneOffsetHours(timeZone, now);
  const deviceOffset = -now.getTimezoneOffset() / 60;
  const difference = destinationOffset - deviceOffset;
  const direction = difference === 0
    ? featureTranslation("sameTime")
    : featureTranslation(difference > 0 ? "hoursAhead" : "hoursBehind");
  document.getElementById("localTimeNow").textContent = [
    replaceTemplate(featureTranslation("localTimeTemplate"), { city, time }),
    replaceTemplate(featureTranslation("timeDifferenceTemplate"), {
      difference: formatExperienceNumber(Math.abs(difference), 1),
      direction
    })
  ].join(" ");
  const absDifference = Math.abs(difference);
  const adviceKey = absDifference < 3 ? "jetLagSmall" : absDifference < 6 ? "jetLagModerate" : "jetLagLarge";
  document.getElementById("jetLagAdvice").textContent = featureTranslation(adviceKey);
}

function renderMonthlyWeatherComparison(temperature, experience) {
  const result = document.getElementById("monthlyWeatherCompare");
  const monthlyAverage = experience?.monthlyAvgTemps?.[new Date().getMonth()];
  if (!Number.isFinite(monthlyAverage)) {
    result.textContent = "";
    return;
  }
  const difference = temperature - monthlyAverage;
  const copyKey = Math.abs(difference) < 1 ? "weatherNearNormal" : difference > 0 ? "weatherWarmer" : "weatherColder";
  result.textContent = `${replaceTemplate(featureTranslation(copyKey), {
    delta: formatExperienceNumber(Math.abs(difference), 1)
  })} ${localizedExperience(experience.monthlyAvgTempsNote)}`;
}

function renderStorySlide() {
  const story = activeStorySlides[activeStoryIndex];
  if (!story) {
    closeStoryViewer();
    return;
  }
  const progress = document.getElementById("storyProgress");
  progress.replaceChildren();
  activeStorySlides.forEach((item, index) => {
    const segment = document.createElement("span");
    if (index < activeStoryIndex) segment.classList.add("done");
    if (index === activeStoryIndex) segment.classList.add("current");
    segment.appendChild(document.createElement("i"));
    progress.appendChild(segment);
  });
  const card = getLandmarkCard(activeExperienceLandmark);
  document.getElementById("storyViewerTitle").textContent = card ? getLandmarkTitle(card) : "";
  document.getElementById("storyHighlight").textContent = localizedExperience(story.highlight);
  document.getElementById("storyText").textContent = localizedExperience(story.text);
  if (storyTimer) window.clearTimeout(storyTimer);
  storyTimer = window.setTimeout(() => {
    activeStoryIndex += 1;
    renderStorySlide();
  }, 10_000);
}

function openStoryViewer() {
  const experience = landmarkExperiences[activeExperienceLandmark];
  if (!Array.isArray(experience?.quickStories) || !experience.quickStories.length) return;
  activeStorySlides = experience.quickStories;
  activeStoryIndex = 0;
  const viewer = document.getElementById("storyViewer");
  viewer.hidden = false;
  viewer.setAttribute("aria-hidden", "false");
  renderStorySlide();
}

function closeStoryViewer() {
  if (storyTimer) window.clearTimeout(storyTimer);
  storyTimer = null;
  const viewer = document.getElementById("storyViewer");
  viewer.hidden = true;
  viewer.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".info-modal.open, .feature-overlay.open")) document.body.style.overflow = "";
}

function moveStory(direction) {
  const nextIndex = activeStoryIndex + direction;
  if (nextIndex < 0) {
    activeStoryIndex = 0;
    renderStorySlide();
    return;
  }
  if (nextIndex >= activeStorySlides.length) {
    closeStoryViewer();
    return;
  }
  activeStoryIndex = nextIndex;
  renderStorySlide();
}

function getQuizTagLabel(tag) {
  const labels = {
    "early-start": "quizTagEarly", nightlife: "quizTagNight", planned: "quizTagPlanned",
    spontaneous: "quizTagSpontaneous", calm: "quizTagCalm", vibrant: "quizTagVibrant",
    history: "quizTagHistory", food: "quizTagFood", nature: "quizTagNature", sea: "quizTagSea"
  };
  return featureTranslation(labels[tag] || "quizTagHistory");
}

function renderPersonalityQuizResult() {
  const status = document.getElementById("quizStatus");
  if (Object.keys(selectedQuizAnswers).length !== 4) {
    status.textContent = featureTranslation("quizAnswerAll");
    return;
  }
  const preferences = Object.values(selectedQuizAnswers);
  const ranked = Object.entries(landmarkExperiences)
    .filter(([, experience]) => Array.isArray(experience.personalityTags) && experience.personalityTags.length)
    .map(([id, experience]) => {
      const matches = preferences.filter(tag => experience.personalityTags.includes(tag));
      return { id, experience, matches };
    })
    .sort((a, b) => b.matches.length - a.matches.length || a.id.localeCompare(b.id));
  const best = ranked[0];
  const card = getLandmarkCard(best?.id);
  if (!best || !card) {
    status.textContent = featureTranslation("quizNoMatch");
    return;
  }
  const percent = Math.round(best.matches.length / preferences.length * 100);
  document.getElementById("quizMatchTitle").textContent = getLandmarkTitle(card);
  document.getElementById("quizMatchPercent").textContent =
    replaceTemplate(featureTranslation("quizMatchPercent"), { percent });
  const matchedLabels = best.matches.slice(0, 3).map(getQuizTagLabel);
  const reasonTags = matchedLabels.length
    ? matchedLabels.join(document.documentElement.lang === "ar" ? "، " : ", ")
    : featureTranslation("quizTagHistory");
  document.getElementById("quizMatchReason").textContent = replaceTemplate(
    best.matches.length ? featureTranslation("quizMatchReason") : featureTranslation("quizNoMatch"),
    { count: best.matches.length, tags: reasonTags }
  );
  document.getElementById("quizResult").hidden = false;
  document.getElementById("quizMatchOpen").dataset.landmark = best.id;
  status.textContent = "";
}

function resetPersonalityQuiz() {
  selectedQuizAnswers = {};
  document.querySelectorAll(".quiz-question button").forEach(button => button.setAttribute("aria-pressed", "false"));
  document.getElementById("quizStatus").textContent = "";
  document.getElementById("quizResult").hidden = true;
}

function renderLandmarkExperiencePanels(key, title, card) {
  activeExperienceLandmark = key;
  activeNightView = false;
  const experience = landmarkExperiences[key] || {};
  const worldLandmark = worldLandmarks.find(item => item.id === key);
  const city = experience.city?.en || worldLandmark?.city?.en || card.querySelector("[data-location]")?.textContent || "";
  const sourceImage = document.getElementById("infoModalImage").src || card.querySelector(".card-image img")?.src || "";
  dayImageSource = sourceImage;
  const frame = document.getElementById("infoModalImageFrame");
  frame.classList.remove("night-filter", "is-transitioning");
  document.getElementById("infoModalImage").src = sourceImage;
  document.getElementById("nightViewCopy").hidden = true;
  const toggle = document.getElementById("dayNightToggle");
  toggle.setAttribute("aria-label", featureTranslation("dayNightTransition"));
  toggle.setAttribute("aria-pressed", "false");
  toggle.querySelector("[aria-hidden='true']").textContent = "☀️";
  document.getElementById("dayNightToggleLabel").textContent = featureTranslation("dayViewLabel");

  renderScaleReferences();
  renderScaleComparison(key, title);
  renderPovWalk(experience, title, city);
  renderPopCulture(experience);
  renderVibeTrack(experience, title, city);
  renderLocalTravelGuides(experience);
  loadDestinationWeather(key, card, experience);
}

function getDestinationLocation(key, card, experience) {
  const landmark = worldLandmarks.find(item => item.id === key);
  const country = worldCountries.find(item => item.id === (landmark?.country || card.dataset.country));
  return {
    city: experience.city?.en || landmark?.city?.en || card.querySelector("[data-location]")?.textContent || "",
    country: country?.name?.en || ""
  };
}

function renderWeatherAdvice(temperature) {
  let iconKey;
  let adviceKey;
  if (temperature < 10) {
    iconKey = "weatherIconCold";
    adviceKey = "wearCold";
  } else if (temperature <= 18) {
    iconKey = "weatherIconCool";
    adviceKey = "wearCool";
  } else if (temperature <= 27) {
    iconKey = "weatherIconMild";
    adviceKey = "wearMild";
  } else {
    iconKey = "weatherIconHot";
    adviceKey = "wearHot";
  }
  const advice = document.getElementById("weatherAdvice");
  advice.replaceChildren();
  const icon = document.createElement("span");
  icon.className = "weather-advice-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = featureTranslation(iconKey);
  const text = document.createElement("span");
  text.textContent = featureTranslation(adviceKey);
  advice.classList.add("weather-advice");
  advice.append(icon, text);
}

async function loadDestinationWeather(key, card, experience) {
  const status = document.getElementById("weatherStatus");
  const advice = document.getElementById("weatherAdvice");
  status.textContent = featureTranslation("weatherLoading");
  advice.replaceChildren();
  advice.classList.remove("weather-advice");
  document.getElementById("monthlyWeatherCompare").textContent = "";
  if (weatherCache.has(key)) {
    const cached = weatherCache.get(key);
    if (Date.now() - cached.fetchedAt < 15 * 60 * 1000) {
      status.textContent = replaceTemplate(featureTranslation("weatherCurrent"), {
        temperature: formatExperienceNumber(cached.temperature)
      });
      renderWeatherAdvice(cached.temperature);
      renderMonthlyWeatherComparison(cached.temperature, experience);
      return;
    }
  }

  const { city, country } = getDestinationLocation(key, card, experience);
  try {
    const geocodingUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
    geocodingUrl.search = new URLSearchParams({
      name: city,
      count: "10",
      language: "en",
      format: "json"
    }).toString();
    const geocodingResponse = await fetch(geocodingUrl);
    if (!geocodingResponse.ok) throw new Error(`Weather geocoding returned ${geocodingResponse.status}.`);
    const geocodingData = await geocodingResponse.json();
    const location = geocodingData.results?.find(item =>
      !country || item.country?.toLocaleLowerCase() === country.toLocaleLowerCase()
    ) || geocodingData.results?.[0];
    if (!location) throw new Error(`No weather location found for ${city}.`);

    const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
    forecastUrl.search = new URLSearchParams({
      latitude: String(location.latitude),
      longitude: String(location.longitude),
      current: "temperature_2m",
      timezone: "auto"
    }).toString();
    const forecastResponse = await fetch(forecastUrl);
    if (!forecastResponse.ok) throw new Error(`Weather forecast returned ${forecastResponse.status}.`);
    const forecast = await forecastResponse.json();
    const temperature = Number(forecast.current?.temperature_2m);
    if (!Number.isFinite(temperature)) throw new Error(`No current temperature available for ${city}.`);
    weatherCache.set(key, { temperature, fetchedAt: Date.now() });
    if (activeExperienceLandmark !== key) return;
    status.textContent = replaceTemplate(featureTranslation("weatherCurrent"), {
      temperature: formatExperienceNumber(temperature)
    });
    renderWeatherAdvice(temperature);
    renderMonthlyWeatherComparison(temperature, experience);
  } catch (error) {
    console.warn(`Could not load current weather for landmark "${key}".`, error);
    if (activeExperienceLandmark !== key) return;
    status.textContent = featureTranslation("weatherUnavailable");
  }
}

function togglePovSound() {
  const frame = document.getElementById("povVideoFrame");
  if (!frame?.contentWindow) return;
  const command = povIsMuted ? "unMute" : "mute";
  frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: command, args: [] }), "https://www.youtube.com");
  povIsMuted = !povIsMuted;
  document.getElementById("povSoundToggle").textContent = featureTranslation(povIsMuted ? "povSound" : "povMute");
}

async function requestPovFullscreen() {
  const player = document.getElementById("povPlayer");
  if (typeof player.requestFullscreen !== "function") return;
  try {
    await player.requestFullscreen();
  } catch (error) {
    console.warn("Could not enter full-screen video mode.", error);
  }
}

document.getElementById("scaleReferences").addEventListener("click", event => {
  const button = event.target.closest("[data-reference]");
  if (!button) return;
  activeScaleReference = button.dataset.reference;
  renderScaleReferences();
  const card = getLandmarkCard(activeExperienceLandmark);
  if (card) renderScaleComparison(activeExperienceLandmark, getLandmarkTitle(card));
});
document.getElementById("scaleSearch").addEventListener("input", renderScaleReferences);
document.getElementById("scaleSearchClear").addEventListener("click", () => {
  const search = document.getElementById("scaleSearch");
  search.value = "";
  renderScaleReferences();
  search.focus();
});
document.getElementById("dayNightToggle").addEventListener("click", updateDayNightView);
document.getElementById("povSoundToggle").addEventListener("click", togglePovSound);
document.getElementById("povFullscreen").addEventListener("click", requestPovFullscreen);

function updateDetailFeatures(key, title, card) {
  const banner = document.getElementById("dupeBanner");
  const alternativeButton = document.getElementById("dupeButton");
  const alternativeMessage = document.getElementById("dupeMessage");
  const alternative = landmarkFeatures[key]?.cheaperAlternative;
  const alternativeCard = alternative ? getLandmarkCard(alternative.id) : null;
  banner.hidden = !alternative || !alternativeCard;
  alternativeButton.dataset.landmark = "";
  if (!banner.hidden) {
    const alternativeTitle = getLandmarkTitle(alternativeCard);
    alternativeMessage.textContent = replaceTemplate(featureTranslation("dupeMessage"), {
      percent: alternative.savingPercent,
      alternative: alternativeTitle,
      landmark: title
    });
    alternativeButton.textContent = featureTranslation("dupeButton");
    alternativeButton.dataset.landmark = alternative.id;
  }
  document.getElementById("monthlySalary").dataset.landmark = key;
  updateWorkDaysCalculator();
  renderLandmarkExperiencePanels(key, title, card);
}

function updateWorkDaysCalculator() {
  const result = document.getElementById("workDaysResult");
  const salary = Number(document.getElementById("monthlySalary").value);
  if (!document.getElementById("monthlySalary").value.trim()) {
    result.textContent = featureTranslation("calculatorPrompt");
    return;
  }
  if (!Number.isFinite(salary) || salary <= 0) {
    result.textContent = featureTranslation("calculatorInvalid");
    return;
  }

  const key = document.getElementById("monthlySalary").dataset.landmark;
  const price = getTicketPrice(key);
  const costEGP = getTicketCostEGP(key);
  const salaryCurrency = currencies.find(item => item.code === document.getElementById("salaryCurrency").value);
  if (!price || costEGP === null || !salaryCurrency) {
    result.textContent = featureTranslation("calculatorDisclaimer");
    return;
  }
  const visitCost = costEGP * salaryCurrency.rate;
  const workDays = visitCost === 0 ? 0 : Math.ceil(visitCost / (salary / 22));
  const savingsMonths = visitCost === 0 ? 0 : Math.ceil(visitCost / (salary * 0.2));
  const costLabel = visitCost === 0
    ? featureTranslation("calculatorFree")
    : formatCurrencyAmount(visitCost, salaryCurrency.code);
  result.textContent = replaceTemplate(featureTranslation("calculatorResult"), {
    cost: costLabel,
    days: workDays,
    months: savingsMonths
  });
}

document.querySelectorAll(".mood-option").forEach(button => {
  button.addEventListener("click", () => {
    activeMood = button.dataset.mood;
    lastMoodPrompt = "";
    document.getElementById("moodPrompt").value = "";
    document.querySelectorAll(".mood-option").forEach(option => {
      option.classList.toggle("active", option === button);
    });
    renderMoodRecommendations();
  });
});

document.getElementById("moodPromptForm").addEventListener("submit", event => {
  event.preventDefault();
  const prompt = document.getElementById("moodPrompt").value.trim();
  if (!prompt) return;
  activeMood = null;
  lastMoodPrompt = prompt;
  document.querySelectorAll(".mood-option").forEach(option => option.classList.remove("active"));
  // Future Gemini integration belongs behind a server-side function; never expose API keys in the browser.
  renderMoodRecommendations();
});
document.getElementById("moodPrompt").addEventListener("input", () => {
  if (!activeMood) lastMoodPrompt = "";
});

document.getElementById("monthlySalary").addEventListener("input", updateWorkDaysCalculator);
document.getElementById("salaryCurrency").addEventListener("change", updateWorkDaysCalculator);
document.getElementById("dupeButton").addEventListener("click", event => {
  const card = getLandmarkCard(event.currentTarget.dataset.landmark);
  if (card) openInfoModal(card);
});
document.getElementById("personalityQuizOpen").addEventListener("click", () => {
  resetPersonalityQuiz();
  openFeatureOverlay(personalityQuizOverlay);
});
document.querySelectorAll(".quiz-question").forEach(question => {
  question.addEventListener("click", event => {
    const button = event.target.closest("[data-quiz-tag]");
    if (!button) return;
    selectedQuizAnswers[question.dataset.question] = button.dataset.quizTag;
    question.querySelectorAll("[data-quiz-tag]").forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    document.getElementById("quizStatus").textContent = "";
  });
});
document.getElementById("personalityQuizForm").addEventListener("submit", event => {
  event.preventDefault();
  renderPersonalityQuizResult();
});
document.getElementById("quizMatchOpen").addEventListener("click", event => {
  const card = getLandmarkCard(event.currentTarget.dataset.landmark);
  closeFeatureOverlay(personalityQuizOverlay);
  if (card) openInfoModal(card);
});
document.getElementById("travelInsights").addEventListener("click", event => {
  const button = event.target.closest("[data-companion-mode]");
  if (!button) return;
  const experience = landmarkExperiences[activeExperienceLandmark];
  const mode = button.dataset.companionMode;
  document.querySelectorAll("[data-companion-mode]").forEach(option => {
    option.setAttribute("aria-pressed", String(option === button));
  });
  document.getElementById("companionAdvice").textContent =
    localizedExperience(experience?.companionAdvice?.[mode]);
});
document.getElementById("travelInsights").addEventListener("click", async event => {
  const button = event.target.closest("[data-copy-phrase]");
  if (!button) return;
  const phrase = landmarkExperiences[activeExperienceLandmark]?.localPhrases?.[Number(button.dataset.copyPhrase)];
  const status = document.getElementById("copyPhraseStatus");
  if (!phrase?.local) {
    status.textContent = featureTranslation("phraseCopyFailed");
    return;
  }
  try {
    await navigator.clipboard.writeText(phrase.local);
    status.textContent = featureTranslation("phraseCopied");
  } catch (error) {
    console.warn("Could not copy the local phrase to the clipboard.", error);
    status.textContent = featureTranslation("phraseCopyFailed");
  }
});
document.getElementById("storyLaunchButton").addEventListener("click", openStoryViewer);
document.getElementById("storyViewerClose").addEventListener("click", closeStoryViewer);
document.getElementById("storyNext").addEventListener("click", () => moveStory(1));
document.getElementById("storyPrevious").addEventListener("click", () => moveStory(-1));
document.getElementById("storyViewer").addEventListener("click", event => {
  if (event.target.id === "storyViewer") closeStoryViewer();
});
document.addEventListener("keydown", event => {
  if (document.getElementById("storyViewer").hidden) return;
  if (event.key === "ArrowRight") moveStory(1);
  if (event.key === "ArrowLeft") moveStory(-1);
});
document.getElementById("moodResults").addEventListener("click", event => {
  const button = event.target.closest(".mood-view-button");
  if (!button) return;
  const card = getLandmarkCard(button.dataset.landmark);
  if (card) openInfoModal(card);
});

function renderInfoGallery(images, title) {
  const gallery = document.getElementById("infoModalGallery");
  gallery.replaceChildren();
  images.slice(0, 4).forEach((src, index) => {
    const link = document.createElement("a");
    link.className = "gallery-photo";
    link.href = src.includes("wikimedia.org")
      ? commonsSourceUrl(src)
      : src;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `${title} · ${featureTranslation("photoLabel")} ${index + 2}`);
    const image = document.createElement("img");
    image.src = src;
    image.alt = `${title} · ${featureTranslation("photoLabel")} ${index + 2}`;
    image.loading = "lazy";
    const credit = document.createElement("span");
    credit.textContent = src.includes("wikimedia.org")
      ? featureTranslation("photoCredit")
      : featureTranslation("openPhoto");
    link.append(image, credit);
    gallery.appendChild(link);
  });
}

const commonsImageCache = new Map();
const commonsImageRequests = new Map();
const commonsPhotoRequests = new Map();
const quizPhotoStorageKey = "worldGuideLandmarkQuizPhotos";

function isWikimediaImageUrl(source) {
  try {
    const url = new URL(source);
    return url.protocol === "https:"
      && ["thumb.wikimedia.org", "upload.wikimedia.org"].includes(url.hostname);
  } catch (error) {
    return false;
  }
}

function readQuizPhotoCache() {
  try {
    const stored = JSON.parse(localStorage.getItem(quizPhotoStorageKey) || "{}");
    if (!stored || typeof stored !== "object" || Array.isArray(stored)) return new Map();
    return new Map(Object.entries(stored).filter(([, url]) => isWikimediaImageUrl(url)));
  } catch (error) {
    console.warn("Could not read the stable landmark quiz photo cache.", error);
    return new Map();
  }
}

const quizPhotoCache = readQuizPhotoCache();

function rememberQuizPhoto(landmarkId, url) {
  if (!isWikimediaImageUrl(url)) return;
  quizPhotoCache.set(landmarkId, url);
  try {
    localStorage.setItem(quizPhotoStorageKey, JSON.stringify(Object.fromEntries(quizPhotoCache)));
  } catch (error) {
    console.warn("Could not save the stable landmark quiz photo.", error);
  }
}

function observeLandmarkCardPhotos() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const landmark = worldLandmarks.find(item => item.id === entry.target.closest(".landmark-card")?.dataset.landmark);
      const country = worldCountries.find(item => item.id === landmark?.country);
      if (!landmark || !country || landmark.images.length >= 5) return;
      loadCommonsLandmarkImages(landmark, country).then(images => {
        landmark.images = images;
        delete entry.target.dataset.fallbackApplied;
        entry.target.src = images[0];
      }).catch(() => {
        entry.target.dataset.photoLoadFailed = "true";
      });
    });
  }, { rootMargin: "180px" });

  document.querySelectorAll(".landmark-card").forEach(card => {
    const landmark = worldLandmarks.find(item => item.id === card.dataset.landmark);
    if (landmark && landmark.images.length < 5) {
      observer.observe(card.querySelector(".card-image img"));
    }
  });
}

function loadCommonsLandmarkImages(landmark, country) {
  if (commonsImageCache.has(landmark.id)) return Promise.resolve(commonsImageCache.get(landmark.id));
  if (commonsImageRequests.has(landmark.id)) return commonsImageRequests.get(landmark.id);

  const request = searchCommonsLandmarkImages(landmark, country, 5)
    .then(images => {
      if (images.length < 5) throw new Error(featureTranslation("photosLoadFailed"));
      commonsImageCache.set(landmark.id, images);
      return images;
    })
    .finally(() => commonsImageRequests.delete(landmark.id));
  commonsImageRequests.set(landmark.id, request);
  return request;
}

function loadCommonsLandmarkPhoto(landmark, country) {
  const cachedImages = commonsImageCache.get(landmark.id);
  if (cachedImages?.some(isWikimediaImageUrl)) {
    return Promise.resolve(cachedImages.find(isWikimediaImageUrl));
  }
  if (commonsPhotoRequests.has(landmark.id)) return commonsPhotoRequests.get(landmark.id);
  const searchSinglePhoto = () => searchCommonsLandmarkImages(landmark, country, 1)
    .then(images => images[0] || null);
  const pendingGallery = commonsImageRequests.get(landmark.id);
  const photoRequest = pendingGallery
    ? pendingGallery
      .then(images => images.find(isWikimediaImageUrl) || null)
      .catch(() => null)
      .then(url => url || searchSinglePhoto())
    : searchSinglePhoto();
  const request = photoRequest
    .then(url => {
      if (!url) throw new Error(featureTranslation("photosLoadFailed"));
      return url;
    })
    .finally(() => commonsPhotoRequests.delete(landmark.id));
  commonsPhotoRequests.set(landmark.id, request);
  return request;
}

async function searchCommonsLandmarkImages(landmark, country, desiredCount) {
  const landmarkName = landmark.name.en;
  const normalizedName = landmarkName.replace(/[’']/g, "").replace(/\b(?:manor|house|site|complex)\b/gi, "").trim();
  const cityName = landmark.city?.en || "";
  const relevanceTokens = normalizedName.toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(token => token.length > 2 && !["historic", "district", "national", "park", "the", "and", "for", "from", "with", "city", "town", "of", "at", "in", "on", "by"].includes(token));
  const searchTerms = [
    `${landmarkName} ${cityName} ${country.name.en}`,
    `${landmarkName} ${country.name.en}`,
    `${normalizedName} ${country.name.en}`,
    normalizedName
  ];
  const images = new Set();
  for (const term of searchTerms) {
    if (images.size >= desiredCount) break;
    const search = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrsearch: term,
      gsrnamespace: "6",
      gsrsize: "large",
      gsrlimit: "30",
      prop: "imageinfo",
      iiprop: "url",
      iiurlwidth: "1400",
      format: "json",
      origin: "*"
    });
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${search}`);
    if (!response.ok) throw new Error(`Wikimedia Commons returned ${response.status}.`);
    const result = await response.json();
    const pages = Object.values(result.query?.pages || [])
      .sort((a, b) => a.index - b.index);
    for (const page of pages) {
      const url = page.imageinfo?.[0]?.thumburl;
      const title = page.title?.replace(/^File:/i, "") || "";
      const normalizedTitle = title.toLowerCase();
      const matchingTokens = relevanceTokens.filter(token => normalizedTitle.includes(token)).length;
      const relevanceThreshold = Math.max(1, Math.ceil(relevanceTokens.length * 0.6));
      const isIllustration = /\b(?:map|maps|graphic|diagram|locator|location|plan|blueprint|logo|flag|seal)\b/i.test(title);
      if (isWikimediaImageUrl(url) && matchingTokens >= relevanceThreshold && !isIllustration) images.add(url);
      if (images.size >= desiredCount) break;
    }
  }
  return [...images].slice(0, desiredCount);
}

observeLandmarkCardPhotos();

function commonsSourceUrl(imageUrl) {
  const pathname = new URL(imageUrl).pathname;
  const filename = decodeURIComponent(pathname.split("/").pop()).replace(/^\d+px[-_]/, "");
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(filename)}`;
}

function closeInfoModal() {
  document.getElementById("infoModal").classList.remove("open");
  document.getElementById("infoModal").setAttribute("aria-hidden", "true");
  if (localTimeTimer) window.clearInterval(localTimeTimer);
  localTimeTimer = null;
  activeExperienceLandmark = "";
  if (!document.getElementById("storyViewer").hidden) closeStoryViewer();
  document.body.style.overflow = "";
}

document.addEventListener("click", event => {
  const button = event.target.closest(".learn-button");
  if (button) {
    event.stopPropagation();
    openInfoModal(button.closest(".landmark-card"));
  }
});
document.getElementById("infoModalClose").addEventListener("click", closeInfoModal);
document.getElementById("infoModalBackdrop").addEventListener("click", closeInfoModal);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (!document.getElementById("storyViewer").hidden) closeStoryViewer();
    else closeInfoModal();
  }
});

function createImageFallback(title = featureTranslation("brandTitle")) {
  const safeTitle = String(title).replace(/[<>&"]/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#bfcdd1"/><stop offset="1" stop-color="#efe0b7"/></linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#sky)"/>
      <circle cx="950" cy="160" r="74" fill="#efd78d" opacity=".9"/>
      <path d="M0 590 1200 500V800H0Z" fill="#d5b574"/>
      <rect x="420" y="300" width="360" height="290" rx="8" fill="#0b3029" opacity=".75"/>
      <rect x="470" y="350" width="260" height="240" rx="4" fill="#f3efe7"/>
      <circle cx="600" cy="455" r="48" fill="#c69b58"/>
      <text x="70" y="720" fill="#17352e" font-family="Arial, sans-serif" font-size="44" font-weight="700">${safeTitle}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

document.addEventListener("error", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = "true";
  const title = image.alt || featureTranslation("brandTitle");
  image.src = createImageFallback(title);
}, true);

const accountOverlay = document.getElementById("accountOverlay");
const plannerOverlay = document.getElementById("plannerOverlay");
const personalityQuizOverlay = document.getElementById("personalityQuizOverlay");
const authForm = document.getElementById("authForm");
const accountStatus = document.getElementById("accountStatus");
const plannerStatus = document.getElementById("plannerStatus");
const authModeToggle = document.getElementById("authModeToggle");
const accountSession = document.getElementById("accountSession");
const tripHistory = document.getElementById("tripHistory");
const profileForm = document.getElementById("profileForm");
const profileNameInput = document.getElementById("profileName");
const avatarFileInput = document.getElementById("avatarFile");
const accountAvatar = document.getElementById("accountAvatar");
const accountAvatarFallback = document.getElementById("accountAvatarFallback");
const generatedTrip = document.getElementById("generatedTrip");
const saveTripButton = document.getElementById("saveTripButton");
const appConfig = window.WORLD_GUIDE_CONFIG || {};
let supabaseClient = null;
let supabaseSetupProblem = "";
let supabaseInitializationError = "";
if (!["http:", "https:"].includes(window.location.protocol)) {
  supabaseSetupProblem = "fileProtocol";
} else if (!appConfig.supabaseUrl || !appConfig.supabaseAnonKey) {
  supabaseSetupProblem = "configMissing";
} else if (!window.supabase?.createClient) {
  supabaseSetupProblem = "sdkMissing";
} else {
  try {
    supabaseClient = window.supabase.createClient(appConfig.supabaseUrl, appConfig.supabaseAnonKey);
  } catch (error) {
    supabaseSetupProblem = "invalidSupabaseConfig";
    supabaseInitializationError = error?.message || "";
  }
}

let authMode = "signin";
let activeUser = null;
let currentGeneratedTrip = null;
let savedTrips = [];
let selectedAvatarFile = null;
let avatarPreviewUrl = "";

const localAuthTranslations = {
  ar: {
    authSubtitleSignIn: "سجّل الدخول للعودة إلى رحلاتك المحفوظة.",
    authSubtitleSignUp: "أنشئ حساباً محلياً لحفظ معالمك وتفضيلاتك على هذا الجهاز.",
    authIdentity: "اسم المستخدم أو البريد الإلكتروني",
    authEmail: "البريد الإلكتروني",
    authUsername: "اسم المستخدم",
    authUsernameHint: "2–32 حرفاً أو رقماً",
    forgotPassword: "نسيت كلمة المرور؟",
    showPassword: "إظهار كلمة المرور",
    hidePassword: "إخفاء كلمة المرور",
    passwordStrength: "قوة كلمة المرور",
    passwordWeak: "ضعيفة",
    passwordMedium: "متوسطة",
    passwordStrong: "قوية",
    travelStyleLabel: "أسلوب السفر المفضل",
    styleSolo: "فردي",
    styleFriends: "مع الأصدقاء",
    styleFamily: "عائلي",
    orLabel: "أو",
    continueGoogleDemo: "المتابعة باستخدام Google (تجريبي)",
    quickGuest: "الدخول كزائر محفوظ",
    newHere: "جديد في الموقع؟",
    alreadyHaveAccount: "لديك حساب بالفعل؟",
    signedInAs: "مسجل الدخول باسم",
    savedLandmarks: "معالم محفوظة",
    savedLandmarksAction: "معالمي المحفوظة",
    showAllLandmarks: "عرض كل المعالم",
    profileSettings: "إعدادات الحساب",
    switchTheme: "تبديل المظهر",
    userMenuLabel: "قائمة الحساب",
    authLoadingSignIn: "جارٍ تسجيل الدخول...",
    authLoadingSignUp: "جارٍ إنشاء الحساب...",
    authInvalidCredentials: "اسم المستخدم أو كلمة المرور غير صحيحة.",
    authInvalidEmail: "أدخل بريداً إلكترونياً صالحاً.",
    authInvalidUsername: "اسم المستخدم مطلوب؛ استخدم 2 إلى 32 حرفاً أو رقماً أو . _ -",
    authPasswordTooShort: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
    authUsernameTaken: "اسم المستخدم مستخدم بالفعل.",
    authEmailTaken: "يوجد حساب بهذا البريد الإلكتروني بالفعل.",
    authLocalStorageUnavailable: "تعذر الوصول إلى التخزين المحلي في هذا المتصفح.",
    authCryptoUnavailable: "يلزم اتصال آمن أو localhost لتأمين كلمة المرور على هذا الجهاز.",
    authSignupSuccess: "تم إنشاء الحساب وتسجيل الدخول على هذا الجهاز.",
    authGuestSuccess: "دخلت كزائر. ستُحفظ المفضلة لهذا الزائر على هذا الجهاز.",
    authGoogleDemoSuccess: "تم إنشاء جلسة Google تجريبية محلية؛ لم يتم الاتصال بـ Google.",
    authForgotLocalHint: "الحسابات محلية ولا يمكن إرسال رابط استعادة. استخدم كلمة مرورك على هذا الجهاز؛ لا يمكن إثبات ملكية البريد دون خدمة خارجية.",
    authDemoOnlyHint: "تسجيل Google هنا تجريبي ومحلي فقط، ولا يمثل مصادقة Google فعلية.",
    authProfileSaved: "تم حفظ إعدادات الحساب على هذا الجهاز.",
    authAvatarStorageError: "الصورة كبيرة على التخزين المحلي. اختر صورة أصغر من 1 ميجابايت.",
    authFavoriteAdded: "أُضيف المعلم إلى المفضلة.",
    authFavoriteRemoved: "أُزيل المعلم من المفضلة.",
    authNoFavorites: "لم تحفظ أي معالم بعد.",
    authPasswordHashError: "تعذر تأمين كلمة المرور. لم يتم حفظ الحساب."
  },
  en: {
    authSubtitleSignIn: "Sign in to get back to your saved trips.",
    authSubtitleSignUp: "Create a local account to save landmarks and preferences on this device.",
    authIdentity: "Username or email address",
    authEmail: "Email address",
    authUsername: "Username",
    authUsernameHint: "2–32 letters, numbers, or symbols",
    forgotPassword: "Forgot password?",
    showPassword: "Show password",
    hidePassword: "Hide password",
    passwordStrength: "Password strength",
    passwordWeak: "Weak",
    passwordMedium: "Medium",
    passwordStrong: "Strong",
    travelStyleLabel: "Preferred travel style",
    styleSolo: "Solo",
    styleFriends: "With friends",
    styleFamily: "Family",
    orLabel: "OR",
    continueGoogleDemo: "Continue with Google (demo)",
    quickGuest: "Continue as a saved guest",
    newHere: "New here?",
    alreadyHaveAccount: "Already have an account?",
    signedInAs: "Signed in as",
    savedLandmarks: "saved landmarks",
    savedLandmarksAction: "Saved landmarks",
    showAllLandmarks: "Show all landmarks",
    profileSettings: "Profile settings",
    switchTheme: "Switch theme",
    userMenuLabel: "Account menu",
    authLoadingSignIn: "Signing in...",
    authLoadingSignUp: "Creating your account...",
    authInvalidCredentials: "Incorrect username/email or password.",
    authInvalidEmail: "Enter a valid email address.",
    authInvalidUsername: "Username is required; use 2–32 letters, numbers, . _ or -",
    authPasswordTooShort: "Password must be at least 8 characters.",
    authUsernameTaken: "That username is already in use.",
    authEmailTaken: "An account with that email already exists.",
    authLocalStorageUnavailable: "Local storage is unavailable in this browser.",
    authCryptoUnavailable: "A secure context or localhost is required to protect passwords on this device.",
    authSignupSuccess: "Account created and signed in on this device.",
    authGuestSuccess: "Signed in as a guest. This guest's favorites are saved on this device.",
    authGoogleDemoSuccess: "Local Google demo session created; Google was not contacted.",
    authForgotLocalHint: "Accounts are stored locally, so no recovery email can be sent. Use the password saved on this device; email ownership cannot be verified without a server.",
    authDemoOnlyHint: "Google sign-in here is a local demo only, not real Google authentication.",
    authProfileSaved: "Account settings saved on this device.",
    authAvatarStorageError: "That image is too large for local storage. Choose an image under 1 MB.",
    authFavoriteAdded: "Landmark added to favorites.",
    authFavoriteRemoved: "Landmark removed from favorites.",
    authNoFavorites: "You have not saved any landmarks yet.",
    authPasswordHashError: "Could not protect the password. The account was not saved."
  }
};
Object.entries(localAuthTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});
const additionalAuthTranslations = {
  es: {
    authSubtitleSignIn: "Inicia sesión para volver a tus viajes guardados.",
    authSubtitleSignUp: "Crea una cuenta local para guardar lugares y preferencias en este dispositivo.",
    authIdentity: "Nombre de usuario o correo electrónico", authEmail: "Correo electrónico",
    authUsername: "Nombre de usuario", authUsernameHint: "De 2 a 32 letras, números o símbolos",
    forgotPassword: "¿Olvidaste la contraseña?", showPassword: "Mostrar contraseña", hidePassword: "Ocultar contraseña",
    passwordStrength: "Seguridad de la contraseña", passwordWeak: "Débil", passwordMedium: "Media", passwordStrong: "Fuerte",
    travelStyleLabel: "Estilo de viaje preferido", styleSolo: "En solitario", styleFriends: "Con amigos", styleFamily: "En familia",
    orLabel: "O", continueGoogleDemo: "Continuar con Google (demo)", quickGuest: "Continuar como invitado",
    newHere: "¿Eres nuevo?", alreadyHaveAccount: "¿Ya tienes una cuenta?", signedInAs: "Sesión iniciada como",
    savedLandmarks: "lugares guardados", savedLandmarksAction: "Mis lugares guardados", showAllLandmarks: "Mostrar todos los lugares",
    profileSettings: "Configuración del perfil", switchTheme: "Cambiar tema", userMenuLabel: "Menú de cuenta",
    authLoadingSignIn: "Iniciando sesión...", authLoadingSignUp: "Creando cuenta...",
    authInvalidCredentials: "El usuario o la contraseña no son correctos.", authInvalidEmail: "Introduce un correo válido.",
    authInvalidUsername: "El nombre es obligatorio; usa de 2 a 32 letras, números, . _ o -",
    authPasswordTooShort: "La contraseña debe tener al menos 8 caracteres.",
    authUsernameTaken: "Ese nombre de usuario ya está en uso.", authEmailTaken: "Ya existe una cuenta con ese correo.",
    authLocalStorageUnavailable: "El almacenamiento local no está disponible en este navegador.",
    authCryptoUnavailable: "Se necesita una conexión segura o localhost para proteger la contraseña.",
    authSignupSuccess: "Cuenta creada e iniciada en este dispositivo.",
    authGuestSuccess: "Has entrado como invitado; sus favoritos se guardarán en este dispositivo.",
    authGoogleDemoSuccess: "Sesión local de demostración creada; no se ha contactado con Google.",
    authForgotLocalHint: "Las cuentas son locales y no se puede enviar un enlace de recuperación. Usa la contraseña de este dispositivo; sin servidor no se puede verificar el correo.",
    authDemoOnlyHint: "El acceso con Google es una demostración local, no una autenticación real de Google.",
    authProfileSaved: "Configuración guardada en este dispositivo.",
    authAvatarStorageError: "La imagen es demasiado grande para el almacenamiento local. Elige una de menos de 1 MB.",
    authFavoriteAdded: "Lugar añadido a favoritos.", authFavoriteRemoved: "Lugar eliminado de favoritos.",
    authNoFavorites: "Todavía no has guardado ningún lugar.",
    authPasswordHashError: "No se pudo proteger la contraseña. No se guardó la cuenta."
  },
  ru: {
    authSubtitleSignIn: "Войдите, чтобы вернуться к сохранённым поездкам.",
    authSubtitleSignUp: "Создайте локальную учётную запись для сохранения мест и настроек на этом устройстве.",
    authIdentity: "Имя пользователя или электронная почта", authEmail: "Электронная почта",
    authUsername: "Имя пользователя", authUsernameHint: "От 2 до 32 букв, цифр или символов",
    forgotPassword: "Забыли пароль?", showPassword: "Показать пароль", hidePassword: "Скрыть пароль",
    passwordStrength: "Надёжность пароля", passwordWeak: "Низкая", passwordMedium: "Средняя", passwordStrong: "Высокая",
    travelStyleLabel: "Предпочитаемый стиль поездок", styleSolo: "В одиночку", styleFriends: "С друзьями", styleFamily: "С семьёй",
    orLabel: "ИЛИ", continueGoogleDemo: "Продолжить с Google (демо)", quickGuest: "Продолжить как гость",
    newHere: "Впервые здесь?", alreadyHaveAccount: "Уже есть учётная запись?", signedInAs: "Вы вошли как",
    savedLandmarks: "сохранённых мест", savedLandmarksAction: "Мои сохранённые места", showAllLandmarks: "Показать все места",
    profileSettings: "Настройки профиля", switchTheme: "Сменить тему", userMenuLabel: "Меню учётной записи",
    authLoadingSignIn: "Выполняется вход...", authLoadingSignUp: "Создаётся учётная запись...",
    authInvalidCredentials: "Неверное имя пользователя, адрес почты или пароль.", authInvalidEmail: "Введите действительный адрес почты.",
    authInvalidUsername: "Укажите имя длиной 2–32 символа: буквы, цифры, . _ или -",
    authPasswordTooShort: "Пароль должен содержать не менее 8 символов.",
    authUsernameTaken: "Это имя пользователя уже занято.", authEmailTaken: "Учётная запись с таким адресом уже существует.",
    authLocalStorageUnavailable: "Локальное хранилище недоступно в этом браузере.",
    authCryptoUnavailable: "Для защиты пароля требуется безопасное подключение или localhost.",
    authSignupSuccess: "Учётная запись создана; вход выполнен на этом устройстве.",
    authGuestSuccess: "Вы вошли как гость; избранное гостя сохранится на этом устройстве.",
    authGoogleDemoSuccess: "Создан локальный демонстрационный сеанс; обращения к Google не было.",
    authForgotLocalHint: "Учётные записи хранятся локально, поэтому ссылку восстановления отправить нельзя. Используйте пароль на этом устройстве; без сервера нельзя подтвердить почту.",
    authDemoOnlyHint: "Вход через Google здесь — только локальная демонстрация, а не настоящая авторизация Google.",
    authProfileSaved: "Настройки учётной записи сохранены на этом устройстве.",
    authAvatarStorageError: "Изображение слишком велико для локального хранилища. Выберите файл меньше 1 МБ.",
    authFavoriteAdded: "Достопримечательность добавлена в избранное.",
    authFavoriteRemoved: "Достопримечательность удалена из избранного.",
    authNoFavorites: "Вы ещё не сохраняли достопримечательности.",
    authPasswordHashError: "Не удалось защитить пароль. Учётная запись не сохранена."
  },
  zh: {
    authSubtitleSignIn: "登录以继续查看已保存的行程。",
    authSubtitleSignUp: "创建本地账户，在此设备上保存景点和偏好。",
    authIdentity: "用户名或电子邮箱", authEmail: "电子邮箱", authUsername: "用户名",
    authUsernameHint: "2至32个字母、数字或符号", forgotPassword: "忘记密码？",
    showPassword: "显示密码", hidePassword: "隐藏密码", passwordStrength: "密码强度",
    passwordWeak: "弱", passwordMedium: "中", passwordStrong: "强",
    travelStyleLabel: "偏好的旅行方式", styleSolo: "独自旅行", styleFriends: "与朋友同行", styleFamily: "家庭旅行",
    orLabel: "或", continueGoogleDemo: "使用 Google 继续（演示）", quickGuest: "以访客身份继续",
    newHere: "初次使用？", alreadyHaveAccount: "已有账户？", signedInAs: "当前登录账户",
    savedLandmarks: "个已保存景点", savedLandmarksAction: "我收藏的景点", showAllLandmarks: "显示所有景点",
    profileSettings: "个人资料设置", switchTheme: "切换主题", userMenuLabel: "账户菜单",
    authLoadingSignIn: "正在登录...", authLoadingSignUp: "正在创建账户...",
    authInvalidCredentials: "用户名、邮箱或密码不正确。", authInvalidEmail: "请输入有效的电子邮箱。",
    authInvalidUsername: "用户名必填，长度为2至32个字母、数字或 . _ -",
    authPasswordTooShort: "密码至少需要8个字符。", authUsernameTaken: "此用户名已被使用。",
    authEmailTaken: "此邮箱已注册账户。", authLocalStorageUnavailable: "此浏览器无法使用本地存储。",
    authCryptoUnavailable: "需要安全连接或 localhost 才能在此设备上保护密码。",
    authSignupSuccess: "账户已创建并在此设备上登录。", authGuestSuccess: "已以访客身份登录；访客收藏将保存在此设备上。",
    authGoogleDemoSuccess: "已创建本地 Google 演示会话；未连接 Google。",
    authForgotLocalHint: "账户保存在本地，无法发送重置链接。请使用此设备上的密码；没有服务器就无法验证邮箱所有权。",
    authDemoOnlyHint: "这里的 Google 登录仅为本地演示，并非真正的 Google 身份验证。",
    authProfileSaved: "账户设置已保存在此设备上。",
    authAvatarStorageError: "图片对于本地存储来说太大，请选择小于1 MB的图片。",
    authFavoriteAdded: "景点已加入收藏。", authFavoriteRemoved: "景点已从收藏中移除。",
    authNoFavorites: "你还没有收藏景点。", authPasswordHashError: "无法保护密码，账户未保存。"
  },
  fr: {
    authSubtitleSignIn: "Connectez-vous pour retrouver vos voyages enregistrés.",
    authSubtitleSignUp: "Créez un compte local pour enregistrer vos sites et préférences sur cet appareil.",
    authIdentity: "Nom d’utilisateur ou adresse e-mail", authEmail: "Adresse e-mail", authUsername: "Nom d’utilisateur",
    authUsernameHint: "De 2 à 32 lettres, chiffres ou symboles", forgotPassword: "Mot de passe oublié ?",
    showPassword: "Afficher le mot de passe", hidePassword: "Masquer le mot de passe",
    passwordStrength: "Robustesse du mot de passe", passwordWeak: "Faible", passwordMedium: "Moyenne", passwordStrong: "Forte",
    travelStyleLabel: "Style de voyage préféré", styleSolo: "En solo", styleFriends: "Entre amis", styleFamily: "En famille",
    orLabel: "OU", continueGoogleDemo: "Continuer avec Google (démo)", quickGuest: "Continuer en invité",
    newHere: "Nouveau ici ?", alreadyHaveAccount: "Vous avez déjà un compte ?", signedInAs: "Connecté en tant que",
    savedLandmarks: "sites enregistrés", savedLandmarksAction: "Mes sites enregistrés", showAllLandmarks: "Afficher tous les sites",
    profileSettings: "Paramètres du profil", switchTheme: "Changer de thème", userMenuLabel: "Menu du compte",
    authLoadingSignIn: "Connexion...", authLoadingSignUp: "Création du compte...",
    authInvalidCredentials: "Nom d’utilisateur, e-mail ou mot de passe incorrect.", authInvalidEmail: "Saisissez une adresse e-mail valide.",
    authInvalidUsername: "Le nom est obligatoire : 2 à 32 lettres, chiffres, . _ ou -",
    authPasswordTooShort: "Le mot de passe doit comporter au moins 8 caractères.",
    authUsernameTaken: "Ce nom d’utilisateur est déjà pris.", authEmailTaken: "Un compte existe déjà avec cette adresse.",
    authLocalStorageUnavailable: "Le stockage local est indisponible dans ce navigateur.",
    authCryptoUnavailable: "Une connexion sécurisée ou localhost est nécessaire pour protéger le mot de passe.",
    authSignupSuccess: "Compte créé et connecté sur cet appareil.",
    authGuestSuccess: "Connexion en invité ; ses favoris seront enregistrés sur cet appareil.",
    authGoogleDemoSuccess: "Session de démonstration locale créée ; Google n’a pas été contacté.",
    authForgotLocalHint: "Les comptes sont locaux : aucun lien de récupération ne peut être envoyé. Utilisez le mot de passe de cet appareil ; sans serveur, l’adresse e-mail ne peut pas être vérifiée.",
    authDemoOnlyHint: "La connexion Google est une démonstration locale, pas une authentification Google réelle.",
    authProfileSaved: "Paramètres du compte enregistrés sur cet appareil.",
    authAvatarStorageError: "Image trop volumineuse pour le stockage local. Choisissez une image de moins de 1 Mo.",
    authFavoriteAdded: "Site ajouté aux favoris.", authFavoriteRemoved: "Site retiré des favoris.",
    authNoFavorites: "Vous n’avez pas encore enregistré de sites.",
    authPasswordHashError: "Impossible de protéger le mot de passe. Le compte n’a pas été enregistré."
  },
  ja: {
    authSubtitleSignIn: "ログインして保存済みの旅行プランに戻ります。",
    authSubtitleSignUp: "この端末に名所や設定を保存するローカルアカウントを作成します。",
    authIdentity: "ユーザー名またはメールアドレス", authEmail: "メールアドレス",
    authUsername: "ユーザー名", authUsernameHint: "2～32文字の英字、数字、記号",
    forgotPassword: "パスワードをお忘れですか？", showPassword: "パスワードを表示", hidePassword: "パスワードを隠す",
    passwordStrength: "パスワードの強度", passwordWeak: "弱い", passwordMedium: "普通", passwordStrong: "強い",
    travelStyleLabel: "好みの旅行スタイル", styleSolo: "一人旅", styleFriends: "友人と", styleFamily: "家族と",
    orLabel: "または", continueGoogleDemo: "Googleで続行（デモ）", quickGuest: "ゲストとして続行",
    newHere: "初めてですか？", alreadyHaveAccount: "アカウントをお持ちですか？", signedInAs: "ログイン中",
    savedLandmarks: "件の保存済み名所", savedLandmarksAction: "保存した名所", showAllLandmarks: "すべての名所を表示",
    profileSettings: "プロフィール設定", switchTheme: "テーマを切り替え", userMenuLabel: "アカウントメニュー",
    authLoadingSignIn: "ログイン中...", authLoadingSignUp: "アカウントを作成中...",
    authInvalidCredentials: "ユーザー名、メールアドレス、またはパスワードが正しくありません。",
    authInvalidEmail: "有効なメールアドレスを入力してください。",
    authInvalidUsername: "ユーザー名は必須です。英数字と . _ - を使って2～32文字で入力してください。",
    authPasswordTooShort: "パスワードは8文字以上にしてください。",
    authUsernameTaken: "このユーザー名はすでに使用されています。",
    authEmailTaken: "このメールアドレスのアカウントはすでに存在します。",
    authLocalStorageUnavailable: "このブラウザーではローカルストレージを利用できません。",
    authCryptoUnavailable: "この端末でパスワードを保護するには安全な接続またはlocalhostが必要です。",
    authSignupSuccess: "この端末でアカウントを作成し、ログインしました。",
    authGuestSuccess: "ゲストとしてログインしました。お気に入りはこの端末に保存されます。",
    authGoogleDemoSuccess: "Googleのローカルデモセッションを作成しました。Googleには接続していません。",
    authForgotLocalHint: "アカウントは端末内に保存されるため、再設定リンクは送信できません。この端末のパスワードを使用してください。サーバーなしではメールを確認できません。",
    authDemoOnlyHint: "Googleログインはローカルデモであり、実際のGoogle認証ではありません。",
    authProfileSaved: "アカウント設定をこの端末に保存しました。",
    authAvatarStorageError: "画像が大きすぎます。1 MB未満の画像を選んでください。",
    authFavoriteAdded: "名所をお気に入りに追加しました。", authFavoriteRemoved: "名所をお気に入りから削除しました。",
    authNoFavorites: "保存した名所はまだありません。", authPasswordHashError: "パスワードを保護できなかったため、アカウントは保存されませんでした。"
  },
  ko: {
    authSubtitleSignIn: "로그인하여 저장한 여행으로 돌아가세요.",
    authSubtitleSignUp: "이 기기에 명소와 설정을 저장할 로컬 계정을 만드세요.",
    authIdentity: "사용자 이름 또는 이메일 주소", authEmail: "이메일 주소", authUsername: "사용자 이름",
    authUsernameHint: "영문자, 숫자 또는 기호 2~32자", forgotPassword: "비밀번호를 잊으셨나요?",
    showPassword: "비밀번호 표시", hidePassword: "비밀번호 숨기기", passwordStrength: "비밀번호 강도",
    passwordWeak: "약함", passwordMedium: "보통", passwordStrong: "강함",
    travelStyleLabel: "선호하는 여행 방식", styleSolo: "혼자", styleFriends: "친구와 함께", styleFamily: "가족과 함께",
    orLabel: "또는", continueGoogleDemo: "Google로 계속하기(데모)", quickGuest: "게스트로 계속하기",
    newHere: "처음 방문하셨나요?", alreadyHaveAccount: "이미 계정이 있나요?", signedInAs: "로그인 계정",
    savedLandmarks: "개 저장된 명소", savedLandmarksAction: "저장한 명소", showAllLandmarks: "모든 명소 보기",
    profileSettings: "프로필 설정", switchTheme: "테마 전환", userMenuLabel: "계정 메뉴",
    authLoadingSignIn: "로그인 중...", authLoadingSignUp: "계정 생성 중...",
    authInvalidCredentials: "사용자 이름, 이메일 또는 비밀번호가 올바르지 않습니다.",
    authInvalidEmail: "올바른 이메일 주소를 입력하세요.",
    authInvalidUsername: "사용자 이름은 필수입니다. 영문자, 숫자, . _ -로 2~32자를 입력하세요.",
    authPasswordTooShort: "비밀번호는 8자 이상이어야 합니다.",
    authUsernameTaken: "이미 사용 중인 사용자 이름입니다.",
    authEmailTaken: "해당 이메일로 만든 계정이 이미 있습니다.",
    authLocalStorageUnavailable: "이 브라우저에서 로컬 저장소를 사용할 수 없습니다.",
    authCryptoUnavailable: "이 기기에서 비밀번호를 보호하려면 보안 연결 또는 localhost가 필요합니다.",
    authSignupSuccess: "이 기기에 계정을 만들고 로그인했습니다.",
    authGuestSuccess: "게스트로 로그인했습니다. 즐겨찾기는 이 기기에 저장됩니다.",
    authGoogleDemoSuccess: "Google 로컬 데모 세션을 만들었습니다. Google에 연결하지 않았습니다.",
    authForgotLocalHint: "계정이 기기에 로컬로 저장되어 재설정 링크를 보낼 수 없습니다. 이 기기에 저장된 비밀번호를 사용하세요. 서버 없이는 이메일 소유권을 확인할 수 없습니다.",
    authDemoOnlyHint: "Google 로그인은 로컬 데모일 뿐 실제 Google 인증이 아닙니다.",
    authProfileSaved: "계정 설정을 이 기기에 저장했습니다.",
    authAvatarStorageError: "이미지가 로컬 저장소에 너무 큽니다. 1MB 미만의 이미지를 선택하세요.",
    authFavoriteAdded: "명소를 즐겨찾기에 추가했습니다.", authFavoriteRemoved: "명소를 즐겨찾기에서 삭제했습니다.",
    authNoFavorites: "아직 저장한 명소가 없습니다.", authPasswordHashError: "비밀번호를 보호하지 못해 계정을 저장하지 않았습니다."
  }
};
Object.entries(additionalAuthTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});

function featureTranslation(key) {
  const lang = document.documentElement.lang || "ar";
  return translations[lang]?.[key] || translationUnavailableText[lang] || translations.en[key] || key;
}

function getSupabaseSetupMessage() {
  const message = featureTranslation(supabaseSetupProblem || "configMissing");
  return supabaseInitializationError ? `${message} ${supabaseInitializationError}` : message;
}

function setFeatureStatus(element, message, type = "") {
  element.textContent = message;
  element.classList.toggle("error", type === "error");
  element.classList.toggle("success", type === "success");
}

function openFeatureOverlay(overlay) {
  [accountOverlay, plannerOverlay, personalityQuizOverlay].forEach(item => {
    item.classList.remove("open");
    item.setAttribute("aria-hidden", "true");
  });
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  overlay.querySelector("input, button")?.focus();
}

function closeFeatureOverlay(overlay) {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".feature-overlay.open, .info-modal.open")) {
    document.body.style.overflow = "";
  }
}

function setAuthMode(mode) {
  authMode = mode;
  const signingUp = mode === "signup";
  document.getElementById("accountTitle").textContent =
    featureTranslation(signingUp ? "createAccount" : "accountTitle");
  document.getElementById("authSubmit").textContent =
    featureTranslation(signingUp ? "signUpButton" : "signInButton");
  authModeToggle.textContent =
    featureTranslation(signingUp ? "hasAccount" : "createAccount");
  document.getElementById("authPassword").autocomplete =
    signingUp ? "new-password" : "current-password";
}

function updateAccountView() {
  const configured = Boolean(supabaseClient);
  authForm.hidden = !configured || Boolean(activeUser);
  authModeToggle.hidden = !configured || Boolean(activeUser);
  accountSession.hidden = !configured || !activeUser;
  document.getElementById("accountTitle").textContent = featureTranslation(
    activeUser ? "myAccount" : authMode === "signup" ? "createAccount" : "accountTitle"
  );
  document.getElementById("accountDisplayName").textContent =
    activeUser?.user_metadata?.display_name || activeUser?.email || "";
  document.getElementById("accountEmail").textContent = activeUser?.email || "";
  const displayName = activeUser?.user_metadata?.display_name || "";
  profileNameInput.value = displayName;
  renderAccountAvatar(activeUser);
  document.getElementById("accountToggle").textContent = activeUser
    ? featureTranslation("myAccount")
    : featureTranslation("signInButton");
  if (!configured) {
    setFeatureStatus(accountStatus, getSupabaseSetupMessage(), "error");
  } else if (activeUser) {
    setFeatureStatus(accountStatus, featureTranslation("authSuccess"), "success");
  }
}

function renderAccountAvatar(user) {
  const displayName = user?.user_metadata?.display_name || user?.email || "";
  const avatarUrl = user?.user_metadata?.avatar_url || "";
  const initial = [...displayName.trim()][0] || "•";
  accountAvatarFallback.textContent = initial.toLocaleUpperCase();
  accountAvatarFallback.hidden = Boolean(avatarUrl);
  accountAvatar.hidden = !avatarUrl;
  accountAvatar.alt = featureTranslation("accountAvatarAlt");
  accountAvatar.onerror = () => {
    accountAvatar.hidden = true;
    accountAvatarFallback.hidden = false;
  };
  if (avatarUrl) accountAvatar.src = avatarUrl;
  else accountAvatar.removeAttribute("src");
}

function setGeneratedTripBusy(isBusy) {
  document.getElementById("generateTripButton").disabled = isBusy;
  document.getElementById("plannerForm").setAttribute("aria-busy", String(isBusy));
}

async function plannerFunctionErrorMessage(error) {
  const response = error?.context;
  if (response && typeof response.status === "number") {
    if (response.status === 404) return featureTranslation("plannerFunctionMissing");
    if (response.status === 401) return featureTranslation("plannerSignInRequired");
    if (typeof response.clone === "function") {
      try {
        const body = await response.clone().json();
        if (typeof body?.error === "string" && body.error.trim()) return body.error;
      } catch {
        return error?.message || featureTranslation("planError");
      }
    }
  }
  return error?.message || featureTranslation("planError");
}

function normalizeClientItinerary(value, durationDays) {
  if (!value || typeof value.title !== "string" || !Array.isArray(value.days)) {
    throw new Error(featureTranslation("invalidItinerary"));
  }
  const days = value.days.slice(0, durationDays).map((day, index) => {
    if (!day || !Array.isArray(day.activities)) {
      throw new Error(featureTranslation("invalidItinerary"));
    }
    return {
      day: Math.min(durationDays, Math.max(1, Number(day.day) || index + 1)),
      title: String(day.title || "").slice(0, 120),
      activities: day.activities.slice(0, 8).map(activity => ({
        time: String(activity?.time || "").slice(0, 40),
        title: String(activity?.title || "").slice(0, 120),
        description: String(activity?.description || "").slice(0, 500)
      })).filter(activity => activity.title)
    };
  }).filter(day => day.activities.length > 0);
  if (!days.length || !String(value.title).trim()) {
    throw new Error(featureTranslation("invalidItinerary"));
  }
  return { title: String(value.title).slice(0, 160), days };
}

function renderGeneratedItinerary(trip) {
  currentGeneratedTrip = trip;
  document.getElementById("generatedTripTitle").textContent =
    `${trip.plan.title} · ${trip.destination}`;
  const daysContainer = document.getElementById("generatedTripDays");
  daysContainer.replaceChildren();

  trip.plan.days.forEach(day => {
    const section = document.createElement("section");
    section.className = "generated-day";
    const heading = document.createElement("h4");
    heading.textContent = `${featureTranslation("dayLabel")} ${day.day}: ${day.title}`;
    section.appendChild(heading);
    day.activities.forEach(activity => {
      const item = document.createElement("div");
      item.className = "generated-activity";
      const title = document.createElement("strong");
      title.textContent = activity.time ? `${activity.time} · ${activity.title}` : activity.title;
      const description = document.createElement("span");
      description.textContent = ` — ${activity.description}`;
      item.append(title, description);
      section.appendChild(item);
    });
    daysContainer.appendChild(section);
  });

  generatedTrip.hidden = false;
  saveTripButton.disabled = Boolean(trip.id);
  saveTripButton.textContent = featureTranslation(trip.id ? "tripSaved" : "saveTrip");
}

function formatTripDate(dateValue) {
  if (!dateValue) return featureTranslation("dateNotSet");
  const locale = { ar: "ar", en: "en", es: "es", ru: "ru", zh: "zh-CN" }[
    document.documentElement.lang
  ] || "en";
  return new Date(`${dateValue}T00:00:00`).toLocaleDateString(locale);
}

function renderTripHistory(trips) {
  tripHistory.replaceChildren();
  document.getElementById("savedTripCount").textContent = trips.length.toLocaleString(document.documentElement.lang);
  const plannedDays = trips.reduce((total, trip) => total + (Number(trip.duration_days) || 0), 0);
  document.getElementById("plannedDayCount").textContent = plannedDays.toLocaleString(document.documentElement.lang);
  if (!trips.length) {
    const empty = document.createElement("p");
    empty.className = "trip-history-empty";
    empty.textContent = featureTranslation("noTrips");
    tripHistory.appendChild(empty);
    return;
  }

  trips.forEach(trip => {
    const item = document.createElement("article");
    item.className = "trip-history-item";
    const summary = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = `${trip.itinerary.title} · ${trip.destination}`;
    const date = document.createElement("small");
    date.textContent = `${formatTripDate(trip.start_date)} · ${trip.duration_days} ${featureTranslation("tripDays")}`;
    summary.append(title, date);

    const actions = document.createElement("div");
    actions.className = "trip-history-actions";
    const viewButton = document.createElement("button");
    viewButton.type = "button";
    viewButton.dataset.tripAction = "view";
    viewButton.dataset.tripId = trip.id;
    viewButton.textContent = featureTranslation("viewTrip");
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-trip";
    deleteButton.dataset.tripAction = "delete";
    deleteButton.dataset.tripId = trip.id;
    deleteButton.textContent = featureTranslation("deleteTrip");
    actions.append(viewButton, deleteButton);
    item.append(summary, actions);
    tripHistory.appendChild(item);
  });
}

async function loadTripHistory() {
  if (!supabaseClient || !activeUser) return;
  setFeatureStatus(accountStatus, featureTranslation("loadingTrips"));
  const { data, error } = await supabaseClient
    .from("trips")
    .select("id,destination,start_date,duration_days,budget,interests,itinerary,created_at")
    .order("created_at", { ascending: false });
  if (error) {
    setFeatureStatus(accountStatus, `${featureTranslation("tripsLoadFailed")} ${error.message}`, "error");
    return;
  }
  savedTrips = data || [];
  renderTripHistory(savedTrips);
  setFeatureStatus(accountStatus, featureTranslation("authSuccess"), "success");
}

function handleAuthSession(session) {
  const nextUser = session?.user || null;
  if (activeUser?.id !== nextUser?.id) {
    savedTrips = [];
    renderTripHistory(savedTrips);
  }
  activeUser = nextUser;
  updateAccountView();
  if (activeUser) {
    window.setTimeout(() => {
      loadTripHistory().catch(error => {
        setFeatureStatus(accountStatus, `${featureTranslation("tripsLoadFailed")} ${error.message}`, "error");
      });
    }, 0);
  } else {
    renderTripHistory([]);
  }
}

function initializeAccount() {
  setAuthMode("signin");
  updateAccountView();
  if (!supabaseClient) return;
  supabaseClient.auth.onAuthStateChange((_event, session) => handleAuthSession(session));
  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) {
      setFeatureStatus(accountStatus, error.message, "error");
      return;
    }
    handleAuthSession(data.session);
  }).catch(error => {
    setFeatureStatus(accountStatus, error.message, "error");
  });
}

document.getElementById("accountToggle").addEventListener("click", () => {
  openFeatureOverlay(accountOverlay);
  if (!supabaseClient) setFeatureStatus(accountStatus, getSupabaseSetupMessage(), "error");
  else if (activeUser) loadTripHistory().catch(error => {
    setFeatureStatus(accountStatus, `${featureTranslation("tripsLoadFailed")} ${error.message}`, "error");
  });
  else setFeatureStatus(accountStatus, "");
});

document.getElementById("plannerToggle").addEventListener("click", () => {
  openFeatureOverlay(plannerOverlay);
  if (!supabaseClient) setFeatureStatus(plannerStatus, getSupabaseSetupMessage(), "error");
  else if (!activeUser) setFeatureStatus(plannerStatus, featureTranslation("plannerSignInRequired"), "error");
  else setFeatureStatus(plannerStatus, "");
});

document.querySelectorAll("[data-close-overlay]").forEach(button => {
  button.addEventListener("click", () => {
    closeFeatureOverlay(document.getElementById(button.dataset.closeOverlay));
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeFeatureOverlay(accountOverlay);
    closeFeatureOverlay(plannerOverlay);
    closeFeatureOverlay(personalityQuizOverlay);
  }
});

authModeToggle.addEventListener("click", () => {
  setAuthMode(authMode === "signin" ? "signup" : "signin");
  setFeatureStatus(accountStatus, "");
});

authForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!supabaseClient) {
    setFeatureStatus(accountStatus, getSupabaseSetupMessage(), "error");
    return;
  }

  const submitButton = document.getElementById("authSubmit");
  submitButton.disabled = true;
  setFeatureStatus(accountStatus, "");
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  try {
    const result = authMode === "signup"
      ? await supabaseClient.auth.signUp({ email, password })
      : await supabaseClient.auth.signInWithPassword({ email, password });
    if (result.error) throw result.error;
    if (authMode === "signup" && !result.data.session) {
      setFeatureStatus(accountStatus, featureTranslation("signupCheckEmail"), "success");
      return;
    }
    handleAuthSession(result.data.session);
    authForm.reset();
  } catch (error) {
    setFeatureStatus(accountStatus, error.message || featureTranslation("authError"), "error");
  } finally {
    submitButton.disabled = false;
  }
});

document.getElementById("githubSigninButton").addEventListener("click", async () => {
  if (!supabaseClient) {
    setFeatureStatus(accountStatus, getSupabaseSetupMessage(), "error");
    return;
  }
  try {
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: window.location.origin + window.location.pathname,
      },
    });
    if (error) throw error;
  } catch (error) {
    setFeatureStatus(accountStatus, error.message || featureTranslation("authError"), "error");
  }
});

document.getElementById("signOutButton").addEventListener("click", async () => {
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    setFeatureStatus(accountStatus, featureTranslation("signOutSuccess"), "success");
  } catch (error) {
    setFeatureStatus(accountStatus, error.message || featureTranslation("authError"), "error");
  }
});

document.getElementById("avatarChangeButton").addEventListener("click", () => avatarFileInput.click());

avatarFileInput.addEventListener("change", () => {
  const file = avatarFileInput.files?.[0] || null;
  selectedAvatarFile = null;
  if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl);
  avatarPreviewUrl = "";
  if (!file) {
    renderAccountAvatar(activeUser);
    return;
  }
  const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!validTypes.includes(file.type)) {
    avatarFileInput.value = "";
    renderAccountAvatar(activeUser);
    setFeatureStatus(accountStatus, featureTranslation("avatarTypeError"), "error");
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    avatarFileInput.value = "";
    renderAccountAvatar(activeUser);
    setFeatureStatus(accountStatus, featureTranslation("avatarSizeError"), "error");
    return;
  }
  selectedAvatarFile = file;
  avatarPreviewUrl = URL.createObjectURL(file);
  accountAvatar.src = avatarPreviewUrl;
  accountAvatar.alt = featureTranslation("accountAvatarAlt");
  accountAvatar.hidden = false;
  accountAvatarFallback.hidden = true;
  setFeatureStatus(accountStatus, "");
});

profileForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!supabaseClient || !activeUser) return;
  const saveButton = document.getElementById("saveProfileButton");
  saveButton.disabled = true;
  setFeatureStatus(accountStatus, featureTranslation("savingProfile"));
  try {
    let avatarUrl = activeUser.user_metadata?.avatar_url || null;
    if (selectedAvatarFile) {
      const extensions = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };
      const path = `${activeUser.id}/avatar.${extensions[selectedAvatarFile.type]}`;
      const { error: uploadError } = await supabaseClient.storage
        .from("avatars")
        .upload(path, selectedAvatarFile, {
          cacheControl: "3600",
          contentType: selectedAvatarFile.type,
          upsert: true
        });
      if (uploadError) throw new Error(`${featureTranslation("avatarUploadFailed")} ${uploadError.message}`);
      avatarUrl = `${supabaseClient.storage.from("avatars").getPublicUrl(path).data.publicUrl}?v=${Date.now()}`;
    }

    const { data, error } = await supabaseClient.auth.updateUser({
      data: {
        ...activeUser.user_metadata,
        display_name: profileNameInput.value.trim(),
        avatar_url: avatarUrl
      }
    });
    if (error) throw error;
    activeUser = data.user;
    selectedAvatarFile = null;
    avatarFileInput.value = "";
    if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl);
    avatarPreviewUrl = "";
    updateAccountView();
    setFeatureStatus(accountStatus, featureTranslation("profileUpdated"), "success");
  } catch (error) {
    setFeatureStatus(accountStatus, `${featureTranslation("profileSaveFailed")} ${error.message || ""}`.trim(), "error");
  } finally {
    saveButton.disabled = false;
  }
});

tripHistory.addEventListener("click", async event => {
  const button = event.target.closest("[data-trip-action]");
  if (!button || !supabaseClient || !activeUser) return;
  const tripId = button.dataset.tripId;
  if (button.dataset.tripAction === "view") {
    try {
      const { data, error } = await supabaseClient
        .from("trips")
        .select("id,destination,start_date,duration_days,budget,interests,itinerary")
        .eq("id", tripId)
        .single();
      if (error) throw error;
      const trip = {
        id: data.id,
        destination: data.destination,
        startDate: data.start_date,
        durationDays: data.duration_days,
        budget: data.budget,
        interests: data.interests || [],
        plan: normalizeClientItinerary(data.itinerary, data.duration_days)
      };
      document.getElementById("tripDestination").value = trip.destination;
      document.getElementById("tripStartDate").value = trip.startDate || "";
      document.getElementById("tripDuration").value = trip.durationDays;
      document.getElementById("tripBudget").value = trip.budget;
      document.getElementById("tripInterests").value = trip.interests.join(", ");
      renderGeneratedItinerary(trip);
      closeFeatureOverlay(accountOverlay);
      openFeatureOverlay(plannerOverlay);
    } catch (error) {
      setFeatureStatus(accountStatus, error.message, "error");
    }
    return;
  }

  if (button.dataset.tripAction === "delete" && window.confirm(featureTranslation("confirmDeleteTrip"))) {
    button.disabled = true;
    try {
      const { error } = await supabaseClient.from("trips").delete().eq("id", tripId);
      if (error) throw error;
      setFeatureStatus(accountStatus, featureTranslation("tripDeleted"), "success");
      await loadTripHistory();
    } catch (error) {
      button.disabled = false;
      setFeatureStatus(accountStatus, error.message || featureTranslation("tripsLoadFailed"), "error");
    }
  }
});

document.getElementById("plannerForm").addEventListener("input", () => {
  currentGeneratedTrip = null;
  generatedTrip.hidden = true;
  saveTripButton.disabled = false;
});

document.getElementById("plannerForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!supabaseClient) {
    setFeatureStatus(plannerStatus, getSupabaseSetupMessage(), "error");
    return;
  }
  if (!activeUser) {
    setFeatureStatus(plannerStatus, featureTranslation("plannerSignInRequired"), "error");
    return;
  }

  const durationDays = Number(document.getElementById("tripDuration").value);
  const request = {
    destination: document.getElementById("tripDestination").value.trim(),
    startDate: document.getElementById("tripStartDate").value,
    durationDays,
    budget: document.getElementById("tripBudget").value,
    interests: document.getElementById("tripInterests").value.trim(),
    language: document.documentElement.lang || "ar"
  };
  setGeneratedTripBusy(true);
  setFeatureStatus(plannerStatus, featureTranslation("generatingPlan"));
  try {
    const { data, error } = await supabaseClient.functions.invoke("plan-trip", { body: request });
    if (error) throw error;
    const plan = normalizeClientItinerary(data?.itinerary, durationDays);
    renderGeneratedItinerary({
      destination: request.destination,
      startDate: request.startDate,
      durationDays,
      budget: request.budget,
      interests: request.interests.split(/[,،\n]/).map(value => value.trim()).filter(Boolean),
      plan,
      id: null
    });
    setFeatureStatus(plannerStatus, "");
  } catch (error) {
    setFeatureStatus(plannerStatus, await plannerFunctionErrorMessage(error), "error");
  } finally {
    setGeneratedTripBusy(false);
  }
});

saveTripButton.addEventListener("click", async () => {
  if (!supabaseClient || !activeUser || !currentGeneratedTrip || currentGeneratedTrip.id) return;
  saveTripButton.disabled = true;
  setFeatureStatus(plannerStatus, featureTranslation("savingTrip"));
  const trip = currentGeneratedTrip;
  try {
    const { data, error } = await supabaseClient
      .from("trips")
      .insert({
        destination: trip.destination,
        start_date: trip.startDate || null,
        duration_days: trip.durationDays,
        budget: trip.budget,
        interests: trip.interests,
        itinerary: trip.plan
      })
      .select("id")
      .single();
    if (error) throw error;
    currentGeneratedTrip.id = data.id;
    saveTripButton.textContent = featureTranslation("tripSaved");
    setFeatureStatus(plannerStatus, featureTranslation("tripSaved"), "success");
    loadTripHistory().catch(loadError => {
      setFeatureStatus(accountStatus, `${featureTranslation("tripsLoadFailed")} ${loadError.message}`, "error");
    });
  } catch (error) {
    saveTripButton.disabled = false;
    setFeatureStatus(plannerStatus, error.message, "error");
  }
});

const homepageTravelTranslations = {
  ar: {
    liveRibbonKicker: "مؤشرات مستكشف العالم", liveRibbonTitle: "العالم في لمحة",
    statLandmarks: "معلم", statCountries: "دولة", statContinents: "قارة", statTallest: "أطول معلم",
    dailyWonderLabel: "معلومة اليوم", exploreLandmark: "استكشف المعلم",
    worldTimeTitle: "الوقت الآن حول العالم", searchTimeZones: "ابحث عن مدينة أو منطقة زمنية...",
    searchTimeZonesLabel: "ابحث عن مدينة أو منطقة زمنية", timeZoneResults: "نتائج البحث عن المناطق الزمنية",
    timeZoneAdded: "تمت إضافة التوقيت.", timeZoneAlreadyShown: "هذا التوقيت معروض بالفعل.",
    timeZoneNoResults: "لا توجد مناطق زمنية مطابقة.", removeTimeZone: "إزالة التوقيت",
    globalGreetingTitle: "تحية من العالم",
    copyGreeting: "انسخ التحية", greetingCopied: "تم نسخ التحية.", greetingCopyFailed: "تعذر النسخ؛ يمكنك تحديد العبارة ونسخها.",
    seasonalTickerLabel: "ملاحظات موسمية",
    discoveryKicker: "استكشف بذكاء", discoveryTitle: "فلاتر الرحلة السريعة", resetFilters: "إعادة ضبط كل الفلاتر",
    colorFilterTitle: "استكشف حسب الألوان", continentFilterTitle: "القارات", climateFilterTitle: "المناخ والطابع",
    monthFilterTitle: "أفضل شهر للزيارة", budgetMaxLabel: "الميزانية اليومية القصوى", anyBudget: "أي ميزانية",
    durationLabel: "مدة الرحلة", anyDuration: "أي مدة", daysThree: "3 أيام", daysWeek: "أسبوع", daysTwoWeeks: "أسبوعان",
    quietPlaces: "أماكن هادئة بعيدة عن الزحام", flightDurationLabel: "مدة الطيران التقديرية", anyFlight: "كل المدد",
    flightUnderFour: "أقل من 4 ساعات", flightFourToEight: "4–8 ساعات", flightOverEight: "أكثر من 8 ساعات",
    useMyLocation: "استخدم موقعي", sortNearest: "رتب من الأقرب", locationLoading: "جارٍ تحديد موقعك...",
    locationUnavailable: "تعذر تحديد الموقع؛ نستخدم القاهرة كنقطة انطلاق.", locationDenied: "لم يُسمح باستخدام الموقع؛ نستخدم القاهرة.",
    locationReady: "تم تحديث نقطة الانطلاق.", spotlightTitle: "ترشيحات اليوم", spinGlobe: "لف الكرة الأرضية",
    nearestPick: "الأقرب إلى نقطة انطلاقك", monthPick: "مناسب لهذا الشهر", editorPick: "اختيار المحررين",
    openDetails: "افتح التفاصيل", randomPick: "وجهتك العشوائية", flightTime: "طيران تقديري",
    liveTimeDifference: "فرق {hours} ساعة {direction}", liveTimeAhead: "متقدمة", liveTimeBehind: "متأخرة",
    monthNames: "يناير,فبراير,مارس,أبريل,مايو,يونيو,يوليو,أغسطس,سبتمبر,أكتوبر,نوفمبر,ديسمبر",
    colorCoastal: "أزرق ساحلي", colorDesert: "ذهبي صحراوي", colorTropical: "أخضر استوائي", colorSnow: "أبيض ثلجي", colorUrban: "ألوان المدينة",
    climateCoastal: "ساحلي", climateMountain: "جبلي", climateDesert: "صحراوي", climateUrban: "حضري", climateHistoric: "تراثي",
    continentAfrica: "أفريقيا", continentEurope: "أوروبا", continentAsia: "آسيا", continentNorthAmerica: "أمريكا الشمالية",
    continentSouthAmerica: "أمريكا الجنوبية", continentOceania: "أوقيانوسيا",
    travelToolsKicker: "مركز تجهيز الرحلة", travelToolsTitle: "أدوات السفر التفاعلية",
    toolLauncherTitle: "اختر أداة", backToLandmarks: "العودة إلى المعالم",
    openSelectedLandmark: "عرض تفاصيل المعلم",
    travelToolsIntro: "قارن الوجهات، خطط ميزانيتك، واستعد لرحلتك في مكان واحد.",
    toolWeather: "الطقس", toolCompare: "مقارنة المعالم", toolCosts: "تكاليف المدن", toolPacking: "قائمة الشنطة", toolGame: "تحدي المعالم",
    weatherToolTitle: "طقس الوجهة مقابل القاهرة", weatherToolNote: "بيانات الطقس الحالية تعتمد على خدمة الطقس وقد لا تتوفر دون اتصال.",
    chooseDestination: "اختر معلماً", searchToolLandmarks: "ابحث عن معلم أو دولة...",
    toolSearchResults: "عدد النتائج: {count}", toolSearchNoResults: "لا توجد معالم مطابقة.",
    compareWeather: "قارن الطقس", weatherLoading: "جارٍ جلب درجات الحرارة...",
    weatherUnavailable: "تعذر جلب الطقس الآن. حاول مرة أخرى لاحقاً.", weatherResult: "الآن: {destination} {destinationTemp}°م · القاهرة {cairoTemp}°م.",
    wearCold: "الطقس بارد: معطف وملابس دافئة مناسبة.", wearCool: "طقس معتدل مائل للبرودة: جاكيت خفيف.", wearMild: "أجواء لطيفة: ملابس مريحة وحذاء مشي.", wearHot: "طقس حار: ملابس خفيفة وماء وغطاء للرأس.",
    comparatorTitle: "مقارنة معلمين جنباً إلى جنب", comparisonEstimateNote: "الميزانية ومدة الطيران تقديريتان للتخطيط الأولي.",
    landmarkOne: "المعلم الأول", landmarkTwo: "المعلم الثاني", compareMetric: "المعيار", metricCountry: "الدولة",
    metricHeight: "الارتفاع", metricArea: "العرض (إن توفر)", metricBudget: "ميزانية يومية تقريبية",
    metricFlight: "مدة الطيران من نقطة الانطلاق", metricCrowd: "الازدحام المتوقع", metricBestMonths: "أفضل أشهر الزيارة",
    crowdLow: "منخفض", crowdModerate: "متوسط", crowdHigh: "مرتفع", noData: "غير متوفر",
    cityCostsTitle: "مؤشر تكلفة المدينة", cityCostsNote: "مقارنة تقريبية للوجبة والتنقل والتذكرة بالدولار الأمريكي.",
    mealCost: "وجبة", transportCost: "تنقل", ticketCost: "تذكرة", dailyCost: "مجموع اليوم",
    packingTitle: "قائمة تجهيز ذكية", packingNote: "اختياراتك تُحفظ محلياً على هذا الجهاز.", packingDays: "عدد الأيام",
    generatePacking: "أنشئ قائمتي", addPackingItem: "أضف غرضاً خاصاً", addItem: "إضافة", packingItemPlaceholder: "مثال: شاحن إضافي",
    packingDaysInvalid: "أدخل مدة من يوم إلى 60 يوماً.", packingGenerated: "تم تحديث قائمة التجهيز.",
    packPassport: "جواز السفر والوثائق", packPhone: "الهاتف والشاحن", packMedicine: "الأدوية الشخصية",
    packWater: "زجاجة ماء قابلة لإعادة الاستخدام", packSun: "واقي شمس وقبعة", packWarm: "ملابس دافئة وطبقات إضافية",
    packRain: "معطف مطر خفيف", packShoes: "حذاء مشي مريح", packSwim: "ملابس سباحة", packAdapter: "محول كهربائي",
    guessGameTitle: "خمن المعلم من الصورة", gameScore: "نقاطك", gameHint: "تلميح: {country} · {category}",
    gameCorrect: "إجابة صحيحة! أحسنت.", gameIncorrect: "ليست هذه الإجابة. المعلم هو {name}.", nextQuestion: "السؤال التالي",
    gamePhotoLoading: "جارٍ تحميل صورة المعلم من ويكيميديا...",
    gamePhotoUnavailable: "تعذر تحميل صورة هذا المعلم؛ تظهر بطاقة توضيحية بدلاً منها.",
    spinBusy: "تدور الكرة الأرضية...", seasonGeneral: "راجع الطقس المحلي ومواعيد الزيارة الرسمية قبل الانطلاق.",
    storageUnavailable: "تعذر الحفظ على هذا الجهاز.",
    budgetEstimateNote: "الميزانية والازدحام والموسم تقديرات إرشادية؛ تحقق من المعلومات المحلية قبل السفر.",
    noSpotlight: "لا توجد معالم متاحة لهذه الفلاتر."
  },
  en: {
    liveRibbonKicker: "World explorer stats", liveRibbonTitle: "The world at a glance",
    statLandmarks: "landmarks", statCountries: "countries", statContinents: "continents", statTallest: "tallest landmark",
    dailyWonderLabel: "Daily wonder", exploreLandmark: "Explore this landmark",
    worldTimeTitle: "Local time around the world", searchTimeZones: "Search a city or time zone...",
    searchTimeZonesLabel: "Search cities and time zones", timeZoneResults: "Time zone search results",
    timeZoneAdded: "Time zone added.", timeZoneAlreadyShown: "This time zone is already shown.",
    timeZoneNoResults: "No matching time zones.", removeTimeZone: "Remove time zone",
    globalGreetingTitle: "A greeting from around the world",
    copyGreeting: "Copy greeting", greetingCopied: "Greeting copied.", greetingCopyFailed: "Could not copy; select and copy the phrase manually.",
    seasonalTickerLabel: "Seasonal notes",
    discoveryKicker: "Explore smarter", discoveryTitle: "Quick discovery filters", resetFilters: "Reset all filters",
    colorFilterTitle: "Explore by color", continentFilterTitle: "Continents", climateFilterTitle: "Climate & setting",
    monthFilterTitle: "Best month to visit", budgetMaxLabel: "Maximum daily budget", anyBudget: "Any budget",
    durationLabel: "Trip duration", anyDuration: "Any duration", daysThree: "3 days", daysWeek: "One week", daysTwoWeeks: "Two weeks",
    quietPlaces: "Quiet places away from crowds", flightDurationLabel: "Estimated flight time", anyFlight: "Any duration",
    flightUnderFour: "Under 4 hours", flightFourToEight: "4–8 hours", flightOverEight: "Over 8 hours",
    useMyLocation: "Use my location", sortNearest: "Sort nearest first", locationLoading: "Finding your location...",
    locationUnavailable: "Could not locate you; using Cairo as the starting point.", locationDenied: "Location permission was denied; using Cairo.",
    locationReady: "Starting point updated.", spotlightTitle: "Today's spotlight", spinGlobe: "Spin the Globe",
    nearestPick: "Nearest to your starting point", monthPick: "A good fit this month", editorPick: "Editor's pick",
    openDetails: "Open details", randomPick: "Your random destination", flightTime: "Est. flight",
    liveTimeDifference: "{hours} hours {direction} your device", liveTimeAhead: "ahead of", liveTimeBehind: "behind",
    monthNames: "January,February,March,April,May,June,July,August,September,October,November,December",
    colorCoastal: "Coastal blue", colorDesert: "Desert gold", colorTropical: "Tropical green", colorSnow: "Snow white", colorUrban: "Urban vibrant",
    climateCoastal: "Coastal", climateMountain: "Mountain", climateDesert: "Desert", climateUrban: "Urban", climateHistoric: "Historic",
    continentAfrica: "Africa", continentEurope: "Europe", continentAsia: "Asia", continentNorthAmerica: "North America",
    continentSouthAmerica: "South America", continentOceania: "Oceania",
    travelToolsKicker: "Plan your next trip", travelToolsTitle: "Interactive travel tools",
    toolLauncherTitle: "Choose a tool", backToLandmarks: "Back to landmarks",
    openSelectedLandmark: "View landmark details",
    travelToolsIntro: "Compare destinations, plan your budget, and get ready for your trip in one place.",
    toolWeather: "Weather", toolCompare: "Compare landmarks", toolCosts: "City costs", toolPacking: "Packing list", toolGame: "Landmark quiz",
    weatherToolTitle: "Destination weather vs. Cairo", weatherToolNote: "Live weather depends on the weather service and may be unavailable offline.",
    chooseDestination: "Choose a landmark", searchToolLandmarks: "Search landmarks or countries...",
    toolSearchResults: "{count} results", toolSearchNoResults: "No matching landmarks.",
    compareWeather: "Compare weather", weatherLoading: "Loading current temperatures...",
    weatherUnavailable: "Could not load weather right now. Please try again later.", weatherResult: "Now: {destination} {destinationTemp}°C · Cairo {cairoTemp}°C.",
    wearCold: "Cold: pack a coat and warm layers.", wearCool: "Cool: bring a light jacket.", wearMild: "Mild: comfortable clothes and walking shoes.", wearHot: "Hot: light clothing, water, and a hat.",
    comparatorTitle: "Side-by-side landmark comparison", comparisonEstimateNote: "Budgets and flight times are planning estimates.",
    landmarkOne: "Landmark one", landmarkTwo: "Landmark two", compareMetric: "Metric", metricCountry: "Country",
    metricHeight: "Height", metricArea: "Width (if available)", metricBudget: "Approx. daily budget",
    metricFlight: "Est. flight from starting point", metricCrowd: "Expected crowd level", metricBestMonths: "Best months to visit",
    crowdLow: "Low", crowdModerate: "Moderate", crowdHigh: "High", noData: "Not available",
    cityCostsTitle: "City cost pulse", cityCostsNote: "Approximate meal, transport, and ticket costs in US dollars.",
    mealCost: "Meal", transportCost: "Transport", ticketCost: "Ticket", dailyCost: "Daily total",
    packingTitle: "Smart packing checklist", packingNote: "Your checklist is saved locally on this device.", packingDays: "Number of days",
    generatePacking: "Generate my list", addPackingItem: "Add a custom item", addItem: "Add", packingItemPlaceholder: "e.g. Spare charger",
    packingDaysInvalid: "Enter a trip length from 1 to 60 days.", packingGenerated: "Packing checklist updated.",
    packPassport: "Passport and travel documents", packPhone: "Phone and charger", packMedicine: "Personal medication",
    packWater: "Reusable water bottle", packSun: "Sunscreen and hat", packWarm: "Warm clothes and extra layers",
    packRain: "Light rain jacket", packShoes: "Comfortable walking shoes", packSwim: "Swimwear", packAdapter: "Power adapter",
    guessGameTitle: "Guess the landmark from its photo", gameScore: "Score", gameHint: "Hint: {country} · {category}",
    gameCorrect: "Correct! Nice guess.", gameIncorrect: "Not quite. The landmark is {name}.", nextQuestion: "Next question",
    gamePhotoLoading: "Loading a landmark photo from Wikimedia...",
    gamePhotoUnavailable: "This photo could not be loaded; an illustrated card is shown instead.",
    spinBusy: "Spinning the globe...", seasonGeneral: "Check local weather and official opening information before you go.",
    storageUnavailable: "This device could not save the item.",
    budgetEstimateNote: "Budget, crowd, and seasonal data are planning estimates; check locally before you travel.",
    noSpotlight: "No landmarks match these filters."
  }
};
Object.entries(homepageTravelTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});
const homepageQuickTranslations = {
  es: {
    liveRibbonKicker: "Datos del explorador mundial", liveRibbonTitle: "El mundo de un vistazo",
    statLandmarks: "lugares", statCountries: "países", statContinents: "continentes", statTallest: "lugar más alto",
    dailyWonderLabel: "Curiosidad del día", exploreLandmark: "Explorar este lugar",
    worldTimeTitle: "Hora local en el mundo", searchTimeZones: "Buscar ciudad o zona horaria...",
    searchTimeZonesLabel: "Buscar ciudades y zonas horarias", globalGreetingTitle: "Un saludo desde el mundo",
    discoveryKicker: "Explora mejor", discoveryTitle: "Filtros rápidos de viaje", resetFilters: "Restablecer filtros",
    colorFilterTitle: "Explorar por color", continentFilterTitle: "Continentes", climateFilterTitle: "Clima y entorno",
    monthFilterTitle: "Mejor mes para visitar", budgetMaxLabel: "Presupuesto diario máximo", anyBudget: "Cualquier presupuesto",
    durationLabel: "Duración del viaje", anyDuration: "Cualquier duración", daysThree: "3 días", daysWeek: "Una semana",
    daysTwoWeeks: "Dos semanas", quietPlaces: "Lugares tranquilos y sin multitudes",
    flightDurationLabel: "Duración estimada del vuelo", anyFlight: "Cualquier duración", flightUnderFour: "Menos de 4 horas",
    flightFourToEight: "4–8 horas", flightOverEight: "Más de 8 horas", useMyLocation: "Usar mi ubicación",
    sortNearest: "Ordenar por cercanía", spotlightTitle: "Selección de hoy", spinGlobe: "Girar el globo",
    travelToolsKicker: "Prepara tu próximo viaje", travelToolsTitle: "Herramientas de viaje interactivas",
    toolLauncherTitle: "Elige una herramienta", backToLandmarks: "Volver a los lugares",
    toolWeather: "Clima", toolCompare: "Comparar lugares", toolCosts: "Costes urbanos",
    toolPacking: "Equipaje", toolGame: "Reto de lugares", searchToolLandmarks: "Buscar lugares o países...",
    noData: "No disponible"
  },
  ru: {
    liveRibbonKicker: "Статистика исследователя мира", liveRibbonTitle: "Мир одним взглядом",
    statLandmarks: "достопримечательностей", statCountries: "стран", statContinents: "континентов", statTallest: "самая высокая",
    dailyWonderLabel: "Факт дня", exploreLandmark: "Открыть достопримечательность",
    worldTimeTitle: "Местное время в мире", searchTimeZones: "Поиск города или часового пояса...",
    searchTimeZonesLabel: "Поиск городов и часовых поясов", globalGreetingTitle: "Приветствие со всего мира",
    discoveryKicker: "Исследуйте с умом", discoveryTitle: "Быстрые фильтры путешествий", resetFilters: "Сбросить фильтры",
    colorFilterTitle: "Выбор по цвету", continentFilterTitle: "Континенты", climateFilterTitle: "Климат и местность",
    monthFilterTitle: "Лучший месяц для поездки", budgetMaxLabel: "Максимальный бюджет в день", anyBudget: "Любой бюджет",
    durationLabel: "Длительность поездки", anyDuration: "Любая длительность", daysThree: "3 дня", daysWeek: "Неделя",
    daysTwoWeeks: "Две недели", quietPlaces: "Тихие места без толп",
    flightDurationLabel: "Примерное время полёта", anyFlight: "Любая длительность", flightUnderFour: "Менее 4 часов",
    flightFourToEight: "4–8 часов", flightOverEight: "Более 8 часов", useMyLocation: "Использовать моё местоположение",
    sortNearest: "Сначала ближайшие", spotlightTitle: "Выбор дня", spinGlobe: "Вращать глобус",
    travelToolsKicker: "Подготовьтесь к поездке", travelToolsTitle: "Интерактивные инструменты для путешествий",
    toolLauncherTitle: "Выберите инструмент", backToLandmarks: "Назад к достопримечательностям",
    toolWeather: "Погода", toolCompare: "Сравнить достопримечательности", toolCosts: "Расходы в городе",
    toolPacking: "Список вещей", toolGame: "Викторина о местах", searchToolLandmarks: "Поиск достопримечательностей или стран...",
    noData: "Нет данных"
  },
  zh: {
    liveRibbonKicker: "世界探索统计", liveRibbonTitle: "一览世界",
    statLandmarks: "处景点", statCountries: "个国家", statContinents: "大洲", statTallest: "最高景点",
    dailyWonderLabel: "每日奇闻", exploreLandmark: "探索此景点",
    worldTimeTitle: "世界各地当地时间", searchTimeZones: "搜索城市或时区...",
    searchTimeZonesLabel: "搜索城市和时区", globalGreetingTitle: "来自世界各地的问候",
    discoveryKicker: "聪明探索", discoveryTitle: "快速旅行筛选", resetFilters: "重置所有筛选",
    colorFilterTitle: "按色彩探索", continentFilterTitle: "大洲", climateFilterTitle: "气候与环境",
    monthFilterTitle: "最佳旅行月份", budgetMaxLabel: "每日最高预算", anyBudget: "不限预算",
    durationLabel: "旅行时长", anyDuration: "不限时长", daysThree: "3天", daysWeek: "一周",
    daysTwoWeeks: "两周", quietPlaces: "远离人群的宁静之地",
    flightDurationLabel: "预计飞行时间", anyFlight: "不限时长", flightUnderFour: "少于4小时",
    flightFourToEight: "4–8小时", flightOverEight: "超过8小时", useMyLocation: "使用我的位置",
    sortNearest: "按距离从近到远", spotlightTitle: "今日推荐", spinGlobe: "转动地球仪",
    travelToolsKicker: "规划下一次旅行", travelToolsTitle: "互动旅行工具",
    toolLauncherTitle: "选择工具", backToLandmarks: "返回景点",
    toolWeather: "天气", toolCompare: "景点比较", toolCosts: "城市花费",
    toolPacking: "行李清单", toolGame: "景点挑战", searchToolLandmarks: "搜索景点或国家...",
    noData: "暂无数据"
  },
  fr: {
    liveRibbonKicker: "Statistiques de l’explorateur du monde", liveRibbonTitle: "Le monde en un coup d’œil",
    statLandmarks: "sites", statCountries: "pays", statContinents: "continents", statTallest: "site le plus élevé",
    dailyWonderLabel: "Le saviez-vous ?", exploreLandmark: "Découvrir ce site",
    worldTimeTitle: "Heure locale dans le monde", searchTimeZones: "Rechercher une ville ou un fuseau horaire...",
    searchTimeZonesLabel: "Rechercher des villes et des fuseaux horaires", globalGreetingTitle: "Un bonjour du monde entier",
    discoveryKicker: "Explorez mieux", discoveryTitle: "Filtres de voyage rapides", resetFilters: "Réinitialiser les filtres",
    colorFilterTitle: "Explorer par couleur", continentFilterTitle: "Continents", climateFilterTitle: "Climat et cadre",
    monthFilterTitle: "Meilleur mois pour partir", budgetMaxLabel: "Budget quotidien maximal", anyBudget: "Tous les budgets",
    durationLabel: "Durée du voyage", anyDuration: "Toutes les durées", daysThree: "3 jours", daysWeek: "Une semaine",
    daysTwoWeeks: "Deux semaines", quietPlaces: "Lieux calmes loin de la foule",
    flightDurationLabel: "Durée de vol estimée", anyFlight: "Toutes les durées", flightUnderFour: "Moins de 4 heures",
    flightFourToEight: "4–8 heures", flightOverEight: "Plus de 8 heures", useMyLocation: "Utiliser ma position",
    sortNearest: "Trier par proximité", spotlightTitle: "À la une aujourd’hui", spinGlobe: "Faire tourner le globe",
    travelToolsKicker: "Préparez votre prochain voyage", travelToolsTitle: "Outils de voyage interactifs",
    toolLauncherTitle: "Choisir un outil", backToLandmarks: "Retour aux sites",
    toolWeather: "Météo", toolCompare: "Comparer les sites", toolCosts: "Coût de la ville",
    toolPacking: "Liste de bagages", toolGame: "Défi des sites", searchToolLandmarks: "Rechercher des sites ou des pays...",
    noData: "Indisponible"
  },
  ja: {
    liveRibbonKicker: "世界探訪の統計", liveRibbonTitle: "ひと目でわかる世界",
    statLandmarks: "件の名所", statCountries: "か国", statContinents: "大陸", statTallest: "最も高い名所",
    dailyWonderLabel: "今日の豆知識", exploreLandmark: "この名所を探す",
    worldTimeTitle: "世界各地の現地時刻", searchTimeZones: "都市またはタイムゾーンを検索...",
    searchTimeZonesLabel: "都市とタイムゾーンを検索", globalGreetingTitle: "世界からのあいさつ",
    discoveryKicker: "賢く旅先を探す", discoveryTitle: "旅先のクイックフィルター", resetFilters: "すべての条件をリセット",
    colorFilterTitle: "色から探す", continentFilterTitle: "大陸", climateFilterTitle: "気候と景観",
    monthFilterTitle: "旅行に最適な月", budgetMaxLabel: "1日の予算上限", anyBudget: "予算を指定しない",
    durationLabel: "旅行日数", anyDuration: "日数を指定しない", daysThree: "3日間", daysWeek: "1週間",
    daysTwoWeeks: "2週間", quietPlaces: "混雑を避けて静かに過ごせる場所",
    flightDurationLabel: "推定飛行時間", anyFlight: "時間を指定しない", flightUnderFour: "4時間未満",
    flightFourToEight: "4～8時間", flightOverEight: "8時間超", useMyLocation: "現在地を使用",
    sortNearest: "近い順に並べ替え", spotlightTitle: "今日のおすすめ", spinGlobe: "地球儀を回す",
    travelToolsKicker: "次の旅を計画", travelToolsTitle: "インタラクティブ旅行ツール",
    toolLauncherTitle: "ツールを選択", backToLandmarks: "名所一覧に戻る",
    toolWeather: "天気", toolCompare: "名所を比較", toolCosts: "都市の費用",
    toolPacking: "持ち物リスト", toolGame: "名所クイズ", searchToolLandmarks: "名所または国を検索...",
    noData: "データなし"
  },
  ko: {
    liveRibbonKicker: "세계 탐험 통계", liveRibbonTitle: "한눈에 보는 세계",
    statLandmarks: "개 명소", statCountries: "개국", statContinents: "개 대륙", statTallest: "가장 높은 명소",
    dailyWonderLabel: "오늘의 놀라운 사실", exploreLandmark: "이 명소 둘러보기",
    worldTimeTitle: "세계 각지의 현지 시각", searchTimeZones: "도시 또는 시간대 검색...",
    searchTimeZonesLabel: "도시와 시간대 검색", globalGreetingTitle: "세계에서 온 인사",
    discoveryKicker: "더 스마트하게 탐험하기", discoveryTitle: "빠른 여행 필터", resetFilters: "모든 필터 초기화",
    colorFilterTitle: "색상으로 탐색", continentFilterTitle: "대륙", climateFilterTitle: "기후와 환경",
    monthFilterTitle: "여행하기 좋은 달", budgetMaxLabel: "하루 최대 예산", anyBudget: "예산 무관",
    durationLabel: "여행 기간", anyDuration: "기간 무관", daysThree: "3일", daysWeek: "1주일",
    daysTwoWeeks: "2주일", quietPlaces: "붐비지 않는 조용한 장소",
    flightDurationLabel: "예상 비행 시간", anyFlight: "시간 무관", flightUnderFour: "4시간 미만",
    flightFourToEight: "4~8시간", flightOverEight: "8시간 초과", useMyLocation: "내 위치 사용",
    sortNearest: "가까운 순으로 정렬", spotlightTitle: "오늘의 추천", spinGlobe: "지구본 돌리기",
    travelToolsKicker: "다음 여행 준비하기", travelToolsTitle: "인터랙티브 여행 도구",
    toolLauncherTitle: "도구 선택", backToLandmarks: "명소로 돌아가기",
    toolWeather: "날씨", toolCompare: "명소 비교", toolCosts: "도시 비용",
    toolPacking: "짐 목록", toolGame: "명소 퀴즈", searchToolLandmarks: "명소 또는 국가 검색...",
    noData: "정보 없음"
  }
};
Object.entries(homepageQuickTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});
const homepageToolTranslations = {
  es: {
    timeZoneResults: "Resultados de búsqueda de zonas horarias", timeZoneAdded: "Zona horaria añadida.",
    timeZoneAlreadyShown: "Esta zona horaria ya está visible.", timeZoneNoResults: "No se encontraron zonas horarias.",
    removeTimeZone: "Quitar zona horaria", copyGreeting: "Copiar saludo", greetingCopied: "Saludo copiado.",
    greetingCopyFailed: "No se pudo copiar; selecciona y copia la frase manualmente.", seasonalTickerLabel: "Notas de temporada",
    locationLoading: "Buscando tu ubicación...", locationUnavailable: "No se pudo obtener tu ubicación; se usará El Cairo.",
    locationDenied: "No se permitió acceder a la ubicación; se usará El Cairo.", locationReady: "Punto de partida actualizado.",
    nearestPick: "Más cercano a tu punto de partida", monthPick: "Ideal para este mes", editorPick: "Recomendación editorial",
    openDetails: "Ver detalles", randomPick: "Tu destino al azar", flightTime: "Vuelo aprox.",
    liveTimeDifference: "{hours} horas {direction} respecto a tu dispositivo", liveTimeAhead: "por delante", liveTimeBehind: "por detrás",
    monthNames: "enero,febrero,marzo,abril,mayo,junio,julio,agosto,septiembre,octubre,noviembre,diciembre",
    colorCoastal: "Azul costero", colorDesert: "Dorado desértico", colorTropical: "Verde tropical", colorSnow: "Blanco nieve", colorUrban: "Colores urbanos",
    climateCoastal: "Costero", climateMountain: "Montaña", climateDesert: "Desértico", climateUrban: "Urbano", climateHistoric: "Histórico",
    continentAfrica: "África", continentEurope: "Europa", continentAsia: "Asia", continentNorthAmerica: "América del Norte",
    continentSouthAmerica: "América del Sur", continentOceania: "Oceanía", openSelectedLandmark: "Ver detalles del lugar",
    travelToolsIntro: "Compara destinos, calcula tu presupuesto y prepara tu viaje en un solo lugar.",
    weatherToolTitle: "Clima del destino frente a El Cairo", weatherToolNote: "El tiempo actual depende del servicio meteorológico y puede no estar disponible sin conexión.",
    chooseDestination: "Elige un lugar", toolSearchResults: "{count} resultados", toolSearchNoResults: "No hay lugares coincidentes.",
    compareWeather: "Comparar el clima", weatherResult: "Ahora: {destination} {destinationTemp}°C · El Cairo {cairoTemp}°C.",
    comparatorTitle: "Comparación de dos lugares", comparisonEstimateNote: "El presupuesto y el vuelo son estimaciones orientativas.",
    landmarkOne: "Primer lugar", landmarkTwo: "Segundo lugar", compareMetric: "Criterio", metricCountry: "País",
    metricHeight: "Altura", metricArea: "Anchura (si está disponible)", metricBudget: "Presupuesto diario aprox.",
    metricFlight: "Vuelo estimado desde el punto de partida", metricCrowd: "Afluencia prevista", metricBestMonths: "Mejores meses para visitar",
    crowdLow: "Baja", crowdModerate: "Media", crowdHigh: "Alta",
    cityCostsTitle: "Coste de vida en la ciudad", cityCostsNote: "Costes aproximados de comida, transporte y entrada en dólares estadounidenses.",
    mealCost: "Comida", transportCost: "Transporte", ticketCost: "Entrada", dailyCost: "Total diario",
    packingTitle: "Lista inteligente de equipaje", packingNote: "La lista se guarda localmente en este dispositivo.",
    packingDays: "Número de días", generatePacking: "Crear mi lista", addPackingItem: "Añadir artículo personalizado",
    addItem: "Añadir", packingItemPlaceholder: "Ej.: cargador de repuesto",
    packingDaysInvalid: "Introduce una duración de entre 1 y 60 días.", packingGenerated: "Lista de equipaje actualizada.",
    packPassport: "Pasaporte y documentos de viaje", packPhone: "Teléfono y cargador", packMedicine: "Medicamentos personales",
    packWater: "Botella de agua reutilizable", packSun: "Protector solar y sombrero", packWarm: "Ropa de abrigo y capas extra",
    packRain: "Chaqueta ligera para la lluvia", packShoes: "Calzado cómodo para caminar", packSwim: "Traje de baño", packAdapter: "Adaptador de corriente",
    guessGameTitle: "Adivina el lugar por su foto", gameScore: "Puntuación", gameHint: "Pista: {country} · {category}",
    gameCorrect: "¡Correcto! Muy bien.", gameIncorrect: "No es esa. El lugar es {name}.", nextQuestion: "Siguiente pregunta",
    gamePhotoLoading: "Cargando una foto del lugar desde Wikimedia...", gamePhotoUnavailable: "No se pudo cargar la foto; se muestra una tarjeta ilustrada.",
    spinBusy: "Girando el globo...", seasonGeneral: "Consulta el clima local y los horarios oficiales antes de ir.",
    storageUnavailable: "No se pudo guardar en este dispositivo.",
    budgetEstimateNote: "El presupuesto, la afluencia y la temporada son estimaciones; comprueba la información local antes de viajar.",
    noSpotlight: "Ningún lugar coincide con estos filtros."
  },
  ru: {
    timeZoneResults: "Результаты поиска часовых поясов", timeZoneAdded: "Часовой пояс добавлен.",
    timeZoneAlreadyShown: "Этот часовой пояс уже отображается.", timeZoneNoResults: "Часовые пояса не найдены.",
    removeTimeZone: "Убрать часовой пояс", copyGreeting: "Скопировать приветствие", greetingCopied: "Приветствие скопировано.",
    greetingCopyFailed: "Не удалось скопировать; выделите и скопируйте фразу вручную.", seasonalTickerLabel: "Сезонные заметки",
    locationLoading: "Определяем ваше местоположение...", locationUnavailable: "Не удалось определить местоположение; используем Каир.",
    locationDenied: "Доступ к местоположению запрещён; используем Каир.", locationReady: "Начальная точка обновлена.",
    nearestPick: "Ближе всего к начальной точке", monthPick: "Подходит для этого месяца", editorPick: "Выбор редакции",
    openDetails: "Подробнее", randomPick: "Случайное направление", flightTime: "Время полёта",
    liveTimeDifference: "На {hours} ч. {direction} относительно устройства", liveTimeAhead: "вперёд", liveTimeBehind: "назад",
    monthNames: "январь,февраль,март,апрель,май,июнь,июль,август,сентябрь,октябрь,ноябрь,декабрь",
    colorCoastal: "Прибрежный синий", colorDesert: "Пустынное золото", colorTropical: "Тропическая зелень", colorSnow: "Снежный белый", colorUrban: "Городские краски",
    climateCoastal: "Прибрежный", climateMountain: "Горный", climateDesert: "Пустынный", climateUrban: "Городской", climateHistoric: "Исторический",
    continentAfrica: "Африка", continentEurope: "Европа", continentAsia: "Азия", continentNorthAmerica: "Северная Америка",
    continentSouthAmerica: "Южная Америка", continentOceania: "Океания", openSelectedLandmark: "Открыть описание достопримечательности",
    travelToolsIntro: "Сравнивайте направления, планируйте бюджет и готовьтесь к поездке в одном месте.",
    weatherToolTitle: "Погода в месте поездки и Каире", weatherToolNote: "Текущая погода зависит от сервиса и может быть недоступна офлайн.",
    chooseDestination: "Выберите достопримечательность", toolSearchResults: "Результатов: {count}",
    toolSearchNoResults: "Подходящих достопримечательностей нет.", compareWeather: "Сравнить погоду",
    weatherResult: "Сейчас: {destination} {destinationTemp}°C · Каир {cairoTemp}°C.",
    comparatorTitle: "Сравнение достопримечательностей", comparisonEstimateNote: "Бюджет и время полёта указаны приблизительно.",
    landmarkOne: "Первая достопримечательность", landmarkTwo: "Вторая достопримечательность", compareMetric: "Показатель",
    metricCountry: "Страна", metricHeight: "Высота", metricArea: "Ширина (если известна)",
    metricBudget: "Примерный бюджет в день", metricFlight: "Полёт от начальной точки",
    metricCrowd: "Ожидаемая загруженность", metricBestMonths: "Лучшие месяцы для поездки",
    crowdLow: "Низкая", crowdModerate: "Средняя", crowdHigh: "Высокая",
    cityCostsTitle: "Расходы в городе", cityCostsNote: "Примерная стоимость еды, транспорта и билета в долларах США.",
    mealCost: "Еда", transportCost: "Транспорт", ticketCost: "Билет", dailyCost: "Итого за день",
    packingTitle: "Список вещей для поездки", packingNote: "Список сохранён на этом устройстве.",
    packingDays: "Количество дней", generatePacking: "Составить список", addPackingItem: "Добавить свой предмет",
    addItem: "Добавить", packingItemPlaceholder: "Например: запасное зарядное устройство",
    packingDaysInvalid: "Укажите поездку от 1 до 60 дней.", packingGenerated: "Список вещей обновлён.",
    packPassport: "Паспорт и документы", packPhone: "Телефон и зарядное устройство", packMedicine: "Личные лекарства",
    packWater: "Многоразовая бутылка для воды", packSun: "Солнцезащитный крем и головной убор",
    packWarm: "Тёплая одежда и дополнительные слои", packRain: "Лёгкая непромокаемая куртка",
    packShoes: "Удобная обувь для ходьбы", packSwim: "Купальник", packAdapter: "Адаптер питания",
    guessGameTitle: "Угадай достопримечательность по фото", gameScore: "Очки",
    gameHint: "Подсказка: {country} · {category}", gameCorrect: "Верно! Отлично.", gameIncorrect: "Неверно. Это {name}.",
    nextQuestion: "Следующий вопрос", gamePhotoLoading: "Загружаем фото достопримечательности из Wikimedia...",
    gamePhotoUnavailable: "Не удалось загрузить фото; вместо него показана иллюстрированная карточка.",
    spinBusy: "Вращаем глобус...", seasonGeneral: "Перед поездкой проверьте местную погоду и официальное расписание.",
    storageUnavailable: "Не удалось сохранить данные на этом устройстве.",
    budgetEstimateNote: "Бюджет, загруженность и сезонность указаны приблизительно; уточняйте местную информацию.",
    noSpotlight: "По этим фильтрам достопримечательностей не найдено."
  },
  zh: {
    timeZoneResults: "时区搜索结果", timeZoneAdded: "已添加时区。", timeZoneAlreadyShown: "此时区已显示。",
    timeZoneNoResults: "没有匹配的时区。", removeTimeZone: "移除此时区", copyGreeting: "复制问候语",
    greetingCopied: "问候语已复制。", greetingCopyFailed: "无法复制，请手动选择并复制。",
    seasonalTickerLabel: "季节提示", locationLoading: "正在定位...",
    locationUnavailable: "无法获取位置；将使用开罗作为起点。", locationDenied: "位置权限被拒绝；将使用开罗。",
    locationReady: "起点已更新。", nearestPick: "距离起点最近", monthPick: "适合本月出行",
    editorPick: "编辑推荐", openDetails: "查看详情", randomPick: "随机目的地", flightTime: "预计飞行",
    liveTimeDifference: "比设备时间{direction}{hours}小时", liveTimeAhead: "快", liveTimeBehind: "慢",
    monthNames: "一月,二月,三月,四月,五月,六月,七月,八月,九月,十月,十一月,十二月",
    colorCoastal: "海岸蓝", colorDesert: "沙漠金", colorTropical: "热带绿", colorSnow: "雪白", colorUrban: "都市缤纷",
    climateCoastal: "海岸", climateMountain: "山地", climateDesert: "沙漠", climateUrban: "都市", climateHistoric: "历史古迹",
    continentAfrica: "非洲", continentEurope: "欧洲", continentAsia: "亚洲", continentNorthAmerica: "北美洲",
    continentSouthAmerica: "南美洲", continentOceania: "大洋洲", openSelectedLandmark: "查看景点详情",
    travelToolsIntro: "在一个地方比较目的地、规划预算并准备旅行。",
    weatherToolTitle: "目的地天气与开罗对比", weatherToolNote: "当前天气由天气服务提供，离线时可能无法使用。",
    chooseDestination: "选择景点", toolSearchResults: "找到{count}项结果",
    toolSearchNoResults: "没有匹配的景点。", compareWeather: "比较天气",
    weatherResult: "当前：{destination} {destinationTemp}°C · 开罗 {cairoTemp}°C。",
    comparatorTitle: "景点并排比较", comparisonEstimateNote: "预算和飞行时间仅供规划参考。",
    landmarkOne: "景点一", landmarkTwo: "景点二", compareMetric: "比较项目",
    metricCountry: "国家", metricHeight: "高度", metricArea: "宽度（如有数据）",
    metricBudget: "每日预算估算", metricFlight: "从起点出发的预计飞行时间",
    metricCrowd: "预计拥挤程度", metricBestMonths: "最佳参观月份",
    crowdLow: "低", crowdModerate: "中", crowdHigh: "高",
    cityCostsTitle: "城市消费对比", cityCostsNote: "餐饮、交通和门票费用为美元估算。",
    mealCost: "餐饮", transportCost: "交通", ticketCost: "门票", dailyCost: "每日合计",
    packingTitle: "智能行李清单", packingNote: "清单保存在此设备上。",
    packingDays: "旅行天数", generatePacking: "生成清单", addPackingItem: "添加自定义物品",
    addItem: "添加", packingItemPlaceholder: "例如：备用充电器",
    packingDaysInvalid: "请输入1至60天的旅行时长。", packingGenerated: "行李清单已更新。",
    packPassport: "护照和旅行证件", packPhone: "手机和充电器", packMedicine: "个人药品",
    packWater: "可重复使用的水瓶", packSun: "防晒霜和帽子", packWarm: "保暖衣物和额外衣层",
    packRain: "轻便雨衣", packShoes: "舒适的步行鞋", packSwim: "泳衣", packAdapter: "电源转换插头",
    guessGameTitle: "看图猜景点", gameScore: "得分", gameHint: "提示：{country} · {category}",
    gameCorrect: "答对了！", gameIncorrect: "答错了，正确答案是{name}。", nextQuestion: "下一题",
    gamePhotoLoading: "正在从维基共享资源加载景点图片...",
    gamePhotoUnavailable: "无法加载图片，现显示插画卡片。",
    spinBusy: "正在旋转地球仪...", seasonGeneral: "出发前请查看当地天气和官方开放时间。",
    storageUnavailable: "无法在此设备上保存。",
    budgetEstimateNote: "预算、拥挤程度和季节信息均为估算，请出行前核实当地信息。",
    noSpotlight: "没有景点符合这些筛选条件。"
  },
  fr: {
    timeZoneResults: "Résultats de recherche des fuseaux horaires", timeZoneAdded: "Fuseau horaire ajouté.",
    timeZoneAlreadyShown: "Ce fuseau horaire est déjà affiché.", timeZoneNoResults: "Aucun fuseau horaire correspondant.",
    removeTimeZone: "Supprimer le fuseau horaire", copyGreeting: "Copier le message", greetingCopied: "Message copié.",
    greetingCopyFailed: "Copie impossible ; sélectionnez et copiez la phrase manuellement.",
    seasonalTickerLabel: "Notes saisonnières", locationLoading: "Localisation en cours...",
    locationUnavailable: "Position introuvable ; Le Caire est utilisé comme point de départ.",
    locationDenied: "Accès à la position refusé ; Le Caire est utilisé.", locationReady: "Point de départ mis à jour.",
    nearestPick: "Le plus proche de votre point de départ", monthPick: "Adapté à ce mois",
    editorPick: "Le choix de la rédaction", openDetails: "Voir les détails", randomPick: "Votre destination au hasard",
    flightTime: "Vol estimé", liveTimeDifference: "{hours} h {direction} par rapport à votre appareil",
    liveTimeAhead: "d’avance", liveTimeBehind: "de retard",
    monthNames: "janvier,février,mars,avril,mai,juin,juillet,août,septembre,octobre,novembre,décembre",
    colorCoastal: "Bleu côtier", colorDesert: "Or du désert", colorTropical: "Vert tropical",
    colorSnow: "Blanc neige", colorUrban: "Couleurs urbaines",
    climateCoastal: "Côtier", climateMountain: "Montagneux", climateDesert: "Désertique", climateUrban: "Urbain", climateHistoric: "Historique",
    continentAfrica: "Afrique", continentEurope: "Europe", continentAsia: "Asie", continentNorthAmerica: "Amérique du Nord",
    continentSouthAmerica: "Amérique du Sud", continentOceania: "Océanie", openSelectedLandmark: "Voir les détails du site",
    travelToolsIntro: "Comparez les destinations, préparez votre budget et organisez votre voyage au même endroit.",
    weatherToolTitle: "Météo de la destination et du Caire", weatherToolNote: "La météo actuelle dépend du service et peut être indisponible hors ligne.",
    chooseDestination: "Choisir un site", toolSearchResults: "{count} résultats",
    toolSearchNoResults: "Aucun site correspondant.", compareWeather: "Comparer la météo",
    weatherResult: "Actuellement : {destination} {destinationTemp}°C · Le Caire {cairoTemp}°C.",
    comparatorTitle: "Comparer deux sites", comparisonEstimateNote: "Le budget et les vols sont des estimations.",
    landmarkOne: "Premier site", landmarkTwo: "Deuxième site", compareMetric: "Critère",
    metricCountry: "Pays", metricHeight: "Hauteur", metricArea: "Largeur (si disponible)",
    metricBudget: "Budget quotidien estimé", metricFlight: "Vol estimé depuis le point de départ",
    metricCrowd: "Affluence prévue", metricBestMonths: "Meilleurs mois de visite",
    crowdLow: "Faible", crowdModerate: "Modérée", crowdHigh: "Élevée",
    cityCostsTitle: "Coût de la vie en ville", cityCostsNote: "Coûts estimés des repas, transports et billets en dollars américains.",
    mealCost: "Repas", transportCost: "Transport", ticketCost: "Billet", dailyCost: "Total par jour",
    packingTitle: "Liste de bagages intelligente", packingNote: "Votre liste est enregistrée sur cet appareil.",
    packingDays: "Nombre de jours", generatePacking: "Créer ma liste", addPackingItem: "Ajouter un article personnalisé",
    addItem: "Ajouter", packingItemPlaceholder: "Ex. : chargeur de secours",
    packingDaysInvalid: "Indiquez une durée de 1 à 60 jours.", packingGenerated: "Liste de bagages mise à jour.",
    packPassport: "Passeport et documents de voyage", packPhone: "Téléphone et chargeur", packMedicine: "Médicaments personnels",
    packWater: "Gourde réutilisable", packSun: "Crème solaire et chapeau", packWarm: "Vêtements chauds et couches supplémentaires",
    packRain: "Veste de pluie légère", packShoes: "Chaussures de marche confortables", packSwim: "Maillot de bain", packAdapter: "Adaptateur électrique",
    guessGameTitle: "Devinez le site sur la photo", gameScore: "Score", gameHint: "Indice : {country} · {category}",
    gameCorrect: "Bonne réponse !", gameIncorrect: "Ce n’est pas ça. Le site est {name}.", nextQuestion: "Question suivante",
    gamePhotoLoading: "Chargement d’une photo depuis Wikimedia...",
    gamePhotoUnavailable: "Photo indisponible ; une carte illustrée est affichée.",
    spinBusy: "Le globe tourne...", seasonGeneral: "Vérifiez la météo locale et les horaires officiels avant votre visite.",
    storageUnavailable: "Impossible d’enregistrer sur cet appareil.",
    budgetEstimateNote: "Budget, affluence et saison sont des estimations ; vérifiez les informations locales avant le départ.",
    noSpotlight: "Aucun site ne correspond à ces filtres."
  },
  ja: {
    timeZoneResults: "タイムゾーンの検索結果", timeZoneAdded: "タイムゾーンを追加しました。",
    timeZoneAlreadyShown: "このタイムゾーンは表示済みです。", timeZoneNoResults: "該当するタイムゾーンがありません。",
    removeTimeZone: "タイムゾーンを削除", copyGreeting: "あいさつをコピー", greetingCopied: "あいさつをコピーしました。",
    greetingCopyFailed: "コピーできませんでした。文を選択して手動でコピーしてください。",
    seasonalTickerLabel: "季節の見どころ", locationLoading: "現在地を確認しています...",
    locationUnavailable: "現在地を取得できません。出発地をカイロに設定します。",
    locationDenied: "位置情報が許可されていません。出発地をカイロに設定します。", locationReady: "出発地を更新しました。",
    nearestPick: "出発地から最も近い場所", monthPick: "今月のおすすめ", editorPick: "編集部のおすすめ",
    openDetails: "詳細を見る", randomPick: "ランダムな旅先", flightTime: "推定飛行時間",
    liveTimeDifference: "端末より{hours}時間{direction}", liveTimeAhead: "進んでいます", liveTimeBehind: "遅れています",
    monthNames: "1月,2月,3月,4月,5月,6月,7月,8月,9月,10月,11月,12月",
    colorCoastal: "海岸の青", colorDesert: "砂漠の金色", colorTropical: "熱帯の緑", colorSnow: "雪の白", colorUrban: "街の彩り",
    climateCoastal: "海岸", climateMountain: "山岳", climateDesert: "砂漠", climateUrban: "都市", climateHistoric: "歴史的",
    continentAfrica: "アフリカ", continentEurope: "ヨーロッパ", continentAsia: "アジア", continentNorthAmerica: "北アメリカ",
    continentSouthAmerica: "南アメリカ", continentOceania: "オセアニア", openSelectedLandmark: "名所の詳細を見る",
    travelToolsIntro: "旅先の比較、予算の計画、旅行の準備をまとめて行えます。",
    weatherToolTitle: "旅先とカイロの天気を比較", weatherToolNote: "現在の天気は天気サービスに依存し、オフラインでは利用できない場合があります。",
    chooseDestination: "名所を選択", toolSearchResults: "検索結果：{count}件",
    toolSearchNoResults: "該当する名所はありません。", compareWeather: "天気を比較",
    weatherResult: "現在：{destination} {destinationTemp}°C · カイロ {cairoTemp}°C。",
    comparatorTitle: "名所を並べて比較", comparisonEstimateNote: "予算と飛行時間は計画用の概算です。",
    landmarkOne: "名所1", landmarkTwo: "名所2", compareMetric: "比較項目",
    metricCountry: "国", metricHeight: "高さ", metricArea: "幅（データがある場合）",
    metricBudget: "1日の予算目安", metricFlight: "出発地からの推定飛行時間",
    metricCrowd: "予想される混雑度", metricBestMonths: "訪問に適した月",
    crowdLow: "少ない", crowdModerate: "普通", crowdHigh: "多い",
    cityCostsTitle: "都市の費用を比較", cityCostsNote: "食事、交通、入場料の概算（米ドル）です。",
    mealCost: "食事", transportCost: "交通", ticketCost: "入場料", dailyCost: "1日の合計",
    packingTitle: "スマート持ち物リスト", packingNote: "リストはこの端末に保存されます。",
    packingDays: "旅行日数", generatePacking: "リストを作成", addPackingItem: "持ち物を追加",
    addItem: "追加", packingItemPlaceholder: "例：予備の充電器",
    packingDaysInvalid: "旅行日数は1～60日で入力してください。", packingGenerated: "持ち物リストを更新しました。",
    packPassport: "パスポートと旅行書類", packPhone: "スマートフォンと充電器", packMedicine: "常備薬",
    packWater: "繰り返し使える水筒", packSun: "日焼け止めと帽子", packWarm: "暖かい服と重ね着",
    packRain: "軽量レインジャケット", packShoes: "歩きやすい靴", packSwim: "水着", packAdapter: "電源変換アダプター",
    guessGameTitle: "写真から名所を当てよう", gameScore: "スコア", gameHint: "ヒント：{country} · {category}",
    gameCorrect: "正解です！", gameIncorrect: "違います。正解は{name}です。", nextQuestion: "次の問題",
    gamePhotoLoading: "Wikimediaから名所の写真を読み込んでいます...",
    gamePhotoUnavailable: "写真を読み込めません。代わりにイラストを表示します。",
    spinBusy: "地球儀を回しています...", seasonGeneral: "出発前に現地の天気と公式開館時間を確認してください。",
    storageUnavailable: "この端末に保存できませんでした。",
    budgetEstimateNote: "予算、混雑、季節は目安です。旅行前に現地情報をご確認ください。",
    noSpotlight: "条件に合う名所がありません。"
  },
  ko: {
    timeZoneResults: "시간대 검색 결과", timeZoneAdded: "시간대를 추가했습니다.",
    timeZoneAlreadyShown: "이미 표시된 시간대입니다.", timeZoneNoResults: "일치하는 시간대가 없습니다.",
    removeTimeZone: "시간대 삭제", copyGreeting: "인사말 복사", greetingCopied: "인사말을 복사했습니다.",
    greetingCopyFailed: "복사하지 못했습니다. 문구를 선택해 직접 복사해 주세요.",
    seasonalTickerLabel: "계절별 안내", locationLoading: "현재 위치를 찾는 중...",
    locationUnavailable: "위치를 확인하지 못해 카이로를 출발지로 사용합니다.",
    locationDenied: "위치 권한이 없어 카이로를 출발지로 사용합니다.", locationReady: "출발지를 업데이트했습니다.",
    nearestPick: "출발지에서 가장 가까운 곳", monthPick: "이번 달에 추천", editorPick: "편집자 추천",
    openDetails: "상세 보기", randomPick: "무작위 여행지", flightTime: "예상 비행",
    liveTimeDifference: "기기보다 {hours}시간 {direction}", liveTimeAhead: "빠름", liveTimeBehind: "느림",
    monthNames: "1월,2월,3월,4월,5월,6월,7월,8월,9월,10월,11월,12월",
    colorCoastal: "해안의 파랑", colorDesert: "사막의 금빛", colorTropical: "열대의 초록", colorSnow: "눈처럼 흰색", colorUrban: "도시의 다채로움",
    climateCoastal: "해안", climateMountain: "산악", climateDesert: "사막", climateUrban: "도시", climateHistoric: "역사",
    continentAfrica: "아프리카", continentEurope: "유럽", continentAsia: "아시아", continentNorthAmerica: "북아메리카",
    continentSouthAmerica: "남아메리카", continentOceania: "오세아니아", openSelectedLandmark: "명소 상세 보기",
    travelToolsIntro: "한곳에서 여행지를 비교하고 예산과 여행을 준비하세요.",
    weatherToolTitle: "여행지와 카이로 날씨 비교", weatherToolNote: "현재 날씨는 날씨 서비스에 따라 오프라인에서 제공되지 않을 수 있습니다.",
    chooseDestination: "명소 선택", toolSearchResults: "{count}개 검색 결과",
    toolSearchNoResults: "일치하는 명소가 없습니다.", compareWeather: "날씨 비교",
    weatherResult: "현재: {destination} {destinationTemp}°C · 카이로 {cairoTemp}°C.",
    comparatorTitle: "명소 나란히 비교", comparisonEstimateNote: "예산과 비행 시간은 계획을 위한 추정치입니다.",
    landmarkOne: "첫 번째 명소", landmarkTwo: "두 번째 명소", compareMetric: "항목",
    metricCountry: "국가", metricHeight: "높이", metricArea: "너비(정보가 있는 경우)",
    metricBudget: "하루 예상 예산", metricFlight: "출발지 기준 예상 비행 시간",
    metricCrowd: "예상 혼잡도", metricBestMonths: "방문하기 좋은 달",
    crowdLow: "낮음", crowdModerate: "보통", crowdHigh: "높음",
    cityCostsTitle: "도시 생활비 비교", cityCostsNote: "식사, 교통, 입장권 비용은 미국 달러 기준 추정치입니다.",
    mealCost: "식사", transportCost: "교통", ticketCost: "입장권", dailyCost: "하루 합계",
    packingTitle: "스마트 짐 목록", packingNote: "목록은 이 기기에 저장됩니다.",
    packingDays: "여행 일수", generatePacking: "목록 만들기", addPackingItem: "개인 물품 추가",
    addItem: "추가", packingItemPlaceholder: "예: 예비 충전기",
    packingDaysInvalid: "여행 기간은 1~60일로 입력해 주세요.", packingGenerated: "짐 목록을 업데이트했습니다.",
    packPassport: "여권과 여행 서류", packPhone: "휴대전화와 충전기", packMedicine: "개인 복용약",
    packWater: "재사용 물병", packSun: "자외선 차단제와 모자", packWarm: "따뜻한 옷과 여벌 겹옷",
    packRain: "가벼운 우비", packShoes: "걷기 편한 신발", packSwim: "수영복", packAdapter: "전원 어댑터",
    guessGameTitle: "사진으로 명소 맞히기", gameScore: "점수", gameHint: "힌트: {country} · {category}",
    gameCorrect: "정답입니다! 잘했어요.", gameIncorrect: "정답이 아닙니다. 명소는 {name}입니다.", nextQuestion: "다음 문제",
    gamePhotoLoading: "위키미디어에서 명소 사진을 불러오는 중...",
    gamePhotoUnavailable: "사진을 불러오지 못해 삽화 카드를 표시합니다.",
    spinBusy: "지구본을 돌리는 중...", seasonGeneral: "방문 전에 현지 날씨와 공식 운영 시간을 확인하세요.",
    storageUnavailable: "이 기기에 저장하지 못했습니다.",
    budgetEstimateNote: "예산, 혼잡도, 계절 정보는 예상치이므로 여행 전 현지 정보를 확인하세요.",
    noSpotlight: "이 필터에 맞는 명소가 없습니다."
  }
};
Object.entries(homepageToolTranslations).forEach(([language, dictionary]) => {
  Object.assign(translations[language], dictionary);
});

const homepageDataFactory = window.WORLD_GUIDE_ADDITIONAL_DATA.createHomepageLandmarkFields;
const homepageRowsById = new Map((window.WORLD_GUIDE_ADDITIONAL_DATA.landmarks || []).map(row => [row[0], row]));
const homepageProfiles = new Map();
document.querySelectorAll("#cardsGrid .landmark-card").forEach((card, index) => {
  card.dataset.homeOrder = String(index);
});
const homepageWorldIds = new Set(worldLandmarks.map(landmark => landmark.id));
const homepageStaticLandmarks = [...document.querySelectorAll("#cardsGrid .landmark-card")]
  .filter(card => !homepageWorldIds.has(card.dataset.landmark))
  .map(card => {
    const id = card.dataset.landmark;
    const title = card.querySelector("h3");
    const titleKey = title?.dataset.i18n;
    const locationElement = card.querySelector("[data-location]");
    const locationKey = locationElement?.dataset.location;
    const categoryElement = card.querySelector(".card-label");
    const categoryKey = categoryElement?.dataset.i18n;
    const descriptionElement = card.querySelector(".card-description");
    const descriptionKey = descriptionElement?.dataset.i18n;
    const names = window.WORLD_GUIDE_ADDITIONAL_DATA.landmarkNames[id] || {};
    const city = homepageProfiles.get(id)?.city || landmarkExperiences[id]?.city || {};
    const name = {
      ar: names.ar || translations.ar[titleKey] || title?.textContent || id,
      en: names.en || translations.en[titleKey] || title?.textContent || id
    };
    const category = {
      ar: translations.ar[categoryKey] || categoryElement?.textContent || "معلم",
      en: translations.en[categoryKey] || categoryElement?.textContent || "Landmark"
    };
    const description = {
      ar: translations.ar[descriptionKey] || descriptionElement?.textContent || "",
      en: translations.en[descriptionKey] || descriptionElement?.textContent || ""
    };
    return {
      id,
      country: card.dataset.country,
      name,
      city: {
        ar: city.ar || translations.ar[locationKey] || locationElement?.textContent || "",
        en: city.en || translations.en[locationKey] || locationElement?.textContent || ""
      },
      category,
      description,
      history: detailContent.ar?.[id] || detailContent.en?.[id]
        ? { ar: detailContent.ar[id]?.history || "", en: detailContent.en[id]?.history || "" }
        : description,
      images: [card.querySelector(".card-image img")?.src || ""]
    };
  });
const homepageLandmarks = [...worldLandmarks, ...homepageStaticLandmarks].map(landmark => {
  const row = homepageRowsById.get(landmark.id);
  const category = row?.[2] || (landmark.id === "khan" ? "market" : "monument");
  const existing = landmarkExperiences[landmark.id] || {};
  const generated = homepageDataFactory
    ? homepageDataFactory(landmark.id, landmark.country, category, landmark.city.en, localizedWorldText(landmark.name, landmark, "name"))
    : {};
  const profile = Object.assign(generated, existing);
  landmarkExperiences[landmark.id] = profile;
  homepageProfiles.set(landmark.id, profile);
  return landmark;
});
const homepageOrigin = { lat: 30.0444, lng: 31.2357 };
let homepageLocation = { ...homepageOrigin };
let nearestSortEnabled = false;
let currentSeasonalIndex = 0;
let currentGuessLandmarkId = "";
let currentGuessAnswered = false;
let guessGameScore = 0;
const homepageDiscoveryState = {
  color: "",
  continent: "",
  climate: "",
  month: 0,
  budget: 0,
  days: 0,
  quiet: false,
  flight: 0
};
const homepageColorOptions = [
  ["coastal-blue", "colorCoastal", "#3b82a0"],
  ["desert-gold", "colorDesert", "#c89c54"],
  ["tropical-green", "colorTropical", "#3f8764"],
  ["snow-white", "colorSnow", "#dce6ed"],
  ["urban-vibrant", "colorUrban", "#d26a56"]
];
const homepageClimateOptions = ["coastal", "mountain", "desert", "urban", "historic"];
const homepageContinentOptions = ["africa", "europe", "asia", "north-america", "south-america", "oceania"];
const homepageTimeZones = [
  { city: { ar: "القاهرة", en: "Cairo", es: "El Cairo", ru: "Каир", zh: "开罗", fr: "Le Caire", ja: "カイロ", ko: "카이로" }, zone: "Africa/Cairo" },
  { city: { ar: "لندن", en: "London", es: "Londres", ru: "Лондон", zh: "伦敦", fr: "Londres", ja: "ロンドン", ko: "런던" }, zone: "Europe/London" },
  { city: { ar: "دبي", en: "Dubai", es: "Dubái", ru: "Дубай", zh: "迪拜", fr: "Dubaï", ja: "ドバイ", ko: "두바이" }, zone: "Asia/Dubai" },
  { city: { ar: "طوكيو", en: "Tokyo", es: "Tokio", ru: "Токио", zh: "东京", fr: "Tokyo", ja: "東京", ko: "도쿄" }, zone: "Asia/Tokyo" },
  { city: { ar: "نيويورك", en: "New York", es: "Nueva York", ru: "Нью-Йорк", zh: "纽约", fr: "New York", ja: "ニューヨーク", ko: "뉴욕" }, zone: "America/New_York" },
  { city: { ar: "سيدني", en: "Sydney", es: "Sídney", ru: "Сидней", zh: "悉尼", fr: "Sydney", ja: "シドニー", ko: "시드니" }, zone: "Australia/Sydney" }
];
const homepageTimeZoneAliases = {
  "Asia/Riyadh": ["الرياض", "السعودية"],
  "Asia/Dubai": ["دبي", "الإمارات"],
  "Asia/Amman": ["عمان", "الأردن"],
  "Asia/Kolkata": ["كولكاتا", "الهند"],
  "Asia/Shanghai": ["شنغهاي", "الصين"],
  "Asia/Singapore": ["سنغافورة"],
  "Europe/Paris": ["باريس", "فرنسا"],
  "Europe/Rome": ["روما", "إيطاليا"],
  "Europe/Berlin": ["برلين", "ألمانيا"],
  "Africa/Cairo": ["القاهرة", "مصر"],
  "Europe/London": ["لندن", "المملكة المتحدة"],
  "Asia/Tokyo": ["طوكيو", "اليابان"],
  "America/New_York": ["نيويورك", "الولايات المتحدة"],
  "Australia/Sydney": ["سيدني", "أستراليا"]
};
const homepageTimeZoneIds = typeof Intl.supportedValuesOf === "function"
  ? Intl.supportedValuesOf("timeZone")
  : homepageTimeZones.map(item => item.zone);
const homepageTimeZoneCatalog = [...new Set([...homepageTimeZoneIds, ...homepageTimeZones.map(item => item.zone)])]
  .map(zone => {
    const known = homepageTimeZones.find(item => item.zone === zone);
    return {
      zone,
      city: known?.city.en || zone.split("/").pop().replace(/_/g, " "),
      aliases: [...Object.values(known?.city || {}), ...(homepageTimeZoneAliases[zone] || [])]
    };
  });
let homepageAdditionalTimeZones = [];
const homepageGreetings = [
  { languageCode: "ja", phrase: "こんにちは", pronunciation: "Konnichiwa" },
  { languageCode: "es", phrase: "Hola", pronunciation: "OH-la" },
  { languageCode: "fr", phrase: "Bonjour", pronunciation: "bohn-ZHOOR" },
  { languageCode: "ko", phrase: "안녕하세요", pronunciation: "Annyeonghaseyo" },
  { languageCode: "el", phrase: "Γειά σου", pronunciation: "Yah-soo" },
  { languageCode: "sw", phrase: "Jambo", pronunciation: "JAHM-boh" }
];
const homepagePackingKey = "worldGuidePackingChecklist";

function homeTravelText(key) {
  return featureTranslation(key);
}

function homepageLandmarkName(landmark) {
  return localizedWorldText(landmark.name, landmark, "name");
}

function homepageLandmarkCountry(landmark) {
  const country = worldCountries.find(item => item.id === landmark.country);
  return country ? localizedWorldText(country.name) : homeTravelText("noData");
}

function homepageLandmarkSearchTerms(landmark) {
  const country = worldCountries.find(item => item.id === landmark.country);
  const values = [landmark.name, landmark.city, country?.name]
    .flatMap(value => typeof value === "string"
      ? [value]
      : value && typeof value === "object"
        ? Object.values(value).filter(item => typeof item === "string")
        : []);
  return values.join(" ").toLocaleLowerCase();
}

function homepageProfile(landmarkOrId) {
  const id = typeof landmarkOrId === "string" ? landmarkOrId : landmarkOrId?.id;
  return homepageProfiles.get(id) || {};
}

function homepageCard(landmarkOrId) {
  const id = typeof landmarkOrId === "string" ? landmarkOrId : landmarkOrId?.id;
  return document.querySelector(`.landmark-card[data-landmark="${CSS.escape(id || "")}"]`);
}

function homepageOpenLandmark(id) {
  const card = homepageCard(id);
  if (card) openInfoModal(card);
}

function homepageDistanceKm(coords) {
  if (!Number.isFinite(coords?.lat) || !Number.isFinite(coords?.lng)) return Infinity;
  const radians = value => value * Math.PI / 180;
  const deltaLat = radians(coords.lat - homepageLocation.lat);
  const deltaLng = radians(coords.lng - homepageLocation.lng);
  const a = Math.sin(deltaLat / 2) ** 2
    + Math.cos(radians(homepageLocation.lat)) * Math.cos(radians(coords.lat)) * Math.sin(deltaLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function homepageFlightHours(landmark) {
  return Math.round(homepageDistanceKm(homepageProfile(landmark).coords) / 800 + 0.5);
}

function homepageMatchesDiscovery(card) {
  const landmark = homepageLandmarks.find(item => item.id === card.dataset.landmark);
  if (!landmark) return true;
  const profile = homepageProfile(landmark);
  const filters = homepageDiscoveryState;
  if (filters.color && profile.colorTheme !== filters.color) return false;
  if (filters.continent && profile.continent !== filters.continent) return false;
  if (filters.climate && profile.climateType !== filters.climate) return false;
  if (filters.month && !profile.bestMonths?.includes(filters.month)) return false;
  if (filters.budget && profile.dailyBudgetUsd > filters.budget) return false;
  if (filters.days && profile.recommendedDays > filters.days) return false;
  if (filters.quiet && profile.crowdLevel !== "low") return false;
  if (filters.flight) {
    const hours = homepageFlightHours(landmark);
    if (filters.flight === 4 && hours >= 4) return false;
    if (filters.flight === 8 && (hours < 4 || hours > 8)) return false;
    if (filters.flight === 9 && hours <= 8) return false;
  }
  return true;
}
window.homeDiscoveryMatches = homepageMatchesDiscovery;

function sortHomepageCards() {
  const grid = document.getElementById("cardsGrid");
  if (!grid) return;
  const cards = [...grid.querySelectorAll(".landmark-card")];
  if (nearestSortEnabled) {
    cards.sort((left, right) => homepageDistanceKm(homepageProfile(left.dataset.landmark).coords)
      - homepageDistanceKm(homepageProfile(right.dataset.landmark).coords));
  } else {
    cards.sort((left, right) => Number(left.dataset.homeOrder) - Number(right.dataset.homeOrder));
  }
  cards.forEach(card => grid.appendChild(card));
}
window.sortHomeLandmarkCards = sortHomepageCards;

function renderHomepageStats() {
  const countries = new Set(homepageLandmarks.map(landmark => landmark.country).filter(Boolean));
  const continents = new Set(homepageLandmarks.map(landmark => homepageProfile(landmark).continent).filter(Boolean));
  const tallest = homepageLandmarks.reduce((best, landmark) => {
    const height = homepageProfile(landmark).dimensions?.heightMeters;
    return Number.isFinite(height) && (!best || height > best.height) ? { landmark, height } : best;
  }, null);
  document.getElementById("liveLandmarkCount").textContent = homepageLandmarks.length.toLocaleString(document.documentElement.lang);
  document.getElementById("liveCountryCount").textContent = countries.size.toLocaleString(document.documentElement.lang);
  document.getElementById("liveContinentCount").textContent = continents.size.toLocaleString(document.documentElement.lang);
  document.getElementById("liveTallestName").textContent = tallest
    ? `${homepageLandmarkName(tallest.landmark)} · ${tallest.height.toLocaleString(document.documentElement.lang)} m`
    : homeTravelText("noData");
}

function renderDailyWonder() {
  if (!homepageLandmarks.length) return;
  const day = Math.floor(Date.now() / 86400000);
  const landmark = homepageLandmarks[day % homepageLandmarks.length];
  document.getElementById("dailyWonderTitle").textContent = homepageLandmarkName(landmark);
  document.getElementById("dailyWonderFact").textContent =
    localizedWorldText(landmark.history || landmark.description, landmark, landmark.history ? "history" : "description");
  document.getElementById("dailyWonderOpen").dataset.landmark = landmark.id;
}

function renderHomepageClocks() {
  const list = document.getElementById("worldTimeList");
  list.replaceChildren();
  const now = new Date();
  const locale = localeTags[document.documentElement.lang] || "en";
  const additionalZones = homepageAdditionalTimeZones.map(zone => ({
    city: { ar: homepageTimeZoneCity(zone), en: homepageTimeZoneCity(zone) },
    zone,
    removable: true
  }));
  [...homepageTimeZones, ...additionalZones].forEach(({ city, zone, removable }) => {
    const item = document.createElement("article");
    item.className = "world-time-item";
    const name = document.createElement("strong");
    name.textContent = city[document.documentElement.lang] || city.en;
    name.title = zone;
    const time = document.createElement("span");
    time.textContent = new Intl.DateTimeFormat(locale, {
      timeZone: zone, hour: "numeric", minute: "2-digit"
    }).format(now);
    const offset = getTimeZoneOffsetHours(zone, now) - (-now.getTimezoneOffset() / 60);
    const difference = document.createElement("small");
    difference.textContent = offset === 0
      ? homeTravelText("sameTime")
      : homeTravelText("liveTimeDifference")
        .replace("{hours}", formatExperienceNumber(Math.abs(offset), 1))
        .replace("{direction}", homeTravelText(offset > 0 ? "liveTimeAhead" : "liveTimeBehind"));
    item.append(name, time, difference);
    if (removable) {
      const remove = makeToolButton("×", {
        "aria-label": `${homeTravelText("removeTimeZone")}: ${name.textContent}`,
        "data-remove-time-zone": zone,
        title: homeTravelText("removeTimeZone")
      });
      remove.className = "world-time-remove";
      item.appendChild(remove);
    }
    list.appendChild(item);
  });
}

function homepageTimeZoneCity(zone) {
  const known = homepageTimeZones.find(item => item.zone === zone);
  if (known) return known.city[document.documentElement.lang] || known.city.en;
  const entry = homepageTimeZoneCatalog.find(item => item.zone === zone);
  if (document.documentElement.lang === "ar") return homepageTimeZoneAliases[zone]?.[0] || entry?.city || zone;
  return entry?.city || zone;
}

function renderHomepageTimeZoneResults(query) {
  const results = document.getElementById("worldTimeSearchResults");
  results.replaceChildren();
  const normalized = query.trim().toLocaleLowerCase();
  results.hidden = !normalized;
  if (!normalized) return;
  const matches = homepageTimeZoneCatalog.filter(item =>
    `${item.city} ${item.zone} ${item.aliases.join(" ")}`.toLocaleLowerCase().includes(normalized)
  ).slice(0, 12);
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.textContent = homeTravelText("timeZoneNoResults");
    results.appendChild(empty);
    return;
  }
  matches.forEach(({ zone, city }) => {
    const button = makeToolButton(`${city} — ${zone}`, {
      role: "option",
      "data-add-time-zone": zone
    });
    results.appendChild(button);
  });
}

function renderHomepageGreeting() {
  const index = Math.floor(Date.now() / 86400000) % homepageGreetings.length;
  const greeting = homepageGreetings[index];
  const interfaceLanguage = document.documentElement.lang || "en";
  const displayNames = typeof Intl.DisplayNames === "function"
    ? new Intl.DisplayNames([interfaceLanguage], { type: "language" })
    : null;
  const interfaceGreeting = {
    ar: "مرحباً",
    en: "Hello",
    es: "Hola",
    ru: "Привет",
    zh: "你好",
    fr: "Bonjour",
    ja: "こんにちは",
    ko: "안녕하세요"
  }[interfaceLanguage] || "";
  const languageName = displayNames?.of(greeting.languageCode) || greeting.languageCode.toUpperCase();
  document.getElementById("globalGreetingPhrase").textContent =
    `${greeting.phrase} · ${greeting.pronunciation}`;
  document.getElementById("globalGreetingMeaning").textContent =
    interfaceGreeting ? `${languageName} — ${interfaceGreeting}` : languageName;
  document.getElementById("copyGlobalGreeting").dataset.phrase = greeting.phrase;
}

function renderSeasonalTicker() {
  if (!homepageLandmarks.length) return;
  currentSeasonalIndex %= homepageLandmarks.length;
  const landmark = homepageLandmarks[currentSeasonalIndex];
  const event = homepageProfile(landmark).seasonalEvent;
  const button = document.getElementById("seasonalTickerButton");
  button.textContent = `${homepageLandmarkName(landmark)} — ${localizedExperience(event) || homeTravelText("seasonGeneral")}`;
  button.dataset.landmark = landmark.id;
}

function makeToolButton(label, attributes = {}) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  Object.entries(attributes).forEach(([key, value]) => button.setAttribute(key, value));
  return button;
}

function renderDiscoveryFilters() {
  const lang = document.documentElement.lang || "en";
  const colors = document.getElementById("colorFilterList");
  colors.replaceChildren();
  const allLabels = {
    ar: { color: "الكل", continents: "كل القارات", climate: "كل الأجواء" },
    en: { color: "All", continents: "All continents", climate: "All settings" },
    es: { color: "Todos", continents: "Todos los continentes", climate: "Todos los entornos" },
    ru: { color: "Все", continents: "Все континенты", climate: "Все условия" },
    zh: { color: "全部", continents: "所有大洲", climate: "所有环境" },
    fr: { color: "Tout", continents: "Tous les continents", climate: "Tous les environnements" },
    ja: { color: "すべて", continents: "すべての大陸", climate: "すべての環境" },
    ko: { color: "전체", continents: "모든 대륙", climate: "모든 환경" }
  };
  const localizedAll = allLabels[lang] || allLabels.en;
  const allColor = makeToolButton(localizedAll.color, { "aria-pressed": String(!homepageDiscoveryState.color) });
  allColor.className = "color-filter all-color-filter";
  allColor.addEventListener("click", () => { homepageDiscoveryState.color = ""; updateHomeDiscovery(); });
  colors.appendChild(allColor);
  homepageColorOptions.forEach(([value, labelKey, color]) => {
    const labelText = homeTravelText(labelKey);
    const button = makeToolButton("", {
      "aria-label": homeTravelText(labelKey),
      "aria-pressed": String(homepageDiscoveryState.color === value),
      title: labelText
    });
    button.className = "color-filter";
    button.style.setProperty("--swatch-color", color);
    button.dataset.color = value;
    const swatch = document.createElement("span");
    swatch.className = "color-filter-swatch";
    swatch.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "color-filter-name";
    label.textContent = labelText;
    button.append(swatch, label);
    button.addEventListener("click", () => {
      homepageDiscoveryState.color = homepageDiscoveryState.color === value ? "" : value;
      updateHomeDiscovery();
    });
    colors.appendChild(button);
  });
  const continents = document.getElementById("continentFilterList");
  continents.replaceChildren();
  const allContinents = makeToolButton(localizedAll.continents, {
    "aria-pressed": String(!homepageDiscoveryState.continent)
  });
  allContinents.addEventListener("click", () => { homepageDiscoveryState.continent = ""; updateHomeDiscovery(); });
  continents.appendChild(allContinents);
  homepageContinentOptions.forEach(value => {
    const count = homepageLandmarks.filter(landmark => homepageProfile(landmark).continent === value).length;
    const button = makeToolButton(`${homeTravelText(`continent${value.split("-").map(part => part[0].toUpperCase() + part.slice(1)).join("")}`)} · ${count}`, {
      "aria-pressed": String(homepageDiscoveryState.continent === value)
    });
    button.addEventListener("click", () => {
      homepageDiscoveryState.continent = homepageDiscoveryState.continent === value ? "" : value;
      updateHomeDiscovery();
    });
    continents.appendChild(button);
  });
  const climates = document.getElementById("climateFilterList");
  climates.replaceChildren();
  const allClimate = makeToolButton(localizedAll.climate, {
    "aria-pressed": String(!homepageDiscoveryState.climate)
  });
  allClimate.addEventListener("click", () => { homepageDiscoveryState.climate = ""; updateHomeDiscovery(); });
  climates.appendChild(allClimate);
  homepageClimateOptions.forEach(value => {
    const count = homepageLandmarks.filter(landmark => homepageProfile(landmark).climateType === value).length;
    const button = makeToolButton(`${homeTravelText(`climate${value[0].toUpperCase()}${value.slice(1)}`)} · ${count}`, {
      "aria-pressed": String(homepageDiscoveryState.climate === value)
    });
    button.addEventListener("click", () => {
      homepageDiscoveryState.climate = homepageDiscoveryState.climate === value ? "" : value;
      updateHomeDiscovery();
    });
    climates.appendChild(button);
  });
  const monthList = document.getElementById("monthFilterList");
  monthList.replaceChildren();
  const monthNames = homeTravelText("monthNames").split(",");
  monthNames.forEach((month, index) => {
    const button = makeToolButton(month, {
      "aria-pressed": String(homepageDiscoveryState.month === index + 1),
      "aria-label": month
    });
    button.addEventListener("click", () => {
      homepageDiscoveryState.month = homepageDiscoveryState.month === index + 1 ? 0 : index + 1;
      updateHomeDiscovery();
    });
    monthList.appendChild(button);
  });
  document.getElementById("budgetMax").value = String(homepageDiscoveryState.budget);
  document.getElementById("availableDays").value = String(homepageDiscoveryState.days);
  document.getElementById("quietPlacesOnly").checked = homepageDiscoveryState.quiet;
  document.getElementById("flightDuration").value = String(homepageDiscoveryState.flight);
  document.getElementById("sortNearest").setAttribute("aria-pressed", String(nearestSortEnabled));
}

function updateHomeDiscovery() {
  renderDiscoveryFilters();
  filterLandmarks(destinationSearch.value);
  renderSpotlight();
}

function renderSpotlightCard(landmark, labelKey) {
  const article = document.createElement("article");
  article.className = "spotlight-card";
  const heading = document.createElement("span");
  heading.className = "spotlight-label";
  heading.textContent = homeTravelText(labelKey);
  const title = document.createElement("strong");
  title.textContent = homepageLandmarkName(landmark);
  const meta = document.createElement("small");
  meta.textContent = `${homepageLandmarkCountry(landmark)} · ${Math.round(homepageDistanceKm(homepageProfile(landmark).coords)).toLocaleString(document.documentElement.lang)} km`;
  const button = makeToolButton(homeTravelText("openDetails"));
  button.dataset.landmark = landmark.id;
  button.className = "spotlight-open";
  article.append(heading, title, meta, button);
  return article;
}

function renderSpotlight() {
  const grid = document.getElementById("spotlightGrid");
  if (!grid) return;
  grid.replaceChildren();
  const nearest = [...homepageLandmarks].sort((a, b) => homepageDistanceKm(homepageProfile(a).coords) - homepageDistanceKm(homepageProfile(b).coords))[0];
  const currentMonth = new Date().getMonth() + 1;
  const seasonal = homepageLandmarks.find(landmark => homepageProfile(landmark).bestMonths?.includes(currentMonth)) || homepageLandmarks[0];
  const editor = homepageLandmarks.find(landmark => landmark.worldHeritage) || homepageLandmarks[Math.min(4, homepageLandmarks.length - 1)];
  [
    [nearest, "nearestPick"],
    [seasonal, "monthPick"],
    [editor, "editorPick"]
  ].filter(([landmark]) => Boolean(landmark)).forEach(([landmark, label]) => {
    grid.appendChild(renderSpotlightCard(landmark, label));
  });
}

function refreshHomepageSelect(select, selectedValue = "") {
  const previous = selectedValue || select.value;
  const fragment = document.createDocumentFragment();
  homepageLandmarks.forEach(landmark => {
    const option = document.createElement("option");
    option.value = landmark.id;
    option.textContent = `${homepageLandmarkName(landmark)} — ${homepageLandmarkCountry(landmark)}`;
    option.dataset.searchText = `${option.textContent} ${homepageLandmarkSearchTerms(landmark)}`.toLocaleLowerCase();
    fragment.appendChild(option);
  });
  select.replaceChildren(fragment);
  if (homepageProfiles.has(previous)) select.value = previous;
}

function renderHomepageToolSelects() {
  ["weatherDestination", "compareLandmarkOne", "compareLandmarkTwo", "costLandmarkOne", "costLandmarkTwo", "packingDestination"]
    .forEach(id => {
      const select = document.getElementById(id);
      if (select) refreshHomepageSelect(select);
    });
  if (homepageLandmarks.length > 1) {
    if (document.getElementById("compareLandmarkOne").value === document.getElementById("compareLandmarkTwo").value) {
      document.getElementById("compareLandmarkTwo").selectedIndex = 1;
    }
    if (document.getElementById("costLandmarkOne").value === document.getElementById("costLandmarkTwo").value) {
      document.getElementById("costLandmarkTwo").selectedIndex = 1;
    }
  }
  document.querySelectorAll("input[data-select-search]").forEach(filterHomepageToolSelect);
  renderLandmarkComparison();
  renderCityCostComparison();
}

function filterHomepageToolSelect(input) {
  const select = document.getElementById(input.dataset.selectSearch);
  if (!select) return;
  const query = input.value.trim().toLocaleLowerCase();
  let matches = 0;
  [...select.options].forEach(option => {
    const matched = !query || option.dataset.searchText.includes(query);
    if (matched) matches += 1;
    const keepSelectedVisible = option.selected;
    option.hidden = Boolean(query && !matched && !keepSelectedVisible);
    option.disabled = Boolean(query && !matched && !keepSelectedVisible);
  });
  const status = document.querySelector(`[data-search-status-for="${CSS.escape(select.id)}"]`);
  if (status) {
    status.textContent = !query ? ""
      : matches
        ? homeTravelText("toolSearchResults").replace("{count}", formatExperienceNumber(matches))
        : homeTravelText("toolSearchNoResults");
  }
}

function renderLandmarkComparison() {
  const first = homepageLandmarks.find(landmark => landmark.id === document.getElementById("compareLandmarkOne").value);
  const second = homepageLandmarks.find(landmark => landmark.id === document.getElementById("compareLandmarkTwo").value);
  if (!first || !second) return;
  document.getElementById("compareHeaderOne").textContent = homepageLandmarkName(first);
  document.getElementById("compareHeaderTwo").textContent = homepageLandmarkName(second);
  const getMonthLabel = profile => (profile.bestMonths || []).map(month => homeTravelText("monthNames").split(",")[month - 1]).join(", ");
  const rows = [
    [homeTravelText("metricCountry"), homepageLandmarkCountry(first), homepageLandmarkCountry(second)],
    [homeTravelText("metricHeight"), `${homepageProfile(first).dimensions?.heightMeters || "—"} m`, `${homepageProfile(second).dimensions?.heightMeters || "—"} m`],
    [homeTravelText("metricArea"), `${homepageProfile(first).dimensions?.widthMeters || "—"} m`, `${homepageProfile(second).dimensions?.widthMeters || "—"} m`],
    [homeTravelText("metricBudget"), `$${homepageProfile(first).dailyBudgetUsd}`, `$${homepageProfile(second).dailyBudgetUsd}`],
    [homeTravelText("metricFlight"), `${homepageFlightHours(first)} h`, `${homepageFlightHours(second)} h`],
    [homeTravelText("metricCrowd"), homeTravelText(`crowd${homepageProfile(first).crowdLevel?.[0].toUpperCase()}${homepageProfile(first).crowdLevel?.slice(1)}`), homeTravelText(`crowd${homepageProfile(second).crowdLevel?.[0].toUpperCase()}${homepageProfile(second).crowdLevel?.slice(1)}`)],
    [homeTravelText("metricBestMonths"), getMonthLabel(homepageProfile(first)), getMonthLabel(homepageProfile(second))]
  ];
  const body = document.getElementById("comparisonRows");
  body.replaceChildren();
  rows.forEach(values => {
    const row = document.createElement("tr");
    values.forEach((value, index) => {
      const cell = document.createElement(index ? "td" : "th");
      cell.textContent = value;
      row.appendChild(cell);
    });
    body.appendChild(row);
  });
}

function renderCityCostComparison() {
  const first = homepageLandmarks.find(landmark => landmark.id === document.getElementById("costLandmarkOne").value);
  const second = homepageLandmarks.find(landmark => landmark.id === document.getElementById("costLandmarkTwo").value);
  if (!first || !second) return;
  const container = document.getElementById("cityCostResult");
  container.replaceChildren();
  const costs = [first, second].map(landmark => {
    const values = homepageProfile(landmark).cityCosts || {};
    return {
      name: homepageLandmarkName(landmark),
      meal: values.mealUsd || 0,
      transport: values.transportUsd || 0,
      ticket: values.ticketUsd || 0
    };
  });
  const maxTotal = Math.max(...costs.map(cost => cost.meal + cost.transport + cost.ticket), 1);
  costs.forEach(cost => {
    const row = document.createElement("div");
    row.className = "cost-pulse-row";
    const title = document.createElement("strong");
    title.textContent = cost.name;
    const amount = cost.meal + cost.transport + cost.ticket;
    const bar = document.createElement("div");
    bar.className = "cost-pulse-track";
    const fill = document.createElement("span");
    fill.style.width = `${Math.max(4, amount / maxTotal * 100)}%`;
    bar.appendChild(fill);
    const breakdown = document.createElement("small");
    breakdown.textContent = `${homeTravelText("mealCost")} $${cost.meal} · ${homeTravelText("transportCost")} $${cost.transport} · ${homeTravelText("ticketCost")} $${cost.ticket} · ${homeTravelText("dailyCost")} $${amount}`;
    row.append(title, bar, breakdown);
    container.appendChild(row);
  });
}

async function loadGlobalWeatherComparison() {
  const result = document.getElementById("globalWeatherResult");
  const destination = homepageLandmarks.find(landmark => landmark.id === document.getElementById("weatherDestination").value);
  if (!destination) return;
  result.textContent = homeTravelText("weatherLoading");
  const getTemperature = async coords => {
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.search = new URLSearchParams({
      latitude: String(coords.lat), longitude: String(coords.lng),
      current: "temperature_2m", timezone: "auto"
    }).toString();
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Weather service returned ${response.status}.`);
    const data = await response.json();
    const temperature = Number(data.current?.temperature_2m);
    if (!Number.isFinite(temperature)) throw new Error("Weather service returned no current temperature.");
    return temperature;
  };
  try {
    const [destinationTemp, cairoTemp] = await Promise.all([
      getTemperature(homepageProfile(destination).coords),
      getTemperature(homepageOrigin)
    ]);
    const clothingKey = destinationTemp < 10 ? "wearCold"
      : destinationTemp < 19 ? "wearCool"
        : destinationTemp <= 27 ? "wearMild" : "wearHot";
    result.textContent = `${homeTravelText("weatherResult")
      .replace("{destination}", homepageLandmarkName(destination))
      .replace("{destinationTemp}", formatExperienceNumber(destinationTemp, 1))
      .replace("{cairoTemp}", formatExperienceNumber(cairoTemp, 1))} ${homeTravelText(clothingKey)}`;
  } catch (error) {
    console.warn("Could not load the global weather comparison.", error);
    result.textContent = homeTravelText("weatherUnavailable");
  }
}

function readPackingData() {
  try {
    const value = JSON.parse(localStorage.getItem(homepagePackingKey) || "{}");
    return value && typeof value === "object" ? value : {};
  } catch (error) {
    console.warn("Could not read the packing checklist from local storage.", error);
    return {};
  }
}

function savePackingData(value) {
  try {
    localStorage.setItem(homepagePackingKey, JSON.stringify(value));
  } catch (error) {
    console.warn("Could not save the packing checklist to local storage.", error);
    document.getElementById("packingList").dataset.storageError = "true";
  }
}

function getPackingItems(landmark, days) {
  const profile = homepageProfile(landmark);
  const items = [
    ["passport", "packPassport"], ["phone", "packPhone"], ["medicine", "packMedicine"],
    ["shoes", "packShoes"], ["adapter", "packAdapter"]
  ];
  if (["desert", "coastal"].includes(profile.climateType)) items.push(["sun", "packSun"], ["water", "packWater"]);
  if (profile.climateType === "mountain") items.push(["warm", "packWarm"], ["rain", "packRain"]);
  if (profile.climateType === "coastal") items.push(["swim", "packSwim"]);
  const duplicateCount = Math.min(5, Math.max(1, Math.ceil(days / 2)));
  const clothesLabel = {
    ar: `ملابس مناسبة لـ ${duplicateCount} أيام`,
    en: `Clothes for ${duplicateCount} days`,
    es: `Ropa para ${duplicateCount} días`,
    ru: `Одежда на ${duplicateCount} дн.`,
    zh: `${duplicateCount}天所需衣物`,
    fr: `Vêtements pour ${duplicateCount} jours`,
    ja: `${duplicateCount}日分の衣類`,
    ko: `${duplicateCount}일분 의류`
  }[document.documentElement.lang] || `Clothes for ${duplicateCount} days`;
  items.push(["clothes", clothesLabel]);
  return items;
}

function renderPackingChecklist() {
  const id = document.getElementById("packingDestination").value;
  const days = Number(document.getElementById("packingDays").value);
  const form = document.getElementById("packingList");
  form.replaceChildren();
  if (!id || !Number.isInteger(days) || days < 1 || days > 60) {
    form.textContent = homeTravelText("packingDaysInvalid");
    return;
  }
  const state = readPackingData();
  const saved = state[id] || { checked: {}, customItems: [] };
  const items = getPackingItems(id, days).map(([itemId, key]) => [itemId, key.startsWith("pack") ? homeTravelText(key) : key]);
  (saved.customItems || []).forEach((label, index) => items.push([`custom-${index}`, label]));
  items.forEach(([itemId, label]) => {
    const row = document.createElement("label");
    row.className = "packing-check-row";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(saved.checked?.[itemId]);
    checkbox.addEventListener("change", () => {
      const current = readPackingData();
      current[id] = current[id] || { checked: {}, customItems: [] };
      current[id].checked[itemId] = checkbox.checked;
      savePackingData(current);
    });
    const text = document.createElement("span");
    text.textContent = label;
    row.append(checkbox, text);
    form.appendChild(row);
  });
}

function addCustomPackingItem(event) {
  event.preventDefault();
  const input = document.getElementById("packingCustomItem");
  const label = input.value.trim();
  const id = document.getElementById("packingDestination").value;
  if (!label || !id) return;
  const state = readPackingData();
  state[id] = state[id] || { checked: {}, customItems: [] };
  state[id].customItems.push(label);
  savePackingData(state);
  input.value = "";
  renderPackingChecklist();
}

function readGuessScore() {
  try {
    const score = Number(localStorage.getItem("worldGuideLandmarkQuizScore") || 0);
    return Number.isFinite(score) && score >= 0 ? score : 0;
  } catch (error) {
    console.warn("Could not read the landmark quiz score.", error);
    return 0;
  }
}

function saveGuessScore() {
  try {
    localStorage.setItem("worldGuideLandmarkQuizScore", String(guessGameScore));
  } catch (error) {
    console.warn("Could not save the landmark quiz score.", error);
    document.getElementById("guessGameStatus").textContent = homeTravelText("storageUnavailable");
  }
}

function setGuessLandmarkPhoto(landmark, url) {
  if (currentGuessLandmarkId !== landmark.id || !isWikimediaImageUrl(url)) return;
  const image = document.getElementById("guessLandmarkImage");
  const name = homepageLandmarkName(landmark);
  image.alt = name;
  delete image.dataset.fallbackApplied;
  image.src = url;
  rememberQuizPhoto(landmark.id, url);
  if (!landmark.images?.some(source => isWikimediaImageUrl(source))) {
    landmark.images = [url, ...(landmark.images || [])].slice(0, 5);
  }
  const cardImage = homepageCard(landmark)?.querySelector(".card-image img");
  if (cardImage && !isWikimediaImageUrl(cardImage.currentSrc || cardImage.src)) {
    delete cardImage.dataset.fallbackApplied;
    cardImage.src = url;
  }
}

function loadGuessLandmarkPhoto(landmark) {
  const image = document.getElementById("guessLandmarkImage");
  const photoStatus = document.getElementById("guessPhotoStatus");
  const name = homepageLandmarkName(landmark);
  image.dataset.landmark = landmark.id;
  const existingImage = quizPhotoCache.get(landmark.id)
    || landmark.images?.find(isWikimediaImageUrl)
    || commonsImageCache.get(landmark.id)?.find(isWikimediaImageUrl);
  const cardImage = homepageCard(landmark)?.querySelector(".card-image img");
  const cardPhoto = cardImage && !cardImage.dataset.fallbackApplied
    ? cardImage.currentSrc || cardImage.src
    : "";
  const photo = existingImage || (isWikimediaImageUrl(cardPhoto) ? cardPhoto : "");
  photoStatus.textContent = photo ? "" : homeTravelText("gamePhotoLoading");
  image.alt = name;
  image.onload = () => {
    if (isWikimediaImageUrl(image.currentSrc || image.src)) photoStatus.textContent = "";
  };
  image.onerror = () => {
    if (currentGuessLandmarkId === landmark.id) {
      photoStatus.textContent = homeTravelText("gamePhotoUnavailable");
    }
  };
  if (photo) {
    setGuessLandmarkPhoto(landmark, photo);
    return;
  }
  delete image.dataset.fallbackApplied;
  image.src = createImageFallback(name);
  const country = worldCountries.find(item => item.id === landmark.country);
  if (!country) {
    const error = new Error(`No country metadata is available for landmark "${landmark.id}".`);
    console.warn("Could not load a landmark quiz photo.", error);
    photoStatus.textContent = homeTravelText("gamePhotoUnavailable");
    return;
  }
  loadCommonsLandmarkPhoto(landmark, country)
    .then(url => setGuessLandmarkPhoto(landmark, url))
    .catch(error => {
      console.warn(`Could not load a Wikimedia photo for landmark "${landmark.id}".`, error);
      if (currentGuessLandmarkId === landmark.id) {
        photoStatus.textContent = homeTravelText("gamePhotoUnavailable");
      }
    });
}

function startLandmarkGuess() {
  if (homepageLandmarks.length < 3) return;
  currentGuessAnswered = false;
  const target = homepageLandmarks[Math.floor(Math.random() * homepageLandmarks.length)];
  currentGuessLandmarkId = target.id;
  loadGuessLandmarkPhoto(target);
  document.getElementById("guessHint").textContent = replaceTemplate(homeTravelText("gameHint"), {
    country: homepageLandmarkCountry(target),
    category: localizedWorldText(target.category, target, "category")
  });
  const choices = [target];
  while (choices.length < 5) {
    const candidate = homepageLandmarks[Math.floor(Math.random() * homepageLandmarks.length)];
    if (!choices.some(item => item.id === candidate.id)) choices.push(candidate);
  }
  for (let index = choices.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [choices[index], choices[randomIndex]] = [choices[randomIndex], choices[index]];
  }
  const options = document.getElementById("guessOptions");
  options.replaceChildren();
  choices.forEach(landmark => {
    const button = makeToolButton(homepageLandmarkName(landmark), { "data-guess-id": landmark.id });
    options.appendChild(button);
  });
  document.getElementById("guessGameStatus").textContent = "";
  document.getElementById("nextGuess").hidden = true;
  document.getElementById("guessGame").classList.remove("answered");
}

function answerLandmarkGuess(landmarkId) {
  if (currentGuessAnswered) return;
  currentGuessAnswered = true;
  const correct = landmarkId === currentGuessLandmarkId;
  const target = homepageLandmarks.find(landmark => landmark.id === currentGuessLandmarkId);
  const status = document.getElementById("guessGameStatus");
  status.textContent = correct
    ? homeTravelText("gameCorrect")
    : homeTravelText("gameIncorrect").replace("{name}", homepageLandmarkName(target));
  document.getElementById("guessGame").classList.add("answered");
  document.querySelectorAll("[data-guess-id]").forEach(button => {
    button.disabled = true;
    button.classList.toggle("correct", button.dataset.guessId === currentGuessLandmarkId);
    button.classList.toggle("incorrect", button.dataset.guessId === landmarkId && !correct);
  });
  if (correct) guessGameScore += 1;
  document.getElementById("guessGameScore").textContent = guessGameScore.toLocaleString(document.documentElement.lang);
  saveGuessScore();
  document.getElementById("nextGuess").hidden = false;
}

const standaloneFeatureTargets = {
  overview: ["liveRibbon"],
  mood: ["moodRecommenderSection"],
  discovery: ["discoveryTools", "spotlightSection", "cardsGrid", "noResults"],
  guide: ["guidePanel"],
  weather: ["toolPanelWeather"],
  compare: ["toolPanelCompare"],
  costs: ["toolPanelCosts"],
  packing: ["toolPanelPacking"],
  game: ["toolPanelGame"]
};
const standaloneFeaturePositions = new Map();
let activeFeatureLauncher = null;

function openStandaloneFeature(feature, launcher) {
  if (standaloneFeaturePositions.size) closeStandaloneFeature();
  const targets = standaloneFeatureTargets[feature];
  if (!targets) {
    console.error(`Unknown standalone feature: ${feature}`);
    return;
  }
  const content = document.getElementById("standaloneFeatureContent");
  const title = document.getElementById("standaloneFeatureTitle");
  const launcherKey = launcher.dataset.i18n;
  title.textContent = launcher.textContent.trim();
  if (launcherKey) title.dataset.i18n = launcherKey;
  else delete title.dataset.i18n;
  activeFeatureLauncher = launcher;
  targets.map(id => document.getElementById(id)).filter(Boolean).forEach(element => {
    standaloneFeaturePositions.set(element, {
      parent: element.parentNode,
      nextSibling: element.nextSibling
    });
    if (element.matches("[data-tool-panel]")) element.hidden = false;
    content.appendChild(element);
  });
  document.getElementById("standaloneFeatureView").hidden = false;
  document.getElementById("travelToolsLauncher").hidden = true;
  document.body.classList.add("standalone-feature-open");
  document.getElementById("backFromFeature").focus();
  window.scrollTo({ top: document.getElementById("travelToolsHub").offsetTop, behavior: "smooth" });
}

function closeStandaloneFeature() {
  const entries = [...standaloneFeaturePositions.entries()].reverse();
  entries.forEach(([element, position]) => {
    const nextSibling = position.nextSibling?.parentNode === position.parent ? position.nextSibling : null;
    position.parent.insertBefore(element, nextSibling);
    if (element.matches("[data-tool-panel]")) element.hidden = true;
  });
  standaloneFeaturePositions.clear();
  document.getElementById("standaloneFeatureContent").replaceChildren();
  document.getElementById("standaloneFeatureView").hidden = true;
  document.getElementById("travelToolsLauncher").hidden = false;
  document.body.classList.remove("standalone-feature-open");
  if (activeFeatureLauncher?.isConnected) activeFeatureLauncher.focus();
  activeFeatureLauncher = null;
}

function updateSelectedLandmarkButton(select) {
  const button = document.querySelector(`[data-open-selected="${CSS.escape(select.id)}"]`);
  const landmark = homepageLandmarks.find(item => item.id === select.value);
  if (!button || !landmark) return;
  button.dataset.landmark = landmark.id;
  button.textContent = `${homeTravelText("openSelectedLandmark")} — ${homepageLandmarkName(landmark)}`;
  button.hidden = false;
}

function refreshHomepageFeatures() {
  renderHomepageStats();
  renderDailyWonder();
  renderHomepageClocks();
  renderHomepageGreeting();
  renderSeasonalTicker();
  renderDiscoveryFilters();
  renderHomepageToolSelects();
  renderSpotlight();
  document.getElementById("guessGameScore").textContent = guessGameScore.toLocaleString(document.documentElement.lang);
  if (!currentGuessLandmarkId) startLandmarkGuess();
}

function resetHomepageFilters() {
  Object.assign(homepageDiscoveryState, { color: "", continent: "", climate: "", month: 0, budget: 0, days: 0, quiet: false, flight: 0 });
  nearestSortEnabled = false;
  activeCountry = "all";
  document.getElementById("destinationSearch").value = "";
  document.getElementById("searchInput").value = "";
  document.getElementById("countrySearch").value = "";
  document.getElementById("moodPrompt").value = "";
  activeMood = null;
  document.querySelectorAll(".mood-option").forEach(button => button.classList.remove("active"));
  document.getElementById("moodWelcome").textContent = "";
  document.getElementById("moodResults").replaceChildren();
  renderCountryFilters();
  updateHomeDiscovery();
}

function requestHomepageGeolocation() {
  const status = document.getElementById("locationStatus");
  if (!navigator.geolocation) {
    status.textContent = homeTravelText("locationUnavailable");
    return;
  }
  status.textContent = homeTravelText("locationLoading");
  navigator.geolocation.getCurrentPosition(position => {
    homepageLocation = { lat: position.coords.latitude, lng: position.coords.longitude };
    status.textContent = homeTravelText("locationReady");
    if (nearestSortEnabled) sortHomepageCards();
    filterLandmarks(destinationSearch.value);
    renderSpotlight();
  }, error => {
    console.warn("Could not get the visitor's location.", error);
    status.textContent = error.code === error.PERMISSION_DENIED
      ? homeTravelText("locationDenied")
      : homeTravelText("locationUnavailable");
  }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
}

document.getElementById("dailyWonderOpen").addEventListener("click", event => homepageOpenLandmark(event.currentTarget.dataset.landmark));
document.getElementById("seasonalTickerButton").addEventListener("click", event => homepageOpenLandmark(event.currentTarget.dataset.landmark));
document.getElementById("worldTimeSearch").addEventListener("input", event => {
  document.getElementById("worldTimeSearchStatus").textContent = "";
  renderHomepageTimeZoneResults(event.currentTarget.value);
});
document.getElementById("worldTimeSearchResults").addEventListener("click", event => {
  const button = event.target.closest("[data-add-time-zone]");
  if (!button) return;
  const zone = button.dataset.addTimeZone;
  const status = document.getElementById("worldTimeSearchStatus");
  if (homepageTimeZones.some(item => item.zone === zone) || homepageAdditionalTimeZones.includes(zone)) {
    status.textContent = homeTravelText("timeZoneAlreadyShown");
    return;
  }
  homepageAdditionalTimeZones.push(zone);
  renderHomepageClocks();
  status.textContent = homeTravelText("timeZoneAdded");
  document.getElementById("worldTimeSearch").value = "";
  renderHomepageTimeZoneResults("");
});
document.getElementById("worldTimeList").addEventListener("click", event => {
  const button = event.target.closest("[data-remove-time-zone]");
  if (!button) return;
  homepageAdditionalTimeZones = homepageAdditionalTimeZones.filter(zone => zone !== button.dataset.removeTimeZone);
  renderHomepageClocks();
});
document.getElementById("travelToolsHub").addEventListener("input", event => {
  const input = event.target.closest("input[data-select-search]");
  if (input) filterHomepageToolSelect(input);
});
document.getElementById("travelToolsHub").addEventListener("change", event => {
  const select = event.target.closest("select[id]");
  if (select && document.querySelector(`input[data-select-search="${CSS.escape(select.id)}"]`)) {
    updateSelectedLandmarkButton(select);
  }
});
document.getElementById("travelToolsHub").addEventListener("click", event => {
  const openButton = event.target.closest("[data-open-selected]");
  if (openButton) homepageOpenLandmark(openButton.dataset.landmark);
});
document.getElementById("travelToolsLauncher").addEventListener("click", event => {
  const launcher = event.target.closest("[data-feature-view]");
  if (launcher) openStandaloneFeature(launcher.dataset.featureView, launcher);
});
document.getElementById("backFromFeature").addEventListener("click", closeStandaloneFeature);
document.getElementById("copyGlobalGreeting").addEventListener("click", async event => {
  const phrase = event.currentTarget.dataset.phrase || "";
  const status = document.getElementById("globalGreetingStatus");
  try {
    await navigator.clipboard.writeText(phrase);
    status.textContent = homeTravelText("greetingCopied");
  } catch (error) {
    console.warn("Could not copy the greeting to the clipboard.", error);
    status.textContent = homeTravelText("greetingCopyFailed");
  }
});
document.getElementById("spotlightGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-landmark]");
  if (button) homepageOpenLandmark(button.dataset.landmark);
});
document.getElementById("randomLandmarkCard").addEventListener("click", event => {
  const button = event.target.closest("[data-landmark]");
  if (button) homepageOpenLandmark(button.dataset.landmark);
});
document.getElementById("spinGlobe").addEventListener("click", event => {
  const button = event.currentTarget;
  if (button.disabled || !homepageLandmarks.length) return;
  button.disabled = true;
  button.classList.add("spinning");
  const label = button.querySelector("[data-i18n='spinGlobe']");
  label.textContent = homeTravelText("spinBusy");
  window.setTimeout(() => {
    const landmark = homepageLandmarks[Math.floor(Math.random() * homepageLandmarks.length)];
    const preview = document.getElementById("randomLandmarkCard");
    preview.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = `${homeTravelText("randomPick")}: ${homepageLandmarkName(landmark)}`;
    const location = document.createElement("span");
    location.textContent = `${homepageLandmarkCountry(landmark)} · ${localizedWorldText(landmark.city, landmark, "city")}`;
    const open = makeToolButton(homeTravelText("openDetails"), { "data-landmark": landmark.id });
    preview.append(title, location, open);
    preview.hidden = false;
    button.disabled = false;
    button.classList.remove("spinning");
    label.textContent = homeTravelText("spinGlobe");
  }, 850);
});
document.getElementById("resetDiscovery").addEventListener("click", resetHomepageFilters);
document.getElementById("budgetMax").addEventListener("change", event => {
  homepageDiscoveryState.budget = Number(event.target.value);
  updateHomeDiscovery();
});
document.getElementById("availableDays").addEventListener("change", event => {
  homepageDiscoveryState.days = Number(event.target.value);
  updateHomeDiscovery();
});
document.getElementById("quietPlacesOnly").addEventListener("change", event => {
  homepageDiscoveryState.quiet = event.target.checked;
  updateHomeDiscovery();
});
document.getElementById("flightDuration").addEventListener("change", event => {
  homepageDiscoveryState.flight = Number(event.target.value);
  updateHomeDiscovery();
});
document.getElementById("useMyLocation").addEventListener("click", requestHomepageGeolocation);
document.getElementById("sortNearest").addEventListener("click", event => {
  nearestSortEnabled = !nearestSortEnabled;
  event.currentTarget.setAttribute("aria-pressed", String(nearestSortEnabled));
  sortHomepageCards();
  filterLandmarks(destinationSearch.value);
  renderSpotlight();
});
document.getElementById("compareWeatherButton").addEventListener("click", loadGlobalWeatherComparison);
["compareLandmarkOne", "compareLandmarkTwo"].forEach(id => {
  document.getElementById(id).addEventListener("change", renderLandmarkComparison);
});
["costLandmarkOne", "costLandmarkTwo"].forEach(id => {
  document.getElementById(id).addEventListener("change", renderCityCostComparison);
});
document.getElementById("packingDestination").addEventListener("change", renderPackingChecklist);
document.getElementById("packingDays").addEventListener("change", renderPackingChecklist);
document.getElementById("generatePackingList").addEventListener("click", () => {
  renderPackingChecklist();
  document.getElementById("packingList").dataset.storageError = "false";
  document.getElementById("packingList").setAttribute("aria-label", homeTravelText("packingGenerated"));
});
document.getElementById("packingAddForm").addEventListener("submit", addCustomPackingItem);
document.getElementById("guessOptions").addEventListener("click", event => {
  const button = event.target.closest("[data-guess-id]");
  if (button) answerLandmarkGuess(button.dataset.guessId);
});
document.getElementById("nextGuess").addEventListener("click", startLandmarkGuess);
guessGameScore = readGuessScore();
refreshHomepageFeatures();
renderPackingChecklist();
window.setInterval(() => renderHomepageClocks(), 30_000);
window.setInterval(() => {
  currentSeasonalIndex = (currentSeasonalIndex + 1) % Math.max(homepageLandmarks.length, 1);
  renderSeasonalTicker();
}, 12_000);

initializeAccount();
let initialLanguage = "en";
try {
  const savedLanguage = localStorage.getItem("siteLanguage");
  if (languageCodes.includes(savedLanguage)) initialLanguage = savedLanguage;
} catch (error) {
  console.warn("Could not read the saved language.", error);
}
applyLanguage(initialLanguage);
setLanguagePickerValue(initialLanguage);
