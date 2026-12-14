'use strict';
// Akshar: voice-first Hindi reading lessons. Everything runs on the device; nothing is sent anywhere.
{
const PIC={
banana:`<svg viewBox="0 0 120 120"><path d="M88 18c4-2 9 0 9 4l-3 6c6 30-8 66-50 74-12 2-22-2-24-8 0-3 3-4 7-4 30 0 52-24 54-62l-1-6c2-2 5-3 8-4z" fill="#ffd23f" stroke="#7a5a00" stroke-width="4" stroke-linejoin="round"/><path d="M84 34c2 32-16 58-48 64" fill="none" stroke="#e0a800" stroke-width="5" stroke-linecap="round"/><path d="M90 16l4-8" stroke="#6b4a1e" stroke-width="7" stroke-linecap="round"/></svg>`,
house:`<svg viewBox="0 0 120 120"><path d="M14 58 60 18l46 40" fill="#e5306f" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M24 54h72v50H24z" fill="#ffe7b0" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M50 104V76h20v28" fill="#1257b8" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><rect x="32" y="64" width="14" height="14" fill="#9fd8ff" stroke="#1d1a4d" stroke-width="4"/><rect x="74" y="64" width="14" height="14" fill="#9fd8ff" stroke="#1d1a4d" stroke-width="4"/><path d="M8 106h104" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
bus:`<svg viewBox="0 0 120 120"><rect x="10" y="26" width="100" height="62" rx="12" fill="#e8251a" stroke="#1d1a4d" stroke-width="5"/><path d="M10 66h100" stroke="#ffd23f" stroke-width="7"/><g fill="#9fd8ff" stroke="#1d1a4d" stroke-width="4"><rect x="18" y="34" width="18" height="20" rx="3"/><rect x="42" y="34" width="18" height="20" rx="3"/><rect x="66" y="34" width="18" height="20" rx="3"/><rect x="90" y="34" width="14" height="26" rx="3"/></g><g fill="#2b2b2b" stroke="#1d1a4d" stroke-width="4"><circle cx="32" cy="90" r="11"/><circle cx="88" cy="90" r="11"/></g><g fill="#bbb"><circle cx="32" cy="90" r="4"/><circle cx="88" cy="90" r="4"/></g><path d="M6 106h108" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
fish:`<svg viewBox="0 0 120 120"><path d="M92 60 112 40v40z" fill="#ff8a3d" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><ellipse cx="56" cy="60" rx="44" ry="28" fill="#2aa7c9" stroke="#1d1a4d" stroke-width="5"/><path d="M50 34c8 10 8 42 0 52" fill="none" stroke="#1d1a4d" stroke-width="4" stroke-linecap="round" opacity=".5"/><circle cx="32" cy="54" r="6" fill="#fff" stroke="#1d1a4d" stroke-width="3"/><circle cx="31" cy="54" r="2.6" fill="#1d1a4d"/><path d="M18 68q6 4 12 2" fill="none" stroke="#1d1a4d" stroke-width="3.5" stroke-linecap="round"/></svg>`
};
const STAR=`<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#fff4d6" stroke="#1d1a4d" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const STARON=STAR.replace('#fff4d6','#ffd23f');
const EAR=`<svg viewBox="0 0 24 24" fill="#fff"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const FACE=(happy)=>`<svg class="mascot" viewBox="0 0 120 120" aria-hidden="true"><g stroke="#1d1a4d" stroke-width="4"><path d="M60 4v14M60 102v14M4 60h14M102 60h14M20 20l10 10M90 90l10 10M20 100l10-10M90 30l10-10" stroke-linecap="round" stroke="#e5306f"/><circle cx="60" cy="60" r="38" fill="#ffd23f"/></g><circle cx="46" cy="54" r="5" fill="#1d1a4d"/><circle cx="74" cy="54" r="5" fill="#1d1a4d"/><circle cx="38" cy="68" r="6" fill="#ff8fa3" opacity=".7"/><circle cx="82" cy="68" r="6" fill="#ff8fa3" opacity=".7"/><path d="${happy?'M42 70q18 20 36 0z':'M44 72q16 10 32 0'}" fill="${happy?'#e5306f':'none'}" stroke="#1d1a4d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>`;

// New pictures for lesson 2
Object.assign(PIC,{
tea:`<svg viewBox="0 0 120 120"><path d="M50 30q-6-8 0-14M62 30q-6-8 0-14M74 30q-6-8 0-14" fill="none" stroke="#8a7a6a" stroke-width="4" stroke-linecap="round"/><path d="M34 38h52l-7 62H41z" fill="#dff3ff" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M37 52h46l-5 46H42z" fill="#c07a3a"/><path d="M40 70h40" stroke="#a5642c" stroke-width="3"/><path d="M14 106h92" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
lock:`<svg viewBox="0 0 120 120"><path d="M40 54V38a20 20 0 0 1 40 0v16" fill="none" stroke="#8a95a3" stroke-width="10"/><path d="M40 54V38a20 20 0 0 1 40 0v16" fill="none" stroke="#1d1a4d" stroke-width="3"/><rect x="26" y="52" width="68" height="54" rx="10" fill="#ffd23f" stroke="#1d1a4d" stroke-width="5"/><circle cx="60" cy="74" r="7" fill="#1d1a4d"/><path d="M60 78v14" stroke="#1d1a4d" stroke-width="6" stroke-linecap="round"/></svg>`,
garland:`<svg viewBox="0 0 120 120"><g stroke="#1d1a4d" stroke-width="2.5">${Array.from({length:16},(_,n)=>{const a=n/16*Math.PI*2;return `<circle cx="${(60+36*Math.sin(a)).toFixed(1)}" cy="${(52-34*Math.cos(a)).toFixed(1)}" r="9" fill="${n%2?'#ff8a1d':'#ffd23f'}"/>`}).join('')}<path d="M60 86v18" stroke-width="5"/><circle cx="60" cy="108" r="7" fill="#e5306f"/></g></svg>`,
car:`<svg viewBox="0 0 120 120"><path d="M14 74l8-22q4-10 14-10h46q10 0 15 10l9 22v16H14z" fill="#f4f4f4" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M30 56l5-9q2-3 6-3h16v12zM63 44h17q4 0 6 3l5 9H63z" fill="#9fd8ff" stroke="#1d1a4d" stroke-width="4" stroke-linejoin="round"/><rect x="16" y="68" width="10" height="6" rx="2" fill="#ffd23f"/><rect x="94" y="68" width="10" height="6" rx="2" fill="#e8251a"/><g fill="#2b2b2b" stroke="#1d1a4d" stroke-width="4"><circle cx="36" cy="90" r="11"/><circle cx="86" cy="90" r="11"/></g><g fill="#bbb"><circle cx="36" cy="90" r="4"/><circle cx="86" cy="90" r="4"/></g><path d="M6 106h108" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`
});

// New pictures for lesson 3 (money words). Drawn here, no outside images.
Object.assign(PIC,{
note:`<svg viewBox="0 0 120 120"><rect x="8" y="30" width="104" height="60" rx="6" fill="#b9e3a8" stroke="#1d1a4d" stroke-width="5"/><rect x="18" y="40" width="84" height="40" rx="4" fill="none" stroke="#4f8a3c" stroke-width="3"/><circle cx="76" cy="60" r="14" fill="#e6f5dc" stroke="#4f8a3c" stroke-width="3"/><path d="M30 50h16M30 50q14 0 14 7t-14 7l14 12M30 57h16" fill="none" stroke="#1d1a4d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M96 46v28" stroke="#4f8a3c" stroke-width="3"/></svg>`,
water:`<svg viewBox="0 0 120 120"><rect x="48" y="8" width="24" height="12" rx="3" fill="#1257b8" stroke="#1d1a4d" stroke-width="4"/><path d="M50 20h20v8q14 8 14 24v52q0 8-8 8H44q-8 0-8-8V52q0-16 14-24z" fill="#dff3ff" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M39 62h42v42q0 5-5 5H44q-5 0-5-5z" fill="#6cc4f0"/><rect x="36" y="54" width="48" height="18" fill="#fff" stroke="#1d1a4d" stroke-width="3"/><path d="M58 63q2-5 4 0a2 2 0 0 1-4 0z" fill="#1257b8"/></svg>`,
medicine:`<svg viewBox="0 0 120 120"><rect x="14" y="30" width="92" height="60" rx="12" fill="#e9eef5" stroke="#1d1a4d" stroke-width="5"/><g fill="#fff" stroke="#8a95a3" stroke-width="3">${[34,60,86].map(x=>`<circle cx="${x}" cy="48" r="9"/><circle cx="${x}" cy="72" r="9"/>`).join('')}</g><g fill="#e5306f"><circle cx="34" cy="48" r="6"/><circle cx="60" cy="72" r="6"/><circle cx="86" cy="48" r="6"/></g></svg>`,
food:`<svg viewBox="0 0 120 120"><ellipse cx="60" cy="70" rx="52" ry="30" fill="#d7dde6" stroke="#1d1a4d" stroke-width="5"/><ellipse cx="60" cy="66" rx="42" ry="22" fill="#eef1f5"/><circle cx="36" cy="62" r="11" fill="#ffd23f" stroke="#1d1a4d" stroke-width="3"/><circle cx="62" cy="56" r="11" fill="#e8251a" stroke="#1d1a4d" stroke-width="3" opacity=".85"/><ellipse cx="80" cy="74" rx="16" ry="9" fill="#fff" stroke="#1d1a4d" stroke-width="3"/><path d="M28 78q14 8 30 4" fill="#e0a45a" stroke="#1d1a4d" stroke-width="3"/><path d="M60 30q-6-8 0-14M72 30q-6-8 0-14" fill="none" stroke="#8a7a6a" stroke-width="4" stroke-linecap="round"/></svg>`,
idcard:`<svg viewBox="0 0 120 120"><rect x="8" y="26" width="104" height="68" rx="10" fill="#fffaf0" stroke="#1d1a4d" stroke-width="5"/><path d="M8 40h104" stroke="#ff8a1d" stroke-width="8"/><rect x="18" y="50" width="30" height="34" rx="4" fill="#9fd8ff" stroke="#1d1a4d" stroke-width="3"/><circle cx="33" cy="62" r="7" fill="#c07a3a"/><path d="M22 84q11-14 22 0" fill="#1257b8"/><path d="M58 56h42M58 68h34M58 80h24" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
price:`<svg viewBox="0 0 120 120"><path d="M14 46 46 14h52q8 0 8 8v52l-32 32q-6 6-12 0L14 58q-6-6 0-12z" fill="#ffd23f" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><circle cx="86" cy="34" r="7" fill="#fffaf0" stroke="#1d1a4d" stroke-width="4"/><path d="M46 52h22M46 52q20 0 20 9t-20 9l20 16M46 61h22" fill="none" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
passbook:`<svg viewBox="0 0 120 120"><rect x="22" y="10" width="76" height="100" rx="6" fill="#1257b8" stroke="#1d1a4d" stroke-width="5"/><path d="M34 10v100" stroke="#0c3d85" stroke-width="5"/><path d="M60 30 76 38H44z" fill="#ffd23f" stroke="#1d1a4d" stroke-width="3" stroke-linejoin="round"/><path d="M46 42v14M54 42v14M66 42v14M74 42v14M42 58h36" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/><rect x="44" y="70" width="40" height="22" rx="3" fill="#fffaf0" stroke="#1d1a4d" stroke-width="3"/><path d="M50 78h28M50 85h18" stroke="#1d1a4d" stroke-width="3" stroke-linecap="round"/></svg>`,
address:`<svg viewBox="0 0 120 120"><rect x="8" y="40" width="88" height="62" rx="6" fill="#fffaf0" stroke="#1d1a4d" stroke-width="5"/><path d="M8 44l44 30 44-30" fill="none" stroke="#1d1a4d" stroke-width="4" stroke-linejoin="round"/><path d="M22 88h30M22 96h20" stroke="#1d1a4d" stroke-width="3.5" stroke-linecap="round" opacity=".5"/><path d="M92 54q-16-20-16-32a16 16 0 0 1 32 0q0 12-16 32z" fill="#e8251a" stroke="#1d1a4d" stroke-width="4" stroke-linejoin="round"/><circle cx="92" cy="22" r="6" fill="#fff"/></svg>`
});

// Content: Hindi (Devanagari), learners in Haridwar, Haryanvi-flavoured voice. Each spoken line is [hindi, romanised fallback].
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(arr,keep,n)=>[keep,...shuffle(arr.filter(o=>o!==keep)).slice(0,n)];

// Lesson 1: four letters
const L=[
 {k:'क',st:'ka',w:'केला',wt:'kela',p:'banana'},
 {k:'घ',st:'gha',w:'घर',wt:'ghar',p:'house'},
 {k:'ब',st:'ba',w:'बस',wt:'bus',p:'bus'},
 {k:'म',st:'ma',w:'मछली',wt:'machhlee',p:'fish'}
];
const picOf=x=>({id:x.p,pic:x.p,label:x.w});
const l1Pic=(x,set=L)=>({t:'choose',head:{kind:'tile',text:x.k,tap:[[x.k,x.st]]},opts:()=>pickN(set,x,2).map(picOf),ok:x.p,
 prompt:[[x.k+' से के? सही फोटू पै हाथ लगाओ।',`${x.st} se ke? Sahi photu pai haath lagaao.`]],after:[[x.k+' से '+x.w+'!',`${x.st} se ${x.wt}!`]]});
const l1Find=(x,set=L)=>({t:'choose',head:{kind:'ear',tap:[[x.k,x.st]]},opts:()=>pickN(set,x,2).map(o=>({id:o.k,text:o.k,label:'अक्षर'})),ok:x.k,
 prompt:[[x.k+'... '+x.k+' कित सै? हाथ लगाओ।',`${x.st}... ${x.st} kit sai? Haath lagaao.`]],after:[['यो सै '+x.k+'!',`Yo sai ${x.st}!`]]});
const L1=[];
L.forEach(x=>{
 L1.push({t:'intro',learn:'letter',text:x.k,pic:x.p,cap:`<b>${x.k}</b> से ${x.w}`,tapA:[[x.k,x.st]],tapB:[[x.w,x.wt]],
  prompt:[['यो सै '+x.k+'।',`Yo sai ${x.st}.`],[x.k+' से '+x.w+'।',`${x.st} se ${x.wt}.`]]});
 L1.push(l1Pic(x));L1.push(l1Find(x));
});
L1.push({t:'choose',head:{kind:'sign',text:'बस',tap:[['ब... स... बस','ba... s... bus']]},opts:()=>pickN(L,L[2],2).map(picOf),ok:'bus',
 prompt:[['बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Board pai ke likhya sai? Photu pai haath lagaao.']],after:[['बस! थमनै बोर्ड पढ़ लिया!','Bus! Thamnai board padh liya!']]});

// Lesson 2: the aa matra (ा) and blending letters into words. कार is an English word, common on streets.
const SY=[{k:'का',st:'kaa'},{k:'मा',st:'maa'},{k:'बा',st:'baa'},{k:'क',st:'ka'},{k:'म',st:'ma'},{k:'ब',st:'ba'}];
const W=[
 {w:'चाय',wt:'chaay',p:'tea',parts:[['चा','chaa'],['य','ya']]},
 {w:'ताला',wt:'taala',p:'lock',parts:[['ता','taa'],['ला','laa']]},
 {w:'माला',wt:'maala',p:'garland',parts:[['मा','maa'],['ला','laa']]},
 {w:'कार',wt:'car',p:'car',parts:[['का','kaa'],['र','ra']]}
];
const wPic=x=>({id:x.p,pic:x.p,label:x.w});
const syFind=(s,set=SY)=>({t:'choose',head:{kind:'ear',tap:[[s.k,s.st]]},opts:()=>{const base=s.k[0],o=set.filter(y=>y!==s&&(y.k[0]===base||y.k.length===2));return [s,...shuffle(o).slice(0,2)].map(y=>({id:y.k,text:y.k,label:'अक्षर'}))},ok:s.k,
 prompt:[[s.k+'... '+s.k+' कित सै? हाथ लगाओ।',`${s.st}... ${s.st} kit sai? Haath lagaao.`]],after:[['यो सै '+s.k+'!',`Yo sai ${s.st}!`]]});
const wRead=(x,set=W)=>({t:'choose',head:{kind:'tile',wide:1,text:x.w,tap:[...x.parts,[x.w,x.wt]]},opts:()=>pickN(set,x,2).map(wPic),ok:x.p,
 prompt:[['के लिख्या सै? पढ़ कै सही फोटू पै हाथ लगाओ।','Ke likhya sai? Padh kai sahi photu pai haath lagaao.']],after:[[x.w+'!',x.wt+'!']]});
const L2=[
 {t:'matra',a:'क',r:'का',prompt:[['यो डंडा सै आ की मात्रा।','Yo danda sai aa ki maatra.'],['क मैं लगाओ तो बणै का।','Ka main lagaao to banai kaa.'],['क... का।','ka... kaa.']]},
 syFind(SY[0]),
 {t:'matra',a:'म',r:'मा',prompt:[['म मैं आ की मात्रा, बणै मा।','Ma main aa ki maatra, banai maa.'],['म... मा।','ma... maa.']]},
 syFind(SY[1]),syFind(SY[2])
];
W.forEach(x=>{
 L2.push({t:'build',learn:'word',x,prompt:[...x.parts.map(p=>[p[0]+'...',p[1]+'...']),[x.w+'!',x.wt+'!']]});
 L2.push(wRead(x));
});
const typeStep=(x,seq,hint,keys)=>({t:'type',x,seq,hint,keys,prompt:[[x.w+' लिखो।',x.wt+' likho.'],hint[0]]});
L2.push(typeStep(W[0],['च','ा','य'],[['च','cha'],['आ की मात्रा','aa ki maatra'],['य','ya']],['च','ा','य','क','ल','त']));
L2.push(typeStep(W[3],['क','ा','र'],[['क','ka'],['आ की मात्रा','aa ki maatra'],['र','ra']],['क','ा','र','म','ब','च']));
L2.push({t:'choose',head:{kind:'sign',stall:1,text:'चाय',tap:[['चा... य... चाय','chaa... ya... chaay']]},opts:()=>pickN(W,W[0],2).map(wPic),ok:'tea',
 prompt:[['ढाबे के बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Dhaabe ke board pai ke likhya sai? Photu pai haath lagaao.']],after:[['चाय! इब थम ढाबे का बोर्ड भी पढ़ सको सो!','Chaay! Ib tham dhaabe ka board bhi padh sako so!']]});

// Lesson 3 (curriculum week 3, money words): new letters न प द ख, then नाम दाम खाता पता,
// the words found on a passbook, a price tag and an address. Reuses lesson 1 and 2 step types.
const L3L=[
 {k:'न',st:'na',w:'नोट',wt:'note',p:'note'},
 {k:'प',st:'pa',w:'पानी',wt:'paani',p:'water'},
 {k:'द',st:'da',w:'दवा',wt:'dawa',p:'medicine'},
 {k:'ख',st:'kha',w:'खाना',wt:'khaana',p:'food'}
];
const SY3=[{k:'ना',st:'naa'},{k:'दा',st:'daa'},{k:'खा',st:'khaa'},{k:'न',st:'na'},{k:'द',st:'da'},{k:'ख',st:'kha'}];
const W3=[
 {w:'नाम',wt:'naam',p:'idcard',parts:[['ना','naa'],['म','ma']]},
 {w:'दाम',wt:'daam',p:'price',parts:[['दा','daa'],['म','ma']]},
 {w:'खाता',wt:'khaata',p:'passbook',parts:[['खा','khaa'],['ता','taa']]},
 {w:'पता',wt:'pata',p:'address',parts:[['प','pa'],['ता','taa']]}
];
const L3=[];
L3L.forEach(x=>L3.push({t:'intro',learn:'letter',text:x.k,pic:x.p,cap:`<b>${x.k}</b> से ${x.w}`,tapA:[[x.k,x.st]],tapB:[[x.w,x.wt]],
 prompt:[['यो सै '+x.k+'।',`Yo sai ${x.st}.`],[x.k+' से '+x.w+'।',`${x.st} se ${x.wt}.`]]}));
L3.push(l1Find(L3L[3],L3L),l1Find(L3L[2],L3L));
L3.push({t:'matra',a:'न',r:'ना',prompt:[['न मैं आ की मात्रा, बणै ना।','Na main aa ki maatra, banai naa.'],['न... ना।','na... naa.']]});
W3.forEach(x=>{
 L3.push({t:'build',learn:'word',x,prompt:[...x.parts.map(p=>[p[0]+'...',p[1]+'...']),[x.w+'!',x.wt+'!']]});
 L3.push(wRead(x,W3));
});
L3.push(typeStep(W3[0],['न','ा','म'],[['न','na'],['आ की मात्रा','aa ki maatra'],['म','ma']],['न','ा','म','द','ख','प']));
L3.push(typeStep(W3[2],['ख','ा','त','ा'],[['ख','kha'],['आ की मात्रा','aa ki maatra'],['त','ta'],['फेर आ की मात्रा','pher aa ki maatra']],['ख','ा','त','न','द','प']));
L3.push({t:'choose',head:{kind:'sign',bank:1,text:'खाता',tap:[['खा... ता... खाता','khaa... taa... khaata']]},opts:()=>pickN(W3,W3[2],2).map(wPic),ok:'passbook',
 prompt:[['बैंक की खिड़की पै के लिख्या सै? फोटू पै हाथ लगाओ।','Bank ki khidki pai ke likhya sai? Photu pai haath lagaao.']],after:[['खाता! इब थम बैंक मैं खाते आली खिड़की ढूंढ सको सो!','Khaata! Ib tham bank main khaate aali khidki dhoondh sako so!']]});

const LESSONS=[
 {steps:L1,icon:'क',pic:'banana',done:[['घणा बढ़िया! थमनै चार अक्षर सीख लिए!','Ghana badhiya! Thamnai chaar akshar seekh liye!']],
  practice:()=>shuffle([...L.map(x=>l1Pic(x)),...L.map(x=>l1Find(x))]).slice(0,6)},
 {steps:L2,icon:'का',pic:'tea',done:[['घणा बढ़िया! थमनै मात्रा जोड़ कै शब्द पढ़ लिए!','Ghana badhiya! Thamnai maatra jod kai shabd padh liye!']],
  practice:()=>shuffle([...W.map(x=>wRead(x)),...SY.slice(0,3).map(x=>syFind(x))]).slice(0,6)},
 {steps:L3,icon:'दा',pic:'price',done:[['घणा बढ़िया! थमनै पैसे के शब्द पढ़ लिए: नाम, दाम, खाता, पता!','Ghana badhiya! Thamnai paise ke shabd padh liye: naam, daam, khaata, pata!']],
  practice:()=>shuffle([...W3.map(x=>wRead(x,W3)),...SY3.slice(0,3).map(s=>syFind(s,SY3)),...L3L.map(x=>l1Pic(x,L3L))]).slice(0,6)}
];
LESSONS.forEach(l=>l.steps.push({t:'end'}));

const PRAISE=[['शाबाश!','Shaabaash!'],['घणा बढ़िया!','Ghana badhiya!'],['वाह भई, सही!','Waah bhai, sahi!'],['बिल्कुल ठीक!','Bilkul theek!']];

// ---- progress: saved on this phone only (localStorage 'akshar1'); nothing is sent anywhere ----
// at: step to resume in each lesson, max: furthest step reached (the forward arrow may go up to it),
// fin: lessons finished, day: learning streak, bk: 1 once a backup has been shown.
const NL=LESSONS.length;
const today=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()}; // local date as 20261213
const dayNo=n=>Math.round(Date.UTC(Math.floor(n/1e4),Math.floor(n/100)%100-1,n%100)/864e5);
let state={lesson:0,step:-1,stars:0},STEPS=L1,inPractice=false,pmax=0;
// Skip ahead: a learner who finds a lesson easy taps the next (locked) stop and gets a short check of
// 6 questions from the lesson they are on. At most 1 wrong first try marks that lesson done and opens
// the next; otherwise they go back to it, no scolding. So nobody skips letters they do not know yet.
let check=null; // {from,to,miss:Set of steps answered wrong first}
const CHECK_MAX_MISS=1;
const fresh=()=>({at:Array(NL).fill(0),max:Array(NL).fill(0),fin:Array(NL).fill(false),day:{last:0,streak:0,total:0},bk:0});
let mem=fresh();
const int=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi;
// Reads saved or restored progress defensively: anything odd is ignored, never trusted.
const clean=(s)=>{
 const m=fresh();let stars=0;
 if(!s||typeof s!=='object')return {m,stars};
 if(int(s.stars,0,1e6))stars=s.stars;
 const at=Array.isArray(s.at)?s.at:[s.at],mx=Array.isArray(s.max)?s.max:[];
 LESSONS.forEach((l,n)=>{const last=l.steps.length-1;
  if(Array.isArray(s.fin)&&s.fin[n]===true)m.fin[n]=true;
  if(int(at[n],1,last-1))m.at[n]=at[n];
  m.max[n]=m.fin[n]?last:Math.max(m.at[n],int(mx[n],0,last)?mx[n]:0);
 });
 const d=s.day;
 if(d&&int(d.last,20200101,29991231)&&int(d.streak,0,1e5)&&int(d.total,0,1e5))m.day={last:d.last,streak:d.streak,total:d.total};
 if(s.bk===1)m.bk=1;
 return {m,stars};
};
try{const c=clean(JSON.parse(localStorage.getItem('akshar1')||'null'));mem=c.m;state.stars=c.stars}catch(e){}
const store=()=>{try{localStorage.setItem('akshar1',JSON.stringify({v:2,stars:state.stars,at:mem.at,max:mem.max,fin:mem.fin,day:mem.day,bk:mem.bk}))}catch(e){}};
const save=()=>{
 if(!inPractice&&state.step>=0){const n=state.lesson,last=STEPS.length-1,end=state.step>=last;
  mem.max[n]=Math.max(mem.max[n],state.step);
  mem.at[n]=end?0:state.step;if(end)mem.fin[n]=true}
 store();
};
// A learning day counts once something is learned that day. Missing days just starts the count again, no scolding.
const markToday=()=>{const t=today(),d=mem.day;if(d.last===t)return;
 d.streak=d.last&&dayNo(t)-dayNo(d.last)===1?d.streak+1:1;d.total++;d.last=t;keepSafe()};
const streakNow=()=>{const d=mem.day;return d.last&&dayNo(today())-dayNo(d.last)<=1?d.streak:0};
const isOpen=n=>n===0||mem.fin[n-1]||mem.max[n]>0;
const learned=kind=>LESSONS.reduce((a,l,n)=>a+l.steps.filter((st,i)=>st.learn===kind&&(mem.fin[n]||i<mem.max[n])).length,0);
// Ask the browser to keep this site's data even when the phone runs low on space.
// Chrome and Safari decide silently; Firefox would show a permission box, so it is skipped there.
let askedKeep=false;
function keepSafe(){if(askedKeep||/Firefox\//.test(navigator.userAgent))return;askedKeep=true;
 try{navigator.storage?.persisted?.().then(p=>p||navigator.storage.persist()).catch(()=>{})}catch(e){}}

const $=id=>document.getElementById(id);
const stage=$('stage'),next=$('next'),back=$('back'),speakBtn=$('speak'),dots=$('dots');
let current=null,idle=null,done=false;

// ---- voice ----
let hiVoice=null,fallbackVoice=null;
const pickVoices=()=>{
 if(!('speechSynthesis' in window))return;
 const v=speechSynthesis.getVoices();
 hiVoice=v.find(x=>/^hi(-|_|$)/i.test(x.lang))||null;
 fallbackVoice=v.find(x=>/en[-_]IN/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null;
};
if('speechSynthesis' in window){pickVoices();speechSynthesis.addEventListener?.('voiceschanged',pickVoices)}
// A lone letter or syllable (क, घ, का, मा) is spoken on its own, slower and a bit longer,
// so the learner hears the full sound "ka", "gha", "kaa" and not a clipped "k".
// Many voices say a bare क as just "k", so for speech a bare consonant gets its vowel written
// out (क → कअ). That is heard as "ka" whether the voice reads it as one sound or letter by letter.
// A syllable with a matra (का) or a romanised one (ka) counts as a letter only next to "...", before
// से / se / मैं / main, after बणै / banai, or in a short line, since words like का, ka are also common grammar words.
const CONS=/^[\u0915-\u0939\u0958-\u095F]\u093C?$/;
const HI_SYL=new Set([...SY,...SY3].map(x=>x.k).concat([...W,...W3].flatMap(x=>x.parts.map(p=>p[0]))).filter(k=>!CONS.test(k)));
const ROMAN_LETTERS=new Set([...L,...L3L,...SY,...SY3].map(x=>x.st).concat([...W,...W3].flatMap(x=>x.parts.map(p=>p[1])),['cha','ya','ra','ta']));
const LETTER_NEXT=new Set(['से','मैं','se','main']),LETTER_PREV=new Set(['बणै','banai']);
const LETTER_RATE=.5,TALK_RATE=.82;
const strip=w=>w.replace(/[।!?.,…]+/g,'');
const chunks=(text,isHi)=>{
 const words=text.trim().split(/\s+/).filter(Boolean),out=[];let buf=[];
 const flush=()=>{const t=buf.join(' ').trim();if(t&&/\p{L}/u.test(t))out.push([t,TALK_RATE]);buf=[]};
 words.forEach((w,i)=>{
  const core=strip(w);
  const ctx=words.length<=3||/(\.\.\.|…)$/.test(w)||(i>0&&/(\.\.\.|…)$/.test(words[i-1]))||(i+1<words.length&&LETTER_NEXT.has(strip(words[i+1]).toLowerCase()))||(i>0&&LETTER_PREV.has(strip(words[i-1]).toLowerCase()));
  let say=null;
  if(isHi){
   if(CONS.test(core))say=core+'अ';
   else if(HI_SYL.has(core)&&ctx)say=core;
  }else if(ROMAN_LETTERS.has(core.toLowerCase())&&ctx){
   const r=core.toLowerCase();say=/[^a]a$/.test(r)?r+'h':r; // ka → kah, so English voices keep the vowel
  }
  if(say){flush();out.push([say,LETTER_RATE])}else buf.push(w);
 });
 flush();
 return out;
};
// Pauses are real timers, not punctuation: each piece is spoken, we wait for the voice to say it
// has finished (onend), then wait this long before the next piece. Tune here.
const LETTER_PAUSE_MS=800; // after a letter, e.g. "ka" ... "se kela"
const LINE_PAUSE_MS=300;   // between ordinary sentences
let sayRun=0;
const say=(parts)=>{
 // parts: array of [hindi, roman]
 if(!('speechSynthesis' in window))return;
 const run=++sayRun; // a newer say() stops this one, including its pending pauses
 speechSynthesis.cancel();
 speakBtn.classList.add('say');
 const queue=[];
 parts.forEach(([hi,ro])=>queue.push(...chunks(hiVoice?hi:ro,!!hiVoice)));
 const finish=()=>{if(run===sayRun)speakBtn.classList.remove('say')};
 const step=n=>{
  if(run!==sayRun)return;
  if(n>=queue.length)return finish();
  const [text,rate]=queue[n],isLetter=rate===LETTER_RATE;
  const u=new SpeechSynthesisUtterance(text);
  if(hiVoice){u.voice=hiVoice;u.lang=hiVoice.lang}else if(fallbackVoice){u.voice=fallbackVoice;u.lang=fallbackVoice.lang}
  u.rate=rate;u.pitch=1.05;
  let moved=false;
  // Some phones never fire onend, so a backup timer (generous estimate of the speaking time) moves on too.
  const backup=setTimeout(()=>go(),Math.max(1500,text.length*180/rate)+1000);
  const go=()=>{if(moved)return;moved=true;clearTimeout(backup);
   if(n+1>=queue.length)return finish();
   setTimeout(()=>step(n+1),isLetter?LETTER_PAUSE_MS:LINE_PAUSE_MS)};
  u.onend=u.onerror=go;
  speechSynthesis.speak(u);
 };
 step(0);
};

// ---- sound effects ----
let ac=null;
const tone=(notes,type='sine')=>{
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();
  notes.forEach(([f,t,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;const s=ac.currentTime+t;g.gain.setValueAtTime(0.0001,s);g.gain.exponentialRampToValueAtTime(.25,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.05)});
 }catch(e){}
};
const yay=()=>tone([[523,0,.18],[659,.1,.18],[784,.2,.3],[1047,.32,.45]],'triangle');
const oops=()=>tone([[330,0,.18],[262,.14,.25]],'sine');
const confetti=(n=40)=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const fx=$('fx'),c=['#e5306f','#1257b8','#1f9d55','#ffd23f','#fff'];
 // Built with DOM styles (not inline style attributes) so the strict Content-Security-Policy holds
 const frag=document.createDocumentFragment();
 for(let i=0;i<n;i++){const sp=document.createElement('span');sp.style.left=Math.random()*100+'%';sp.style.background=c[Math.floor(Math.random()*c.length)];sp.style.animationDelay=Math.random()*.5+'s';frag.appendChild(sp)}
 fx.replaceChildren(frag);
 setTimeout(()=>fx.replaceChildren(),2400);
};

// ---- rendering ----
const drawDots=()=>{const mx=maxReached();dots.innerHTML=state.step<0?'':STEPS.slice(0,-1).map((_,n)=>`<i class="${n===state.step?'now':n<=mx?'on':''}"></i>`).join('')};
const armIdle=()=>{clearTimeout(idle);if(!done&&current)idle=setTimeout(()=>{current.prompt&&say(current.prompt)},9000)};
const maxReached=()=>inPractice?pmax:mem.max[state.lesson];
// Timers belong to the screen that set them, so moving back or forward quickly never mixes screens up
let view=0;const later=(fn,ms)=>{const v=view;setTimeout(()=>{if(v===view)fn()},ms)};
let lead=null;const sayStep=p=>{const l=lead;lead=null;say(l?[...l,...p]:p)};

// ---- journey map (home) ----
const TICK=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1f9d55" stroke="#fff" stroke-width="2"/><path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SAND=`<svg viewBox="0 0 48 48" class="lock" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5h24M12 43h24M15 5c0 10 18 12 18 19S15 33 15 43M33 5c0 10-18 12-18 19s18 9 18 19"/><path d="M19 38c2-3 8-3 10 0z" fill="currentColor"/></svg>`;
const LOCK=`<svg viewBox="0 0 48 48" class="lock"><path d="M15 22v-6a9 9 0 0 1 18 0v6" fill="none" stroke="currentColor" stroke-width="5"/><rect x="9" y="21" width="30" height="22" rx="6" fill="currentColor"/><circle cx="24" cy="31" r="3.5" fill="var(--card)"/></svg>`;
const FLAME=`<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-5 3-6 0 2 1 3 2 3-1-3 0-6 1-9z" fill="#ff7a1a" stroke="#1d1a4d" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 13c1.5 1.5 2.5 2.5 2.5 4a2.5 2.5 0 0 1-5 0c0-1.5 1-2.5 2.5-4z" fill="#ffd23f"/></svg>`;
const SOON=3; // locked stops shown after the real lessons, so the learner sees the road ahead
const suggested=()=>{for(let n=0;n<NL;n++)if(isOpen(n)&&!mem.fin[n])return n;return -1};
const countsSay=()=>{
 const a=learned('letter'),w=learned('word'),st=streakNow(),out=[];
 if(a||w)out.push([`थमनै ${a?a+' अक्षर':''}${a&&w?' अर ':''}${w?w+' शब्द':''} सीख लिए सैं।`,`Thamnai ${a?a+' akshar':''}${a&&w?' ar ':''}${w?w+' shabd':''} seekh liye sain.`]);
 if(st>=2)out.push([`आज लगातार ${st} दिन हो गए। घणा बढ़िया!`,`Aaj lagaataar ${st} din ho gaye. Ghana badhiya!`]);
 else if(mem.day.total>=2)out.push([`थम ${mem.day.total} दिन तै सीख रहे सो।`,`Tham ${mem.day.total} din tai seekh rahe so.`]);
 return out;
};
const HOMESAY=()=>{
 const sg=suggested(),out=[['राम राम जी!','Raam raam ji!'],...countsSay()];
 if(sg<0)out.push(['सारे पाठ पूरे हो गए! पुराणे पाठ फेर खेलो, नये पाठ जल्दी आवैंगे।','Saare paath poore ho gaye! Puraane paath pher khelo, naye paath jaldi aavainge.']);
 else if(mem.at[sg])out.push(['जित छोड्या था, उड़ै तै आगे चालो। चमकते बटन पै हाथ लगाओ।','Jit chhodya tha, udai tai aage chaalo. Chamakte button pai haath lagaao.']);
 else if(sg>0)out.push(['नया पाठ तैयार सै, चमकते बटन पै हाथ लगाओ।','Naya paath taiyaar sai, chamakte button pai haath lagaao.']);
 else out.push(['शुरू करण खातर चमकते बटन पै हाथ लगाओ।','Shuru karan khaatar chamakte button pai haath lagaao.']);
 return out;
};
const startCheck=to=>{
 const from=to-1;state.lesson=from;inPractice=true;pmax=0;check={from,to,miss:new Set()};lead=null;
 if(!history.state?.akshar)try{history.pushState({akshar:1},'')}catch(e){}
 STEPS=[{t:'checkstart'},...LESSONS[from].practice(),{t:'checkend'}];
 go(0);
};
const openLesson=n=>{check=null;
 state.lesson=n;STEPS=LESSONS[n].steps;inPractice=false;
 if(!history.state?.akshar)try{history.pushState({akshar:1},'')}catch(e){} // phone's back button returns to the map
 if(mem.at[n])lead=[['चालो, उड़ै तै शुरू करां जित छोड्या था।','Chaalo, udai tai shuru karaan jit chhodya tha.']];
 else if(mem.fin[n])lead=[['यो पाठ फेर तै। आगे के तीर तै आगे भी जा सको सो।','Yo paath pher tai. Aage ke teer tai aage bhi ja sako so.']];
 go(mem.at[n]);
};
const renderMap=()=>{
 const sg=suggested(),st=streakNow();
 current={prompt:HOMESAY()};
 const stops=LESSONS.map((l,n)=>{
  const last=l.steps.length-1,fin=mem.fin[n],open=isOpen(n),now=n===sg;
  const pct=fin?100:Math.round(mem.max[n]/last*100);
  const cls=fin?'done':now?'now':open?'open':'locked';
  return `<li class="stop ${cls} ${n%2?'r':'l'}"><button class="node" data-n="${n}" aria-label="पाठ ${n+1}${fin?' पूरा':open?'':' बंद'}"><span class="letter">${l.icon}</span>${PIC[l.pic]}${fin?`<span class="badge">${TICK}</span>`:''}</button><span class="num" aria-hidden="true">${n+1}</span>${!fin&&open&&pct>0?`<span class="bar" aria-hidden="true"><i data-w="${pct}"></i></span>`:''}</li>`;
 }).concat(Array.from({length:SOON},(_,k)=>`<li class="stop locked soon ${(NL+k)%2?'r':'l'}"><button class="node" data-soon="1" aria-label="नया पाठ जल्दी आवैगा">${SAND}</button></li>`));
 const link=(i)=>`<li class="link ${i%2?'rl':'lr'}" aria-hidden="true"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M30 0C30 22 70 18 70 40"/></svg></li>`;
 stage.innerHTML=`<div class="map"><button class="stats" id="stats" aria-label="मेरी पढ़ाई">${FACE(true)}<span class="chip">${STARON}<b>${state.stars}</b></span>${st?`<span class="chip">${FLAME}<b>${st}</b></span>`:''}</button><ol class="path">${stops.map((h,i)=>(i?link(i-1):'')+h).join('')}</ol></div>`;
 stage.querySelectorAll('.bar i').forEach(i=>i.style.width=i.dataset.w+'%'); // set from script: the CSP forbids inline style attributes
 $('stats').onclick=()=>say(countsSay().length?countsSay():[['एक एक अक्षर सीखते चालो। हर दिन थोड़ा।','Ek ek akshar seekhte chaalo. Har din thoda.']]);
 stage.querySelectorAll('.node').forEach(b=>b.onclick=()=>{
  const n=b.dataset.soon?-1:+b.dataset.n;
  if(n<0){b.classList.remove('no2');void b.offsetWidth;b.classList.add('no2');say([['यो पाठ अभी बण रहा सै, जल्दी आवैगा। तब तक पुराणे पाठ फेर खेलो।','Yo paath abhi ban raha sai, jaldi aavaiga. Tab tak puraane paath pher khelo.']]);return}
  if(!isOpen(n)&&isOpen(n-1)){startCheck(n);return}
  if(!isOpen(n)){b.classList.remove('no2');void b.offsetWidth;b.classList.add('no2');oops();say([['यो पाठ अभी बंद सै। पहलां चमकता पाठ पूरा करो।','Yo paath abhi band sai. Pahlaan chamakta paath poora karo.']]);return}
  openLesson(n);
 });
 // Bring today's stop (or the last finished one) to the middle of the screen, scrolling only up and down
 const target=stage.querySelector('.stop.now')||[...stage.querySelectorAll('.stop.done')].pop(),box=stage.parentElement;
 if(target){const r=target.getBoundingClientRect(),b=box.getBoundingClientRect();box.scrollTop+=r.top-b.top-(box.clientHeight-r.height)/2}
};
const optHTML=o=>`<button class="choice" data-k="${o.id}" aria-label="${o.label}">${o.pic?PIC[o.pic]:`<span class="letter${o.text.length>1?' sm':''}">${o.text}</span>`}</button>`;

const render=()=>{
 view++;drawDots();done=false;next.classList.remove('show');showInstall(state.step<0);
 document.body.classList.toggle('home',state.step<0);
 back.classList.toggle('show',state.step>0&&!check);
 if(state.step<0){renderMap();armIdle();return}
 const S=STEPS[state.step];
 if(S.t==='intro'){
  current={prompt:S.prompt};
  stage.innerHTML=`<div class="pair"><button class="big letter" id="tapA" aria-label="${S.text}">${S.text}</button><button class="big pic" id="tapB" aria-label="फोटू">${PIC[S.pic]}</button></div><div class="word" aria-hidden="true">${S.cap}</div>`;
  $('tapA').onclick=()=>say(S.tapA);$('tapB').onclick=()=>say(S.tapB);
  sayStep(S.prompt);later(()=>{done=true;next.classList.add('show')},1800);
 }
 else if(S.t==='matra'){
  current={prompt:S.prompt};
  stage.innerHTML=`<div class="eq"><button class="big letter" id="tapA" aria-label="${S.a}">${S.a}</button><span>+</span><button class="big letter matra" id="tapM" aria-label="आ की मात्रा"><span>ा</span></button><span>=</span><button class="big letter wide hot" id="tapR" aria-label="${S.r}">${S.r}</button></div>`;
  $('tapA').onclick=()=>say([[S.a,S.a]]);$('tapM').onclick=()=>say([['आ की मात्रा','aa ki maatra']]);$('tapR').onclick=()=>say([[S.r,S.r]]);
  sayStep(S.prompt);later(()=>{done=true;next.classList.add('show')},2200);
 }
 else if(S.t==='build'){
  const x=S.x;current={prompt:S.prompt};
  stage.innerHTML=`<div class="eq">${x.parts.map((p,n)=>`<button class="big letter part" data-n="${n}" aria-label="${p[0]}">${p[0]}</button>`).join('<span>+</span>')}</div><div class="pair"><button class="big letter wide" id="tapW" aria-label="${x.w}">${x.w}</button><button class="big pic" id="tapP" aria-label="फोटू">${PIC[x.p]}</button></div>`;
  stage.querySelectorAll('.part').forEach(b=>b.onclick=()=>say([x.parts[+b.dataset.n]]));
  $('tapW').onclick=$('tapP').onclick=()=>say([...x.parts,[x.w,x.wt]]);
  sayStep(S.prompt);later(()=>{done=true;next.classList.add('show')},2400);
 }
 else if(S.t==='choose'){
  current={prompt:S.prompt,ok:S.ok,after:S.after};const h=S.head;
  const head=h.kind==='ear'?`<div class="prompt"><button class="ear" id="tapH" aria-label="सुनिए">${EAR}</button></div>`
   :h.kind==='sign'?`<div class="signwrap"><button class="sign${h.stall?' stall':''}${h.bank?' bank':''}" id="tapH" aria-label="बोर्ड">${h.text}</button></div>`
   :`<div class="prompt"><button class="big letter${h.wide?' wide':''}" id="tapH" aria-label="${h.text}">${h.text}</button></div>`;
  stage.innerHTML=head+`<div class="choices">${shuffle(S.opts()).map(optHTML).join('')}</div>`;
  $('tapH').onclick=()=>say(h.tap);
  sayStep(S.prompt);
 }
 else if(S.t==='type'){
  const x=S.x,seq=S.seq;let pos=0,miss=0;
  current={prompt:S.prompt,after:[[x.w+'!',x.wt+'!']]};
  stage.innerHTML=`<div class="pair"><button class="big pic" id="tapP" aria-label="फोटू">${PIC[x.p]}</button><div class="big letter wide typed" id="typed" aria-live="polite"></div></div><div class="keys">${shuffle(S.keys.slice()).map(k=>`<button class="key letter" data-k="${k}" aria-label="${k}">${k==='ा'?'◌ा':k}</button>`).join('')}</div>`;
  $('tapP').onclick=()=>say(S.prompt);
  const typed=$('typed');
  stage.querySelectorAll('.key').forEach(b=>b.onclick=()=>{
   if(done)return;armIdle();
   if(b.dataset.k===seq[pos]){pos++;miss=0;typed.textContent=seq.slice(0,pos).join('');stage.querySelectorAll('.key').forEach(k=>k.classList.remove('hint'));tone([[660,0,.12]],'triangle');
    if(pos===seq.length)win(typed);else say([[typed.textContent,S.hint[pos-1][1]],S.hint[pos]]);}
   else{miss++;oops();b.classList.remove('no2');void b.offsetWidth;b.classList.add('no2');say([['ना जी, यो कोन्या।','Na ji, yo konya.'],S.hint[pos]]);
    if(miss>=2)stage.querySelector(`.key[data-k="${seq[pos]}"]`)?.classList.add('hint');}
  });
  sayStep(S.prompt);
 }
 else if(S.t==='checkstart'){
  const a=LESSONS[check.from],b=LESSONS[check.to],q=STEPS.length-2;
  current={prompt:[['यो पाठ आसान लाग्या? कोई बात ना!','Yo paath aasaan laagya? Koi baat na!'],[`${q} सवाल का जवाब दो। सही हो गए तो अगला पाठ खुल जावैगा।`,`${q} sawaal ka jawaab do. Sahi ho gaye to agla paath khul jaavaiga.`],['शुरू करण खातर हरे तीर पै हाथ लगाओ।','Shuru karan khaatar hare teer pai haath lagaao.']]};
  stage.innerHTML=`<div class="start">${FACE(true)}<div class="eq nowrap"><span class="big letter">${a.icon}</span><span aria-hidden="true">→</span><span class="big letter hot">${b.icon}</span></div><div class="qs" aria-hidden="true">${Array.from({length:q},()=>'<i></i>').join('')}</div></div>`;
  sayStep(current.prompt);later(()=>{done=true;next.classList.add('show')},1500);
 }
 else if(S.t==='checkend'){
  const pass=check.miss.size<=CHECK_MAX_MISS,{from,to}=check,last=LESSONS[from].steps.length-1;
  if(pass){mem.fin[from]=true;mem.max[from]=last;mem.at[from]=0;store()}
  current={prompt:pass?[['घणा बढ़िया! थमनै यो पाठ पहलां तै आवै सै।','Ghana badhiya! Thamnai yo paath pahlaan tai aavai sai.'],['अगला पाठ खुल गया। चमकते बटन पै हाथ लगाओ।','Agla paath khul gaya. Chamakte button pai haath lagaao.']]
   :[['कोई बात ना। इस पाठ नै थोड़ा और खेल ल्यो, फेर आगे चालांगे।','Koi baat na. Is paath nai thoda aur khel lyo, pher aage chaalaange.'],['चमकते बटन पै हाथ लगाओ।','Chamakte button pai haath lagaao.']]};
  const goTo=pass?to:from,L=LESSONS[goTo];
  stage.innerHTML=`<div class="start">${FACE(pass)}<div class="pair"><button id="goL" class="node now" aria-label="पाठ ${goTo+1}"><span class="letter">${L.icon}</span>${PIC[L.pic]}</button><button id="again" class="icon" aria-label="घर"><svg viewBox="0 0 24 24" fill="none" stroke="#1d1a4d" stroke-width="2.6" stroke-linejoin="round"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg></button></div></div>`;
  $('goL').onclick=()=>openLesson(goTo);
  $('again').onclick=()=>$('home').click();
  check=null; // stays in practice mode until the learner leaves this screen
  say(current.prompt);if(pass){confetti(70);yay()}done=true;
 }
 else if(S.t==='end'){
  const Ls=LESSONS[state.lesson];
  current={prompt:[inPractice?['घणा बढ़िया! एक और राउंड?','Ghana badhiya! Ek aur round?']:Ls.done[0],['और खेलणा हो तो तारे आला बटन दबाओ।','Aur khelna ho to taare aala button dabaao.']]};
  stage.innerHTML=`<div class="start">${FACE(true)}<div class="stars" aria-label="तारे">${Array.from({length:Math.min(state.stars,24)},()=>STARON).join('')}</div><div class="pair"><button id="more" class="ear" aria-label="एक और राउंड"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffd23f" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></button><button id="again" class="icon" aria-label="घर"><svg viewBox="0 0 24 24" fill="none" stroke="#1d1a4d" stroke-width="2.6" stroke-linejoin="round"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg></button></div></div>`;
  $('more').onclick=()=>{STEPS=[...Ls.practice(),{t:'end'}];inPractice=true;pmax=0;go(0)};
  $('again').onclick=()=>$('home').click();
  say(current.prompt);confetti(70);yay();done=true;
 }
 stage.querySelectorAll('.choice').forEach(b=>b.onclick=()=>pick(b));
 if(state.step<maxReached())next.classList.add('show'); // already seen: the forward arrow may skip ahead
 armIdle();
};

const win=(el)=>{
 done=true;clearTimeout(idle);
 el.classList.add('yes');
 stage.querySelectorAll('.choice').forEach(c=>{if(c!==el)c.style.opacity=.3});
 state.stars++;markToday();save();
 el.insertAdjacentHTML('beforeend',`<span class="cheer">${STARON.replace('<svg','<svg width="48" height="48"')}</span>`);
 const p=PRAISE[Math.floor(Math.random()*PRAISE.length)];
 yay();confetti();say([p,...current.after]);
 next.classList.add('show');
};
const pick=(b)=>{
 if(done)return;
 armIdle();
 if(check&&b.dataset.k!==current.ok)check.miss.add(state.step);
 if(b.dataset.k===current.ok)win(b);
 else{
  b.classList.add('no');oops();
  say([['कोई बात ना, फेर कोशिश करो।','Koi baat na, pher koshish karo.'],...current.prompt.slice(-1)]);
 }
};

const go=(n)=>{state.step=n;if(inPractice)pmax=Math.max(pmax,n);if(n>0&&!inPractice)markToday();save();render();stage.querySelector('button')?.focus({preventScroll:true})};
next.onclick=()=>{if(state.step<STEPS.length-1)go(state.step+1)};
back.onclick=()=>{if(state.step>0){lead=null;go(state.step-1)}};
speakBtn.onclick=()=>{if(current?.prompt){say(current.prompt);armIdle()}};
const goHome=()=>{inPractice=false;check=null;lead=null;try{speechSynthesis.cancel()}catch(e){}clearTimeout(idle);go(-1)};
// Home button and the phone's own back button both lead to the journey map (progress is already saved)
$('home').onclick=()=>{if(history.state?.akshar)history.back();else goHome()};
window.addEventListener('popstate',()=>{if(closeBackup()||closeHelp())return;if(state.step>=0)goHome()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeHelp();closeBackup()}
 if(e.key==='ArrowRight'&&next.classList.contains('show'))next.click();
 if(e.key==='ArrowLeft'&&back.classList.contains('show'))back.click()});

// ---- add to home screen (install) ----
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(isIOS)document.documentElement.classList.add('ios');
const installBtn=$('install'),help=$('help');
let deferredPrompt=null,onHome=false;
const INSTALL_SAY=[['इसनै फोन पै लगा ल्यो। फेर बिना नेट के भी चालैगा।','Isnai phone pai laga lyo. Pher bina net ke bhi chaalaiga.']];
const HELP_SAY=isIOS
 ?[['इसनै फोन पै लगाण खातर, नीचे तीर आले बटन पै हाथ लगाओ।','Isnai phone pai lagaan khaatar, neeche teer aale button pai haath lagaao.'],['फेर, होम स्क्रीन पै जोड़ो, दबाओ। फेर, ऐड, दबाओ।','Pher, home screen pai jodo, dabaao. Pher, add, dabaao.']]
 :[['इसनै फोन पै लगाण खातर, ऊपर तीन बिंदी आले बटन पै हाथ लगाओ।','Isnai phone pai lagaan khaatar, oopar teen bindi aale button pai haath lagaao.'],['फेर, होम स्क्रीन पै जोड़ो, या, इंस्टॉल, दबाओ।','Pher, home screen pai jodo, ya, install, dabaao.']];
const showInstall=(home)=>{onHome=home;installBtn.classList.toggle('show',home&&!isStandalone());showBackup(home);if(home)applyUpdateIfSafe()};
const openHelp=()=>{help.classList.add('open');$('helpClose').focus();say(HELP_SAY)};
const closeHelp=()=>{if(!help.classList.contains('open'))return false;help.classList.remove('open');try{speechSynthesis.cancel()}catch(e){}installBtn.focus({preventScroll:true});applyUpdateIfSafe();return true};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;showInstall(onHome)});
installBtn.onclick=async()=>{
 if(deferredPrompt){const p=deferredPrompt;deferredPrompt=null;say(INSTALL_SAY);try{await p.prompt();await p.userChoice}catch(e){}}
 else openHelp();
};
$('helpSay').onclick=()=>say(HELP_SAY);
$('helpClose').onclick=closeHelp;
help.addEventListener('click',e=>{if(e.target===help)closeHelp()});
window.addEventListener('appinstalled',()=>{deferredPrompt=null;closeHelp();showInstall(onHome);keepSafe();
 say([['घणा बढ़िया! इब फोन पै अक्षर का बटन आ गया। यो बिना नेट के भी चालैगा।','Ghana badhiya! Ib phone pai akshar ka button aa gaya. Yo bina net ke bhi chaalaiga.']])});
if(isStandalone())keepSafe();

// ---- backup to a new phone, with no account ----
// The whole progress fits in a short link: #r=... after the app's address. The part after # never
// leaves the phone when the link is opened (browsers do not send it to the server), so nothing is
// uploaded anywhere. The old phone shows it as a QR code (the new phone's camera opens it), or shares
// it, for example to the learner's own WhatsApp. Opening the link merges it with what is already on
// the phone, keeping the furthest progress of each, so a restore can never lose anything.
const bkBtn=$('backupBtn'),bkSheet=$('backup');
const packProgress=()=>['2',state.stars,mem.at.join('-'),mem.max.join('-'),mem.fin.reduce((a,f,n)=>a|(f?1<<n:0),0),mem.day.last,mem.day.streak,mem.day.total].join('.');
const backupLink=()=>location.origin+location.pathname+'#r='+packProgress();
const unpack=(txt)=>{
 if(!/^[0-9.\-]{1,200}$/.test(txt))return null;
 const f=txt.split('.');if(f[0]!=='2'||f.length!==8)return null;
 const nums=t=>t.split('-').map(Number),fb=Number(f[4]);
 return clean({stars:Number(f[1]),at:nums(f[2]),max:nums(f[3]),fin:LESSONS.map((_,n)=>(fb>>n&1)===1),day:{last:Number(f[5]),streak:Number(f[6]),total:Number(f[7])}});
};
const restoreFromLink=()=>{
 const h=location.hash;if(!h.startsWith('#r='))return;
 try{history.replaceState(null,'',location.pathname+location.search)}catch(e){} // tidy the address
 const got=unpack(h.slice(3));if(!got)return;
 const o=got.m;
 LESSONS.forEach((_,n)=>{
  if(o.max[n]>mem.max[n]){mem.max[n]=o.max[n];mem.at[n]=o.at[n]}
  mem.fin[n]=mem.fin[n]||o.fin[n];if(mem.fin[n])mem.max[n]=LESSONS[n].steps.length-1;
 });
 state.stars=Math.max(state.stars,got.stars);
 const a=mem.day,b=o.day;
 mem.day={last:Math.max(a.last,b.last),streak:a.last===b.last?Math.max(a.streak,b.streak):(a.last>b.last?a:b).streak,total:Math.max(a.total,b.total)};
 mem.bk=1;store();keepSafe();
 restored=true;
};
let restored=false;
const BK_SAY=[['नया फोन ल्यो तो, उसके कैमरे तै इस चौकोर की फोटू खींचो, अर जो लिंक आवै उसनै खोलो।','Naya phone lyo to, uske camere tai is chaukor ki photu kheencho, ar jo link aavai usnai kholo.'],['थारी सारी पढ़ाई नये फोन मैं आ जावैगी।','Thaari saari padhaai naye phone main aa jaavaigi.'],['या फेर, भेजण आले बटन तै इसनै अपणे WhatsApp पै भेज ल्यो।','Ya pher, bhejan aale button tai isnai apne WhatsApp pai bhej lyo.']];
function showBackup(home){bkBtn.classList.toggle('show',home&&state.stars>0);bkBtn.classList.toggle('nudge',home&&!mem.bk&&mem.fin.some(Boolean))}
const openBackup=()=>{
 const link=backupLink();
 $('qr').innerHTML=self.AksharQR?.svg(link)||'';
 bkSheet.classList.add('open');$('bkClose').focus();
 mem.bk=1;store();showBackup(true);
 say(BK_SAY);
};
function closeBackup(){if(!bkSheet.classList.contains('open'))return false;bkSheet.classList.remove('open');try{speechSynthesis.cancel()}catch(e){}bkBtn.focus({preventScroll:true});applyUpdateIfSafe();return true}
bkBtn.onclick=openBackup;
$('bkSay').onclick=()=>say(BK_SAY);
$('bkClose').onclick=closeBackup;
bkSheet.addEventListener('click',e=>{if(e.target===bkSheet)closeBackup()});
$('bkShare').onclick=async()=>{
 const url=backupLink();
 if(navigator.share){try{await navigator.share({title:'अक्षर – मेरी पढ़ाई',url});return}catch(e){if(e&&e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(url);say([['लिंक कॉपी हो गया। इसनै WhatsApp पै चिपका कै भेज ल्यो।','Link copy ho gaya. Isnai WhatsApp pai chipka kai bhej lyo.']])}catch(e){}
};

// ---- offline: service worker with a safe update ----
// A new version downloads quietly in the background. It is switched on only while the
// learner is on the home screen, never in the middle of a lesson (progress is saved first).
let waitingWorker=null,updating=false;
function applyUpdateIfSafe(){
 if(waitingWorker&&onHome&&!help.classList.contains('open')&&!bkSheet.classList.contains('open')&&!updating){updating=true;save();waitingWorker.postMessage({type:'SKIP_WAITING'});waitingWorker=null}
}
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updating)location.reload()});
 window.addEventListener('load',()=>{
  navigator.serviceWorker.register('sw.js').then(reg=>{
   const offer=()=>{if(reg.waiting&&navigator.serviceWorker.controller){waitingWorker=reg.waiting;applyUpdateIfSafe()}};
   offer();
   reg.addEventListener('updatefound',()=>{const w=reg.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed')offer()})});
   let lastCheck=Date.now();
   document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&navigator.onLine&&Date.now()-lastCheck>36e5){lastCheck=Date.now();reg.update().catch(()=>{})}});
  }).catch(()=>{});
 });
}

restoreFromLink();
render();
if(restored){confetti(70);current={prompt:[['थारी पुराणी पढ़ाई आ गई! चालो आगे सीखां।','Thaari puraani padhaai aa gayi! Chaalo aage seekhaan.'],...current.prompt]};armIdle()}
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#r=')){restoreFromLink();if(restored&&state.step<0)render()}});
}
