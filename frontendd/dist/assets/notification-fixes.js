(function () {
  "use strict";

  var abierto = null;

  function cerrar() {
    if (abierto) {
      abierto.remove();
      abierto = null;
    }
  }

  function abrir(boton) {
    cerrar();
    var panel = document.createElement("div");
    panel.className = "mq-notificaciones-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Notificaciones");
    panel.innerHTML =
      '<div class="mq-notificaciones-panel-head"><strong>Notificaciones</strong><button type="button" aria-label="Cerrar notificaciones">×</button></div>' +
      '<div class="mq-notificacion-item"><span class="mq-notificacion-dot"></span><div><strong>Encuentro con familias</strong><small>Hay una nueva actividad institucional para revisar.</small></div></div>' +
      '<div class="mq-notificacion-item"><span class="mq-notificacion-dot"></span><div><strong>Recordatorio institucional</strong><small>Consultá las novedades del portal.</small></div></div>';
    document.body.appendChild(panel);
    var rect = boton.getBoundingClientRect();
    panel.style.top = Math.min(window.innerHeight - 20, rect.bottom + 10) + "px";
    panel.style.right = Math.max(12, window.innerWidth - rect.right) + "px";
    panel.querySelector("button").addEventListener("click", cerrar);
    abierto = panel;
  }

  document.addEventListener("click", function (event) {
    var boton = event.target.closest && event.target.closest(".mq-notificaciones");
    if (boton) {
      event.preventDefault();
      event.stopPropagation();
      if (abierto) cerrar();
      else abrir(boton);
      return;
    }
    if (abierto && !event.target.closest(".mq-notificaciones-panel")) cerrar();
  }, true);
})();
