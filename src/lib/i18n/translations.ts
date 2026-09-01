export type Language = 'bg' | 'en';

export const translations = {
  bg: {
    // Brand & General
    brand: {
      name: 'СИГМА СТРОИТЕЛСТВО',
      tagline: 'СТРОИМ БЪДЕЩЕТО С ИНЖЕНЕРНА ПРЕЦИЗНОСТ.',
      subphrase: 'Архитектурен авторитет. Конструктивна строгост. Майсторство.',
      manifesto: 'Високотехнологично строителство и комплексно главно изпълнение за емблематични сгради, създадени да устоят на времето.',
    },
    // Navigation
    nav: {
      projects: 'Обекти',
      services: 'Услуги',
      process: 'Методология',
      about: 'За Компанията',
      contact: 'Контакти & Оферти',
      startProject: 'ЗАПИТВАНЕ ЗА ПРОЕКТ',
      navigation: 'ГЛАВНО МЕНЮ',
      liveSite: 'Към сайта',
      adminPortal: 'CMS Портал',
    },
    // Hero & HUD
    hero: {
      eyebrow: 'СИГМА СТРОИТЕЛСТВО / ГЛАВНО ИЗПЪЛНЕНИЕ / 4D BIM ИНЖЕНЕРИНГ',
      titleLine1: 'НИЕ СТРОИМ',
      titleLine2: 'БЪДЕЩЕТО.',
      subtitle: 'Комплексно строителство и конструктивно инженерство от висок клас. Създаваме пространства с хирургическа точност и безупречни стандарти.',
      exploreProjects: 'РАЗГЛЕДАЙ ОБЕКТИТЕ',
      startProject: 'ЗАЯВИ КОНСУЛТАЦИЯ',
      scrollPrompt: 'СКРОЛНИ ЗА ИЗСЛЕДВАНЕ',
      hud: {
        coordinates: "43°12' N / 27°55' E",
        structuralSystem: '4D BIM ДИОРАМА / СТРОИТЕЛЕН ОСТРОВ',
        completionYear: 'АКТИВНА ПЛОЩАДКА',
        bimPhase: 'BIM / 7-СЛОЙНА СТРАТИГРАФИЯ',
        loadAnalysis: 'ТЕЛЕМЕТРИЯ НА ТОВАРА:',
        nominal: '100% В НОРМА (LOD 400)',
        matrixTitle: '3D СТРОИТЕЛНА ДИОРАМА',
        activeStage: 'АКТИВЕН ЕТАП:',
        deflection: 'СТРОИТЕЛЕН ТОЛЕРАНС:',
        coreAnchors: 'СТАБИЛИЗИРАНЕ:',
        postTensioned: 'ДЪЛБОКО ФУНДИРАНЕ',
        scrollHint: 'СКРОЛНИ ЗА ВЕРТИКАЛНО РАЗГЛОБЯВАНЕ',
        eurocode: 'СЪОТВЕТСТВИЕ С ЕВРОКОД 2, 3 И 8',
        phases: {
          phase1: '01 СЪБРАН 3D ОСТРОВ (ASSEMBLED)',
          phase2: '02 ГЕОТЕХНИКА & ТЕЖКА ТЕХНИКА',
          phase3: '03 ЕТАЖИ, СКЕЛЕ & ФОРМОВКА',
          phase4: '04 РАЗГЛОБЕНА СТРАТИГРАФИЯ (EXPLODED)',
        },
      },
    },
    // Intro
    intro: {
      eyebrow: 'ФИЛОСОФИЯ И ДИСЦИПЛИНА',
      ipd: 'ИНТЕГРИРАНО ИЗПЪЛНЕНИЕ НА ПРОЕКТИ (IPD)',
      fea: 'НЕЛИНЕЕН ДИНАМИЧЕН СЕИЗМИЧЕН АНАЛИЗ',
      headline1: 'СТРОИТЕЛСТВОТО Е ПОВЕЧЕ',
      headline2: 'ОТ ИЗГРАЖДАНЕ.',
      headline3: 'ТО Е ИНЖЕНЕРНО',
      headline4: 'СЪВЪРШЕНСТВО.',
      body: 'От първия геоложки сондаж до окончателното въвеждане в експлоатация (Акт 16), Сигма Строителство обединява конструктивна дисциплина, съвременни 4D BIM технологии и първокласни материали за изграждане на устойчиви и престижни сгради.',
    },
    // Projects
    projects: {
      badge: 'ПОРТФОЛИО И АРХИТЕКТУРЕН АРХИВ',
      heading: 'РЕАЛИЗИРАНИ И ТЕКУЩИ ОБЕКТИ',
      all: 'ВСИЧКИ ОБЕКТИ',
      residential: 'Жилищни Комплекси',
      commercial: 'Търговски & Офис Кули',
      industrial: 'Индустриални & Логистични',
      renovation: 'Реконструкции & Укрепвания',
      infrastructure: 'Инфраструктурни Проекти',
      viewAll: 'ВИЖ ВСИЧКИ АРХИТЕКТУРНИ ОБЕКТИ',
      area: 'РАЗГЪНАТА ЗАСТРОЕНА ПЛОЩ (РЗП):',
      duration: 'СРОК ЗА ИЗПЪЛНЕНИЕ:',
      team: 'ИНЖЕНЕРЕН ЕКИП:',
      year: 'ГОДИНА НА СТРОЕЖ:',
      status: 'СТАТУС НА СТРОИТЕЛСТВОТО:',
      exploreSpecs: 'Виж инженерни спецификации →',
      backToProjects: 'ОБРАТНО КЪМ ВСИЧКИ ОБЕКТИ',
      fullscreen: 'ПРЕГЛЕД НА ЦЯЛ ЕКРАН',
      specsHeader: 'ОБХВАТ НА СТРОЕЖА И АРХИТЕКТУРНА ВИЗИЯ',
      techApplied: 'ПРИЛОЖЕНИ ИНЖЕНЕРНИ ТЕХНОЛОГИИ',
      materialsPalette: 'ПАЛИТРА ОТ КОНСТРУКТИВНИ И ФАСАДНИ МАТЕРИАЛИ',
      credits: 'РЪКОВОДЕН И ПРОЕКТАНТСКИ ЕКИП',
      architect: 'АРХИТЕКТУРЕН ПРОЕКТ:',
      engineer: 'ГЛАВЕН КОНСТРУКТОР:',
      manager: 'РЪКОВОДИТЕЛ НА СТРОИТЕЛНАТА ПЛОЩАДКА:',
      client: 'ВЪЗЛОЖИТЕЛ / ИНВЕСТИТОР:',
      inquireSimilar: 'ЗАПИТВАНЕ ЗА ПОДОБЕН ПРОЕКТ',
      gallery: 'ГАЛЕРИЯ НА ОБЕКТА',
      galleryHint: 'КЛИКНЕТЕ ВЪРХУ СНИМКА ЗА ПОДРОБЕН ПРЕГЛЕД',
      prevProject: 'ПРЕДИШЕН ОБЕКТ',
      nextProject: 'СЛЕДВАЩ ОБЕКТ',
      archiveHeader: 'ПОРТФОЛИО АРХИВ / 2024 — 2026',
      archiveTitle: 'ИЗБРАНИ СТРОИТЕЛНИ ОБЕКТИ',
      archiveDesc: 'Всяка сграда в нашето портфолио е доказателство за конструктивна строгост, прецизна интеграция на инсталациите и архитектурна естетика от най-висок ранг.',
      statBuiltArea: 'ОБЩА РЗП:',
      statSeismic: 'СЕИЗМИЧНА КАТЕГОРИЯ:',
      statStandard: 'СТАНДАРТ ЗА КАЧЕСТВО:',
      statBim: 'ДИГИТАЛЕН 4D BIM МОДЕЛ:',
    },
    // Services
    services: {
      badge: 'СПЕЦИАЛИЗАЦИИ И СТРОИТЕЛНИ ВЪЗМОЖНОСТИ',
      heading: 'ДИСЦИПЛИНИ И ИНЖЕНЕРНИ УСЛУГИ',
      exploreAll: 'ВИЖ ВСИЧКИ УСЛУГИ',
      specsDeliverables: 'СПЕЦИФИКАЦИИ И РЕЗУЛТАТИ',
      headerBadge: 'ДИСЦИПЛИНИ И ВЪЗМОЖНОСТИ',
      headerTitle: 'УСЛУГИ И ЕКСПЕРТИЗА',
      headerDesc: 'От дълбоко фундиране и укрепителни мероприятия до 4D BIM дигитални двойници, Сигма гарантира пълно главно изпълнение с хирургическа прецизност.',
      modelBadge: 'ИНТЕГРИРАН МОДЕЛ НА ИЗПЪЛНЕНИЕ',
      modelTitle: 'ПЪЛЕН СПЕКТЪР ТЕХНИЧЕСКО СЪВЪРШЕНСТВО',
      zeroDefectTitle: 'НУЛЕВ ДЕФЕКТ ПРИ ПРЕДАВАНЕ',
      zeroDefectDesc: 'Всяка фаза се валидира чрез лазерно 3D сканиране и независими лабораторни проби на бетона преди подписване на акт.',
      directCraftTitle: 'СОБСТВЕНИ ЕКИПИ И МЕХАНИЗАЦИЯ',
      directCraftDesc: 'Собствени бригади за монолитен стоманобетон, видим архитектурен бетон, метални конструкции и високотехнологични фасадни системи.',
      warrantyTitle: 'ДЪЛГОСРОЧНА ГАРАНЦИЯ',
      warrantyDesc: '10-годишна пълна конструктивна гаранция с непрекъснат мониторинг на сградата в експлоатация.',
    },
    // About
    about: {
      badge: 'НАСЛЕДСТВО, ЕТИКА И ОПИТ',
      title: 'ПОСТРОЕНО ВЪРХУ ПРЕЦИЗНОСТ.',
      titleHighlight: 'ВОДЕНО ОТ ИНОВАЦИЯ.',
      labBadge: 'ЦЕНТРАЛЕН ОФИС И ИНЖЕНЕРЕН ЛАБ / СОФИЯ',
      visionTitle: 'КОНСТРУКТИВЕН ЛИДЕР ОТ 2011 ГОДИНА',
      visionP1: 'Основана като специализирано бюро за комплексни инженерни изчисления, Сигма се утвърди като водещ главен изпълнител на мащабни капитални обекти в Югоизточна Европа.',
      visionP2: 'Ние премахваме пропастта между смелите архитектурни чертежи и реалността на строителната площадка чрез 4D BIM координация, лазерен контрол и стриктна безопасност.',
      metrics: {
        zeroLostTime: '0 ТРУДОВИ ЗЛОПОЛУКИ СЪС ЗАГУБА НА ВРЕМЕ',
        tolerance: '±1.0MM СТРОИТЕЛЕН ТОЛЕРАНС',
        isoCertified: 'СЕРТИФИКАТИ ISO 9001 / ISO 14001 / ISO 45001',
      },
      timelineBadge: 'ХРОНОЛОГИЯ НА РАЗВИТИЕТО',
      timelineTitle: '15 ГОДИНИ ИНЖЕНЕРНИ ПОСТИЖЕНИЯ',
      teamBadge: 'РЪКОВОДЕН ЕКИП',
      teamTitle: 'ГЛАВНИ ИНЖЕНЕРИ И СТРОИТЕЛНИ ДИРЕКТОРИ',
    },
    // Process
    process: {
      badge: 'МЕТОДОЛОГИЯ И УПРАВЛЕНИЕ НА ЖИЗНЕНИЯ ЦИКЪЛ',
      heading: 'СТРОИТЕЛНИЯТ ПРОЦЕС НА СИГМА',
      protocol: '5-ФАЗЕН СТАНДАРТ ЗА БЕЗУПРЕЧНО КАЧЕСТВО',
      stage: 'ЕТАП',
      prevStage: '← ПРЕДИШЕН ЕТАП',
      nextStage: 'СЛЕДВАЩ ЕТАП →',
      mandatoryDeliverables: 'ЗАДЪЛЖИТЕЛНИ РЕЗУЛТАТИ',
      qualityAssured: 'СЕРТИФИЦИРАНО КАЧЕСТВО',
    },
    // Stats & Bento
    stats: {
      badge: 'РЕЗУЛТАТИ В ЦИФРИ',
      heading: 'ПРОЕКТИРАНО И ИЗПЪЛНЕНО ЗА ВЕЧНОСТТА',
      subtitle: 'Петнадесет години безупречна инженерна репутация, над 180 000 кв.м РЗП и комплексни конструкции в цяла България.',
      card1Badge: 'КОНСТРУКТИВНА СТАБИЛНОСТ',
      card1Title: 'ИНЖЕНЕРНА ТОЧНОСТ И СТРОГОСТ',
      card1Desc: 'Всеки фундамент и конзолна греда преминават компютърен нелинеен анализ за сеизмична устойчивост и минимален въглероден отпечатък.',
      card2Badge: 'ДИГИТАЛИЗАЦИЯ',
      card2Title: '4D BIM И ДИГИТАЛЕН БЛИЗНАК',
      card2Desc: 'Пълното виртуално моделиране премахва 100% от пространствените колизии между структури и инсталации още преди изкопните работи.',
      card3Badge: 'МАТЕРИАЛИ ОТ НАЙ-ВИСОК КЛАС',
      card3Title: 'СЕРТИФИЦИРАНО СЪОТВЕТСТВИЕ',
      card3Desc: 'Директни доставки на сертифициран нисковъглероден бетон C35/45, стъклопакети Saint-Gobain и европейска стомана S355.',
      card4Badge: 'РАБОТА НА СТРОИТЕЛНАТА ПЛОЩАДКА',
      card4Title: 'БЕЗКОМПРОМИСЕН КОНТРОЛ НА ТЕРЕН',
      card4Desc: 'Директно оперативно ръководство от дипломирани строителни инженери за перфектен видим бетон, скрити трасета и геометрична прецизност.',
    },
    // Technology
    tech: {
      badge: 'ДИГИТАЛНО ИНЖЕНЕРСТВО И 4D СТРАТИГРАФИЯ',
      heading: 'СТРОИТЕЛСТВО С ХИРУРГИЧЕСКА ПРЕЦИЗНОСТ.',
      bimCert: 'СЕРТИФИЦИРАН ПО ISO 19650 BIM LEVEL 2',
      matrixTitle: 'ИНТЕРАКТИВНО РАЗГЛОБЯВАНЕ ПО СЛОЕВЕ (4D BIM)',
      interactive: 'ИНТЕРАКТИВНО 3D ЗАВЪРТАНЕ',
      layers: {
        layer1: '01 ФУНДАМЕНТ & СТОМАНОБЕТОННО ЯДРО',
        layer2: '02 ОВК, ВИК & ЕЛЕКТРО ИНСТАЛАЦИИ',
        layer3: '03 ЕНЕРГИЙНА ОКАЧЕНА ФАСАДА & КРАН',
      },
    },
    // CTA
    cta: {
      badge: 'СТАРТИРАЙТЕ ВАШИЯ ПРОЕКТ',
      heading: 'НЕКА ИЗГРАДИМ НЕЩО ИЗКЛЮЧИТЕЛНО.',
      subtitle: 'Партнирайте си с водещ главен изпълнител, който поставя качеството, спазването на сроковете и инженерната честност на първо място.',
      primaryBtn: 'СТАРТИРАЙТЕ СВОЯ ПРОЕКТ →',
      secondaryBtn: 'СВЪРЖЕТЕ СЕ С НАС',
    },
    // Contact
    contact: {
      badge: 'ЗАПИТВАНЕ ЗА ОФЕРТА (RFP) / ТЕХНИЧЕСКА КОНСУЛТАЦИЯ',
      heading: 'ЗАПОЧНЕТЕ ВАШИЯ ПРОЕКТ',
      subtitle: 'Свържете се директно с нашите главни инженери. Разглеждаме всички геотехнически доклади, архитектурни проекти и предварителни бюджети при пълна търговска конфиденциалност.',
      typologyLabel: '01 / ИЗБЕРЕТЕ ВИД НА СТРОИТЕЛНИЯ ОБЕКТ *',
      contactDetailsLabel: '02 / ДАННИ ЗА КОНТАКТ С ВЪЗЛОЖИТЕЛЯ',
      fullName: 'ИМЕ И ФАМИЛИЯ *',
      company: 'КОМПАНИЯ / ИНВЕСТИТОР',
      email: 'ИМЕЙЛ АДРЕС *',
      phone: 'ТЕЛЕФОНЕН НОМЕР',
      budgetLabel: '03 / ОРИЕНТИРОВЪЧЕН ИНВЕСТИЦИОНЕН БЮДЖЕТ',
      scopeLabel: '04 / ОБХВАТ НА ОБЕКТА И ТЕХНИЧЕСКО ЗАДАНИЕ *',
      scopePlaceholder: 'Опишете локацията на парцела, проектната фаза, очакваната разгъната застроена площ (РЗП), график за стартиране и специфични изисквания...',
      submitBtn: 'ИЗПРАТИ ЗАПИТВАНЕ ЗА ОФЕРТА →',
      submittingBtn: 'ШИФРОВАНЕ И ИЗПРАЩАНЕ...',
      encrypted: '256-БИТОВО КРИПТИРАНА ВРЪЗКА',
      successBadge: 'ЗАПИТВАНЕТО Е ПРИЕТО УСПЕШНО',
      successHeading: 'БЛАГОДАРИМ ВИ. ЩЕ СЕ СВЪРЖЕМ С ВАС.',
      successDesc: 'Вашето техническо задание беше препратено директно към строителния борд на Сигма. Ще се свържем с вас в рамките на 24 работни часа.',
      submitAnother: 'НОВО ЗАПИТВАНЕ',
      executiveContact: 'ДИРЕКТЕН КОНТАКТ С РЪКОВОДСТВОТО',
      headquarters: 'ЦЕНТРАЛЕН ОФИС И УПРАВЛЕНИЕ',
      directInquiries: 'ДИРЕКТНИ ЗАПИТВАНИЯ',
      telephone: 'ТЕЛЕФОННА ЛИНИЯ',
      operationalHours: 'РАБОТНО ВРЕМЕ НА ОФИСА',
      hoursDesc: 'Понеделник — Петък: 08:30 — 19:00 EET\nСъбота: По предварителна уговорка за огледи на строителни площадки.\n24/7 Дежурна аварийна линия за активните строителни обекти.',
    },
    // Footer
    footer: {
      explore: 'НАВИГАЦИЯ & ОБЕКТИ',
      contactAndConnect: 'КОНТАКТИ & ОФИСИ',
      rights: 'ВСИЧКИ ПРАВА ЗАПАЗЕНИ.',
      privacy: 'Политика за поверителност',
      terms: 'Общи условия',
      cookies: 'Политика за бисквитките',
      cmsPortal: 'CMS Вход за екипа',
      hqLocation: 'ЦЕНТРАЛА: СОФИЯ / ВАРНА, БЪЛГАРИЯ',
    },
    // Cookie banner
    cookies: {
      title: 'ПОВЕРИТЕЛНОСТ И УПРАВЛЕНИЕ НА БИСКВИТКИТЕ',
      text: 'Използваме необходими технически бисквитки за сигурност, функционалност и висока производителност на 3D архитектурните визуализации.',
      acceptAll: 'Приеми всички',
      rejectOptional: 'Откажи незадължителните',
      save: 'Запази настройките',
      necessary: 'Задължителни системни',
      analytics: 'Анализ и производителност',
      marketing: 'Маркетинг настройки',
      required: 'Задължително',
    },
    // 404
    notFound: {
      badge: 'ГРЕШКА 404 / НЕОТКРИТИ КООРДИНАТИ',
      title: 'ТАЗИ СТРУКТУРА НЕ СЪЩЕСТВУВА.',
      desc: 'Търсената координата не може да бъде открита в базата данни на Сигма. Възможно е обектът да е преместен или архивиран.',
      backProjects: 'КЪМ ВСИЧКИ ОБЕКТИ',
      returnHome: 'НАЧАЛНА СТРАНИЦА',
    },
    // Legal Full Texts
    legal: {
      backHome: 'ОБРАТНО КЪМ НАЧАЛОТО',
      privacyBadge: 'ПРАВНА ИНФОРМАЦИЯ И GDPR',
      privacyTitle: 'ПОЛИТИКА ЗА ПОВЕРИТЕЛНОСТ',
      privacyContent: `В **„Сигма Строителство“ ООД** сигурността и поверителността на вашите лични данни са от първостепенно значение. Настоящата Политика за поверителност описва подробно как събираме, обработваме, съхраняваме и защитаваме вашите данни при посещение на нашия уебсайт, изпращане на запитване за строителна оферта (RFP) или заявяване на инженерна консултация, в пълно съответствие с Общия регламент относно защитата на данните (Регламент (ЕС) 2016/679 - GDPR) и Закона за защита на личните данни на Република България.

### 1. Администратор на лични данни
Администратор на личните данни, събирани чрез този уебсайт, е:
- **Наименование:** „Сигма Строителство“ ООД
- **Седалище и адрес на управление:** гр. София 1000, бул. „Цар Освободител“ 84
- **ЕИК/БУЛСТАТ:** 201194820
- **Имейл за контакт по въпроси на поверителността:** dpo@sigmaconstruction.com
- **Телефон:** +359 2 987 6543

### 2. Какви лични данни събираме
Ние обработваме само минимално необходимия обем данни за изпълнение на посочените цели:
- **Данни за контакт при запитване за оферта:** Име и фамилия, служебен или личен имейл адрес, телефонен номер, представлявана компания/инвеститор, вид на строителния обект (жилищен, търговски, индустриален, реновация), ориентировъчен бюджет и описание на проектното задание.
- **Технически и аналитични данни:** Анонимизирани IP адреси, вид и версия на браузъра, операционна система, резолюция на екрана, времеви отпечатъци на посещението и взаимодействия с 3D архитектурните модели, събирани чрез бисквитки единствено след вашето изрично съгласие.

### 3. Правно основание и цели на обработването
Вашите лични данни се обработват на следните правни основания:
1. **Преддоговорни отношения (Чл. 6, ал. 1, б. „б“ от GDPR):** За изготвяне на подробни индикативни строителни оферти, графични анализи и провеждане на предварителни технически консултации по ваше искане.
2. **Легитимен интерес (Чл. 6, ал. 1, б. „е“ от GDPR):** За гарантиране на киберсигурността на дигиталната ни платформа, предотвратяване на злоупотреби и оптимизиране на производителността на 3D визуализациите.
3. **Законово задължение (Чл. 6, ал. 1, б. „в“ от GDPR):** За спазване на приложимото българско и европейско строително, счетоводно и данъчно законодателство.
4. **Изрично съгласие (Чл. 6, ал. 1, б. „а“ от GDPR):** За използване на аналитични и маркетингови бисквитки.

### 4. Срок на съхранение на данните
- Запитвания за проекти, които не са довели до сключване на договор за строителство, се съхраняват за срок до **24 месеца** от последната комуникация за целите на последващи консултации, след което се заличават или анонимизират.
- Данни по сключени договори и строителна документация се съхраняват съгласно законоустановените срокове по ЗУТ (Закон за устройство на територията) и ДОПК (до 10 години).

### 5. Предоставяне на данни на трети страни
„Сигма Строителство“ **не продава, не отдава под наем и не предоставя** вашите лични данни на трети лица за маркетингови цели. Данни могат да бъдат предоставени единствено на:
- Доставчици на сигурни облачни сървърни услуги (Firebase / Google Cloud) в рамките на ЕС при най-високи стандарти за криптиране (AES-256).
- Държавни контролни органи, съдебни институции и строителни инспекции, когато това се изисква по силата на императивна правна норма.

### 6. Вашите права съгласно GDPR
Като субект на данни, вие разполагате с пълен набор от неотменими права:
- **Право на достъп:** Да поискате потвърждение дали обработваме ваши данни и копие от тях.
- **Право на коригиране:** Да актуализирате неточни или непълни лични данни.
- **Право на изтриване („Право да бъдеш забравен“):** Да поискате заличаване на данните, когато отпадне основанието за обработването им.
- **Право на ограничаване на обработването:** При оспорване на точността на данните.
- **Право на преносимост:** Да получите данните си в структуриран и машинно четим формат.
- **Право на възражение:** По всяко време срещу обработване, основано на легитимен интерес.
- **Право на жалба:** До Комисия за защита на личните данни (КЗЛД), гр. София 1592, бул. „Проф. Цветан Лазаров“ № 2, уебсайт: www.cpdp.bg.

За упражняване на вашите права можете да изпратите писмено заявление на: **privacy@sigmaconstruction.com**.`,

      termsBadge: 'ПРАВНА РАМКА И УСЛОВИЯ',
      termsTitle: 'ОБЩИ УСЛОВИЯ ЗА ПОЛЗВАНЕ',
      termsContent: `Добре дошли на официалната дигитална платформа на **„Сигма Строителство“ ООД**. С достъпа, разглеждането и използването на този уебсайт вие потвърждавате, че сте запознати, разбирате и приемате безусловно настоящите Общи условия.

### 1. Интелектуална собственост
Всички архитектурни визуализации, 3D BIM модели, инженерни чертежи, графични схеми, текстови материали, фотографии на реализирани обекти, лога и софтуерен код на този уебсайт представляват обекти на авторско право и изключителна интелектуална собственост на „Сигма Строителство“ ООД или нейните партньори:
- **Забрана за копиране:** Всяко възпроизвеждане, копиране, модифициране, разпространение или публично показване на материали без изрично предварително писмено съгласие от „Сигма Строителство“ е строго забранено и представлява нарушение на Закона за авторското право и сродните му права.

### 2. Характер на информацията и запитвания за оферти (RFP)
- Публикуваните на уебсайта описания на обекти, инженерни технологии, параметри и 3D модели имат изцяло информативен и презентационен характер.
- Изпращането на онлайн запитване за оферта (RFP) през формуляра за контакт **не представлява сключване на обвързващ договор** за строителство или проектиране. Обвързващи договорни отношения възникват единствено след подписване на официален двустранен писмен договор между упълномощени представители на инвеститора и „Сигма Строителство“.

### 3. Отговорност и гаранции
- „Сигма Строителство“ полага непрекъснати усилия за поддържане на актуална, точна и технически изчерпателна информация на сайта. Въпреки това, дружеството не гарантира непрекъснатата и безупречна работа на уеб платформата при форсмажорни технически обстоятелства или профилактика.
- Всички гаранции за качество на извършените строително-монтажни работи (СМР) се уреждат индивидуално в съответните договори съгласно Наредба № 2 за минималните гаранционни срокове в строителството и БДС / Еврокод стандартите.

### 4. Потребителски задължения и сигурност
Потребителите се задължават:
- Да предоставят достоверни и коректни данни при попълване на контактните форми.
- Да не предприемат действия, застрашаващи сигурността на уебсайта, включително опити за неоторизиран достъп до административния CMS панел, разпространение на зловреден код или компрометиране на 3D рендер двигателя.

### 5. Приложимо право и юрисдикция
За всички въпроси, неуредени в настоящите Общи условия, се прилага действащото законодателство на Република България и Европейския съюз. Всички спорове, произтичащи от ползването на този уебсайт, ще се решават от компетентния съд в град София.`,

      cookiesBadge: 'РЕГЛАМЕНТ ЗА БИСКВИТКИТЕ & GDPR',
      cookiesTitle: 'ПОЛИТИКА ЗА БИСКВИТКИТЕ',
      cookiesContent: `Уебсайтът на **„Сигма Строителство“** използва бисквитки (cookies) и сходни технологии за осигуряване на сигурна, бърза и високотехнологична работа на платформата, включително рендиране на интерактивни 3D архитектурни модели. Настоящата политика обяснява какво представляват бисквитките, какви категории използваме и как можете да управлявате вашите предпочитания.

### 1. Какво представляват бисквитките?
Бисквитките са малки текстови файлове, които се запазват на вашето устройство (компютър, таблет или смартфон) при зареждане на уебстраници. Те позволяват на сайта да разпознава вашето устройство, да запомня езиковите ви предпочитания (Български / English), избраната визуална тема (Тъмна / Светла) и да оптимизира натоварването на графичния процесор при 3D анимации.

### 2. Категории бисквитки, които използваме

#### А. Задължителни системни бисквитки (Essential / Technical)
Тези бисквитки са строго необходими за коректното функциониране на уебсайта и не могат да бъдат изключени в нашите системи:
- **\`sigma_theme\`**: Запомня вашите предпочитания за Тъмна или Светла тема.
- **\`sigma_language\`**: Запомня избрания език на интерфейса (BG / EN).
- **\`sigma_cookie_consent\`**: Съхранява вашия избор относно категориите бисквитки.
- **Сигурност и сесии**: Защита срещу CSRF атаки и автентикация в административния CMS панел.

#### Б. Аналитични бисквитки за производителност (Performance / Analytics)
Тези бисквитки събират анонимна статистическа информация за начина, по който посетителите взаимодействат с уебсайта:
- Измерване на времето за зареждане на 3D моделите и страниците.
- Анонимен брой уникални посещения и най-разглеждани строителни обекти.
- Те се активират **единствено след вашето изрично съгласие** чрез нашия банер за поверителност.

#### В. Маркетингови и таргетиращи бисквитки (Marketing)
Позволяват представяне на релевантно съдържание за нашите корпоративни обекти и инвестиционни проекти в специализирани дигитални платформи (Google, LinkedIn). Активират се само при изрично одобрение.

### 3. Как да управлявате и изтривате бисквитките?
- **Чрез банера на сайта:** Можете по всяко време да промените вашите настройки, като натиснете бутона „Настройки на бисквитките“ в долната част на всяка страница.
- **Чрез настройките на браузъра:** Можете да настроите вашия интернет браузър да блокира или изтрива бисквитките (Chrome, Firefox, Safari, Edge). Имайте предвид, че деактивирането на задължителните бисквитки може да наруши работата на 3D анимациите и превключването на темите.

### 4. Контакт с нас
При въпроси относно политиката за бисквитките можете да се свържете с нас на: **privacy@sigmaconstruction.com**.`,
    },

    // Admin Panel Translations (BG)
    admin: {
      systemBadge: 'СИСТЕМА: СИГМА CMS V1.0',
      roleAdmin: 'АДМИНИСТРАТОР',
      signOut: 'Изход от CMS',
      nav: {
        overview: 'ПРЕГЛЕД',
        dashboard: 'Табло за управление',
        contentManagement: 'УПРАВЛЕНИЕ НА СЪДЪРЖАНИЕТО',
        projects: 'Обекти и Портфолио',
        services: 'Строителни Услуги',
        homepageCms: 'Начална страница CMS',
        aboutTimeline: 'За нас & Хронология',
        processSteps: 'Строителни Етапи',
        technologyBim: 'Технологии / BIM',
        communications: 'КОМУНИКАЦИЯ',
        inquiries: 'Клиентски Запитвания',
        emailTemplates: 'Имейл Шаблони',
        assetsSettings: 'НАСТРОЙКИ & РЕСУРСИ',
        mediaLibrary: 'Медийна Библиотека',
        generalSettings: 'Основни Настройки',
        seoMetadata: 'SEO & Метаданни',
        navigationMenu: 'Навигационно Меню',
        footerSettings: 'Настройки на Футъра',
        auditLog: 'Одитен Журнал (Дневник)',
        adminProfile: 'Администраторски Профил',
      },
      dashboard: {
        title: 'ЕКЗЕКУТИВНО ТАБЛО',
        subtitle: 'Анализ в реално време и пълен контрол на дигиталното присъствие на Сигма Строителство.',
        totalProjects: 'ОБЩО ОБЕКТИ',
        publishedProjects: 'АКТИВНИ / ПУБЛИКУВАНИ',
        draftProjects: 'ЧЕРНОВИ / В РАЗРАБОТКА',
        unreadInquiries: 'НОВИ ЗАПИТВАНИЯ',
        inquiriesTrend: 'ТЕНДЕНЦИЯ НА ЗАПИТВАНИЯТА (6 МЕСЕЦА)',
        categoryDistribution: 'РАЗПРЕДЕЛЕНИЕ ПО КАТЕГОРИИ СТРОЕЖИ',
        quickActions: 'БЪРЗИ ДЕЙСТВИЯ',
        createProject: 'Създай Нов Обект',
        addService: 'Добави Нова Услуга',
        editHomepage: 'Редактирай Начална Страница',
        viewInquiries: 'Прегледай Запитвания',
        recentActivity: 'ПОСЛЕДНА АКТИВНОСТ',
        recentInquiries: 'ПОСЛЕДНИ ВХОДЯЩИ ЗАПИТВАНИЯ',
        noActivity: 'Няма записани системни действия.',
        noInquiries: 'Няма постъпили нови клиентски запитвания.',
        viewAllInquiries: 'ВИЖ ВСИЧКИ ЗАПИТВАНИЯ',
        viewAllActivity: 'ВИЖ ПЪЛНИЯ ОДИТЕН ЖУРНАЛ',
      },
      projects: {
        title: 'УПРАВЛЕНИЕ НА ОБЕКТИТЕ',
        subtitle: 'Създаване, редактиране и публикуване на архитектурното портфолио.',
        createBtn: 'СЪЗДАЙ НОВ ОБЕКТ',
        searchPlaceholder: 'Търсене по име, локация, референтен номер...',
        categoryFilterAll: 'Всички Категории',
        statusFilterAll: 'Всички Статуси',
        statusPublished: 'ПУБЛИКУВАН',
        statusDraft: 'ЧЕРНОВА',
        statusArchived: 'АРХИВИРАН',
        actions: 'Действия',
        edit: 'Редакция',
        delete: 'Изтриване',
        duplicate: 'Дублирай',
        viewPublic: 'Преглед в сайта',
        confirmDelete: 'Сигурни ли сте, че искате да изтриете този обект?',
        deletedSuccess: 'Обектът е изтрит успешно',
        statusUpdated: 'Статусът на обекта е обновен',
        duplicatedSuccess: 'Обектът е дублиран като чернова',
        noProjectsFound: 'Няма намерени обекти по зададените критерии.',
      },
      services: {
        title: 'УПРАВЛЕНИЕ НА УСЛУГИ & НАПРАВЛЕНИЯ',
        subtitle: 'Управление на строителните дисциплини, инженерни мощности и спецификации.',
        addBtn: 'ДОБАВИ УСЛУГА',
        colNumber: 'Номер',
        colName: 'Наименование',
        colIcon: 'Икона',
        colStatus: 'Статус',
        colActions: 'Действия',
        statusPublished: 'ПУБЛИКУВАНА',
        statusUnpublished: 'НЕПУБЛИКУВАНА',
        confirmDelete: 'Сигурни ли сте, че искате да изтриете тази услуга?',
        deletedSuccess: 'Услугата е изтрита успешно',
        statusUpdated: 'Статусът на услугата е обновен',
      },
      messages: {
        title: 'КЛИЕНТСКИ ЗАПИТВАНИЯ & ОФЕРТИ',
        subtitle: 'Входяща поща за технически запитвания и искания за строителни оферти (RFP).',
        searchPlaceholder: 'Търсене по име, имейл, компания или текст...',
        allStatuses: 'Всички Статуси',
        statusNew: 'НОВО',
        statusInProgress: 'В ОБРАБОТКА',
        statusResponded: 'ОТГОВОРЕНО',
        statusArchived: 'АРХИВИРАНО',
        colSender: 'Изпращач & Компания',
        colContact: 'Контактна Информация',
        colMessage: 'Текст на Запитването',
        colDate: 'Дата & Час',
        colStatus: 'Статус',
        colActions: 'Действия',
        confirmDelete: 'Сигурни ли сте, че искате да изтриете това запитване?',
        deletedSuccess: 'Запитването е изтрито успешно',
        statusUpdated: 'Статусът на запитването е обновен',
        noMessages: 'Няма намерени запитвания.',
      },
      content: {
        homepageTitle: 'CMS НАЧАЛНА СТРАНИЦА',
        homepageSubtitle: 'Редакция на главните заглавия, текстове и призиви за действие.',
        aboutTitle: 'CMS ЗА НАС & ХРОНОЛОГИЯ',
        aboutSubtitle: 'Управление на историческите етапи и ръководния екип.',
        processTitle: 'CMS СТРОИТЕЛНА МЕТОДОЛОГИЯ',
        processSubtitle: 'Редакция на 5-те етапа на строителния процес и изискваните документи.',
        techTitle: 'CMS ТЕХНОЛОГИИ & BIM ИНЖЕНЕРИНГ',
        techSubtitle: 'Управление на 3D BIM параметри, дигитални двойници и сеизмични акценти.',
        saveBtn: 'ЗАПАЗИ ПРОМЕНИТЕ',
        saving: 'ЗАПАЗВАНЕ...',
        savedSuccess: 'Съдържанието е записано успешно!',
      },
      settings: {
        generalTitle: 'ОСНОВНИ НАСТРОЙКИ',
        generalSubtitle: 'Фирмени данни, контакти, локация и централни параметри.',
        seoTitle: 'SEO & МЕТАДАННИ',
        seoSubtitle: 'Търсачки, заглавия, описания и социални OpenGraph споделяния.',
        navTitle: 'НАВИГАЦИОННО МЕНЮ',
        navSubtitle: 'Управление на елементите в главното меню на сайта.',
        footerTitle: 'НАСТРОЙКИ НА ФУТЪРА',
        footerSubtitle: 'Юридически данни, контакти и линкове във футъра.',
        profileTitle: 'АДМИНИСТРАТОРСКИ ПРОФИЛ',
        profileSubtitle: 'Управление на акаунта и паролата за достъп.',
      },
    },
  },

  en: {
    // Brand & General
    brand: {
      name: 'SIGMA CONSTRUCTION',
      tagline: 'WE BUILD WHAT COMES NEXT WITH STRUCTURAL RIGOR.',
      subphrase: 'Architectural Authority. Engineering Precision. Mastery.',
      manifesto: 'High-performance general contracting and engineering for landmark structures engineered to endure.',
    },
    // Navigation
    nav: {
      projects: 'Projects',
      services: 'Services',
      process: 'Methodology',
      about: 'About Us',
      contact: 'Contact & RFP',
      startProject: 'START A PROJECT',
      navigation: 'MAIN MENU',
      liveSite: 'Live Site',
      adminPortal: 'CMS Portal',
    },
    // Hero & HUD
    hero: {
      eyebrow: 'SIGMA CONSTRUCTION / GENERAL CONTRACTING / 4D BIM ENGINEERING',
      titleLine1: 'WE BUILD',
      titleLine2: 'WHAT COMES NEXT.',
      subtitle: 'High-performance construction and structural engineering. We deliver landmark commercial and residential developments with surgical precision.',
      exploreProjects: 'EXPLORE PORTFOLIO',
      startProject: 'INQUIRE PROJECT',
      scrollPrompt: 'SCROLL TO EXPLORE',
      hud: {
        coordinates: "43°12' N / 27°55' E",
        structuralSystem: '4D BIM DIORAMA / FLOATING SITE ISLAND',
        completionYear: 'ACTIVE SITE',
        bimPhase: 'BIM / 7-LAYER STRATIGRAPHY',
        loadAnalysis: 'LOAD TELEMETRY:',
        nominal: '100% NOMINAL (LOD 400)',
        matrixTitle: '3D CONSTRUCTION DIORAMA',
        activeStage: 'ACTIVE STAGE:',
        deflection: 'FIELD TOLERANCE:',
        coreAnchors: 'STABILIZATION:',
        postTensioned: 'DEEP FOUNDATION MAT',
        scrollHint: 'SCROLL TO VERTICALLY EXPLODE',
        eurocode: 'EUROCODE 2, 3 & 8 COMPLIANT',
        phases: {
          phase1: '01 ASSEMBLED 3D ISLAND',
          phase2: '02 GEOTECHNICAL & MACHINERY',
          phase3: '03 FLOORS, SCAFFOLD & TIMBER',
          phase4: '04 VERTICAL 3D STRATIGRAPHY (EXPLODED)',
        },
      },
    },
    // Intro
    intro: {
      eyebrow: 'PHILOSOPHY & RIGOR',
      ipd: 'INTEGRATED PROJECT DELIVERY (IPD)',
      fea: 'NONLINEAR DYNAMIC SEISMIC ANALYSIS',
      headline1: 'CONSTRUCTION IS MORE',
      headline2: 'THAN BUILDING.',
      headline3: 'IT’S ENGINEERING',
      headline4: 'MASTERY.',
      body: 'From initial geotechnical drilling to final occupancy commissioning, Sigma Construction combines structural calculus, 4D BIM digital twins, and master craftsmanship to deliver generational architectural assets.',
    },
    // Projects
    projects: {
      badge: 'PORTFOLIO & ARCHITECTURAL ARCHIVE',
      heading: 'COMPLETED & ACTIVE DEVELOPMENTS',
      all: 'ALL DEVELOPMENTS',
      residential: 'Residential Complexes',
      commercial: 'Commercial & Office Towers',
      industrial: 'Industrial & Logistics',
      renovation: 'Retrofits & Restorations',
      infrastructure: 'Infrastructure Projects',
      viewAll: 'VIEW ALL ARCHITECTURAL ASSETS',
      area: 'TOTAL BUILT AREA (GFA):',
      duration: 'PROJECT DURATION:',
      team: 'ENGINEERING TEAM:',
      year: 'CONSTRUCTION YEAR:',
      status: 'CONSTRUCTION STATUS:',
      exploreSpecs: 'Explore Engineering Specs →',
      backToProjects: 'BACK TO ALL PROJECTS',
      fullscreen: 'FULLSCREEN INSPECTION',
      specsHeader: 'EXECUTIVE SUMMARY & ARCHITECTURAL SCOPE',
      techApplied: 'APPLIED ENGINEERING TECHNOLOGIES',
      materialsPalette: 'ARCHITECTURAL MATERIALS & FINISHES PALETTE',
      credits: 'PROJECT DIRECTORS & CONSULTANTS',
      architect: 'ARCHITECTURE & DESIGN:',
      engineer: 'LEAD STRUCTURAL ENGINEER:',
      manager: 'CONSTRUCTION PROJECT DIRECTOR:',
      client: 'CLIENT / SPONSOR:',
      inquireSimilar: 'INQUIRE SIMILAR PROJECT',
      gallery: 'PROJECT MEDIA GALLERY',
      galleryHint: 'CLICK IMAGE FOR HIGH-RESOLUTION LIGHTBOX',
      prevProject: 'PREVIOUS PROJECT',
      nextProject: 'NEXT PROJECT',
      archiveHeader: 'PORTFOLIO ARCHIVE / 2024 — 2026',
      archiveTitle: 'SELECTED CAPITAL PROJECTS',
      archiveDesc: 'Every structure in our portfolio is a testament to structural calculus, seamless MEP integration, and craftsmanship that endures for generations.',
      statBuiltArea: 'TOTAL BUILT AREA:',
      statSeismic: 'SEISMIC ZONE:',
      statStandard: 'QUALITY STANDARD:',
      statBim: 'DIGITAL 4D BIM MODEL:',
    },
    // Services
    services: {
      badge: 'CAPABILITIES & SPECIALIZATIONS',
      heading: 'DISCIPLINES & ENGINEERING SERVICES',
      exploreAll: 'EXPLORE ALL SERVICES',
      specsDeliverables: 'SPECIFICATIONS & DELIVERABLES',
      headerBadge: 'DISCIPLINES & CAPABILITIES',
      headerTitle: 'SERVICES & EXPERTISE',
      headerDesc: 'From geotechnical deep foundations to 4D BIM digital twins, Sigma Construction provides integrated general contracting with surgical engineering precision.',
      modelBadge: 'INTEGRATED DELIVERY MODEL',
      modelTitle: 'FULL SPECTRUM TECHNICAL EXCELLENCE',
      zeroDefectTitle: 'ZERO DEFECT HANDOVER',
      zeroDefectDesc: 'Every phase is verified through automated 3D laser scanning and independent laboratory concrete core testing prior to sign-off.',
      directCraftTitle: 'DIRECT IN-HOUSE CRAFTSMANSHIP',
      directCraftDesc: 'Dedicated specialized teams for cast-in-place structural concrete, structural steel fabrication, and high-performance building envelopes.',
      warrantyTitle: 'LIFETIME GUARANTEE',
      warrantyDesc: '10-year comprehensive structural warranty backed by continuous digital twin health monitoring.',
    },
    // About
    about: {
      badge: 'HERITAGE, RIGOR & HERITAGE',
      title: 'BUILT ON PRECISION.',
      titleHighlight: 'DRIVEN BY INNOVATION.',
      labBadge: 'HEADQUARTERS & STRUCTURAL ENGINEERING LAB / SOFIA',
      visionTitle: 'STRUCTURAL AUTHORITY SINCE 2011',
      visionP1: 'Founded as a specialized structural engineering practice, Sigma has grown into a full-service general contractor delivering landmark capital projects across Southeast Europe.',
      visionP2: 'We bridge the divide between visionary architectural design and field reality through 4D BIM constructability analysis, robotic laser layout, and uncompromising quality assurance.',
      metrics: {
        zeroLostTime: '0 LOST TIME INCIDENTS',
        tolerance: '±1.0MM FIELD TOLERANCE',
        isoCertified: 'ISO 9001 / ISO 14001 / ISO 45001 CERTIFIED',
      },
      timelineBadge: 'HISTORICAL MILESTONES',
      timelineTitle: '15 YEARS OF ENGINEERING MILESTONES',
      teamBadge: 'LEADERSHIP TEAM',
      teamTitle: 'PRINCIPALS & STRUCTURAL DIRECTORS',
    },
    // Process
    process: {
      badge: 'METHODOLOGY & LIFECYCLE MANAGEMENT',
      heading: 'THE SIGMA PROCESS',
      protocol: '5-PHASE PRECISION QUALITY PROTOCOL',
      stage: 'STAGE',
      prevStage: '← PREVIOUS STAGE',
      nextStage: 'NEXT STAGE →',
      mandatoryDeliverables: 'MANDATORY DELIVERABLES',
      qualityAssured: 'QUALITY ASSURED',
    },
    // Stats & Bento
    stats: {
      badge: 'MEASURED BY RESULTS',
      heading: 'ENGINEERED FOR MULTI-GENERATIONAL PERFORMANCE',
      subtitle: 'Fifteen years of structural discipline, complex commercial towers, and custom luxury residences across Southeast Europe.',
      card1Badge: 'STRUCTURAL INTEGRITY',
      card1Title: 'ENGINEERING PRECISION & CALCULUS',
      card1Desc: 'Every foundation footing and cantilevered beam undergoes nonlinear finite element simulations, ensuring multi-decade seismic stability.',
      card2Badge: 'DIGITAL TWIN',
      card2Title: '4D BIM & DIGITAL TWIN INTEGRATION',
      card2Desc: 'Full-lifecycle virtual pre-assembly eliminates 100% of spatial collisions and coordinates daily site execution with laser precision.',
      card3Badge: 'HIGH-GRADE MATERIALS',
      card3Title: 'CERTIFIED COMPLIANCE',
      card3Desc: 'Direct partnerships with European leaders in low-carbon C35/45 concrete, Saint-Gobain acoustic glass, and S355 structural steel.',
      card4Badge: 'FIELD EXECUTION',
      card4Title: 'UNCOMPROMISING FIELD CRAFT',
      card4Desc: 'On-site execution directed exclusively by senior Sigma construction engineers for immaculate architectural concrete and seamless MEP integration.',
    },
    // Technology
    tech: {
      badge: 'DIGITAL ENGINEERING & 4D STRATIGRAPHY',
      heading: 'BUILDING WITH SURGICAL PRECISION.',
      bimCert: 'ISO 19650 BIM LEVEL 2 CERTIFIED',
      matrixTitle: 'INTERACTIVE LAYERED DISSECTION (4D BIM)',
      interactive: 'INTERACTIVE 3D ORBIT',
      layers: {
        layer1: '01 SUBSTRUCTURE & REINFORCED SHEAR CORE',
        layer2: '02 MEP, CLIMATIC & ELECTRICAL NETWORKS',
        layer3: '03 UNITIZED ENERGY FACADE & TOWER CRANE',
      },
    },
    // CTA
    cta: {
      badge: 'START A CAPITAL PROJECT',
      heading: 'LET’S BUILD SOMETHING EXCEPTIONAL.',
      subtitle: 'Partner with an engineering-first construction firm that values precision, speed, and architectural integrity above all else.',
      primaryBtn: 'START YOUR PROJECT →',
      secondaryBtn: 'CONTACT SIGMA DIRECTORS',
    },
    // Contact
    contact: {
      badge: 'REQUEST FOR PROPOSAL (RFP) / TECHNICAL CONSULTATION',
      heading: 'START A PROJECT',
      subtitle: 'Begin the conversation with our structural directors. We review all geotechnical data, architectural plans, and preliminary budgets with strict commercial confidentiality.',
      typologyLabel: '01 / SELECT PROJECT TYPOLOGY *',
      contactDetailsLabel: '02 / STAKEHOLDER & CONTACT DETAILS',
      fullName: 'FULL NAME *',
      company: 'COMPANY / ORGANIZATION',
      email: 'EMAIL ADDRESS *',
      phone: 'PHONE NUMBER',
      budgetLabel: '03 / ESTIMATED CAPITAL BUDGET',
      scopeLabel: '04 / PROJECT SCOPE & TECHNICAL BRIEF *',
      scopePlaceholder: 'Describe your site location, architectural stage, anticipated gross floor area (GFA), project timeline, and specific structural parameters...',
      submitBtn: 'TRANSMIT RFP INQUIRY →',
      submittingBtn: 'ENCRYPTING & DISPATCHING...',
      encrypted: '256-BIT ENCRYPTED CHANNEL',
      successBadge: 'DISPATCH CONFIRMED',
      successHeading: 'THANK YOU. WE’LL BE IN TOUCH.',
      successDesc: 'Your project brief has been securely routed directly to Sigma’s executive construction board. We will respond within 24 business hours.',
      submitAnother: 'SUBMIT ANOTHER INQUIRY',
      executiveContact: 'EXECUTIVE LEADERSHIP CONTACT',
      headquarters: 'HEADQUARTERS & CORPORATE OFFICE',
      directInquiries: 'DIRECT INQUIRIES',
      telephone: 'TELEPHONE LINE',
      operationalHours: 'OFFICE OPERATIONAL HOURS',
      hoursDesc: 'Monday — Friday: 08:30 — 19:00 EET\nSaturday: By appointment for active job site inspections.\nEmergency Hotlines active 24/7 for operational construction sites.',
    },
    // Footer
    footer: {
      explore: 'NAVIGATION & ASSETS',
      contactAndConnect: 'CONTACT & OFFICES',
      rights: 'ALL RIGHTS RESERVED.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      cookies: 'Cookie Policy',
      cmsPortal: 'Team CMS Portal',
      hqLocation: 'HEADQUARTERS: SOFIA / VARNA, BULGARIA',
    },
    // Cookie banner
    cookies: {
      title: 'PRIVACY & COOKIE DISCLOSURE',
      text: 'We use necessary technical cookies to maintain site security and optimize 3D architectural rendering performance.',
      acceptAll: 'Accept All',
      rejectOptional: 'Reject Optional',
      save: 'Save Preferences',
      necessary: 'Essential System',
      analytics: 'Analytics & Performance',
      marketing: 'Marketing Preferences',
      required: 'Required',
    },
    // 404
    notFound: {
      badge: 'HTTP 404 / UNRESOLVED GEOMETRY',
      title: 'THIS STRUCTURE DOESN’T EXIST.',
      desc: 'The requested blueprint coordinate cannot be located in the Sigma structural database. It may have been relocated or archived.',
      backProjects: 'BACK TO ALL PROJECTS',
      returnHome: 'RETURN HOME',
    },
    // Legal Full Texts
    legal: {
      backHome: 'BACK TO HOME',
      privacyBadge: 'LEGAL & REGULATORY DISCLOSURE',
      privacyTitle: 'PRIVACY POLICY (GDPR)',
      privacyContent: `At **Sigma Construction Ltd.**, the protection of your personal data and corporate confidentiality is of utmost importance. This Privacy Policy details how we collect, process, retain, and safeguard your data when interacting with our digital platform, submitting Requests for Proposals (RFP), or booking structural consultations, in compliance with the General Data Protection Regulation (Regulation (EU) 2016/679 - GDPR).

### 1. Data Controller
The Data Controller for information collected through this website is:
- **Entity:** Sigma Construction Ltd.
- **Registered Office:** 84 Tsar Osvoboditel Blvd., Sofia 1000, Bulgaria
- **Corporate ID:** 201194820
- **Data Protection Office:** dpo@sigmaconstruction.com
- **Telephone:** +359 2 987 6543

### 2. Information We Collect
We collect only the minimum necessary data to fulfill the specified operational purposes:
- **Project Consultation & RFP Inquiries:** Full name, business email address, phone number, company/organization, project typology (Residential, Commercial, Industrial, Infrastructure), estimated investment budget, and scope brief.
- **Technical & Device Telemetry:** Anonymized IP addresses, browser specifications, viewport resolution, session timestamps, and 3D architectural viewport interaction telemetry collected via GDPR-compliant cookies upon explicit consent.

### 3. Legal Bases and Purposes of Processing
Your data is processed strictly under the following GDPR legal bases:
1. **Pre-contractual Steps (Art. 6(1)(b) GDPR):** To formulate preliminary structural tenders, scheduling estimates, and engineering feasibility studies upon your request.
2. **Legitimate Interests (Art. 6(1)(f) GDPR):** To safeguard our digital infrastructure, prevent fraudulent inquiries, and optimize 3D BIM rendering performance.
3. **Legal Obligations (Art. 6(1)(c) GDPR):** Compliance with statutory construction, accounting, and anti-money laundering regulations.
4. **Consent (Art. 6(1)(a) GDPR):** For analytical and optional performance cookies.

### 4. Data Retention Periods
- Project inquiries that do not result in an active construction contract are retained for up to **24 months** for follow-up feasibility referencing, after which they are permanently purged or anonymized.
- Contractual and project engineering records are archived in compliance with statutory Bulgarian Spatial Development Act (ZUT) mandates for up to 10 years.

### 5. Third-Party Disclosures
Sigma Construction **does not sell, lease, or distribute** your data to third parties. Data is processed exclusively by:
- Enterprise cloud and database hosting infrastructure (Firebase / Google Cloud EU Data Centers) secured with AES-256 encryption.
- Statutory regulatory authorities and municipal construction inspectorates solely when mandated by binding law.

### 6. Your Rights Under GDPR
As a data subject, you hold the following rights:
- **Right of Access & Rectification:** Request verification and correction of your personal data.
- **Right to Erasure ("Right to be Forgotten"):** Request permanent deletion when data is no longer necessary.
- **Right to Data Portability:** Receive your information in a structured, machine-readable format.
- **Right to Lodge a Complaint:** With the supervisory authority (Bulgarian Commission for Personal Data Protection - www.cpdp.bg).

To exercise any data protection rights, please contact our DPO at: **privacy@sigmaconstruction.com**.`,

      termsBadge: 'LEGAL FRAMEWORK & TERMS',
      termsTitle: 'TERMS OF SERVICE',
      termsContent: `Welcome to the official web application of **Sigma Construction Ltd.** By accessing, browsing, or utilizing this website, you confirm that you have read, understood, and agreed to be bound by these Terms of Service.

### 1. Intellectual Property Rights
All architectural visualizations, 3D BIM structural models, engineering schematics, project photography, brand hallmarks, and underlying software code hosted on this domain are the exclusive intellectual property of Sigma Construction Ltd. or its licensors:
- **Restrictions:** Unauthorized reproduction, reverse-engineering, distribution, or commercial exploitation of any site content without prior written consent is strictly prohibited under international copyright conventions and EU intellectual property directives.

### 2. Nature of Information & RFPs
- All project portfolios, structural metrics, materials specifications, and 3D digital twins displayed on the website are for illustrative and technical portfolio presentation purposes.
- Submitting an inquiry or Request for Proposal (RFP) through our digital forms **does not constitute a binding construction or general contracting contract**. Legal obligations arise solely upon the execution of formal, written bilateral agreements signed by authorized corporate signatories.

### 3. Warranty and Disclaimers
- While Sigma Construction ensures the highest fidelity of information on this website, digital content is provided on an "as is" basis without warranties of uninterrupted uptime during scheduled infrastructure maintenance.
- Construction guarantees and structural warranties for physical assets are governed exclusively by formal contract agreements, Eurocodes, and statutory regulatory warranties.

### 4. Acceptable Use
Users agree not to:
- Submit inaccurate, deceptive, or malicious project inquiries.
- Attempt unauthorized penetration, reverse-engineering, or unauthorized access to the executive CMS portal or Firebase database.

### 5. Governing Law and Jurisdiction
These Terms of Service are governed by and construed in accordance with the laws of the Republic of Bulgaria and the European Union. Any disputes arising in connection with this website shall be subject to the exclusive jurisdiction of the competent courts in Sofia, Bulgaria.`,

      cookiesBadge: 'COOKIE REGULATION & GDPR',
      cookiesTitle: 'COOKIE POLICY & PREFERENCES',
      cookiesContent: `The **Sigma Construction** website utilizes cookies and associated web technologies to provide a high-performance, secure digital experience, including real-time 3D architectural rendering. This policy explains what cookies are, the classifications we employ, and how you can exercise full control over your preferences.

### 1. What Are Cookies?
Cookies are small text data files saved on your computer or mobile device upon loading web pages. They enable the platform to remember your selected interface language (Bulgarian / English), your visual aesthetic mode (Dark / Light theme), and cache 3D shaders for optimal GPU efficiency.

### 2. Categories of Cookies Deployed

#### A. Essential Technical Cookies (Strictly Necessary)
These cookies are critical to site stability and navigation and cannot be switched off:
- **\`sigma_theme\`**: Preserves user selection of Dark or Light mode.
- **\`sigma_language\`**: Retains user locale preference (BG / EN).
- **\`sigma_cookie_consent\`**: Logs your cookie preference status.
- **Security & CMS Session Verification**: Prevents CSRF exploits and maintains secure administrative tokens.

#### B. Analytics & Performance Cookies
These cookies collect aggregated, anonymous telemetry on website interactions:
- Measure 3D canvas rendering frame rates and page speed metrics.
- Track aggregate project portfolio page views to optimize engineering documentation delivery.
- Deployed **only upon explicit user consent** through our consent controller.

#### C. Marketing Preferences
Used to tailor executive project showcases to qualified institutional investors. Deployed only upon explicit user consent.

### 3. Managing Your Cookie Preferences
- **On-Site Controller:** You may review or modify your cookie consent status at any time via the "Cookie Policy" settings modal in our footer.
- **Browser Controls:** You can configure your browser (Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge) to reject or delete cookies. Please note that disabling essential cookies may impact 3D model initialization.

      cookiesContent: `The **Sigma Construction** website utilizes cookies and associated web technologies to provide a high-performance, secure digital experience, including real-time 3D architectural rendering. This policy explains what cookies are, the classifications we employ, and how you can exercise full control over your preferences.

### 1. What Are Cookies?
Cookies are small text data files saved on your computer or mobile device upon loading web pages. They enable the platform to remember your selected interface language (Bulgarian / English), your visual aesthetic mode (Dark / Light theme), and cache 3D shaders for optimal GPU efficiency.

### 2. Categories of Cookies Deployed

#### A. Essential Technical Cookies (Strictly Necessary)
These cookies are critical to site stability and navigation and cannot be switched off:
- **\`sigma_theme\`**: Preserves user selection of Dark or Light mode.
- **\`sigma_language\`**: Retains user locale preference (BG / EN).
- **\`sigma_cookie_consent\`**: Logs your cookie preference status.
- **Security & CMS Session Verification**: Prevents CSRF exploits and maintains secure administrative tokens.

#### B. Analytics & Performance Cookies
These cookies collect aggregated, anonymous telemetry on website interactions:
- Measure 3D canvas rendering frame rates and page speed metrics.
- Track aggregate project portfolio page views to optimize engineering documentation delivery.
- Deployed **only upon explicit user consent** through our consent controller.

#### C. Marketing Preferences
Used to tailor executive project showcases to qualified institutional investors. Deployed only upon explicit user consent.

### 3. Managing Your Cookie Preferences
- **On-Site Controller:** You may review or modify your cookie consent status at any time via the "Cookie Policy" settings modal in our footer.
- **Browser Controls:** You can configure your browser (Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge) to reject or delete cookies. Please note that disabling essential cookies may impact 3D model initialization.

### 4. Inquiries & Contact
For inquiries regarding our Cookie Policy, please contact our data team at: **privacy@sigmaconstruction.com**.`,
    },

    // Admin Panel Translations (EN)
    admin: {
      systemBadge: 'SYSTEM: SIGMA CMS V1.0',
      roleAdmin: 'ADMINISTRATOR',
      signOut: 'Sign Out of CMS',
      nav: {
        overview: 'OVERVIEW',
        dashboard: 'Dashboard',
        contentManagement: 'CONTENT MANAGEMENT',
        projects: 'Projects & Portfolio',
        services: 'Services & Disciplines',
        homepageCms: 'Homepage CMS',
        aboutTimeline: 'About & Timeline',
        processSteps: 'Process Stages',
        technologyBim: 'Technology / BIM',
        communications: 'COMMUNICATIONS',
        inquiries: 'Client Inquiries',
        emailTemplates: 'Email Templates',
        assetsSettings: 'ASSETS & SETTINGS',
        mediaLibrary: 'Media Library',
        generalSettings: 'General Settings',
        seoMetadata: 'SEO & Metadata',
        navigationMenu: 'Navigation Menu',
        footerSettings: 'Footer Settings',
        auditLog: 'Audit Activity Log',
        adminProfile: 'Administrator Profile',
      },
      dashboard: {
        title: 'EXECUTIVE DASHBOARD',
        subtitle: 'Real-time analytics and central control of Sigma Construction digital assets.',
        totalProjects: 'TOTAL PROJECTS',
        publishedProjects: 'PUBLISHED / ACTIVE',
        draftProjects: 'DRAFTS / IN DEV',
        unreadInquiries: 'NEW INQUIRIES',
        inquiriesTrend: 'INQUIRIES TREND (6 MONTHS)',
        categoryDistribution: 'ASSET CATEGORY DISTRIBUTION',
        quickActions: 'QUICK ACTIONS',
        createProject: 'Create New Project',
        addService: 'Add New Service',
        editHomepage: 'Edit Homepage CMS',
        viewInquiries: 'Review Inquiries',
        recentActivity: 'RECENT AUDIT ACTIVITY',
        recentInquiries: 'RECENT CLIENT INQUIRIES',
        noActivity: 'No audit logs recorded.',
        noInquiries: 'No incoming inquiries found.',
        viewAllInquiries: 'VIEW ALL INQUIRIES',
        viewAllActivity: 'VIEW FULL AUDIT LOG',
      },
      projects: {
        title: 'PROJECT MANAGEMENT',
        subtitle: 'Create, publish, and manage architectural portfolio assets.',
        createBtn: 'CREATE NEW PROJECT',
        searchPlaceholder: 'Search by title, location, reference code...',
        categoryFilterAll: 'All Categories',
        statusFilterAll: 'All Statuses',
        statusPublished: 'PUBLISHED',
        statusDraft: 'DRAFT',
        statusArchived: 'ARCHIVED',
        actions: 'Actions',
        edit: 'Edit',
        delete: 'Delete',
        duplicate: 'Duplicate',
        viewPublic: 'View Live',
        confirmDelete: 'Are you sure you want to permanently delete this project?',
        deletedSuccess: 'Project deleted successfully',
        statusUpdated: 'Project status updated',
        duplicatedSuccess: 'Project duplicated as draft',
        noProjectsFound: 'No projects match your search criteria.',
      },
      services: {
        title: 'SERVICES & DISCIPLINES MANAGEMENT',
        subtitle: 'Manage construction capabilities, engineering specifications, and iconography.',
        addBtn: 'ADD SERVICE',
        colNumber: 'Number',
        colName: 'Service Name',
        colIcon: 'Icon',
        colStatus: 'Status',
        colActions: 'Actions',
        statusPublished: 'PUBLISHED',
        statusUnpublished: 'UNPUBLISHED',
        confirmDelete: 'Are you sure you want to delete this service?',
        deletedSuccess: 'Service deleted successfully',
        statusUpdated: 'Service status updated',
      },
      messages: {
        title: 'CLIENT INQUIRIES & RFP INBOX',
        subtitle: 'Incoming mailbox for project specifications and contractor requests for proposal.',
        searchPlaceholder: 'Search by name, email, company, or message...',
        allStatuses: 'All Statuses',
        statusNew: 'NEW',
        statusInProgress: 'IN PROGRESS',
        statusResponded: 'RESPONDED',
        statusArchived: 'ARCHIVED',
        colSender: 'Sender & Company',
        colContact: 'Contact Info',
        colMessage: 'Inquiry Text',
        colDate: 'Timestamp',
        colStatus: 'Status',
        colActions: 'Actions',
        confirmDelete: 'Are you sure you want to delete this inquiry?',
        deletedSuccess: 'Inquiry deleted successfully',
        statusUpdated: 'Inquiry status updated',
        noMessages: 'No client inquiries found.',
      },
      content: {
        homepageTitle: 'HOMEPAGE STRUCTURED CMS',
        homepageSubtitle: 'Modify public headline copy, HUD coordinates, and CTA prompts.',
        aboutTitle: 'ABOUT & TIMELINE CMS',
        aboutSubtitle: 'Manage company historical timeline milestones and executive team members.',
        processTitle: 'PROCESS & METHODOLOGY CMS',
        processSubtitle: 'Modify the 5 signature construction stages and required deliverables.',
        techTitle: 'TECHNOLOGY & BIM CMS',
        techSubtitle: 'Manage BIM 3D metrics, structural analysis highlights, and digital twin parameters.',
        saveBtn: 'SAVE CMS CONTENT',
        saving: 'SAVING...',
        savedSuccess: 'CMS content saved successfully!',
      },
      settings: {
        generalTitle: 'GENERAL SITE SETTINGS',
        generalSubtitle: 'Company information, contact coordinates, and global parameters.',
        seoTitle: 'SEO & METADATA',
        seoSubtitle: 'Search engine titles, meta descriptions, and OpenGraph social graph data.',
        navTitle: 'NAVIGATION MENU',
        navSubtitle: 'Configure header navigation structure and links.',
        footerTitle: 'FOOTER SETTINGS',
        footerSubtitle: 'Corporate credentials, copyright notices, and legal links.',
        profileTitle: 'ADMINISTRATOR PROFILE',
        profileSubtitle: 'Manage administrative identity and credentials.',
      },
    },
  },
};
