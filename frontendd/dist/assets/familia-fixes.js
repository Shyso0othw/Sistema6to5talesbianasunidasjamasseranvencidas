/*
 * Ajustes de la vista de familias del maquetado.
 *
 * La pantalla de familia se arma con datos de ejemplo y con una ficha de
 * salud editable. Para la presentación se reemplazan los datos ficticios por
 * "Sin cargar" y la ficha se muestra con el mismo formato de sólo lectura que
 * usa el perfil del estudiante.
 */
(function () {
  "use strict";

  if (!/\/familias\/?$/.test(window.location.pathname)) return;

  var REEMPLAZOS = [
    [
      "Estudiante seleccionado: Ana de ejemplo · 6.º año · División 5.ª",
      "Estudiante seleccionado: Sin cargar",
    ],
    ["Ana de ejemplo · 6.º año · División 5.ª", "Sin cargar"],
    ["6.º año · División 5.ª", "Sin cargar"],
    ['6° "5.ª"', "Sin cargar"],
    ["Familia de ejemplo", "Sin cargar"],
    ["Ana de ejemplo", "Sin cargar"],
    ["Domicilio de ejemplo", "Sin cargar"],
    ["familia@example.com", "Sin cargar"],
    ["familia.ejemplo", "Sin cargar"],
    ["12/05/2008", "Sin cargar"],
    [
      "Datos ficticios para el diseño del portal de familias.",
      "Sin cargar",
    ],
    ["Información ilustrativa del maquetado.", "Sin cargar"],
    ["Contacto de ejemplo", "Sin cargar"],
  ];

  var FICHA_SALUD = [
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:20px">',
    '<h4 id="ficha-salud-titulo" style="margin:0;display:flex;align-items:center;gap:8px">',
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart-pulse" aria-hidden="true"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"></path></svg>',
    " Ficha de salud</h4>",
    '<button type="button" id="ficha-salud-volver">Volver al perfil</button>',
    "</div>",
    '<h5 style="margin:0 0 12px;font-size:13px;color:var(--text-muted)">Cobertura médica</h5>',
    '<div class="en-perfil-info-grid" style="margin-bottom:24px">',
    campo("Posee obra social"),
    campo("Obra social"),
    campo("N.º de afiliado"),
    "</div>",
    '<h5 style="margin:0 0 12px;font-size:13px;color:var(--text-muted)">Antecedentes y condiciones de salud</h5>',
    '<div class="en-perfil-info-grid" style="margin-bottom:24px">',
    campo("Asma / broncoespasmos"),
    campo("Celiaquía"),
    campo("Problemas cardíacos"),
    campo("Diabetes"),
    campo("Presión arterial elevada"),
    campo("Convulsiones"),
    campo("Alteraciones sanguíneas"),
    campo("Quemaduras moderadas o severas"),
    campo("Falta de funcionamiento de órgano"),
    campo("Enfermedad oncohematológica"),
    campo("Inmunodeficiencias"),
    campo("Fracturas, luxaciones o lesiones"),
    campo("Problemas de huesos o articulaciones"),
    campo("Traumatismo de cráneo"),
    campo("Problemas de piel"),
    "</div>",
    '<h5 style="margin:0 0 12px;font-size:13px;color:var(--text-muted)">Otros</h5>',
    campo("Otros"),
    '<h5 style="margin:24px 0 12px;font-size:13px;color:var(--text-muted)">Información de salud registrada</h5>',
    '<div class="en-perfil-info-grid">',
    campo("Grupo sanguíneo"),
    campo("Alergias"),
    campo("Medicación"),
    campo("Enfermedades preexistentes"),
    campo("Contacto de emergencia"),
    campo("Teléfono de emergencia"),
    campo("Observaciones de salud"),
    "</div>",
  ].join("");

  function campo(etiqueta) {
    return (
      '<div class="en-perfil-field">' +
      '<span class="en-perfil-field-label">' +
      etiqueta +
      "</span>" +
      '<span class="en-perfil-field-value">Sin cargar</span>' +
      "</div>"
    );
  }

  function reemplazarTextos() {
    var raiz = document.querySelector(".mq-app") || document.body;
    if (!raiz) return;

    var walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
      acceptNode: function (nodo) {
        var etiqueta = nodo.parentElement && nodo.parentElement.tagName;
        if (!etiqueta) return NodeFilter.FILTER_REJECT;
        if (/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(etiqueta)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    var nodo;
    while ((nodo = walker.nextNode())) {
      var texto = nodo.nodeValue;
      var nuevo = texto;
      for (var i = 0; i < REEMPLAZOS.length; i += 1) {
        if (nuevo.indexOf(REEMPLAZOS[i][0]) !== -1) {
          nuevo = nuevo.split(REEMPLAZOS[i][0]).join(REEMPLAZOS[i][1]);
        }
      }
      if (nuevo !== texto) nodo.nodeValue = nuevo;
    }
  }

  function ocultarTarjetaContrasena() {
    var tarjetas = document.querySelectorAll(".mq-perfil-familia .sh-card");
    for (var i = 0; i < tarjetas.length; i += 1) {
      var titulo = tarjetas[i].querySelector("h3, h4, h5");
      if (titulo && /cambiar contrase/i.test(titulo.textContent)) {
        tarjetas[i].style.setProperty("display", "none", "important");
      }
    }
  }

  function prepararFichaSalud() {
    var tarjetas = document.querySelectorAll(".mq-perfil-familia .sh-card");
    for (var i = 0; i < tarjetas.length; i += 1) {
      var tarjeta = tarjetas[i];
      var titulo = tarjeta.querySelector("h3, h4, h5");
      if (!titulo || !/ficha de salud/i.test(titulo.textContent)) continue;
      if (
        tarjeta.classList.contains("en-perfil-health-details") ||
        tarjeta.classList.contains("en-perfil-salud-link")
      ) {
        continue;
      }
      var botonOriginal = tarjeta.querySelector("button");
      if (!tarjeta.querySelector("form") && !botonOriginal) continue;

      tarjeta.style.setProperty("display", "none", "important");
      var pagina = tarjeta.closest(".sh-page");
      if (!pagina) continue;

      if (!pagina.querySelector(".en-perfil-salud-link")) {
        var boton = document.createElement("button");
        boton.type = "button";
        boton.className = "sh-card en-perfil-salud-link";
        boton.setAttribute("aria-label", "Ver ficha de salud");
        boton.setAttribute("aria-controls", "ficha-salud-estudiante");
        boton.setAttribute("aria-expanded", "false");
        boton.style.cssText =
          "width:100%;margin-top:24px;padding:24px;border:1px solid var(--gray-200,#e5e7eb);border-radius:16px;background:#fff;display:flex;align-items:center;justify-content:space-between;gap:16px;text-align:left;color:inherit;font-family:inherit;cursor:pointer";
        boton.innerHTML = "<strong>Ver ficha de salud</strong>";
        tarjeta.parentNode.insertBefore(boton, tarjeta);
      }

      if (!pagina.querySelector(".en-perfil-health-details")) {
        var ficha = document.createElement("section");
        ficha.className = "sh-card en-perfil-health-details";
        ficha.id = "ficha-salud-estudiante";
        ficha.setAttribute("aria-labelledby", "ficha-salud-titulo");
        ficha.style.cssText = "margin-top:24px;scroll-margin-top:24px";
        ficha.innerHTML = FICHA_SALUD;
        tarjeta.parentNode.insertBefore(ficha, tarjeta.nextSibling);
      }

      break;
    }

    var avatar = document.querySelector(".mq-perfil-familia .en-perfil-avatar");
    if (avatar && avatar.textContent.trim() === "F") {
      avatar.textContent = "—";
    }
  }

  function aplicar() {
    reemplazarTextos();
    ocultarTarjetaContrasena();
    prepararFichaSalud();
  }

  document.addEventListener("click", function (evento) {
    var objetivo = evento.target;
    if (!(objetivo instanceof Element)) return;

    if (objetivo.closest(".en-perfil-salud-link")) {
      var pagina = objetivo.closest(".sh-page");
      if (!pagina) return;
      pagina.classList.add("sh-page--health-details");
      objetivo.setAttribute("aria-expanded", "true");
      var ficha = pagina.querySelector(".en-perfil-health-details");
      if (ficha) {
        ficha.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    if (objetivo.closest("#ficha-salud-volver")) {
      var paginaFicha = objetivo.closest(".sh-page");
      if (!paginaFicha) return;
      paginaFicha.classList.remove("sh-page--health-details");
      var abrir = paginaFicha.querySelector(".en-perfil-salud-link");
      if (abrir) {
        abrir.setAttribute("aria-expanded", "false");
        abrir.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  });

  var pendiente = false;
  function programar() {
    if (pendiente) return;
    pendiente = true;
    window.requestAnimationFrame(function () {
      pendiente = false;
      aplicar();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", aplicar);
  } else {
    aplicar();
  }

  var observador = new MutationObserver(programar);
  observador.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
  });
})();
