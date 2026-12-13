/* Selector flotante para navegar entre usuarios (demo), sobre el maquetado.
   - Estudiante / Familia / Preceptor / Docente -> pantallas del maquetado (rutas).
   - Director / Vicedirector / Administrador -> paneles del maquetado
     (RoleScreens.js), montados por role-screens-mount.js a pantalla completa. */
(function () {
  "use strict";

  var ROLES = [
    { id: "estudiante", label: "Estudiante", route: "/maquetado" },
    { id: "familia", label: "Familia", route: "/maquetado/familias" },
    { id: "preceptor", label: "Preceptor", route: "/maquetado/preceptores" },
    { id: "docente", label: "Docente", route: "/maquetado/profesores" },
    { id: "director", label: "Director", panel: true },
    { id: "vicedirector", label: "Vicedirector", panel: true },
    { id: "administrador", label: "Administrador", panel: true },
  ];

  function currentPath() {
    return window.location.pathname.replace(/\/+$/, "") || "/";
  }

  function panelRoleFromHash() {
    var match = /^#\/?rol\/(director|vicedirector|administrador)$/.exec(window.location.hash);
    return match ? match[1] : null;
  }

  function activeRoleId() {
    var panel = panelRoleFromHash();
    if (panel) return panel;
    var path = currentPath();
    for (var i = 0; i < ROLES.length; i++) {
      if (ROLES[i].route && ROLES[i].route === path) return ROLES[i].id;
    }
    if (path === "/maquetado") return "estudiante";
    return null;
  }

  function go(role) {
    if (role.route) {
      window.location.assign(role.route);
      return;
    }
    if (typeof window.__mqShowRolePanel === "function") {
      window.__mqShowRolePanel(role.id);
    }
  }

  function injectStyles() {
    if (document.getElementById("mq-user-nav-styles")) return;
    var style = document.createElement("style");
    style.id = "mq-user-nav-styles";
    style.textContent = [
      "#mq-user-nav{position:fixed;top:66px;right:14px;z-index:2147483647;font-family:system-ui,'Segoe UI',Arial,sans-serif}",
      "#mq-user-nav *{box-sizing:border-box}",
      "#mq-user-nav-trigger{display:flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid rgba(124,58,237,.28);border-radius:999px;background:rgba(255,255,255,.96);color:#4c1d95;font:600 13px/1 system-ui,'Segoe UI',Arial,sans-serif;box-shadow:0 6px 20px rgba(76,29,149,.18);cursor:pointer}",
      "#mq-user-nav-trigger:hover{background:#fff}",
      "#mq-user-nav-trigger .mq-un-caret{transition:transform .2s ease}",
      "#mq-user-nav.is-open #mq-user-nav-trigger .mq-un-caret{transform:rotate(180deg)}",
      "#mq-user-nav-trigger .mq-un-dot{width:7px;height:7px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,.18)}",
      "#mq-user-nav-menu{position:absolute;top:calc(100% + 8px);right:0;min-width:210px;padding:6px;border-radius:14px;background:#fff;box-shadow:0 14px 34px rgba(76,29,149,.24);display:none}",
      "#mq-user-nav.is-open #mq-user-nav-menu{display:block}",
      "#mq-user-nav-menu button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:9px 12px;border:0;border-radius:10px;background:transparent;color:#3b0764;font:500 13px/1 system-ui,'Segoe UI',Arial,sans-serif;text-align:left;cursor:pointer}",
      "#mq-user-nav-menu button:hover{background:rgba(124,58,237,.1)}",
      "#mq-user-nav-menu button.is-active{background:#7c3aed;color:#fff;font-weight:700}",
      "#mq-user-nav-menu button .mq-un-check{font-weight:700}",
      "#mq-user-nav-hint{margin:2px 6px 6px;font:700 10px/1 system-ui,'Segoe UI',Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:rgba(76,29,149,.55)}",
    ].join("");
    document.head.appendChild(style);
  }

  function build() {
    if (document.getElementById("mq-user-nav")) return;
    injectStyles();

    var wrap = document.createElement("div");
    wrap.id = "mq-user-nav";

    var trigger = document.createElement("button");
    trigger.id = "mq-user-nav-trigger";
    trigger.type = "button";
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");
    trigger.innerHTML =
      '<span class="mq-un-dot" aria-hidden="true"></span>' +
      '<span class="mq-un-label"></span>' +
      '<span class="mq-un-caret" aria-hidden="true">&#9662;</span>';

    var menu = document.createElement("div");
    menu.id = "mq-user-nav-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", "Cambiar de usuario");

    var hint = document.createElement("p");
    hint.id = "mq-user-nav-hint";
    hint.textContent = "Cambiar de usuario";
    menu.appendChild(hint);

    var active = activeRoleId();
    var label = trigger.querySelector(".mq-un-label");
    var buttons = {};

    ROLES.forEach(function (role) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "menuitem");
      btn.innerHTML =
        "<span>" + role.label + "</span>" +
        '<span class="mq-un-check" aria-hidden="true">\u2713</span>';
      btn.addEventListener("click", function () {
        go(role);
      });
      buttons[role.id] = btn;
      menu.appendChild(btn);
    });

    function refresh() {
      active = activeRoleId();
      ROLES.forEach(function (role) {
        var btn = buttons[role.id];
        var isActive = role.id === active;
        btn.className = isActive ? "is-active" : "";
        var check = btn.querySelector(".mq-un-check");
        if (check) check.style.visibility = isActive ? "visible" : "hidden";
      });
      var activeRole = ROLES.filter(function (r) {
        return r.id === active;
      })[0];
      label.textContent = activeRole ? activeRole.label : "Usuario";
    }
    refresh();
    window.addEventListener("hashchange", refresh);

    function setOpen(open) {
      wrap.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    }

    trigger.addEventListener("click", function (event) {
      event.stopPropagation();
      setOpen(!wrap.classList.contains("is-open"));
    });
    document.addEventListener("click", function () {
      setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });

    wrap.appendChild(trigger);
    wrap.appendChild(menu);
    document.body.appendChild(wrap);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
