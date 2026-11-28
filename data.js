// Curated playable letter/category pairs; examples also provide instant local validation.
const categories={Country:'کشور',City:'شهر',Animal:'حیوان',Fruit:'میوه',Color:'رنگ',Object:'شیء یا وسیله',Food:'غذا',Movie:'فیلم',Profession:'شغل',Sport:'ورزش','First name':'اسم','Surname':'نام خانوادگی','Car brand':'مارک ماشین',Flower:'گل',Brand:'برند',Celebrity:'شخص مشهور'};
const letters={A:'آ',B:'ب',D:'د',F:'ف',G:'گ',H:'ه',J:'ج',K:'ک',L:'ل',M:'م',N:'ن',P:'پ',R:'ر',S:'س',T:'ت',V:'و',Z:'ز'};
const rows={
Country:{A:'Argentina|Argentine|آرژانتین',B:'Belgium|Belgique|بلژیک|Brazil|Brésil|برزیل',F:'France|فرانسه',G:'Germany|Greece|Gabon|گابن',J:'Japan|Japon',K:'Kenya|کنیا',M:'Mexico|Mexique|Maroc|مصر|مکزیک|Morocco',N:'Norway|Norvège|نروژ',P:'Portugal|پرتغال',S:'Spain|Sweden|Suisse|سوئد',T:'Turkey|Tunisia|Tunisie|ترکیه',V:'Vietnam|ویتنام',Z:'Zambia|Zambie|زامبیا'},
City:{A:'Amsterdam|آمستردام',B:'Brussels|Bruxelles|بروکسل',D:'Dubai|دبی',F:'Florence|فلورانس',G:'Geneva|Genève',L:'London|Londres|لندن',M:'Madrid|مادرید',P:'Paris|پاریس',R:'Rome|رم',S:'Sydney|سیدنی',T:'Tokyo|توکیو'},
Animal:{B:'Bear|Baleine|ببر',D:'Dog|Dolphin|دلفین',F:'Fox|Flamingo|فیل',G:'Goat|Giraffe|گربه',H:'Horse|Hippopotame',K:'Kangaroo|Kangourou',L:'Lion|لاما',M:'Monkey|Mouton|مار',P:'Penguin|Panda|پلنگ',R:'Rabbit|Rat|روباه',S:'Snake|Serpent|سگ',T:'Tiger|Tigre',Z:'Zebra|Zèbre'},
Fruit:{A:'Apple|Abricot|آلبالو',B:'Banana|Banane',G:'Grape|گلابی',K:'Kiwi|کیوی',L:'Lemon|لیمو',M:'Mango|Mangue|موز',P:'Peach|Pomme|Pear|پرتقال',S:'Strawberry|سیب',T:'Tangerine|توت'},
Color:{B:'Blue|Bleu|Black|Brown|Blanc|بنفش',G:'Green|Gray|Gris',P:'Pink|Purple',R:'Red|Rouge',S:'Silver|سبز',V:'Violet|Vert'},
Object:{A:'Apple watch|Alarm clock|آینه|آباژور|آچار|آفتابه|اتو|ارّه|اره|استکان|اسباب بازی',B:'Book|Bottle|Brosse|بطری|بشقاب|بخاری|بالش|بند|بیل|بوم|باکس|برس|بند کفش',D:'Desk|دفتر|در|درب|دستمال|دستکش|دوربین|دستگیره|دستبند|دکمه|دریل',F:'Fork|Fourchette|فنجان|فرش|فندک|فانوس|فلاسک|فر|فریم',G:'Glass|Guitar|گلدان|گوشی|گوشواره|گیره|گونی|گهواره',K:'Key|کلید|کتاب|کمد|کاسه|کفش|کلاه|کیف|کاغذ|کارت|کابل|کوله پشتی|کتری|کبریت|کاناپه',L:'Lamp|Lampe|لیوان|لوله|لگن|لپ تاپ|لحاف|لوستر',M:'Mirror|Miroir|میز|مداد|مبل|مسواک|ملاقه|موبایل|مته|مهر|مدادتراش|متر|ماژیک',N:'Notebook|نردبان|نخ|نعلبکی|نی|نوار|نعلبکی',P:'Pen|Pencil|Pinceau|پنجره|پرده|پتو|پاک کن|پرگار|پمپ|پریز|پشتی|پله|پوشه|پادری',R:'Radio|رادیو|روبالشی|روتختی|رنده|ریموت|رخت آویز',S:'Spoon|ساعت|سوزن|سطل|سبد|سینی|سشوار|سماور|سنجاق|سیم|ساطور|ساک|سوت',T:'Table|تلفن|تلویزیون|تخت|تابلو|ترازو|تسبیح|تشت|توپ|تخته|تراش|ترمز|تخته سیاه'},
Food:{B:'Bread|Burger|برنج',F:'Fish|فسنجان',M:'Macaroni|ماکارونی',P:'Pizza|Pasta|پیتزا',R:'Rice|Riz',S:'Soup|Soupe|سوپ',T:'Taco|تخم مرغ'},
Movie:{A:'Avatar|آواتار',B:'Barbie|باربی',F:'Frozen|Finding Nemo',M:'Matrix|ماتریکس',R:'Rocky|راکی',T:'Titanic|تایتانیک'},
Profession:{B:'Baker|Boulanger',D:'Doctor|Dentist|دکتر',F:'Farmer|فرمانده',M:'Mechanic|Médecin|معلم',P:'Pilot|Pilote|پزشک',T:'Teacher|تاجر'},
Sport:{B:'Basketball|Boxing|بسکتبال',F:'Football|فوتبال',G:'Golf|گلف',R:'Rugby',S:'Swimming|Ski|شنا',T:'Tennis|تنیس'},
'First name':{A:'Alice|آرش',B:'Bob|بابک',M:'Melody|Melissa|Marie|محمد',R:'Reza|رضا',S:'Sara|Sarah|سارا'},
Surname:{B:'Brown|Bernard',M:'Martin|Miri|میری',R:'Robert|Rossi',S:'Smith|Simon'},
'Car brand':{B:'BMW|Bentley',F:'Ford|Ferrari|فورد',K:'Kia|کیا',M:'Mazda|Mercedes|مزدا',P:'Peugeot|Porsche|پژو',T:'Toyota|Tesla|تویوتا',V:'Volvo|Volkswagen|ولوو'},
Flower:{L:'Lily|Lavender|Lilas',R:'Rose|رز',T:'Tulip|Tulipe'},Brand:{A:'Apple|Adidas|آدیداس',B:'Bosch',M:'Microsoft|مایکروسافت',N:'Nike|نایک',S:'Samsung|Sony|سامسونگ'},Celebrity:{A:'Adele|آدل|Angelina Jolie|آنجلینا جولی|Arnold Schwarzenegger',B:'Beyoncé|بیانسه|Brad Pitt|برد پیت|Bruce Lee',D:'David Beckham|دیوید بکام|Diego Maradona|دیه گو مارادونا',F:'Freddie Mercury|فردی مرکوری|فرهاد مهراد',J:'Jackie Chan|Jennifer Lopez|جنیفر لوپز|جکی چان',K:'Kylian Mbappé|کیلیان امباپه|Keanu Reeves|کیانو ریوز',L:'Lionel Messi|لیونل مسی|Leonardo DiCaprio|لئوناردو دی کاپریو',M:'Madonna|مدونا|Michael Jackson|مایکل جکسون|Messi|مسی|محمد علی',N:'Neymar|نیمار|Nicole Kidman|نیکول کیدمن',P:'Pelé|پله|Penélope Cruz|پنه لوپه کروز',R:'Ronaldo|رونالدو|Rihanna|ریحانا|Roger Federer|راجر فدرر',S:'Shakira|سلنا گومز|Serena Williams|سرنا ویلیامز|سیاوش قمیشی',T:'Taylor Swift|تیلور سویفت|Tom Cruise|تام کروز|Tom Hanks|تام هنکس',Z:'Zinedine Zidane|زین الدین زیدان'} };
const pool=Object.entries(rows).flatMap(([category,items])=>Object.entries(items).filter(([letter])=>letters[letter]).map(([letter,examples])=>({category,letter,fa:letters[letter],examples:examples.split('|'),level:['Country','Animal','Fruit','Color','Object','Food','First name'].includes(category)?0:['Movie','Surname','Flower','Celebrity','Brand'].includes(category)?2:1})));

// Balance globally first, then prefer categories least seen by this player.
function balancedQueue(available, playerCount, rounds, mode, random=Math.random){
 const cats=[...new Set(available.map(q=>q.category))], counts=new Map(cats.map(c=>[c,0])), personal=Array.from({length:playerCount},()=>new Map(cats.map(c=>[c,0]))), pairCounts=new Map(), out=[];
 const choose=a=>a[Math.floor(random()*a.length)];
 for(let r=0;r<rounds;r++) for(let i=0;i<playerCount;i++){
  const level=mode==='easy'?0:mode==='hard'?2:Math.min(2,Math.floor(r*3/rounds));
  let candidates=cats.filter(c=>counts.get(c)===Math.min(...counts.values()));
  const minPersonal=Math.min(...candidates.map(c=>personal[i].get(c)));
  candidates=candidates.filter(c=>personal[i].get(c)===minPersonal);
  if(candidates.length>1) candidates=candidates.filter(c=>c!==out.at(-1)?.category);
  const distance=c=>Math.min(...available.filter(q=>q.category===c).map(q=>Math.abs(q.level-level)));
  const best=Math.min(...candidates.map(distance));
  const c=choose(candidates.filter(c=>distance(c)===best));
  let pairs=available.filter(q=>q.category===c); const key=q=>q.category+'|'+q.letter;
  const minPair=Math.min(...pairs.map(q=>pairCounts.get(key(q))||0));
  pairs=pairs.filter(q=>(pairCounts.get(key(q))||0)===minPair);
  const q=choose(pairs); counts.set(c,counts.get(c)+1); personal[i].set(c,personal[i].get(c)+1); pairCounts.set(key(q),(pairCounts.get(key(q))||0)+1);out.push({...q,i});
 }
 return out;
}
