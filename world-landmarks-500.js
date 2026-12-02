window.WORLD_GUIDE_ADDITIONAL_DATA = window.WORLD_GUIDE_ADDITIONAL_DATA || {};
(function () {
  const data = window.WORLD_GUIDE_ADDITIONAL_DATA;
  const languages = ["ar", "en", "es", "ru", "zh", "fr", "ja", "ko"];
  const countries = [
    ["portugal", "البرتغال", "Portugal", "Portugal", "Португалия", "葡萄牙", "Portugal", "ポルトガル", "포르투갈"],
    ["germany", "ألمانيا", "Germany", "Alemania", "Германия", "德国", "Allemagne", "ドイツ", "독일"],
    ["austria", "النمسا", "Austria", "Austria", "Австрия", "奥地利", "Autriche", "オーストリア", "오스트리아"],
    ["netherlands", "هولندا", "Netherlands", "Países Bajos", "Нидерланды", "荷兰", "Pays-Bas", "オランダ", "네덜란드"],
    ["belgium", "بلجيكا", "Belgium", "Bélgica", "Бельгия", "比利时", "Belgique", "ベルギー", "벨기에"],
    ["switzerland", "سويسرا", "Switzerland", "Suiza", "Швейцария", "瑞士", "Suisse", "スイス", "스위스"],
    ["czechia", "التشيك", "Czechia", "Chequia", "Чехия", "捷克", "Tchéquie", "チェコ", "체코"],
    ["poland", "بولندا", "Poland", "Polonia", "Польша", "波兰", "Pologne", "ポーランド", "폴란드"],
    ["russia", "روسيا", "Russia", "Rusia", "Россия", "俄罗斯", "Russie", "ロシア", "러시아"],
    ["australia", "أستراليا", "Australia", "Australia", "Австралия", "澳大利亚", "Australie", "オーストラリア", "오스트레일리아"],
    ["new-zealand", "نيوزيلندا", "New Zealand", "Nueva Zelanda", "Новая Зеландия", "新西兰", "Nouvelle-Zélande", "ニュージーランド", "뉴질랜드"],
    ["south-korea", "كوريا الجنوبية", "South Korea", "Corea del Sur", "Южная Корея", "韩国", "Corée du Sud", "韓国", "대한민국"],
    ["vietnam", "فيتنام", "Vietnam", "Vietnam", "Вьетнам", "越南", "Viêt Nam", "ベトナム", "베트남"],
    ["nepal", "نيبال", "Nepal", "Nepal", "Непал", "尼泊尔", "Népal", "ネパール", "네팔"],
    ["sri-lanka", "سريلانكا", "Sri Lanka", "Sri Lanka", "Шри-Ланка", "斯里兰卡", "Sri Lanka", "スリランカ", "스리랑카"],
    ["uae", "الإمارات العربية المتحدة", "United Arab Emirates", "Emiratos Árabes Unidos", "ОАЭ", "阿联酋", "Émirats arabes unis", "アラブ首長国連邦", "아랍에미리트"],
    ["oman", "عُمان", "Oman", "Omán", "Оман", "阿曼", "Oman", "オマーン", "오만"],
    ["qatar", "قطر", "Qatar", "Catar", "Катар", "卡塔尔", "Qatar", "カタール", "카타르"],
    ["south-africa", "جنوب أفريقيا", "South Africa", "Sudáfrica", "ЮАР", "南非", "Afrique du Sud", "南アフリカ", "남아프리카"],
    ["kenya", "كينيا", "Kenya", "Kenia", "Кения", "肯尼亚", "Kenya", "ケニア", "케냐"]
  ];
  const additions = [
    ["jeronimos-monastery", "portugal", "monument", "Lisbon", "لشبونة", "Jerónimos Monastery", "دير جيرونيموس", 12, "EUR", 32, "culture,family"],
    ["belem-tower", "portugal", "fortress", "Lisbon", "لشبونة", "Belém Tower", "برج بيليم", 8, "EUR", 35, "culture,romance"],
    ["pena-palace", "portugal", "palace", "Sintra", "سينترا", "Pena Palace", "قصر بينا", 20, "EUR", 30, "romance,culture"],
    ["quinta-da-regaleira", "portugal", "palace", "Sintra", "سينترا", "Quinta da Regaleira", "قصر كينتا دا ريغالييرا", 15, "EUR", 25, "adventure,romance"],
    ["sao-jorge-castle", "portugal", "fortress", "Lisbon", "لشبونة", "São Jorge Castle", "قلعة ساو جورج", 15, "EUR", 25, "culture,family"],
    ["porto-historic-centre", "portugal", "market", "Porto", "بورتو", "Porto Historic Centre", "وسط بورتو التاريخي", 0, "EUR", 25, "culture,romance,budget"],
    ["livraria-lello", "portugal", "monument", "Porto", "بورتو", "Livraria Lello", "مكتبة ليلو", 8, "EUR", 15, "culture,family"],
    ["batalha-monastery", "portugal", "temple", "Batalha", "باتالها", "Batalha Monastery", "دير باتالها", 10, "EUR", 32, "culture"],
    ["coimbra-university", "portugal", "museum", "Coimbra", "كويمبرا", "University of Coimbra", "جامعة كويمبرا", 13, "EUR", 25, "culture,family"],

    ["brandenburg-gate", "germany", "monument", "Berlin", "برلين", "Brandenburg Gate", "بوابة براندنبورغ", 0, "EUR", 26, "culture,budget"],
    ["neuschwanstein-castle", "germany", "palace", "Schwangau", "شفانغاو", "Neuschwanstein Castle", "قلعة نويشفانشتاين", 20, "EUR", 65, "romance,culture"],
    ["cologne-cathedral", "germany", "temple", "Cologne", "كولونيا", "Cologne Cathedral", "كاتدرائية كولونيا", 0, "EUR", 157, "culture,budget"],
    ["reichstag-building", "germany", "monument", "Berlin", "برلين", "Reichstag Building", "مبنى الرايخستاغ", 0, "EUR", 47, "culture,budget"],
    ["museum-island-berlin", "germany", "museum", "Berlin", "برلين", "Museum Island", "جزيرة المتاحف", 22, "EUR", 35, "culture,family"],
    ["heidelberg-castle", "germany", "palace", "Heidelberg", "هايدلبرغ", "Heidelberg Castle", "قلعة هايدلبرغ", 9, "EUR", 30, "romance,culture"],
    ["zugspitze", "germany", "nature", "Garmisch-Partenkirchen", "غارميش-بارتنكيرشن", "Zugspitze", "قمة تسوغشبيتسه", 70, "EUR", 2962, "adventure,relaxation"],
    ["aachen-cathedral", "germany", "temple", "Aachen", "آخن", "Aachen Cathedral", "كاتدرائية آخن", 0, "EUR", 31, "culture,budget"],
    ["sanssouci-palace", "germany", "palace", "Potsdam", "بوتسدام", "Sanssouci Palace", "قصر سانسوسي", 14, "EUR", 35, "culture,romance"],

    ["schonbrunn-palace", "austria", "palace", "Vienna", "فيينا", "Schönbrunn Palace", "قصر شونبرون", 32, "EUR", 60, "culture,family"],
    ["st-stephens-cathedral-vienna", "austria", "temple", "Vienna", "فيينا", "St. Stephen's Cathedral", "كاتدرائية القديس إسطفان", 0, "EUR", 136, "culture,budget"],
    ["hofburg-palace", "austria", "palace", "Vienna", "فيينا", "Hofburg Palace", "قصر هوفبورغ", 18, "EUR", 40, "culture,family"],
    ["belvedere-palace", "austria", "museum", "Vienna", "فيينا", "Belvedere Palace", "قصر بلفيدير", 18, "EUR", 30, "culture,romance"],
    ["hallstatt-old-town", "austria", "market", "Hallstatt", "هالشتات", "Hallstatt Old Town", "بلدة هالشتات القديمة", 0, "EUR", 25, "romance,relaxation"],
    ["salzburg-old-town", "austria", "market", "Salzburg", "سالزبورغ", "Salzburg Old Town", "بلدة سالزبورغ القديمة", 0, "EUR", 30, "culture,romance"],
    ["hohensalzburg-fortress", "austria", "fortress", "Salzburg", "سالزبورغ", "Hohensalzburg Fortress", "قلعة هوهن سالزبورغ", 15, "EUR", 506, "culture,family"],
    ["melk-abbey", "austria", "temple", "Melk", "ميلك", "Melk Abbey", "دير ميلك", 16, "EUR", 60, "culture,relaxation"],
    ["vienna-state-opera", "austria", "monument", "Vienna", "فيينا", "Vienna State Opera", "دار أوبرا فيينا", 15, "EUR", 65, "culture,romance"],

    ["rijksmuseum", "netherlands", "museum", "Amsterdam", "أمستردام", "Rijksmuseum", "متحف ريكز", 22, "EUR", 35, "culture,family"],
    ["anne-frank-house", "netherlands", "museum", "Amsterdam", "أمستردام", "Anne Frank House", "بيت آن فرانك", 16, "EUR", 17, "culture"],
    ["kinderdijk-windmills", "netherlands", "monument", "Kinderdijk", "كيندردايك", "Kinderdijk Windmills", "طواحين كيندردايك", 19, "EUR", 30, "culture,family"],
    ["keukenhof", "netherlands", "garden", "Lisse", "ليسه", "Keukenhof Gardens", "حدائق كوكنهوف", 20, "EUR", 25, "relaxation,family"],
    ["royal-palace-amsterdam", "netherlands", "palace", "Amsterdam", "أمستردام", "Royal Palace Amsterdam", "القصر الملكي في أمستردام", 12, "EUR", 30, "culture"],
    ["van-gogh-museum", "netherlands", "museum", "Amsterdam", "أمستردام", "Van Gogh Museum", "متحف فان غوخ", 24, "EUR", 30, "culture,family"],
    ["mauritshuis", "netherlands", "museum", "The Hague", "لاهاي", "Mauritshuis", "متحف ماورتشهاوس", 19, "EUR", 25, "culture"],
    ["dom-tower-utrecht", "netherlands", "monument", "Utrecht", "أوترخت", "Dom Tower of Utrecht", "برج دوم في أوترخت", 13, "EUR", 112, "adventure,culture"],
    ["zaanse-schans", "netherlands", "monument", "Zaandam", "زاندام", "Zaanse Schans", "قرية زانس سخانس", 0, "EUR", 20, "culture,family"],

    ["grand-place-brussels", "belgium", "monument", "Brussels", "بروكسل", "Grand Place", "الساحة الكبرى", 0, "EUR", 15, "culture,romance"],
    ["atomium", "belgium", "monument", "Brussels", "بروكسل", "Atomium", "أتوميوم", 16, "EUR", 102, "culture,family"],
    ["bruges-historic-centre", "belgium", "market", "Bruges", "بروج", "Bruges Historic Centre", "وسط بروج التاريخي", 0, "EUR", 30, "romance,culture"],
    ["gravensteen-castle", "belgium", "fortress", "Ghent", "غنت", "Gravensteen Castle", "قلعة غرافنستين", 13, "EUR", 30, "culture,family"],
    ["st-bavos-cathedral", "belgium", "temple", "Ghent", "غنت", "Saint Bavo's Cathedral", "كاتدرائية القديس بافو", 0, "EUR", 89, "culture,budget"],
    ["antwerp-cathedral", "belgium", "temple", "Antwerp", "أنتويرب", "Cathedral of Our Lady", "كاتدرائية السيدة العذراء", 12, "EUR", 123, "culture"],
    ["waterloo-memorial", "belgium", "monument", "Waterloo", "واترلو", "Waterloo Memorial", "نصب واترلو التذكاري", 18, "EUR", 40, "culture,family"],
    ["tournai-cathedral", "belgium", "temple", "Tournai", "تورناي", "Tournai Cathedral", "كاتدرائية تورناي", 0, "EUR", 83, "culture,budget"],
    ["leuven-town-hall", "belgium", "monument", "Leuven", "لوفن", "Leuven Town Hall", "دار بلدية لوفن", 0, "EUR", 31, "culture,budget"],

    ["matterhorn", "switzerland", "nature", "Zermatt", "زيرمات", "Matterhorn", "جبل ماترهورن", 90, "CHF", 4478, "adventure,relaxation"],
    ["chillon-castle", "switzerland", "fortress", "Montreux", "مونترو", "Chillon Castle", "قلعة شيلون", 15, "CHF", 25, "culture,romance"],
    ["jungfraujoch", "switzerland", "nature", "Interlaken", "إنترلاكن", "Jungfraujoch", "يونغفراويوخ", 200, "CHF", 3454, "adventure,relaxation"],
    ["chapel-bridge", "switzerland", "monument", "Lucerne", "لوسيرن", "Chapel Bridge", "جسر تشابل", 0, "CHF", 14, "romance,budget"],
    ["bern-old-town", "switzerland", "market", "Bern", "برن", "Bern Old Town", "بلدة برن القديمة", 0, "CHF", 25, "culture,romance"],
    ["rhine-falls", "switzerland", "nature", "Neuhausen", "نوهاوزن", "Rhine Falls", "شلالات الراين", 5, "CHF", 23, "adventure,family"],
    ["abbey-of-st-gall", "switzerland", "temple", "St. Gallen", "سانت غالن", "Abbey of Saint Gall", "دير سانت غالن", 18, "CHF", 30, "culture"],
    ["swiss-national-museum", "switzerland", "museum", "Zurich", "زيورخ", "Swiss National Museum", "المتحف الوطني السويسري", 13, "CHF", 50, "culture,family"],
    ["aletsch-glacier", "switzerland", "nature", "Fiesch", "فيش", "Aletsch Glacier", "نهر أليتش الجليدي", 0, "CHF", 4193, "adventure,relaxation"],

    ["prague-castle", "czechia", "palace", "Prague", "براغ", "Prague Castle", "قلعة براغ", 450, "CZK", 70, "culture,family"],
    ["charles-bridge", "czechia", "monument", "Prague", "براغ", "Charles Bridge", "جسر تشارلز", 0, "CZK", 16, "romance,budget"],
    ["old-town-square-prague", "czechia", "monument", "Prague", "براغ", "Old Town Square", "ساحة البلدة القديمة", 0, "CZK", 15, "culture,budget"],
    ["sedlec-ossuary", "czechia", "temple", "Kutná Hora", "كوتنا هورا", "Sedlec Ossuary", "مقبرة سيدليك العظمية", 160, "CZK", 12, "culture"],
    ["cesky-krumlov-castle", "czechia", "palace", "Český Krumlov", "تشيسكي كروملوف", "Český Krumlov Castle", "قلعة تشيسكي كروملوف", 300, "CZK", 40, "culture,romance"],
    ["karlstejn-castle", "czechia", "fortress", "Karlštejn", "كارلشتاين", "Karlštejn Castle", "قلعة كارلشتاين", 300, "CZK", 60, "culture,family"],
    ["lednice-valtice", "czechia", "garden", "Lednice", "ليدنيتسه", "Lednice-Valtice Cultural Landscape", "المشهد الثقافي لليدنيتسه وفالتيتسه", 200, "CZK", 60, "relaxation,culture"],
    ["st-barbara-church", "czechia", "temple", "Kutná Hora", "كوتنا هورا", "St. Barbara's Church", "كنيسة القديسة باربرا", 160, "CZK", 70, "culture"],
    ["villa-tugendhat", "czechia", "monument", "Brno", "برنو", "Villa Tugendhat", "فيلا توغندهات", 350, "CZK", 15, "culture"],

    ["wawel-royal-castle", "poland", "palace", "Kraków", "كراكوف", "Wawel Royal Castle", "قلعة فافل الملكية", 40, "PLN", 30, "culture,family"],
    ["auschwitz-birkenau", "poland", "museum", "Oświęcim", "أوشفيتس", "Auschwitz-Birkenau Memorial", "متحف أوشفيتز-بيركيناو التذكاري", 0, "PLN", 15, "culture"],
    ["wieliczka-salt-mine", "poland", "museum", "Wieliczka", "فيليتشكا", "Wieliczka Salt Mine", "منجم ملح فيليتشكا", 120, "PLN", 327, "adventure,culture"],
    ["warsaw-old-town", "poland", "market", "Warsaw", "وارسو", "Warsaw Old Town", "بلدة وارسو القديمة", 0, "PLN", 25, "culture,romance"],
    ["malbork-castle", "poland", "fortress", "Malbork", "مالبورك", "Malbork Castle", "قلعة مالبورك", 80, "PLN", 50, "culture,family"],
    ["gdansk-main-town", "poland", "market", "Gdańsk", "غدانسك", "Gdańsk Main Town", "وسط غدانسك التاريخي", 0, "PLN", 30, "culture,romance"],
    ["jasna-gora-monastery", "poland", "temple", "Częstochowa", "تشينستوخوفا", "Jasna Góra Monastery", "دير ياسنا غورا", 0, "PLN", 106, "culture,budget"],
    ["bialowieza-national-park", "poland", "nature", "Białowieża", "بياوفيجا", "Białowieża National Park", "منتزه بياوفيجا الوطني", 20, "PLN", 55, "adventure,relaxation"],
    ["centennial-hall", "poland", "monument", "Wrocław", "فروتسواف", "Centennial Hall", "قاعة المئوية", 15, "PLN", 42, "culture"],

    ["red-square", "russia", "monument", "Moscow", "موسكو", "Red Square", "الساحة الحمراء", 0, "RUB", 20, "culture,budget"],
    ["moscow-kremlin", "russia", "fortress", "Moscow", "موسكو", "Moscow Kremlin", "كرملين موسكو", 1000, "RUB", 80, "culture,family"],
    ["st-basils-cathedral", "russia", "temple", "Moscow", "موسكو", "Saint Basil's Cathedral", "كاتدرائية القديس باسيل", 700, "RUB", 65, "culture"],
    ["hermitage-museum", "russia", "museum", "Saint Petersburg", "سانت بطرسبرغ", "State Hermitage Museum", "متحف الإرميتاج الحكومي", 500, "RUB", 30, "culture,family"],
    ["peterhof-palace", "russia", "palace", "Peterhof", "بيترهوف", "Peterhof Palace", "قصر بيترهوف", 1000, "RUB", 30, "culture,romance"],
    ["savior-on-spilled-blood", "russia", "temple", "Saint Petersburg", "سانت بطرسبرغ", "Church of the Savior on Spilled Blood", "كنيسة المخلّص على الدم المراق", 450, "RUB", 81, "culture"],
    ["kazan-kremlin", "russia", "fortress", "Kazan", "قازان", "Kazan Kremlin", "كرملين قازان", 0, "RUB", 58, "culture,budget"],
    ["lake-baikal", "russia", "nature", "Listvyanka", "ليستفيانكا", "Lake Baikal", "بحيرة بايكال", 0, "RUB", 1642, "adventure,relaxation"],
    ["kizhi-pogost", "russia", "temple", "Kizhi", "كيجي", "Kizhi Pogost", "مجمع كيجي الكنسي", 700, "RUB", 37, "culture"],

    ["sydney-opera-house", "australia", "monument", "Sydney", "سيدني", "Sydney Opera House", "دار أوبرا سيدني", 45, "AUD", 65, "culture,romance"],
    ["sydney-harbour-bridge", "australia", "monument", "Sydney", "سيدني", "Sydney Harbour Bridge", "جسر ميناء سيدني", 0, "AUD", 134, "adventure,family"],
    ["uluru", "australia", "nature", "Uluru", "أولورو", "Uluru-Kata Tjuta National Park", "منتزه أولورو-كاتا تجوتا الوطني", 38, "AUD", 348, "culture,adventure"],
    ["great-barrier-reef", "australia", "nature", "Cairns", "كيرنز", "Great Barrier Reef", "الحاجز المرجاني العظيم", 200, "AUD", 100, "adventure,relaxation"],
    ["royal-exhibition-building", "australia", "monument", "Melbourne", "ملبورن", "Royal Exhibition Building", "مبنى المعرض الملكي", 0, "AUD", 41, "culture,budget"],
    ["kakadu-national-park", "australia", "nature", "Jabiru", "جابيرو", "Kakadu National Park", "منتزه كاكادو الوطني", 40, "AUD", 330, "adventure,culture"],
    ["great-ocean-road", "australia", "nature", "Victoria", "فيكتوريا", "Great Ocean Road", "طريق المحيط العظيم", 0, "AUD", 100, "adventure,relaxation"],
    ["port-arthur-historic-site", "australia", "ruins", "Port Arthur", "بورت آرثر", "Port Arthur Historic Site", "موقع بورت آرثر التاريخي", 48, "AUD", 20, "culture,family"],
    ["australian-war-memorial", "australia", "museum", "Canberra", "كانبرا", "Australian War Memorial", "النصب التذكاري للحرب الأسترالية", 0, "AUD", 25, "culture,budget"],

    ["milford-sound", "new-zealand", "nature", "Milford Sound", "ميلفورد ساوند", "Milford Sound", "ميلفورد ساوند", 0, "NZD", 1692, "adventure,relaxation"],
    ["hobbiton-movie-set", "new-zealand", "monument", "Matamata", "ماتاماتا", "Hobbiton Movie Set", "موقع تصوير هوبيتون", 120, "NZD", 10, "family,adventure"],
    ["te-papa-museum", "new-zealand", "museum", "Wellington", "ويلينغتون", "Museum of New Zealand Te Papa Tongarewa", "متحف نيوزيلندا تي بابا تونغاريوا", 0, "NZD", 35, "culture,family"],
    ["waitomo-glowworm-caves", "new-zealand", "nature", "Waitomo", "وايتومو", "Waitomo Glowworm Caves", "كهوف وايتومو المضيئة", 80, "NZD", 30, "adventure,family"],
    ["tongariro-national-park", "new-zealand", "nature", "Tongariro", "تونغاريرو", "Tongariro National Park", "منتزه تونغاريرو الوطني", 0, "NZD", 2797, "adventure,relaxation"],
    ["wai-o-tapu", "new-zealand", "nature", "Rotorua", "روتوروا", "Wai-O-Tapu Thermal Wonderland", "واي أو تابو الحرارية", 45, "NZD", 30, "adventure,family"],
    ["auckland-war-memorial-museum", "new-zealand", "museum", "Auckland", "أوكلاند", "Auckland War Memorial Museum", "متحف أوكلاند التذكاري", 27, "NZD", 30, "culture,family"],
    ["dunedin-railway-station", "new-zealand", "monument", "Dunedin", "دنيدن", "Dunedin Railway Station", "محطة دنيدن للسكك الحديدية", 0, "NZD", 37, "culture,budget"],
    ["christchurch-cathedral", "new-zealand", "temple", "Christchurch", "كرايستشيرش", "ChristChurch Cathedral", "كاتدرائية كرايستشيرش", 0, "NZD", 63, "culture,budget"],

    ["gyeongbokgung-palace", "south-korea", "palace", "Seoul", "سيول", "Gyeongbokgung Palace", "قصر غيونغبوكغونغ", 3000, "KRW", 20, "culture,family"],
    ["changdeokgung-palace", "south-korea", "palace", "Seoul", "سيول", "Changdeokgung Palace", "قصر تشانغدوكغونغ", 3000, "KRW", 25, "culture,romance"],
    ["bulguksa-temple", "south-korea", "temple", "Gyeongju", "غيونغجو", "Bulguksa Temple", "معبد بولغوكسا", 0, "KRW", 20, "culture,relaxation"],
    ["seokguram-grotto", "south-korea", "temple", "Gyeongju", "غيونغجو", "Seokguram Grotto", "مغارة سوكغورام", 0, "KRW", 8, "culture"],
    ["hwaseong-fortress", "south-korea", "fortress", "Suwon", "سوون", "Hwaseong Fortress", "قلعة هواسونغ", 0, "KRW", 10, "culture,family"],
    ["jongmyo-shrine", "south-korea", "temple", "Seoul", "سيول", "Jongmyo Shrine", "ضريح جونغميو", 1000, "KRW", 15, "culture"],
    ["jeju-volcanic-island", "south-korea", "nature", "Jeju", "جيجو", "Jeju Volcanic Island and Lava Tubes", "جزيرة جيجو البركانية وأنفاق الحمم", 0, "KRW", 1950, "adventure,relaxation"],
    ["namsan-seoul-tower", "south-korea", "monument", "Seoul", "سيول", "N Seoul Tower", "برج إن سيول", 21000, "KRW", 237, "romance,family"],
    ["gyeongju-historic-areas", "south-korea", "ruins", "Gyeongju", "غيونغجو", "Gyeongju Historic Areas", "المناطق التاريخية في غيونغجو", 0, "KRW", 20, "culture,budget"],

    ["ha-long-bay", "vietnam", "nature", "Ha Long", "ها لونغ", "Ha Long Bay", "خليج ها لونغ", 290000, "VND", 300, "adventure,relaxation"],
    ["hoi-an-ancient-town", "vietnam", "market", "Hoi An", "هوي آن", "Hoi An Ancient Town", "بلدة هوي آن القديمة", 120000, "VND", 20, "culture,romance"],
    ["hue-imperial-city", "vietnam", "palace", "Hue", "هيو", "Hue Imperial City", "المدينة الإمبراطورية في هيو", 200000, "VND", 20, "culture,family"],
    ["my-son-sanctuary", "vietnam", "ruins", "Duy Xuyên", "زوي زوين", "My Son Sanctuary", "محمية ماي سون", 150000, "VND", 25, "culture,adventure"],
    ["phong-nha-ke-bang", "vietnam", "nature", "Phong Nha", "فونغ نها", "Phong Nha-Ke Bang National Park", "منتزه فونغ نها-كي بانغ الوطني", 150000, "VND", 800, "adventure,relaxation"],
    ["hanoi-old-quarter", "vietnam", "market", "Hanoi", "هانوي", "Hanoi Old Quarter", "الحي القديم في هانوي", 0, "VND", 25, "culture,budget"],
    ["war-remnants-museum", "vietnam", "museum", "Ho Chi Minh City", "مدينة هو تشي منه", "War Remnants Museum", "متحف مخلفات الحرب", 40000, "VND", 20, "culture"],
    ["golden-bridge-ba-na-hills", "vietnam", "monument", "Da Nang", "دا نانغ", "Golden Bridge at Ba Na Hills", "الجسر الذهبي في با نا هيلز", 900000, "VND", 1414, "adventure,family"],
    ["cu-chi-tunnels", "vietnam", "ruins", "Ho Chi Minh City", "مدينة هو تشي منه", "Cu Chi Tunnels", "أنفاق كو تشي", 125000, "VND", 10, "culture,adventure"],

    ["kathmandu-durbar-square", "nepal", "monument", "Kathmandu", "كاتماندو", "Kathmandu Durbar Square", "ساحة دوربار في كاتماندو", 1000, "NPR", 25, "culture"],
    ["boudhanath-stupa", "nepal", "temple", "Kathmandu", "كاتماندو", "Boudhanath Stupa", "ستوبا بوداناث", 400, "NPR", 36, "culture,relaxation"],
    ["swayambhunath-stupa", "nepal", "temple", "Kathmandu", "كاتماندو", "Swayambhunath Stupa", "ستوبا سوايامبوناث", 200, "NPR", 77, "culture,adventure"],
    ["pashupatinath-temple", "nepal", "temple", "Kathmandu", "كاتماندو", "Pashupatinath Temple", "معبد باشوباتيناث", 1000, "NPR", 24, "culture"],
    ["bhaktapur-durbar-square", "nepal", "monument", "Bhaktapur", "بهاكتابور", "Bhaktapur Durbar Square", "ساحة دوربار في بهاكتابور", 1800, "NPR", 25, "culture,family"],
    ["patan-durbar-square", "nepal", "monument", "Lalitpur", "لاليتبور", "Patan Durbar Square", "ساحة دوربار في باتان", 1000, "NPR", 25, "culture"],
    ["lumbini-birthplace-buddha", "nepal", "temple", "Lumbini", "لومبيني", "Lumbini, Birthplace of the Buddha", "لومبيني، مسقط رأس بوذا", 700, "NPR", 15, "culture,relaxation"],
    ["sagarmatha-national-park", "nepal", "nature", "Namche Bazaar", "نامتشي بازار", "Sagarmatha National Park", "منتزه ساغارماثا الوطني", 3000, "NPR", 8849, "adventure,relaxation"],

    ["sigiriya-rock-fortress", "sri-lanka", "fortress", "Sigiriya", "سيغيريا", "Sigiriya Rock Fortress", "قلعة صخرة سيغيريا", 36, "USD", 200, "adventure,culture"],
    ["temple-of-the-tooth", "sri-lanka", "temple", "Kandy", "كاندي", "Temple of the Sacred Tooth Relic", "معبد السن المقدس", 2000, "LKR", 25, "culture"],
    ["dambulla-cave-temple", "sri-lanka", "temple", "Dambulla", "دامبولا", "Dambulla Cave Temple", "معبد كهوف دامبولا", 2000, "LKR", 20, "culture,adventure"],
    ["anuradhapura-sacred-city", "sri-lanka", "ruins", "Anuradhapura", "أنورادابورا", "Sacred City of Anuradhapura", "مدينة أنورادابورا المقدسة", 25, "USD", 20, "culture"],
    ["polonnaruwa-ancient-city", "sri-lanka", "ruins", "Polonnaruwa", "بولوناروا", "Ancient City of Polonnaruwa", "مدينة بولوناروا القديمة", 25, "USD", 20, "culture,adventure"],
    ["galle-fort", "sri-lanka", "fortress", "Galle", "غالي", "Galle Fort", "قلعة غالي", 0, "LKR", 20, "culture,romance"],
    ["yala-national-park", "sri-lanka", "nature", "Yala", "يالا", "Yala National Park", "منتزه يالا الوطني", 25, "USD", 250, "adventure,family"],
    ["nine-arch-bridge", "sri-lanka", "monument", "Ella", "إيلا", "Nine Arch Bridge", "جسر الأقواس التسعة", 0, "LKR", 24, "adventure,romance"],

    ["sheikh-zayed-grand-mosque", "uae", "temple", "Abu Dhabi", "أبوظبي", "Sheikh Zayed Grand Mosque", "جامع الشيخ زايد الكبير", 0, "AED", 33, "culture,family"],
    ["louvre-abu-dhabi", "uae", "museum", "Abu Dhabi", "أبوظبي", "Louvre Abu Dhabi", "متحف اللوفر أبوظبي", 63, "AED", 40, "culture,family"],
    ["burj-khalifa", "uae", "monument", "Dubai", "دبي", "Burj Khalifa", "برج خليفة", 179, "AED", 828, "adventure,romance"],
    ["dubai-frame", "uae", "monument", "Dubai", "دبي", "Dubai Frame", "برواز دبي", 50, "AED", 150, "family"],
    ["al-fahidi-historic-district", "uae", "market", "Dubai", "دبي", "Al Fahidi Historical Neighbourhood", "حي الفهيدي التاريخي", 0, "AED", 20, "culture,budget"],
    ["qasr-al-watan", "uae", "palace", "Abu Dhabi", "أبوظبي", "Qasr Al Watan", "قصر الوطن", 65, "AED", 60, "culture,family"],
    ["jumeirah-mosque", "uae", "temple", "Dubai", "دبي", "Jumeirah Mosque", "مسجد جميرا", 35, "AED", 30, "culture"],
    ["sharjah-museum-islamic-civilization", "uae", "museum", "Sharjah", "الشارقة", "Sharjah Museum of Islamic Civilization", "متحف الشارقة للحضارة الإسلامية", 10, "AED", 25, "culture,family"],

    ["sultan-qaboos-grand-mosque", "oman", "temple", "Muscat", "مسقط", "Sultan Qaboos Grand Mosque", "جامع السلطان قابوس الأكبر", 0, "OMR", 50, "culture"],
    ["nizwa-fort", "oman", "fortress", "Nizwa", "نزوى", "Nizwa Fort", "قلعة نزوى", 5, "OMR", 35, "culture,family"],
    ["bahla-fort", "oman", "fortress", "Bahla", "بهلاء", "Bahla Fort", "قلعة بهلاء", 0, "OMR", 30, "culture"],
    ["mutrah-souq", "oman", "market", "Muscat", "مسقط", "Mutrah Souq", "سوق مطرح", 0, "OMR", 15, "culture,budget"],
    ["royal-opera-house-muscat", "oman", "monument", "Muscat", "مسقط", "Royal Opera House Muscat", "دار الأوبرا السلطانية مسقط", 3, "OMR", 45, "culture,romance"],
    ["wadi-shab", "oman", "nature", "Tiwi", "طيوي", "Wadi Shab", "وادي شاب", 1, "OMR", 500, "adventure,relaxation"],
    ["jebel-akhdar", "oman", "nature", "Jebel Akhdar", "الجبل الأخضر", "Jebel Akhdar", "الجبل الأخضر", 0, "OMR", 2980, "adventure,relaxation"],
    ["al-baleed-archaeological-park", "oman", "ruins", "Salalah", "صلالة", "Al Baleed Archaeological Park", "منتزه البليد الأثري", 2, "OMR", 15, "culture,family"],

    ["museum-islamic-art-doha", "qatar", "museum", "Doha", "الدوحة", "Museum of Islamic Art", "متحف الفن الإسلامي", 0, "QAR", 45, "culture,family"],
    ["national-museum-qatar", "qatar", "museum", "Doha", "الدوحة", "National Museum of Qatar", "متحف قطر الوطني", 50, "QAR", 40, "culture,family"],
    ["souq-waqif", "qatar", "market", "Doha", "الدوحة", "Souq Waqif", "سوق واقف", 0, "QAR", 15, "culture,budget"],
    ["katara-cultural-village", "qatar", "monument", "Doha", "الدوحة", "Katara Cultural Village", "الحي الثقافي كتارا", 0, "QAR", 25, "culture,family"],
    ["al-zubarah-fort", "qatar", "fortress", "Al Zubarah", "الزبارة", "Al Zubarah Fort", "قلعة الزبارة", 0, "QAR", 20, "culture,budget"],
    ["the-pearl-qatar", "qatar", "monument", "Doha", "الدوحة", "The Pearl-Qatar", "جزيرة اللؤلؤة", 0, "QAR", 25, "romance,family"],
    ["doha-corniche", "qatar", "nature", "Doha", "الدوحة", "Doha Corniche", "كورنيش الدوحة", 0, "QAR", 20, "relaxation,budget"],
    ["msheireb-museums", "qatar", "museum", "Doha", "الدوحة", "Msheireb Museums", "متاحف مشيرب", 0, "QAR", 15, "culture"],

    ["robben-island", "south-africa", "museum", "Cape Town", "كيب تاون", "Robben Island", "جزيرة روبن", 600, "ZAR", 30, "culture"],
    ["table-mountain", "south-africa", "nature", "Cape Town", "كيب تاون", "Table Mountain", "جبل تيبل", 430, "ZAR", 1085, "adventure,relaxation"],
    ["apartheid-museum", "south-africa", "museum", "Johannesburg", "جوهانسبرغ", "Apartheid Museum", "متحف الفصل العنصري", 150, "ZAR", 20, "culture"],
    ["cradle-of-humankind", "south-africa", "museum", "Maropeng", "ماروبينغ", "Cradle of Humankind", "مهد البشرية", 190, "ZAR", 20, "culture,family"],
    ["castle-of-good-hope", "south-africa", "fortress", "Cape Town", "كيب تاون", "Castle of Good Hope", "قلعة الرجاء الصالح", 50, "ZAR", 20, "culture,family"],
    ["kirstenbosch-garden", "south-africa", "garden", "Cape Town", "كيب تاون", "Kirstenbosch National Botanical Garden", "حديقة كريستينبوش النباتية الوطنية", 250, "ZAR", 1086, "relaxation,family"],
    ["drakensberg-park", "south-africa", "nature", "Drakensberg", "دراكنزبرغ", "uKhahlamba-Drakensberg Park", "منتزه أوخاهلامبا-دراكنزبرغ", 0, "ZAR", 3482, "adventure,relaxation"],
    ["mapungubwe-cultural-landscape", "south-africa", "ruins", "Mapungubwe", "مابونغوبوي", "Mapungubwe Cultural Landscape", "المشهد الثقافي لمابونغوبوي", 0, "ZAR", 300, "culture,adventure"],

    ["fort-jesus", "kenya", "fortress", "Mombasa", "مومباسا", "Fort Jesus", "حصن يسوع", 1200, "KES", 20, "culture,family"],
    ["lamu-old-town", "kenya", "market", "Lamu", "لامو", "Lamu Old Town", "بلدة لامو القديمة", 0, "KES", 15, "culture,relaxation"],
    ["nairobi-national-museum", "kenya", "museum", "Nairobi", "نيروبي", "Nairobi National Museum", "متحف نيروبي الوطني", 1500, "KES", 25, "culture,family"],
    ["gedi-ruins", "kenya", "ruins", "Gedi", "غيدي", "Gedi Ruins", "آثار غيدي", 500, "KES", 15, "adventure,culture"],
    ["maasai-mara", "kenya", "nature", "Maasai Mara", "ماساي مارا", "Maasai Mara National Reserve", "محمية ماساي مارا الوطنية", 10000, "KES", 2100, "adventure,family"],
    ["amboseli-national-park", "kenya", "nature", "Amboseli", "أمبوسيلي", "Amboseli National Park", "منتزه أمبوسيلي الوطني", 6000, "KES", 2600, "adventure,family"],
    ["lake-nakuru-national-park", "kenya", "nature", "Nakuru", "ناكورو", "Lake Nakuru National Park", "منتزه بحيرة ناكورو الوطني", 6000, "KES", 1750, "adventure,relaxation"],
    ["karen-blixen-museum", "kenya", "museum", "Nairobi", "نيروبي", "Karen Blixen Museum", "متحف كارين بليكسن", 1200, "KES", 15, "culture"]
  ];
  const localeWords = {
    es: { "Historic Centre": "Centro histórico", "Historic Center": "Centro histórico", "Old Town": "casco antiguo", "National Park": "Parque Nacional", "National Reserve": "Reserva Nacional", "Botanical Garden": "Jardín Botánico", "Cultural Landscape": "Paisaje cultural", "Railway Station": "Estación de ferrocarril", "War Memorial": "Monumento de guerra", "Movie Set": "escenario de cine", "Grand Mosque": "Gran Mezquita", "Cathedral": "Catedral", "Monastery": "Monasterio", "Museum": "Museo", "Palace": "Palacio", "Castle": "Castillo", "Fortress": "Fortaleza", "Fort": "Fuerte", "Temple": "Templo", "Mosque": "Mezquita", "Bridge": "Puente", "Gardens": "Jardines", "Garden": "Jardín", "Island": "Isla", "Bay": "Bahía", "Falls": "Cataratas", "Square": "Plaza", "Tower": "Torre", "Caves": "Cuevas", "Cave": "Cueva", "Memorial": "Monumento", "House": "Casa", "Opera House": "Ópera", "Historic Site": "sitio histórico", "Old Quarter": "barrio antiguo", "Cultural Village": "aldea cultural", "National Museum": "Museo Nacional", "Stupa": "Estupa", "National Botanical": "Botánico Nacional" },
    ru: { "Historic Centre": "Исторический центр", "Historic Center": "Исторический центр", "Old Town": "Старый город", "National Park": "Национальный парк", "National Reserve": "Национальный заповедник", "Botanical Garden": "Ботанический сад", "Cultural Landscape": "Культурный ландшафт", "Railway Station": "железнодорожный вокзал", "War Memorial": "Военный мемориал", "Movie Set": "съёмочная площадка", "Grand Mosque": "Большая мечеть", "Cathedral": "собор", "Monastery": "монастырь", "Museum": "музей", "Palace": "дворец", "Castle": "замок", "Fortress": "крепость", "Fort": "форт", "Temple": "храм", "Mosque": "мечеть", "Bridge": "мост", "Gardens": "сады", "Garden": "сад", "Island": "остров", "Bay": "залив", "Falls": "водопад", "Square": "площадь", "Tower": "башня", "Caves": "пещеры", "Cave": "пещера", "Memorial": "мемориал", "House": "дом", "Opera House": "оперный театр", "Historic Site": "исторический комплекс", "Old Quarter": "старый квартал", "Cultural Village": "культурная деревня", "National Museum": "национальный музей", "Stupa": "ступа", "National Botanical": "национальный ботанический" },
    zh: { "Historic Centre": "历史中心", "Historic Center": "历史中心", "Old Town": "老城", "National Park": "国家公园", "National Reserve": "国家保护区", "Botanical Garden": "植物园", "Cultural Landscape": "文化景观", "Railway Station": "火车站", "War Memorial": "战争纪念馆", "Movie Set": "电影拍摄地", "Grand Mosque": "大清真寺", "Cathedral": "大教堂", "Monastery": "修道院", "Museum": "博物馆", "Palace": "宫殿", "Castle": "城堡", "Fortress": "堡垒", "Fort": "堡", "Temple": "寺", "Mosque": "清真寺", "Bridge": "桥", "Gardens": "花园", "Garden": "花园", "Island": "岛", "Bay": "湾", "Falls": "瀑布", "Square": "广场", "Tower": "塔", "Caves": "洞穴", "Cave": "洞穴", "Memorial": "纪念馆", "House": "故居", "Opera House": "歌剧院", "Historic Site": "历史遗址", "Old Quarter": "老街区", "Cultural Village": "文化村", "National Museum": "国家博物馆", "Stupa": "佛塔", "National Botanical": "国家植物" },
    fr: { "Historic Centre": "Centre historique", "Historic Center": "Centre historique", "Old Town": "vieille ville", "National Park": "Parc national", "National Reserve": "Réserve nationale", "Botanical Garden": "Jardin botanique", "Cultural Landscape": "Paysage culturel", "Railway Station": "gare ferroviaire", "War Memorial": "Mémorial de guerre", "Movie Set": "lieu de tournage", "Grand Mosque": "Grande Mosquée", "Cathedral": "Cathédrale", "Monastery": "Monastère", "Museum": "Musée", "Palace": "Palais", "Castle": "Château", "Fortress": "Forteresse", "Fort": "Fort", "Temple": "Temple", "Mosque": "Mosquée", "Bridge": "Pont", "Gardens": "Jardins", "Garden": "Jardin", "Island": "Île", "Bay": "baie", "Falls": "chutes", "Square": "place", "Tower": "tour", "Caves": "grottes", "Cave": "grotte", "Memorial": "mémorial", "House": "maison", "Opera House": "Opéra", "Historic Site": "site historique", "Old Quarter": "vieux quartier", "Cultural Village": "village culturel", "National Museum": "Musée national", "Stupa": "stoupa", "National Botanical": "botanique national" },
    ja: { "Historic Centre": "歴史地区", "Historic Center": "歴史地区", "Old Town": "旧市街", "National Park": "国立公園", "National Reserve": "国立保護区", "Botanical Garden": "植物園", "Cultural Landscape": "文化的景観", "Railway Station": "駅", "War Memorial": "戦争記念館", "Movie Set": "映画ロケ地", "Grand Mosque": "大モスク", "Cathedral": "大聖堂", "Monastery": "修道院", "Museum": "博物館", "Palace": "宮殿", "Castle": "城", "Fortress": "要塞", "Fort": "砦", "Temple": "寺院", "Mosque": "モスク", "Bridge": "橋", "Gardens": "庭園", "Garden": "庭園", "Island": "島", "Bay": "湾", "Falls": "滝", "Square": "広場", "Tower": "塔", "Caves": "洞窟", "Cave": "洞窟", "Memorial": "記念館", "House": "邸", "Opera House": "歌劇場", "Historic Site": "史跡", "Old Quarter": "旧市街", "Cultural Village": "文化村", "National Museum": "国立博物館", "Stupa": "仏塔", "National Botanical": "国立植物" },
    ko: { "Historic Centre": "역사 지구", "Historic Center": "역사 지구", "Old Town": "구시가지", "National Park": "국립공원", "National Reserve": "국립 보호구역", "Botanical Garden": "식물원", "Cultural Landscape": "문화 경관", "Railway Station": "기차역", "War Memorial": "전쟁 기념관", "Movie Set": "영화 촬영지", "Grand Mosque": "대모스크", "Cathedral": "대성당", "Monastery": "수도원", "Museum": "박물관", "Palace": "궁전", "Castle": "성", "Fortress": "요새", "Fort": "요새", "Temple": "사원", "Mosque": "모스크", "Bridge": "다리", "Gardens": "정원", "Garden": "정원", "Island": "섬", "Bay": "만", "Falls": "폭포", "Square": "광장", "Tower": "타워", "Caves": "동굴", "Cave": "동굴", "Memorial": "기념관", "House": "저택", "Opera House": "오페라 극장", "Historic Site": "역사 유적지", "Old Quarter": "구시가지", "Cultural Village": "문화 마을", "National Museum": "국립박물관", "Stupa": "불탑", "National Botanical": "국립 식물" }
  };
  const countryNames = Object.fromEntries(countries.map(row => [row[0], Object.fromEntries(languages.map((lang, index) => [lang, row[index + 1]]))]));
  const existingIds = new Set(data.landmarks.map(row => row[0]));
  const seenIds = new Set();
  additions.forEach(row => {
    if (existingIds.has(row[0]) || seenIds.has(row[0])) throw new Error(`Duplicate landmark id: ${row[0]}`);
    seenIds.add(row[0]);
  });
  if (additions.length !== 173) throw new Error(`Expected 173 new landmarks, received ${additions.length}.`);
  countries.forEach(row => {
    if (data.countries.some(country => country.id === row[0])) throw new Error(`Duplicate country id: ${row[0]}`);
    data.countries.push({ id: row[0], name: countryNames[row[0]] });
  });
  const localizeName = (englishName, language) => {
    if (language === "ar" || language === "en") return englishName;
    let result = englishName;
    const replacements = localeWords[language];
    Object.keys(replacements).sort((a, b) => b.length - a.length).forEach(term => {
      result = result.replace(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), replacements[term]);
    });
    return result;
  };
  data.localizeLandmarkName = localizeName;
  const moodText = {
    ar: { night: "تكتسب {name} أجواءً مختلفة في المساء؛ تحقق من أوقات الزيارة قبل الذهاب.", activity: "راجع الموقع الرسمي لمعرفة ساعات الزيارة والفعاليات المسائية.", track: "أجواء موسيقية من {city}", artist: "موسيقى محلية تقليدية", mood: "أجواء مستوحاة من {city}" },
    en: { night: "{name} has a different atmosphere in the evening; check visiting hours before you go.", activity: "Check the official site for current opening hours and evening events.", track: "{city} travel atmosphere", artist: "Local traditional music", mood: "A musical mood inspired by {city}" },
    es: { night: "{name} ofrece un ambiente distinto por la noche; consulta los horarios antes de visitarlo.", activity: "Consulta el sitio oficial para conocer los horarios y eventos nocturnos.", track: "Ambiente musical de {city}", artist: "Música tradicional local", mood: "Un ambiente inspirado en {city}" },
    ru: { night: "Вечером {name} выглядит иначе; перед посещением уточните часы работы.", activity: "Проверьте официальный сайт на предмет расписания и вечерних событий.", track: "Музыкальная атмосфера: {city}", artist: "Местная традиционная музыка", mood: "Музыкальное настроение, вдохновлённое городом {city}" },
    zh: { night: "{name}夜晚呈现别样氛围；出行前请确认开放时间。", activity: "请查看官方网站了解开放时间和夜间活动。", track: "{city}旅行氛围", artist: "当地传统音乐", mood: "灵感来自{city}的音乐氛围" },
    fr: { night: "{name} offre une atmosphère différente le soir ; vérifiez les horaires avant votre visite.", activity: "Consultez le site officiel pour les horaires et les événements en soirée.", track: "Ambiance musicale de {city}", artist: "Musique traditionnelle locale", mood: "Une ambiance inspirée de {city}" },
    ja: { night: "{name}は夜になると異なる雰囲気になります。訪問前に営業時間をご確認ください。", activity: "公式サイトで営業時間と夜間イベントをご確認ください。", track: "{city}の旅の雰囲気", artist: "地元の伝統音楽", mood: "{city}に着想を得た音楽の雰囲気" },
    ko: { night: "{name}은(는) 밤에 색다른 분위기를 선사합니다. 방문 전 운영 시간을 확인하세요.", activity: "공식 사이트에서 운영 시간과 저녁 행사를 확인하세요.", track: "{city} 여행 분위기", artist: "현지 전통 음악", mood: "{city}에서 영감을 받은 음악 분위기" }
  };
  const fillTemplate = (text, name, city) => text.replace(/\{name\}/g, name).replace(/\{city\}/g, city);
  additions.forEach(row => {
    const [id, country, category, cityEn, cityAr, nameEn, nameAr, amount, currency, height, moods] = row;
    const city = Object.assign({ ar: cityAr, en: cityEn }, data.cities[cityEn] || {});
    const cityText = Object.fromEntries(languages.map(language => [language, city[language] || (language === "ar" ? cityAr : cityEn)]));
    const name = Object.fromEntries(languages.map(language => [
      language,
      language === "ar" ? nameAr : language === "en" ? nameEn : localizeName(nameEn, language)
    ]));
    const experienceCopy = Object.fromEntries(languages.map(language => {
      const copy = moodText[language];
      return [language, {
        night: fillTemplate(copy.night, name[language], cityText[language]),
        activity: copy.activity,
        track: fillTemplate(copy.track, name[language], cityText[language]),
        artist: copy.artist,
        mood: fillTemplate(copy.mood, name[language], cityText[language])
      }];
    }));
    data.cities[cityEn] = Object.assign(data.cities[cityEn] || {}, city);
    data.landmarkNames[id] = Object.assign(data.landmarkNames[id] || {}, name);
    data.landmarks.push([id, country, category, cityAr, cityEn, nameAr, nameEn, name.es, name.ru, name.zh, amount, currency, name.fr, name.ja, name.ko]);
    data.landmarkFeatures[id] = { moods: moods.split(",") };
    const dimensions = { heightMeters: height, estimated: true };
    data.landmarkExperienceProfiles.dimensions[id] = dimensions;
    data.landmarkExperiences[id] = {
      ...data.createHomepageLandmarkFields(id, country, category, cityEn, nameEn),
      dimensions,
      city,
      countryId: country,
      povWalk: { youtubeId: "", startSeconds: 0 },
      nightView: {
        image: "",
        description: Object.fromEntries(languages.map(language => [language, experienceCopy[language].night])),
        nightActivity: Object.fromEntries(languages.map(language => [language, experienceCopy[language].activity]))
      },
      popCulture: [],
      vibeTrack: {
        title: Object.fromEntries(languages.map(language => [language, experienceCopy[language].track])),
        artist: Object.fromEntries(languages.map(language => [language, experienceCopy[language].artist])),
        mood: Object.fromEntries(languages.map(language => [language, experienceCopy[language].mood]))
      }
    };
  });
})();
