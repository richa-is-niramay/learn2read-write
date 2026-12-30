'use strict';
// Akshar: voice-first Hindi reading lessons. Everything runs on the device and works offline.
// Only if a learner agrees, their name, progress and learning events are also copied quietly to a
// private store, so progress is never lost and the teacher can see where lessons need to improve.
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
// Long words (6 or more letters that take up width, such as अस्पताल, धर्मशाला) get a smaller font so they fit small phones.
const isLong=w=>w.replace(/[\u0900-\u0903\u093C\u0941-\u0948\u094D]/g,'').length>=6;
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

// Pictures for lessons 4 to 6. Drawn here, no outside images.
Object.assign(PIC,{
jug:`<svg viewBox="0 0 120 120"><path d="M38 22h40l-4 10q16 10 16 34v30q0 10-10 10H40q-10 0-10-10V58q0-18 12-26z" fill="#c9d6e3" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M86 48q20 2 18 22t-16 20" fill="none" stroke="#1d1a4d" stroke-width="6" stroke-linecap="round"/><path d="M34 62h52v30q0 8-8 8H42q-8 0-8-8z" fill="#6cc4f0"/><path d="M36 22q-8-2-10 4" fill="none" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
hand:`<svg viewBox="0 0 120 120"><g fill="#e0a878" stroke="#1d1a4d" stroke-width="4.5" stroke-linejoin="round"><rect x="36" y="20" width="12" height="46" rx="6"/><rect x="50" y="12" width="12" height="52" rx="6"/><rect x="64" y="16" width="12" height="50" rx="6"/><rect x="78" y="26" width="11" height="42" rx="5.5"/><path d="M34 58h56v18q0 30-28 34-26-2-30-24L20 66q-4-8 4-10 6-1 10 6z"/></g></svg>`,
cow:`<svg viewBox="0 0 120 120"><g stroke="#1d1a4d" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"><path d="M28 86v20M44 88v18M78 88v18M92 86v20" /><path d="M22 52q0-10 12-10h50q14 0 14 14v20q0 12-14 12H36q-14 0-14-12z" fill="#fff"/><path d="M98 52q8 4 6 12" fill="none"/><path d="M8 40q-2-12 8-14l6 4M34 40q2-12-8-14" fill="#f4e3c2"/><path d="M8 44q0-8 6-10h14q6 2 6 10l-2 22q-1 8-10 8h-2q-9 0-10-8z" fill="#fff"/><ellipse cx="21" cy="68" rx="10" ry="7" fill="#ffb0c0"/></g><circle cx="16" cy="50" r="3" fill="#1d1a4d"/><circle cx="26" cy="50" r="3" fill="#1d1a4d"/><path d="M52 44q10 8 2 18-8 4-12-6zM74 66q12-4 14 10-8 8-16 0z" fill="#6b4a1e"/></svg>`,
vote:`<svg viewBox="0 0 120 120"><path d="M46 10h34v40H46z" fill="#fff" stroke="#1d1a4d" stroke-width="4.5" stroke-linejoin="round"/><path d="M54 30l7 7 12-14" fill="none" stroke="#1f9d55" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="16" y="46" width="88" height="62" rx="6" fill="#1257b8" stroke="#1d1a4d" stroke-width="5"/><path d="M38 52h44" stroke="#1d1a4d" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="80" r="14" fill="#ff8a1d" stroke="#fff" stroke-width="4"/><path d="M60 72v16" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`,
deposit:`<svg viewBox="0 0 120 120"><rect x="14" y="58" width="92" height="50" rx="8" fill="#0f6e4a" stroke="#1d1a4d" stroke-width="5"/><path d="M40 66h40" stroke="#1d1a4d" stroke-width="7" stroke-linecap="round"/><rect x="40" y="12" width="40" height="22" rx="3" fill="#b9e3a8" stroke="#1d1a4d" stroke-width="4"/><path d="M60 38v20M50 48l10 10 10-10" fill="none" stroke="#1f9d55" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 38v20M50 48l10 10 10-10" fill="none" stroke="#1d1a4d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="88" r="10" fill="#ffd23f" stroke="#1d1a4d" stroke-width="3.5"/></svg>`,
calendar:`<svg viewBox="0 0 120 120"><rect x="14" y="20" width="92" height="88" rx="8" fill="#fffaf0" stroke="#1d1a4d" stroke-width="5"/><path d="M14 28q0-8 8-8h76q8 0 8 8v14H14z" fill="#e8251a" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M36 12v16M84 12v16" stroke="#1d1a4d" stroke-width="6" stroke-linecap="round"/><g fill="#c9d6e3">${[0,1,2,3].flatMap(r=>[0,1,2,3].map(c=>`<rect x="${24+c*20}" y="${50+r*14}" width="12" height="8" rx="2"/>`)).join('')}</g><circle cx="70" cy="68" r="11" fill="none" stroke="#1f9d55" stroke-width="5"/></svg>`,
uturn:`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="#1257b8" stroke="#1d1a4d" stroke-width="5"/><circle cx="60" cy="60" r="43" fill="none" stroke="#fff" stroke-width="4"/><path d="M78 92V52q0-20-18-20T42 52v18" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M28 64l14 18 14-18z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`,
music:`<svg viewBox="0 0 120 120"><g stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"><path d="M44 86V28l52-12v58" fill="none" stroke-width="7"/><path d="M44 28l52-12v14l-52 12z" fill="#1d1a4d"/><ellipse cx="32" cy="88" rx="14" ry="11" fill="#e5306f"/><ellipse cx="84" cy="76" rx="14" ry="11" fill="#e5306f"/></g></svg>`,
atm:`<svg viewBox="0 0 120 120"><rect x="20" y="8" width="80" height="104" rx="8" fill="#c9d6e3" stroke="#1d1a4d" stroke-width="5"/><rect x="30" y="18" width="60" height="22" rx="3" fill="#1257b8" stroke="#1d1a4d" stroke-width="3"/><text x="60" y="35" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="sans-serif">ATM</text><g fill="#fffaf0" stroke="#1d1a4d" stroke-width="2.5">${[0,1,2].flatMap(r=>[0,1,2].map(c=>`<rect x="${34+c*12}" y="${48+r*10}" width="9" height="7" rx="1.5"/>`)).join('')}</g><rect x="74" y="50" width="12" height="26" rx="2" fill="#1d1a4d"/><path d="M34 86h52" stroke="#1d1a4d" stroke-width="6" stroke-linecap="round"/><rect x="40" y="88" width="40" height="20" rx="2" fill="#b9e3a8" stroke="#1d1a4d" stroke-width="3.5"/></svg>`,
tomato:`<svg viewBox="0 0 120 120"><circle cx="60" cy="68" r="42" fill="#e8251a" stroke="#1d1a4d" stroke-width="5"/><path d="M60 30l-8-12 8 6 8-6-8 12 16-4-12 10 14 6-18-2-6 14-6-14-18 2 14-6-12-10z" fill="#1f9d55" stroke="#1d1a4d" stroke-width="3" stroke-linejoin="round"/><path d="M38 58q4-12 14-14" fill="none" stroke="#ff9a8a" stroke-width="6" stroke-linecap="round"/></svg>`,
box:`<svg viewBox="0 0 120 120"><g stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"><path d="M14 40 60 22l46 18-46 18z" fill="#e8b86a"/><path d="M14 40v48l46 20V58z" fill="#c98a3a"/><path d="M106 40v48l-46 20V58z" fill="#dba25a"/></g><path d="M37 31l46 18v14" fill="none" stroke="#fffaf0" stroke-width="6"/></svg>`,
bill:`<svg viewBox="0 0 120 120"><path d="M26 8h68v100l-8-6-8 6-8-6-8 6-8-6-8 6-8-6-8 6-4-3z" fill="#fffaf0" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M38 26h44M38 40h30M38 52h36M38 64h26" stroke="#8a95a3" stroke-width="5" stroke-linecap="round"/><path d="M38 82h44" stroke="#1d1a4d" stroke-width="3"/><path d="M58 88h20M58 88q14 0 14 5t-14 5l12 6M58 93h20" fill="none" stroke="#1d1a4d" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
ticket:`<svg viewBox="0 0 120 120"><path d="M8 34h104v16a10 10 0 0 0 0 20v16H8V70a10 10 0 0 0 0-20z" fill="#ffd23f" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M82 36v48" stroke="#1d1a4d" stroke-width="3.5" stroke-dasharray="6 5"/><path d="M22 50h44M22 62h34M22 74h40" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/><circle cx="97" cy="60" r="7" fill="#e8251a" stroke="#1d1a4d" stroke-width="3"/></svg>`,
sun:`<svg viewBox="0 0 120 120"><g stroke="#ff8a1d" stroke-width="6" stroke-linecap="round"><path d="M60 8v14M18 26l10 10M102 26 92 36M8 66h14M98 66h14"/></g><path d="M26 82a34 34 0 0 1 68 0z" fill="#ffd23f" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M8 84h104" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/><path d="M20 98h80M36 110h48" stroke="#9fd8ff" stroke-width="6" stroke-linecap="round"/></svg>`,
seat:`<svg viewBox="0 0 120 120"><g stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M38 16q-12 0-10 12l10 52h18L50 28q-2-12-12-12z" fill="#7b3fd1"/><path d="M38 80h44q10 0 10 10v4H40z" fill="#7b3fd1"/><path d="M46 94l-8 16M84 94l8 16M30 110h70" fill="none"/><rect x="28" y="4" width="22" height="14" rx="6" fill="#9b6ae0"/></g></svg>`,
otp:`<svg viewBox="0 0 120 120"><rect x="34" y="6" width="52" height="108" rx="10" fill="#2b2b2b" stroke="#1d1a4d" stroke-width="5"/><rect x="40" y="18" width="40" height="80" rx="3" fill="#dff3ff"/><path d="M44 34h32q4 0 4 4v18q0 4-4 4H54l-8 7v-7h-2q-4 0-4-4V38q0-4 4-4z" fill="#fff" stroke="#1d1a4d" stroke-width="3"/><g fill="#1d1a4d"><circle cx="50" cy="47" r="3.5"/><circle cx="57" cy="47" r="3.5"/><circle cx="64" cy="47" r="3.5"/><circle cx="71" cy="47" r="3.5"/></g><rect x="48" y="74" width="24" height="14" rx="3" fill="#ffd23f" stroke="#1d1a4d" stroke-width="2.5"/><path d="M54 74v-3a6 6 0 0 1 12 0v3" fill="none" stroke="#1d1a4d" stroke-width="2.5"/></svg>`,
lion:`<svg viewBox="0 0 120 120"><g stroke="#1d1a4d" stroke-width="4.5" stroke-linejoin="round">${Array.from({length:12},(_,n)=>{const a=n/12*Math.PI*2;return `<circle cx="${(60+36*Math.sin(a)).toFixed(1)}" cy="${(62-36*Math.cos(a)).toFixed(1)}" r="16" fill="#c0601a"/>`}).join('')}<circle cx="60" cy="62" r="34" fill="#ffb347"/><circle cx="34" cy="34" r="8" fill="#ffb347"/><circle cx="86" cy="34" r="8" fill="#ffb347"/><circle cx="60" cy="62" r="30" fill="#ffb347" stroke="none"/><path d="M52 72h16l-8 8z" fill="#1d1a4d" stroke-width="3"/><path d="M60 80v6M50 90q10 6 20 0" fill="none" stroke-width="3.5" stroke-linecap="round"/></g><circle cx="48" cy="56" r="5" fill="#1d1a4d"/><circle cx="72" cy="56" r="5" fill="#1d1a4d"/></svg>`,
phone:`<svg viewBox="0 0 120 120"><rect x="34" y="6" width="52" height="108" rx="10" fill="#1257b8" stroke="#1d1a4d" stroke-width="5"/><rect x="40" y="18" width="40" height="76" rx="3" fill="#dff3ff"/><g fill="#ffd23f" stroke="#1d1a4d" stroke-width="2.5">${[0,1,2].flatMap(r=>[0,1].map(c=>`<rect x="${46+c*16}" y="${26+r*20}" width="12" height="12" rx="3"/>`)).join('')}</g><circle cx="60" cy="104" r="4.5" fill="#fff"/></svg>`,
shop:`<svg viewBox="0 0 120 120"><rect x="14" y="40" width="92" height="68" fill="#fffaf0" stroke="#1d1a4d" stroke-width="5"/><path d="M8 40l10-26h84l10 26z" fill="#fff" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><g fill="#e8251a">${[0,2,4].map(n=>`<path d="M${18+n*14} 14h14l-4 26H${14+n*14}z"/>`).join('')}<path d="M88 14h14l10 26H92z"/></g><path d="M8 40l10-26h84l10 26z" fill="none" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M14 40q8 10 15 0 8 10 15 0 8 10 15 0 8 10 15 0 8 10 15 0 8 10 17 0" fill="#e8251a" stroke="#1d1a4d" stroke-width="3"/><rect x="24" y="62" width="34" height="46" fill="#c07a3a" stroke="#1d1a4d" stroke-width="4"/><rect x="68" y="60" width="28" height="22" fill="#9fd8ff" stroke="#1d1a4d" stroke-width="4"/></svg>`,
coin:`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" fill="#ffd23f" stroke="#1d1a4d" stroke-width="5"/><circle cx="60" cy="60" r="38" fill="none" stroke="#e0a800" stroke-width="4"/><path d="M42 40h36M42 40q30 0 30 13t-30 13l30 22M42 53h36" fill="none" stroke="#1d1a4d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
bridge:`<svg viewBox="0 0 120 120"><path d="M4 92q14-6 28 0t28 0 28 0 28 0" fill="none" stroke="#2aa7c9" stroke-width="6" stroke-linecap="round"/><path d="M4 104q14-6 28 0t28 0 28 0 28 0" fill="none" stroke="#2aa7c9" stroke-width="6" stroke-linecap="round"/><path d="M6 46h108v14H6z" fill="#a0a8b4" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M14 60v26h10q0-20 36-20t36 20h10V60" fill="#c9d6e3" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M14 46V34M38 46V34M60 46V34M82 46V34M106 46V34M10 34h100" stroke="#1d1a4d" stroke-width="4" stroke-linecap="round"/></svg>`,
flower:`<svg viewBox="0 0 120 120"><path d="M60 64v48" stroke="#1f9d55" stroke-width="7" stroke-linecap="round"/><path d="M60 96q-20-2-26-18 18 0 26 18z" fill="#1f9d55" stroke="#1d1a4d" stroke-width="3"/><g stroke="#1d1a4d" stroke-width="3">${Array.from({length:10},(_,n)=>{const a=n/10*Math.PI*2;return `<circle cx="${(60+24*Math.sin(a)).toFixed(1)}" cy="${(44-24*Math.cos(a)).toFixed(1)}" r="13" fill="#ff8a1d"/>`}).join('')}<circle cx="60" cy="44" r="16" fill="#ffd23f"/></g></svg>`,
open:`<svg viewBox="0 0 120 120"><rect x="10" y="14" width="100" height="94" fill="#fffaf0" stroke="#1d1a4d" stroke-width="5"/><rect x="10" y="14" width="100" height="16" fill="#8a95a3" stroke="#1d1a4d" stroke-width="5"/><g stroke="#1d1a4d" stroke-width="3.5"><rect x="20" y="44" width="80" height="6" fill="#c07a3a"/><rect x="20" y="74" width="80" height="6" fill="#c07a3a"/><rect x="26" y="30" width="14" height="14" fill="#e8251a"/><rect x="46" y="34" width="12" height="10" fill="#ffd23f"/><rect x="66" y="28" width="12" height="16" fill="#1f9d55"/><rect x="30" y="58" width="16" height="16" fill="#1257b8"/><rect x="56" y="62" width="12" height="12" fill="#ff8a1d"/><rect x="76" y="56" width="14" height="18" fill="#e5306f"/></g><path d="M10 108h100" stroke="#1d1a4d" stroke-width="5"/></svg>`,
closed:`<svg viewBox="0 0 120 120"><rect x="10" y="14" width="100" height="94" fill="#a0a8b4" stroke="#1d1a4d" stroke-width="5"/><g stroke="#6b7280" stroke-width="4">${Array.from({length:9},(_,n)=>`<path d="M12 ${26+n*9}h96"/>`).join('')}</g><rect x="10" y="14" width="100" height="94" fill="none" stroke="#1d1a4d" stroke-width="5"/><path d="M52 92v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#1d1a4d" stroke-width="4"/><rect x="48" y="92" width="24" height="16" rx="3" fill="#ffd23f" stroke="#1d1a4d" stroke-width="4"/></svg>`
});

// English words seen on streets and screens, taught as whole shapes in capital letters (curriculum English track).
// Introduced with a picture, read aloud letter by letter, then found on a board.
const enIntro=(x)=>({t:'intro',learn:'en',en:1,text:x.w,pic:x.p,cap:`<b>${x.w}</b> = ${x.hi}`,tapA:[[x.say,x.sayR]],tapB:[[x.hi,x.hiR]],
 prompt:[['यो अंग्रेजी मैं लिख्या सै: '+x.say+'।','Yo angrezi main likhya sai: '+x.sayR+'.'],x.line]});
const enRead=(x,set)=>({t:'choose',head:{kind:'sign',en:1,text:x.w,tap:[[x.say,x.sayR]]},opts:()=>pickN(set,x,2).map(o=>({id:o.p,pic:o.p,label:o.hi})),ok:x.p,
 prompt:[['अंग्रेजी के बोर्ड पै के लिख्या सै? सही फोटू पै हाथ लगाओ।','Angrezi ke board pai ke likhya sai? Sahi photu pai haath lagaao.']],after:[[x.say+'! '+x.hi+'!',x.sayR+'! '+x.hiR+'!']]});
// A vowel sign (matra) step for any sign, not only आ: m is the sign, mn its spoken name.
const matraStep=(a,m,r,mn,ar,rr,extra=[])=>({t:'matra',a,r,m,mn,prompt:[['यो सै '+mn[0]+'।','Yo sai '+mn[1]+'.'],...extra,[a+' मैं लगाओ तो बणै '+r+'।',ar+' main lagaao to banai '+rr+'.'],[a+'... '+r+'।',ar+'... '+rr+'.']]});
const introL=x=>({t:'intro',learn:'letter',text:x.k,pic:x.p,cap:`<b>${x.k}</b> से ${x.w}`,tapA:[[x.k,x.st]],tapB:[[x.w,x.wt]],
 prompt:[['यो सै '+x.k+'।',`Yo sai ${x.st}.`],[x.k+' से '+x.w+'।',`${x.st} se ${x.wt}.`]]});
const signStep=(x,set,cls,tap,prompt,after)=>({t:'choose',head:{kind:'sign',[cls]:1,text:x.w,tap:[[tap[0],tap[1]]]},opts:()=>pickN(set,x,2).map(wPic),ok:x.p,prompt:[prompt],after:[after]});

// Lesson 4 (curriculum week 4, home and deposits): new letters ज ह ग व, then जमा आज वापस गाना.
// जमा is the deposit line in a passbook, वापस is on U-turn signs. English: ATM.
const L4L=[
 {k:'ज',st:'ja',w:'जग',wt:'jag',p:'jug'},
 {k:'ह',st:'ha',w:'हाथ',wt:'haath',p:'hand'},
 {k:'ग',st:'ga',w:'गाय',wt:'gaay',p:'cow'},
 {k:'व',st:'va',w:'वोट',wt:'vote',p:'vote'}
];
const SY4=[{k:'जा',st:'jaa'},{k:'गा',st:'gaa'},{k:'वा',st:'vaa'},{k:'ज',st:'ja'},{k:'ग',st:'ga'},{k:'व',st:'va'}];
const W4=[
 {w:'जमा',wt:'jamaa',p:'deposit',parts:[['ज','ja'],['मा','maa']]},
 {w:'आज',wt:'aaj',p:'calendar',parts:[['आ','aa'],['ज','ja']]},
 {w:'वापस',wt:'vaapas',p:'uturn',parts:[['वा','vaa'],['प','pa'],['स','sa']]},
 {w:'गाना',wt:'gaana',p:'music',parts:[['गा','gaa'],['ना','naa']]}
];
const EN4=[{w:'ATM',say:'ए टी एम',sayR:'A T M',hi:'पैसे की मशीन',hiR:'paise ki machine',p:'atm',line:['ए टी एम तै पैसे काढ़ो।','A T M tai paise kaadho.']},
 {w:'जमा',p:'deposit',hi:'जमा',hiR:'jamaa'},{w:'आज',p:'calendar',hi:'आज',hiR:'aaj'}];
const L4=[];
L4L.forEach(x=>L4.push(introL(x)));
L4.push(l1Find(L4L[0],L4L),l1Find(L4L[2],L4L),l1Pic(L4L[1],L4L));
L4.push({t:'matra',a:'ज',r:'जा',prompt:[['ज मैं आ की मात्रा, बणै जा।','Ja main aa ki maatra, banai jaa.'],['ज... जा।','ja... jaa.']]});
L4.push(syFind(SY4[0],SY4),syFind(SY4[1],SY4));
W4.forEach(x=>{
 L4.push({t:'build',learn:'word',x,prompt:[...x.parts.map(p=>[p[0]+'...',p[1]+'...']),[x.w+'!',x.wt+'!']]});
 L4.push(wRead(x,W4));
});
L4.push(typeStep(W4[0],['ज','म','ा'],[['ज','ja'],['म','ma'],['आ की मात्रा','aa ki maatra']],['ज','म','ा','ग','व','ह']));
L4.push(typeStep(W4[1],['आ','ज'],[['आ','aa'],['ज','ja']],['आ','ज','ग','व','ह','म']));
L4.push(enIntro(EN4[0]),enRead(EN4[0],EN4));
L4.push(signStep(W4[2],W4,'road',['वा... प... स... वापस','vaa... pa... sa... vaapas'],['सड़क के बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Sadak ke board pai ke likhya sai? Photu pai haath lagaao.'],['वापस! इस बोर्ड पै गाड़ी घुमा कै वापस जा सको सो।','Vaapas! Is board pai gaadi ghuma kai vaapas ja sako so.']));
L4.push(signStep(W4[0],W4,'bank',['ज... मा... जमा','ja... maa... jamaa'],['बैंक की खिड़की पै के लिख्या सै? फोटू पै हाथ लगाओ।','Bank ki khidki pai ke likhya sai? Photu pai haath lagaao.'],['जमा! इब थम पैसे जमा करण आली खिड़की ढूंढ सको सो!','Jamaa! Ib tham paise jamaa karan aali khidki dhoondh sako so!']));

// Lesson 5 (curriculum week 5, bills and tickets): the i and ee signs (ि ी), new letters ट ड,
// then बिल टिकट दिन सीट. English: OTP.
const L5L=[
 {k:'ट',st:'ta',w:'टमाटर',wt:'tamaatar',p:'tomato'},
 {k:'ड',st:'da',w:'डब्बा',wt:'dabba',p:'box'}
];
const SY5=[{k:'बि',st:'bi'},{k:'दि',st:'di'},{k:'टि',st:'ti'},{k:'नी',st:'nee'},{k:'सी',st:'see'},{k:'ब',st:'ba'},{k:'द',st:'da'},{k:'न',st:'na'}];
const W5=[
 {w:'बिल',wt:'bill',p:'bill',parts:[['बि','bi'],['ल','la']]},
 {w:'टिकट',wt:'tikat',p:'ticket',parts:[['टि','ti'],['क','ka'],['ट','ta']]},
 {w:'दिन',wt:'din',p:'sun',parts:[['दि','di'],['न','na']]},
 {w:'सीट',wt:'seat',p:'seat',parts:[['सी','see'],['ट','ta']]}
];
const EN5=[{w:'OTP',say:'ओ टी पी',sayR:'O T P',hi:'फोन पै आया गुप्त नंबर',hiR:'phone pai aaya gupt number',p:'otp',line:['ओ टी पी किसे नै ना बताओ, बैंक आले नै भी ना।','O T P kise nai na bataao, bank aale nai bhi na.']},
 {w:'ATM',p:'atm',hi:'ए टी एम',hiR:'A T M'},{w:'टिकट',p:'ticket',hi:'टिकट',hiR:'tikat'}];
const L5=[];
L5L.forEach(x=>L5.push(introL(x)));
L5.push(l1Find(L5L[0],[...L5L,L3L[2]]),l1Find(L5L[1],[...L5L,L3L[2]]));
L5.push(matraStep('ब','ि','बि',['छोटी इ की मात्रा','chhoti i ki maatra'],'ba','bi',[['या अक्षर तै पहलां लिखी जावै, पर बोली बाद मैं जावै।','Ya akshar tai pahlaan likhi jaavai, par boli baad main jaavai.']]));
L5.push(syFind(SY5[0],SY5),syFind(SY5[1],SY5));
L5.push(matraStep('न','ी','नी',['बड़ी ई की मात्रा','badi ee ki maatra'],'na','nee',[['या अक्षर के पाछै लागै सै।','Ya akshar ke paachhai laagai sai.']]));
L5.push(syFind(SY5[3],SY5),syFind(SY5[4],SY5));
W5.forEach(x=>{
 L5.push({t:'build',learn:'word',x,prompt:[...x.parts.map(p=>[p[0]+'...',p[1]+'...']),[x.w+'!',x.wt+'!']]});
 L5.push(wRead(x,W5));
});
L5.push(typeStep(W5[0],['ब','ि','ल'],[['ब','ba'],['छोटी इ की मात्रा, अक्षर के बाद दबाओ','chhoti i ki maatra, akshar ke baad dabaao'],['ल','la']],['ब','ि','ल','ी','द','न']));
L5.push(typeStep(W5[3],['स','ी','ट'],[['स','sa'],['बड़ी ई की मात्रा','badi ee ki maatra'],['ट','ta']],['स','ी','ट','ि','ड','ब']));
L5.push(enIntro(EN5[0]),enRead(EN5[0],EN5));
L5.push(signStep(W5[1],W5,'',['टि... क... ट... टिकट','ti... ka... ta... tikat'],['बस अड्डे की खिड़की पै के लिख्या सै? फोटू पै हाथ लगाओ।','Bus adde ki khidki pai ke likhya sai? Photu pai haath lagaao.'],['टिकट! इब थम टिकट आली खिड़की ढूंढ सको सो!','Tikat! Ib tham tikat aali khidki dhoondh sako so!']));

// Lesson 6 (curriculum week 6, shops): the u and oo signs (ु ू), new letters श फ,
// then दुकान रुपया पुल फूल. English: OPEN and CLOSED on shop doors.
const L6L=[
 {k:'श',st:'sha',w:'शेर',wt:'sher',p:'lion'},
 {k:'फ',st:'pha',w:'फोन',wt:'phone',p:'phone'}
];
const SY6=[{k:'पु',st:'pu'},{k:'दु',st:'du'},{k:'रु',st:'ru'},{k:'फू',st:'phoo'},{k:'प',st:'pa'},{k:'द',st:'da'},{k:'फ',st:'pha'}];
const W6=[
 {w:'दुकान',wt:'dukaan',p:'shop',parts:[['दु','du'],['का','kaa'],['न','na']]},
 {w:'रुपया',wt:'rupaya',p:'coin',parts:[['रु','ru'],['प','pa'],['या','yaa']]},
 {w:'पुल',wt:'pul',p:'bridge',parts:[['पु','pu'],['ल','la']]},
 {w:'फूल',wt:'phool',p:'flower',parts:[['फू','phoo'],['ल','la']]}
];
const EN6=[{w:'OPEN',say:'ओपन',sayR:'open',hi:'खुला सै',hiR:'khula sai',p:'open',line:['ओपन मतलब दुकान खुली सै।','Open matlab dukaan khuli sai.']},
 {w:'CLOSED',say:'क्लोज़्ड',sayR:'closed',hi:'बंद सै',hiR:'band sai',p:'closed',line:['क्लोज़्ड मतलब दुकान बंद सै।','Closed matlab dukaan band sai.']},
 {w:'दुकान',p:'shop',hi:'दुकान',hiR:'dukaan'}];
const L6=[];
L6L.forEach(x=>L6.push(introL(x)));
L6.push(l1Find(L6L[0],[...L6L,L3L[1]]),l1Find(L6L[1],[...L6L,L3L[1]]));
L6.push(matraStep('प','ु','पु',['छोटे उ की मात्रा','chhote u ki maatra'],'pa','pu',[['या अक्षर के नीचे लागै सै।','Ya akshar ke neeche laagai sai.']]));
L6.push(syFind(SY6[0],SY6),syFind(SY6[1],SY6));
L6.push(matraStep('फ','ू','फू',['बड़े ऊ की मात्रा','bade oo ki maatra'],'pha','phoo',[['या भी अक्षर के नीचे लागै, पर उल्टी मुड़ै सै।','Ya bhi akshar ke neeche laagai, par ulti mudai sai.']]));
L6.push(syFind(SY6[3],SY6),syFind(SY6[2],SY6));
W6.forEach(x=>{
 L6.push({t:'build',learn:'word',x,prompt:[...x.parts.map(p=>[p[0]+'...',p[1]+'...']),[x.w+'!',x.wt+'!']]});
 L6.push(wRead(x,W6));
});
L6.push(typeStep(W6[2],['प','ु','ल'],[['प','pa'],['छोटे उ की मात्रा','chhote u ki maatra'],['ल','la']],['प','ु','ल','ू','फ','र']));
L6.push(typeStep(W6[3],['फ','ू','ल'],[['फ','pha'],['बड़े ऊ की मात्रा','bade oo ki maatra'],['ल','la']],['फ','ू','ल','ु','प','श']));
L6.push(enIntro(EN6[0]),enIntro(EN6[1]),enRead(EN6[1],EN6),enRead(EN6[0],EN6));
L6.push(signStep(W6[0],W6,'stall',['दु... का... न... दुकान','du... kaa... na... dukaan'],['बाजार के बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Baazaar ke board pai ke likhya sai? Photu pai haath lagaao.'],['दुकान! इब थम बाजार के बोर्ड पढ़ सको सो!','Dukaan! Ib tham baazaar ke board padh sako so!']));

// Pictures for lessons 7 to 9. Drawn here, no outside images.
Object.assign(PIC,{
bear:`<svg viewBox="0 0 120 120"><g stroke="#1d1a4d" stroke-width="4.5" stroke-linejoin="round"><circle cx="30" cy="30" r="14" fill="#8b5a2b"/><circle cx="90" cy="30" r="14" fill="#8b5a2b"/><circle cx="30" cy="30" r="6" fill="#d9a066" stroke="none"/><circle cx="90" cy="30" r="6" fill="#d9a066" stroke="none"/><circle cx="60" cy="64" r="44" fill="#8b5a2b"/><ellipse cx="60" cy="80" rx="22" ry="17" fill="#d9a066"/><path d="M52 72h16l-8 8z" fill="#1d1a4d" stroke-width="3"/><path d="M60 80v6M52 90q8 5 16 0" fill="none" stroke-width="3.5" stroke-linecap="round"/></g><circle cx="44" cy="54" r="5" fill="#1d1a4d"/><circle cx="76" cy="54" r="5" fill="#1d1a4d"/></svg>`,
umbrella:`<svg viewBox="0 0 120 120"><path d="M8 60a52 46 0 0 1 104 0q-9-8-17 0-9-8-18 0-8-8-17 0-9-8-17 0-9-8-18 0-8-8-17 0z" fill="#1257b8" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M42 58q4-30 18-44 14 14 18 44" fill="#e5306f" stroke="#1d1a4d" stroke-width="4" stroke-linejoin="round"/><path d="M60 14v84q0 12-12 12t-12-10" fill="none" stroke="#1d1a4d" stroke-width="6" stroke-linecap="round"/></svg>`,
bankb:`<svg viewBox="0 0 120 120"><path d="M10 40 60 12l50 28z" fill="#ffd23f" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><rect x="14" y="40" width="92" height="10" fill="#fffaf0" stroke="#1d1a4d" stroke-width="4"/><g fill="#fffaf0" stroke="#1d1a4d" stroke-width="4">${[22,42,62,82].map(x=>`<rect x="${x}" y="50" width="12" height="42"/>`).join('')}</g><rect x="8" y="92" width="104" height="10" fill="#c9d6e3" stroke="#1d1a4d" stroke-width="4"/><path d="M4 108h112" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="30" r="5" fill="#1d1a4d"/></svg>`,
cash:`<svg viewBox="0 0 120 120"><g stroke="#1d1a4d" stroke-width="4" stroke-linejoin="round"><rect x="10" y="22" width="80" height="44" rx="4" fill="#9fd29a" transform="rotate(-8 50 44)"/><rect x="16" y="32" width="80" height="44" rx="4" fill="#b9e3a8"/><circle cx="56" cy="54" r="11" fill="#e6f5dc"/><circle cx="84" cy="90" r="16" fill="#ffd23f"/><circle cx="56" cy="96" r="14" fill="#c9d6e3"/><circle cx="102" cy="78" r="12" fill="#ffd23f"/></g><path d="M50 48h12M50 48q10 0 10 5t-10 5l9 7M50 53h12" fill="none" stroke="#1d1a4d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
train:`<svg viewBox="0 0 120 120"><rect x="22" y="10" width="76" height="80" rx="14" fill="#e8251a" stroke="#1d1a4d" stroke-width="5"/><rect x="32" y="22" width="56" height="28" rx="4" fill="#9fd8ff" stroke="#1d1a4d" stroke-width="4"/><path d="M22 62h76" stroke="#ffd23f" stroke-width="7"/><circle cx="40" cy="76" r="6" fill="#ffd23f" stroke="#1d1a4d" stroke-width="3"/><circle cx="80" cy="76" r="6" fill="#ffd23f" stroke="#1d1a4d" stroke-width="3"/><path d="M36 90 26 108M84 90l10 18M14 108h92M30 100h60" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
keypad:`<svg viewBox="0 0 120 120"><rect x="20" y="6" width="80" height="108" rx="10" fill="#c9d6e3" stroke="#1d1a4d" stroke-width="5"/><rect x="30" y="16" width="60" height="18" rx="3" fill="#1d1a4d"/><g fill="#ffd23f"><circle cx="44" cy="25" r="3.5"/><circle cx="55" cy="25" r="3.5"/><circle cx="66" cy="25" r="3.5"/><circle cx="77" cy="25" r="3.5"/></g><g fill="#fffaf0" stroke="#1d1a4d" stroke-width="3">${[0,1,2,3].flatMap(r=>[0,1,2].map(c=>`<rect x="${32+c*20}" y="${42+r*17}" width="16" height="13" rx="3"/>`)).join('')}</g></svg>`,
plate:`<svg viewBox="0 0 120 120"><ellipse cx="60" cy="64" rx="54" ry="42" fill="#c9d6e3" stroke="#1d1a4d" stroke-width="5"/><ellipse cx="60" cy="64" rx="44" ry="33" fill="#e9eef5" stroke="#8a95a3" stroke-width="3"/><g stroke="#1d1a4d" stroke-width="3"><circle cx="40" cy="52" r="11" fill="#ffd23f"/><circle cx="66" cy="46" r="10" fill="#e8251a" opacity=".85"/><circle cx="82" cy="66" r="10" fill="#1f9d55"/><ellipse cx="52" cy="78" rx="18" ry="9" fill="#fff"/></g></svg>`,
thread:`<svg viewBox="0 0 120 120"><g stroke="#1d1a4d" stroke-width="4.5" stroke-linejoin="round"><rect x="20" y="18" width="50" height="12" rx="4" fill="#c07a3a"/><rect x="20" y="90" width="50" height="12" rx="4" fill="#c07a3a"/><rect x="26" y="30" width="38" height="60" fill="#e5306f"/></g><path d="M28 44h34M28 56h34M28 68h34M28 80h34" stroke="#b01e55" stroke-width="3"/><path d="M64 60q30-10 30 20t14 30" fill="none" stroke="#e5306f" stroke-width="4" stroke-linecap="round"/><path d="M100 10 84 70" stroke="#8a95a3" stroke-width="5" stroke-linecap="round"/><ellipse cx="97" cy="18" rx="2" ry="5" fill="#fff" transform="rotate(15 97 18)"/></svg>`,
tree:`<svg viewBox="0 0 120 120"><path d="M52 108V70h16v38" fill="#8b5a2b" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><g fill="#1f9d55" stroke="#1d1a4d" stroke-width="4.5"><circle cx="60" cy="34" r="24"/><circle cx="36" cy="56" r="20"/><circle cx="84" cy="56" r="20"/><circle cx="60" cy="62" r="18"/></g><path d="M8 108h104" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
road:`<svg viewBox="0 0 120 120"><path d="M8 40h104v40H8z" fill="#9fd29a"/><path d="M48 8h24l30 104H18z" fill="#4b5563" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M60 16v14M60 44v16M60 76v20" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`,
chowk:`<svg viewBox="0 0 120 120"><path d="M44 4h32v40h40v32H76v40H44V76H4V44h40z" fill="#4b5563" stroke="#1d1a4d" stroke-width="4" stroke-linejoin="round"/><circle cx="60" cy="60" r="20" fill="#9fd29a" stroke="#fff" stroke-width="5"/><circle cx="60" cy="60" r="20" fill="none" stroke="#1d1a4d" stroke-width="3"/><path d="M60 48v24M48 60h24" stroke="#ff8a1d" stroke-width="5" stroke-linecap="round"/></svg>`,
police:`<svg viewBox="0 0 120 120"><path d="M10 42 60 16l50 26z" fill="#1257b8" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><rect x="16" y="42" width="88" height="62" fill="#fffaf0" stroke="#1d1a4d" stroke-width="5"/><rect x="16" y="42" width="88" height="10" fill="#e8251a" stroke="#1d1a4d" stroke-width="4"/><rect x="48" y="70" width="24" height="34" fill="#1257b8" stroke="#1d1a4d" stroke-width="4"/><rect x="24" y="62" width="16" height="16" fill="#9fd8ff" stroke="#1d1a4d" stroke-width="3.5"/><rect x="80" y="62" width="16" height="16" fill="#9fd8ff" stroke="#1d1a4d" stroke-width="3.5"/><path d="M60 22l4 6 7 1-5 5 1 7-7-3-7 3 1-7-5-5 7-1z" fill="#ffd23f" stroke="#1d1a4d" stroke-width="2"/><path d="M4 108h112" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
stopsign:`<svg viewBox="0 0 120 120"><path d="M40 8h40l28 28v40l-28 28H40L12 76V36z" fill="#e8251a" stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"/><path d="M42 15h36l23 23v36l-23 23H42L19 74V38z" fill="none" stroke="#fff" stroke-width="4"/><path d="M60 104v12" stroke="#1d1a4d" stroke-width="6"/><path d="M32 56h56" stroke="#fff" stroke-width="12" stroke-linecap="round"/></svg>`
});

// Lesson 7 (curriculum week 7, bank and open or closed): the e and ai signs (े ै), the dot (ं),
// new letters भ छ, then बैंक पैसा बंद रेल. English: BANK, PIN.
const L7L=[
 {k:'भ',st:'bha',w:'भालू',wt:'bhaaloo',p:'bear'},
 {k:'छ',st:'chha',w:'छाता',wt:'chhaata',p:'umbrella'}
];
const SY7=[{k:'रे',st:'re'},{k:'बे',st:'be'},{k:'बै',st:'bai'},{k:'बं',st:'ban'},{k:'रै',st:'rai'},{k:'र',st:'ra'},{k:'ब',st:'ba'}];
const W7=[
 {w:'बैंक',wt:'bank',p:'bankb',parts:[['बैं','bain'],['क','ka']]},
 {w:'पैसा',wt:'paisa',p:'cash',parts:[['पै','pai'],['सा','saa']]},
 {w:'बंद',wt:'band',p:'closed',parts:[['बं','ban'],['द','da']]},
 {w:'रेल',wt:'rail',p:'train',parts:[['रे','re'],['ल','la']]}
];
const EN7=[{w:'BANK',say:'बैंक',sayR:'bank',hi:'बैंक',hiR:'bank',p:'bankb',line:['अंग्रेजी मैं भी बैंक, हिंदी मैं भी बैंक।','Angrezi main bhi bank, Hindi main bhi bank.']},
 {w:'PIN',say:'पिन',sayR:'pin',hi:'गुप्त नंबर',hiR:'gupt number',p:'keypad',line:['ए टी एम का पिन किसे नै ना बताओ।','A T M ka pin kise nai na bataao.']},
 {w:'OTP',p:'otp',hi:'ओ टी पी',hiR:'O T P'}];
const L7=[];
L7L.forEach(x=>L7.push(introL(x)));
L7.push(l1Find(L7L[0],[...L7L,L[2]]),l1Find(L7L[1],[...L7L,L3L[3]]));
L7.push(matraStep('र','े','रे',['ए की मात्रा','e ki maatra'],'ra','re',[['या अक्षर के ऊपर लागै सै, एक डंडी।','Ya akshar ke oopar laagai sai, ek dandi.']]));
L7.push(matraStep('ब','ै','बै',['ऐ की मात्रा','ai ki maatra'],'ba','bai',[['या ऊपर दो डंडी सैं।','Ya oopar do dandi sain.']]));
L7.push(syFind(SY7[0],SY7),syFind(SY7[2],SY7));
L7.push(matraStep('ब','ं','बं',['बिंदी','bindi'],'ba','ban',[['ऊपर की बिंदी तै नाक तै बोलो: अं।','Oopar ki bindi tai naak tai bolo: ann.']]));
L7.push(syFind(SY7[3],SY7));
W7.forEach(x=>{
 L7.push({t:'build',learn:'word',x,prompt:[...x.parts.map(p=>[p[0]+'...',p[1]+'...']),[x.w+'!',x.wt+'!']]});
 L7.push(wRead(x,W7));
});
L7.push(typeStep(W7[2],['ब','ं','द'],[['ब','ba'],['बिंदी','bindi'],['द','da']],['ब','ं','द','े','र','भ']));
L7.push(typeStep(W7[3],['र','े','ल'],[['र','ra'],['ए की मात्रा','e ki maatra'],['ल','la']],['र','े','ल','ै','ं','छ']));
L7.push(enIntro(EN7[0]),enIntro(EN7[1]),enRead(EN7[1],EN7));
L7.push(signStep(W7[0],W7,'bank',['बैं... क... बैंक','bain... ka... bank'],['इस बड़े बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Is bade board pai ke likhya sai? Photu pai haath lagaao.'],['बैंक! इब थम बैंक का बोर्ड पढ़ सको सो!','Bank! Ib tham bank ka board padh sako so!']));
L7.push(signStep(W7[2],W7,'stall',['बं... द... बंद','ban... da... band'],['दुकान के शटर पै के लिख्या सै? फोटू पै हाथ लगाओ।','Dukaan ke shutter pai ke likhya sai? Photu pai haath lagaao.'],['बंद! दुकान आज बंद सै।','Band! Dukaan aaj band sai.']));

// Lesson 8 (curriculum week 8, road and vehicle): the o and au signs (ो ौ), new letters थ ध ड़,
// then सड़क गाड़ी चौक थाना. English: STOP, POLICE.
const L8L=[
 {k:'थ',st:'tha',w:'थाली',wt:'thaali',p:'plate'},
 {k:'ध',st:'dha',w:'धागा',wt:'dhaaga',p:'thread'}
];
const SY8=[{k:'खो',st:'kho'},{k:'चौ',st:'chau'},{k:'मो',st:'mo'},{k:'था',st:'thaa'},{k:'ख',st:'kha'},{k:'च',st:'cha'}];
const W8=[
 {w:'सड़क',wt:'sadak',p:'road',parts:[['स','sa'],['ड़','da'],['क','ka']]},
 {w:'गाड़ी',wt:'gaadi',p:'car',parts:[['गा','gaa'],['ड़ी','dee']]},
 {w:'चौक',wt:'chauk',p:'chowk',parts:[['चौ','chau'],['क','ka']]},
 {w:'थाना',wt:'thaana',p:'police',parts:[['था','thaa'],['ना','naa']]}
];
const EN8=[{w:'STOP',say:'स्टॉप',sayR:'stop',hi:'रुको',hiR:'ruko',p:'stopsign',line:['स्टॉप मतलब गाड़ी रोको।','Stop matlab gaadi roko.']},
 {w:'POLICE',say:'पुलिस',sayR:'police',hi:'पुलिस',hiR:'police',p:'police',line:['मुसीबत मैं पुलिस तै मदद ल्यो।','Museebat main police tai madad lyo.']},
 {w:'गाड़ी',p:'car',hi:'गाड़ी',hiR:'gaadi'}];
const L8=[];
L8L.forEach(x=>L8.push(introL(x)));
L8.push({t:'intro',learn:'letter',text:'ड़',pic:'tree',cap:'पे<b>ड़</b>',tapA:[['ड़','da']],tapB:[['पेड़','ped']],
 prompt:[['यो सै ड़, नीचे बिंदी आला।','Yo sai da, neeche bindi aala.'],['पेड़ के आखिर मैं ड़ सै।','Ped ke aakhir main da sai.']]});
L8.push(l1Find(L8L[0],[...L8L,L3L[2]]),l1Find(L8L[1],[...L8L,L3L[2]]));
L8.push(matraStep('ख','ो','खो',['ओ की मात्रा','o ki maatra'],'kha','kho',[['यो आ की मात्रा पै एक टोपी सै।','Yo aa ki maatra pai ek topi sai.']]));
L8.push(syFind(SY8[0],SY8),syFind(SY8[2],SY8));
L8.push(matraStep('च','ौ','चौ',['औ की मात्रा','au ki maatra'],'cha','chau',[['इसमैं टोपी पै दो डंडी सैं।','Ismain topi pai do dandi sain.']]));
L8.push(syFind(SY8[1],SY8));
W8.forEach(x=>{
 L8.push({t:'build',learn:'word',x,prompt:[...x.parts.map(p=>[p[0]+'...',p[1]+'...']),[x.w+'!',x.wt+'!']]});
 L8.push(wRead(x,W8));
});
L8.push(typeStep(W8[2],['च','ौ','क'],[['च','cha'],['औ की मात्रा','au ki maatra'],['क','ka']],['च','ौ','क','ो','थ','ध']));
L8.push(typeStep(W8[3],['थ','ा','न','ा'],[['थ','tha'],['आ की मात्रा','aa ki maatra'],['न','na'],['फेर आ की मात्रा','pher aa ki maatra']],['थ','ा','न','ध','ो','ड़']));
L8.push(enIntro(EN8[0]),enRead(EN8[0],EN8),enIntro(EN8[1]));
L8.push(signStep(W8[3],W8,'',['था... ना... थाना','thaa... naa... thaana'],['इस बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Is board pai ke likhya sai? Photu pai haath lagaao.'],['थाना! मुसीबत मैं थाने जाओ।','Thaana! Museebat main thaane jaao.']));
L8.push(signStep(W8[2],W8,'road',['चौ... क... चौक','chau... ka... chauk'],['सड़क के बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Sadak ke board pai ke likhya sai? Photu pai haath lagaao.'],['चौक! इब पता ढूंढण मैं आसानी होगी।','Chauk! Ib pata dhoondhan main aasaani hogi.']));

// Lesson 9: a walk down the street. No new letters: every board here uses words from lessons 1 to 8,
// mixed Hindi and English, so the learner reads them the way they meet them outside.
const RV=[W4[0],W5[1],W6[0],W7[0],W7[2],W8[3],W8[2],W3[2],W4[2],W[0],W7[3],W8[1]];
const rvSign=(x,cls)=>({t:'choose',head:{kind:'sign',[cls]:1,text:x.w,tap:[[x.parts.map(p=>p[0]).join('... ')+'... '+x.w,x.parts.map(p=>p[1]).join('... ')+'... '+x.wt]]},
 opts:()=>[x,...shuffle(RV.filter(o=>o!==x&&o.p!==x.p)).slice(0,2)].map(wPic),ok:x.p,
 prompt:[['बोर्ड पै के लिख्या सै? पढ़ कै सही फोटू पै हाथ लगाओ।','Board pai ke likhya sai? Padh kai sahi photu pai haath lagaao.']],after:[[x.w+'!',x.wt+'!']]});
const RVEN=[EN4[0],EN5[0],EN6[0],EN6[1],EN7[0],EN7[1],EN8[0],EN8[1]];
const L9=[
 {t:'intro',learn:'review',text:'बस',pic:'bus',cap:'आज <b>बाजार</b> की सैर',tapA:[['ब... स... बस','ba... s... bus']],tapB:[['बस','bus']],
  prompt:[['आज कोई नया अक्षर ना। आज बाजार की सैर करांगे अर सारे बोर्ड पढ़ांगे।','Aaj koi naya akshar na. Aaj baazaar ki sair karaange ar saare board padhaange.']]}
];
const CLS=['bank','','stall','bank','stall','','road','bank','road','stall','','road'];
let ei=0;RV.forEach((x,n)=>{L9.push(rvSign(x,CLS[n]));if(n%3===2)L9.push(enRead(RVEN[ei++],RVEN),enRead(RVEN[ei++],RVEN))});

// Pictures for lessons 10 to 14 (signboards, addresses, medicine). Drawn here, no outside images.
const S5='stroke="#1d1a4d" stroke-width="5" stroke-linejoin="round"',S4='stroke="#1d1a4d" stroke-width="4" stroke-linejoin="round"';
Object.assign(PIC,{
cart:`<svg viewBox="0 0 120 120"><path d="M10 50h82l-6 36H18z" fill="#c07a3a" ${S5}/><g ${S4}><circle cx="28" cy="40" r="10" fill="#ff8a1d"/><circle cx="48" cy="38" r="11" fill="#e8251a"/><circle cx="68" cy="40" r="10" fill="#1f9d55"/><circle cx="84" cy="42" r="8" fill="#ffd23f"/></g><path d="M92 58h20" stroke="#1d1a4d" stroke-width="6" stroke-linecap="round"/><g fill="#2b2b2b" ${S4}><circle cx="32" cy="98" r="12"/><circle cx="76" cy="98" r="12"/></g></svg>`,
drum:`<svg viewBox="0 0 120 120"><path d="M18 40v40q0 14 42 14t42-14V40" fill="#e8251a" ${S5}/><ellipse cx="60" cy="40" rx="42" ry="14" fill="#f4e3c2" ${S5}/><path d="M22 48l16 40M44 52l10 40M76 52l-10 40M98 48 82 88" stroke="#ffd23f" stroke-width="4"/><path d="M90 6 70 30M30 6l20 24" stroke="#8b5a2b" stroke-width="6" stroke-linecap="round"/></svg>`,
station:`<svg viewBox="0 0 120 120"><path d="M8 44 60 18l52 26z" fill="#c0601a" ${S5}/><rect x="14" y="44" width="92" height="56" fill="#ffd23f" ${S5}/><rect x="28" y="54" width="64" height="16" fill="#fff" ${S4}/><path d="M36 62h48" stroke="#1d1a4d" stroke-width="4" stroke-linecap="round"/><rect x="48" y="76" width="24" height="24" fill="#c07a3a" ${S4}/><circle cx="60" cy="34" r="7" fill="#fff" ${S4}/><path d="M4 106h112M4 114h112" stroke="#1d1a4d" stroke-width="4"/><path d="M14 102v16M34 102v16M54 102v16M74 102v16M94 102v16" stroke="#8b5a2b" stroke-width="4"/></svg>`,
hospital:`<svg viewBox="0 0 120 120"><rect x="16" y="22" width="88" height="86" fill="#fffaf0" ${S5}/><rect x="42" y="30" width="36" height="36" rx="4" fill="#e8251a" ${S4}/><path d="M60 38v20M50 48h20" stroke="#fff" stroke-width="7" stroke-linecap="round"/><g fill="#9fd8ff" ${S4}><rect x="24" y="74" width="14" height="14"/><rect x="82" y="74" width="14" height="14"/></g><rect x="48" y="78" width="24" height="30" fill="#1257b8" ${S4}/><path d="M4 108h112" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
path:`<svg viewBox="0 0 120 120"><rect x="4" y="4" width="112" height="112" rx="14" fill="#9fd29a"/><path d="M40 116q-10-30 30-46t20-62h-20q10 40-24 54T22 116z" fill="#e0c08a" ${S4}/><path d="M48 112q-6-22 22-36" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/><circle cx="96" cy="86" r="12" fill="#1f9d55" ${S4}/><circle cx="20" cy="30" r="10" fill="#1f9d55" ${S4}/></svg>`,
school:`<svg viewBox="0 0 120 120"><path d="M60 8v22" stroke="#1d1a4d" stroke-width="4"/><path d="M60 8h24l-6 7 6 7H60" fill="#ff8a1d" stroke="#1d1a4d" stroke-width="3" stroke-linejoin="round"/><path d="M10 54 60 30l50 24z" fill="#1257b8" ${S5}/><rect x="16" y="54" width="88" height="54" fill="#ffe7b0" ${S5}/><g fill="#9fd8ff" ${S4}><rect x="24" y="64" width="16" height="16"/><rect x="80" y="64" width="16" height="16"/></g><rect x="50" y="70" width="20" height="38" fill="#c07a3a" ${S4}/><circle cx="60" cy="46" r="5" fill="#ffd23f"/><path d="M4 108h112" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
toilet:`<svg viewBox="0 0 120 120"><rect x="6" y="6" width="108" height="108" rx="12" fill="#1257b8" ${S5}/><path d="M60 18v84" stroke="#fff" stroke-width="4"/><g fill="#fff"><circle cx="34" cy="30" r="8"/><path d="M24 42h20v28h-4v28h-12V70h-4z"/><circle cx="86" cy="30" r="8"/><path d="M78 42h16l8 34H90v22H82V76H70z"/></g></svg>`,
entry:`<svg viewBox="0 0 120 120"><rect x="56" y="10" width="54" height="100" fill="#c07a3a" ${S5}/><rect x="64" y="20" width="38" height="90" fill="#ffe7b0" ${S4}/><path d="M8 60h52M40 42l20 18-20 18" fill="none" stroke="#1f9d55" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
exit:`<svg viewBox="0 0 120 120"><rect x="10" y="10" width="54" height="100" fill="#c07a3a" ${S5}/><rect x="18" y="20" width="38" height="90" fill="#ffe7b0" ${S4}/><path d="M50 60h60M90 42l20 18-20 18" fill="none" stroke="#e8251a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
inn:`<svg viewBox="0 0 120 120"><path d="M60 8q22 0 22 22H38q0-22 22-22z" fill="#ff8a1d" ${S4}/><path d="M60 2v6" stroke="#1d1a4d" stroke-width="4"/><rect x="16" y="30" width="88" height="78" fill="#fffaf0" ${S5}/><g fill="#9fd8ff" ${S4}><path d="M26 46h16v14H26zM52 46h16v14H52zM78 46h16v14H78z"/></g><path d="M48 108V82a12 12 0 0 1 24 0v26" fill="#c07a3a" ${S4}/><path d="M4 108h112" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`,
flag:`<svg viewBox="0 0 120 120"><path d="M24 8v104" stroke="#8b5a2b" stroke-width="7" stroke-linecap="round"/><rect x="28" y="14" width="78" height="20" fill="#ff8a1d" ${S4}/><rect x="28" y="34" width="78" height="20" fill="#fff" ${S4}/><rect x="28" y="54" width="78" height="20" fill="#1f9d55" ${S4}/><circle cx="67" cy="44" r="7" fill="none" stroke="#1257b8" stroke-width="2.5"/></svg>`,
lane:`<svg viewBox="0 0 120 120"><path d="M0 8h40v100H0zM80 8h40v100H80z" fill="#ffe7b0" ${S4}/><path d="M40 108 52 40h16l12 68z" fill="#c9d6e3" ${S4}/><g fill="#9fd8ff" ${S4}><rect x="10" y="24" width="18" height="16"/><rect x="10" y="60" width="18" height="16"/><rect x="92" y="24" width="18" height="16"/><rect x="92" y="60" width="18" height="16"/></g><path d="M0 8h40M80 8h40" stroke="#e5306f" stroke-width="8"/></svg>`,
left:`<svg viewBox="0 0 120 120"><rect x="6" y="20" width="108" height="80" rx="12" fill="#1257b8" ${S5}/><path d="M96 60H30M52 36 28 60l24 24" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
right:`<svg viewBox="0 0 120 120"><rect x="6" y="20" width="108" height="80" rx="12" fill="#1257b8" ${S5}/><path d="M24 60h66M68 36l24 24-24 24" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
market:`<svg viewBox="0 0 120 120"><g ${S4}><path d="M4 40 14 20h40l10 20z" fill="#e8251a"/><path d="M60 40l10-20h40l10 20z" fill="#1f9d55"/><rect x="8" y="40" width="50" height="40" fill="#fffaf0"/><rect x="62" y="40" width="50" height="40" fill="#fffaf0"/><circle cx="22" cy="74" r="7" fill="#ff8a1d"/><circle cx="40" cy="74" r="7" fill="#ffd23f"/><circle cx="78" cy="74" r="7" fill="#e8251a"/><circle cx="96" cy="74" r="7" fill="#1f9d55"/></g><path d="M4 100h112" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/><g fill="#1d1a4d"><circle cx="30" cy="92" r="5"/><circle cx="88" cy="92" r="5"/></g></svg>`,
oneway:`<svg viewBox="0 0 120 120"><rect x="4" y="34" width="112" height="52" rx="6" fill="#fff" ${S5}/><path d="M14 60h78" stroke="#1d1a4d" stroke-width="14"/><path d="M84 42l24 18-24 18z" fill="#1d1a4d"/></svg>`,
noparking:`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="#1257b8" stroke="#e8251a" stroke-width="12"/><path d="M48 88V32h16a14 14 0 0 1 0 28H48" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path d="M24 24l72 72" stroke="#e8251a" stroke-width="12"/></svg>`,
cold:`<svg viewBox="0 0 120 120"><path d="M30 20h60l-8 88H38z" fill="#dff3ff" ${S5}/><g fill="#9fd8ff" ${S4}><rect x="42" y="50" width="16" height="16" rx="3" transform="rotate(-10 50 58)"/><rect x="60" y="62" width="16" height="16" rx="3" transform="rotate(12 68 70)"/></g><g stroke="#1257b8" stroke-width="4" stroke-linecap="round"><path d="M98 14v28M86 21l24 14M86 35l24-14"/></g></svg>`,
pill:`<svg viewBox="0 0 120 120"><g transform="rotate(-35 60 60)"><rect x="18" y="40" width="84" height="40" rx="20" fill="#fff" ${S5}/><path d="M60 40h22a20 20 0 0 1 0 40H60z" fill="#e5306f" ${S5}/></g><circle cx="88" cy="96" r="12" fill="#fff" ${S4}/><path d="M80 96h16" stroke="#1d1a4d" stroke-width="3"/></svg>`,
morning:`<svg viewBox="0 0 120 120"><rect x="4" y="4" width="112" height="112" rx="14" fill="#ffe7b0"/><path d="M26 86a34 34 0 0 1 68 0z" fill="#ffd23f" ${S5}/><g stroke="#ff8a1d" stroke-width="6" stroke-linecap="round"><path d="M60 22v14M24 40l10 10M96 40 86 50"/></g><path d="M4 88h112" stroke="#1d1a4d" stroke-width="5"/><path d="M50 100q4-6 8 0 4-6 8 0" fill="none" stroke="#1d1a4d" stroke-width="3"/></svg>`,
evening:`<svg viewBox="0 0 120 120"><rect x="4" y="4" width="112" height="112" rx="14" fill="#ff9a6a"/><path d="M34 88a26 26 0 0 1 52 0z" fill="#e8251a" ${S5}/><path d="M4 90h112" stroke="#1d1a4d" stroke-width="5"/><path d="M20 34q6-6 12 0 6-6 12 0M70 24q5-5 10 0 5-5 10 0" fill="none" stroke="#1d1a4d" stroke-width="3.5" stroke-linecap="round"/></svg>`,
night:`<svg viewBox="0 0 120 120"><rect x="4" y="4" width="112" height="112" rx="14" fill="#1d1a4d"/><path d="M74 22a34 34 0 1 0 24 56 28 28 0 0 1-24-56z" fill="#ffd23f" stroke="#fff" stroke-width="3"/><g fill="#fff"><circle cx="24" cy="26" r="3"/><circle cx="40" cy="92" r="2.5"/><circle cx="96" cy="30" r="2.5"/><circle cx="22" cy="64" r="2"/></g></svg>`,
spoon:`<svg viewBox="0 0 120 120"><ellipse cx="38" cy="42" rx="26" ry="20" fill="#c9d6e3" ${S5} transform="rotate(-35 38 42)"/><ellipse cx="38" cy="42" rx="16" ry="11" fill="#e5306f" transform="rotate(-35 38 42)"/><path d="M56 58l50 48" stroke="#1d1a4d" stroke-width="12" stroke-linecap="round"/><path d="M56 58l50 48" stroke="#c9d6e3" stroke-width="5" stroke-linecap="round"/></svg>`,
strip:`<svg viewBox="0 0 120 120"><rect x="8" y="22" width="104" height="76" rx="10" fill="#c9d6e3" ${S5}/><g fill="#fff" stroke="#8a95a3" stroke-width="3">${[30,60,90].map(x=>`<ellipse cx="${x}" cy="46" rx="10" ry="7"/>`).join('')}</g><rect x="16" y="64" width="88" height="26" rx="3" fill="#fffaf0" ${S4}/><text x="60" y="83" text-anchor="middle" font-size="15" font-weight="800" fill="#e8251a" font-family="sans-serif">EXP 06/27</text></svg>`,
mrp:`<svg viewBox="0 0 120 120"><path d="M14 46 46 14h52q8 0 8 8v52l-32 32q-6 6-12 0L14 58q-6-6 0-12z" fill="#fffaf0" ${S5}/><circle cx="86" cy="34" r="7" fill="#ffd23f" ${S4}/><text x="58" y="66" text-anchor="middle" font-size="20" font-weight="800" fill="#1d1a4d" font-family="sans-serif" transform="rotate(-45 58 62)">MRP</text></svg>`
});

// Step helpers new in lessons 10 to 14.
// Hear a word and tap it among written words (bus boards, place names): the choices are wide text buttons.
const earWord=(x,set,prompt,after)=>({t:'choose',words:1,head:{kind:'ear',tap:[[x.w,x.wt]]},opts:()=>pickN(set,x,2).map(o=>({id:o.w,text:o.w,label:o.w})),ok:x.w,prompt,after});
// Read a board with numbers and tap the right number (house and lane numbers, doses).
const numStep=(text,opts,ok,prompt,after)=>({t:'choose',words:opts.some(o=>o.length>3)?1:0,head:{kind:'sign',sm:1,text,tap:[[text,text]]},opts:()=>opts.map(o=>({id:o,text:o,label:o})),ok,prompt:[prompt],after:[after]});
const wordSteps=(arr,set)=>arr.flatMap(x=>[{t:'build',learn:'word',x,prompt:[...x.parts.map(p=>[p[0]+'...',p[1]+'...']),[x.w+'!',x.wt+'!']]},wRead(x,set)]);

// Lesson 10 (curriculum week 9, signboards part 1): the half letter. The slanted mark ् makes a letter half,
// and a half letter joins the next one: स्ट स्प स्त स्क. New letters ठ ढ, vowel letter अ.
// Words स्टेशन अस्पताल रास्ता स्कूल. English HOSPITAL, TOILET.
const L10L=[
 {k:'ठ',st:'tha',w:'ठेला',wt:'thela',p:'cart'},
 {k:'ढ',st:'dha',w:'ढोल',wt:'dhol',p:'drum'}
];
const SY10=[{k:'स्ट',st:'st'},{k:'स्प',st:'sp'},{k:'स्त',st:'st'},{k:'स्क',st:'sk'},{k:'स',st:'sa'},{k:'ट',st:'ta'}];
const W10=[
 {w:'स्टेशन',wt:'station',p:'station',parts:[['स्टे','ste'],['श','sha'],['न','na']]},
 {w:'अस्पताल',wt:'aspataal',p:'hospital',parts:[['अ','a'],['स्प','sp'],['ता','taa'],['ल','la']]},
 {w:'रास्ता',wt:'raasta',p:'path',parts:[['रा','raa'],['स्ता','staa']]},
 {w:'स्कूल',wt:'school',p:'school',parts:[['स्कू','skoo'],['ल','la']]}
];
const EN10=[{w:'HOSPITAL',say:'हॉस्पिटल',sayR:'hospital',hi:'अस्पताल',hiR:'aspataal',p:'hospital',line:['हॉस्पिटल मतलब अस्पताल।','Hospital matlab aspataal.']},
 {w:'TOILET',say:'टॉयलेट',sayR:'toilet',hi:'शौचालय',hiR:'shauchaalay',p:'toilet',line:['टॉयलेट ढूंढणा हो, तो यो शब्द देखो।','Toilet dhoondhna ho, to yo shabd dekho.']},
 {w:'स्कूल',p:'school',hi:'स्कूल',hiR:'school'}];
const L10=[];
L10L.forEach(x=>L10.push(introL(x)));
L10.push(l1Find(L10L[0],[...L10L,L5L[0]]),l1Find(L10L[1],[...L10L,L5L[1]]));
L10.push(matraStep('स','्','स्',['हलंत, आधा करण आली लकीर','halant, aadha karan aali lakeer'],'sa','s',[['नीचे की या टेढ़ी लकीर अक्षर नै आधा कर दे सै।','Neeche ki ya tedhi lakeer akshar nai aadha kar de sai.']]));
L10.push({t:'build',learn:'join',x:{w:'स्ट',wt:'st',p:'station',parts:[['स्','s'],['ट','ta']]},prompt:[['आधा स अर पूरा ट मिल कै बणै स्ट।','Aadha sa ar poora ta mil kai banai st.'],['स्ट... स्टेशन मैं।','st... station main.']]});
L10.push(syFind(SY10[0],SY10),syFind(SY10[1],SY10));
L10.push(...wordSteps(W10,W10));
L10.push(typeStep(W10[2],['र','ा','स','्','त','ा'],[['र','ra'],['आ की मात्रा','aa ki maatra'],['स','sa'],['हलंत, आधा करण आली लकीर','halant'],['त','ta'],['फेर आ की मात्रा','pher aa ki maatra']],['र','ा','स','्','त','ट']));
L10.push(typeStep(W10[3],['स','्','क','ू','ल'],[['स','sa'],['हलंत','halant'],['क','ka'],['बड़े ऊ की मात्रा','bade oo ki maatra'],['ल','la']],['स','्','क','ू','ल','ु']));
L10.push(enIntro(EN10[0]),enIntro(EN10[1]),enRead(EN10[1],EN10));
L10.push(signStep(W10[0],W10,'rail',['स्टे... श... न... स्टेशन','ste... sha... na... station'],['पीले बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Peele board pai ke likhya sai? Photu pai haath lagaao.'],['स्टेशन! रेल का स्टेशन यो पीले बोर्ड तै पहचाणो।','Station! Rail ka station yo peele board tai pahchaano.']));
L10.push(signStep(W10[1],W10,'hosp',['अ... स्प... ता... ल... अस्पताल','a... sp... taa... la... aspataal'],['इस बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Is board pai ke likhya sai? Photu pai haath lagaao.'],['अस्पताल! मुसीबत मैं यो बोर्ड ढूंढो।','Aspataal! Museebat main yo board dhoondho.']));

// Lesson 11 (curriculum week 9, signboards part 2): the two shapes of र in joins. Under a letter (प्र ट्र)
// and on top of the next letter (र्म). Words प्रवेश ट्रेन निकास धर्मशाला शौचालय. English ENTRY, EXIT.
const SY11=[{k:'प्र',st:'pra'},{k:'ट्र',st:'tra'},{k:'र्म',st:'rma'},{k:'प',st:'pa'},{k:'ट',st:'ta'},{k:'म',st:'ma'}];
const W11=[
 {w:'प्रवेश',wt:'pravesh',p:'entry',parts:[['प्र','pra'],['वे','ve'],['श','sha']]},
 {w:'निकास',wt:'nikaas',p:'exit',parts:[['नि','ni'],['का','kaa'],['स','sa']]},
 {w:'ट्रेन',wt:'train',p:'train',parts:[['ट्रे','tre'],['न','na']]},
 {w:'धर्मशाला',wt:'dharamshaala',p:'inn',parts:[['ध','dha'],['र्म','rma'],['शा','shaa'],['ला','laa']]},
 {w:'शौचालय',wt:'shauchaalay',p:'toilet',parts:[['शौ','shau'],['चा','chaa'],['ल','la'],['य','ya']]}
];
const EN11=[{w:'ENTRY',say:'एंट्री',sayR:'entry',hi:'प्रवेश, भीतर जाण का रस्ता',hiR:'pravesh, bheetar jaan ka rasta',p:'entry',line:['एंट्री मतलब भीतर जाण का रस्ता।','Entry matlab bheetar jaan ka rasta.']},
 {w:'EXIT',say:'एग्ज़िट',sayR:'exit',hi:'निकास, बाहर का रस्ता',hiR:'nikaas, baahar ka rasta',p:'exit',line:['एग्ज़िट मतलब बाहर का रस्ता।','Exit matlab baahar ka rasta.']},
 {w:'TOILET',p:'toilet',hi:'शौचालय',hiR:'shauchaalay'}];
const L11=[];
L11.push(matraStep('प','्र','प्र',['नीचे र की टांग','neeche ra ki taang'],'pa','pra',[['जद र किसे अक्षर के नीचे जुड़ै, तो बस एक छोटी टांग दिखै सै।','Jad ra kise akshar ke neeche judai, to bas ek chhoti taang dikhai sai.']]));
L11.push(syFind(SY11[0],SY11));
L11.push(matraStep('ट','्र','ट्र',['नीचे र की टांग','neeche ra ki taang'],'ta','tra',[['ट मैं र की टांग थोड़ी अलग दिखै सै।','Ta main ra ki taang thodi alag dikhai sai.']]));
L11.push(syFind(SY11[1],SY11));
L11.push(matraStep('र्','म','र्म',['ऊपर र की टोपी','oopar ra ki topi'],'r','rma',[['आधा र अगले अक्षर के ऊपर टोपी बण जावै सै।','Aadha ra agle akshar ke oopar topi ban jaavai sai.'],['बोलो पहलां र, फेर म।','Bolo pahlaan ra, pher ma.']]));
L11.push(syFind(SY11[2],SY11));
L11.push(...wordSteps(W11,W11));
L11.push(typeStep(W11[2],['ट','्','र','े','न'],[['ट','ta'],['हलंत','halant'],['र','ra'],['ए की मात्रा','e ki maatra'],['न','na']],['ट','्','र','े','न','ै']));
L11.push(typeStep(W11[1],['न','ि','क','ा','स'],[['न','na'],['छोटी इ की मात्रा, अक्षर के बाद दबाओ','chhoti i ki maatra, akshar ke baad dabaao'],['क','ka'],['आ की मात्रा','aa ki maatra'],['स','sa']],['न','ि','क','ा','स','ी']));
L11.push(enIntro(EN11[0]),enIntro(EN11[1]),enRead(EN11[0],EN11),enRead(EN11[1],EN11));
L11.push(signStep(W11[0],W11,'road',['प्र... वे... श... प्रवेश','pra... ve... sha... pravesh'],['दरवाजे पै के लिख्या सै? फोटू पै हाथ लगाओ।','Darwaaje pai ke likhya sai? Photu pai haath lagaao.'],['प्रवेश! भीतर इड़ै तै जाओ।','Pravesh! Bheetar idai tai jaao.']));
L11.push(signStep(W11[1],W11,'stall',['नि... का... स... निकास','ni... kaa... sa... nikaas'],['इस बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Is board pai ke likhya sai? Photu pai haath lagaao.'],['निकास! बाहर इड़ै तै जाओ।','Nikaas! Baahar idai tai jaao.']));
L11.push(signStep(W11[4],W11,'',['शौ... चा... ल... य... शौचालय','shau... chaa... la... ya... shauchaalay'],['स्टेशन पै यो बोर्ड के कहवै सै? फोटू पै हाथ लगाओ।','Station pai yo board ke kahvai sai? Photu pai haath lagaao.'],['शौचालय! इब पूछणा ना पड़ैगा।','Shauchaalay! Ib poochhna na padaiga.']));

// Lesson 12 (curriculum week 10, addresses and routes): new letters झ ष, the dot under a letter (ज़),
// words गली मकान बाएं दाएं बाज़ार, house and lane numbers, bus boards. English ONE WAY, NO PARKING.
const L12L=[
 {k:'झ',st:'jha',w:'झंडा',wt:'jhanda',p:'flag'},
 {k:'ष',st:'sha',w:'ऋषिकेश',wt:'Rishikesh',p:'bridge',cap:'ऋषिकेश'}
];
const SY12=[{k:'ली',st:'lee'},{k:'बा',st:'baa'},{k:'दा',st:'daa'},{k:'ज़ा',st:'zaa'},{k:'ला',st:'laa'},{k:'जा',st:'jaa'}];
const W12=[
 {w:'गली',wt:'gali',p:'lane',parts:[['ग','ga'],['ली','lee']]},
 {w:'मकान',wt:'makaan',p:'house',parts:[['म','ma'],['का','kaa'],['न','na']]},
 {w:'बाएं',wt:'baayen',p:'left',parts:[['बा','baa'],['एं','en']]},
 {w:'दाएं',wt:'daayen',p:'right',parts:[['दा','daa'],['एं','en']]},
 {w:'बाज़ार',wt:'baazaar',p:'market',parts:[['बा','baa'],['ज़ा','zaa'],['र','ra']]}
];
const BUS12=[{w:'हरिद्वार',wt:'Haridwaar'},{w:'ऋषिकेश',wt:'Rishikesh'},{w:'देहरादून',wt:'Dehradoon'}];
const EN12=[{w:'ONE WAY',say:'वन वे',sayR:'one way',hi:'एक तरफ़ा, बस एक ओड़ जाओ',hiR:'ek tarfa, bas ek od jaao',p:'oneway',line:['वन वे पै उल्टी ओड़ गाड़ी ना ले जाओ, चालान कटैगा।','One way pai ulti od gaadi na le jaao, chaalaan kataiga.']},
 {w:'NO PARKING',say:'नो पार्किंग',sayR:'no parking',hi:'इड़ै गाड़ी ना खड़ी करो',hiR:'idai gaadi na khadi karo',p:'noparking',line:['नो पार्किंग मैं गाड़ी खड़ी करी तो उठा ले जावैंगे।','No parking main gaadi khadi kari to utha le jaavainge.']},
 {w:'STOP',p:'stopsign',hi:'रुको',hiR:'ruko'}];
const L12=[];
L12L.forEach(x=>L12.push({...introL(x),...(x.cap?{cap:x.cap,prompt:[['यो सै '+x.k+'।',`Yo sai ${x.st}.`],[x.w+' मैं सै '+x.k+'।',`${x.wt} main sai ${x.st}.`]]}:{})}));
L12.push(l1Find(L12L[0],[...L12L,L7L[0]]),l1Find(L12L[1],[...L12L,L6L[0]]));
L12.push(matraStep('ज','़','ज़',['नीचे की बिंदी','neeche ki bindi'],'ja','za',[['नीचे बिंदी लाग्गै तो ज की जगह ज़ बोलो, जैसे बाज़ार।','Neeche bindi laaggai to ja ki jagah za bolo, jaise baazaar.']]));
L12.push(...wordSteps(W12,W12));
L12.push(typeStep(W12[0],['ग','ल','ी'],[['ग','ga'],['ल','la'],['बड़ी ई की मात्रा','badi ee ki maatra']],['ग','ल','ी','ि','म','न']));
L12.push(typeStep(W12[1],['म','क','ा','न'],[['म','ma'],['क','ka'],['आ की मात्रा','aa ki maatra'],['न','na']],['म','क','ा','न','ग','ल']));
L12.push(numStep('मकान 42, गली 7',['7','42','4'],'7',['पते मैं गली का नंबर कौण सा सै? हाथ लगाओ।','Pate main gali ka number kaun sa sai? Haath lagaao.'],['गली सात! मकान बयालीस।','Gali saat! Makaan bayaalees.']));
L12.push(numStep('गली 3, मकान 15',['3','15','5'],'15',['इस पते मैं मकान का नंबर कौण सा सै? हाथ लगाओ।','Is pate main makaan ka number kaun sa sai? Haath lagaao.'],['मकान पंद्रह! इब पता ढूंढ ल्योगे।','Makaan pandrah! Ib pata dhoondh lyoge.']));
BUS12.forEach((x,n)=>{if(n<2)L12.push(earWord(x,BUS12,[[`बस ${x.w} जावैगी। आगे के बोर्ड पै ${x.w} कित लिख्या सै? हाथ लगाओ।`,`Bus ${x.wt} jaavaigi. Aage ke board pai ${x.wt} kit likhya sai? Haath lagaao.`]],[[x.w+'! सही बस पकड़ ली।',x.wt+'! Sahi bus pakad li.']]))});
L12.push(enIntro(EN12[0]),enIntro(EN12[1]),enRead(EN12[1],EN12));
L12.push(signStep(W12[2],W12,'road',['बा... एं... बाएं','baa... en... baayen'],['सड़क के बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Sadak ke board pai ke likhya sai? Photu pai haath lagaao.'],['बाएं! गाड़ी बाएं हाथ मोड़ो।','Baayen! Gaadi baayen haath modo.']));

// Lesson 13 (curriculum week 11, medicine labels): the joins त्र (in मात्रा, dose) and श्री (before names and addresses),
// words गोली सुबह शाम रात मात्रा ठंडा, reading when and how often to take a medicine. English EXP, MRP.
const SY13=[{k:'गो',st:'go'},{k:'सु',st:'su'},{k:'शा',st:'shaa'},{k:'त्रा',st:'traa'},{k:'श्री',st:'shree'},{k:'रा',st:'raa'}];
const W13=[
 {w:'गोली',wt:'goli',p:'pill',parts:[['गो','go'],['ली','lee']]},
 {w:'सुबह',wt:'subah',p:'morning',parts:[['सु','su'],['ब','ba'],['ह','ha']]},
 {w:'शाम',wt:'shaam',p:'evening',parts:[['शा','shaa'],['म','ma']]},
 {w:'रात',wt:'raat',p:'night',parts:[['रा','raa'],['त','ta']]},
 {w:'मात्रा',wt:'maatra',p:'spoon',parts:[['मा','maa'],['त्रा','traa']]},
 {w:'ठंडा',wt:'thanda',p:'cold',parts:[['ठं','than'],['डा','daa']]}
];
const EN13=[{w:'EXP',say:'ई एक्स पी',sayR:'E X P',hi:'इस तारीख तक ठीक',hiR:'is taareekh tak theek',p:'strip',line:['ई एक्स पी के आगे की तारीख निकल गई, तो दवा ना खाओ।','E X P ke aage ki taareekh nikal gayi, to dawa na khaao.']},
 {w:'MRP',say:'एम आर पी',sayR:'M R P',hi:'सबतै ज़्यादा दाम',hiR:'sabtai zyaada daam',p:'mrp',line:['एम आर पी तै ज़्यादा कोई पैसे मांगै, तो ना दो।','M R P tai zyaada koi paise maangai, to na do.']},
 {w:'गोली',p:'pill',hi:'गोली',hiR:'goli'}];
const L13=[];
L13.push(matraStep('त','्र','त्र',['नीचे र की टांग','neeche ra ki taang'],'ta','tra',[['त अर र मिलैं तो यो नया रूप बणै सै: त्र।','Ta ar ra milain to yo naya roop banai sai: tra.']]));
L13.push(syFind(SY13[3],SY13));
L13.push({t:'intro',learn:'join',text:'श्री',pic:'house',cap:'<b>श्री</b> राम',tapA:[['श्री','shree']],tapB:[['श्री राम','shree raam']],
 prompt:[['यो सै श्री। श अर र मिल कै बणै।','Yo sai shree. Sha ar ra mil kai banai.'],['पते अर नाम तै पहलां लिखैं सैं, जैसे श्री राम।','Pate ar naam tai pahlaan likhain sain, jaise shree raam.']]});
L13.push(...wordSteps(W13,W13));
L13.push(typeStep(W13[0],['ग','ो','ल','ी'],[['ग','ga'],['ओ की मात्रा','o ki maatra'],['ल','la'],['बड़ी ई की मात्रा','badi ee ki maatra']],['ग','ो','ल','ी','ौ','ि']));
L13.push(typeStep(W13[3],['र','ा','त'],[['र','ra'],['आ की मात्रा','aa ki maatra'],['त','ta']],['र','ा','त','श','म','ो']));
L13.push(numStep('सुबह 1 गोली, रात 1 गोली',['1','2','3'],'2',['दिन मैं कितनी गोली खाणी सैं? हाथ लगाओ।','Din main kitni goli khaani sain? Haath lagaao.'],['दो! एक सुबह, एक रात।','Do! Ek subah, ek raat.']));
L13.push(signStep(W13[2],W13.slice(1,4),'',['शा... म... शाम','shaa... ma... shaam'],['दवा के पत्ते पै के लिख्या सै? दवा कद खाणी सै? फोटू पै हाथ लगाओ।','Dawa ke patte pai ke likhya sai? Dawa kad khaani sai? Photu pai haath lagaao.'],['शाम! दवा शाम नै खाओ।','Shaam! Dawa shaam nai khaao.']));
L13.push(enIntro(EN13[0]),enIntro(EN13[1]),enRead(EN13[0],EN13),enRead(EN13[1],EN13));

// Lesson 14: review of signboards, addresses and medicine (lessons 10 to 13). No new letters.
const RV2=[W10[0],W10[1],W11[0],W11[1],W11[4],W11[3],W12[0],W12[2],W12[3],W12[4],W13[0],W13[3],W10[3],W11[2]];
const CLS2=['rail','hosp','road','stall','','','road','road','road','stall','','','','rail'];
const rvSign2=(x,cls)=>({t:'choose',head:{kind:'sign',[cls]:1,text:x.w,tap:[[x.parts.map(p=>p[0]).join('... ')+'... '+x.w,x.parts.map(p=>p[1]).join('... ')+'... '+x.wt]]},
 opts:()=>[x,...shuffle(RV2.filter(o=>o!==x&&o.p!==x.p)).slice(0,2)].map(wPic),ok:x.p,
 prompt:[['बोर्ड पै के लिख्या सै? पढ़ कै सही फोटू पै हाथ लगाओ।','Board pai ke likhya sai? Padh kai sahi photu pai haath lagaao.']],after:[[x.w+'!',x.wt+'!']]});
const RVEN2=[EN10[0],EN10[1],EN11[0],EN11[1],EN12[0],EN12[1],EN13[0],EN13[1]];
const L14=[
 {t:'intro',learn:'review',text:'स्टेशन',en:1,pic:'station',cap:'आज <b>सफ़र</b> की तैयारी',tapA:[['स्टे... श... न... स्टेशन','ste... sha... na... station']],tapB:[['स्टेशन','station']],
  prompt:[['आज कोई नया अक्षर ना। आज सफ़र पै चालांगे: स्टेशन, अस्पताल, पता अर दवा, सारे बोर्ड पढ़ांगे।','Aaj koi naya akshar na. Aaj safar pai chaalaange: station, aspataal, pata ar dawa, saare board padhaange.']]}
];
{let e=0;RV2.forEach((x,n)=>{L14.push(rvSign2(x,CLS2[n]));if(n%4===3&&e<RVEN2.length)L14.push(enRead(RVEN2[e++],RVEN2),enRead(RVEN2[e++],RVEN2))});}
L14.push(earWord(BUS12[2],BUS12,[['बस देहरादून जावैगी। बोर्ड पै देहरादून कित लिख्या सै? हाथ लगाओ।','Bus Dehradoon jaavaigi. Board pai Dehradoon kit likhya sai? Haath lagaao.']],[['देहरादून! सही बस।','Dehradoon! Sahi bus.']]));
L14.push(numStep('मकान 8, गली 21',['8','21','12'],'21',['इस पते मैं गली का नंबर कौण सा सै? हाथ लगाओ।','Is pate main gali ka number kaun sa sai? Haath lagaao.'],['गली इक्कीस!','Gali ikkees!']));
L14.push(numStep('सुबह 1, शाम 1, रात 1',['1','2','3'],'3',['दिन मैं कितनी बार दवा खाणी सै? हाथ लगाओ।','Din main kitni baar dawa khaani sai? Haath lagaao.'],['तीन बार! सुबह, शाम अर रात।','Teen baar! Subah, shaam ar raat.']));

// ---- lessons 15 to 19 (curriculum weeks 12 to 15): forms, driver papers, the bank app, warnings and safe messages ----
Object.assign(PIC,{
father:`<svg viewBox="0 0 120 120"><circle cx="60" cy="34" r="20" fill="#f1c27d" ${S5}/><path d="M42 30q2-18 18-18t18 18q-6-6-18-6t-18 6z" fill="#1d1a4d"/><path d="M48 44q12 8 24 0" fill="none" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/><path d="M20 112q0-48 40-48t40 48z" fill="#1257b8" ${S5}/><path d="M60 66v46" stroke="#fff" stroke-width="4"/></svg>`,
cake:`<svg viewBox="0 0 120 120"><rect x="18" y="60" width="84" height="44" rx="6" fill="#ff8fa3" ${S5}/><path d="M18 74q10 8 21 0t21 0 21 0 21 0" fill="none" stroke="#fff" stroke-width="5"/><rect x="10" y="102" width="100" height="10" rx="4" fill="#c9d6e3" ${S4}/><g ${S4} fill="#ffd23f"><rect x="34" y="38" width="8" height="22"/><rect x="56" y="38" width="8" height="22"/><rect x="78" y="38" width="8" height="22"/></g><g fill="#ff8a1d"><path d="M38 20q6 8 0 14-6-6 0-14zM60 20q6 8 0 14-6-6 0-14zM82 20q6 8 0 14-6-6 0-14z"/></g></svg>`,
signpen:`<svg viewBox="0 0 120 120"><rect x="8" y="26" width="104" height="68" rx="6" fill="#fffaf0" ${S5}/><path d="M18 74q8-26 16-4t14-6 12 8 10-10 14 8" fill="none" stroke="#1257b8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 84h80" stroke="#1d1a4d" stroke-width="3" stroke-dasharray="6 5"/><path d="M84 66 108 20l8 4-24 46-10 6z" fill="#ffd23f" ${S4}/></svg>`,
challan:`<svg viewBox="0 0 120 120"><path d="M24 8h72v104l-12-8-12 8-12-8-12 8-12-8-12 8z" fill="#fff" ${S5}/><path d="M36 28h48M36 44h48M36 60h30" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/><circle cx="78" cy="82" r="14" fill="#e8251a" ${S4}/><path d="M72 76h12M72 82h12M76 76q8 0 0 12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
toll:`<svg viewBox="0 0 120 120"><rect x="8" y="34" width="34" height="74" fill="#ffd23f" ${S5}/><rect x="14" y="44" width="22" height="18" fill="#dff3ff" ${S4}/><path d="M4 34h42l-6-14H10z" fill="#e8251a" ${S5}/><path d="M42 72h70" stroke="#1d1a4d" stroke-width="14" stroke-linecap="round"/><path d="M42 72h70" stroke="#fff" stroke-width="8" stroke-dasharray="10 10"/><circle cx="42" cy="72" r="7" fill="#e8251a" ${S4}/></svg>`,
parking:`<svg viewBox="0 0 120 120"><rect x="16" y="10" width="88" height="88" rx="12" fill="#1257b8" ${S5}/><path d="M46 84V28h20a15 15 0 0 1 0 30H46" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round"/><path d="M60 98v18" stroke="#1d1a4d" stroke-width="7"/></svg>`,
slow:`<svg viewBox="0 0 120 120"><path d="M60 8 112 104H8z" fill="#fff" stroke="#e8251a" stroke-width="9" stroke-linejoin="round"/><path d="M34 90q0-22 22-22 20 0 20 16 0 10-10 10H34z" fill="#c07a3a" ${S4}/><circle cx="56" cy="82" r="8" fill="#ffd23f" ${S4}/><path d="M76 90h10q4-10-2-14M84 76l2-8M88 78l6-6" fill="none" ${S4} stroke-linecap="round"/></svg>`,
tick:`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="#1f9d55" ${S5}/><path d="M34 62l18 18 36-38" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
cross:`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="#e8251a" ${S5}/><path d="M40 40l40 40M80 40 40 80" stroke="#fff" stroke-width="12" stroke-linecap="round"/></svg>`,
pay:`<svg viewBox="0 0 120 120"><rect x="34" y="6" width="52" height="108" rx="10" fill="#2b2b2b" ${S5}/><rect x="40" y="18" width="40" height="80" rx="3" fill="#dff3ff"/><circle cx="60" cy="52" r="16" fill="#1f9d55" ${S4}/><path d="M53 45h14M53 51h14M57 45q10 0 0 14l8 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="46" y="76" width="28" height="12" rx="6" fill="#1257b8"/></svg>`,
send:`<svg viewBox="0 0 120 120"><rect x="10" y="16" width="44" height="88" rx="8" fill="#2b2b2b" ${S5}/><rect x="15" y="26" width="34" height="64" rx="3" fill="#dff3ff"/><path d="M56 60h44" stroke="#1f9d55" stroke-width="10" stroke-linecap="round"/><path d="M88 44l18 16-18 16" fill="none" stroke="#1f9d55" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><rect x="22" y="48" width="20" height="14" rx="2" fill="#7cc576" ${S4}/></svg>`,
warn:`<svg viewBox="0 0 120 120"><path d="M60 8 114 106H6z" fill="#ffd23f" stroke="#1d1a4d" stroke-width="7" stroke-linejoin="round"/><path d="M60 40v34" stroke="#1d1a4d" stroke-width="11" stroke-linecap="round"/><circle cx="60" cy="90" r="7" fill="#1d1a4d"/></svg>`,
bolt:`<svg viewBox="0 0 120 120"><path d="M60 6 116 108H4z" fill="#ffd23f" stroke="#1d1a4d" stroke-width="7" stroke-linejoin="round"/><path d="M66 34 44 74h16l-6 26 24-40H62z" fill="#1d1a4d"/></svg>`,
bulb:`<svg viewBox="0 0 120 120"><path d="M60 8a34 34 0 0 0-20 62v14h40V70A34 34 0 0 0 60 8z" fill="#ffd23f" ${S5}/><rect x="42" y="84" width="36" height="20" rx="4" fill="#9aa5b1" ${S4}/><path d="M50 112h20" stroke="#1d1a4d" stroke-width="6" stroke-linecap="round"/><path d="M52 70V52l8 8 8-8v18" fill="none" stroke="#c0601a" stroke-width="4" stroke-linejoin="round"/></svg>`,
poison:`<svg viewBox="0 0 120 120"><path d="M48 8h24v18l14 14v68q0 6-6 6H40q-6 0-6-6V40l14-14z" fill="#7d3c98" ${S5}/><circle cx="60" cy="64" r="14" fill="#fff" ${S4}/><circle cx="55" cy="62" r="3" fill="#1d1a4d"/><circle cx="65" cy="62" r="3" fill="#1d1a4d"/><path d="M42 86l36 14M78 86 42 100" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`,
child:`<svg viewBox="0 0 120 120"><circle cx="60" cy="38" r="22" fill="#f1c27d" ${S5}/><path d="M38 34q4-20 22-20t22 20q-10-8-22-8t-22 8z" fill="#1d1a4d"/><circle cx="52" cy="40" r="3" fill="#1d1a4d"/><circle cx="68" cy="40" r="3" fill="#1d1a4d"/><path d="M52 48q8 6 16 0" fill="none" stroke="#1d1a4d" stroke-width="4" stroke-linecap="round"/><path d="M30 112q0-46 30-46t30 46z" fill="#ff8a1d" ${S5}/></svg>`,
shake:`<svg viewBox="0 0 120 120"><g transform="rotate(-14 60 64)"><path d="M50 10h20v14q14 6 14 22v58q0 6-6 6H42q-6 0-6-6V46q0-16 14-22z" fill="#1f9d55" ${S5}/><rect x="40" y="56" width="40" height="28" fill="#fff" ${S4}/></g><path d="M14 40q-8 20 0 40M24 46q-5 14 0 28M106 40q8 20 0 40M96 46q5 14 0 28" fill="none" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/></svg>`
});
// A form line or a warning board: like signStep, but the board can say more than the word (पिता का नाम, कृपया धीरे चलें).
const boardStep=(text,x,set,cls,tap,prompt,after)=>({t:'choose',head:{kind:'sign',[cls]:1,text,tap:[tap]},opts:()=>pickN(set.filter(o=>o===x||o.p!==x.p),x,2).map(wPic),ok:x.p,prompt:[prompt],after:[after]});
// Review boards for any word list: the parts are spoken slowly, and the wrong pictures come from the same list.
const rvSignOf=(set)=>(x,cls)=>({t:'choose',head:{kind:'sign',[cls]:1,text:x.w,tap:[[x.parts.map(p=>p[0]).join('... ')+'... '+x.w,x.parts.map(p=>p[1]).join('... ')+'... '+x.wt]]},
 opts:()=>[x,...shuffle(set.filter(o=>o!==x&&o.p!==x.p)).slice(0,2)].map(wPic),ok:x.p,
 prompt:[['बोर्ड पै के लिख्या सै? पढ़ कै सही फोटू पै हाथ लगाओ।','Board pai ke likhya sai? Padh kai sahi photu pai haath lagaao.']],after:[[x.w+'!',x.wt+'!']]});
// Half letters and र joins were the hardest in lessons 10 and 11, so every new lesson brings two of those words back.
const OLDHARD=[W10[0],W10[1],W10[2],W10[3],W11[0],W11[2],W11[3]];
const rvOld=rvSignOf(OLDHARD);

// Lesson 15 (curriculum week 12, forms): the join क्ष (in हस्ताक्षर), the form words पिता जन्म तिथि हस्ताक्षर फ़ोन,
// reading which box of a form asks for what. English NAME, DATE.
const SY15=[{k:'क्ष',st:'ksha'},{k:'न्म',st:'nma'},{k:'थि',st:'thi'},{k:'पि',st:'pi'},{k:'ति',st:'ti'},{k:'स्ता',st:'staa'}];
const W15=[
 {w:'पिता',wt:'pita',p:'father',parts:[['पि','pi'],['ता','taa']]},
 {w:'जन्म',wt:'janm',p:'cake',parts:[['ज','ja'],['न्म','nma']]},
 {w:'तिथि',wt:'tithi',p:'calendar',parts:[['ति','ti'],['थि','thi']]},
 {w:'हस्ताक्षर',wt:'hastaakshar',p:'signpen',parts:[['ह','ha'],['स्ता','staa'],['क्ष','ksha'],['र','ra']]},
 {w:'फ़ोन',wt:'phone',p:'phone',parts:[['फ़ो','pho'],['न','na']]}
];
const EN15=[{w:'NAME',say:'नेम',sayR:'name',hi:'नाम',hiR:'naam',p:'idcard',line:['फ़ॉर्म पै नेम लिख्या हो, तो उड़ै अपणा नाम भरो।','Form pai name likhya ho, to udai apna naam bharo.']},
 {w:'DATE',say:'डेट',sayR:'date',hi:'तारीख',hiR:'taareekh',p:'calendar',line:['डेट मतलब तारीख।','Date matlab taareekh.']},
 {w:'MOBILE',p:'phone',hi:'फ़ोन',hiR:'phone'}];
const L15=[];
L15.push({t:'intro',learn:'join',text:'क्ष',pic:'signpen',cap:'हस्ता<b>क्ष</b>र',tapA:[['क्ष','ksha']],tapB:[['हस्ताक्षर','hastaakshar']],
 prompt:[['यो सै क्ष। क अर ष मिल कै बणै, पर शकल नई हो जावै सै।','Yo sai ksha. Ka ar sha mil kai banai, par shakal nayi ho jaavai sai.'],['हस्ताक्षर मैं सै क्ष।','Hastaakshar main sai ksha.']]});
L15.push(syFind(SY15[0],SY15));
L15.push({t:'build',learn:'join',x:{w:'न्म',wt:'nma',p:'cake',parts:[['न्','n'],['म','ma']]},prompt:[['आधा न अर पूरा म मिल कै बणै न्म।','Aadha na ar poora ma mil kai banai nma.'],['न्म... जन्म मैं।','nma... janm main.']]});
L15.push(syFind(SY15[1],SY15));
L15.push(...wordSteps(W15,W15));
L15.push(typeStep(W15[0],['प','ि','त','ा'],[['प','pa'],['छोटी इ की मात्रा, अक्षर के बाद दबाओ','chhoti i ki maatra, akshar ke baad dabaao'],['त','ta'],['आ की मात्रा','aa ki maatra']],['प','ि','त','ा','ी','थ']));
L15.push(typeStep(W15[1],['ज','न','्','म'],[['ज','ja'],['न','na'],['हलंत, आधा करण आली लकीर','halant, aadha karan aali lakeer'],['म','ma']],['ज','न','्','म','ा','ग']));
L15.push(boardStep('पिता का नाम',W15[0],W15,'form',['पि... ता... पिता का नाम','pi... taa... pita ka naam'],['फ़ॉर्म के इस खाने मैं के भरणा सै? फोटू पै हाथ लगाओ।','Form ke is khaane main ke bharna sai? Photu pai haath lagaao.'],['पिता का नाम! उड़ै बाबू जी का नाम लिखो।','Pita ka naam! Udai baabu ji ka naam likho.']));
L15.push(boardStep('जन्म तिथि',W15[1],W15,'form',['जन्म... तिथि','janm... tithi'],['इस खाने मैं के भरणा सै? फोटू पै हाथ लगाओ।','Is khaane main ke bharna sai? Photu pai haath lagaao.'],['जन्म तिथि! जिस दिन थम पैदा होए, वा तारीख।','Janm tithi! Jis din tham paida hoye, vaa taareekh.']));
L15.push(boardStep('हस्ताक्षर',W15[3],W15,'form',['ह... स्ता... क्ष... र... हस्ताक्षर','ha... staa... ksha... ra... hastaakshar'],['इस खाने मैं के करणा सै? फोटू पै हाथ लगाओ।','Is khaane main ke karna sai? Photu pai haath lagaao.'],['हस्ताक्षर! इड़ै अपणे दस्तखत करो।','Hastaakshar! Idai apne dastakhat karo.']));
L15.push(numStep('जन्म तिथि 12.05.1990',['12','05','1990'],'1990',['जन्म का साल कौण सा सै? हाथ लगाओ।','Janm ka saal kaun sa sai? Haath lagaao.'],['उन्नीस सौ नब्बे! साल सबतै पाछै लिख्या जावै सै।','Unnees sau nabbe! Saal sabtai paachhai likhya jaavai sai.']));
L15.push(enIntro(EN15[0]),enIntro(EN15[1]),enRead(EN15[0],EN15),enRead(EN15[1],EN15));
L15.push(rvOld(W10[1],'hosp'),rvOld(W11[0],'road'));

// Lesson 16 (curriculum week 12, driver papers and the road): the vowel letter इ, the sign ृ (कृ in कृपया),
// words कृपया लाइसेंस बीमा चालान टोल पार्किंग, boards like कृपया धीरे चलें. English PARKING, SLOW.
const L16L=[{k:'इ',st:'i',w:'इंजन',wt:'injan',p:'train'}];
const SY16=[{k:'कृ',st:'kri'},{k:'र्किं',st:'rkin'},{k:'सें',st:'sen'},{k:'टो',st:'to'},{k:'बी',st:'bee'},{k:'चा',st:'chaa'}];
const W16=[
 {w:'कृपया',wt:'kripya',p:'hand',parts:[['कृ','kri'],['प','pa'],['या','yaa']]},
 {w:'लाइसेंस',wt:'license',p:'idcard',parts:[['ला','laa'],['इ','i'],['सें','sen'],['स','sa']]},
 {w:'बीमा',wt:'beema',p:'umbrella',parts:[['बी','bee'],['मा','maa']]},
 {w:'चालान',wt:'chaalaan',p:'challan',parts:[['चा','chaa'],['ला','laa'],['न','na']]},
 {w:'टोल',wt:'toll',p:'toll',parts:[['टो','to'],['ल','la']]},
 {w:'पार्किंग',wt:'parking',p:'parking',parts:[['पा','paa'],['र्किं','rkin'],['ग','ga']]}
];
const SLOW16={w:'धीरे',wt:'dheere',p:'slow',parts:[['धी','dhee'],['रे','re']]};
const EN16=[{w:'PARKING',say:'पार्किंग',sayR:'parking',hi:'गाड़ी खड़ी करण की जगह',hiR:'gaadi khadi karan ki jagah',p:'parking',line:['पी आला नीला बोर्ड मतलब इड़ै गाड़ी खड़ी कर सको सो।','P aala neela board matlab idai gaadi khadi kar sako so.']},
 {w:'SLOW',say:'स्लो',sayR:'slow',hi:'धीरे',hiR:'dheere',p:'slow',line:['स्लो मतलब गाड़ी धीरे चलाओ।','Slow matlab gaadi dheere chalaao.']},
 {w:'TOLL',p:'toll',hi:'टोल',hiR:'toll'}];
const L16=[];
L16.push(introL(L16L[0]),l1Find(L16L[0],[...L16L,{k:'ए',st:'e'},{k:'अ',st:'a'}]));
L16.push(matraStep('क','ृ','कृ',['ऋ की मात्रा, नीचे छोटा सा हुक','ri ki maatra, neeche chhota sa hook'],'ka','kri',[['ऋ की मात्रा नीचे लाग्गै सै, अर बोलो री।','Ri ki maatra neeche laaggai sai, ar bolo ri.']]));
L16.push(syFind(SY16[0],SY16));
L16.push(...wordSteps(W16,W16));
L16.push(typeStep(W16[4],['ट','ो','ल'],[['ट','ta'],['ओ की मात्रा','o ki maatra'],['ल','la']],['ट','ो','ल','ौ','ड','न']));
L16.push(typeStep(W16[2],['ब','ी','म','ा'],[['ब','ba'],['बड़ी ई की मात्रा','badi ee ki maatra'],['म','ma'],['आ की मात्रा','aa ki maatra']],['ब','ी','म','ा','ि','न']));
L16.push(boardStep('कृपया धीरे चलें',SLOW16,[SLOW16,W16[4],W16[5]],'warn',['कृपया... धीरे... चलें','kripya... dheere... chalen'],['सड़क के इस बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Sadak ke is board pai ke likhya sai? Photu pai haath lagaao.'],['धीरे चलें! इड़ै गाड़ी धीरे चलाओ।','Dheere chalen! Idai gaadi dheere chalaao.']));
L16.push(signStep(W16[5],W16,'bank',['पा... र्किं... ग... पार्किंग','paa... rkin... ga... parking'],['इस बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Is board pai ke likhya sai? Photu pai haath lagaao.'],['पार्किंग! इड़ै गाड़ी खड़ी कर सको सो।','Parking! Idai gaadi khadi kar sako so.']));
L16.push(numStep('टोल ₹ 65',['6','65','56'],'65',['टोल पै कितने रुपये देणे सैं? हाथ लगाओ।','Toll pai kitne rupaye dene sain? Haath lagaao.'],['पैंसठ रुपये!','Painsath rupaye!']));
L16.push(enIntro(EN16[0]),enIntro(EN16[1]),enRead(EN16[1],EN16));
L16.push(rvOld(W11[2],'rail'),rvOld(W10[0],'rail'));

// Lesson 17 (curriculum week 13, the bank app): words भुगतान राशि भेजें सफल विफल शेष, as UPI apps show them
// (भुगतान सफल, शेष राशि). Reading the amount before paying. English UPI, PIN. Practice only: no real app, no payment.
const SY17=[{k:'भु',st:'bhu'},{k:'शि',st:'shi'},{k:'जें',st:'jen'},{k:'वि',st:'vi'},{k:'शे',st:'she'},{k:'फ',st:'pha'}];
const W17=[
 {w:'भुगतान',wt:'bhugtaan',p:'pay',parts:[['भु','bhu'],['ग','ga'],['ता','taa'],['न','na']]},
 {w:'राशि',wt:'raashi',p:'cash',parts:[['रा','raa'],['शि','shi']]},
 {w:'भेजें',wt:'bhejen',p:'send',parts:[['भे','bhe'],['जें','jen']]},
 {w:'सफल',wt:'saphal',p:'tick',parts:[['स','sa'],['फ','pha'],['ल','la']]},
 {w:'विफल',wt:'viphal',p:'cross',parts:[['वि','vi'],['फ','pha'],['ल','la']]},
 {w:'शेष',wt:'shesh',p:'passbook',parts:[['शे','she'],['ष','sha']]}
];
const EN17=[{w:'UPI',say:'यू पी आई',sayR:'U P I',hi:'फ़ोन तै पैसे भेजण का तरीका',hiR:'phone tai paise bhejan ka tareeka',p:'pay',line:['यू पी आई तै फ़ोन पै पैसे भेजो अर लो।','U P I tai phone pai paise bhejo ar lo.']},
 {w:'PIN',say:'पिन',sayR:'pin',hi:'गुप्त नंबर',hiR:'gupt number',p:'keypad',line:['पिन किसे नै ना बताओ, बैंक आले नै भी ना।','Pin kise nai na bataao, bank aale nai bhi na.']},
 {w:'BANK',p:'bankb',hi:'बैंक',hiR:'bank'}];
const L17=[{t:'intro',learn:'review',text:'₹',pic:'pay',cap:'फ़ोन तै <b>भुगतान</b>',tapA:[['रुपया','rupaya']],tapB:[['भुगतान','bhugtaan']],
 prompt:[['आज फ़ोन के बैंक के शब्द सीखांगे। यो बस अभ्यास सै, असली पैसे ना जावैंगे।','Aaj phone ke bank ke shabd seekhaange. Yo bas abhyaas sai, asli paise na jaavainge.']]}];
L17.push(syFind(SY17[3],SY17),syFind(SY17[4],SY17));
L17.push(...wordSteps(W17,W17));
L17.push(typeStep(W17[3],['स','फ','ल'],[['स','sa'],['फ','pha'],['ल','la']],['स','फ','ल','श','प','म']));
L17.push(typeStep(W17[1],['र','ा','श','ि'],[['र','ra'],['आ की मात्रा','aa ki maatra'],['श','sha'],['छोटी इ की मात्रा, अक्षर के बाद दबाओ','chhoti i ki maatra, akshar ke baad dabaao']],['र','ा','श','ि','ी','स']));
L17.push(boardStep('भुगतान सफल',W17[3],[W17[3],W17[4],W17[2]],'bank',['भुगतान... सफल','bhugtaan... saphal'],['फ़ोन पै यो लिख्या आया। पैसे गए के ना? फोटू पै हाथ लगाओ।','Phone pai yo likhya aaya. Paise gaye ke na? Photu pai haath lagaao.'],['सफल! पैसे पहुँच गए।','Saphal! Paise pahunch gaye.']));
L17.push(boardStep('भुगतान विफल',W17[4],[W17[3],W17[4],W17[2]],'bank',['भुगतान... विफल','bhugtaan... viphal'],['इब फ़ोन पै यो आया। पैसे गए के ना? फोटू पै हाथ लगाओ।','Ib phone pai yo aaya. Paise gaye ke na? Photu pai haath lagaao.'],['विफल! पैसे ना गए। दोबारा भेजण तै पहलां शेष राशि देखो।','Viphal! Paise na gaye. Dobaara bhejan tai pahlaan shesh raashi dekho.']));
L17.push(numStep('राशि ₹ 500',['50','500','5000'],'500',['कितने रुपये भेज रहे सो? पैसे भेजण तै पहलां राशि जरूर पढ़ो। हाथ लगाओ।','Kitne rupaye bhej rahe so? Paise bhejan tai pahlaan raashi jaroor padho. Haath lagaao.'],['पाँच सौ! सही राशि।','Paanch sau! Sahi raashi.']));
L17.push(numStep('शेष राशि ₹ 1200',['120','1200','12'],'1200',['खाते मैं कितने रुपये बचे सैं? हाथ लगाओ।','Khaate main kitne rupaye bache sain? Haath lagaao.'],['बारह सौ! शेष राशि मतलब खाते मैं बचे पैसे।','Baarah sau! Shesh raashi matlab khaate main bache paise.']));
L17.push(enIntro(EN17[0]),enIntro(EN17[1]),enRead(EN17[1],EN17));
L17.push(rvOld(W11[3],''),rvOld(W10[3],''));

// Lesson 18 (curriculum weeks 14 and 15, warnings, packets and safe messages): words सावधान ख़तरा बिजली ज़हर हिलाएं बच्चों,
// a bank SMS with an amount, and never telling anyone an OTP. English OTP, DANGER.
const SY18=[{k:'सा',st:'saa'},{k:'ख़',st:'kha'},{k:'बि',st:'bi'},{k:'ज़',st:'za'},{k:'हि',st:'hi'},{k:'च्चों',st:'chchon'}];
const W18=[
 {w:'सावधान',wt:'saavdhaan',p:'warn',parts:[['सा','saa'],['व','va'],['धा','dhaa'],['न','na']]},
 {w:'ख़तरा',wt:'khatra',p:'bolt',parts:[['ख़','kha'],['त','ta'],['रा','raa']]},
 {w:'बिजली',wt:'bijli',p:'bulb',parts:[['बि','bi'],['ज','ja'],['ली','lee']]},
 {w:'ज़हर',wt:'zahar',p:'poison',parts:[['ज़','za'],['ह','ha'],['र','ra']]},
 {w:'हिलाएं',wt:'hilaayen',p:'shake',parts:[['हि','hi'],['ला','laa'],['एं','en']]},
 {w:'बच्चों',wt:'bachchon',p:'child',parts:[['ब','ba'],['च्चों','chchon']]}
];
const EN18=[{w:'OTP',say:'ओ टी पी',sayR:'O T P',hi:'एक बार का गुप्त नंबर',hiR:'ek baar ka gupt number',p:'otp',line:['ओ टी पी किसे नै ना बताओ। बैंक कदे ना मांगता।','O T P kise nai na bataao. Bank kade na maangta.']},
 {w:'DANGER',say:'डेंजर',sayR:'danger',hi:'ख़तरा',hiR:'khatra',p:'bolt',line:['डेंजर मतलब ख़तरा, दूर रहो।','Danger matlab khatra, door raho.']},
 {w:'STOP',p:'stopsign',hi:'रुको',hiR:'ruko'}];
const L18=[];
L18.push(...wordSteps(W18,W18));
L18.push(typeStep(W18[2],['ब','ि','ज','ल','ी'],[['ब','ba'],['छोटी इ की मात्रा, अक्षर के बाद दबाओ','chhoti i ki maatra, akshar ke baad dabaao'],['ज','ja'],['ल','la'],['बड़ी ई की मात्रा','badi ee ki maatra']],['ब','ि','ज','ल','ी','ा']));
L18.push(typeStep(W18[3],['ज','़','ह','र'],[['ज','ja'],['नीचे की बिंदी','neeche ki bindi'],['ह','ha'],['र','ra']],['ज','़','ह','र','ं','स']));
L18.push(boardStep('ख़तरा! 440 वोल्ट',W18[1],W18,'warn',['ख़... त... रा... ख़तरा','kha... ta... raa... khatra'],['खंभे के इस बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Khambhe ke is board pai ke likhya sai? Photu pai haath lagaao.'],['ख़तरा! बिजली सै, हाथ ना लगाओ।','Khatra! Bijli sai, haath na lagaao.']));
L18.push(boardStep('बच्चों से दूर रखें',W18[5],[W18[5],W18[4],W13[5]],'form',['बच्चों... से... दूर... रखें','bachchon... se... door... rakhen'],['दवा के डिब्बे पै के लिख्या सै? फोटू पै हाथ लगाओ।','Dawa ke dibbe pai ke likhya sai? Photu pai haath lagaao.'],['बच्चों से दूर रखें! दवा ऊँची जगह राखो।','Bachchon se door rakhen! Dawa oonchi jagah raakho.']));
L18.push(boardStep('उपयोग से पहले हिलाएं',W18[4],[W18[5],W18[4],W13[5]],'form',['उपयोग से पहले... हिलाएं','upyog se pahle... hilaayen'],['शीशी पै के लिख्या सै? पहलां के करणा सै? फोटू पै हाथ लगाओ।','Sheeshi pai ke likhya sai? Pahlaan ke karna sai? Photu pai haath lagaao.'],['हिलाएं! पहलां शीशी नै हिलाओ, फेर दवा ल्यो।','Hilaayen! Pahlaan sheeshi nai hilaao, pher dawa lyo.']));
L18.push(numStep('आपके खाते में ₹ 800 जमा',['8','80','800'],'800',['बैंक का संदेसा आया। कितने रुपये जमा होए? हाथ लगाओ।','Bank ka sandesa aaya. Kitne rupaye jamaa hoye? Haath lagaao.'],['आठ सौ! जमा मतलब खाते मैं आए।','Aath sau! Jamaa matlab khaate main aaye.']));
L18.push(enIntro(EN18[0]),enIntro(EN18[1]),enRead(EN18[0],EN18));
L18.push(rvOld(W10[2],'road'),rvOld(W11[0],'road'));

// Lesson 19: review of lessons 15 to 18, plus the half-letter and र-join words and EXP/MRP from lessons 10 to 13.
const RV3=[W15[0],W15[3],W16[1],W16[2],W16[3],W16[5],W17[0],W17[3],W17[4],W18[0],W18[2],W18[3],W10[1],W11[2],W11[3],W10[0]];
const CLS3=['form','form','','','','bank','bank','bank','bank','warn','warn','warn','hosp','rail','','rail'];
const rvSign3=rvSignOf(RV3);
const RVEN3=[EN13[0],EN13[1],EN15[0],EN15[1],EN16[0],EN16[1],EN17[0],EN17[1],EN18[0],EN18[1]];
const L19=[
 {t:'intro',learn:'review',text:'हस्ताक्षर',en:1,pic:'signpen',cap:'आज सब <b>दोहराओ</b>',tapA:[['ह... स्ता... क्ष... र... हस्ताक्षर','ha... staa... ksha... ra... hastaakshar']],tapB:[['हस्ताक्षर','hastaakshar']],
  prompt:[['आज कोई नया शब्द ना। फ़ॉर्म, गाड़ी के कागज़, बैंक अर ख़तरे के बोर्ड, सब दोहरावांगे।','Aaj koi naya shabd na. Form, gaadi ke kaagaz, bank ar khatre ke board, sab dohraavaange.']]}
];
{let e=0;RV3.forEach((x,n)=>{L19.push(rvSign3(x,CLS3[n]));if(n%4===3&&e<RVEN3.length)L19.push(enRead(RVEN3[e++],RVEN3),enRead(RVEN3[e++],RVEN3))});}
L19.push(numStep('भुगतान ₹ 250',['25','250','2500'],'250',['कितने रुपये का भुगतान सै? हाथ लगाओ।','Kitne rupaye ka bhugtaan sai? Haath lagaao.'],['ढाई सौ!','Dhaai sau!']));
L19.push(numStep('सुबह 2, रात 1',['1','2','3'],'3',['दिन मैं कुल कितनी गोली? हाथ लगाओ।','Din main kul kitni goli? Haath lagaao.'],['तीन! दो सुबह, एक रात।','Teen! Do subah, ek raat.']));

// ---- lessons 20 to 22: revision set (29 Dec results: half letters, र joins, medicine labels, typing them, and words forgotten in the memory check) ----
// Read without sound: a picture, and its word among 3 look-alike written words. Nothing is spoken before the answer,
// like the daily memory check, so the learner practises reading rather than matching a sound.
const quietRead=(x,set)=>{const cs=new Set([...x.w]);
 const alike=set.filter(o=>o.w!==x.w&&o.p!==x.p).map(o=>({o,s:[...new Set([...o.w])].filter(c=>cs.has(c)).length})).sort((a,b)=>b.s-a.s).slice(0,4).map(a=>a.o);
 return {t:'choose',r:x.w,words:1,head:{kind:'pic',pic:x.p,tap:MEMOSAY_R},opts:()=>[x,...shuffle(alike).slice(0,2)].map(y=>({id:y.w,text:y.w,label:y.w})),ok:x.w,prompt:MEMOSAY_R,after:[[x.w+'!',x.wt+'!']]}};
const MEMOSAY_R=[['फोटू देखो। इसका शब्द कौण सा सै? पढ़ कै हाथ लगाओ।','Photu dekho. Iska shabd kaun sa sai? Padh kai haath lagaao.']];
const HARD20=[W10[3],W10[2],W10[0],W11[2],W11[1],W11[0],W11[4]];
const QUIET=[...W10,...W11,...W13,...W5,...W15,...W16,W12[1],W12[0]];

// Lesson 20: half letters and र joins again (स्कूल रास्ता स्टेशन ट्रेन निकास प्रवेश शौचालय), with slow typing help.
const L20=[{t:'intro',learn:'review',text:'स्कूल',en:1,pic:'school',cap:'आज <b>दोबारा</b> पक्का करो',tapA:[['स्कू... ल... स्कूल','skoo... la... school']],tapB:[['स्कूल','school']],
 prompt:[['आज नया कुछ ना। जो शब्द मुश्किल लागे, उननै पक्का करांगे।','Aaj naya kuchh na. Jo shabd mushkil laage, unnai pakka karaange.']]}];
L20.push(matraStep('स','्','स्',['हलंत, आधा करण आली लकीर','halant, aadha karan aali lakeer'],'sa','s',[['याद सै? टेढ़ी लकीर अक्षर नै आधा कर दे सै।','Yaad sai? Tedhi lakeer akshar nai aadha kar de sai.']]));
L20.push(syFind(SY10[3],SY10),syFind(SY10[2],SY10));
L20.push(...wordSteps([W10[3],W10[2]],HARD20));
L20.push(typeStep(W10[3],['स','्','क','ू','ल'],[['स','sa'],['हलंत, आधा करण आली लकीर','halant'],['क','ka'],['बड़े ऊ की मात्रा','bade oo ki maatra'],['ल','la']],['स','्','क','ू','ल','ु']));
L20.push(typeStep(W10[2],['र','ा','स','्','त','ा'],[['र','ra'],['आ की मात्रा','aa ki maatra'],['स','sa'],['हलंत, आधा करण आली लकीर','halant'],['त','ta'],['फेर आ की मात्रा','pher aa ki maatra']],['र','ा','स','्','त','ट']));
L20.push(matraStep('ट','्र','ट्र',['नीचे र की टांग','neeche ra ki taang'],'ta','tra',[['याद सै? नीचे की टांग मतलब र जुड़ गया।','Yaad sai? Neeche ki taang matlab ra jud gaya.']]));
L20.push(syFind(SY11[1],SY11),syFind(SY11[0],SY11));
L20.push(...wordSteps([W11[2],W11[1]],HARD20));
L20.push(typeStep(W11[2],['ट','्','र','े','न'],[['ट','ta'],['हलंत','halant'],['र','ra'],['ए की मात्रा','e ki maatra'],['न','na']],['ट','्','र','े','न','ै']));
L20.push(typeStep(W11[1],['न','ि','क','ा','स'],[['न','na'],['छोटी इ की मात्रा, अक्षर के बाद दबाओ','chhoti i ki maatra, akshar ke baad dabaao'],['क','ka'],['आ की मात्रा','aa ki maatra'],['स','sa']],['न','ि','क','ा','स','ी']));
L20.push(quietRead(W10[0],QUIET),quietRead(W11[0],QUIET),quietRead(W11[4],QUIET),quietRead(W10[3],QUIET));
L20.push(rvOld(W11[2],'rail'),rvOld(W10[3],''));

// Lesson 21: medicine labels and forgotten words: गोली मात्रा, EXP MRP, बिल सीट (forgotten in the memory check).
const L21=[];
L21.push(...wordSteps([W13[0],W13[4]],W13));
L21.push(typeStep(W13[0],['ग','ो','ल','ी'],[['ग','ga'],['ओ की मात्रा','o ki maatra'],['ल','la'],['बड़ी ई की मात्रा','badi ee ki maatra']],['ग','ो','ल','ी','ौ','ि']));
L21.push(enIntro(EN13[0]),enRead(EN13[0],EN13),enIntro(EN13[1]),enRead(EN13[1],EN13));
L21.push(numStep('EXP 06/27',['06','27','12'],'27',['दवा कद तक ठीक सै? पाछै लिख्या साल पै हाथ लगाओ।','Dawa kad tak theek sai? Paachhai likhya saal pai haath lagaao.'],['सत्ताईस! मतलब सन दो हज़ार सत्ताईस, छठा महीना। उसके बाद दवा ना खाओ।','Sattaaees! Matlab san do hazaar sattaaees, chhatha maheena. Uske baad dawa na khaao.']));
L21.push(numStep('MRP ₹ 45',['4','45','54'],'45',['इस दवा का सबतै ज़्यादा दाम कितना सै? हाथ लगाओ।','Is dawa ka sabtai zyaada daam kitna sai? Haath lagaao.'],['पैंतालीस! इसतै ज़्यादा ना दो।','Paintaalees! Istai zyaada na do.']));
L21.push(...wordSteps([W5[0],W5[3]],W5));
L21.push(typeStep(W5[0],['ब','ि','ल'],[['ब','ba'],['छोटी इ की मात्रा, अक्षर के बाद दबाओ','chhoti i ki maatra, akshar ke baad dabaao'],['ल','la']],['ब','ि','ल','ी','म','न']));
L21.push(typeStep(W5[3],['स','ी','ट'],[['स','sa'],['बड़ी ई की मात्रा','badi ee ki maatra'],['ट','ta']],['स','ी','ट','ि','श','ड']));
L21.push(quietRead(W5[0],QUIET),quietRead(W5[3],QUIET),quietRead(W13[0],QUIET),quietRead(W13[4],QUIET));
L21.push(rvOld(W10[0],'rail'),rvOld(W11[1],'stall'));

// Lesson 22: papers, road and toilet boards read without sound first: पिता कृपया शौचालय प्रवेश, TOILET SLOW.
const L22=[{t:'intro',learn:'review',text:'कृपया',en:1,pic:'hand',cap:'पढ़ो, <b>बिना सुणे</b>',tapA:[['कृ... प... या... कृपया','kri... pa... yaa... kripya']],tapB:[['कृपया','kripya']],
 prompt:[['आज ज़्यादातर शब्द बोले ना जावैंगे। फोटू देखो अर खुद पढ़ो। फेर सुण कै जाँचो।','Aaj zyaadatar shabd bole na jaavainge. Photu dekho ar khud padho. Pher sun kai jaancho.']]}];
L22.push(...wordSteps([W15[0],W16[0]],[...W15,...W16]));
L22.push(typeStep(W15[0],['प','ि','त','ा'],[['प','pa'],['छोटी इ की मात्रा, अक्षर के बाद दबाओ','chhoti i ki maatra, akshar ke baad dabaao'],['त','ta'],['आ की मात्रा','aa ki maatra']],['प','ि','त','ा','ी','थ']));
L22.push(...[W15[0],W16[0],W11[4],W11[0],W16[1],W16[3],W12[1],W10[1]].map(x=>quietRead(x,QUIET)));
L22.push(enRead(EN10[1],EN10),enRead(EN16[1],EN16));
L22.push(boardStep('कृपया धीरे चलें',SLOW16,[SLOW16,W16[4],W16[5]],'warn',['कृपया... धीरे... चलें','kripya... dheere... chalen'],['सड़क के इस बोर्ड पै के लिख्या सै? फोटू पै हाथ लगाओ।','Sadak ke is board pai ke likhya sai? Photu pai haath lagaao.'],['धीरे चलें!','Dheere chalen!']));
L22.push(numStep('मकान 42, गली 7',['7','42','4'],'42',['मकान का नंबर कौण सा सै? हाथ लगाओ।','Makaan ka number kaun sa sai? Haath lagaao.'],['मकान बयालीस!','Makaan bayaalees!']));
L22.push(rvOld(W11[0],'road'),rvOld(W10[2],'road'));

const LESSONS=[
 {steps:L1,icon:'क',pic:'banana',done:[['घणा बढ़िया! थमनै चार अक्षर सीख लिए!','Ghana badhiya! Thamnai chaar akshar seekh liye!']],
  practice:()=>shuffle([...L.map(x=>l1Pic(x)),...L.map(x=>l1Find(x))]).slice(0,6)},
 {steps:L2,icon:'का',pic:'tea',done:[['घणा बढ़िया! थमनै मात्रा जोड़ कै शब्द पढ़ लिए!','Ghana badhiya! Thamnai maatra jod kai shabd padh liye!']],
  practice:()=>shuffle([...W.map(x=>wRead(x)),...SY.slice(0,3).map(x=>syFind(x))]).slice(0,6)},
 {steps:L3,icon:'दा',pic:'price',done:[['घणा बढ़िया! थमनै पैसे के शब्द पढ़ लिए: नाम, दाम, खाता, पता!','Ghana badhiya! Thamnai paise ke shabd padh liye: naam, daam, khaata, pata!']],
  practice:()=>shuffle([...W3.map(x=>wRead(x,W3)),...SY3.slice(0,3).map(s=>syFind(s,SY3)),...L3L.map(x=>l1Pic(x,L3L))]).slice(0,6)},
 {steps:L4,icon:'ज',pic:'deposit',done:[['घणा बढ़िया! थमनै जमा, आज, वापस अर गाना पढ़ लिए!','Ghana badhiya! Thamnai jamaa, aaj, vaapas ar gaana padh liye!']],
  practice:()=>shuffle([...W4.map(x=>wRead(x,W4)),...SY4.slice(0,3).map(s=>syFind(s,SY4)),...L4L.map(x=>l1Pic(x,L4L)),enRead(EN4[0],EN4)]).slice(0,6)},
 {steps:L5,icon:'टि',pic:'ticket',done:[['घणा बढ़िया! थमनै इ अर ई की मात्रा सीख ली: बिल, टिकट, दिन, सीट!','Ghana badhiya! Thamnai i ar ee ki maatra seekh li: bill, tikat, din, seat!']],
  practice:()=>shuffle([...W5.map(x=>wRead(x,W5)),...SY5.slice(0,5).map(s=>syFind(s,SY5)),enRead(EN5[0],EN5)]).slice(0,6)},
 {steps:L6,icon:'फू',pic:'shop',done:[['घणा बढ़िया! थमनै उ अर ऊ की मात्रा सीख ली: दुकान, रुपया, पुल, फूल!','Ghana badhiya! Thamnai u ar oo ki maatra seekh li: dukaan, rupaya, pul, phool!']],
  practice:()=>shuffle([...W6.map(x=>wRead(x,W6)),...SY6.slice(0,4).map(s=>syFind(s,SY6)),enRead(EN6[0],EN6),enRead(EN6[1],EN6)]).slice(0,6)},
 {steps:L7,icon:'बैं',pic:'bankb',done:[['घणा बढ़िया! थमनै बैंक, पैसा, बंद अर रेल पढ़ लिए!','Ghana badhiya! Thamnai bank, paisa, band ar rail padh liye!']],
  practice:()=>shuffle([...W7.map(x=>wRead(x,W7)),...SY7.slice(0,4).map(s=>syFind(s,SY7)),enRead(EN7[1],EN7)]).slice(0,6)},
 {steps:L8,icon:'चौ',pic:'road',done:[['घणा बढ़िया! थमनै सड़क, गाड़ी, चौक अर थाना पढ़ लिए!','Ghana badhiya! Thamnai sadak, gaadi, chauk ar thaana padh liye!']],
  practice:()=>shuffle([...W8.map(x=>wRead(x,W8)),...SY8.slice(0,4).map(s=>syFind(s,SY8)),enRead(EN8[0],EN8)]).slice(0,6)},
 {steps:L9,icon:'बस',pic:'bus',done:[['घणा बढ़िया! थमनै पूरे बाजार के बोर्ड पढ़ लिए!','Ghana badhiya! Thamnai poore baazaar ke board padh liye!']],
  practice:()=>shuffle([...RV.map((x,n)=>rvSign(x,CLS[n])),...RVEN.slice(0,4).map(x=>enRead(x,RVEN))]).slice(0,6)},
 {steps:L10,icon:'स्ट',pic:'station',done:[['घणा बढ़िया! थमनै आधे अक्षर सीख लिए: स्टेशन, अस्पताल, रास्ता, स्कूल!','Ghana badhiya! Thamnai aadhe akshar seekh liye: station, aspataal, raasta, school!']],
  practice:()=>shuffle([...W10.map(x=>wRead(x,W10)),...SY10.slice(0,4).map(s=>syFind(s,SY10)),...L10L.map(x=>l1Pic(x,[...L10L,L5L[0]])),enRead(EN10[0],EN10),enRead(EN10[1],EN10)]).slice(0,6)},
 {steps:L11,icon:'प्र',pic:'entry',done:[['घणा बढ़िया! इब थम प्रवेश, निकास अर शौचालय के बोर्ड पढ़ सको सो!','Ghana badhiya! Ib tham pravesh, nikaas ar shauchaalay ke board padh sako so!']],
  practice:()=>shuffle([...W11.map(x=>wRead(x,W11)),...SY11.slice(0,3).map(s=>syFind(s,SY11)),enRead(EN11[0],EN11),enRead(EN11[1],EN11)]).slice(0,6)},
 {steps:L12,icon:'झ',pic:'lane',done:[['घणा बढ़िया! इब थम पता अर बस का बोर्ड पढ़ सको सो!','Ghana badhiya! Ib tham pata ar bus ka board padh sako so!']],
  practice:()=>shuffle([...W12.map(x=>wRead(x,W12)),...BUS12.map(x=>earWord(x,BUS12,[['बोर्ड पै '+x.w+' कित लिख्या सै? हाथ लगाओ।','Board pai '+x.wt+' kit likhya sai? Haath lagaao.']],[[x.w+'!',x.wt+'!']])),enRead(EN12[0],EN12),enRead(EN12[1],EN12)]).slice(0,6)},
 {steps:L13,icon:'त्र',pic:'pill',done:[['घणा बढ़िया! इब थम दवा का पत्ता पढ़ सको सो: कद अर कितनी खाणी सै!','Ghana badhiya! Ib tham dawa ka patta padh sako so: kad ar kitni khaani sai!']],
  practice:()=>shuffle([...W13.map(x=>wRead(x,W13)),...SY13.slice(0,4).map(s=>syFind(s,SY13)),enRead(EN13[0],EN13),enRead(EN13[1],EN13)]).slice(0,6)},
 {steps:L14,icon:'सफ़',pic:'train',done:[['घणा बढ़िया! थमनै सफ़र के सारे बोर्ड पढ़ लिए!','Ghana badhiya! Thamnai safar ke saare board padh liye!']],
  practice:()=>shuffle([...RV2.map((x,n)=>rvSign2(x,CLS2[n])),...RVEN2.slice(0,6).map(x=>enRead(x,RVEN2))]).slice(0,6)},
 {steps:L15,icon:'क्ष',pic:'signpen',done:[['घणा बढ़िया! इब थम फ़ॉर्म के खाने पढ़ सको सो: पिता का नाम, जन्म तिथि, हस्ताक्षर!','Ghana badhiya! Ib tham form ke khaane padh sako so: pita ka naam, janm tithi, hastaakshar!']],
  practice:()=>shuffle([...W15.map(x=>wRead(x,W15)),...SY15.slice(0,3).map(s=>syFind(s,SY15)),enRead(EN15[0],EN15),enRead(EN15[1],EN15),rvOld(W10[1],'hosp')]).slice(0,6)},
 {steps:L16,icon:'कृ',pic:'parking',done:[['घणा बढ़िया! इब थम गाड़ी के कागज़ अर सड़क के बोर्ड पढ़ सको सो!','Ghana badhiya! Ib tham gaadi ke kaagaz ar sadak ke board padh sako so!']],
  practice:()=>shuffle([...W16.map(x=>wRead(x,W16)),syFind(SY16[0],SY16),enRead(EN16[0],EN16),enRead(EN16[1],EN16),rvOld(W11[2],'rail')]).slice(0,6)},
 {steps:L17,icon:'₹',pic:'pay',done:[['घणा बढ़िया! इब थम फ़ोन पै भुगतान सफल अर विफल पढ़ सको सो!','Ghana badhiya! Ib tham phone pai bhugtaan saphal ar viphal padh sako so!']],
  practice:()=>shuffle([...W17.map(x=>wRead(x,W17)),...SY17.slice(3,5).map(s=>syFind(s,SY17)),enRead(EN17[0],EN17),enRead(EN17[1],EN17),rvOld(W11[3],'')]).slice(0,6)},
 {steps:L18,icon:'ख़',pic:'warn',done:[['घणा बढ़िया! इब थम ख़तरे के बोर्ड अर दवा के डिब्बे पढ़ सको सो। ओ टी पी किसे नै ना बताणा!','Ghana badhiya! Ib tham khatre ke board ar dawa ke dibbe padh sako so. O T P kise nai na bataana!']],
  practice:()=>shuffle([...W18.map(x=>wRead(x,W18)),enRead(EN18[0],EN18),enRead(EN18[1],EN18),rvOld(W10[2],'road')]).slice(0,6)},
 {steps:L19,icon:'सब',pic:'idcard',done:[['घणा बढ़िया! फ़ॉर्म, गाड़ी, बैंक अर ख़तरे के सारे बोर्ड पढ़ लिए!','Ghana badhiya! Form, gaadi, bank ar khatre ke saare board padh liye!']],
  practice:()=>shuffle([...RV3.map((x,n)=>rvSign3(x,CLS3[n])),...RVEN3.slice(0,6).map(x=>enRead(x,RVEN3))]).slice(0,6)},
 {steps:L20,icon:'स्कू',pic:'school',done:[['घणा बढ़िया! आधे अक्षर अर र के जोड़ इब पक्के हो रहे सैं!','Ghana badhiya! Aadhe akshar ar ra ke jod ib pakke ho rahe sain!']],
  practice:()=>shuffle([...HARD20.map(x=>quietRead(x,QUIET)),...HARD20.map(x=>rvOld(x,''))]).slice(0,6)},
 {steps:L21,icon:'गो',pic:'pill',done:[['घणा बढ़िया! दवा का पत्ता, बिल अर सीट फेर तै पढ़ लिए!','Ghana badhiya! Dawa ka patta, bill ar seat pher tai padh liye!']],
  practice:()=>shuffle([...[W13[0],W13[4],W5[0],W5[3]].map(x=>quietRead(x,QUIET)),enRead(EN13[0],EN13),enRead(EN13[1],EN13)]).slice(0,6)},
 {steps:L22,icon:'शौ',pic:'hand',done:[['घणा बढ़िया! थमनै बिना सुणे शब्द पढ़ लिए!','Ghana badhiya! Thamnai bina sune shabd padh liye!']],
  practice:()=>shuffle(QUIET.map(x=>quietRead(x,QUIET))).slice(0,6)}
];
// "One more round" after a lesson: 4 questions from that lesson and 2 from earlier finished lessons, so long
// sessions keep meeting old words again (spaced review) instead of repeating the same six.
const morePractice=n=>{const own=LESSONS[n].practice().slice(0,4),old=LESSONS.map((_,i)=>i).filter(i=>i<n&&mem.fin[i]);
 const extra=shuffle(old).slice(0,2).map(i=>shuffle(LESSONS[i].practice())[0]);
 return shuffle([...own,...extra,...LESSONS[n].practice()].filter((s,i,a)=>a.indexOf(s)===i)).slice(0,6)};
LESSONS.forEach(l=>l.steps.push({t:'end'}));

const PRAISE=[['शाबाश!','Shaabaash!'],['घणा बढ़िया!','Ghana badhiya!'],['वाह भई, सही!','Waah bhai, sahi!'],['बिल्कुल ठीक!','Bilkul theek!']];

// ---- progress: saved on this phone (localStorage 'akshar1' for the first learner, 'akshar1:<id>' for others) ----
// at: step to resume in each lesson, max: furthest step reached (the forward arrow may go up to it),
// fin: lessons finished, day: learning days (total never goes down), bk: 1 once a backup has been shown,
// rd: how many times each read-and-reveal card was read, by its place in js/cards.js.
const CARDS=self.AKSHAR_CARDS||[];
const NL=LESSONS.length;
const today=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()}; // local date as 20261213
const dayNo=n=>Math.round(Date.UTC(Math.floor(n/1e4),Math.floor(n/100)%100-1,n%100)/864e5);
let state={lesson:0,step:-1,stars:0},STEPS=L1,inPractice=false,pmax=0;
// Skip ahead: a learner who finds a lesson easy taps the next (locked) stop and gets a short check of
// 6 questions from the lesson they are on. At most 1 wrong first try marks that lesson done and opens
// the next; otherwise they go back to it, no scolding. So nobody skips letters they do not know yet.
let check=null; // {from,to,miss:Set of steps answered wrong first}
const CHECK_MAX_MISS=1;
const fresh=()=>({at:Array(NL).fill(0),max:Array(NL).fill(0),fin:Array(NL).fill(false),day:{last:0,streak:0,total:0},bk:0,rd:Array(CARDS.length).fill(0)});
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
 if(Array.isArray(s.rd))m.rd=m.rd.map((_,n)=>int(s.rd[n],0,1000)?s.rd[n]:0);
 return {m,stars};
};
// ---- learners on this phone ----
// Several people can share one phone: each has a profile with their own progress. Nobody signs in.
// A profile: pid (local id), key (where its progress is saved), name, nameAt (when the name was set),
// pic (colour), ok (1 agreed to sharing, 0 said no, null not asked yet), sid+tok (server id and secret,
// made only after agreeing), del (server copy still to delete after saying no while offline),
// ask2 (1 once the learner has answered the sharing question in this version or later; a learner who said
// no before that is asked once more, then never again unless they open it themselves).
const PKEY='akshar-p';
const rid=n=>{const b=crypto.getRandomValues(new Uint8Array(n));return btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const isSid=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{22}$/.test(s),isTok=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{43}$/.test(s);
const cleanName=s=>typeof s==='string'?s.normalize('NFC').replace(/[\u0000-\u001f\u007f<>"'`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,30):'';
const newProfile=(key)=>{const pid=rid(9);return {pid,key:key||'akshar1:'+pid,name:'',nameAt:0,pic:0,ok:null,sid:'',tok:''}};
let prof={cur:'',list:[]};
(()=>{try{const s=JSON.parse(localStorage.getItem(PKEY)||'null');
 if(s&&Array.isArray(s.list))s.list.slice(0,12).forEach(x=>{if(!x||typeof x.pid!=='string'||!/^[A-Za-z0-9_-]{1,16}$/.test(x.pid))return;
  const key=x.key==='akshar1'?'akshar1':'akshar1:'+x.pid;
  prof.list.push({pid:x.pid,key,name:cleanName(x.name),nameAt:Number.isInteger(x.nameAt)?x.nameAt:0,pic:Number.isInteger(x.pic)&&x.pic>=0&&x.pic<12?x.pic:0,
   ok:x.ok===1||x.ok===0?x.ok:null,ask2:x.ask2===1?1:0,sf:x.sf&&Number.isInteger(x.sf.t)&&Number.isInteger(x.sf.n)&&Number.isInteger(x.sf.st)?{t:x.sf.t,n:x.sf.n,st:x.sf.st}:null,sid:isSid(x.sid)?x.sid:'',tok:isTok(x.tok)?x.tok:'',del:x.del&&isSid(x.del.sid)&&isTok(x.del.tok)?{sid:x.del.sid,tok:x.del.tok}:null})});
 if(s&&prof.list.some(x=>x.pid===s.cur))prof.cur=s.cur}catch(e){}
 // First open after this update: the learner who was already using the phone keeps 'akshar1' as is, so nothing moves or is lost.
 if(!prof.list.length)prof.list.push(newProfile('akshar1'));
 if(!prof.cur)prof.cur=prof.list[0].pid})();
const P=()=>prof.list.find(x=>x.pid===prof.cur)||prof.list[0];
const saveProf=()=>{try{localStorage.setItem(PKEY,JSON.stringify({v:1,cur:prof.cur,list:prof.list}))}catch(e){}};
saveProf();
const loadProgress=()=>{mem=fresh();state.stars=0;try{const c=clean(JSON.parse(localStorage.getItem(P().key)||'null'));mem=c.m;state.stars=c.stars}catch(e){}};
loadProgress();
const progObj=()=>({v:2,stars:state.stars,at:mem.at,max:mem.max,fin:mem.fin,day:mem.day,bk:mem.bk,rd:mem.rd});
let dirty=false;
const store=()=>{try{localStorage.setItem(P().key,JSON.stringify(progObj()))}catch(e){}dirty=true};
// Keeps the furthest progress of each lesson from both sides (used for restore links and sync), so nothing is ever lost.
const mergeIn=o=>{let changed=false;
 LESSONS.forEach((_,n)=>{
  if(o.m.max[n]>mem.max[n]){mem.max[n]=o.m.max[n];mem.at[n]=o.m.at[n];changed=true}
  if(o.m.fin[n]&&!mem.fin[n]){mem.fin[n]=true;changed=true}
  if(mem.fin[n])mem.max[n]=LESSONS[n].steps.length-1;
 });
 mem.rd.forEach((v,n)=>{if(o.m.rd[n]>v){mem.rd[n]=o.m.rd[n];changed=true}});
 if(o.stars>state.stars){state.stars=o.stars;changed=true}
 const a=mem.day,b=o.m.day,d={last:Math.max(a.last,b.last),streak:a.last===b.last?Math.max(a.streak,b.streak):(a.last>b.last?a:b).streak,total:Math.max(a.total,b.total)};
 if(d.last!==a.last||d.streak!==a.streak||d.total!==a.total){mem.day=d;changed=true}
 return changed};
const save=()=>{
 if(!inPractice&&state.step>=0){const n=state.lesson,last=STEPS.length-1,end=state.step>=last;
  mem.max[n]=Math.max(mem.max[n],state.step);
  mem.at[n]=end?0:state.step;if(end)mem.fin[n]=true}
 store();
};
// A learning day counts once something is learned that day. The learner sees the total, which a missed day never
// resets; the run of days in a row is still kept for the teacher's dashboard.
const markToday=()=>{const t=today(),d=mem.day;if(d.last===t)return;
 d.streak=d.last&&dayNo(t)-dayNo(d.last)===1?d.streak+1:1;d.total++;d.last=t;keepSafe()};
const daysAway=()=>mem.day.last?dayNo(today())-dayNo(mem.day.last):0;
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
const ALLSY=[...SY,...SY3,...SY4,...SY5,...SY6,...SY7,...SY8,...SY10,...SY11,...SY12,...SY13,...SY15,...SY16,...SY17,...SY18],ALLW=[...W,...W3,...W4,...W5,...W6,...W7,...W8,...W10,...W11,...W12,...W13,...W15,...W16,...W17,...W18,SLOW16];
// Common grammar words in the prompts (पै = on, सो = are) are never slowed down as letters, even when taught as syllables.
const NOT_SYL=new Set(['आ','पै','सो','ने','ले','aa','pai','so','a','en']);
const HI_SYL=new Set(ALLSY.map(x=>x.k).concat(ALLW.flatMap(x=>x.parts.map(p=>p[0]))).filter(k=>!CONS.test(k)&&!NOT_SYL.has(k))); // आ is said normally, as in 'आ की मात्रा'
const ROMAN_LETTERS=new Set([...L,...L3L,...L4L,...L5L,...L6L,...L7L,...L8L,...L10L,...L12L,...L16L,...ALLSY].map(x=>x.st).concat(ALLW.flatMap(x=>x.parts.map(p=>p[1])),['cha','ya','ra','ta']).filter(r=>!NOT_SYL.has(r)));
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
 // parts: array of [hindi, roman]; a third value 1 means ordinary talk, with no slow letters (sentences on cards)
 if(!('speechSynthesis' in window))return;
 const run=++sayRun; // a newer say() stops this one, including its pending pauses
 speechSynthesis.cancel();
 speakBtn.classList.add('say');
 const queue=[];
 parts.forEach(([hi,ro,plain])=>queue.push(...(plain?[[hiVoice?hi:ro,TALK_RATE]]:chunks(hiVoice?hi:ro,!!hiVoice))));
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
const armIdle=()=>{clearTimeout(idle);if(!done&&current)idle=setTimeout(()=>{if(state.step>=0)track('i',state.lesson,state.step);current.prompt&&say(current.prompt)},9000)};
const maxReached=()=>inPractice?pmax:mem.max[state.lesson];
// Timers belong to the screen that set them, so moving back or forward quickly never mixes screens up
let view=0;const later=(fn,ms)=>{const v=view;setTimeout(()=>{if(v===view)fn()},ms)};
let lead=null;const sayStep=p=>{const l=lead;lead=null;say(l?[...l,...p]:p)};

// ---- journey map (home) ----
const TICK=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1f9d55" stroke="#fff" stroke-width="2"/><path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SAND=`<svg viewBox="0 0 48 48" class="lock" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5h24M12 43h24M15 5c0 10 18 12 18 19S15 33 15 43M33 5c0 10-18 12-18 19s18 9 18 19"/><path d="M19 38c2-3 8-3 10 0z" fill="currentColor"/></svg>`;
const LOCK=`<svg viewBox="0 0 48 48" class="lock"><path d="M15 22v-6a9 9 0 0 1 18 0v6" fill="none" stroke="currentColor" stroke-width="5"/><rect x="9" y="21" width="30" height="22" rx="6" fill="currentColor"/><circle cx="24" cy="31" r="3.5" fill="var(--card)"/></svg>`;
const SOON=3; // locked stops shown after the real lessons, so the learner sees the road ahead
const suggested=()=>{for(let n=0;n<NL;n++)if(isOpen(n)&&!mem.fin[n])return n;return -1};
const countsSay=()=>{
 const a=learned('letter'),w=learned('word'),days=mem.day.total,out=[];
 if(a||w)out.push([`थमनै ${a?a+' अक्षर':''}${a&&w?' अर ':''}${w?w+' शब्द':''} सीख लिए सैं।`,`Thamnai ${a?a+' akshar':''}${a&&w?' ar ':''}${w?w+' shabd':''} seekh liye sain.`]);
 if(days>=2)out.push([`थम ${days} दिन सीख लिए।`,`Tham ${days} din seekh liye.`]);
 return out;
};
const HOMESAY=()=>{
 const sg=suggested(),away=daysAway(),out=[...nameSay()];
 if(away>=2)out.push(['घणे दिन पाछै मिले, जी राजी हो गया! थारा सीख्या होया सब सँभाल कै राख्या सै।','Ghane din paachhai mile, ji raaji ho gaya! Thaara seekhya hoya sab sambhaal kai raakhya sai.',1]);
 out.push(...countsSay());
 if(sg<0)out.push(['सारे पाठ पूरे हो गए! नये पाठ जल्दी आवैंगे।','Saare paath poore ho gaye! Naye paath jaldi aavainge.']);
 else if(mem.at[sg])out.push(['जित छोड्या था, उड़ै तै आगे चालो। चमकते बटन पै हाथ लगाओ।','Jit chhodya tha, udai tai aage chaalo. Chamakte button pai haath lagaao.']);
 else if(sg>0)out.push(['नया पाठ तैयार सै, चमकते बटन पै हाथ लगाओ।','Naya paath taiyaar sai, chamakte button pai haath lagaao.']);
 else out.push(['शुरू करण खातर चमकते बटन पै हाथ लगाओ।','Shuru karan khaatar chamakte button pai haath lagaao.']);
 if(openCards().length>=DECK_MIN)out.push(['हँसण का मन हो, तो ऊपर पत्तां पै हाथ लगाओ।','Hansan ka man ho, to oopar pattaan pai haath lagaao.']);
 return out;
};
const startCheck=to=>{
 const from=to-1;state.lesson=from;inPractice=true;pmax=0;check={from,to,miss:new Set()};lead=null;track('cs',from);
 if(!history.state?.akshar)try{history.pushState({akshar:1},'')}catch(e){}
 STEPS=[{t:'checkstart'},...LESSONS[from].practice(),{t:'checkend'}];
 go(0);
};
// ---- daily memory check: once a day, before the first lesson, 5 words learned on earlier days ----
// A picture is shown and the learner picks its word from 3 look-alike written words. No word is spoken before the
// answer, and only the first tap is recorded (event m), so the teacher sees what is really remembered days later.
// Words answered wrong come back first the next day. Scheduling data stays on the phone ('akshar-m:<id>');
// losing it loses no history, because each answer is also an event like any other.
const MEMO_N=5;
let memo=null; // {to: lesson to open after, right, tapped:Set of steps}
const mKey=p=>'akshar-m:'+p.pid;
const reachedWords=()=>{const out=[],seen=new Set();
 LESSONS.forEach((l,n)=>l.steps.forEach((st,i)=>{if(st.learn==='word'&&(mem.fin[n]||i<mem.max[n])&&!seen.has(st.x.w)){seen.add(st.x.w);out.push({n,i,x:st.x})}}));
 return out};
const readM=()=>{try{const m=JSON.parse(localStorage.getItem(mKey(P()))||'null');if(m&&typeof m.w==='object'&&m.w)return m}catch(e){}return null};
const writeM=m=>{try{localStorage.setItem(mKey(P()),JSON.stringify(m))}catch(e){}};
// w: word -> [day first reached (0 = before this check existed), day last checked, last first-tap result 1/0, -1 never]
const memState=()=>{const t=today(),ws=reachedWords();let m=readM();const first=!m;if(!m)m={last:0,w:{}};
 ws.forEach(o=>{if(!Array.isArray(m.w[o.x.w]))m.w[o.x.w]=[first?0:t,0,-1]});writeM(m);return {m,ws}};
const memoPick=()=>{const t=today(),{m,ws}=memState();if(m.last===t)return null;
 const old=ws.filter(o=>m.w[o.x.w][0]<t);if(old.length<MEMO_N)return null;
 const r=o=>m.w[o.x.w],wrong=shuffle(old.filter(o=>r(o)[2]===0)).slice(0,2);
 const rest=shuffle(old.filter(o=>!wrong.includes(o))).sort((a,b)=>r(a)[1]-r(b)[1]); // never or longest ago checked first
 return {m,pick:shuffle([...wrong,...rest].slice(0,MEMO_N)),all:ws}};
// Look-alike choices: other learned words that share the most letters with the right one, never with the same picture.
const lookAlike=(x,all)=>{const cs=new Set([...x.w]);
 const sc=all.map(o=>o.x).filter(o=>o.w!==x.w&&o.p!==x.p).map(o=>({o,s:[...new Set([...o.w])].filter(c=>cs.has(c)).length+(first(o.w)===first(x.w)?2:0)-Math.abs([...o.w].length-[...x.w].length)/2+Math.random()}));
 return sc.sort((a,b)=>b.s-a.s).slice(0,2).map(a=>a.o)};
const MEMOSAY=[['फोटू देखो। इसका शब्द कौण सा सै? पढ़ कै हाथ लगाओ।','Photu dekho. Iska shabd kaun sa sai? Padh kai haath lagaao.']];
const memoStep=(o,all)=>({t:'choose',mem:[o.n,o.i],words:1,head:{kind:'pic',pic:o.x.p,tap:MEMOSAY},opts:()=>[o.x,...lookAlike(o.x,all)].map(y=>({id:y.w,text:y.w,label:y.w})),ok:o.x.w,prompt:MEMOSAY,after:[[o.x.w+'!',o.x.wt+'!']]});
const startMemo=(n,p)=>{const t=today();p.m.last=t;p.pick.forEach(o=>{p.m.w[o.x.w][1]=t});writeM(p.m);
 state.lesson=n;inPractice=true;pmax=0;check=null;lead=null;memo={to:n,right:0,tapped:new Set(),res:p.m};
 if(!history.state?.akshar)try{history.pushState({akshar:1},'')}catch(e){}
 STEPS=[{t:'memostart'},...p.pick.map(o=>memoStep(o,p.all)),{t:'memoend'}];go(0)};
const memoTap=(S,right)=>{if(memo.tapped.has(state.step))return;memo.tapped.add(state.step);if(right)memo.right++;
 track('m',S.mem[0],S.mem[1],right?1:0,Date.now()-shownAt);
 const m=readM();if(m&&m.w[S.ok]){m.w[S.ok][2]=right?1:0;writeM(m)}};
const openLesson=n=>{check=null;memo=null;
 {const p=memoPick();if(p){startMemo(n,p);return}}
 state.lesson=n;STEPS=LESSONS[n].steps;inPractice=false;track('ls',n,mem.at[n]);
 if(!history.state?.akshar)try{history.pushState({akshar:1},'')}catch(e){} // phone's back button returns to the map
 if(mem.at[n])lead=[['चालो, उड़ै तै शुरू करां जित छोड्या था।','Chaalo, udai tai shuru karaan jit chhodya tha.']];
 else if(mem.fin[n])lead=[['यो पाठ फेर तै। आगे के तीर तै आगे भी जा सको सो।','Yo paath pher tai. Aage ke teer tai aage bhi ja sako so.']];
 go(mem.at[n]);
};
const renderMap=()=>{
 const sg=suggested(),days=mem.day.total,words=readable().length,cards=openCards().length>=DECK_MIN;
 current={prompt:HOMESAY()};
 const stops=LESSONS.map((l,n)=>{
  const last=l.steps.length-1,fin=mem.fin[n],open=isOpen(n),now=n===sg;
  const pct=fin?100:Math.round(mem.max[n]/last*100);
  const cls=fin?'done':now?'now':open?'open':'locked';
  return `<li class="stop ${cls} ${n%2?'r':'l'}"><button class="node" data-n="${n}" aria-label="पाठ ${n+1}${fin?' पूरा':open?'':' बंद'}"><span class="letter">${l.icon}</span>${PIC[l.pic]}${fin?`<span class="badge">${TICK}</span>`:''}</button><span class="num" aria-hidden="true">${n+1}</span>${!fin&&open&&pct>0?`<span class="bar" aria-hidden="true"><i data-w="${pct}"></i></span>`:''}</li>`;
 }).concat(Array.from({length:SOON},(_,k)=>`<li class="stop locked soon ${(NL+k)%2?'r':'l'}"><button class="node" data-soon="1" aria-label="नया पाठ जल्दी आवैगा">${SAND}</button></li>`));
 const link=(i)=>`<li class="link ${i%2?'rl':'lr'}" aria-hidden="true"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M30 0C30 22 70 18 70 40"/></svg></li>`;
 const me=P();
 stage.innerHTML=`<div class="map"><div class="hello"><button class="me" id="me" aria-label="${esc(me.name||'')} — नाम अर सहमति">${avatar(me)}</button><h1>${me.name?esc(me.name)+', ':''}आज क्या सीखा?</h1></div><div class="quick">${cards?`<button class="qk cardsb" id="cards" aria-label="पढ़ो और देखो">${CARDPIC}</button>`:''}${words?`<button class="qk" id="wall" aria-label="${words} शब्द पढ़ सकते हैं">${BOARDPIC}<b>${words}</b></button>`:''}<button class="qk" id="stats" aria-label="${days} दिन सीखा">${CALPIC}<b>${days}</b></button></div><ol class="path">${stops.map((h,i)=>(i?link(i-1):'')+h).join('')}</ol></div>`;
 paint();$('me').onclick=()=>openSide('me');
 const many=prof.list.length>1,pb=$('people');pb.innerHTML=PEOPLE(!many);pb.setAttribute('aria-label',many?'कौन सीख रहा सै':'नया सीखण आला जोड़ो');
 stage.querySelectorAll('.bar i').forEach(i=>i.style.width=i.dataset.w+'%'); // set from script: the CSP forbids inline style attributes
 if(cards)$('cards').onclick=startCards;
 if(words)$('wall').onclick=()=>openSide('wall');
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
const SIGNCLS=['stall','bank','road','sm','rail','hosp','en','form','warn'];
const optHTML=o=>`<button class="choice" data-k="${o.id}" aria-label="${o.label}">${o.pic?PIC[o.pic]:`<span class="letter${o.text.length>1?' sm':''}">${o.text}</span>`}</button>`;

// ---- who is learning, agreeing to share, and the learner's name ----
// screen: 'map' (journey map), 'who' (pick a learner on a shared phone), 'me' (own name and sharing choice),
// 'add' (will someone else learn here?), 'consent' (agree to sharing), 'name'
let screen='map';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const COLORS=['#e5306f','#1257b8','#1f9d55','#ff7a1a','#7b3fd1','#0f9aa8','#c2185b','#5d7d10','#b8860b','#3949ab','#d84315','#00897b'];
const first=s=>{try{return [...new Intl.Segmenter('hi',{granularity:'grapheme'}).segment(s)][0]?.segment||''}catch(e){return [...s][0]||''}};
const avatar=p=>`<span class="ava" data-c="${p.pic}">${p.name?`<span>${esc(first(p.name))}</span>`:FACE(true)}</span>`;
const paint=()=>stage.querySelectorAll('.ava[data-c],.sw[data-c]').forEach(a=>a.style.background=COLORS[+a.dataset.c]||COLORS[0]); // CSP: no inline style attributes
const nameSay=()=>P().name?[[`राम राम ${P().name} जी!`,`Raam raam ${P().name} ji!`]]:[['राम राम जी!','Raam raam ji!']];
const TICKBIG=`<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>`;
const CROSS=`<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`;
const NEXTARROW=`<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const PEN=`<svg viewBox="0 0 24 24" fill="none" stroke="#1d1a4d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-5L16 4l4 4L9 19z" fill="#ffd23f"/><path d="M14 6l4 4"/></svg>`;
const SHIELD=`<svg viewBox="0 0 24 24" fill="none" stroke="#1d1a4d" stroke-width="2.2" stroke-linejoin="round"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#9fd8ff"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke-width="2.6" stroke-linecap="round"/></svg>`;
const PLUS=`<svg viewBox="0 0 24 24" fill="none" stroke="#1d1a4d" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`;
// Two people, with a + while there is only one learner on the phone
const PEOPLE=plus=>`<svg viewBox="0 0 48 48" fill="none" stroke="#1d1a4d" stroke-width="2.8" stroke-linejoin="round"><circle cx="32" cy="15" r="6.5" fill="#ffd23f"/><path d="M21 40c0-9 4-14 11-14s11 5 11 14z" fill="#ffd23f"/><circle cx="17" cy="16" r="7.5" fill="#fffaf0"/><path d="M4 42c0-10 5-15 13-15s13 5 13 15z" fill="#fffaf0"/>${plus?'<circle cx="38" cy="37" r="9" fill="#1f9d55"/><path d="M38 32v10M33 37h10" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>':''}</svg>`;
// Picture for the consent screen: phone → safe box on the internet → teacher
const SHARE_PIC=`<svg class="sharepic" viewBox="0 0 240 90" aria-hidden="true" fill="none" stroke="#1d1a4d" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="10" width="40" height="70" rx="8" fill="#fffaf0"/><path d="M22 72h12"/><path d="M58 45h28M78 37l8 8-8 8" stroke="#1f9d55" stroke-width="4"/><path d="M100 58a16 16 0 0 1 4-31 22 22 0 0 1 40 6 13 13 0 0 1-2 25z" fill="#dff3ff"/><rect x="113" y="38" width="20" height="16" rx="3" fill="#ffd23f"/><path d="M117 38v-4a6 6 0 0 1 12 0v4"/><path d="M154 45h28M174 37l8 8-8 8" stroke="#1f9d55" stroke-width="4"/><circle cx="212" cy="28" r="12" fill="#ffd9b0"/><path d="M190 80c0-16 10-26 22-26s22 10 22 26z" fill="#1257b8"/></svg>`;
const WHOSAY=()=>[['कौन सीख रहा सै? अपणे नाम पै हाथ लगाओ।','Kaun seekh raha sai? Apne naam pai haath lagaao.'],['नया सीखण आला हो, तो जोड़ आले बटन पै हाथ लगाओ।','Naya seekhan aala ho, to jod aale button pai haath lagaao.']];
const MESAY=[['नाम बदलणा हो, तो पीली पेंसिल पै हाथ लगाओ।','Naam badalna ho, to peeli pencil pai haath lagaao.'],['पढ़ाई इंटरनेट पै राखणी सै के ना, यो बदलणा हो, तो नीले बटन पै हाथ लगाओ।','Padhaai internet pai raakhni sai ke na, yo badalna ho, to neele button pai haath lagaao.'],['वापस जाण खातर घर आले बटन पै हाथ लगाओ।','Vaapas jaan khaatar ghar aale button pai haath lagaao.']];
const ADDSAY=[['के इस फोन पै कोई और भी सीखैगा?','Ke is phone pai koi aur bhi seekhaiga?'],['हाँ, तो हरे बटन पै हाथ लगाओ। ना, तो लाल बटन पै हाथ लगाओ।','Haan, to hare button pai haath lagaao. Na, to laal button pai haath lagaao.']];
const CONSENTSAY=()=>[
 ['थारी पढ़ाई कदे ना खोवै, इस खातर यो ऐप, जद नेट हो, थारा नाम अर थारी पढ़ाई इंटरनेट पै सँभाल कै राखैगा।','Thaari padhaai kade na khovai, is khaatar yo app, jad net ho, thaara naam ar thaari padhaai internet pai sambhaal kai raakhaiga.'],
 ['थारे मास्टर जी देख सकैंगे कि थम कितना सीखे अर कित अटके, ताकि पाठ और बढ़िया बणा सकैं। फोन नंबर अर जगह कोन्या लेवैं।','Thaare master ji dekh sakainge ki tham kitna seekhe ar kit atke, taaki paath aur badhiya bana sakain. Phone number ar jagah konya levain.'],
 ['पाठ बणाण मैं मास्टर जी कंप्यूटर की मदद भी लेवैं सैं। उस ताईं थारा नाम ना जावै।','Paath banaan main master ji computer ki madad bhi levain sain. Us taain thaara naam na jaavai.'],
 ['जै थम अठारह साल तै बड़े सो अर राजी सो, तो हरे बटन पै हाथ लगाओ। ना तो लाल बटन दबाओ, ऐप फेर भी पूरा चालैगा।','Jai tham athaarah saal tai bade so ar raaji so, to hare button pai haath lagaao. Na to laal button dabaao, app pher bhi poora chaalaiga.'],
 ...(P().ok===1?[['इब थम राजी सो। बाद मैं कदे भी बदल सको सो।','Ib tham raaji so. Baad main kade bhi badal sako so.']]:[['बाद मैं कदे भी बदल सको सो।','Baad main kade bhi badal sako so.']])];
const NAMESAY=[['थारा नाम के सै? अपणा नाम लिखो, या किसे तै लिखवा ल्यो। फेर हरे बटन पै हाथ लगाओ।','Thaara naam ke sai? Apna naam likho, ya kise tai likhwa lyo. Pher hare button pai haath lagaao.'],['नाम ना लिखणा हो, तो आगे के तीर पै हाथ लगाओ।','Naam na likhna ho, to aage ke teer pai haath lagaao.']];
let afterName='map';
const needsAsk=p=>p.ok===null||(p.ok===0&&!p.ask2);
const startScreen=()=>prof.list.length>1?'who':needsAsk(P())?'consent':'map';
const toScreen=s=>{screen=s;try{speechSynthesis.cancel()}catch(e){}if(state.step>=0){inPractice=false;check=null;memo=null;lead=null;state.step=-1}render();stage.querySelector('button,input')?.focus({preventScroll:true})};
const pickLearner=pid=>{save();prof.cur=pid;saveProf();loadProgress();dirty=false;track('sw');toScreen(needsAsk(P())?'consent':'map');sync(true)};
const MAXP=12; // learners on one phone (the saved list is read back up to this many)
let whoBack=false,addFrom='map'; // whoBack: the list was opened from the map, so the home button can lead back to it
// Two or more learners: the button on the map opens the list. Only one: it goes straight to the question below.
const openPeople=()=>{if(prof.list.length>1){whoBack=true;openSide('who')}else askAdd()};
const renderWho=()=>{
 current={prompt:prof.list.length<MAXP?WHOSAY():WHOSAY().slice(0,1)};
 const cur=P();
 stage.innerHTML=`<div class="who"><ul class="people">${prof.list.map(p=>`<li><button class="person${p===cur?' cur':''}" data-pid="${p.pid}" aria-label="${esc(p.name||'सीखण आला')}"${p===cur?' aria-current="true"':''}>${avatar(p)}<b>${esc(p.name)||'&nbsp;'}</b>${p===cur?`<span class="badge">${TICK}</span>`:''}</button></li>`).join('')}${prof.list.length<MAXP?`<li><button class="person add" id="addP" aria-label="नया सीखण आला जोड़ो"><span class="ava plus">${PLUS}</span><b>&nbsp;</b></button></li>`:''}</ul></div>`;
 paint();
 stage.querySelectorAll('.person[data-pid]').forEach(b=>b.onclick=()=>pickLearner(b.dataset.pid));
 if($('addP'))$('addP').onclick=askAdd;
 say(current.prompt);
};
// The learner's own page (their circle on the map): change the name, or the answer to the sharing question.
const renderMe=()=>{
 const p=P();current={prompt:MESAY};
 stage.innerHTML=`<div class="namebox">${avatar(p)}<div class="word">${esc(p.name)}</div><div class="tools"><button class="icon" id="editName" aria-label="${esc(p.name||'')} नाम बदलो">${PEN}</button><button class="icon" id="privacy" aria-label="सहमति">${SHIELD}</button></div></div>`;
 paint();
 $('editName').onclick=()=>{afterName='me';toScreen('name')};
 $('privacy').onclick=()=>toScreen('consent');
 say(current.prompt);
};
// "Is someone else going to learn on this phone?" Nothing is created or switched before a clear yes.
const askAdd=()=>{addFrom=screen==='who'?'who':'map';openSide('add')};
const renderAdd=()=>{
 current={prompt:ADDSAY};
 stage.innerHTML=`<div class="consent addq"><span class="addpic" aria-hidden="true">${PEOPLE(true)}</span><h1>क्या इस फ़ोन पर कोई और भी सीखेगा?</h1>
 <div class="yn"><div><button class="yes" id="yes" aria-label="हाँ">${TICKBIG}</button><b aria-hidden="true">हाँ</b></div><div><button class="no" id="no" aria-label="नहीं">${CROSS}</button><b aria-hidden="true">नहीं</b></div></div></div>`;
 $('yes').onclick=()=>{if(addLearner())say([['ठीक सै! इब फोन नये सीखण आले नै दे द्यो।','Theek sai! Ib phone naye seekhan aale nai de dyo.'],...current.prompt])};
 $('no').onclick=()=>$('home').click();
 say(current.prompt);
};
// A profile nobody has used yet: no name, sharing question not answered, no progress. Left behind by a mistaken yes.
const unused=p=>{if(p.name||p.ok!==null||p.sid)return false;
 try{const c=clean(JSON.parse(localStorage.getItem(p.key)||'null'));return !c.stars&&!c.m.day.total&&!c.m.max.some(Boolean)}catch(e){return false}};
// Adds a learner next to the others; nobody's saved progress is touched. An unused profile is used first, so mistaken taps never pile up.
const addLearner=()=>{
 save();let p=prof.list.find(unused);
 if(!p){if(prof.list.length>=MAXP)return false;p=newProfile();p.pic=prof.list.length%COLORS.length;prof.list.push(p)}
 prof.cur=p.pid;saveProf();loadProgress();dirty=false;toScreen('consent');return true};
// A new learner who has not answered yet, on a phone with others: the way out of the sharing question is the list of names.
const newHere=()=>prof.list.length>1&&P().ok===null;
const canLeave=()=>screen==='me'||(screen==='who'&&whoBack&&!needsAsk(P()))||(screen==='consent'&&newHere());
const renderConsent=()=>{
 current={prompt:CONSENTSAY()};
 const p=P();
 // Shown once more to someone who said no earlier: mark it now, so it never comes back by itself.
 if(p.ok===0&&!p.ask2){p.ask2=1;saveProf()}
 stage.innerHTML=`<div class="consent">${SHARE_PIC}<button class="ear pulse" id="hear" aria-label="सुनिए">${EAR}</button>
 <div class="yn"><button class="yes${p.ok===1?' was':''}" id="yes" aria-label="हाँ, मैं राजी सूं">${TICKBIG}</button><button class="no${p.ok===0?' was':''}" id="no" aria-label="ना">${CROSS}</button></div>
 <p class="fine">हाँ दबाने पर नाम, पढ़ाई और ऐप की गलतियाँ सुरक्षित सर्वर पर रखी जाएँगी और शिक्षक देख सकेंगे। पाठ बनाने में मदद करने वाला AI सहायक बिना नाम के नतीजे देखता है। फोन नंबर, जगह या संपर्क नहीं लिए जाते। कभी भी बदल या मिटा सकते हैं। केवल 18+ के लिए। <a href="privacy.html" target="_blank" rel="noopener">पूरी जानकारी / Privacy</a></p></div>`;
 $('hear').onclick=()=>{$('hear').classList.remove('pulse');say(current.prompt)};
 const after=()=>{if(!p.name){afterName='map';toScreen('name');return true}toScreen('map');return false};
 $('yes').onclick=()=>{const was=p.ok;p.ask2=1;startSharing(p);if(was!==1)track('o',isStandalone()?1:0,hiVoice?1:fallbackVoice?2:0,prof.list.length);yay();sync(true);if(!after())say([['घणा बढ़िया!','Ghana badhiya!'],...current.prompt])};
 $('no').onclick=()=>{p.ask2=1;if(p.ok===1)stopSharing(p);else{p.ok=0;saveProf()}if(!after())say([['ठीक सै। इब थारा नाम अर थारी पढ़ाई ना भेजी जावैगी।','Theek sai. Ib thaara naam ar thaari padhaai na bheji jaavaigi.']])};
 say(current.prompt);
};
const renderName=()=>{
 current={prompt:NAMESAY};
 const p=P();
 stage.innerHTML=`<div class="namebox">${avatar(p)}<input id="nm" type="text" maxlength="30" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" lang="hi" aria-label="नाम" value="${esc(p.name)}">
 <div class="swatches">${COLORS.slice(0,8).map((_,i)=>`<button class="sw${i===p.pic?' on':''}" data-c="${i}" aria-label="रंग ${i+1}"></button>`).join('')}</div>
 <div class="yn"><button class="yes" id="nmOk" aria-label="ठीक सै">${TICKBIG}</button><button class="skip" id="nmSkip" aria-label="आगे">${NEXTARROW}</button></div></div>`;
 paint();
 const nm=$('nm'),ava=stage.querySelector('.ava');
 const preview=()=>{const n=cleanName(nm.value);ava.innerHTML=n?`<span>${esc(first(n))}</span>`:FACE(true)};
 nm.oninput=preview;
 stage.querySelectorAll('.sw').forEach(b=>b.onclick=()=>{stage.querySelectorAll('.sw').forEach(x=>x.classList.remove('on'));b.classList.add('on');ava.dataset.c=b.dataset.c;paint()});
 const finish=keep=>{
  if(keep){const n=cleanName(nm.value),c=+ava.dataset.c;if(n!==p.name||c!==p.pic){p.name=n;p.pic=c;p.nameAt=Date.now();saveProf();dirty=true;sync(true)}}
  nm.blur();const to=afterName;afterName='map';toScreen(to);if(keep&&p.name)say(nameSay())};
 $('nmOk').onclick=()=>finish(true);
 $('nmSkip').onclick=()=>finish(false);
 nm.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();finish(true)}});
 say(current.prompt);
};

// ---- read-and-reveal cards and the "I can read this" wall ----
// Cards borrow the swipe of short videos, but the picture comes only after reading. A set is 10 cards and then
// stops by itself: learners may be waiting in a vehicle, so nothing here plays on without end.
const SIDE=new Set(['cards','wall']);
const DECK=10,DECK_MIN=5;
const CARDPIC=`<svg viewBox="0 0 64 48" aria-hidden="true"><g stroke="#1d1a4d" stroke-width="3" stroke-linejoin="round"><rect x="8" y="8" width="26" height="34" rx="5" fill="#ffd23f" transform="rotate(-12 21 25)"/><rect x="28" y="6" width="28" height="36" rx="5" fill="#fffaf0" transform="rotate(8 42 24)"/></g><g transform="rotate(8 42 24)" fill="none" stroke="#1d1a4d" stroke-width="3" stroke-linecap="round"><path d="M35 19v2M49 19v2"/><path d="M34 27q8 10 16 0z" fill="#e5306f" stroke-linejoin="round"/></g></svg>`;
const BOARDPIC=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 30v15" stroke="#1d1a4d" stroke-width="5" stroke-linecap="round"/><rect x="4" y="6" width="40" height="25" rx="4" fill="#1257b8" stroke="#1d1a4d" stroke-width="3"/><path d="M13 18l7 7L35 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CALPIC=PIC.calendar;
const scene=pics=>`<svg viewBox="0 0 120 120" aria-hidden="true">${pics.map(([k,x,y,z])=>PIC[k].replace('<svg ',`<svg x="${x}" y="${y}" width="${z}" height="${z}" `)).join('')}</svg>`;
const openCards=()=>CARDS.map((_,n)=>n).filter(n=>mem.fin[CARDS[n][0]-1]);
// Least-read cards first, about 4 useful ones in each set, then mixed.
const pickDeck=()=>{
 const all=shuffle(openCards()).sort((a,b)=>mem.rd[a]-mem.rd[b]),use=all.filter(n=>CARDS[n][6]).slice(0,4);
 return shuffle([...use,...all.filter(n=>!use.includes(n)).sort((a,b)=>mem.rd[a]-mem.rd[b]||(CARDS[a][6]||0)-(CARDS[b][6]||0)).slice(0,DECK-use.length)]);
};
let deck=null; // {ids, i: card now, shown: picture is out, help: words tapped, t: when it appeared}
const openSide=s=>{
 if(!history.state?.akshar)try{history.pushState({akshar:1},'')}catch(e){} // phone's back button returns to the map
 toScreen(s);area.scrollTop=0;
};
const startCards=()=>{deck={ids:pickDeck(),i:0,shown:false,help:0,t:Date.now(),first:true};openSide('cards')};
const deckDots=()=>{dots.innerHTML=deck.ids.map((_,n)=>`<i class="${n===deck.i?'now':n<deck.i?'on':''}"></i>`).join('')};
const cardIdle=()=>{clearTimeout(idle);idle=setTimeout(()=>{if(screen==='cards'&&state.step<0&&deck&&!deck.shown)say([['अटको तो शब्द पै हाथ लगाओ, मैं बोल दूँगा।','Atko to shabd pai haath lagaao, main bol doonga.']])},9000)};
const renderCards=()=>{
 clearTimeout(idle);
 if(!deck||!deck.ids.length){screen='map';render();return}
 deckDots();
 if(deck.i>=deck.ids.length){renderDeckEnd();return}
 const c=CARDS[deck.ids[deck.i]],hi=c[1].split(' '),ro=c[2].split(' ');
 current={prompt:[['पढ़ो, यो के लिख्या सै? फेर ऊपर सरकाओ अर फोटू देखो।','Padho, yo ke likhya sai? Pher oopar sarkaao ar photu dekho.']]};
 stage.innerHTML=`<div class="rcard" id="rcard"><div class="rtext${hi.length>3?' long':''}">${hi.map((w,n)=>`<button class="rw" data-n="${n}">${w}</button>`).join(' ')}</div><button class="rpic" id="rpic" aria-label="फोटू देखो"><svg class="cover" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M24 40V10M11 22l13-13 13 13"/></svg></button></div>`;
 stage.querySelectorAll('.rw').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(!deck.shown){deck.help++;cardIdle()}say([[hi[n],ro[n],1]])});
 $('rpic').onclick=()=>{if(!deck.shown)turnCard()};
 deck.shown=false;deck.help=0;deck.t=Date.now();
 next.classList.add('show');
 if(deck.first){deck.first=false;say(current.prompt)}
 cardIdle();
};
// First turn: show the picture and count the card as read. Second turn: next card.
const turnCard=()=>{
 if(!deck||deck.i>=deck.ids.length)return;
 if(deck.shown){try{speechSynthesis.cancel()}catch(e){}deck.i++;render();return}
 const id=deck.ids[deck.i],c=CARDS[id];
 deck.shown=true;clearTimeout(idle);
 mem.rd[id]=Math.min(1000,mem.rd[id]+1);markToday();store();
 track('cr',id,deck.help,Date.now()-deck.t);
 const pic=$('rpic');pic.classList.add('out');pic.innerHTML=scene(c[3]);pic.setAttribute('aria-label','फोटू');
 yay();current={prompt:[[c[1],c[2],1],[c[4],c[5],1]]};say(current.prompt);
};
const renderDeckEnd=()=>{
 const n=deck.ids.length,sg=suggested();
 track('cf',n);stat('c');sync(true);sendStats();
 current={prompt:[[`शाबाश! थमनै ${n} पत्ते पढ़ लिए।`,`Shaabaash! Thamnai ${n} patte padh liye.`],sg>=0?['इब नया पाठ सीखो, फेर नये पत्ते खुलैंगे।','Ib naya paath seekho, pher naye patte khulainge.']:['इब थोड़ा आराम करो। फेर मिलांगे!','Ib thoda aaraam karo. Pher milaange!']]};
 stage.innerHTML=`<div class="start">${FACE(true)}<div class="pair">${sg>=0?`<button id="goL" class="node now" aria-label="पाठ ${sg+1}"><span class="letter">${LESSONS[sg].icon}</span>${PIC[LESSONS[sg].pic]}</button>`:''}<button id="more" class="icon" aria-label="और पत्ते">${CARDPIC}</button></div></div>`;
 if(sg>=0)$('goL').onclick=()=>{screen='map';openLesson(sg)};
 $('more').onclick=startCards;
 confetti(70);yay();say(current.prompt);
};
// Swipe up (or left) turns the card, like short videos. Buttons do the same for anyone who does not swipe.
let sx=0,sy=0,swiping=false,swipedAt=0;
const area=stage.parentElement;
area.addEventListener('pointerdown',e=>{swiping=state.step<0&&screen==='cards'&&e.isPrimary;sx=e.clientX;sy=e.clientY});
window.addEventListener('pointerup',e=>{if(!swiping)return;swiping=false;const dx=e.clientX-sx,dy=e.clientY-sy;
 if((dy<-45&&-dy>Math.abs(dx))||(dx<-45&&-dx>Math.abs(dy))){swipedAt=Date.now();turnCard()}});
window.addEventListener('pointercancel',()=>{swiping=false});
area.addEventListener('click',e=>{if(Date.now()-swipedAt<350&&screen==='cards'){e.stopPropagation();e.preventDefault()}},true); // a swipe that ends on a button is not a tap

// Everything the learner can read now, worked out from the lessons done, so it can never be lost or fall behind.
const readable=()=>{
 const out=[],seen=new Set();
 const add=(w,r,p,en)=>{if(!seen.has(w)){seen.add(w);out.push({w,r,p,en})}};
 LESSONS.forEach((l,n)=>{
  if(n===0&&mem.fin[0])add('बस','bus','bus');
  l.steps.forEach((st,i)=>{if(!mem.fin[n]&&i>=mem.max[n])return;
   if(st.learn==='word')add(st.x.w,st.x.wt,st.x.p);else if(st.learn==='en')add(st.text,st.tapA[0][1],st.pic,st.tapA[0][0])})});
 return out;
};
const renderWall=()=>{
 clearTimeout(idle);
 const ws=readable().reverse(),blanks=suggested()<0?0:4;
 current={prompt:[[`ये ${ws.length} शब्द थम पढ़ सको सो।`,`Ye ${ws.length} shabd tham padh sako so.`],['जद गाड़ी खड़ी हो, आसपास के बोर्डां पै इननै ढूँढो।','Jad gaadi khadi ho, aaspaas ke bordaan pai innai dhoondho.',1]]};
 stage.innerHTML=`<div class="wall">${ws.map((x,n)=>`<button class="tile" data-n="${n}"><span${x.en?' class="en"':''}>${x.w}</span>${PIC[x.p]}</button>`).join('')}${'<div class="tile blank" aria-hidden="true"></div>'.repeat(blanks)}</div>`;
 stage.querySelectorAll('.tile[data-n]').forEach(b=>b.onclick=()=>{const x=ws[+b.dataset.n];say([[x.en||x.w,x.r,1]])});
 say(current.prompt);
};
const render=()=>{
 view++;drawDots();done=false;next.classList.remove('show');showInstall(state.step<0&&screen==='map');
 document.body.classList.toggle('home',state.step<0&&!SIDE.has(screen));
 document.body.classList.toggle('leave',state.step<0&&canLeave());
 back.classList.toggle('show',state.step>0&&!check&&!memo);
 document.body.dataset.screen=state.step<0?screen:'lesson';
 if(state.step<0){if(screen==='who')renderWho();else if(screen==='me')renderMe();else if(screen==='add')renderAdd();else if(screen==='consent')renderConsent();else if(screen==='name')renderName();else if(screen==='cards')renderCards();else if(screen==='wall')renderWall();else{renderMap();armIdle()}return}
 const S=STEPS[state.step];
 if(S.t==='intro'){
  current={prompt:S.prompt};
  stage.innerHTML=`<div class="pair"><button class="big letter${S.en?' wide en':''}" id="tapA" aria-label="${S.text}">${S.text}</button><button class="big pic" id="tapB" aria-label="फोटू">${PIC[S.pic]}</button></div><div class="word" aria-hidden="true">${S.cap}</div>`;
  $('tapA').onclick=()=>say(S.tapA);$('tapB').onclick=()=>say(S.tapB);
  sayStep(S.prompt);later(()=>{done=true;next.classList.add('show')},1800);
 }
 else if(S.t==='matra'){const MN=['आ की मात्रा','aa ki maatra'];
  current={prompt:S.prompt};
  stage.innerHTML=`<div class="eq"><button class="big letter" id="tapA" aria-label="${S.a}">${S.a}</button><span>+</span><button class="big letter matra" id="tapM" aria-label="${(S.mn||MN)[0]}"><span>${S.m?(/^[\u0900-\u0903\u093A-\u094F]/.test(S.m)?'◌':'')+S.m:'ा'}</span></button><span>=</span><button class="big letter wide hot" id="tapR" aria-label="${S.r}">${S.r}</button></div>`;
  $('tapA').onclick=()=>say([[S.a,S.a]]);$('tapM').onclick=()=>say([S.mn||MN]);$('tapR').onclick=()=>say([[S.r,S.r]]);
  sayStep(S.prompt);later(()=>{done=true;next.classList.add('show')},2200);
 }
 else if(S.t==='build'){
  const x=S.x;current={prompt:S.prompt};
  stage.innerHTML=`<div class="eq${x.parts.length>2?' nowrap':''}${x.parts.length>3?' n4':''}">${x.parts.map((p,n)=>`<button class="big letter part" data-n="${n}" aria-label="${p[0]}">${p[0]}</button>`).join('<span>+</span>')}</div><div class="pair"><button class="big letter wide${isLong(x.w)?' long':''}" id="tapW" aria-label="${x.w}">${x.w}</button><button class="big pic" id="tapP" aria-label="फोटू">${PIC[x.p]}</button></div>`;
  stage.querySelectorAll('.part').forEach(b=>b.onclick=()=>say([x.parts[+b.dataset.n]]));
  $('tapW').onclick=$('tapP').onclick=()=>say([...x.parts,[x.w,x.wt]]);
  sayStep(S.prompt);later(()=>{done=true;next.classList.add('show')},2400);
 }
 else if(S.t==='choose'){
  current={prompt:S.prompt,ok:S.ok,after:S.after};const h=S.head;
  const head=h.kind==='ear'?`<div class="prompt"><button class="ear" id="tapH" aria-label="सुनिए">${EAR}</button></div>`
   :h.kind==='sign'?`<div class="signwrap"><button class="sign${SIGNCLS.filter(k=>h[k]).map(k=>' '+k).join('')}" id="tapH" aria-label="बोर्ड">${h.text}</button></div>`
   :h.kind==='pic'?`<div class="prompt"><button class="big pic" id="tapH" aria-label="फोटू">${PIC[h.pic]}</button></div>`
   :`<div class="prompt"><button class="big letter${h.wide?' wide':''}${isLong(h.text)?' long':''}" id="tapH" aria-label="${h.text}">${h.text}</button></div>`;
  stage.innerHTML=head+`<div class="choices${S.words?' words':''}">${shuffle(S.opts()).map(optHTML).join('')}</div>`;
  $('tapH').onclick=()=>say(h.tap);
  sayStep(S.prompt);
 }
 else if(S.t==='type'){
  const x=S.x,seq=S.seq;let pos=0,miss=0;
  current={prompt:S.prompt,after:[[x.w+'!',x.wt+'!']]};
  stage.innerHTML=`<div class="pair"><button class="big pic" id="tapP" aria-label="फोटू">${PIC[x.p]}</button><div class="big letter wide typed" id="typed" aria-live="polite"></div></div><div class="keys">${shuffle(S.keys.slice()).map(k=>`<button class="key letter" data-k="${k}" aria-label="${k}">${/^[\u0901-\u0903\u093E-\u094C]$/.test(k)?'◌'+k:k}</button>`).join('')}</div>`;
  $('tapP').onclick=()=>say(S.prompt);
  const typed=$('typed');
  stage.querySelectorAll('.key').forEach(b=>b.onclick=()=>{
   if(done)return;armIdle();
   if(b.dataset.k===seq[pos]){pos++;miss=0;typed.textContent=seq.slice(0,pos).join('');stage.querySelectorAll('.key').forEach(k=>k.classList.remove('hint'));tone([[660,0,.12]],'triangle');
    if(pos===seq.length)win(typed);else say([[typed.textContent,S.hint[pos-1][1]],S.hint[pos]]);}
   else{miss++;oops();track('a',state.lesson,state.step,0,Date.now()-shownAt,mode());b.classList.remove('no2');void b.offsetWidth;b.classList.add('no2');say([['ना जी, यो कोन्या।','Na ji, yo konya.'],S.hint[pos]]);
    if(miss>=2)stage.querySelector(`.key[data-k="${seq[pos]}"]`)?.classList.add('hint');}
  });
  sayStep(S.prompt);
 }
 else if(S.t==='memostart'){
  const q=STEPS.length-2;
  current={prompt:[['पहलां याद की जांच! पुराणे शब्द याद सैं के?','Pahlaan yaad ki jaanch! Puraane shabd yaad sain ke?'],[`${q} फोटू आवैंगी। हर फोटू का शब्द पढ़ कै ढूँढो। शब्द बोल्या ना जावैगा।`,`${q} photu aavaingi. Har photu ka shabd padh kai dhoondho. Shabd bolya na jaavaiga.`],['शुरू करण खातर हरे तीर पै हाथ लगाओ।','Shuru karan khaatar hare teer pai haath lagaao.']]};
  stage.innerHTML=`<div class="start">${FACE(true)}<div class="qs" aria-hidden="true">${Array.from({length:q},()=>'<i></i>').join('')}</div></div>`;
  sayStep(current.prompt);later(()=>{done=true;next.classList.add('show')},1500);
 }
 else if(S.t==='memoend'){
  const q=STEPS.length-2,r=memo.right,to=memo.to,L=LESSONS[to];
  track('mf',r,q);sync(true);
  current={prompt:[r===q?['वाह! सारे शब्द याद सैं!','Waah! Saare shabd yaad sain!']:r>=q-2?[`शाबाश! ${r} शब्द याद थे।`,`Shaabaash! ${r} shabd yaad the.`]:['कोई बात ना। भूले होए शब्द काल फेर आवैंगे।','Koi baat na. Bhoole hoye shabd kaal pher aavainge.'],['इब पाठ शुरू करो। चमकते बटन पै हाथ लगाओ।','Ib paath shuru karo. Chamakte button pai haath lagaao.']]};
  stage.innerHTML=`<div class="start">${FACE(true)}<div class="stars" aria-label="${r} / ${q}">${Array.from({length:r},()=>STARON).join('')}</div><div class="pair"><button id="goL" class="node now" aria-label="पाठ ${to+1}"><span class="letter">${L.icon}</span>${PIC[L.pic]}</button><button id="again" class="icon" aria-label="घर"><svg viewBox="0 0 24 24" fill="none" stroke="#1d1a4d" stroke-width="2.6" stroke-linejoin="round"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg></button></div></div>`;
  $('goL').onclick=()=>openLesson(to);
  $('again').onclick=()=>$('home').click();
  memo=null;say(current.prompt);if(r)yay();done=true;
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
  track('ce',from,pass?1:0,check.miss.size);stat('k',from,pass?1:0);sync(true);sendStats();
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
  track(inPractice?'pe':'le',state.lesson);if(!inPractice)stat('f',state.lesson);sync(true);sendStats();
  current={prompt:[inPractice?['घणा बढ़िया! एक और राउंड?','Ghana badhiya! Ek aur round?']:Ls.done[0],['और खेलणा हो तो तारे आला बटन दबाओ।','Aur khelna ho to taare aala button dabaao.']]};
  stage.innerHTML=`<div class="start">${FACE(true)}<div class="stars" aria-label="तारे">${Array.from({length:Math.min(state.stars,24)},()=>STARON).join('')}</div><div class="pair"><button id="more" class="ear" aria-label="एक और राउंड"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffd23f" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></button><button id="again" class="icon" aria-label="घर"><svg viewBox="0 0 24 24" fill="none" stroke="#1d1a4d" stroke-width="2.6" stroke-linejoin="round"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg></button></div></div>`;
  $('more').onclick=()=>{STEPS=[...morePractice(state.lesson),{t:'end'}];inPractice=true;pmax=0;go(0)};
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
 if(!(memo&&STEPS[state.step].mem))track('a',state.lesson,state.step,1,Date.now()-shownAt,mode());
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
 const S=STEPS[state.step];if(memo&&S.mem)memoTap(S,b.dataset.k===current.ok);
 else if(b.dataset.k!==current.ok)track('a',state.lesson,state.step,0,Date.now()-shownAt,mode());
 if(b.dataset.k===current.ok)win(b);
 else{
  b.classList.add('no');oops();
  say([['कोई बात ना, फेर कोशिश करो।','Koi baat na, pher koshish karo.'],...current.prompt.slice(-1)]);
 }
};

const go=(n)=>{state.step=n;shownAt=Date.now();if(inPractice)pmax=Math.max(pmax,n);if(n>0&&!inPractice)markToday();save();render();stage.querySelector('button')?.focus({preventScroll:true})};
next.onclick=()=>{if(state.step<0&&screen==='cards'){turnCard();return}if(state.step<STEPS.length-1)go(state.step+1)};
back.onclick=()=>{if(state.step>0){lead=null;go(state.step-1)}};
speakBtn.onclick=()=>{if(state.step>=0)track('h',state.lesson,state.step);if(current?.prompt){say(current.prompt);armIdle()}};
const goHome=()=>{if(state.step>=0&&state.step<STEPS.length-1)track('q',state.lesson,state.step,Date.now()-shownAt);screen='map';inPractice=false;check=null;memo=null;lead=null;try{speechSynthesis.cancel()}catch(e){}clearTimeout(idle);go(-1)};
// The home button and the phone's own back button do the same: back to the journey map (progress is already saved),
// or to the list of names from the screens that add a learner.
const leave=()=>{
 if(state.step>=0||SIDE.has(screen)){goHome();return}
 if(screen==='add'){toScreen(addFrom);return}
 if(screen==='consent'){if(newHere())toScreen('who');return}
 if(screen==='who'&&needsAsk(P()))return; // no map before the sharing question is answered
 if(screen!=='map')goHome();
};
$('home').onclick=()=>{if(history.state?.akshar)history.back();else leave()};
$('people').onclick=openPeople;
window.addEventListener('popstate',()=>{if(closeHelp())return;leave()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeHelp();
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
const showInstall=(home)=>{onHome=home;installBtn.classList.toggle('show',home&&!isStandalone());if(home)applyUpdateIfSafe()};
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

// ---- old backup links (#r=...) still work ----
// Earlier versions could share progress as a link with the numbers after '#'. Opening one merges it in,
// keeping the furthest progress of each lesson. New versions back up by themselves (see sync below).
const unpack=(txt)=>{
 if(!/^[0-9.\-]{1,200}$/.test(txt))return null;
 const f=txt.split('.');if(f[0]!=='2'||f.length!==8)return null;
 const nums=t=>t.split('-').map(Number),fb=Number(f[4]);
 return clean({stars:Number(f[1]),at:nums(f[2]),max:nums(f[3]),fin:LESSONS.map((_,n)=>(fb>>n&1)===1),day:{last:Number(f[5]),streak:Number(f[6]),total:Number(f[7])}});
};
let restored=false;
const restoreFromLink=()=>{
 const h=location.hash;if(!h.startsWith('#r='))return;
 try{history.replaceState(null,'',location.pathname+location.search)}catch(e){} // tidy the address
 const got=unpack(h.slice(3));if(!got)return;
 mergeIn(got);mem.bk=1;store();keepSafe();
 restored=true;
};

// ---- learning events (only for learners who agreed) ----
// Small numbers only, no free text: [seconds, type, ...]. Types: o app opened (standalone, voice 1 hindi/2 other/0 none, profiles),
// ls lesson opened (lesson, step), cs skip-check started (lesson), a answer (lesson, step, right 1/0, ms on the screen, mode 0 lesson/1 practice/2 check),
// le lesson finished, pe practice round finished, ce check finished (lesson, passed, wrong), q left a lesson early (lesson, step, ms),
// h tapped "hear again" (lesson, step), i stuck 9 s with no tap (lesson, step), bg app put away mid-lesson (lesson, step),
// cr card read (card, words tapped for help, ms), cf set of cards finished (cards), sw switched learner, e app error (message only),
// m memory-check answer (lesson, step where the word is taught, first tap right 1/0, ms), mf memory check finished (right, asked).
const QMAX=10000; // months of offline learning (about 400 KB); sent in batches once there is internet
const qKey=p=>'akshar-q:'+p.pid;
const readQ=p=>{try{const q=JSON.parse(localStorage.getItem(qKey(p))||'[]');return Array.isArray(q)?q:[]}catch(e){return []}};
const track=(k,...a)=>{const p=P();if(p.ok!==1)return;
 const q=readQ(p);q.push([Math.floor(Date.now()/1000),k,...a.map(v=>typeof v==='number'?Math.max(0,Math.min(1e7,Math.round(v))):v)]);
 try{localStorage.setItem(qKey(p),JSON.stringify(q.slice(-QMAX)))}catch(e){}};
const mode=()=>check?2:inPractice?1:0;
let shownAt=Date.now();
let errCount=0;
// ---- nameless totals (api/stats.js): no id, name, time or device details; the server only adds them up ----
// c set of cards finished, f lesson finished (lesson), b put away mid-lesson (lesson, screen), k skip-ahead check (lesson, passed), e app error (message, lesson).
// Sent from every phone, also where the learner said "no" to sharing (owner's decision 2026-12-23). A phone is counted
// once (p), with no id, so the dashboard can hold totals back until enough phones report. Nothing from before this version is sent.
const SKEY='akshar-s',STATS_FROM_NO=true;
const statOk=()=>STATS_FROM_NO||P().ok!==0;
const readS=()=>{try{const s=JSON.parse(localStorage.getItem(SKEY)||'null');if(s&&Array.isArray(s.q))return s}catch(e){}return {p:0,q:[]}};
const stat=(k,...a)=>{if(!statOk())return;const s=readS();s.q.push([k,...a]);s.q=s.q.slice(-100);try{localStorage.setItem(SKEY,JSON.stringify(s))}catch(e){}};
let statBusy=false;
async function sendStats(keep){
 if(statBusy||!navigator.onLine||!/^https?:$/.test(location.protocol)||!statOk())return;
 const s=readS();if(!s.q.length&&s.p)return;
 const items=s.q.slice(0,50);if(!s.p)items.unshift(['p']);
 statBusy=true;
 try{const r=await post('/api/stats',{s:items},keep);
  if(r.ok){const n=readS();n.p=1;n.q=n.q.slice(s.p?items.length:items.length-1);try{localStorage.setItem(SKEY,JSON.stringify(n))}catch(e){}}
 }catch(e){}
 finally{statBusy=false}
}
const onErr=m=>{if(errCount++<5){const t=String(m||'error').slice(0,160);track('e',t);stat('e',t.slice(0,100),state.step>=0?state.lesson:-1)}};
window.addEventListener('error',e=>onErr(e.message));
window.addEventListener('unhandledrejection',e=>onErr(e.reason&&e.reason.message||e.reason));

// ---- quiet backup to the server (never asks the learner to do anything) ----
// Runs only for a learner who agreed. Works around the learner: on opening, every few minutes while
// learning, after a lesson, and when the app is put away. With no internet it simply waits; the phone
// keeps everything and sends it later. The answer is merged in, so a second phone or a restore never loses progress.
const APP_V='akshar-v26';
let syncing=false,lastSync=0;
const post=(url,body,keep)=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:!!keep,credentials:'same-origin',cache:'no-store'});
async function sync(force,keep){
 if(syncing||!navigator.onLine||!/^https?:$/.test(location.protocol))return;
 const p=P();
 // A learner who said "no" after "yes": tell the server once that sharing stopped. Nothing is deleted: the request
 // waits for the teacher's approval, and the phone keeps its key, progress and unsent events ("yes" again continues).
 if(p.stop&&p.ok!==1&&p.sid&&p.tok){syncing=true;try{const r=await post('/api/forget',{id:p.sid,tok:p.tok},keep);if(r.ok||r.status===401||r.status===404){p.stop=0;saveProf()}}catch(e){}syncing=false;return}
 // Left over from older versions (they cleared the key on "no"): the server now only marks it as stopped.
 if(p.del){syncing=true;try{const r=await post('/api/forget',{id:p.del.sid,tok:p.del.tok},keep);if(r.ok||r.status===401){p.del=null;saveProf()}}catch(e){}syncing=false;return}
 if(p.ok!==1)return;
 // A learner who said yes but has no server key (older versions cleared it after a refused key and then went
 // silent while the screen showed sharing is on): make a fresh key now, so their progress reaches the teacher again.
 if(!p.sid||!p.tok){p.sid=rid(16);p.tok=rid(32);failed(p,401);saveProf();dirty=true}
 const q=readQ(p);
 if(!force&&!dirty&&!q.length)return;
 if(!force&&Date.now()-lastSync<5*60e3)return;
 syncing=true;lastSync=Date.now();const sent=batchSize(q),wasDirty=dirty;dirty=false;
 try{
  const r=await post('/api/sync',{id:p.sid,tok:p.tok,name:p.name,nameAt:p.nameAt,pic:p.pic,prog:progObj(),ev:q.slice(0,sent),app:APP_V},keep);
  // The old record was deleted after an approved request, and the learner has said yes again since: start a new one.
  if(r.status===410){p.sid=rid(16);p.tok=rid(32);saveProf();dirty=true;setTimeout(()=>sync(true),2000);return}
  if(r.status===401){
   // The server no longer accepts this phone's key (for example after a restore link was used elsewhere). The learner
   // still said yes, so start a fresh record instead of going silent while the screen shows sharing is on.
   failed(p,401);p.sid=rid(16);p.tok=rid(32);saveProf();dirty=true;setTimeout(()=>sync(true),2000);return}
  if(!r.ok){
   failed(p,r.status);
   // A batch the server refuses (400) would be refused forever and block all later sending: drop those events, keep the progress.
   if(r.status===400&&sent===1){const left=readQ(p).slice(sent);try{localStorage.setItem(qKey(p),JSON.stringify(left))}catch(e){}}
   dirty=true;return}
  if(p.sf){track('sf',Math.floor((Date.now()-p.sf.t)/864e5),p.sf.n,p.sf.st);p.sf=null;saveProf()}
  const d=await r.json();
  // These events are safely stored now, so clear them even if another learner was picked meanwhile (or they would be sent twice).
  const left=readQ(p).slice(sent);try{localStorage.setItem(qKey(p),JSON.stringify(left))}catch(e){}
  if(sent&&left.length>=20)setTimeout(()=>sync(true),1500); // a long offline stretch: send the rest too
  if(P()!==p)return; // learner switched meanwhile; their next sync will pick up the merged progress
  let changed=mergeIn(clean(d.prog));
  if(typeof d.name==='string'&&Number.isInteger(d.nameAt)&&d.nameAt>p.nameAt){p.name=cleanName(d.name);p.nameAt=d.nameAt;changed=true}
  saveProf();
  if(changed){try{localStorage.setItem(p.key,JSON.stringify(progObj()))}catch(e){}if(state.step<0&&screen==='map')render()}
 }catch(e){failed(p,0);dirty=dirty||wasDirty}
 finally{syncing=false}
}
// A refused batch of several events is not dropped (the server only refuses a malformed body); a single refused event is.
// Events per upload: at most 300 and about 24 KB, well inside the server's 48 KB limit.
const batchSize=q=>{let n=0,b=0;while(n<q.length&&n<300){b+=JSON.stringify(q[n]).length+1;if(b>24e3)break;n++}return n};
// Failed uploads are remembered on the phone and reported once an upload works again (event sf), so the dashboard shows gaps.
const failed=(p,st)=>{p.sf=p.sf||{t:Date.now(),n:0,st:0};p.sf.n++;p.sf.st=st;saveProf()};
window.addEventListener('online',()=>{sync(true);sendStats()});
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState==='hidden'){if(state.step>=0&&!done){track('bg',state.lesson,state.step);stat('b',state.lesson,state.step)}sync(true,true);sendStats(true)}
 else sync(false)});
setInterval(()=>{if(document.visibilityState==='visible')sync(false)},60e3);
// Asking the browser to keep this site's data: also done for learners who use the app in the browser tab.
const startSharing=p=>{p.ok=1;p.stop=0;if(!p.sid){p.sid=rid(16);p.tok=rid(32)}p.del=null;saveProf();keepSafe();dirty=true};
// "No" after "yes": stop sending. Nothing is erased, on the phone or on the server (deletion needs the teacher's approval).
const stopSharing=p=>{p.ok=0;p.stop=1;saveProf();sync(true)};

// ---- restore on a new phone with the teacher's one-time link (#c=CODE) ----
let restoring=null;
async function restoreFromCode(){
 const h=location.hash;if(!h.startsWith('#c='))return;
 const code=h.slice(3).toUpperCase();
 try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
 if(!/^[A-Z2-9]{10}$/.test(code))return;
 let d=null;
 try{const r=await post('/api/restore',{code});if(r.ok)d=await r.json();else restoring='bad'}catch(e){restoring='net'}
 if(!d||!isSid(d.id)||!isTok(d.tok)){if(!restoring)restoring='bad';return}
 // Same learner already here: just give them the new key. Otherwise use this phone's only, still empty
 // profile, or add the learner as a new profile, so nobody else's progress is touched.
 let p=prof.list.find(x=>x.sid===d.id);
 if(!p){const cur=P();if(prof.list.length===1&&!cur.sid&&state.stars===0&&!mem.fin.some(Boolean))p=cur;else{p=newProfile();prof.list.push(p)}}
 p.sid=d.id;p.tok=d.tok;p.ok=1;p.del=null;p.name=cleanName(d.name)||p.name;p.nameAt=Number.isInteger(d.nameAt)?d.nameAt:p.nameAt;p.pic=Number.isInteger(d.pic)&&d.pic>=0&&d.pic<12?d.pic:p.pic;
 prof.cur=p.pid;saveProf();loadProgress();mergeIn(clean(d.prog));store();keepSafe();
 restoring='ok';
}
// ---- offline: service worker with a safe update ----
// A new version downloads quietly in the background. It is switched on at a moment the learner
// will not notice: while they are on the home map, or as soon as the app is put away (another app,
// screen off). Phones often keep the app open for days without ever really closing it, so waiting
// for a restart is not enough. Progress is saved first; if a lesson was open, the new version
// opens it again at the same screen.
let waitingWorker=null,updating=false;
const RESUME_KEY='akshar-resume';
function switchNow(){updating=true;save();
 if(state.step>=0&&!inPractice)try{sessionStorage.setItem(RESUME_KEY,JSON.stringify({pid:prof.cur,lesson:state.lesson,t:Date.now()}))}catch(e){}
 waitingWorker.postMessage({type:'SKIP_WAITING'});waitingWorker=null}
function applyUpdateIfSafe(){
 if(waitingWorker&&!updating&&onHome&&!help.classList.contains('open')&&screen==='map')switchNow();
}
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updating)location.reload()});
 window.addEventListener('load',()=>{
  navigator.serviceWorker.register('sw.js').then(reg=>{
   const offer=()=>{if(reg.waiting&&navigator.serviceWorker.controller){waitingWorker=reg.waiting;applyUpdateIfSafe()}};
   offer();
   reg.addEventListener('updatefound',()=>{const w=reg.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed')offer()})});
   // Look for a new version each time the app comes back to the front (at most every 10 minutes)
   // and every 30 minutes while it stays open; switch to it when the app is put away.
   let lastCheck=Date.now();
   const lookForUpdate=()=>{if(navigator.onLine&&Date.now()-lastCheck>10*60e3){lastCheck=Date.now();reg.update().catch(()=>{})}};
   document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='hidden'){if(waitingWorker&&!updating)switchNow()}
    else lookForUpdate()});
   setInterval(()=>{if(document.visibilityState==='visible'){lastCheck=0;lookForUpdate()}},30*60e3);
  }).catch(()=>{});
 });
}
// After an update switched on mid-lesson, open that lesson again where the learner was.
const resumeAfterUpdate=()=>{try{const r=JSON.parse(sessionStorage.getItem(RESUME_KEY)||'null');sessionStorage.removeItem(RESUME_KEY);
 if(r&&r.pid===prof.cur&&Number.isInteger(r.lesson)&&r.lesson>=0&&r.lesson<NL&&Date.now()-r.t<6*3600e3&&isOpen(r.lesson)&&screen==='map')openLesson(r.lesson)}catch(e){}};

screen=startScreen();
restoreFromLink();
render();
const welcomeBack=()=>{confetti(70);yay();current={prompt:[['थारी पुराणी पढ़ाई आ गई! चालो आगे सीखां।','Thaari puraani padhaai aa gayi! Chaalo aage seekhaan.'],...current.prompt]};say(current.prompt)};
if(restored)welcomeBack();
resumeAfterUpdate();
const codeRestore=async()=>{
 await restoreFromCode();
 if(restoring==='ok'){restoring=null;screen='map';if(state.step>=0)goHome();else render();welcomeBack()}
 else if(restoring){const net=restoring==='net';restoring=null;say(net?[['नेट चालू करो, फेर यो लिंक दोबारा खोलो।','Net chaalu karo, pher yo link dobaara kholo.']]:[['यो लिंक पुराणा हो गया। मास्टर जी तै नया लिंक माँगो।','Yo link puraana ho gaya. Master ji tai naya link maango.']])}
};
codeRestore();
window.addEventListener('hashchange',()=>{
 if(location.hash.startsWith('#r=')){restoreFromLink();if(restored&&state.step<0)render()}
 else if(location.hash.startsWith('#c='))codeRestore()});
// Each open of the app, once the voices are known; then the first quiet backup.
setTimeout(()=>{track('o',isStandalone()?1:0,hiVoice?1:fallbackVoice?2:0,prof.list.length);sync(true);sendStats()},3000);
}
