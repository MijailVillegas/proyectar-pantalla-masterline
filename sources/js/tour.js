// ============================================================
// MOTOR DE TOUR GUIADO INTERACTIVO (ESTILO DRIVER.JS)
// ============================================================
const driverSteps = [
  {
    targetId: "tour-device-selector",
    title: "1. Elige tu tipo de equipo",
    desc: "Primero selecciona si vas a proyectar desde Mac, Windows o Celular. Toda la guía y los simuladores se adaptarán automáticamente.",
    onEnter: () => {},
  },
  {
    targetId: "tour-tv-brands",
    title: "2. Prepara tu Televisor",
    desc: "Selecciona la marca de tu Smart TV para ver qué opción activar con el control remoto (AirPlay, Miracast, Smart View o Compartir Pantalla).",
    onEnter: () => selectTVBrand("samsung"),
  },
  {
    targetId: "tour-mac-sim",
    title: "3. Abre el menú de proyección",
    desc: "Interactúa con el simulador de tu equipo: abre el Centro de Control (Mac/Móvil) o presiona Windows + K (PC) para buscar tu TV.",
    onEnter: () => {
      if (currentDevice === "mac") {
        const popover = document.getElementById("controlCenterPopover");
        if (popover.classList.contains("hidden")) toggleControlCenter();
        openMirroringList();
      } else if (currentDevice === "windows") {
        triggerWindowsCast();
      } else {
        openMobileCastList();
      }
    },
  },
  {
    targetId: "tour-pin-sim",
    title: "4. Vincula con el código PIN",
    desc: "Si es la primera vez que conectas tu equipo, ingresa el código de 4 dígitos que aparece en la pantalla del televisor.",
    onEnter: () => {
      const popover = document.getElementById("controlCenterPopover");
      if (popover) popover.classList.add("hidden");
    },
  },
  {
    targetId: "tour-display-mode",
    title: "5. Elige Duplicar o Extender",
    desc: "Alterna entre Duplicar (ver lo mismo en ambos) o Extender (usar la TV como segundo monitor) y visualiza el resultado.",
    onEnter: () => {},
  },
];

let currentDriverIndex = -1;
let currentHighlightedEl = null;

function startDriverTour() {
  currentDriverIndex = 0;
  renderDriverStep();
  window.addEventListener("resize", positionDriverElements);
  window.addEventListener("scroll", positionDriverElements, { passive: true });
}

function endDriverTour() {
  currentDriverIndex = -1;
  document.getElementById("driverSpotlight").classList.add("hidden");
  document.getElementById("driverPopover").classList.add("hidden");
  if (currentHighlightedEl) {
    currentHighlightedEl.classList.remove("driver-active-target");
    currentHighlightedEl = null;
  }
  window.removeEventListener("resize", positionDriverElements);
  window.removeEventListener("scroll", positionDriverElements);
}

function nextDriverStep() {
  if (currentDriverIndex < driverSteps.length - 1) {
    currentDriverIndex++;
    renderDriverStep();
  } else {
    endDriverTour();
  }
}

function prevDriverStep() {
  if (currentDriverIndex > 0) {
    currentDriverIndex--;
    renderDriverStep();
  }
}

function renderDriverStep() {
  const step = driverSteps[currentDriverIndex];
  if (!step) return;

  if (currentHighlightedEl) {
    currentHighlightedEl.classList.remove("driver-active-target");
  }

  if (typeof step.onEnter === "function") {
    step.onEnter();
  }

  const targetEl = document.getElementById(step.targetId);
  if (!targetEl) return;

  currentHighlightedEl = targetEl;
  targetEl.classList.add("driver-active-target");

  document.getElementById("driverStepBadge").textContent =
    `Paso ${currentDriverIndex + 1} de ${driverSteps.length}`;
  document.getElementById("driverTitle").textContent = step.title;
  document.getElementById("driverDesc").textContent = step.desc;

  document.getElementById("driverPrevBtn").disabled = currentDriverIndex === 0;
  document.getElementById("driverNextBtn").textContent =
    currentDriverIndex === driverSteps.length - 1
      ? "¡Finalizar! ✓"
      : "Siguiente →";

  const dotsContainer = document.getElementById("driverDots");
  dotsContainer.innerHTML = driverSteps
    .map(
      (_, idx) =>
        `<span class="w-2 h-2 rounded-full transition-all ${idx === currentDriverIndex ? "bg-masterline-orange w-4" : "bg-white/25"}"></span>`,
    )
    .join("");

  targetEl.scrollIntoView({ behavior: "smooth", block: "center" });

  document.getElementById("driverSpotlight").classList.remove("hidden");
  document.getElementById("driverPopover").classList.remove("hidden");

  positionDriverElements();
  setTimeout(positionDriverElements, 350);
}

function positionDriverElements() {
  if (currentDriverIndex < 0 || !currentHighlightedEl) return;

  const rect = currentHighlightedEl.getBoundingClientRect();
  const spotlight = document.getElementById("driverSpotlight");
  const popover = document.getElementById("driverPopover");
  const padding = 8;

  spotlight.style.top = `${rect.top - padding}px`;
  spotlight.style.left = `${rect.left - padding}px`;
  spotlight.style.width = `${rect.width + padding * 2}px`;
  spotlight.style.height = `${rect.height + padding * 2}px`;

  const popoverRect = popover.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const viewportWidth = window.innerWidth;
  const gap = 16;

  let topPos = rect.bottom + padding + gap;
  if (topPos + popoverRect.height > viewportHeight - 16) {
    topPos = Math.max(16, rect.top - padding - popoverRect.height - gap);
  }

  let leftPos = rect.left + rect.width / 2 - popoverRect.width / 2;
  leftPos = Math.max(
    16,
    Math.min(leftPos, viewportWidth - popoverRect.width - 16),
  );

  popover.style.top = `${topPos}px`;
  popover.style.left = `${leftPos}px`;
}

// Inicialización al cargar la página (Soporte para parámetros URL en Vercel)
window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const equipoParam = params.get("equipo");
  if (equipoParam && deviceProfiles[equipoParam]) {
    selectDevice(equipoParam);
  }
  if (params.get("tour") === "1") {
    setTimeout(startDriverTour, 400);
  }
});
