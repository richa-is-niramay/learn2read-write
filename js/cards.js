'use strict';
// Read-and-reveal cards: read a few words, then swipe to see the picture. Data only; the screens are in app.js.
// Each card: [lesson, text, text in roman letters, picture, spoken line after the picture, the same in roman letters, useful]
//   lesson   the card is shown once this lesson is finished (1 = first lesson), so every letter in it has been taught
//   text     words split by single spaces, with exactly as many words in the roman line (each word can be tapped and heard)
//   picture  pictures from PIC in app.js, drawn in order: [name, x, y, size] on a 120 by 120 square
//   useful   1 for cards that help with money, bills, banks and the road; every set of 10 gets some of these
// A learner's record of cards read is kept by position in this list, on the phone and on the server.
// So: ONLY ADD CARDS AT THE END. Never delete, reorder or reuse a line, or old records would point to the wrong card.
// The words must use only letters taught by that lesson: npm test checks this.
self.AKSHAR_CARDS=[
// after lesson 2
[2,'घर का ताला','ghar ka taala',[['house',0,0,92],['lock',62,60,58]],'ताला लगा कै जाओ, घर बचा रहवै।','Taala laga kai jaao, ghar bacha rahvai.',1],
[2,'चार कार','chaar car',[['car',2,2,56],['car',62,2,56],['car',2,60,56],['car',62,60,56]],'एक, दो, तीन, चार! पूरी चार कार।','Ek, do, teen, chaar! Poori chaar car.'],
[2,'चाचा का घर','chaacha ka ghar',[['house',0,0,120]],'चाचा के घर चालो, चाय मिलैगी।','Chaacha ke ghar chaalo, chaay milaigi.'],
[2,'मामा का केला','maama ka kela',[['banana',0,0,120]],'मामा का केला सै, पूछ कै खाइयो!','Maama ka kela sai, poochh kai khaaiyo!'],
[2,'बस बस बस','bus bus bus',[['bus',0,0,58],['bus',62,28,58],['bus',4,62,58]],'तीन बस! बस, इब और ना।','Teen bus! Bas, ib aur na.'],
[2,'चाचा का ताला','chaacha ka taala',[['lock',0,0,120]],'ताला तो सै, चाबी चाचा भूल गए!','Taala to sai, chaabi chaacha bhool gaye!'],
// after lesson 3
[3,'नया घर','naya ghar',[['house',0,0,120]],'नया घर, घणी बधाई!','Naya ghar, ghani badhaai!'],
[3,'कम दाम','kam daam',[['price',0,0,120]],'कम दाम मैं ल्यो, पर चीज देख कै।','Kam daam main lyo, par cheej dekh kai.',1],
[3,'दाम पता कर','daam pata kar',[['price',0,0,80],['note',44,56,76]],'पहलां दाम पूछो, फेर चीज ल्यो।','Pahlaan daam poochho, pher cheej lyo.',1],
[3,'चाचा का खाता','chaacha ka khaata',[['passbook',0,0,120]],'खाता अपणा, पासबुक भी अपणे धोरै राखो।','Khaata apna, passbook bhi apne dhorai raakho.',1],
[3,'खाना खा','khaana kha',[['food',0,0,120]],'गरम गरम सै, खा ल्यो!','Garam garam sai, kha lyo!'],
// after lesson 4
[4,'गाय का गाना','gaay ka gaana',[['cow',0,26,94],['music',70,0,50]],'गाय गावै सै, गाम सुणै सै!','Gaay gaavai sai, gaam sunai sai!'],
[4,'गरम चाय','garam chaay',[['tea',0,0,120]],'फूँक मार कै पियो, जीभ ना जळ जावै!','Phoonk maar kai piyo, jeebh na jal jaavai!'],
[4,'आज का दाम','aaj ka daam',[['calendar',0,0,76],['price',50,50,70]],'दाम रोज बदलै सैं, आज का दाम पूछ ल्यो।','Daam roj badlai sain, aaj ka daam poochh lyo.',1],
[4,'दाम वापस','daam vaapas',[['cash',0,0,84],['uturn',58,58,62]],'चीज खराब हो तो दाम वापस मांगो।','Cheej kharaab ho to daam vaapas maango.',1],
[4,'गाय का घर','gaay ka ghar',[['house',0,0,100],['cow',44,56,64]],'गाय बोली: भीतर आ जाओ, चाय पियोगे?','Gaay boli: bheetar aa jaao, chaay piyoge?'],
// after lesson 5
[5,'गाय की कार','gaay ki car',[['cow',22,0,72],['car',0,34,120]],'गाय कार मैं, इब दूध घर पहुँचैगा!','Gaay car main, ib doodh ghar pahunchaiga!'],
[5,'मछली की चाय','machhlee ki chaay',[['fish',0,0,78],['tea',50,48,70]],'पाणी मैं रह कै भी चाय चाहिए!','Paani main rah kai bhi chaay chaahiye!'],
[5,'बिल दिखा','bill dikha',[['bill',0,0,120]],'पैसे देण तै पहलां बिल मांगो। यो थारा हक सै।','Paise den tai pahlaan bill maango. Yo thaara haq sai.',1],
[5,'OTP मत बताना','OTP mat bataana',[['otp',0,0,120]],'बैंक आला भी मांगै, तो भी ना बताओ।','Bank aala bhi maangai, to bhi na bataao.',1],
[5,'सीट खाली','seat khaali',[['seat',0,0,120]],'खाली सै, आराम तै बैठ ल्यो।','Khaali sai, aaraam tai baith lyo.'],
[5,'गाय का टिकट','gaay ka tikat',[['cow',0,0,84],['ticket',44,58,74]],'गाय नै भी टिकट ले लिया, थमनै लिया के?','Gaay nai bhi tikat le liya, thamnai liya ke?'],
// after lesson 6
[6,'गाय की दुकान','gaay ki dukaan',[['shop',0,0,104],['cow',50,60,62]],'दूध ताजा सै, सीधा मालिक तै!','Doodh taaja sai, seedha maalik tai!'],
[6,'पुल पर गाय','pul par gaay',[['bridge',0,8,112],['cow',34,0,54]],'गाय पुल पै खड़ी सै, हॉर्न ना मारो।','Gaay pul pai khadi sai, horn na maaro.'],
[6,'दुकान का बिल','dukaan ka bill',[['shop',0,0,84],['bill',58,48,72]],'बिल सँभाल कै राखो, बदलण मैं काम आवै।','Bill sambhaal kai raakho, badlan main kaam aavai.',1],
[6,'दुकान खुली','dukaan khuli',[['open',0,0,120]],'खुली सै, आ जाओ भीतर।','Khuli sai, aa jaao bheetar.',1],
[6,'फूल की माला','phool ki maala',[['garland',0,0,120]],'माला पहरो, आज थारा सम्मान सै!','Maala pahro, aaj thaara sammaan sai!'],
// after lesson 7
[7,'शेर की कार','sher ki car',[['lion',22,0,72],['car',0,34,120]],'शेर गाड़ी चलावै, सब रस्ता छोड़ दें!','Sher gaadi chalaavai, sab rasta chhod den!'],
[7,'भालू की चाय','bhaaloo ki chaay',[['bear',0,0,86],['tea',56,54,64]],'भालू बोल्या: चीनी कम, शहद ज्यादा!','Bhaaloo bolya: cheeni kam, shahad jyaada!'],
[7,'शेर बस में है','sher bus mein hai',[['lion',28,0,64],['bus',0,28,120]],'आज सीट सबनै मिल गई, बस खाली हो गई!','Aaj seat sabnai mil gayi, bus khaali ho gayi!'],
[7,'मछली का छाता','machhlee ka chhaata',[['umbrella',14,0,92],['fish',26,58,66]],'पाणी मैं रहवै, फेर भी भीगण का डर!','Paani main rahvai, pher bhi bheegan ka dar!'],
[7,'दुकान बंद है','dukaan band hai',[['closed',0,0,120]],'आज बंद सै, काल आइयो।','Aaj band sai, kaal aaiyo.',1],
[7,'PIN मत बताना','PIN mat bataana',[['keypad',0,0,120]],'पिन बस थारे दिमाग मैं रहवै, किसे कागज पै भी ना।','PIN bas thaare dimaag main rahvai, kise kaagaj pai bhi na.',1],
[7,'बिल में दाम देख','bill mein daam dekh',[['bill',0,0,92],['price',58,58,62]],'दाम अर बिल का जोड़ मिला कै देखो।','Daam ar bill ka jod mila kai dekho.',1],
[7,'भालू बैंक में है','bhaaloo bank mein hai',[['bankb',0,0,110],['bear',44,56,64]],'भालू भी खाता खुलवावै सै!','Bhaaloo bhi khaata khulvaavai sai!'],
// after lesson 8
[8,'लाल हूं, गोल हूं','laal hoon, gol hoon',[['tomato',0,0,120]],'टमाटर! पकड़ लिया थमनै।','Tamaatar! Pakad liya thamnai.'],
[8,'पीला हूं, लंबा हूं','peela hoon, lamba hoon',[['banana',0,0,120]],'केला! सही पकड़े।','Kela! Sahi pakde.'],
[8,'पानी में घर है','paani mein ghar hai',[['fish',0,0,120]],'मछली! उसका घर पाणी मैं सै।','Machhlee! Uska ghar paani main sai.'],
[8,'पैसे गिन लो','paise gin lo',[['cash',0,0,120]],'खिड़की पै ए गिण ल्यो, बाद मैं कोई ना मानै।','Khidki pai e gin lyo, baad main koi na maanai.',1],
[8,'बिल देख कर पैसे दो','bill dekh kar paise do',[['bill',0,0,76],['cash',46,54,74]],'पहलां बिल पढ़ो, फेर पैसे दो। इब थम पढ़ सको सो।','Pahlaan bill padho, pher paise do. Ib tham padh sako so.',1],
[8,'दाम पूछ लो','daam poochh lo',[['price',0,0,120]],'पूछण मैं कोई शरम ना, सारे पूछैं सैं।','Poochhan main koi sharam na, saare poochhain sain.',1],
[8,'नकली नोट मत लो','nakli note mat lo',[['note',0,0,120]],'नोट नै रोशनी मैं देख कै ल्यो।','Note nai roshni main dekh kai lyo.',1],
[8,'फोन पर OTP मत दो','phone par OTP mat do',[['phone',0,0,76],['otp',50,44,74]],'फोन पै कोई भी मांगै, फोन काट दो।','Phone pai koi bhi maangai, phone kaat do.',1],
[8,'भालू की गाड़ी','bhaaloo ki gaadi',[['bear',22,0,72],['car',0,34,120]],'भालू नै लाइसेंस किसनै दिया?','Bhaaloo nai licence kisnai diya?'],
[8,'गाय सड़क पर है','gaay sadak par hai',[['road',0,0,120],['cow',30,44,64]],'ब्रेक मारो! गाय नै रस्ता दो।','Brake maaro! Gaay nai rasta do.',1],
[8,'शेर थाने में है','sher thaane mein hai',[['police',0,0,110],['lion',44,56,64]],'शेर रपट लिखावै सै: मेरी कार खो गई!','Sher rapat likhaavai sai: meri car kho gayi!'],
[8,'धीरे चलो','dheere chalo',[['road',0,0,120],['car',30,52,60]],'धीरे चालो, घर आले बाट देखैं सैं।','Dheere chaalo, ghar aale baat dekhain sain.',1],
// after lesson 9: longer lines
[9,'शेर ने गाना गाया, सब भागे','sher ne gaana gaaya, sab bhaage',[['lion',0,20,96],['music',72,0,48]],'अर शेर बोल्या: गाना पसंद ना आया के?','Ar sher bolya: gaana pasand na aaya ke?'],
[9,'गाय ने चाय मांगी','gaay ne chaay maangi',[['cow',0,0,88],['tea',58,54,62]],'दूध मेरा, चाय भी मेरी!','Doodh mera, chaay bhi meri!'],
[9,'बैंक वाला OTP नहीं मांगता','bank waala OTP nahin maangta',[['bankb',0,0,78],['otp',50,44,74]],'जो मांगै, वो ठग सै। फोन काट दो।','Jo maangai, vo thag sai. Phone kaat do.',1],
[9,'पैसे देकर बिल भी लो','paise dekar bill bhi lo',[['cash',0,0,76],['bill',50,44,74]],'बिल हाथ मैं, तो बात पक्की।','Bill haath main, to baat pakki.',1],
[9,'सोमवार को बैंक खुलेगा','somvaar ko bank khulega',[['bankb',0,0,90],['calendar',58,56,62]],'जाण तै पहलां दिन पढ़ ल्यो, चक्कर बचैगा।','Jaan tai pahlaan din padh lyo, chakkar bachaiga.',1]
];
