(() => {
  "use strict";

  const translations = {
    en: {
      nav:{technology:"Technology",showcase:"Showcase",patent:"Patent",founder:"Founder",contact:"Contact"},
      mobile:{note:"Advanced propulsion engineering from Staad, Switzerland."},
      hero:{eyebrow:"Advanced propulsion engineering",title:"Performance<br><span>with purpose.</span>",copy:"Combustion, propulsion and prototype technologies engineered for lower emissions, better efficiency and sustained real-world performance.",ctaPrimary:"Explore the technology",ctaSecondary:"Meet the founder",meta1Label:"International filing",meta2Label:"Engineering scope",meta2Value:"Automotive · Marine · Industrial",meta3Label:"Founder base",meta3Value:"Staad, Switzerland",scroll:"Scroll to discover"},
      intro:{eyebrow:"Montana Vision",title:"Engineering that<br><span>cleans up industries.</span>",lead:"Cleaner combustion is not a styling exercise. It is a system-level engineering challenge.",body:"Montana Vision brings together decades of racing, marine and prototype-development experience to rethink how energy is converted into reliable motion. Every concept is judged by measurable efficiency, thermal stability and practical application.",quote:"Real innovation begins where conventional thinking ends."},
      technology:{eyebrow:"Engineering platform",title:"From combustion chamber<br><span>to complete system.</span>",intro:"A focused development approach connecting high-load combustion research, prototype validation and cross-industry applications.",validationKicker:"Validation",validationTitle:"Measured under load",validationText:"Concepts are developed around the conditions that matter: temperature, pressure, sealing behaviour, durability and repeatable efficiency.",pressureTitle:"High-pressure injection",pressureText:"A core research area within the patent portfolio and its corresponding piston architecture.",ratioTitle:"Compression focus",ratioText:"Designed around controlled combustion, thermal stability and sustained-load performance.",pistonTitle:"Piston and sealing architecture",pistonText:"A dedicated geometry for high thermal loads and improved guidance inside the cylinder bore."},
      showcase:{eyebrow:"Media showcase",title:"Racing roots.<br><span>Engineering future.</span>",intro:"Cars, people and engineering environments that shape the Montana Vision identity.",filmEyebrow:"Technology film",filmTitle:"See the story in motion",filmText:"A closer look at the development mindset behind NEWGREEN and Montana Vision.",galleryHint:"Swipe, drag or use the arrows"},
      gallery:{conceptKicker:"Concept vision",conceptTitle:"Montana GT Concept",conceptText:"A visual direction translating the Montana identity into a focused, performance-led automotive language.",prototypeKicker:"Automotive",prototypeTitle:"Performance Prototype",prototypeText:"A physical performance platform connecting design, component development and real engineering context.",racingKicker:"Founder story",racingTitle:"Racing Legacy",racingText:"Stephan Geschke’s powerboat background shaped a lasting focus on reliability, efficiency and performance under pressure.",trackKicker:"Performance detail",trackTitle:"Track Environment",trackText:"A concept study showing how Montana Vision’s engineering identity can live on a finished performance vehicle.",designKicker:"Visual study",designTitle:"Design Direction",designText:"An early automotive interpretation used to explore proportion, surface tension and brand presence."},
      applications:{eyebrow:"Beyond propulsion",title:"Technology moves<br><span>across industries.</span>",intro:"Montana Vision explores materials, efficiency and product concepts beyond the engine itself.",converterTitle:"Metal catalytic converter",converterText:"Automotive and industrial after-treatment built around durable, low-restriction flow.",bikeTitle:"High-performance bike",bikeText:"A lightweight mobility study connecting aerodynamic form and material efficiency.",waterTitle:"Resource-minded products",waterText:"Product concepts that bring engineering discipline to sustainable everyday use.",winterTitle:"Winter-sports materials",winterText:"Performance material thinking applied to skis, snowboards and demanding outdoor products."},
      patent:{eyebrow:"Patent explorer",title:"A protected idea.<br><span>A platform to build on.</span>",intro:"Explore the technical focus, official international filing and visual documentation.",tab1:"Technical focus",tab2:"Official filing",tab3:"Visual library",panel1Label:"Technical focus",panel1Title:"Thermal stability and sealing under sustained load",panel1Text:"The concept combines high-pressure injection, charging function and a corresponding piston design intended for demanding temperature and pressure conditions.",spec1Label:"Compression ratio",spec2Label:"Injection pressure",spec3Label:"Piston material",spec3Value:"Forged steel alloy",spec4Label:"Development focus",spec4Value:"Thermal & sealing control",note:"Detailed engineering tables, CAD material and validation documents can be shared for qualified technical discussions.",panel2Label:"Official filing",panel2Text:"Diesel engine with high-pressure injection and charging function, and piston for a diesel engine.",pctLabel:"PCT file",priorityLabel:"Priority",filedLabel:"Filed",applicantsLabel:"Applicants",inventorLabel:"Inventor",openPdf:"Open patent PDF",panel3Label:"Visual library",visual1:"Piston-section drawing",visual2:"Validation environment",visual3:"Marine performance roots"},
      founder:{years:"years of performance engineering",eyebrow:"Founder profile",role:"Founder · Inventor · Advanced Propulsion Engineer",text:"From championship powerboat racing to combustion systems and prototype development, Stephan Geschke has spent decades pursuing unconventional solutions where reliability and efficiency must coexist.",champ1:"German Champion",champ2:"European Champion",champ3:"World Champion",champ4:"6 Heures de Paris Winner",openCv:"Open full curriculum vitae",timelineLabel:"Career timeline",timelineNote:"Racing experience transformed into long-term engineering development.",t1Title:"Powerboat racing",t1Text:"National, European and world championship competition.",t2Text:"Marine engine development, maintenance and early fuel-consumption research.",t3Text:"Prototype engineering, hybrid-drive experimentation and propulsion-system development.",t4Text:"Advanced combustion concepts, patent development and commercialization.",present:"Present"},
      contact:{eyebrow:"Strategic collaboration",title:"Be part of<br><span>the next step.</span>",text:"NEWGREEN is building partnerships in research, engineering, prototyping, validation, investment and commercialization.",tag1:"Patent enquiries",tag2:"Pilot projects",tag3:"Technical partnerships",tag4:"Investment",name:"Name",email:"Email",company:"Company",phone:"Phone",message:"Your message",send:"Prepare email enquiry",validation:"Please complete the required fields.",prepared:"Your email application has been opened."},
      footer:{tagline:"Advanced propulsion engineering for cleaner performance.",backTop:"Back to top",imprint:"Impressum",privacy:"Privacy",cookies:"Cookie settings"},
      cookies:{title:"Your privacy, kept simple.",text:"This site stores only essential preferences such as your selected language and cookie choice.",reject:"Essential only",accept:"Accept"}
    },
    de: {
      nav:{technology:"Technologie",showcase:"Galerie",patent:"Patent",founder:"Gründer",contact:"Kontakt"},
      mobile:{note:"Fortschrittliche Antriebstechnik aus Staad in der Schweiz."},
      hero:{eyebrow:"Fortschrittliche Antriebstechnik",title:"Leistung<br><span>mit Verantwortung.</span>",copy:"Verbrennungs-, Antriebs- und Prototypentechnologien für weniger Emissionen, höhere Effizienz und zuverlässige Leistung unter realen Bedingungen.",ctaPrimary:"Technologie entdecken",ctaSecondary:"Gründer kennenlernen",meta1Label:"Internationale Anmeldung",meta2Label:"Anwendungsbereiche",meta2Value:"Automotive · Marine · Industrie",meta3Label:"Standort des Gründers",meta3Value:"Staad, Schweiz",scroll:"Mehr entdecken"},
      intro:{eyebrow:"Montana Vision",title:"Engineering, das<br><span>ganze Branchen verbessert.</span>",lead:"Saubere Verbrennung ist keine Designfrage. Sie ist eine technische Systemaufgabe.",body:"Montana Vision verbindet jahrzehntelange Erfahrung aus Rennsport, Marine und Prototypenentwicklung, um die Umwandlung von Energie in zuverlässige Bewegung neu zu denken. Entscheidend sind messbare Effizienz, thermische Stabilität und praktische Nutzbarkeit.",quote:"Echte Innovation beginnt dort, wo konventionelles Denken endet."},
      technology:{eyebrow:"Engineering-Plattform",title:"Vom Brennraum<br><span>bis zum Gesamtsystem.</span>",intro:"Ein fokussierter Entwicklungsansatz verbindet Hochlast-Verbrennungsforschung, Prototypenvalidierung und branchenübergreifende Anwendungen.",validationKicker:"Validierung",validationTitle:"Unter Last gemessen",validationText:"Entwickelt wird für die Bedingungen, die zählen: Temperatur, Druck, Dichtverhalten, Haltbarkeit und wiederholbare Effizienz.",pressureTitle:"Hochdruckeinspritzung",pressureText:"Ein Kernbereich des Patentportfolios und der dazugehörigen Kolbenarchitektur.",ratioTitle:"Verdichtungsfokus",ratioText:"Ausgelegt für kontrollierte Verbrennung, thermische Stabilität und Dauerleistung.",pistonTitle:"Kolben- und Dichtarchitektur",pistonText:"Eine spezielle Geometrie für hohe thermische Lasten und verbesserte Führung im Zylinder."},
      showcase:{eyebrow:"Mediengalerie",title:"Rennsport-Wurzeln.<br><span>Technische Zukunft.</span>",intro:"Fahrzeuge, Menschen und Entwicklungsumgebungen, die die Identität von Montana Vision prägen.",filmEyebrow:"Technologie-Film",filmTitle:"Die Geschichte in Bewegung",filmText:"Ein näherer Blick auf die Denkweise hinter NEWGREEN und Montana Vision.",galleryHint:"Wischen, ziehen oder Pfeile verwenden"},
      gallery:{conceptKicker:"Konzeptvision",conceptTitle:"Montana GT Konzept",conceptText:"Eine visuelle Richtung, die die Marke in eine fokussierte, leistungsorientierte Fahrzeugsprache übersetzt.",prototypeKicker:"Automotive",prototypeTitle:"Performance-Prototyp",prototypeText:"Eine physische Plattform für Design, Komponentenentwicklung und technische Erprobung.",racingKicker:"Gründergeschichte",racingTitle:"Rennsport-Erbe",racingText:"Stephan Geschkes Powerboat-Erfahrung prägte den Fokus auf Zuverlässigkeit, Effizienz und Leistung unter Druck.",trackKicker:"Performance-Detail",trackTitle:"Rennstrecken-Umgebung",trackText:"Eine Studie, wie die Engineering-Identität von Montana Vision auf einem fertigen Performance-Fahrzeug wirken kann.",designKicker:"Visualisierung",designTitle:"Designrichtung",designText:"Eine frühe Interpretation zur Erprobung von Proportion, Flächenspannung und Markenpräsenz."},
      applications:{eyebrow:"Über Antrieb hinaus",title:"Technologie wirkt<br><span>branchenübergreifend.</span>",intro:"Montana Vision erforscht Materialien, Effizienz und Produktkonzepte auch außerhalb des Motors.",converterTitle:"Metall-Katalysator",converterText:"Abgasnachbehandlung für Automotive und Industrie mit langlebiger, strömungsgünstiger Auslegung.",bikeTitle:"High-Performance-Fahrrad",bikeText:"Eine leichte Mobilitätsstudie aus Aerodynamik, Form und Materialeffizienz.",waterTitle:"Ressourcenbewusste Produkte",waterText:"Produktkonzepte, die technische Disziplin in nachhaltige Alltagsanwendungen übertragen.",winterTitle:"Wintersport-Materialien",winterText:"Performance-Materialdenken für Ski, Snowboards und anspruchsvolle Outdoor-Produkte."},
      patent:{eyebrow:"Patent-Explorer",title:"Eine geschützte Idee.<br><span>Eine Plattform für mehr.</span>",intro:"Technischer Fokus, internationale Anmeldung und visuelle Dokumentation.",tab1:"Technischer Fokus",tab2:"Offizielle Anmeldung",tab3:"Visualisierungen",panel1Label:"Technischer Fokus",panel1Title:"Thermische Stabilität und Dichtung unter Dauerlast",panel1Text:"Das Konzept verbindet Hochdruckeinspritzung, Aufladung und eine entsprechende Kolbenkonstruktion für anspruchsvolle Temperatur- und Druckbedingungen.",spec1Label:"Verdichtungsverhältnis",spec2Label:"Einspritzdruck",spec3Label:"Kolbenmaterial",spec3Value:"Geschmiedete Stahllegierung",spec4Label:"Entwicklungsfokus",spec4Value:"Thermik & Dichtkontrolle",note:"Detaillierte Tabellen, CAD-Material und Validierungsdokumente können für qualifizierte technische Gespräche bereitgestellt werden.",panel2Label:"Offizielle Anmeldung",panel2Text:"Dieselmotor mit Hochdruck-Einspritzung und Aufladung sowie Kolben eines Dieselmotors.",pctLabel:"PCT-Aktenzeichen",priorityLabel:"Priorität",filedLabel:"Anmeldedatum",applicantsLabel:"Anmelder",inventorLabel:"Erfinder",openPdf:"Patent-PDF öffnen",panel3Label:"Visualisierungen",visual1:"Kolben-Schnittzeichnung",visual2:"Validierungsumgebung",visual3:"Marine-Performance-Wurzeln"},
      founder:{years:"Jahre Performance Engineering",eyebrow:"Gründerprofil",role:"Gründer · Erfinder · Advanced Propulsion Engineer",text:"Vom erfolgreichen Powerboat-Rennsport über Verbrennungssysteme bis zur Prototypenentwicklung verfolgt Stephan Geschke seit Jahrzehnten unkonventionelle Lösungen, bei denen Zuverlässigkeit und Effizienz zusammengehören.",champ1:"Deutscher Meister",champ2:"Europameister",champ3:"Weltmeister",champ4:"Sieger 6 Heures de Paris",openCv:"Vollständigen Lebenslauf öffnen",timelineLabel:"Karriere-Timeline",timelineNote:"Rennsporterfahrung wurde zu langfristiger Engineering-Entwicklung.",t1Title:"Powerboat-Rennsport",t1Text:"Nationale, europäische und Weltmeisterschaftserfolge.",t2Text:"Entwicklung und Wartung von Marine-Motoren sowie frühe Forschung zum Kraftstoffverbrauch.",t3Text:"Prototypenbau, Hybridantriebsversuche und Antriebssystementwicklung.",t4Text:"Fortschrittliche Verbrennungskonzepte, Patententwicklung und Kommerzialisierung.",present:"heute"},
      contact:{eyebrow:"Strategische Zusammenarbeit",title:"Werden Sie Teil<br><span>des nächsten Schritts.</span>",text:"NEWGREEN baut Partnerschaften in Forschung, Engineering, Prototyping, Validierung, Investment und Kommerzialisierung auf.",tag1:"Patentanfragen",tag2:"Pilotprojekte",tag3:"Technische Partnerschaften",tag4:"Investment",name:"Name",email:"E-Mail",company:"Unternehmen",phone:"Telefon",message:"Ihre Nachricht",send:"E-Mail-Anfrage vorbereiten",validation:"Bitte füllen Sie die Pflichtfelder aus.",prepared:"Ihr E-Mail-Programm wurde geöffnet."},
      footer:{tagline:"Fortschrittliche Antriebstechnik für saubere Leistung.",backTop:"Nach oben",imprint:"Impressum",privacy:"Datenschutz",cookies:"Cookie-Einstellungen"},
      cookies:{title:"Datenschutz, einfach gehalten.",text:"Diese Seite speichert nur notwendige Einstellungen wie Sprache und Cookie-Auswahl.",reject:"Nur notwendig",accept:"Akzeptieren"}
    },
    hu: {
      nav:{technology:"Technológia",showcase:"Galéria",patent:"Szabadalom",founder:"Alapító",contact:"Kapcsolat"},
      mobile:{note:"Fejlett hajtástechnikai fejlesztések a svájci Staadból."},
      hero:{eyebrow:"Fejlett hajtástechnikai mérnöki munka",title:"Teljesítmény<br><span>céllal.</span>",copy:"Égés-, hajtás- és prototípus-technológiák alacsonyabb kibocsátásra, jobb hatékonyságra és tartós, valós körülmények közötti teljesítményre tervezve.",ctaPrimary:"Technológia felfedezése",ctaSecondary:"Az alapító bemutatása",meta1Label:"Nemzetközi bejelentés",meta2Label:"Mérnöki területek",meta2Value:"Autóipar · Hajózás · Ipar",meta3Label:"Az alapító bázisa",meta3Value:"Staad, Svájc",scroll:"Felfedezés"},
      intro:{eyebrow:"Montana Vision",title:"Mérnöki megoldások,<br><span>amelyek iparágakat tisztítanak meg.</span>",lead:"A tisztább égés nem formai kérdés. Teljes rendszerszintű mérnöki feladat.",body:"A Montana Vision évtizedes verseny-, hajózási és prototípus-fejlesztési tapasztalatot kapcsol össze, hogy újragondolja az energia megbízható mozgássá alakítását. Minden koncepció mércéje a mérhető hatékonyság, a termikus stabilitás és a gyakorlati alkalmazhatóság.",quote:"Az igazi innováció ott kezdődik, ahol a hagyományos gondolkodás véget ér."},
      technology:{eyebrow:"Mérnöki platform",title:"Az égéstértől<br><span>a teljes rendszerig.</span>",intro:"Célzott fejlesztési folyamat, amely összeköti a nagy terhelésű égéskutatást, a prototípus-validációt és a különböző iparági alkalmazásokat.",validationKicker:"Validáció",validationTitle:"Terhelés alatt mérve",validationText:"A fejlesztés a fontos tényezőkre épül: hőmérséklet, nyomás, tömítés, tartósság és megismételhető hatékonyság.",pressureTitle:"Nagynyomású befecskendezés",pressureText:"A szabadalmi portfólió és a hozzá tartozó dugattyú-architektúra egyik központi kutatási területe.",ratioTitle:"Kompressziós fókusz",ratioText:"Szabályozott égésre, termikus stabilitásra és tartós terhelésre tervezve.",pistonTitle:"Dugattyú- és tömítési architektúra",pistonText:"Különleges geometria nagy hőterheléshez és pontosabb hengerfurat-vezetéshez."},
      showcase:{eyebrow:"Média galéria",title:"Versenyzői gyökerek.<br><span>Mérnöki jövő.</span>",intro:"Autók, emberek és fejlesztési környezetek, amelyek meghatározzák a Montana Vision arculatát.",filmEyebrow:"Technológiai film",filmTitle:"A történet mozgásban",filmText:"Közelebbi betekintés a NEWGREEN és a Montana Vision fejlesztési szemléletébe.",galleryHint:"Húzd, lapozd vagy használd a nyilakat"},
      gallery:{conceptKicker:"Koncepció",conceptTitle:"Montana GT Concept",conceptText:"Vizuális irány, amely a Montana arculatát fókuszált, teljesítményorientált autóipari nyelvre fordítja.",prototypeKicker:"Autóipar",prototypeTitle:"Teljesítmény-prototípus",prototypeText:"Fizikai fejlesztési platform a formatervezés, alkatrészfejlesztés és mérnöki tesztelés összekapcsolására.",racingKicker:"Alapítói történet",racingTitle:"Versenyzői örökség",racingText:"Stephan Geschke motorcsónak-versenyzői múltja alakította ki a megbízhatóságra, hatékonyságra és terhelés alatti teljesítményre épülő szemléletet.",trackKicker:"Teljesítményrészlet",trackTitle:"Versenypályás környezet",trackText:"Koncepció arról, hogyan jelenhet meg a Montana Vision mérnöki identitása egy kész teljesítményautón.",designKicker:"Vizuális tanulmány",designTitle:"Formatervezési irány",designText:"Korai autóipari vizualizáció az arányok, felületek és márkajelenlét vizsgálatához."},
      applications:{eyebrow:"A hajtástechnikán túl",title:"A technológia<br><span>iparágakon átível.</span>",intro:"A Montana Vision az anyagokat, a hatékonyságot és a termékkoncepciókat a motoron túl is vizsgálja.",converterTitle:"Fém katalizátor",converterText:"Tartós, kis áramlási ellenállású kipufogógáz-kezelés autóipari és ipari alkalmazásokhoz.",bikeTitle:"Nagy teljesítményű kerékpár",bikeText:"Könnyű mobilitási tanulmány az aerodinamika, a forma és az anyaghatékonyság összekapcsolásával.",waterTitle:"Erőforrás-tudatos termékek",waterText:"Termékkoncepciók, amelyek mérnöki gondolkodást visznek a fenntartható mindennapi használatba.",winterTitle:"Téli sportanyagok",winterText:"Teljesítményközpontú anyagfejlesztés sílécekhez, snowboardokhoz és igényes kültéri termékekhez."},
      patent:{eyebrow:"Szabadalom-bemutató",title:"Védett ötlet.<br><span>További fejlesztések alapja.</span>",intro:"Műszaki fókusz, hivatalos nemzetközi bejelentés és vizuális dokumentáció.",tab1:"Műszaki fókusz",tab2:"Hivatalos bejelentés",tab3:"Vizuális anyagok",panel1Label:"Műszaki fókusz",panel1Title:"Termikus stabilitás és tömítés tartós terhelés mellett",panel1Text:"A koncepció a nagynyomású befecskendezést, a feltöltési funkciót és a nagy hőmérsékleti, illetve nyomásterhelésre tervezett dugattyút kapcsolja össze.",spec1Label:"Kompresszióviszony",spec2Label:"Befecskendezési nyomás",spec3Label:"Dugattyú anyaga",spec3Value:"Kovácsolt acélötvözet",spec4Label:"Fejlesztési fókusz",spec4Value:"Hő- és tömítésvezérlés",note:"Részletes mérnöki táblázatok, CAD-anyagok és validációs dokumentumok szakmai egyeztetés esetén elérhetők.",panel2Label:"Hivatalos bejelentés",panel2Text:"Nagynyomású befecskendezéssel és feltöltéssel működő dízelmotor, valamint dízelmotorhoz készült dugattyú.",pctLabel:"PCT-ügyszám",priorityLabel:"Elsőbbség",filedLabel:"Bejelentve",applicantsLabel:"Bejelentők",inventorLabel:"Feltaláló",openPdf:"Szabadalmi PDF megnyitása",panel3Label:"Vizuális anyagok",visual1:"Dugattyú-metszetrajz",visual2:"Validációs környezet",visual3:"Hajóversenyzési gyökerek"},
      founder:{years:"év teljesítménymérnöki tapasztalat",eyebrow:"Alapítói profil",role:"Alapító · Feltaláló · Fejlett hajtástechnikai mérnök",text:"A bajnoki motorcsónak-versenyzéstől az égési rendszereken át a prototípus-fejlesztésig Stephan Geschke évtizedek óta olyan szokatlan megoldásokat keres, amelyekben a megbízhatóság és a hatékonyság együtt működik.",champ1:"Német bajnok",champ2:"Európa-bajnok",champ3:"Világbajnok",champ4:"6 Heures de Paris győztes",openCv:"Teljes önéletrajz megnyitása",timelineLabel:"Pályafutás",timelineNote:"A versenytapasztalat hosszú távú mérnöki fejlesztéssé alakult.",t1Title:"Motorcsónak-versenyzés",t1Text:"Nemzeti, Európa- és világbajnoki versenyzés.",t2Text:"Hajómotor-fejlesztés, karbantartás és korai fogyasztáscsökkentési kutatás.",t3Text:"Prototípus-fejlesztés, hibrid hajtási kísérletek és hajtásrendszer-tervezés.",t4Text:"Fejlett égéstechnikai koncepciók, szabadalomfejlesztés és kereskedelmi hasznosítás.",present:"jelen"},
      contact:{eyebrow:"Stratégiai együttműködés",title:"Legyen részese<br><span>a következő lépésnek.</span>",text:"A NEWGREEN kutatási, mérnöki, prototípus-, validációs, befektetési és kereskedelmi együttműködéseket épít.",tag1:"Szabadalmi megkeresések",tag2:"Pilotprojektek",tag3:"Műszaki partnerségek",tag4:"Befektetés",name:"Név",email:"E-mail",company:"Cég",phone:"Telefonszám",message:"Üzenet",send:"E-mail előkészítése",validation:"Töltsd ki a kötelező mezőket.",prepared:"Megnyílt az e-mail alkalmazás."},
      footer:{tagline:"Fejlett hajtástechnika a tisztább teljesítményért.",backTop:"Vissza az elejére",imprint:"Impresszum",privacy:"Adatvédelem",cookies:"Cookie-beállítások"},
      cookies:{title:"Egyszerű adatvédelem.",text:"Az oldal csak alapvető beállításokat tárol, például a választott nyelvet és a cookie-döntést.",reject:"Csak szükséges",accept:"Elfogadom"}
    }
  };

  const byPath = (obj, path) => path.split(".").reduce((acc, key) => acc?.[key], obj);
  const safeStorage = {
    get(key) {
      try { return window.localStorage.getItem(key); }
      catch (_) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); }
      catch (_) { /* Browsing context does not allow storage. */ }
    }
  };
  let currentLang = safeStorage.get("mv-language") || "en";

  function applyLanguage(lang) {
    const dictionary = translations[lang] || translations.en;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const value = byPath(dictionary, el.dataset.i18n);
      if (typeof value === "string") el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const value = byPath(dictionary, el.dataset.i18nHtml);
      if (typeof value === "string") el.innerHTML = value;
    });
    document.querySelectorAll("[data-lang]").forEach(btn => btn.classList.toggle("is-active", btn.dataset.lang === lang));
    safeStorage.set("mv-language", lang);
  }

  document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => applyLanguage(btn.dataset.lang)));
  applyLanguage(currentLang);

  const header = document.querySelector(".site-header");
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 30);
  updateHeader();
  window.addEventListener("scroll", updateHeader, {passive:true});

  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  function closeMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
    document.body.classList.remove("menu-open");
  }
  menuToggle.addEventListener("click", () => {
    const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    mobileMenu.hidden = !willOpen;
    document.body.classList.toggle("menu-open", willOpen);
  });
  mobileMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold:0.12, rootMargin:"0px 0px -40px"});
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".desktop-nav a")];
  const navObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(link => link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`));
  }, {threshold:[.2,.45,.7], rootMargin:"-25% 0px -60%"});
  sections.forEach(section => navObserver.observe(section));

  const galleryRail = document.getElementById("galleryRail");
  document.getElementById("galleryPrev").addEventListener("click", () => galleryRail.scrollBy({left:-galleryRail.clientWidth*.72, behavior:"smooth"}));
  document.getElementById("galleryNext").addEventListener("click", () => galleryRail.scrollBy({left:galleryRail.clientWidth*.72, behavior:"smooth"}));

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxKicker = document.getElementById("lightboxKicker");
  const lightboxDescription = document.getElementById("lightboxDescription");
  const getTranslation = key => byPath(translations[currentLang] || translations.en, key) || "";

  function openLightbox(trigger) {
    lightboxImage.src = trigger.dataset.image;
    lightboxImage.alt = trigger.dataset.title || "";
    lightboxTitle.textContent = trigger.dataset.titleKey ? getTranslation(trigger.dataset.titleKey) : (trigger.dataset.title || "");
    lightboxKicker.textContent = trigger.dataset.kickerKey ? getTranslation(trigger.dataset.kickerKey) : "";
    lightboxDescription.textContent = trigger.dataset.descriptionKey ? getTranslation(trigger.dataset.descriptionKey) : "";
    lightbox.showModal();
    document.body.classList.add("modal-open");
  }
  document.querySelectorAll(".gallery-card,.patent-visual").forEach(el => el.addEventListener("click", () => openLightbox(el)));
  document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", e => {
    const rect = lightbox.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) lightbox.close();
  });
  lightbox.addEventListener("close", () => document.body.classList.remove("modal-open"));

  const tabs = [...document.querySelectorAll(".patent-tabs button")];
  const panels = [...document.querySelectorAll(".patent-panel")];
  function selectTab(number) {
    tabs.forEach(tab => tab.setAttribute("aria-selected", String(tab.dataset.tab === number)));
    panels.forEach(panel => {
      const active = panel.id === `patentPanel${number}`;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
  }
  tabs.forEach(tab => tab.addEventListener("click", () => selectTab(tab.dataset.tab)));

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const fields = [...contactForm.querySelectorAll("[required]")];
    let valid = true;
    fields.forEach(field => {
      const ok = field.value.trim() && (field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
      field.classList.toggle("is-invalid", !ok);
      if (!ok) valid = false;
    });
    if (!valid) {
      formStatus.textContent = getTranslation("contact.validation");
      return;
    }
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Montana Vision enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nCompany: ${data.get("company") || "-"}\nPhone: ${data.get("phone") || "-"}\n\nMessage:\n${data.get("message")}`
    );
    formStatus.textContent = getTranslation("contact.prepared");
    window.location.href = `mailto:office@newgreen.eu?subject=${subject}&body=${body}`;
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const cookieBanner = document.getElementById("cookieBanner");
  const cookieChoice = safeStorage.get("mv-cookie-choice");
  if (!cookieChoice) {
    window.setTimeout(() => { cookieBanner.hidden = false; }, 700);
  }
  function setCookieChoice(choice) {
    safeStorage.set("mv-cookie-choice", choice);
    cookieBanner.hidden = true;
  }
  document.getElementById("cookieAccept").addEventListener("click", () => setCookieChoice("accepted"));
  document.getElementById("cookieReject").addEventListener("click", () => setCookieChoice("essential"));
  document.getElementById("cookieSettings").addEventListener("click", () => {
    cookieBanner.hidden = false;
    cookieBanner.scrollIntoView({behavior:"smooth", block:"end"});
  });

  window.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (!mobileMenu.hidden) closeMenu();
      if (lightbox.open) lightbox.close();
    }
  });
})();