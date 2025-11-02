/* ---------- 1.  MULTILINGUAL TEXT ---------- */
const i18n = {
  en:{
    headerTitle:"Digital-Health Gap Survey",
    introTitle:"Help us map the gaps in digital health.",
    introDesc:"Your anonymous answers will guide NGOs and Ministries to build better, data-driven health services.",
    basicTitle:"Basic Information",
    labelName:"Full name *",labelInstitution:"Institution / Facility *",labelEmail:"Email *",labelRole:"Your role *",
    s1Title:"Section 1: Access to Health Services",
    s2Title:"Section 2: Digital Health Tools",
    s3Title:"Section 3: Workforce & Infrastructure",
    s4Title:"Section 4: Health Information Systems",
    tyTitle:"Thank You!",
    tyDesc:"Your responses have been saved securely. Together we close the digital-health gap."
  },
  kin:{
    headerTitle:"Iperereza ry’Ibura ry’Ikoranabuhanga mu Bucuruzi bw’Ubuzima",
    introTitle:"Dufashe gushushanya aho ikoranabuhanga mu buzima gifite ibura.",
    introDesc:"Ibisubizo byawe bidafitanye isano bigufasha Leta na NGOs gutanga serivisi nziza.",
    basicTitle:"Amakuru ya buri wese",
    labelName:"Amazina yose *",labelInstitution:"Ikigo / Ivuriro *",labelEmail:"Imeli *",labelRole:"Ubwoko bw’akazi *",
    s1Title:"Igice cya 1: Kugera ku serivisi z’ubuzima",
    s2Title:"Igice cya 2: Ibikoresho by’ikoranabuhanga",
    s3Title:"Igice cya 3: Abakozi n’ibikoresho",
    s4Title:"Igice cya 4: Sisiteme yo kuzuza amakuru",
    tyTitle:"Murakoze!",
    tyDesc:"Ibisubizo byawe bimeze neza bikabikwa mu buryo bwihariye."
  },
  ar:{
    headerTitle:"استقصاء الفجوات في الصحة الرقمية",
    introTitle:"ساعدنا في رسم خريطة الفجوات في الصحة الرقمية.",
    introDesc:"ستوجه إجاباتك المجهولة المنظمات غير الحكومية والوزارات لبناء خدمات صحية أفضل.",
    basicTitle:"المعلومات الأساسية",
    labelName:"الاسم الكامل *",labelInstitution:"المؤسسة / المنشأة *",labelEmail:"البريد الإلكتروني *",labelRole:"دورك *",
    s1Title:"القسم 1: الوصول إلى الخدمات الصحية",
    s2Title:"القسم 2: أدوات الصحة الرقمية",
    s3Title:"القسم 3: القوى العاملة والبنية التحتية",
    s4Title:"القسم 4: أنظمة المعلومات الصحية",
    tyTitle:"شكراً لك!",
    tyDesc:"تم حفظ إجاباتك بشكل آمن. معاً نغلق الفجوة في الصحة الرقمية."
  },
  fr:{
    headerTitle:"Enquête sur les lacunes du santé numérique",
    introTitle:"Aidez-nous à cartographier les lacunes du santé numérique.",
    introDesc:"Vos réponses anonymes guideront ONG et ministères pour construire de meilleurs services.",
    basicTitle:"Informations générales",
    labelName:"Nom complet *",labelInstitution:"Institution / Structure *",labelEmail:"E-mail *",labelRole:"Votre rôle *",
    s1Title:"Section 1: Accès aux services de santé",
    s2Title:"Section 2: Outils de santé numérique",
    s3Title:"Section 3: Personnel & Infrastructure",
    s4Title:"Section 4: Systèmes d’information sanitaire",
    tyTitle:"Merci!",
    tyDesc:"Vos réponses ont été sauvegardées. Ensemble, comblons la lacune."
  },
  sw:{
    headerTitle:"Utafiti wa Mapungufu ya Afya ya Kielektroniki",
    introTitle:"Tusaidie kutambua mapungufu ya afya ya kielektroniki.",
    introDesc:"Majibu yako ya siri yatasaidia serikali na mashirika ya kiraia kutoa huduma bora.",
    basicTitle:"Maelezo ya Msingi",
    labelName:"Jina kamili *",labelInstitution:"Taasisi / Zahanati *",labelEmail:"Barua pepe *",labelRole:"Jukumu lako *",
    s1Title:"Sehemu 1: Ufikiaji wa Huduma za Afya",
    s2Title:"Sehemu 2: Zana za Afya ya Kielektroniki",
    s3Title:"Sehemu 3: Wafanyakazi na Miundombinu",
    s4Title:"Sehemu 4: Mifumo ya Taarifa za Afya",
    tyTitle:"Asante!",
    tyDesc:"Majibu yako yamehifadhiwa salama. Pamoja tunafunga pengo."
  }
};

/* ---------- 2.  QUESTIONS (radio & select only for brevity) ---------- */
const questions = {
  s1:[
    {id:"q1",type:"radio",text:{en:"How far is the nearest health facility?",kin:"Ni kure cyane kure ivuriro ryegera?",ar:"ما هي المسافة إلى أقرب منشأة صحية؟",fr:"À quelle distance est l’établissement le plus proche ?",sw:"Ni mbali gani zahanati iliyo karibu?"},options:{en:["<1 km / <15 min","1–5 km / 15–30 min","6–10 km / 30–60 min",">10 km / >1 h"],kin:["<1 km","1–5 km","6–10 km",">10 km"],ar:["أقل من ١ كم","١–٥ كم","٦–١٠ كم",">١٠ كم"],fr:["<1 km","1–5 km","6–10 km",">10 km"],sw:["<1 km","1–5 km","6–10 km",">10 km"]}},
    {id:"q2",type:"radio",text:{en:"Ease to reach facility?",kin:"Ni byoroshye kugera ivuriro?",ar:"ما مدى سهولة الوصول؟",fr:"Facilité d’accès ?",sw:"Ni rahisi kufika zahanati?"},options:{en:["Very easy","Easy","Difficult","Very difficult"],kin:["Byoroshye cyane","Byoroshye","Birangiza","Birangiza cyane"],ar:["سهل جداً","سهل","صعب","صعب جداً"],fr:["Très facile","Facile","Difficile","Très difficile"],sw:["Rahisi sana","Rahisi","Ngumu","Ngumu sana"]}},
    {id:"q3",type:"radio",text:{en:"Main reason for not visiting?",kin:"Sababu nyamukuru yo kutajya ivuriro?",ar:"السبب الرئيسي لعدم المراجعة؟",fr:"Raison principale de ne pas consulter ?",sw:"Sababu kuu ya kutokwenda zahanati?"},options:{en:["High cost","Long distance","No transport","Poor quality","Lack of trust","Other"],kin:["Igiciro kinshi","Kure","Nta gutwara","Umubare mubi","Nta kwizera","Ibindi"],ar:["التكلفة","البعد","انعدام النقل","جودة رديئة","انعدام الثقة","أخرى"],fr:["Coût élevé","Longue distance","Pas de transport","Mauvaise qualité","Manque de confiance","Autre"],sw:["Gharama","Mbali","Hakuna usafiri","Huduma duni","Ukosefu wa imani","Nyingine"]}}
  ],
  s2:[
    {id:"d1",type:"radio",text:{en:"Do providers use digital tools to communicate?",kin:"Abamujyi bafite ibikoresho bya digital?",ar:"هل يستخدم المقدمون أدوات رقمية؟",fr:"Les prestataires utilisent-ils des outils numériques ?",sw:"Je, watoa huduma hutumia zana za kidijitali?"},options:{en:["Yes","No","Not sure"],kin:["Yego","Oya","Ntabizi"],ar:["نعم","لا","لست متأكداً"],fr:["Oui","Non","Pas sûr"],sw:["Ndiyo","Hapana","Sijui"]}},
    {id:"d2",type:"select",text:{en:"How often digital platforms used?",kin:"Ni kangahe bakoresha digital?",ar:"كم مرة تُستخدم المنصات؟",fr:"Utilisation des plateformes ?",sw:"Mara ngapi zana hutumika?"},options:{en:["Daily","Weekly","Monthly","Rarely","Never"],kin:["Buri munsi","Buri cyumweru","Buri kwezi","Rirare","Nta na rimwe"],ar:["يومياً","أسبوعياً","شهرياً","نادراً","أبداً"],fr:["Quotidien","Hebdo","Mensuel","Rarement","Jamais"],sw:["Kila siku","Kila wiki","Kila mwezi","Mara chache","Kamwe"]}}
  ],
  s3:[
    {id:"w1",type:"radio",text:{en:"Enough healthcare workers?",kin:"Hari abakozi banebwe?",ar:"هل يوجد عدد كافٍ؟",fr:"Assez de personnel ?",sw:"Je, kuna wafanyakazi wa kutosha?"},options:{en:["Yes","No","Not sure"],kin:["Yego","Oya","Ntabizi"],ar:["نعم","لا","لست متأكداً"],fr:["Oui","Non","Pas sûr"],sw:["Ndiyo","Hapana","Sijui"]}}
  ],
  s4:[
    {id:"h1",type:"radio",text:{en:"Regular data collection?",kin:"Baza amakuru buri gihe?",ar:"هل تجمع البيانات بانتظام؟",fr:"Collecte régulière ?",sw:"Je, kuna ukusanyaji wa data?"},options:{en:["Yes","Occasionally","Rarely","Never"],kin:["Yego","Rimwe na rimwe","Rirare","Nta na rimwe"],ar:["نعم","أحياناً","نادراً","أبداً"],fr:["Oui","Parfois","Rarement","Jamais"],sw:["Ndiyo","Mara kwa mara","Mara chache","Kamwe"]}}
  ]
};

let currentLang = 'en';
window.setLang = l => { currentLang=l; applyLang(); };

function applyLang(){
  document.documentElement.lang = currentLang==='ar'?'ar':'en';
  Object.keys(i18n.en).forEach(k=>{
    const el=document.getElementById(k);
    if(el) el.textContent = i18n[currentLang][k];
  });
  renderSections();
}
function renderSections(){
  ['s1','s2','s3','s4'].forEach(sec=>{
    const container=document.getElementById(sec+'Questions');
    container.innerHTML='';
    questions[sec].forEach(q=>{
      const div=document.createElement('div'); div.className='mb-6';
      const qText=q.text[currentLang] || q.text.en;
      div.innerHTML=`<label class="block font-medium mb-2">${qText}</label>`;
      if(q.type==='radio'){
        q.options[currentLang].forEach((opt,i)=>{
          div.innerHTML+=`
          <label class="flex items-center mb-2">
            <input type="radio" name="${q.id}" value="${i}" class="mr-2 text-primary focus:ring-primary">
            <span>${opt}</span>
          </label>`;
        });
      }
      if(q.type==='select'){
        let opts=q.options[currentLang].map((o,i)=>`<option value="${i}">${o}</option>`).join('');
        div.innerHTML+=`<select name="${q.id}" class="rounded-lg border-gray-300 focus:ring-primary focus:border-primary">${opts}</select>`;
      }
      container.appendChild(div);
    });
  });
}

/* ---------- 3.  NAVIGATION ---------- */
window.showPage = id => {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
};

/* ---------- 4.  SUBMIT ---------- */
window.submitSurvey = async () => {
  const data={
    basic:{
      name:document.getElementById('name').value,
      institution:document.getElementById('institution').value,
      email:document.getElementById('email').value,
      role:document.getElementById('role').value,
    },
    timestamp: serverTimestamp(),
    lang: currentLang
  };
  ['s1','s2','s3','s4'].for}