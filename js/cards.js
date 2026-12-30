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
[9,'सोमवार को बैंक खुलेगा','somvaar ko bank khulega',[['bankb',0,0,90],['calendar',58,56,62]],'जाण तै पहलां दिन पढ़ ल्यो, चक्कर बचैगा।','Jaan tai pahlaan din padh lyo, chakkar bachaiga.',1],
// after lesson 10: half letters
[10,'स्टेशन पर रेल','station par rail',[['station',0,0,90],['train',56,56,64]],'रेल आ गई, टिकट तैयार राखो।','Rail aa gayi, tikat taiyaar raakho.',1],
[10,'अस्पताल का रास्ता','aspataal ka raasta',[['hospital',0,0,84],['path',50,50,70]],'रास्ता ना पता हो, तो पूछ ल्यो। पूछण मैं कोई शरम ना।','Raasta na pata ho, to poochh lyo. Poochhan main koi sharam na.',1],
[10,'शेर स्कूल में','sher school mein',[['school',0,0,100],['lion',50,56,64]],'शेर भी पढ़ण लाग्या, सबतै आगे बैठ्या सै!','Sher bhi padhan laagya, sabtai aage baithya sai!'],
[10,'ठेले पर केला','thele par kela',[['cart',0,0,120]],'ताजा केला सै, दाम पूछ कै ल्यो।','Taaja kela sai, daam poochh kai lyo.',1],
[10,'ढोल बजा','dhol baja',[['drum',0,0,120]],'ढोल बाज्या, आज ब्याह सै!','Dhol baajya, aaj byaah sai!'],
[10,'मास्टर जी का स्कूल','master ji ka school',[['school',0,0,120]],'मास्टर जी बोले: देर तै आए, पर आए तो सही!','Master ji bole: der tai aaye, par aaye to sahi!'],
// after lesson 11: र in joins
[11,'प्रवेश यहां से','pravesh yahaan se',[['entry',0,0,120]],'भीतर जाण का रस्ता इड़ै सै।','Bheetar jaan ka rasta idai sai.',1],
[11,'निकास किधर है','nikaas kidhar hai',[['exit',0,0,120]],'बोर्ड देखो, बाहर का रस्ता खुद मिल जावैगा।','Board dekho, baahar ka rasta khud mil jaavaiga.',1],
[11,'ट्रेन लेट है','train late hai',[['train',0,0,120]],'चाय पी ल्यो, ट्रेन आवैगी।','Chaay pee lyo, train aavaigi.'],
[11,'धर्मशाला में कमरा','dharamshaala mein kamra',[['inn',0,0,120]],'पहलां दाम पूछो, फेर कमरा ल्यो।','Pahlaan daam poochho, pher kamra lyo.',1],
[11,'शौचालय मुफ्त है','shauchaalay muft hai',[['toilet',0,0,120]],'मुफ्त सै, कोई पैसे मांगै तो ना दो।','Muft sai, koi paise maangai to na do.',1],
[11,'भालू की ट्रेन','bhaaloo ki train',[['bear',0,0,80],['train',50,50,70]],'भालू ड्राइवर, सारी सवारी डर गई!','Bhaaloo driver, saari savaari dar gayi!'],
// after lesson 12: addresses
[12,'गली में बाएं मुड़ो','gali mein baayen mudo',[['lane',0,0,90],['left',54,60,62]],'बाएं मुड़ो, फेर सीधे चालो।','Baayen mudo, pher seedhe chaalo.',1],
[12,'दाएं हाथ पर बाज़ार','daayen haath par baazaar',[['market',0,0,90],['right',54,60,62]],'बाज़ार आ गया, जेब सँभाल कै राखो।','Baazaar aa gaya, jeb sambhaal kai raakho.',1],
[12,'मकान का नंबर देखो','makaan ka number dekho',[['house',0,0,120]],'नंबर देख कै दरवाजा खटखटाओ।','Number dekh kai darwaaja khatkhataao.',1],
[12,'झंडा लहरा रहा है','jhanda lahra raha hai',[['flag',0,0,120]],'झंडा देख कै मन खुश हो गया।','Jhanda dekh kai man khush ho gaya.'],
[12,'ऋषिकेश की बस','Rishikesh ki bus',[['bus',0,0,120]],'पहलां बोर्ड पढ़ो, फेर बैठो। गलत बस ना पकड़ो।','Pahlaan board padho, pher baitho. Galat bus na pakdo.',1],
[12,'गाय गली में खड़ी है','gaay gali mein khadi hai',[['lane',0,0,110],['cow',44,56,64]],'हॉर्न ना बजाओ, गाय भी रस्ता देखै सै।','Horn na bajaao, gaay bhi rasta dekhai sai.'],
// after lesson 13: medicine
[13,'सुबह एक गोली','subah ek goli',[['morning',0,0,84],['pill',54,54,64]],'नाश्ते के बाद, पाणी गेल्यां।','Naashte ke baad, paani gelyaan.',1],
[13,'रात को दवा','raat ko dawa',[['night',0,0,84],['medicine',50,50,70]],'सोण तै पहलां दवा, फेर आराम।','Son tai pahlaan dawa, pher aaraam.',1],
[13,'दवा ठंडी जगह पर रखें','dawa thandi jagah par rakhen',[['medicine',0,0,80],['cold',54,40,66]],'धूप मैं रखी दवा खराब हो जावै सै।','Dhoop main rakhi dawa kharaab ho jaavai sai.',1],
[13,'शाम को चाय','shaam ko chaay',[['evening',0,0,84],['tea',54,54,64]],'शाम की चाय, दिन भर की थकान गई।','Shaam ki chaay, din bhar ki thakaan gayi.'],
[13,'भालू की दवा की मात्रा','bhaaloo ki dawa ki maatra',[['bear',0,0,80],['spoon',50,50,70]],'भालू बोल्या: एक चम्मच ना, पूरा जग दो!','Bhaaloo bolya: ek chammach na, poora jag do!'],
[13,'श्री राम दवा घर','shree raam dawa ghar',[['shop',0,0,90],['medicine',56,56,60]],'दवा की दुकान पै बिल जरूर ल्यो।','Dawa ki dukaan pai bill jaroor lyo.',1],
// after lesson 14: longer lines
[14,'स्टेशन से बाएं, फिर सीधे','station se baayen, phir seedhe',[['station',0,0,84],['left',54,56,62]],'पता पूछ्या, रस्ता मिल्या!','Pata poochhya, rasta milya!',1],
[14,'अस्पताल में शौचालय किधर है','aspataal mein shauchaalay kidhar hai',[['hospital',0,0,84],['toilet',54,56,62]],'नीचे, बाएं हाथ।','Neeche, baayen haath.',1],
[14,'दवा का बिल ले लो','dawa ka bill le lo',[['medicine',0,0,80],['bill',50,46,70]],'बिल हो तो दवा बदल भी सकैं सैं।','Bill ho to dawa badal bhi sakain sain.',1],
[14,'शेर ने धर्मशाला में कमरा लिया','sher ne dharamshaala mein kamra liya',[['inn',0,0,100],['lion',50,56,64]],'बाकी सारे मेहमान भाग गए!','Baaki saare mehmaan bhaag gaye!'],
[14,'गाय ने ट्रेन का टिकट लिया','gaay ne train ka tikat liya',[['cow',0,0,76],['ticket',46,56,72]],'सीट खिड़की आली चाहिए थी!','Seet khidki aali chaahiye thi!'],
// after lesson 15: forms
[15,'पिता का नाम लिखो','pita ka naam likho',[['father',0,0,84],['signpen',50,54,66]],'नाम साफ़ लिखो, हर अक्षर पूरा।','Naam saaf likho, har akshar poora.',1],
[15,'जन्म तिथि यहां भरो','janm tithi yahaan bharo',[['calendar',0,0,80],['cake',50,54,66]],'दिन, महीना, फेर साल।','Din, maheena, pher saal.',1],
[15,'यहां हस्ताक्षर करो','yahaan hastaakshar karo',[['signpen',0,10,100]],'हस्ताक्षर तै पहलां पूरा पढ़ो या पढ़वाओ।','Hastaakshar tai pahlaan poora padho ya padhwaao.',1],
[15,'फ़ोन नंबर दो','phone nambar do',[['phone',10,0,90]],'अपणा नंबर बस सही जगह लिखो।','Apna number bas sahi jagah likho.',1],
[15,'भालू ने कागज़ पर पंजा लगाया','bhaaloo ne kaagaz par panja lagaaya',[['bear',0,0,84],['signpen',50,56,62]],'बैंक आले बोले: हस्ताक्षर चाहिए, पंजा ना!','Bank aale bole: hastaakshar chaahiye, panja na!'],
[15,'शेर का जन्म दिन','sher ka janm din',[['lion',0,0,80],['cake',50,54,66]],'केक मैं मोमबत्ती ना, हड्डी लाग्गी!','Cake main mombatti na, haddi laaggi!'],
// after lesson 16: driver papers and the road
[16,'लाइसेंस, बीमा साथ रखो','license, beema saath rakho',[['idcard',0,0,80],['umbrella',50,50,70]],'पुलिस रोकै तो कागज़ दिखा दो।','Police rokai to kaagaz dikha do.',1],
[16,'कृपया धीरे चलें','kripya dheere chalen',[['slow',10,0,100]],'स्कूल अर गाँव के धोरै गाड़ी धीरे।','School ar gaanv ke dhorai gaadi dheere.',1],
[16,'टोल पर रसीद लो','toll par raseed lo',[['toll',0,0,90],['bill',56,56,60]],'रसीद हो तो दोबारा पैसे ना देणे पड़ैं।','Raseed ho to dobaara paise na dene padain.',1],
[16,'यहां पार्किंग है','yahaan parking hai',[['parking',10,0,96]],'नीले बोर्ड पै पी, गाड़ी खड़ी करो।','Neele board pai P, gaadi khadi karo.',1],
[16,'गाय ने चालान काटा','gaay ne chaalaan kaata',[['cow',0,0,80],['challan',54,50,62]],'गलत जगह घास चरण का चालान!','Galat jagah ghaas charan ka chaalaan!'],
[16,'मछली को लाइसेंस मिला','machhli ko license mila',[['fish',0,0,80],['idcard',50,54,66]],'इब पानी मैं नाव चलावैगी!','Ib paani main naav chalaavaigi!'],
// after lesson 17: the bank app
[17,'भुगतान सफल','bhugtaan saphal',[['pay',0,0,84],['tick',56,56,60]],'हरा निशान मतलब पैसे पहुँच गए।','Hara nishaan matlab paise pahunch gaye.',1],
[17,'भुगतान विफल, फिर से करें','bhugtaan viphal, phir se karen',[['pay',0,0,84],['cross',56,56,60]],'पहलां शेष राशि देखो, फेर दोबारा।','Pahlaan shesh raashi dekho, pher dobaara.',1],
[17,'राशि ध्यान से भरें','raashi dhyaan se bharen',[['cash',0,0,84],['keypad',56,50,62]],'एक शून्य फालतू, तो दस गुणा पैसे!','Ek shoonya phaaltu, to das guna paise!',1],
[17,'पिन किसी को न बताएं','pin kisi ko na bataayen',[['keypad',0,0,84],['lock',56,56,60]],'बैंक आला भी पिन ना मांगता।','Bank aala bhi pin na maangta.',1],
[17,'शेर ने केला भेजा','sher ne kela bheja',[['lion',0,0,80],['send',50,54,66]],'भुगतान सफल! बंदर खुश।','Bhugtaan saphal! Bandar khush.'],
[17,'शेष राशि दो रुपये','shesh raashi do rupaye',[['passbook',0,0,84],['coin',56,56,60]],'आज चाय ना, बस पानी!','Aaj chaay na, bas paani!'],
// after lesson 18: warnings, packets, messages
[18,'ख़तरा, बिजली का खंभा','khatra, bijli ka khambha',[['bolt',0,0,84],['bulb',54,54,62]],'तार पै हाथ कदे ना लगाओ।','Taar pai haath kade na lagaao.',1],
[18,'दवा बच्चों से दूर रखें','dawa bachchon se door rakhen',[['medicine',0,0,80],['child',54,54,62]],'दवा ऊँची अलमारी मैं राखो।','Dawa oonchi almaari main raakho.',1],
[18,'ज़हर, खाना नहीं','zahar, khaana naheen',[['poison',10,0,96]],'चूहे की दवा रसोई तै दूर।','Choohe ki dawa rasoi tai door.',1],
[18,'शीशी पहले हिलाएं','sheeshi pahle hilaayen',[['shake',10,0,96]],'हिलाओ, फेर चम्मच तै पीओ।','Hilaao, pher chammach tai peeo.',1],
[18,'OTP किसी को न बताएं','OTP kisi ko na bataayen',[['otp',0,0,84],['lock',56,56,60]],'फ़ोन पै कोई ओ टी पी मांगै, तो फ़ोन काट दो।','Phone pai koi O T P maangai, to phone kaat do.',1],
[18,'सावधान, गधा गाड़ी चला रहा है','saavdhaan, gadha gaadi chala raha hai',[['warn',0,0,70],['car',40,50,76]],'सारी सड़क खाली हो गई!','Saari sadak khaali ho gayi!'],
// after lesson 19: longer lines
[19,'खाते में दो सौ रुपये जमा','khaate mein do sau rupaye jamaa',[['passbook',0,0,84],['cash',54,56,60]],'जमा मतलब पैसे आए।','Jamaa matlab paise aaye.',1],
[19,'टोल से बाएं, फिर पार्किंग','toll se baayen, phir parking',[['toll',0,0,80],['parking',54,54,62]],'गाड़ी खड़ी करो, थोड़ा आराम।','Gaadi khadi karo, thoda aaraam.',1],
[19,'चालान का भुगतान सफल','chaalaan ka bhugtaan saphal',[['challan',0,0,80],['tick',56,56,60]],'रसीद संभाल कै राखो।','Raseed sambhaal kai raakho.',1],
[19,'बिजली का बिल जमा करें','bijli ka bill jamaa karen',[['bulb',0,0,80],['bill',50,50,66]],'आखिरी तारीख तै पहलां भरो।','Aakhiri taareekh tai pahlaan bharo.',1],
[19,'भालू ने पिता का नाम लिखा शहद','bhaaloo ne pita ka naam likha shahad',[['bear',0,0,84],['signpen',50,56,62]],'फ़ॉर्म आला हँस-हँस कै लोटपोट!','Form aala hans-hans kai lotpot!'],
[19,'बंदर ने अस्पताल में केला बेचा','bandar ne aspataal mein kela becha',[['hospital',0,0,84],['banana',54,56,60]],'डॉक्टर नै दो ले लिए!','Doctor nai do le liye!'],
// after lesson 20: half letters and र joins again
[20,'स्कूल का रास्ता','school ka raasta',[['school',0,0,84],['path',54,54,62]],'सीधे चलो, फेर बाएं।','Seedhe chalo, pher baayen.',1],
[20,'ट्रेन स्टेशन पर है','train station par hai',[['train',0,0,84],['station',54,54,62]],'टिकट ले कै प्रवेश करो।','Tikat le kai pravesh karo.',1],
[20,'निकास इधर है','nikaas idhar hai',[['exit',10,0,96]],'बाहर जाणा हो, तो निकास देखो।','Baahar jaana ho, to nikaas dekho.',1],
[20,'स्टेशन पर शौचालय','station par shauchaalay',[['station',0,0,80],['toilet',54,54,62]],'पीले बोर्ड के धोरै, बाएं हाथ।','Peele board ke dhorai, baayen haath.',1],
[20,'शेर स्कूल गया','sher school gaya',[['lion',0,0,80],['school',50,50,70]],'मास्टर जी छुट्टी पै चले गए!','Maastar ji chhutti pai chale gaye!'],
[20,'गाय ने ट्रेन में सीट ली','gaay ne train mein seat li',[['cow',0,0,76],['seat',50,54,66]],'खिड़की आली, घास दिखणी चाहिए!','Khidki aali, ghaas dikhni chaahiye!'],
// after lesson 21: medicine labels, bill and seat
[21,'गोली का बिल लो','goli ka bill lo',[['pill',0,0,80],['bill',50,50,70]],'बिल हो तो दवा बदल सको सो।','Bill ho to dawa badal sako so.',1],
[21,'EXP देखो, फिर गोली लो','EXP dekho, phir goli lo',[['strip',0,0,90],['pill',56,56,60]],'तारीख निकल गई तो दवा ना खाओ।','Taareekh nikal gayi to dawa na khaao.',1],
[21,'MRP से ज़्यादा मत दो','MRP se zyaada mat do',[['mrp',0,0,84],['cash',54,56,60]],'MRP पै जो लिख्या, उसतै ज़्यादा ना।','MRP pai jo likhya, ustai zyaada na.',1],
[21,'बस में सीट नंबर बारह','bas mein seat nambar baarah',[['bus',0,0,80],['seat',54,54,62]],'टिकट पै अपणी सीट देखो।','Tikat pai apni seat dekho.',1],
[21,'मात्रा, एक चम्मच','maatra, ek chammach',[['spoon',10,0,96]],'ज़्यादा दवा ठीक ना, बस एक चम्मच।','Zyaada dawa theek na, bas ek chammach.',1],
[21,'भालू ने शहद का बिल मांगा','bhaaloo ne shahad ka bill maanga',[['bear',0,0,84],['bill',50,50,66]],'दुकान आला बोल्या: पहलां पैसे!','Dukaan aala bolya: pahlaan paise!'],
// after lesson 22: papers and road read without sound
[22,'कृपया पिता का नाम लिखें','kripya pita ka naam likhen',[['father',0,0,80],['signpen',50,54,66]],'साफ़ अक्षर, पूरा नाम।','Saaf akshar, poora naam.',1],
[22,'कृपया शौचालय साफ़ रखें','kripya shauchaalay saaf rakhen',[['toilet',10,0,96]],'सब खातर साफ़ जगह।','Sab khaatar saaf jagah.',1],
[22,'लाइसेंस, बीमा, चालान की रसीद','license, beema, chaalaan ki raseed',[['idcard',0,0,70],['challan',50,46,70]],'तीनों गाड़ी मैं राखो।','Teenon gaadi main raakho.',1],
[22,'प्रवेश बाएं, निकास दाएं','pravesh baayen, nikaas daayen',[['entry',0,0,64],['exit',56,56,64]],'भीतर बाएं तै, बाहर दाएं तै।','Bheetar baayen tai, baahar daayen tai.',1],
[22,'मकान नंबर दो में पिता जी','makaan nambar do mein pita ji',[['house',0,0,84],['father',54,54,62]],'चाय तैयार सै, आ जाओ!','Chaay taiyaar sai, aa jaao!'],
[22,'मछली ने पार्किंग में नाव खड़ी की','machhli ne parking mein naav khadi ki',[['fish',0,0,76],['parking',54,50,62]],'पुलिस बोली: यो तो पानी मैं लगाओ!','Police boli: yo to paani main lagaao!'],
];
