const URL_PLAY = "";
const CLAVE_IDIOMA = "sheetsnap_idioma";
const IDIOMA_BASE = "en";
const IDIOMA_ALT = "es";
const DURACION_CIFRA = 450;
const MIN_HORAS = 0.01;

const originalesEn = new Map();
let idiomaActual = IDIOMA_BASE;
let cifraHoraAnim = 0;
let valorHoraMostrado = 0;

//Devuelve el idioma guardado o el del navegador
function detectarIdioma() {
  let guardado = null;
  try {
    guardado = localStorage.getItem(CLAVE_IDIOMA);
  } catch (err) {
    guardado = null;
  }
  if (guardado === IDIOMA_BASE || guardado === IDIOMA_ALT) return guardado;
  return (navigator.language || "").toLowerCase().startsWith(IDIOMA_ALT) ? IDIOMA_ALT : IDIOMA_BASE;
}

//Guarda el texto original en inglés de cada elemento traducible
function guardarOriginales() {
  document.querySelectorAll("[data-i]").forEach(function (el) {
    originalesEn.set(el, el.textContent);
  });
}

//Aplica los textos del idioma elegido a toda la página
function aplicarIdioma(idioma) {
  idiomaActual = idioma;
  document.documentElement.lang = idioma;
  document.querySelectorAll("[data-i]").forEach(function (el) {
    const clave = el.dataset.i;
    if (idioma === IDIOMA_ALT && TEXTOS_ES[clave]) {
      el.textContent = TEXTOS_ES[clave];
      return;
    }
    el.textContent = originalesEn.get(el);
  });
  document.title = document.body.dataset["titulo" + (idioma === IDIOMA_ALT ? "Es" : "En")];
  document.querySelectorAll(".aviso-idioma").forEach(function (el) {
    el.hidden = idioma !== IDIOMA_ALT;
  });
  document.querySelectorAll(".btn-idioma").forEach(function (btn) {
    btn.setAttribute("aria-pressed", String(btn.dataset.idioma === idioma));
  });
  actualizarBotonesPlay();
  calcularDemo(false);
}

//Cambia el idioma y lo recuerda para la próxima visita
function cambiarIdioma(idioma) {
  try {
    localStorage.setItem(CLAVE_IDIOMA, idioma);
  } catch (err) {
    console.warn("No se pudo guardar el idioma elegido.");
  }
  aplicarIdioma(idioma);
}

const ENLACE_PRECIO = "#precio";

//Configura los botones de Google Play según haya enlace o no
function actualizarBotonesPlay() {
  document.querySelectorAll(".btn-play").forEach(function (btn) {
    const etiqueta = btn.querySelector("span");
    btn.classList.remove("proximamente");
    btn.removeAttribute("aria-disabled");
    if (URL_PLAY) {
      btn.href = URL_PLAY;
      return;
    }
    btn.href = ENLACE_PRECIO;
    etiqueta.textContent = idiomaActual === IDIOMA_ALT ? TEXTOS_ES.btn_play_pronto : "Coming soon on Google Play";
  });
}

//Da formato de dinero en dólares según el idioma
function formatoDinero(valor) {
  const idiomaRegion = idiomaActual === IDIOMA_ALT ? "es-US" : "en-US";
  return new Intl.NumberFormat(idiomaRegion, { style: "currency", currency: "USD" }).format(valor);
}

//Lee un campo numérico de la demo y evita valores inválidos
function leerCampo(id) {
  const valor = parseFloat(document.getElementById(id).value);
  return Number.isFinite(valor) && valor >= 0 ? valor : 0;
}

//Anima la cifra principal hasta el nuevo valor
function animarCifra(destino) {
  const salida = document.getElementById("cifraHora");
  const inicio = valorHoraMostrado;
  const tiempoIni = performance.now();
  cancelAnimationFrame(cifraHoraAnim);
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function paso(ahora) {
    const avance = reducir ? 1 : Math.min((ahora - tiempoIni) / DURACION_CIFRA, 1);
    const suave = 1 - Math.pow(1 - avance, 4);
    valorHoraMostrado = inicio + (destino - inicio) * suave;
    salida.textContent = formatoDinero(valorHoraMostrado);
    if (avance < 1) cifraHoraAnim = requestAnimationFrame(paso);
  }
  cifraHoraAnim = requestAnimationFrame(paso);
}

//Calcula la ganancia neta y por hora de la demo
function calcularDemo(animar) {
  if (!document.getElementById("cifraHora")) return;
  const ingreso = leerCampo("campIngreso");
  const horas = Math.max(leerCampo("campHoras"), MIN_HORAS);
  const millas = leerCampo("campMillas");
  const gastos = leerCampo("campGastos");
  const tarifa = leerCampo("campTarifa");
  const neto = ingreso - gastos - millas * tarifa;
  const porHora = neto / horas;
  const cifra = document.getElementById("cifraHora");
  cifra.classList.toggle("negativa", porHora < 0);
  document.getElementById("cifraNeto").textContent = formatoDinero(neto);
  if (animar) {
    animarCifra(porHora);
    return;
  }
  valorHoraMostrado = porHora;
  cifra.textContent = formatoDinero(porHora);
}

//Conecta los eventos de la demo del teléfono
function iniciarDemo() {
  const formulario = document.getElementById("formDemo");
  if (!formulario) return;
  formulario.addEventListener("input", function () {
    calcularDemo(true);
  });
}

//Conecta los botones del selector de idioma
function iniciarSelectorIdioma() {
  document.querySelectorAll(".btn-idioma").forEach(function (btn) {
    btn.addEventListener("click", function () {
      cambiarIdioma(btn.dataset.idioma);
    });
  });
}

//Inicializa toda la página
function iniciarPagina() {
  guardarOriginales();
  iniciarSelectorIdioma();
  iniciarDemo();
  aplicarIdioma(detectarIdioma());
  if (document.getElementById("cifraHora")) {
    valorHoraMostrado = 0;
    calcularDemo(true);
  }
}

iniciarPagina();
