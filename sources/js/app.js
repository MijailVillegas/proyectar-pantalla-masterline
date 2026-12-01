// Estado global de los pasos completados y dispositivo activo
const completedSteps = { 1: false, 2: false, 3: false, 4: false };
let currentPin = "4829";
let currentDevice = "mac";

// Cambiar entre Mac, Windows y Celular
function selectDevice(deviceKey) {
  currentDevice = deviceKey;
  const profile = deviceProfiles[deviceKey];
  if (!profile) return;

  // Actualizar botones superiores
  document.querySelectorAll(".dev-btn").forEach((btn) => {
    btn.classList.remove(
      "bg-masterline-orange",
      "text-white",
      "shadow-lg",
      "shadow-masterline-orange/25",
    );
    btn.classList.add("text-gray-300");
  });
  const activeBtn = document.getElementById("dev-" + deviceKey);
  activeBtn.classList.remove("text-gray-300");
  activeBtn.classList.add(
    "bg-masterline-orange",
    "text-white",
    "shadow-lg",
    "shadow-masterline-orange/25",
  );

  // Actualizar textos dinámicos
  document.getElementById("navDeviceLabel").textContent = profile.navLabel;
  document.getElementById("step1Title").textContent = profile.step1Title;
  document.getElementById("step1Desc").innerHTML = profile.step1Desc;
  document.getElementById("step2Title").textContent = profile.step2Title;
  document.getElementById("step2Desc").innerHTML = profile.step2Desc;
  document.getElementById("simHeaderLabel").textContent = profile.simHeader;
  document.getElementById("macSimHint").textContent = profile.simHint;
  document.getElementById("step4Desc").innerHTML = profile.step4Desc;
  document.getElementById("previewDeviceName").textContent =
    profile.previewDevice;
  document.getElementById("previewProtocolName").textContent =
    profile.previewProtocol;

  // Alternar vista del simulador del Paso 2
  document
    .getElementById("sim-view-mac")
    .classList.toggle("hidden", deviceKey !== "mac");
  document
    .getElementById("sim-view-windows")
    .classList.toggle("hidden", deviceKey !== "windows");
  document
    .getElementById("sim-view-mobile")
    .classList.toggle("hidden", deviceKey !== "mobile");
}

// Funciones interactivas adicionales para Windows y Móvil
function triggerWindowsCast() {
  document.getElementById("winCastPanel").classList.remove("hidden");
  document.getElementById("macSimHint").textContent =
    "Selecciona tu televisor en la lista";
}

function openMobileCastList() {
  document.getElementById("mobileTvList").classList.remove("hidden");
  document.getElementById("macSimHint").textContent = "Toca el nombre de tu TV";
}

// Función para cambiar la marca de TV seleccionada (Paso 1)
function selectTVBrand(brandKey) {
  const data = tvBrandsData[brandKey];
  if (!data) return;

  document.getElementById("tvBrandTitle").textContent = data.title;
  document.getElementById("tvBrandDesc").innerHTML = data.desc;

  document.querySelectorAll(".brand-btn").forEach((btn) => {
    btn.classList.remove(
      "border-masterline-orange",
      "bg-masterline-orange",
      "text-white",
    );
    btn.classList.add("border-white/10", "bg-white/5", "text-gray-300");
  });

  const activeBtn = document.getElementById("brand-" + brandKey);
  if (activeBtn) {
    activeBtn.classList.remove(
      "border-white/10",
      "bg-white/5",
      "text-gray-300",
    );
    activeBtn.classList.add(
      "border-masterline-orange",
      "bg-masterline-orange",
      "text-white",
    );
  }
}

// Funciones del simulador de macOS (Paso 2)
function toggleControlCenter() {
  const popover = document.getElementById("controlCenterPopover");
  const hint = document.getElementById("macSimHint");
  popover.classList.toggle("hidden");

  if (!popover.classList.contains("hidden")) {
    hint.textContent = "2. Haz clic en 'Duplicar pantalla'";
  } else {
    hint.textContent = "1. Abre Centro de Control ↑";
  }
}

function openMirroringList() {
  const list = document.getElementById("tvListSection");
  const hint = document.getElementById("macSimHint");
  list.classList.remove("hidden");
  hint.textContent = "3. Elige tu Televisor de la lista";
}

function selectSimulatedTV(tvName) {
  const popover = document.getElementById("controlCenterPopover");
  const status = document.getElementById("macDesktopStatus");
  const hint = document.getElementById("macSimHint");

  if (popover) popover.classList.add("hidden");
  if (status) {
    status.innerHTML = `<span class="text-emerald-400 font-bold">✓ Conectando con "${tvName}"...</span> Continúa al Paso 3.`;
  }
  hint.textContent = "¡Dispositivo seleccionado!";

  if (!completedSteps[2]) {
    toggleStep(2, true);
  }
}

// Funciones del simulador de código PIN (Paso 3)
function generateNewPin() {
  const randomPin = Math.floor(1000 + Math.random() * 9000).toString();
  currentPin = randomPin;
  document.getElementById("tvPinDisplay").textContent = currentPin;
  document.getElementById("pinHintValue").textContent = currentPin;
  document.getElementById("macPinInput").value = "";
  document.getElementById("macPinInput").placeholder = currentPin;
  document.getElementById("pinFeedback").innerHTML =
    `Nuevo código generado. Ingresa <span class="text-white font-bold">${currentPin}</span>.`;
}

function verifyPin() {
  const inputVal = document.getElementById("macPinInput").value.trim();
  const feedback = document.getElementById("pinFeedback");

  if (inputVal === currentPin) {
    feedback.innerHTML = `<span class="text-emerald-400 font-bold">✓ ¡Código correcto! Televisor vinculado con tu equipo.</span>`;
    if (!completedSteps[3]) {
      toggleStep(3, true);
    }
  } else {
    feedback.innerHTML = `<span class="text-rose-400 font-bold">✕ Código incorrecto. Escribe ${currentPin} tal como aparece en la TV.</span>`;
  }
}

// Funciones del selector de modo de pantalla (Paso 4)
function setDisplayMode(mode) {
  const mirrorBtn = document.getElementById("modeMirrorBtn");
  const extendBtn = document.getElementById("modeExtendBtn");
  const tvBadge = document.getElementById("tvModeBadge");
  const tvContent = document.getElementById("tvScreenContent");
  const tvScreen = document.getElementById("tvPreviewScreen");

  if (mode === "mirror") {
    mirrorBtn.className =
      "p-4 rounded-xl border-2 border-masterline-orange bg-masterline-orange/15 text-left transition-all cursor-pointer";
    extendBtn.className =
      "p-4 rounded-xl border-2 border-white/10 bg-white/5 hover:bg-white/10 text-left transition-all cursor-pointer";
    tvBadge.textContent = "Mismo contenido";
    tvBadge.className =
      "text-[9px] bg-masterline-orange text-white px-1.5 py-0.5 rounded font-bold";
    tvContent.textContent = "Presentación Masterline";
    tvScreen.className =
      "w-52 h-32 rounded-lg border-4 border-gray-700 bg-gradient-to-br from-masterline-orange/30 to-black p-3 flex flex-col justify-between transition-all";
  } else {
    extendBtn.className =
      "p-4 rounded-xl border-2 border-masterline-orange bg-masterline-orange/15 text-left transition-all cursor-pointer";
    mirrorBtn.className =
      "p-4 rounded-xl border-2 border-white/10 bg-white/5 hover:bg-white/10 text-left transition-all cursor-pointer";
    tvBadge.textContent = "Escritorio extendido";
    tvBadge.className =
      "text-[9px] bg-emerald-500 text-black px-1.5 py-0.5 rounded font-bold";
    tvContent.textContent = "Segundo Monitor Independiente";
    tvScreen.className =
      "w-52 h-32 rounded-lg border-4 border-gray-700 bg-gradient-to-br from-emerald-500/25 to-black p-3 flex flex-col justify-between transition-all";
  }

  if (!completedSteps[4]) {
    toggleStep(4, true);
  }
}

// Control de progreso y marcado de pasos
function toggleStep(stepNumber, forceState = null) {
  completedSteps[stepNumber] =
    forceState !== null ? forceState : !completedSteps[stepNumber];
  const isDone = completedSteps[stepNumber];

  const card = document.getElementById("stepCard" + stepNumber);
  const icon = document.getElementById("checkIcon" + stepNumber);
  const label = document.getElementById("checkLabel" + stepNumber);
  const btn = document.getElementById("checkBtn" + stepNumber);

  if (isDone) {
    card.classList.add("completed");
    icon.classList.remove("border-gray-400");
    icon.classList.add("bg-masterline-orange", "border-masterline-orange");
    icon.innerHTML = `<svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>`;
    label.textContent = "Completado";
    btn.classList.add(
      "border-masterline-orange/50",
      "bg-masterline-orange/15",
      "text-white",
    );
  } else {
    card.classList.remove("completed");
    icon.classList.add("border-gray-400");
    icon.classList.remove("bg-masterline-orange", "border-masterline-orange");
    icon.innerHTML = "";
    label.textContent = "Marcar listo";
    btn.classList.remove(
      "border-masterline-orange/50",
      "bg-masterline-orange/15",
      "text-white",
    );
  }

  updateProgress();
}

function updateProgress() {
  const total = 4;
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const percentage = (completedCount / total) * 100;

  document.getElementById("progressBar").style.width = percentage + "%";
  document.getElementById("progressText").textContent =
    `${completedCount}/${total}`;

  const banner = document.getElementById("completionBanner");
  if (completedCount === total) {
    banner.classList.remove("hidden");
  } else {
    banner.classList.add("hidden");
  }
}

function resetAllSteps() {
  [1, 2, 3, 4].forEach((num) => toggleStep(num, false));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
