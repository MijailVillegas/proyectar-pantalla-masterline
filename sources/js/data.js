// Configuración de textos y etiquetas por tipo de dispositivo
const deviceProfiles = {
  mac: {
    navLabel: "Guía Interactiva · Mac",
    step1Title: "Activa AirPlay en la TV",
    step1Desc:
      'Asegúrate de que tu Smart TV sea compatible con <span class="text-masterline-orange font-semibold">AirPlay 2</span> y esté conectada a la <span class="text-white font-semibold">misma red Wi-Fi</span> que tu Mac.',
    step2Title: "Abre el Centro de Control",
    step2Desc:
      'En tu Mac, haz clic en el ícono de <span class="text-masterline-orange font-semibold">Centro de Control</span> en la barra de menú superior derecha y selecciona <span class="text-white font-semibold">Duplicar pantalla</span>.',
    simHeader:
      "Simulador interactivo de macOS — Haz clic en el ícono resaltado:",
    simHint: "1. Abre Centro de Control ↑",
    step4Desc:
      'Una vez conectado, vuelve a hacer clic en <span class="text-masterline-orange font-semibold">Duplicar pantalla</span> en la barra superior de tu Mac y elige cómo verlo:',
    previewDevice: "MacBook",
    previewProtocol: "AirPlay",
  },
  windows: {
    navLabel: "Guía Interactiva · Windows",
    step1Title: "Activa la proyección en la TV",
    step1Desc:
      'Presiona <span class="text-masterline-orange font-semibold">Origen (Source / Input)</span> en el control de la TV y elige <span class="text-white font-semibold">Screen Mirroring, Smart View, Compartir Pantalla o Miracast</span>.',
    step2Title: "Abre el menú de transmisión",
    step2Desc:
      'En tu computadora Windows presiona <span class="text-masterline-orange font-semibold">Windows + K</span> para abrir el panel inalámbrico de conexión.',
    simHeader: "Simulador interactivo de Windows — Prueba el atajo de teclado:",
    simHint: "Presiona Windows + K",
    step4Desc:
      'Presiona <span class="text-masterline-orange font-semibold">Windows + P</span> para cambiar rápido entre <span class="text-white font-semibold">Duplicar</span> o <span class="text-white font-semibold">Extender</span> tu pantalla:',
    previewDevice: "Laptop Windows",
    previewProtocol: "Miracast",
  },
  mobile: {
    navLabel: "Guía Interactiva · Celular",
    step1Title: "Activa proyección en la TV",
    step1Desc:
      'Verifica que tu TV tenga encendido <span class="text-masterline-orange font-semibold">AirPlay</span> (para iPhone) o <span class="text-white font-semibold">Screen Mirroring / Cast</span> (para Android) en la misma red Wi-Fi.',
    step2Title: "Desliza el panel rápido",
    step2Desc:
      'Desliza hacia abajo desde la esquina superior de tu celular y toca <span class="text-masterline-orange font-semibold">Duplicar pantalla</span> (iOS) o <span class="text-white font-semibold">Emitir / Smart View</span> (Android).',
    simHeader: "Simulador interactivo móvil — Toca la opción de transmisión:",
    simHint: "Toca Duplicar / Emitir",
    step4Desc:
      "Gira tu celular en horizontal para aprovechar toda la pantalla del televisor o mantén la vista vertical según tu presentación:",
    previewDevice: "Smartphone",
    previewProtocol: "Cast / AirPlay",
  },
};

// Datos de configuración por marca de TV (Paso 1)
const tvBrandsData = {
  samsung: {
    title: "Samsung Smart TV (Tizen)",
    desc: 'Presiona <span class="text-masterline-orange font-semibold">Home / Source</span> &rarr; elige <span class="text-white font-semibold">Screen Mirroring / Smart View</span> para Windows/Android, o activa <span class="text-white font-semibold">Apple AirPlay</span> en <span class="text-emerald-400 font-semibold">Configuración &gt; General</span> para Mac/iPhone.',
  },
  lg: {
    title: "LG Smart TV (webOS)",
    desc: 'Presiona <span class="text-masterline-orange font-semibold">Home (Casa)</span> &rarr; abre el <span class="text-white font-semibold">Panel de Casa</span> &rarr; selecciona <span class="text-white font-semibold">Compartir Pantalla</span> (Miracast) o <span class="text-emerald-400 font-semibold">AirPlay</span> según tu dispositivo.',
  },
  sony: {
    title: "Sony Bravia / Google TV",
    desc: 'Presiona <span class="text-masterline-orange font-semibold">Input (Entradas)</span> en el control &rarr; selecciona <span class="text-white font-semibold">Duplicado de pantalla / Chromecast</span> o <span class="text-emerald-400 font-semibold">AirPlay</span>.',
  },
  roku: {
    title: "Roku TV / Otros Smart TV",
    desc: 'Ve a <span class="text-white font-semibold">Configuración &gt; Sistema &gt; Duplicación de pantalla</span> (para Windows/Android) o <span class="text-emerald-400 font-semibold">Apple AirPlay y HomeKit</span> (para Mac/iPhone).',
  },
};
