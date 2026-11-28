// Curated playable letter/category pairs; examples also provide instant local validation.
const categories={Country:'کشور',City:'شهر',Animal:'حیوان',Fruit:'میوه',Vegetable:'سبزیجات',Color:'رنگ',Object:'وسیله',Food:'غذا',Movie:'فیلم',Profession:'شغل',Sport:'ورزش','First name':'اسم','Surname':'نام خانوادگی','Car brand':'مارک ماشین',Clothing:'لباس',Flower:'گل',Brand:'برند',Singer:'خواننده'};
const letters={A:'آ',B:'ب',D:'د',F:'ف',G:'گ',H:'ه',J:'ج',K:'ک',L:'ل',M:'م',N:'ن',P:'پ',R:'ر',S:'س',T:'ت',V:'و',Z:'ز'};
const rows={
Country:{A:'Argentina|Argentine|آرژانتین',B:'Belgium|Belgique|بلژیک|Brazil|Brésil|برزیل',F:'France|فرانسه',G:'Germany|Greece|Gabon|گابن',J:'Japan|Japon',K:'Kenya|کنیا',M:'Mexico|Mexique|Maroc|مصر|مکزیک|Morocco',N:'Norway|Norvège|نروژ',P:'Portugal|پرتغال',S:'Spain|Sweden|Suisse|سوئد',T:'Turkey|Tunisia|Tunisie|ترکیه',V:'Vietnam|ویتنام',Z:'Zambia|Zambie|زامبیا'},
City:{A:'Amsterdam|آمستردام',B:'Brussels|Bruxelles|بروکسل',D:'Dubai|دبی',F:'Florence|فلورانس',G:'Geneva|Genève',L:'London|Londres|لندن',M:'Madrid|مادرید',P:'Paris|پاریس',R:'Rome|رم',S:'Sydney|سیدنی',T:'Tokyo|توکیو'},
Animal:{B:'Bear|Baleine|ببر',D:'Dog|Dolphin|دلفین',F:'Fox|Flamingo|فیل',G:'Goat|Giraffe|گربه',H:'Horse|Hippopotame',K:'Kangaroo|Kangourou',L:'Lion|لاما',M:'Monkey|Mouton|مار',P:'Penguin|Panda|پلنگ',R:'Rabbit|Rat|روباه',S:'Snake|Serpent|سگ',T:'Tiger|Tigre',Z:'Zebra|Zèbre'},
Fruit:{A:'Apple|Abricot|آلبالو',B:'Banana|Banane',G:'Grape|گلابی',K:'Kiwi|کیوی',L:'Lemon|لیمو',M:'Mango|Mangue|موز',P:'Peach|Pomme|Pear|پرتقال',S:'Strawberry|سیب',T:'Tangerine|توت'},
Vegetable:{B:'Broccoli|Brocoli',C:'Carrot',P:'Potato|Poireau|پیاز',R:'Radish|Radis',T:'Tomato|Tomate|تره'},
Color:{B:'Blue|Bleu|Black|Brown|Blanc|بنفش',G:'Green|Gray|Gris',P:'Pink|Purple',R:'Red|Rouge',S:'Silver|سبز',V:'Violet|Vert'},
Object:{B:'Book|Bottle|Brosse|بطری',D:'Desk|دفتر',F:'Fork|Fourchette',K:'Key|کلید',L:'Lamp|Lampe',M:'Mirror|Miroir|میز',P:'Pen|Pencil|Pinceau|پنجره',S:'Spoon|ساعت',T:'Table|تلفن'},
Food:{B:'Bread|Burger|برنج',F:'Fish|فسنجان',M:'Macaroni|ماکارونی',P:'Pizza|Pasta|پیتزا',R:'Rice|Riz',S:'Soup|Soupe|سوپ',T:'Taco|تخم مرغ'},
Movie:{A:'Avatar|آواتار',B:'Barbie|باربی',F:'Frozen|Finding Nemo',M:'Matrix|ماتریکس',R:'Rocky|راکی',T:'Titanic|تایتانیک'},
Profession:{B:'Baker|Boulanger',D:'Doctor|Dentist|دکتر',F:'Farmer|فرمانده',M:'Mechanic|Médecin|معلم',P:'Pilot|Pilote|پزشک',T:'Teacher|تاجر'},
Sport:{B:'Basketball|Boxing|بسکتبال',F:'Football|فوتبال',G:'Golf|گلف',R:'Rugby',S:'Swimming|Ski|شنا',T:'Tennis|تنیس'},
'First name':{A:'Alice|آرش',B:'Bob|بابک',M:'Melody|Melissa|Marie|محمد',R:'Reza|رضا',S:'Sara|Sarah|سارا'},
Surname:{B:'Brown|Bernard',M:'Martin|Miri|میری',R:'Robert|Rossi',S:'Smith|Simon'},
'Car brand':{B:'BMW|Bentley',F:'Ford|Ferrari|فورد',K:'Kia|کیا',M:'Mazda|Mercedes|مزدا',P:'Peugeot|Porsche|پژو',T:'Toyota|Tesla|تویوتا',V:'Volvo|Volkswagen|ولوو'},
Clothing:{B:'Boots|Bottes',G:'Gloves|Gants',P:'Pants|Pantalon|پیراهن',S:'Shirt|Shoes|Sweater',T:'T-shirt'},
Flower:{L:'Lily|Lavender|Lilas',R:'Rose|رز',T:'Tulip|Tulipe'},Brand:{A:'Apple|Adidas|آدیداس',B:'Bosch',M:'Microsoft|مایکروسافت',N:'Nike|نایک',S:'Samsung|Sony|سامسونگ'},Singer:{A:'Adele|آدل',B:'Beyoncé',M:'Madonna|مدونا',S:'Shakira',T:'Taylor Swift'} };
const pool=Object.entries(rows).flatMap(([category,items])=>Object.entries(items).filter(([letter])=>letters[letter]).map(([letter,examples])=>({category,letter,fa:letters[letter],examples:examples.split('|'),level:['Country','Animal','Fruit','Color','Object','Food','First name'].includes(category)?0:['Movie','Surname','Flower','Singer','Brand'].includes(category)?2:1})));
