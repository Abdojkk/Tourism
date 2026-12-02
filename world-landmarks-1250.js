window.WORLD_GUIDE_ADDITIONAL_DATA = window.WORLD_GUIDE_ADDITIONAL_DATA || {};
(function () {
  const data = window.WORLD_GUIDE_ADDITIONAL_DATA;
  const languages = ["ar", "en", "es", "ru", "zh", "fr", "ja", "ko"];
  const countries = [
    ["canada", "كندا", "Canada", "Canadá", "Канада", "加拿大", "Canada", "カナダ", "캐나다", "CAD"],
    ["nigeria", "نيجيريا", "Nigeria", "Nigeria", "Нигерия", "尼日利亚", "Nigeria", "ナイジェリア", "나이지리아", "NGN"],
    ["zimbabwe", "زيمبابوي", "Zimbabwe", "Zimbabue", "Зимбабве", "津巴布韦", "Zimbabwe", "ジンバブエ", "짐바브웨", "USD"],
    ["botswana", "بوتسوانا", "Botswana", "Botsuana", "Ботсвана", "博茨瓦纳", "Botswana", "ボツワナ", "보츠와나", "USD"],
    ["zambia", "زامبيا", "Zambia", "Zambia", "Замбия", "赞比亚", "Zambie", "ザンビア", "잠비아", "USD"],
    ["malawi", "مالاوي", "Malawi", "Malaui", "Малави", "马拉维", "Malawi", "マラウイ", "말라위", "USD"],
    ["mozambique", "موزمبيق", "Mozambique", "Mozambique", "Мозамбик", "莫桑比克", "Mozambique", "モザンビーク", "모잠비크", "USD"],
    ["benin", "بنين", "Benin", "Benín", "Бенин", "贝宁", "Bénin", "ベナン", "베냉", "XOF"],
    ["cote-divoire", "كوت ديفوار", "Côte d'Ivoire", "Costa de Marfil", "Кот-д’Ивуар", "科特迪瓦", "Côte d’Ivoire", "コートジボワール", "코트디부아르", "XOF"],
    ["burkina-faso", "بوركينا فاسو", "Burkina Faso", "Burkina Faso", "Буркина-Фасо", "布基纳法索", "Burkina Faso", "ブルキナファソ", "부르키나파소", "XOF"],
    ["mali", "مالي", "Mali", "Malí", "Мали", "马里", "Mali", "マリ", "말리", "XOF"],
    ["niger", "النيجر", "Niger", "Níger", "Нигер", "尼日尔", "Niger", "ニジェール", "니제르", "XOF"],
    ["cameroon", "الكاميرون", "Cameroon", "Camerún", "Камерун", "喀麦隆", "Cameroun", "カメルーン", "카메룬", "USD"],
    ["dr-congo", "جمهورية الكونغو الديمقراطية", "Democratic Republic of the Congo", "República Democrática del Congo", "Демократическая Республика Конго", "刚果民主共和国", "République démocratique du Congo", "コンゴ民主共和国", "콩고민주공화국", "USD"],
    ["seychelles", "سيشل", "Seychelles", "Seychelles", "Сейшельские Острова", "塞舌尔", "Seychelles", "セーシェル", "세이셸", "USD"],
    ["mauritius", "موريشيوس", "Mauritius", "Mauricio", "Маврикий", "毛里求斯", "Maurice", "モーリシャス", "모리셔스", "USD"],
    ["bulgaria", "بلغاريا", "Bulgaria", "Bulgaria", "Болгария", "保加利亚", "Bulgarie", "ブルガリア", "불가리아", "EUR"],
    ["serbia", "صربيا", "Serbia", "Serbia", "Сербия", "塞尔维亚", "Serbie", "セルビア", "세르비아", "EUR"],
    ["albania", "ألبانيا", "Albania", "Albania", "Албания", "阿尔巴尼亚", "Albanie", "アルバニア", "알바니아", "EUR"],
    ["bosnia-herzegovina", "البوسنة والهرسك", "Bosnia and Herzegovina", "Bosnia y Herzegovina", "Босния и Герцеговина", "波斯尼亚和黑塞哥维那", "Bosnie-Herzégovine", "ボスニア・ヘルツェゴビナ", "보스니아 헤르체고비나", "EUR"],
    ["montenegro", "الجبل الأسود", "Montenegro", "Montenegro", "Черногория", "黑山", "Monténégro", "モンテネグロ", "몬테네그로", "EUR"],
    ["ukraine", "أوكرانيا", "Ukraine", "Ucrania", "Украина", "乌克兰", "Ukraine", "ウクライナ", "우크라이나", "EUR"],
    ["georgia", "جورجيا", "Georgia", "Georgia", "Грузия", "格鲁吉亚", "Géorgie", "ジョージア", "조지아", "USD"],
    ["armenia", "أرمينيا", "Armenia", "Armenia", "Армения", "亚美尼亚", "Arménie", "アルメニア", "아르메니아", "USD"],
    ["azerbaijan", "أذربيجان", "Azerbaijan", "Azerbaiyán", "Азербайджан", "阿塞拜疆", "Azerbaïdjan", "アゼルバイジャン", "아제르바이잔", "USD"],
    ["cyprus", "قبرص", "Cyprus", "Chipre", "Кипр", "塞浦路斯", "Chypre", "キプロス", "키프로스", "EUR"],
    ["malta", "مالطا", "Malta", "Malta", "Мальта", "马耳他", "Malte", "マルタ", "몰타", "EUR"],
    ["mongolia", "منغوليا", "Mongolia", "Mongolia", "Монголия", "蒙古", "Mongolie", "モンゴル", "몽골", "USD"],
    ["iraq", "العراق", "Iraq", "Irak", "Ирак", "伊拉克", "Irak", "イラク", "이라크", "IQD"],
    ["lebanon", "لبنان", "Lebanon", "Líbano", "Ливан", "黎巴嫩", "Liban", "レバノン", "레바논", "USD"],
    ["syria", "سوريا", "Syria", "Siria", "Сирия", "叙利亚", "Syrie", "シリア", "시리아", "USD"],
    ["kyrgyzstan", "قيرغيزستان", "Kyrgyzstan", "Kirguistán", "Киргизия", "吉尔吉斯斯坦", "Kirghizistan", "キルギス", "키르기스스탄", "USD"],
    ["tajikistan", "طاجيكستان", "Tajikistan", "Tayikistán", "Таджикистан", "塔吉克斯坦", "Tadjikistan", "タジキスタン", "타지키스탄", "USD"],
    ["turkmenistan", "تركمانستان", "Turkmenistan", "Turkmenistán", "Туркменистан", "土库曼斯坦", "Turkménistan", "トルクメニスタン", "투르크메니스탄", "USD"],
    ["afghanistan", "أفغانستان", "Afghanistan", "Afganistán", "Афганистан", "阿富汗", "Afghanistan", "アフガニスタン", "아프가니스탄", "USD"]
  ];
  const sitesByCountry = [
    ["canada", [
      ["old-quebec", "market", "Quebec City", "مدينة كيبك", "Historic District of Old Québec", "الحي التاريخي لكيبك القديمة", 0, true],
      ["lanse-aux-meadows", "ruins", "Newfoundland", "نيوفاوندلاند", "L'Anse aux Meadows", "موقع لانس أو ميدوز الأثري", 0, true],
      ["head-smashed-in", "museum", "Alberta", "ألبرتا", "Head-Smashed-In Buffalo Jump", "موقع هيد-سمشد-إن لصيد البيسون", 12, true],
      ["sgang-gwaay", "ruins", "Haida Gwaii", "هايدا غواي", "SGang Gwaay", "موقع إس غانغ غواي الثقافي", 0, true],
      ["canadian-rockies", "nature", "Canadian Rockies", "جبال الروكي الكندية", "Canadian Rocky Mountain Parks", "متنزهات جبال روكي الكندية", 12, true],
      ["nahanni-national-park", "nature", "Northwest Territories", "الأقاليم الشمالية الغربية", "Nahanni National Park Reserve", "محمية متنزه ناهاني الوطني", 0, true],
      ["gros-morne", "nature", "Newfoundland", "نيوفاوندلاند", "Gros Morne National Park", "متنزه غروس مورن الوطني", 10, true],
      ["wood-buffalo", "nature", "Alberta", "ألبرتا", "Wood Buffalo National Park", "متنزه وود بوفالو الوطني", 0, true],
      ["rideau-canal", "monument", "Ottawa", "أوتاوا", "Rideau Canal", "قناة ريدو", 0, true],
      ["miguasha-national-park", "nature", "Quebec", "كيبك", "Miguasha National Park", "متنزه ميغواشا الوطني", 10, true]
    ]],
    ["nigeria", [
      ["osun-osogbo", "nature", "Osogbo", "أوشوغبو", "Osun-Osogbo Sacred Grove", "بستان أوسون-أوشوغبو المقدس", 5, true],
      ["sukur-cultural-landscape", "monument", "Adamawa", "أداماوا", "Sukur Cultural Landscape", "المشهد الثقافي في سوكور", 0, true],
      ["kano-city-walls", "fortress", "Kano", "كانو", "Ancient Kano City Walls", "أسوار مدينة كانو القديمة", 0, false],
      ["benin-moat", "ruins", "Benin City", "مدينة بنين", "Benin City Earthworks", "تحصينات مدينة بنين الترابية", 0, false],
      ["idah-royal-tombs", "monument", "Idah", "إيدا", "Royal Tombs of the Igala Kingdom", "المقابر الملكية لمملكة إغالا", 5, false],
      ["badagry-heritage", "museum", "Badagry", "باداغري", "Badagry Heritage Museum", "متحف باداغري للتراث", 5, false],
      ["olumo-rock", "nature", "Abeokuta", "أبيوكوتا", "Olumo Rock", "صخرة أولومو", 5, false],
      ["sungbo-erosan", "ruins", "Ijebu-Ode", "إيجبو أودي", "Sungbo's Eredo", "تحصينات سونغبو القديمة", 0, false],
      ["cross-river-national-park", "nature", "Cross River", "كروس ريفر", "Cross River National Park", "متنزه كروس ريفر الوطني", 10, false],
      ["lekki-conservation-centre", "nature", "Lagos", "لاغوس", "Lekki Conservation Centre", "مركز ليكي للحفاظ على الطبيعة", 10, false]
    ]],
    ["zimbabwe", [
      ["great-zimbabwe", "ruins", "Masvingo", "ماسفينغو", "Great Zimbabwe National Monument", "نصب زيمبابوي العظيم", 15, true],
      ["khami-ruins", "ruins", "Bulawayo", "بولاوايو", "Khami Ruins", "آثار خامي", 10, true],
      ["matobo-hills", "nature", "Matabeleland South", "ماتابيليلاند الجنوبية", "Matobo Hills", "تلال ماتوبو", 10, true],
      ["mana-pools", "nature", "Mashonaland West", "ماشونالاند الغربية", "Mana Pools National Park", "متنزه مانا بولز الوطني", 20, true],
      ["victoria-falls-zimbabwe", "nature", "Victoria Falls", "شلالات فيكتوريا", "Victoria Falls", "شلالات فيكتوريا", 30, true],
      ["hwange-national-park", "nature", "Hwange", "هوانغي", "Hwange National Park", "متنزه هوانغي الوطني", 20, false],
      ["nyanga-national-park", "nature", "Nyanga", "نيانغا", "Nyanga National Park", "متنزه نيانغا الوطني", 10, false],
      ["chinhoyi-caves", "nature", "Chinhoyi", "تشينوي", "Chinhoyi Caves", "كهوف تشينوي", 5, false],
      ["khami-terraces", "ruins", "Bulawayo", "بولاوايو", "Khami Terraces and Platforms", "مصاطب ومنصات خامي الأثرية", 10, true],
      ["great-zimbabwe-enclosure", "ruins", "Masvingo", "ماسفينغو", "Great Enclosure of Zimbabwe", "السور العظيم في زيمبابوي", 15, true]
    ]],
    ["botswana", [
      ["okavango-delta", "nature", "Okavango Delta", "دلتا أوكافانغو", "Okavango Delta", "دلتا أوكافانغو", 25, true],
      ["tsodilo-hills", "ruins", "Ngamiland", "نغاميالاند", "Tsodilo Hills", "تلال تسوديلو", 10, true],
      ["moremi-game-reserve", "nature", "Moremi", "موريمي", "Moremi Game Reserve", "محمية موريمي للحياة البرية", 20, false],
      ["chobe-national-park", "nature", "Chobe", "تشوبي", "Chobe National Park", "متنزه تشوبي الوطني", 20, false],
      ["makgadikgadi-pans", "nature", "Makgadikgadi", "ماكغاديكغادي", "Makgadikgadi Pans", "سهول ماكغاديكغادي الملحية", 15, false],
      ["central-kalahari", "nature", "Kalahari", "كالاهاري", "Central Kalahari Game Reserve", "محمية كالاهاري الوسطى", 20, false],
      ["khama-rhino-sanctuary", "nature", "Serowe", "سيروي", "Khama Rhino Sanctuary", "محمية خاما لوحيد القرن", 10, false],
      ["gaborone-game-reserve", "nature", "Gaborone", "غابورون", "Gaborone Game Reserve", "محمية غابورون للحياة البرية", 5, false],
      ["northern-tuli", "nature", "Tuli Block", "تولي بلوك", "Northern Tuli Game Reserve", "محمية شمال تولي", 20, false],
      ["kubu-island", "nature", "Sua Pan", "سوا بان", "Kubu Island", "جزيرة كوبو", 5, false]
    ]],
    ["zambia", [
      ["mosi-oa-tunya", "nature", "Livingstone", "ليفينغستون", "Mosi-oa-Tunya / Victoria Falls", "موسي أوا تونيا / شلالات فيكتوريا", 20, true],
      ["south-luangwa", "nature", "Eastern Province", "المحافظة الشرقية", "South Luangwa National Park", "متنزه جنوب لوانغوا الوطني", 25, false],
      ["lower-zambezi", "nature", "Lower Zambezi", "زيمبيزي السفلى", "Lower Zambezi National Park", "متنزه زيمبيزي السفلي الوطني", 25, false],
      ["kafue-national-park", "nature", "Kafue", "كافوي", "Kafue National Park", "متنزه كافوي الوطني", 20, false],
      ["kasanka-national-park", "nature", "Serenje", "سيرينجي", "Kasanka National Park", "متنزه كاسانكا الوطني", 15, false],
      ["nsumbu-national-park", "nature", "Lake Tanganyika", "بحيرة تنجانيقا", "Nsumbu National Park", "متنزه نسومبو الوطني", 15, false],
      ["shiwa-ngandu", "palace", "Muchinga", "موتشينغا", "Shiwa Ng'andu Manor", "قصر شيوة نغاندو", 10, false],
      ["kalambo-falls", "nature", "Mbala", "مبالا", "Kalambo Falls", "شلالات كالامبو", 5, false],
      ["lusaka-national-museum", "museum", "Lusaka", "لوساكا", "Lusaka National Museum", "متحف لوساكا الوطني", 5, false],
      ["lake-tanganyika-zambia", "nature", "Northern Province", "المحافظة الشمالية", "Lake Tanganyika Shore", "شواطئ بحيرة تنجانيقا في زامبيا", 0, false]
    ]],
    ["malawi", [
      ["lake-malawi-national-park", "nature", "Cape Maclear", "كيب ماكلير", "Lake Malawi National Park", "متنزه بحيرة ملاوي الوطني", 10, true],
      ["chongoni-rock-art", "ruins", "Dedza", "ديدزا", "Chongoni Rock-Art Area", "منطقة تشونغوني للفن الصخري", 5, true],
      ["liwonde-national-park", "nature", "Liwonde", "ليووندي", "Liwonde National Park", "متنزه ليووندي الوطني", 20, false],
      ["mount-mulanje", "nature", "Mulanje", "مولانجي", "Mount Mulanje", "جبل مولانجي", 10, false],
      ["nyika-national-park", "nature", "Nyika Plateau", "هضبة نيكا", "Nyika National Park", "متنزه نيكا الوطني", 15, false],
      ["zomba-plateau", "nature", "Zomba", "زومبا", "Zomba Plateau", "هضبة زومبا", 5, false],
      ["mandala-house", "museum", "Blantyre", "بلانتاير", "Mandala House", "مبنى ماندالا التاريخي", 5, false],
      ["kungoni-centre", "museum", "Mua", "موا", "Kungoni Centre of Culture and Art", "مركز كونغوني للثقافة والفنون", 5, false],
      ["nkhotakota-wildlife-reserve", "nature", "Nkhotakota", "نكوتاكوتا", "Nkhotakota Wildlife Reserve", "محمية نكوتاكوتا للحياة البرية", 10, false],
      ["livingstonia-mission", "monument", "Rumphi", "رومفي", "Livingstonia Mission", "بعثة ليفينغستونيا التاريخية", 5, false]
    ]],
    ["mozambique", [
      ["island-of-mozambique", "monument", "Nampula Province", "محافظة نامبولا", "Island of Mozambique", "جزيرة موزمبيق", 5, true],
      ["gorongosa-national-park", "nature", "Sofala", "سوفالا", "Gorongosa National Park", "متنزه غورونغوسا الوطني", 20, false],
      ["bazaruto-archipelago", "nature", "Vilankulo", "فيلانكولو", "Bazaruto Archipelago National Park", "متنزه أرخبيل بازاروتو الوطني", 20, false],
      ["niassa-reserve", "nature", "Niassa", "نياسا", "Niassa Special Reserve", "محمية نياسا الخاصة", 15, false],
      ["maputo-fortress", "fortress", "Maputo", "مابوتو", "Fortress of Maputo", "حصن مابوتو", 5, false],
      ["ilha-de-inhaca", "nature", "Inhaca Island", "جزيرة إنهكا", "Inhaca Island Marine Reserve", "محمية جزيرة إنهكا البحرية", 10, false],
      ["qumbeza-bay", "nature", "Inhambane", "إنهامباني", "Tofo and Barra Coast", "ساحل توفو وبارا", 0, false],
      ["chicamba-dam", "monument", "Manica", "مانيكا", "Chicamba Real Dam", "سد تشيكامبا ريال", 0, false],
      ["beira-central-market", "market", "Beira", "بيرا", "Beira Central Market", "السوق المركزي في بيرا", 0, false],
      ["tunduru-gardens", "garden", "Maputo", "مابوتو", "Tunduru Botanical Gardens", "حدائق تون دورو النباتية", 0, false]
    ]],
    ["benin", [
      ["royal-palaces-abomey", "palace", "Abomey", "أبومي", "Royal Palaces of Abomey", "القصور الملكية في أبومي", 5, true],
      ["koutammakou-benin", "monument", "Atakora", "أتاكورا", "Koutammakou Cultural Landscape", "المشهد الثقافي في كوتاماكو", 5, true],
      ["pendjari-national-park", "nature", "Atakora", "أتاكورا", "Pendjari National Park", "متنزه بيندجاري الوطني", 20, true],
      ["w-national-park-benin", "nature", "Alibori", "أليبوري", "W National Park of Benin", "متنزه دبليو الوطني في بنين", 15, true],
      ["ganvie-stilt-village", "market", "Lake Nokoué", "بحيرة نوكوي", "Ganvié Stilt Village", "قرية غانفيه المبنية على الأعمدة", 10, false],
      ["porte-du-non-retour", "monument", "Ouidah", "ويدة", "Door of No Return", "بوابة اللاعودة", 5, false],
      ["sacred-forest-kpasse", "nature", "Ouidah", "ويدة", "Kpassè Sacred Forest", "غابة كباسي المقدسة", 0, false],
      ["porto-novo-museum", "museum", "Porto-Novo", "بورتو نوفو", "Ethnographic Museum of Porto-Novo", "المتحف الإثنوغرافي في بورتو نوفو", 5, false],
      ["dassa-zoume-rocks", "nature", "Dassa-Zoumé", "داسا زومي", "Dassa-Zoumé Hills", "تلال داسا زومي", 0, false],
      ["abomey-historic-museum", "museum", "Abomey", "أبومي", "Historical Museum of Abomey", "المتحف التاريخي في أبومي", 5, false]
    ]],
    ["cote-divoire", [
      ["tai-national-park", "nature", "Taï", "تاي", "Taï National Park", "متنزه تاي الوطني", 20, true],
      ["comoe-national-park", "nature", "Bouna", "بونا", "Comoé National Park", "متنزه كومويه الوطني", 15, true],
      ["grand-bassam", "market", "Grand-Bassam", "غراند باسام", "Historic Town of Grand-Bassam", "مدينة غراند باسام التاريخية", 5, true],
      ["mount-nimba-ivory-coast", "nature", "Man", "مان", "Mount Nimba Strict Nature Reserve", "محمية جبل نيمبا الطبيعية الصارمة", 10, true],
      ["sudanese-mosques-ivory-coast", "temple", "Boundiali", "بونديالي", "Sudanese-Style Mosques of Northern Côte d'Ivoire", "مساجد الطراز السوداني في شمال كوت ديفوار", 0, true],
      ["basilica-yamoussoukro", "temple", "Yamoussoukro", "ياموسوكرو", "Basilica of Our Lady of Peace", "بازيليك سيدة السلام", 0, false],
      ["banco-national-park", "nature", "Abidjan", "أبيدجان", "Banco National Park", "متنزه بانكو الوطني", 5, false],
      ["assinie-beach", "nature", "Assinie", "أسيني", "Assinie-Mafia Beach", "شاطئ أسيني مافيا", 0, false],
      ["man-waterfalls", "nature", "Man", "مان", "La Cascade de Man", "شلالات مان", 0, false],
      ["abokouamekro-reserve", "nature", "Yamoussoukro", "ياموسوكرو", "Abokouamekro Game Reserve", "محمية أبوكواميكرو للحياة البرية", 10, false]
    ]],
    ["burkina-faso", [
      ["loropeni-ruins", "ruins", "Loropéni", "لوروبيني", "Ruins of Loropéni", "آثار لوروبيني", 5, true],
      ["w-arly-pendjari", "nature", "Tapoa", "تابوا", "W-Arly-Pendjari Complex", "مجمع دبليو-أرلي-بيندجاري الطبيعي", 20, true],
      ["ancient-ferrous-metallurgy", "ruins", "Douroula", "دورولا", "Ancient Ferrous Metallurgy Sites", "مواقع التعدين القديم للحديد", 5, true],
      ["tiebele-royal-court", "monument", "Tiébélé", "تييبيلي", "Royal Court of Tiébélé", "القصر الملكي في تييبيلي", 5, true],
      ["banfora-domes", "nature", "Banfora", "بانفورا", "Domes of Fabedougou", "قباب فابيدوغو الصخرية", 5, false],
      ["karfiguela-falls", "nature", "Banfora", "بانفورا", "Karfiguéla Waterfalls", "شلالات كارفيغيلا", 5, false],
      ["nazinga-reserve", "nature", "Pô", "بو", "Nazinga Game Ranch", "محمية نازينغا للحياة البرية", 10, false],
      ["bobo-dioulasso-old-town", "market", "Bobo-Dioulasso", "بوبو ديولاسو", "Old Town of Bobo-Dioulasso", "المدينة القديمة في بوبو ديولاسو", 0, false],
      ["ouagadougou-museum", "museum", "Ouagadougou", "واغادوغو", "National Museum of Burkina Faso", "المتحف الوطني لبوركينا فاسو", 5, false],
      ["arli-national-park", "nature", "Arli", "أرلي", "Arli National Park", "متنزه أرلي الوطني", 10, true]
    ]],
    ["mali", [
      ["timbuktu", "monument", "Timbuktu", "تمبكتو", "Timbuktu", "تمبكتو", 5, true],
      ["djenne-old-towns", "market", "Djenné", "جينيه", "Old Towns of Djenné", "المدن القديمة في جينيه", 5, true],
      ["bandiagara-cliff", "nature", "Bandiagara", "باندياغارا", "Cliff of Bandiagara", "جرف باندياغارا", 10, true],
      ["tomb-askia", "monument", "Gao", "غاو", "Tomb of Askia", "ضريح أسكيا", 5, true],
      ["great-mosque-djenne", "temple", "Djenné", "جينيه", "Great Mosque of Djenné", "الجامع الكبير في جينيه", 0, true],
      ["hombori-tondo", "nature", "Hombori", "هومبوري", "Hombori Tondo", "قمة هومبوري توندو", 0, false],
      ["dogon-country", "monument", "Bandiagara", "باندياغارا", "Dogon Country Villages", "قرى بلاد الدوغون", 5, true],
      ["segu-koro", "ruins", "Ségou", "سيغو", "Ségou-Koro Historic Site", "موقع سيغو كورو التاريخي", 0, false],
      ["bamako-national-museum", "museum", "Bamako", "باماكو", "National Museum of Mali", "المتحف الوطني في مالي", 5, false],
      ["gouina-falls", "nature", "Kayes", "كايس", "Gouina Falls", "شلالات غوينا", 0, false]
    ]],
    ["niger", [
      ["air-tenere-reserves", "nature", "Agadez", "أغاديز", "Aïr and Ténéré Natural Reserves", "محمية آير وتينيري الطبيعية", 10, true],
      ["agadez-historic-centre", "market", "Agadez", "أغاديز", "Historic Centre of Agadez", "المركز التاريخي في أغاديز", 5, true],
      ["w-national-park-niger", "nature", "Niamey", "نيامي", "W National Park of Niger", "متنزه دبليو الوطني في النيجر", 15, true],
      ["djado-plateau", "ruins", "Djado", "دجادو", "Djado Plateau", "هضبة دجادو", 5, false],
      ["tenere-desert", "nature", "Ténéré", "تينيري", "Ténéré Desert", "صحراء تينيري", 0, true],
      ["zinder-old-town", "market", "Zinder", "زيندر", "Old Town of Zinder", "المدينة القديمة في زيندر", 0, false],
      ["koure-giraffe-reserve", "nature", "Kouré", "كوريه", "Kouré Giraffe Reserve", "محمية زرافات كوريه", 5, false],
      ["niamey-national-museum", "museum", "Niamey", "نيامي", "National Museum of Niger", "المتحف الوطني في النيجر", 5, false],
      ["tegama-oasis", "nature", "Tegama", "تيغاما", "Tegama Oasis", "واحة تيغاما", 0, false],
      ["tillaberi-river-islands", "nature", "Tillabéri", "تيلابيري", "Niger River Islands", "جزر نهر النيجر", 0, false]
    ]],
    ["cameroon", [
      ["dja-faunal-reserve", "nature", "South Region", "المنطقة الجنوبية", "Dja Faunal Reserve", "محمية دجا للحيوانات", 15, true],
      ["sangha-trinational-cameroon", "nature", "East Region", "المنطقة الشرقية", "Sangha Trinational", "منطقة سانغا الثلاثية", 20, true],
      ["mount-cameroon", "nature", "Buea", "بويا", "Mount Cameroon", "جبل الكاميرون", 10, false],
      ["waza-national-park", "nature", "Far North Region", "منطقة أقصى الشمال", "Waza National Park", "متنزه وازا الوطني", 10, false],
      ["foumban-royal-palace", "palace", "Foumban", "فومبان", "Royal Palace of Foumban", "القصر الملكي في فومبان", 5, false],
      ["bafut-palace", "palace", "Bafut", "بافوت", "Bafut Palace", "قصر بافوت", 5, false],
      ["limbe-botanic-garden", "garden", "Limbe", "ليمبي", "Limbe Botanic Garden", "حديقة ليمبي النباتية", 5, false],
      ["kribi-lobe-falls", "nature", "Kribi", "كريبي", "Lobé Falls", "شلالات لوبي", 5, false],
      ["bimbia-slave-trade-site", "monument", "Limbé", "ليمبي", "Bimbia Slave Trade Site", "موقع تجارة الرقيق في بيمبيا", 0, false],
      ["douala-museum", "museum", "Douala", "دوالا", "Douala Maritime Museum", "المتحف البحري في دوالا", 5, false]
    ]],
    ["dr-congo", [
      ["virunga-national-park", "nature", "North Kivu", "شمال كيفو", "Virunga National Park", "متنزه فيرونغا الوطني", 20, true],
      ["garamba-national-park", "nature", "Haut-Uele", "أوت أويلي", "Garamba National Park", "متنزه غارامبا الوطني", 15, true],
      ["salonga-national-park", "nature", "Equateur", "إكواتور", "Salonga National Park", "متنزه سالونغا الوطني", 15, true],
      ["kahuzi-biega", "nature", "South Kivu", "جنوب كيفو", "Kahuzi-Biega National Park", "متنزه كاهوزي بييغا الوطني", 15, true],
      ["okapi-wildlife-reserve", "nature", "Ituri", "إيتوري", "Okapi Wildlife Reserve", "محمية الأوكابي للحياة البرية", 15, true],
      ["boyoma-falls", "nature", "Kisangani", "كيسنغاني", "Boyoma Falls", "شلالات بويوما", 5, false],
      ["nyiragongo-volcano", "nature", "Goma", "غوما", "Mount Nyiragongo", "بركان نيراغونغو", 25, false],
      ["kinshasa-national-museum", "museum", "Kinshasa", "كينشاسا", "National Museum of the Democratic Republic of the Congo", "المتحف الوطني لجمهورية الكونغو الديمقراطية", 5, false],
      ["kisantu-botanic-garden", "garden", "Kisantu", "كيسانتو", "Kisantu Botanical Garden", "حديقة كيسانتو النباتية", 5, false],
      ["lola-ya-bonobo", "nature", "Kinshasa", "كينشاسا", "Lola ya Bonobo Sanctuary", "محمية لولا يا بونوبو", 10, false]
    ]],
    ["seychelles", [
      ["aldabra-atoll", "nature", "Aldabra", "ألدابرا", "Aldabra Atoll", "جزيرة ألدابرا المرجانية", 30, true],
      ["vallee-de-mai", "nature", "Praslin", "براسلين", "Vallée de Mai Nature Reserve", "محمية فاليه دي ماي الطبيعية", 25, true],
      ["anse-source-dargent", "nature", "La Digue", "لا ديغ", "Anse Source d'Argent", "شاطئ آنس سورس دارجان", 10, false],
      ["morne-seychellois", "nature", "Mahé", "ماهي", "Morne Seychellois National Park", "متنزه مورن سيشيلوا الوطني", 0, false],
      ["beau-vallon", "nature", "Mahé", "ماهي", "Beau Vallon Beach", "شاطئ بو فالون", 0, false],
      ["victoria-clock-tower", "monument", "Victoria", "فيكتوريا", "Victoria Clock Tower", "برج الساعة في فيكتوريا", 0, false],
      ["mission-lodge", "ruins", "Mahé", "ماهي", "Mission Lodge", "موقع ميشن لودج التاريخي", 0, false],
      ["cousin-island", "nature", "Cousin Island", "جزيرة كوزان", "Cousin Island Special Reserve", "محمية جزيرة كوزان", 15, false],
      ["curieuse-marine-park", "nature", "Curieuse", "كورييز", "Curieuse Marine National Park", "متنزه كورييز البحري الوطني", 20, false],
      ["silhouette-national-park", "nature", "Silhouette Island", "جزيرة سيلويت", "Silhouette National Park", "متنزه جزيرة سيلويت الوطني", 10, false]
    ]],
    ["mauritius", [
      ["aapravasi-ghat", "monument", "Port Louis", "بورت لويس", "Aapravasi Ghat", "آبرافاسي غات", 0, true],
      ["le-morne-cultural-landscape", "monument", "Le Morne", "لو مورن", "Le Morne Cultural Landscape", "المشهد الثقافي في لو مورن", 0, true],
      ["black-river-gorges", "nature", "Black River", "بلاك ريفر", "Black River Gorges National Park", "متنزه بلاك ريفر غورغيس الوطني", 0, false],
      ["pamplemousses-garden", "garden", "Pamplemousses", "بامبلموس", "Sir Seewoosagur Ramgoolam Botanical Garden", "حديقة السير سيووساغور رامغولام النباتية", 5, false],
      ["chamarel-seven-coloured-earth", "nature", "Chamarel", "شاماريل", "Seven Coloured Earth Geopark", "منتزه الأرض ذات الألوان السبعة", 10, false],
      ["ile-aux-cerfs", "nature", "Flacq", "فلاك", "Île aux Cerfs", "جزيرة إيل أو سيرف", 0, false],
      ["grand-bassin", "temple", "Savanne", "سافان", "Grand Bassin (Ganga Talao)", "غراند باسين (غانغا تالاو)", 0, false],
      ["mahebourg-museum", "museum", "Mahébourg", "ماهيبور", "National History Museum of Mahébourg", "متحف التاريخ الوطني في ماهيبور", 5, false],
      ["martello-tower", "fortress", "La Preneuse", "لا برينوز", "Martello Tower Museum", "متحف برج مارتيلو", 5, false],
      ["trou-aux-cerfs", "nature", "Curepipe", "كيربيب", "Trou aux Cerfs Volcano", "بركان ترو أو سيرف", 0, false]
    ]],
    ["bulgaria", [
      ["boyana-church", "temple", "Sofia", "صوفيا", "Boyana Church", "كنيسة بويانا", 5, true],
      ["rila-monastery", "temple", "Rila Mountains", "جبال ريلا", "Rila Monastery", "دير ريلا", 0, true],
      ["madara-rider", "monument", "Madara", "مادارا", "Madara Rider", "فارس مادارا", 5, true],
      ["thracian-tomb-kazanlak", "ruins", "Kazanlak", "كازانلاك", "Thracian Tomb of Kazanlak", "مقبرة كازانلاك التراقية", 5, true],
      ["thracian-tomb-sveshtari", "ruins", "Isperih", "إسبيريخ", "Thracian Tomb of Sveshtari", "مقبرة سفشتاري التراقية", 5, true],
      ["nessebar", "market", "Nessebar", "نيسيبار", "Ancient City of Nessebar", "مدينة نيسيبار القديمة", 5, true],
      ["ivanovo-rock-churches", "temple", "Ivanovo", "إيفانوفو", "Rock-Hewn Churches of Ivanovo", "كنائس إيفانوفو المنحوتة في الصخر", 5, true],
      ["srebarna-reserve", "nature", "Srebarna", "سريبَارنا", "Srebarna Nature Reserve", "محمية سريبَارنا الطبيعية", 5, true],
      ["pirin-national-park", "nature", "Bansko", "بانسكو", "Pirin National Park", "متنزه بيرين الوطني", 10, true],
      ["varna-archaeological-museum", "museum", "Varna", "فارنا", "Varna Archaeological Museum", "متحف فارنا الأثري", 10, false]
    ]],
    ["serbia", [
      ["studenica-monastery", "temple", "Kraljevo", "كرالييفو", "Studenica Monastery", "دير ستودينيتسا", 5, true],
      ["gamzigrad-romuliana", "ruins", "Zaječar", "زاييتشار", "Gamzigrad-Romuliana", "غامزيغراد-روميوليانا", 5, true],
      ["stari-ras-sopocani", "ruins", "Novi Pazar", "نوفي بازار", "Stari Ras and Sopoćani", "ستاري راس وسوبوتشاني", 5, true],
      ["medieval-monuments-kosovo", "temple", "Peja", "بيتش", "Medieval Monuments of Kosovo", "الآثار الوسيطة في كوسوفو", 5, true],
      ["stecci-serbia", "ruins", "Bajina Bašta", "بايينا باشتا", "Stećci Medieval Tombstones", "شواهد ستتشاك الجنائزية الوسيطة", 5, true],
      ["golubac-fortress", "fortress", "Golubac", "غولوباتس", "Golubac Fortress", "قلعة غولوباتس", 8, false],
      ["kalemegdan-fortress", "fortress", "Belgrade", "بلغراد", "Belgrade Fortress", "قلعة بلغراد", 0, false],
      ["davolja-varos", "nature", "Kuršumlija", "كورشومليا", "Đavolja Varoš", "مدينة الشيطان الصخرية", 5, false],
      ["fruska-gora", "nature", "Vojvodina", "فويفودينا", "Fruška Gora National Park", "متنزه فروسكا غورا الوطني", 5, false],
      ["nis-fortress", "fortress", "Niš", "نيش", "Niš Fortress", "قلعة نيش", 0, false]
    ]],
    ["albania", [
      ["butrint", "ruins", "Sarandë", "ساراندا", "Butrint", "بوترينت", 10, true],
      ["berat-historic-centre", "market", "Berat", "بيرات", "Historic Centres of Berat and Gjirokastra", "المركزان التاريخيان في بيرات وجيروكاسترا", 5, true],
      ["gjirokastra-castle", "fortress", "Gjirokastër", "جيروكاستر", "Gjirokastër Castle", "قلعة جيروكاستر", 5, true],
      ["natural-heritage-gjirokastra", "market", "Gjirokastër", "جيروكاستر", "Old Bazaar of Gjirokastër", "البازار القديم في جيروكاستر", 0, true],
      ["apollonia-illyria", "ruins", "Fier", "فيير", "Apollonia Archaeological Park", "متنزه أبولونيا الأثري", 5, false],
      ["amphitheatre-durres", "ruins", "Durrës", "دوريس", "Durrës Amphitheatre", "مدرج دوريس الروماني", 5, false],
      ["berat-citadel", "fortress", "Berat", "بيرات", "Berat Castle and Citadel", "قلعة وقلعة بيرات", 0, true],
      ["blue-eye-syri-i-kalter", "nature", "Sarandë", "ساراندا", "Blue Eye Spring", "نبع العين الزرقاء", 5, false],
      ["kruje-castle", "fortress", "Krujë", "كرويه", "Krujë Castle", "قلعة كرويه", 5, false],
      ["theth-national-park", "nature", "Shkodër", "شكودر", "Theth National Park", "متنزه ثيث الوطني", 0, false]
    ]],
    ["bosnia-herzegovina", [
      ["old-bridge-mostar", "monument", "Mostar", "موستار", "Old Bridge Area of the Old City of Mostar", "منطقة الجسر القديم في مدينة موستار القديمة", 5, true],
      ["mehmed-pasa-bridge", "monument", "Višegrad", "فيشغراد", "Mehmed Paša Sokolović Bridge", "جسر محمد باشا سوكولوفيتش", 0, true],
      ["stecci-bosnia", "ruins", "Stolac", "ستولاتس", "Stećci Medieval Tombstones", "شواهد ستتشاك الجنائزية الوسيطة", 5, true],
      ["vjetrenica-cave", "nature", "Ravno", "رافنو", "Vjetrenica Cave", "كهف فيترينيتسا", 10, true],
      ["sarajevo-old-town", "market", "Sarajevo", "سراييفو", "Baščaršija Old Bazaar", "بازار باشجارشيا القديم", 0, false],
      ["blagaj-tekke", "temple", "Blagaj", "بلاغاي", "Blagaj Tekke", "تكية بلاغاي", 5, false],
      ["jajce-waterfall", "nature", "Jajce", "يايتسه", "Pliva Waterfall", "شلال بليفا", 5, false],
      ["stolac-old-town", "ruins", "Stolac", "ستولاتس", "Daorson Hillfort", "حصن داورسون القديم", 5, false],
      ["sutjeska-national-park", "nature", "Tjentište", "تينتيشته", "Sutjeska National Park", "متنزه سوتيسكا الوطني", 5, false],
      ["blidinje-nature-park", "nature", "Tomislavgrad", "توميسلافغراد", "Blidinje Nature Park", "متنزه بليدينجي الطبيعي", 5, false]
    ]],
    ["montenegro", [
      ["kotor-natural-cultural", "market", "Kotor", "كوتور", "Natural and Culturo-Historical Region of Kotor", "منطقة كوتور الطبيعية والثقافية التاريخية", 5, true],
      ["durmitor-national-park", "nature", "Žabljak", "جابلياك", "Durmitor National Park", "متنزه دورميتور الوطني", 10, true],
      ["stecci-montenegro", "ruins", "Plužine", "بلوزينه", "Stećci Medieval Tombstones", "شواهد ستتشاك الجنائزية الوسيطة", 5, true],
      ["venetian-defence-montenegro", "fortress", "Kotor", "كوتور", "Venetian Works of Defence", "أعمال الدفاع الفينيسية", 5, true],
      ["ostrog-monastery", "temple", "Danilovgrad", "دانيلوفغراد", "Ostrog Monastery", "دير أوستروغ", 0, false],
      ["sveti-stefan", "monument", "Budva", "بودفا", "Sveti Stefan", "جزيرة سفيتي ستيفان", 0, false],
      ["lovcen-national-park", "nature", "Cetinje", "سيتينيي", "Lovćen National Park", "متنزه لوفتشن الوطني", 5, false],
      ["tara-canyon", "nature", "Žabljak", "جابلياك", "Tara River Canyon", "أخدود نهر تارا", 10, false],
      ["perast-old-town", "market", "Perast", "بيراست", "Perast Old Town", "مدينة بيراست القديمة", 0, false],
      ["blue-grotto-kotor", "nature", "Lustica", "لوشتيتسا", "Blue Grotto of Kotor Bay", "الكهف الأزرق في خليج كوتور", 10, false]
    ]],
    ["ukraine", [
      ["kyiv-sophia-lavra", "temple", "Kyiv", "كييف", "Saint-Sophia Cathedral and Kyiv-Pechersk Lavra", "كاتدرائية القديسة صوفيا وكييف-بيتشيرسك لافرا", 5, true],
      ["lviv-historic-centre", "market", "Lviv", "لفيف", "Lviv – the Ensemble of the Historic Centre", "لفيف ومجموعة مركزها التاريخي", 0, true],
      ["chernivtsi-residence", "monument", "Chernivtsi", "تشيرنيفتسي", "Residence of Bukovinian and Dalmatian Metropolitans", "مقر مطارنة بوكوفينا ودالماسيا", 5, true],
      ["wooden-tserkvas-carpathians", "temple", "Carpathian Region", "منطقة الكاربات", "Wooden Tserkvas of the Carpathian Region", "كنائس تسيركفا الخشبية في منطقة الكاربات", 5, true],
      ["ancient-chersonesos", "ruins", "Sevastopol", "سيفاستوبول", "Ancient City of Tauric Chersonese", "مدينة تشيرسونيسوس التوريكية القديمة", 5, true],
      ["odesa-historic-centre", "market", "Odesa", "أوديسا", "Historic Centre of Odesa", "المركز التاريخي في أوديسا", 0, true],
      ["wooden-tserkva-drohobych", "temple", "Drohobych", "دروهوبيتش", "Church of Saint George in Drohobych", "كنيسة القديس جورج في دروهوبيتش", 5, true],
      ["carpathian-biosphere", "nature", "Carpathians", "جبال الكاربات", "Carpathian Biosphere Reserve", "محمية الكاربات للمحيط الحيوي", 10, true],
      ["kamianets-podilskyi", "fortress", "Kamianets-Podilskyi", "كاميانيتس بوديلسكي", "Kamianets-Podilskyi Castle", "قلعة كاميانيتس بوديلسكي", 5, false],
      ["khotyn-fortress", "fortress", "Khotyn", "خوتين", "Khotyn Fortress", "قلعة خوتين", 5, false]
    ]],
    ["georgia", [
      ["mtskheta-historic-monuments", "temple", "Mtskheta", "متسخيتا", "Historical Monuments of Mtskheta", "الآثار التاريخية في متسخيتا", 5, true],
      ["gelati-monastery", "temple", "Kutaisi", "كوتايسي", "Gelati Monastery", "دير غيلاتي", 0, true],
      ["upper-svaneti", "monument", "Mestia", "ميستيا", "Upper Svaneti", "سفانيتي العليا", 5, true],
      ["colchic-rainforests", "nature", "Adjara", "أجاريا", "Colchic Rainforests and Wetlands", "غابات كولخيس المطيرة وأراضيها الرطبة", 10, true],
      ["vardzia-cave-city", "ruins", "Aspindza", "أسبيندزا", "Vardzia Cave Monastery", "دير فاردزيا المنحوت في الصخر", 5, false],
      ["ushguli-village", "market", "Svaneti", "سفانيتي", "Ushguli Medieval Village", "قرية أوشغولي الوسيطة", 0, true],
      ["david-gareja", "temple", "Kakheti", "كاخيتي", "David Gareja Monastery Complex", "مجمع دافيد غاريجا الرهباني", 5, false],
      ["ananuri-fortress", "fortress", "Ananuri", "أنانوري", "Ananuri Fortress", "قلعة أنانوري", 0, false],
      ["prometheus-cave", "nature", "Tskaltubo", "تسكالتوبو", "Prometheus Cave", "كهف بروميثيوس", 10, false],
      ["batumi-botanical-garden", "garden", "Batumi", "باتومي", "Batumi Botanical Garden", "حديقة باتومي النباتية", 5, false]
    ]],
    ["armenia", [
      ["haghpat-monastery", "temple", "Lori", "لوري", "Monasteries of Haghpat and Sanahin", "أديرة هاغبات وساناهين", 5, true],
      ["geghard-monastery", "temple", "Kotayk", "كوتايك", "Monastery of Geghard and Upper Azat Valley", "دير غيغارد ووادي آزات الأعلى", 5, true],
      ["etchmiadzin-cathedral", "temple", "Vagharshapat", "فاغارشابات", "Etchmiadzin Cathedral and Churches", "كاتدرائية إتشميادزين وكنائسها", 5, true],
      ["zvartnots-cathedral", "ruins", "Vagharshapat", "فاغارشابات", "Zvartnots Cathedral Archaeological Site", "موقع كاتدرائية زفارتنوتس الأثري", 5, true],
      ["khor-virap", "temple", "Ararat", "أرارات", "Khor Virap Monastery", "دير خور فيراب", 0, false],
      ["noravank-monastery", "temple", "Vayots Dzor", "فايوتس دزور", "Noravank Monastery", "دير نورافانك", 5, false],
      ["garni-temple", "temple", "Garni", "غارني", "Temple of Garni", "معبد غارني", 5, false],
      ["amberd-fortress", "fortress", "Aragatsotn", "أراغاتسوتن", "Amberd Fortress", "قلعة أمبرد", 5, false],
      ["geghama-petroglyphs", "ruins", "Geghama Mountains", "جبال غيغاما", "Geghama Mountains Petroglyphs", "نقوش جبال غيغاما الصخرية", 0, false],
      ["dilijan-national-park", "nature", "Tavush", "تافوش", "Dilijan National Park", "متنزه ديليجان الوطني", 5, false]
    ]],
    ["azerbaijan", [
      ["walled-city-baku", "fortress", "Baku", "باكو", "Walled City of Baku with the Shirvanshah's Palace", "مدينة باكو المسورة وقصر الشروانشاه", 10, true],
      ["gobustan-rock-art", "ruins", "Gobustan", "غوبوستان", "Gobustan Rock Art Cultural Landscape", "المشهد الثقافي لفن غوبوستان الصخري", 5, true],
      ["sheki-khan-palace", "palace", "Sheki", "شاكي", "Historic Centre of Sheki with the Khan's Palace", "مركز شاكي التاريخي وقصر الخان", 5, true],
      ["hyrcanian-forests-azerbaijan", "nature", "Lankaran", "لنكران", "Hyrcanian Forests", "غابات هيركانيان", 10, true],
      ["maiden-tower-baku", "fortress", "Baku", "باكو", "Maiden Tower of Baku", "برج العذراء في باكو", 5, true],
      ["ateshgah-fire-temple", "temple", "Surakhani", "سوراخاني", "Ateshgah Fire Temple", "معبد النار في أتشغا", 5, false],
      ["yanardag-fire-mountain", "nature", "Absheron", "أبشيرون", "Yanar Dag", "جبل يانار داغ الناري", 5, false],
      ["shusha-fortress", "fortress", "Shusha", "شوشا", "Shusha Fortress", "قلعة شوشا", 0, false],
      ["gobustan-mud-volcanoes", "nature", "Gobustan", "غوبوستان", "Gobustan Mud Volcanoes", "براكين الطين في غوبوستان", 5, false],
      ["ganja-juma-mosque", "temple", "Ganja", "كنجه", "Juma Mosque of Ganja", "جامع الجمعة في كنجه", 0, false]
    ]],
    ["cyprus", [
      ["painted-church-asinou", "temple", "Nicosia District", "منطقة نيقوسيا", "Church of Panagia Phorviotissa at Asinou", "كنيسة باناغيا فورفيوتيسا في أسينو", 0, true],
      ["painted-church-moutoullas", "temple", "Moutoullas", "موتولاس", "Church of Panagia tou Moutoulla", "كنيسة باناغيا تو موتولا", 0, true],
      ["painted-church-pedoulas", "temple", "Pedoulas", "بيدولاس", "Church of Archangelos Michael at Pedoulas", "كنيسة رئيس الملائكة ميخائيل في بيدولاس", 0, true],
      ["painted-church-lagoudera", "temple", "Lagoudera", "لاغوديرا", "Church of Panagia tou Araka", "كنيسة باناغيا تو أراكا", 0, true],
      ["painted-church-palaichori", "temple", "Palaichori", "بالايخوري", "Church of the Transfiguration at Palaichori", "كنيسة التجلي في بالايخوري", 0, true],
      ["painted-church-galata", "temple", "Galata", "غالاتا", "Church of Agios Nikolaos tis Stegis", "كنيسة أجيوس نيكولاوس تيس ستيغيس", 0, true],
      ["painted-church-kakopetria", "temple", "Kakopetria", "كاكوبتريا", "Church of Panagia Podithou", "كنيسة باناغيا بوديثو", 0, true],
      ["paphos-archaeological-park", "ruins", "Paphos", "بافوس", "Archaeological Park of Kato Paphos", "متنزه كاتو بافوس الأثري", 5, true],
      ["chirokitia", "ruins", "Larnaca District", "منطقة لارنكا", "Choirokoitia Neolithic Settlement", "مستوطنة خيروكيتيا من العصر الحجري الحديث", 5, true],
      ["tombs-kings-paphos", "ruins", "Paphos", "بافوس", "Tombs of the Kings", "مقابر الملوك", 5, true]
    ]],
    ["malta", [
      ["gantija-temples", "ruins", "Gozo", "غوزو", "Ġgantija Temples", "معابد غغانتيا", 10, true],
      ["hagar-qim-temples", "ruins", "Qrendi", "قرندي", "Ħaġar Qim Temples", "معابد هاجر قيم", 10, true],
      ["mnajdra-temples", "ruins", "Qrendi", "قرندي", "Mnajdra Temples", "معابد مناجدرا", 10, true],
      ["tarxien-temples", "ruins", "Tarxien", "تاركسين", "Tarxien Temples", "معابد تاركسين", 10, true],
      ["skorba-temples", "ruins", "Żebbiegħ", "زيبيغ", "Ta' Ħaġrat and Skorba Temples", "معابد تعا هاجرَت وسكوربا", 10, true],
      ["hypogeum-hal-saflieni", "ruins", "Paola", "باولا", "Ħal Saflieni Hypogeum", "هيبوغيوم هال سافليني", 35, true],
      ["valletta-fortifications", "fortress", "Valletta", "فاليتا", "City of Valletta", "مدينة فاليتا", 0, true],
      ["mdina-old-city", "market", "Mdina", "مدينا", "Mdina Old City", "مدينة مدينا القديمة", 0, false],
      ["fort-st-elmo", "fortress", "Valletta", "فاليتا", "Fort Saint Elmo", "حصن سانت إلمو", 10, false],
      ["blue-grotto-malta", "nature", "Żurrieq", "زوريق", "Blue Grotto of Malta", "الكهف الأزرق في مالطا", 10, false]
    ]],
    ["mongolia", [
      ["orkhon-valley", "monument", "Orkhon Valley", "وادي أورخون", "Orkhon Valley Cultural Landscape", "المشهد الثقافي لوادي أورخون", 10, true],
      ["mongolian-altai-petroglyphs", "ruins", "Bayan-Ölgii", "بايان أولغي", "Petroglyphic Complexes of the Mongolian Altai", "مجمعات النقوش الصخرية في ألتاي المنغولية", 10, true],
      ["uvs-nuur-basin", "nature", "Uvs Province", "محافظة أوس", "Uvs Nuur Basin", "حوض بحيرة أوس", 10, true],
      ["deer-stone-monuments", "ruins", "Arkhangai", "أرخانغاي", "Deer Stone Monuments and Related Bronze Age Sites", "نصب أحجار الغزلان ومواقع العصر البرونزي", 10, true],
      ["burkhan-khaldun", "nature", "Khentii", "خينتي", "Burkhan Khaldun Sacred Mountain", "جبل برخان خلدون المقدس", 10, true],
      ["karakorum-ruins", "ruins", "Kharkhorin", "خارخورين", "Karakorum Archaeological Site", "موقع كاراكوروم الأثري", 5, true],
      ["erdene-zuu-monastery", "temple", "Kharkhorin", "خارخورين", "Erdene Zuu Monastery", "دير إرديني زو", 5, true],
      ["gobi-gurvansaikhan", "nature", "Ömnögovi", "أومنوغوفي", "Gobi Gurvansaikhan National Park", "متنزه غوبي غورفان سايخان الوطني", 10, false],
      ["terelj-national-park", "nature", "Töv", "توف", "Gorkhi-Terelj National Park", "متنزه غورخي تيريلج الوطني", 5, false],
      ["amarbayasgalant-monastery", "temple", "Selenge", "سيلينغي", "Amarbayasgalant Monastery", "دير أمرباياسغالانت", 5, false]
    ]],
    ["iraq", [
      ["hatra-ruins", "ruins", "Nineveh Governorate", "محافظة نينوى", "Hatra", "الحضر", 10, true],
      ["ashur-qalat-sherqat", "ruins", "Salah ad Din", "صلاح الدين", "Ashur (Qal'at Sherqat)", "آشور (قلعة الشرقاط)", 10, true],
      ["samarra-archaeological-city", "ruins", "Samarra", "سامراء", "Samarra Archaeological City", "مدينة سامراء الأثرية", 10, true],
      ["babylon-iraq", "ruins", "Hillah", "الحلة", "Babylon", "بابل", 10, true],
      ["erbil-citadel", "fortress", "Erbil", "أربيل", "Erbil Citadel", "قلعة أربيل", 5, true],
      ["ahwar-southern-iraq", "nature", "Southern Iraq", "جنوب العراق", "The Ahwar of Southern Iraq", "أهوار جنوب العراق", 10, true],
      ["ur-archaeological-site", "ruins", "Nasiriyah", "الناصرية", "Ur Archaeological Site", "موقع أور الأثري", 10, true],
      ["lamassu-nimrud", "ruins", "Nimrud", "النمرود", "Nimrud Archaeological Site", "موقع النمرود الأثري", 10, false],
      ["ziggurat-of-ur", "ruins", "Nasiriyah", "الناصرية", "Great Ziggurat of Ur", "زقورة أور العظيمة", 10, true],
      ["al-ukhaidar-fortress", "fortress", "Karbala", "كربلاء", "Al-Ukhaidir Fortress", "حصن الأخيضر", 5, false]
    ]],
    ["lebanon", [
      ["baalbek", "ruins", "Baalbek", "بعلبك", "Baalbek", "بعلبك", 10, true],
      ["byblos", "ruins", "Byblos", "جبيل", "Byblos", "جبيل", 10, true],
      ["tyre-ancient-city", "ruins", "Tyre", "صور", "Tyre", "صور", 10, true],
      ["anjar-ruins", "ruins", "Anjar", "عنجر", "Anjar", "عنجر", 5, true],
      ["qadisha-valley", "nature", "Bsharri", "بشري", "Ouadi Qadisha (Holy Valley)", "وادي قاديشا (الوادي المقدس)", 5, true],
      ["cedars-of-god", "nature", "Bsharri", "بشري", "Forest of the Cedars of God", "أرز الرب", 5, true],
      ["beiteddine-palace", "palace", "Beiteddine", "بيت الدين", "Beiteddine Palace", "قصر بيت الدين", 5, false],
      ["sidon-sea-castle", "fortress", "Sidon", "صيدا", "Sidon Sea Castle", "قلعة صيدا البحرية", 5, false],
      ["tripoli-citadel", "fortress", "Tripoli", "طرابلس", "Citadel of Raymond de Saint-Gilles", "قلعة ريمون دي سان جيل", 5, false],
      ["jeita-grotto", "nature", "Keserwan", "كسروان", "Jeita Grotto", "مغارة جعيتا", 10, false]
    ]],
    ["syria", [
      ["ancient-city-damascus", "market", "Damascus", "دمشق", "Ancient City of Damascus", "مدينة دمشق القديمة", 0, true],
      ["ancient-city-bosra", "ruins", "Bosra", "بصرى", "Ancient City of Bosra", "مدينة بصرى القديمة", 5, true],
      ["palmyra", "ruins", "Palmyra", "تدمر", "Site of Palmyra", "موقع تدمر الأثري", 5, true],
      ["ancient-city-aleppo", "market", "Aleppo", "حلب", "Ancient City of Aleppo", "مدينة حلب القديمة", 0, true],
      ["crac-des-chevaliers", "fortress", "Homs", "حمص", "Crac des Chevaliers and Qal’at Salah El-Din", "قلعة الحصن وقلعة صلاح الدين", 5, true],
      ["northern-dead-cities", "ruins", "Idlib", "إدلب", "Ancient Villages of Northern Syria", "القرى القديمة في شمال سوريا", 5, true],
      ["umayyad-mosque-damascus", "temple", "Damascus", "دمشق", "Umayyad Mosque", "الجامع الأموي", 0, true],
      ["maaloula-village", "market", "Rif Dimashq", "ريف دمشق", "Maaloula Historic Village", "قرية معلولا التاريخية", 0, false],
      ["bosra-roman-theatre", "ruins", "Bosra", "بصرى", "Roman Theatre of Bosra", "المسرح الروماني في بصرى", 5, true],
      ["simeon-stylites", "temple", "Aleppo Governorate", "محافظة حلب", "Church of Saint Simeon Stylites", "كنيسة القديس سمعان العمودي", 5, true]
    ]],
    ["kyrgyzstan", [
      ["sulayman-too", "temple", "Osh", "أوش", "Sulaiman-Too Sacred Mountain", "جبل سليمان تو المقدس", 5, true],
      ["silk-roads-kyrgyzstan", "monument", "Chuy Valley", "وادي تشوي", "Silk Roads: the Routes Network of Chang'an-Tianshan Corridor", "طرق الحرير: ممر تشانغآن-تيانشان", 5, true],
      ["western-tien-shan-kyrgyzstan", "nature", "Talas", "تالاس", "Western Tien-Shan", "جبال تيان شان الغربية", 10, true],
      ["burana-tower", "monument", "Tokmok", "توكموك", "Burana Tower", "برج بورانا", 5, false],
      ["tash-rabat-caravanserai", "monument", "Naryn", "نارين", "Tash Rabat Caravanserai", "خان تاش رباط", 5, false],
      ["issyk-kul", "nature", "Issyk-Kul", "إيسيك كول", "Issyk-Kul Lake", "بحيرة إيسيك كول", 0, false],
      ["ala-archa-national-park", "nature", "Bishkek", "بيشكيك", "Ala-Archa National Park", "متنزه ألا أرتشا الوطني", 5, false],
      ["karakol-dungan-mosque", "temple", "Karakol", "كاراكول", "Dungan Mosque of Karakol", "مسجد دونغان في كاراكول", 0, false],
      ["jeti-oguz", "nature", "Jeti-Ögüz", "جيتي أوغوز", "Jeti-Ögüz Red Rock formations", "تشكيلات جيتي أوغوز الصخرية الحمراء", 0, false],
      ["arslanbob-forest", "nature", "Jalal-Abad", "جلال آباد", "Arslanbob Walnut Forest", "غابة أرسلانبوب للجوز", 0, false]
    ]],
    ["tajikistan", [
      ["sarazm", "ruins", "Sughd", "سغد", "Proto-urban Site of Sarazm", "موقع سارازم الأولي الحضري", 5, true],
      ["tajik-national-park", "nature", "Pamir Mountains", "جبال بامير", "Tajik National Park (Mountains of the Pamirs)", "متنزه طاجيكستان الوطني (جبال بامير)", 10, true],
      ["silk-roads-tajikistan", "monument", "Panjakent", "بنجكنت", "Silk Roads: Zarafshan-Karakum Corridor", "طرق الحرير: ممر زرافشان-كاراكوم", 5, true],
      ["hisor-fortress", "fortress", "Hisor", "حصار", "Hisor Fortress", "قلعة حصار", 5, false],
      ["ajina-tepe", "ruins", "Bokhtar", "باختار", "Ajina Tepe Buddhist Monastery", "دير أجينا تيبي البوذي", 5, false],
      ["penjikent-ruins", "ruins", "Panjakent", "بنجكنت", "Ancient Penjikent", "بنجكنت القديمة", 5, true],
      ["iskanderkul-lake", "nature", "Sughd", "سغد", "Iskanderkul Lake", "بحيرة إسكندر كول", 0, false],
      ["fann-mountains", "nature", "Fann Mountains", "جبال فان", "Fann Mountains", "جبال فان", 0, false],
      ["vakhan-corridor", "nature", "Gorno-Badakhshan", "غورنو باداخشان", "Wakhan Corridor", "ممر واخان", 0, false],
      ["dushanbe-national-museum", "museum", "Dushanbe", "دوشانبي", "National Museum of Tajikistan", "المتحف الوطني في طاجيكستان", 5, false]
    ]],
    ["turkmenistan", [
      ["ancient-merv", "ruins", "Mary", "ماري", "State Historical and Cultural Park 'Ancient Merv'", "الحديقة التاريخية والثقافية الحكومية «مرو القديمة»", 5, true],
      ["nisa-parthian-fortresses", "ruins", "Ashgabat", "عشق آباد", "Parthian Fortresses of Nisa", "حصون نيسا البارثية", 5, true],
      ["kunya-urgench", "ruins", "Daşoguz", "داشوغوز", "Kunya-Urgench", "كونيه أورغينتش", 5, true],
      ["silk-roads-turkmenistan", "monument", "Ashgabat", "عشق آباد", "Silk Roads: Zarafshan-Karakum Corridor", "طرق الحرير: ممر زرافشان-كاراكوم", 5, true],
      ["merv-sultan-sanjar", "monument", "Mary", "ماري", "Mausoleum of Sultan Sanjar", "ضريح السلطان سنجر", 5, true],
      ["yangykala-canyon", "nature", "Balkan Province", "محافظة بلقان", "Yangykala Canyon", "أخدود يانغي كالا", 5, false],
      ["darvaza-gas-crater", "nature", "Karakum Desert", "صحراء كاراكوم", "Darvaza Gas Crater", "فوهة دارفازا الغازية", 0, false],
      ["kow-ata-underground-lake", "nature", "Balkanabat", "بالكان آباد", "Kow-Ata Underground Lake", "بحيرة كو أتا الجوفية", 5, false],
      ["ashgabat-national-museum", "museum", "Ashgabat", "عشق آباد", "National Museum of Turkmenistan", "المتحف الوطني في تركمانستان", 5, false],
      ["dehistan-ruins", "ruins", "Balkan Province", "محافظة بلقان", "Dehistan Archaeological Site", "موقع ديهيستان الأثري", 5, false]
    ]],
    ["afghanistan", [
      ["bamiyan-valley", "ruins", "Bamiyan", "باميان", "Cultural Landscape and Archaeological Remains of the Bamiyan Valley", "المشهد الثقافي والآثار في وادي باميان", 5, true],
      ["minaret-jam", "monument", "Ghor", "غور", "Minaret and Archaeological Remains of Jam", "مئذنة جام وآثارها", 5, true],
      ["herat-citadel", "fortress", "Herat", "هرات", "Herat Citadel", "قلعة هرات", 5, false],
      ["babur-gardens", "garden", "Kabul", "كابول", "Bagh-e Babur", "حدائق بابور", 5, false],
      ["band-e-amir", "nature", "Bamiyan", "باميان", "Band-e Amir National Park", "متنزه بند أمير الوطني", 5, false],
      ["balkh-ancient-city", "ruins", "Balkh", "بلخ", "Ancient City of Balkh", "مدينة بلخ القديمة", 5, false],
      ["jam-minaret-valley", "nature", "Ghor", "غور", "Jam River Valley", "وادي نهر جام", 0, true],
      ["blue-mosque-mazar", "temple", "Mazar-i-Sharif", "مزار شريف", "Blue Mosque of Mazar-i-Sharif", "المسجد الأزرق في مزار شريف", 0, false],
      ["shahr-e-gholghola", "ruins", "Bamiyan", "باميان", "Shahr-e Gholghola", "شهر غلغله", 5, true],
      ["kabul-national-museum", "museum", "Kabul", "كابول", "National Museum of Afghanistan", "المتحف الوطني الأفغاني", 0, false]
    ]]
  ];
  const currencyByCountry = Object.fromEntries(countries.map(country => [country[0], country[9]]));
  const existingCountryIds = new Set(data.countries.map(country => country.id));
  const existingLandmarkIds = new Set(data.landmarks.map(landmark => landmark[0]));
  const addedIds = new Set();
  const countryNames = Object.fromEntries(countries.map(country => [
    country[0],
    Object.fromEntries(languages.map((language, index) => [language, country[index + 1]]))
  ]));

  if (countries.length !== 35 || sitesByCountry.length !== 35) {
    throw new Error(`Expected 35 additional countries; received ${countries.length} and ${sitesByCountry.length}.`);
  }
  countries.forEach(country => {
    if (existingCountryIds.has(country[0])) throw new Error(`Duplicate country id: ${country[0]}`);
    data.countries.push({ id: country[0], name: countryNames[country[0]] });
  });

  const nightCopy = {
    ar: name => `تكتسب ${name} أجواءً مختلفة في المساء؛ تحقق من أوقات الزيارة قبل الذهاب.`,
    en: name => `${name} has a different atmosphere in the evening; check visiting hours before you go.`,
    es: name => `${name} ofrece un ambiente distinto por la noche; consulta los horarios antes de visitarlo.`,
    ru: name => `Вечером ${name} выглядит иначе; перед посещением уточните часы работы.`,
    zh: name => `${name}夜晚呈现别样氛围；出行前请确认开放时间。`,
    fr: name => `${name} offre une atmosphère différente le soir ; vérifiez les horaires avant votre visite.`,
    ja: name => `${name}は夜になると異なる雰囲気になります。訪問前に営業時間をご確認ください。`,
    ko: name => `${name}은(는) 밤에 색다른 분위기를 선사합니다. 방문 전 운영 시간을 확인하세요.`
  };
  const activityCopy = {
    ar: "راجع الموقع الرسمي لمعرفة ساعات الزيارة والفعاليات.",
    en: "Check the official site for current opening hours and events.",
    es: "Consulta el sitio oficial para conocer los horarios y eventos.",
    ru: "Проверьте официальный сайт на предмет расписания и событий.",
    zh: "请查看官方网站了解开放时间和活动。",
    fr: "Consultez le site officiel pour les horaires et les événements.",
    ja: "公式サイトで営業時間とイベントをご確認ください。",
    ko: "공식 사이트에서 운영 시간과 행사를 확인하세요."
  };

  sitesByCountry.forEach(([countryId, sites]) => {
    if (!currencyByCountry[countryId]) throw new Error(`Missing currency for country: ${countryId}`);
    if (sites.length !== 10) throw new Error(`Expected 10 sites for ${countryId}; received ${sites.length}.`);
    sites.forEach(([id, category, cityEn, cityAr, nameEn, nameAr, amount, worldHeritage]) => {
      if (existingLandmarkIds.has(id) || addedIds.has(id)) throw new Error(`Duplicate landmark id: ${id}`);
      if (!data.localizeLandmarkName) throw new Error("Landmark name localization helper is missing.");
      addedIds.add(id);
      const name = Object.fromEntries(languages.map(language => [
        language,
        language === "ar" ? nameAr : language === "en" ? nameEn : data.localizeLandmarkName(nameEn, language)
      ]));
      const city = Object.assign(data.cities[cityEn] || {}, { ar: cityAr, en: cityEn });
      data.cities[cityEn] = city;
      data.landmarkNames[id] = Object.assign(data.landmarkNames[id] || {}, name);
      data.landmarks.push([
        id, countryId, category, cityAr, cityEn, nameAr, nameEn,
        name.es, name.ru, name.zh, amount, currencyByCountry[countryId], name.fr, name.ja, name.ko
      ]);
      data.landmarkFeatures[id] = { moods: ["culture", category === "nature" ? "adventure" : "family"], worldHeritage };
      const dimensions = { heightMeters: category === "nature" ? 100 : 20, estimated: true };
      data.landmarkExperienceProfiles.dimensions[id] = dimensions;
      const localizedCity = Object.fromEntries(languages.map(language => [language, city[language] || cityEn]));
      data.landmarkExperiences[id] = {
        ...data.createHomepageLandmarkFields(id, countryId, category, cityEn, nameEn),
        dimensions,
        city,
        countryId,
        povWalk: { youtubeId: "", startSeconds: 0 },
        nightView: {
          image: "",
          description: Object.fromEntries(languages.map(language => [language, nightCopy[language](name[language])])),
          nightActivity: activityCopy
        },
        popCulture: [],
        vibeTrack: {
          title: Object.fromEntries(languages.map(language => [language, localizedCity[language]])),
          artist: Object.fromEntries(languages.map(language => [language, language === "ar" ? "موسيقى محلية تقليدية" : "Local traditional music"])),
          mood: Object.fromEntries(languages.map(language => [language, language === "ar" ? `أجواء مستوحاة من ${localizedCity[language]}` : `A musical mood inspired by ${localizedCity[language]}`]))
        }
      };
    });
  });

  if (addedIds.size !== 350) throw new Error(`Expected 350 new landmarks; received ${addedIds.size}.`);
})();
