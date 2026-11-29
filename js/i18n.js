/* English lives in the HTML; this file holds the Spanish copy and the EN/ES switch. */
(function () {
  var ES = {
    _title: 'Heisser Jimenez — Ingeniero de Software',
    _description: 'Heisser Jimenez — ingeniero de software. Trabajo full-stack, desde la interfaz hasta la infraestructura.',

    langGroup: 'Idioma',
    eyebrow: 'Ingeniero de Software',
    lede: 'Trabajo full-stack, desde la interfaz hasta los datos. Pensamiento claro, ejecución cuidadosa, sistemas que se sostienen.',
    navContact: 'Contacto',
    linkEmail: 'Correo',
    linkEmailMeta: 'Escríbeme',
    scrollAria: 'Ir a la experiencia',
    scrollLabel: 'Desliza',

    aboutTitle: 'Perfil',
    summary: 'Doce años construyendo sistemas back-end que se sostienen: servicios en Node.js sobre AWS, los pipelines de datos que los alimentan y las interfaces en React que van encima. Lidero equipos, desenredo flujos de datos lentos y me hago cargo de lo que construyo, desde la arquitectura hasta el soporte en producción.',
    statYears: 'Años construyendo software',
    statIngest: 'Capacidad de ingesta de archivos',
    statIngestNote: '120K → 300K+ registros por lote',
    statReport: 'Generación de un reporte crítico',
    statReportNote: 'Rediseño con Snowflake + dbt',
    statTeam: 'Ingenieros liderados',
    statTeamNote: 'Revisiones, mentoría, entregas',

    experienceTitle: 'Experiencia',
    companyNote: '(EE. UU.) — vía Condorlabs',
    companyMeta: '2014 – Actualidad · Colombia',
    role1: 'Ingeniero de Software IV',
    role1Dates: 'Oct 2019 – Actualidad',
    r1b1: 'Lidero el diseño y desarrollo de sistemas complejos, con foco en calidad, escalabilidad, seguridad y rendimiento.',
    r1b2: 'Escalé un pipeline de ingesta de archivos de 120K a más de 300K registros por lote (3× de capacidad), perfilando el proceso de punta a punta y eliminando cuellos de botella en cada etapa.',
    r1b3: 'Reduje un reporte crítico de más de 8 horas a menos de 30 segundos, reemplazando una agregación en MySQL basada en eventos por un modelo en Snowflake + dbt expuesto a través de la API.',
    r1b4: 'Lidero la resolución de incidentes críticos y mantengo la confiabilidad de los sistemas en producción.',
    role2: 'Líder Técnico',
    r2b1: 'Diseñé una arquitectura orientada a eventos que conecta los módulos de la plataforma y automatiza flujos entre sistemas, como el aprovisionamiento de cuentas educativas para más de 12.000 cuidadores.',
    r2b2: 'Lideré un equipo de 6 desarrolladores mediante revisiones de código y mentoría.',
    r2b3: 'Construí un sistema de métricas y una solución de monitoreo basada en ELK, usada por más de 6 equipos de desarrollo.',
    role3: 'Ingeniero de Software',
    r3b1: 'Desarrollé aplicaciones web con JavaScript, Node.js, AWS, Oracle PL/SQL, MongoDB y C# .NET.',
    r3b2: 'Mantuve servicios legados mientras incorporaba APIs, procesos en segundo plano y microservicios.',
    r3b3: 'Refactoricé código complejo, mejorando la velocidad de procesamiento en un 25%.',

    skillsTitle: 'Habilidades',
    skLanguages: 'Lenguajes',
    skBackendList: 'APIs REST, GraphQL, Microservicios, Arquitectura orientada a eventos',
    skData: 'Datos',
    skCloud: 'Nube y entrega',
    skObs: 'Observabilidad',
    skPractice: 'Práctica',
    skPracticeList: 'Arquitectura de software, Liderazgo técnico, Mentoría, Revisión de código, Optimización de rendimiento, Gestión de incidentes, Agile/Scrum',

    educationTitle: 'Formación',
    edu1: 'Ingeniero de Sistemas',
    edu2: 'Tecnólogo en Sistemas',
    eduCert: 'Certificación',
    edu4: 'El Líder Extraordinario',
    eduDiploma: 'Diplomado',

    languagesTitle: 'Idiomas',
    langEs: 'Español',
    langEsLevel: 'Nativo',
    langEn: 'Inglés',
    langEnLevel: 'Avanzado (C1)',

    beyondTitle: 'Fuera del trabajo',
    beyondLead: 'Cuando no estoy trabajando, casi siempre estoy planeando un viaje, viendo una película o construyendo algo propio.',
    travelTitle: 'Viajes',
    travelText: 'Vivo en Colombia y siempre estoy pensando en el próximo destino. Hasta ahora: 12 ciudades en 8 países.',
    travelPlaces: 'Sevilla · Madrid · Málaga · París · Roma · Ciudad del Vaticano · Nueva York · Frankfurt · Berlín · Múnich · Viena · Ciudad de México',
    cinemaTitle: 'Cine',
    cinemaText: 'Me encanta ir a cine. Una sala oscura y una buena historia siguen siendo mi forma favorita de desconectarme.',
    buildTitle: 'Proyectos propios',
    buildText: 'Me gusta convertir mis ideas en software, así que me considero emprendedor. He creado varias apps; algunas no han visto la luz, pero sigo intentándolo. Ahora mismo estoy construyendo un agente de IA que me ayuda con mis finanzas personales.',

    footerTitle: 'Construyamos algo que se sostenga.'
  };

  var root = document.documentElement;
  var textEls = document.querySelectorAll('[data-i18n]');
  var ariaEls = document.querySelectorAll('[data-i18n-aria]');
  var buttons = document.querySelectorAll('.lang-switch button');
  var metaDesc = document.querySelector('meta[name="description"]');

  // Capture the English copy from the page so it stays the single source.
  var EN = {
    _title: document.title,
    _description: metaDesc ? metaDesc.getAttribute('content') : ''
  };
  textEls.forEach(function (el) { EN[el.getAttribute('data-i18n')] = el.textContent; });
  ariaEls.forEach(function (el) { EN[el.getAttribute('data-i18n-aria')] = el.getAttribute('aria-label'); });

  var current = 'en';

  function apply(lang) {
    var dict = lang === 'es' ? ES : EN;
    textEls.forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    ariaEls.forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });
    document.title = dict._title;
    if (metaDesc) metaDesc.setAttribute('content', dict._description);
    root.setAttribute('lang', lang);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    current = lang;
  }

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function switchTo(lang) {
    if (lang === current) return;
    try { localStorage.setItem('hj-lang', lang); } catch (e) { }
    if (window.hjTrack) window.hjTrack('language_change', { language: lang });
    if (reduceMotion) { apply(lang); return; }
    root.classList.add('lang-switching');
    setTimeout(function () {
      apply(lang);
      root.classList.remove('lang-switching');
    }, 180);
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { switchTo(b.getAttribute('data-lang')); });
  });

  // Initial language: saved choice, otherwise the browser's preference.
  var saved = null;
  try { saved = localStorage.getItem('hj-lang'); } catch (e) { }
  var browser = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  var initial = saved || (/^es\b/i.test(browser) ? 'es' : 'en');
  if (initial === 'es') apply('es');
})();
