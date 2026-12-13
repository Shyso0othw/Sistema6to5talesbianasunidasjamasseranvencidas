/* Monta los paneles del maquetado (Director / Vicedirector / Administrador).
   - Las pantallas provienen de RoleScreens.js (createRoleScreens).
   - React, react-dom y MonthCalendar se reutilizan del propio build.
   - Se muestra como una capa a pantalla completa que se abre desde el botón
     flotante (role-nav.js) y no interfiere con el resto del maquetado. */

import * as idx from "./index-BvivevNB.js";
import { a as MonthCalendar, l as Header } from "./elegante-BWZJofxN.js";
import { createRoleScreens } from "./RoleScreens.js";

const React = idx.r();
const ReactDOM = idx.u();
const { RoleDashboard } = createRoleScreens(React, { MonthCalendar });

const ROLE_META = {
  director: { nombre: "Equipo de Dirección" },
  vicedirector: { nombre: "Vicedirección" },
  administrador: { nombre: "Administración" },
};

const BASE_CSS = ["/assets/elegante-DS0J2Lqw.css"];

/* Patrón floral del maquetado (mismo que usa la bienvenida del estudiante). */
const FLORAL =
  'url("data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20width=\'1000\'%20height=\'360\'%20viewBox=\'0%200%201000%20360\'%20fill=\'none\'%3e%3cdefs%3e%3cpattern%20id=\'puntos\'%20width=\'22\'%20height=\'22\'%20patternUnits=\'userSpaceOnUse\'%3e%3ccircle%20cx=\'5\'%20cy=\'5\'%20r=\'1.3\'%20fill=\'%23fff\'%20opacity=\'.35\'/%3e%3c/pattern%3e%3cg%20id=\'flor\'%20stroke=\'%23fff\'%20stroke-width=\'2\'%3e%3cpath%20d=\'M0%200C-100-70-140%2050-55%2068C-160%20110-75%20195%200%20125C70%20210%20160%20112%2065%2068C150%2012%2066-65%200%200Z\'/%3e%3cpath%20d=\'M0%2028C-50-5-75%2065-23%2078C-65%20100-12%20138%2012%2094C65%20125%2098%2064%2047%2048C73%203%2013-14%200%2028Z\'/%3e%3cpath%20d=\'M12%2048C-18%2035-32%2075%200%2081C38%2092%2053%2049%2012%2048Z\'/%3e%3cpath%20d=\'M0%20125C-52%20202%2014%20236%2057%20205C112%20165%2045%20140%2025%20175C-15%20242%20150%20293%20190%20191\'/%3e%3c/g%3e%3c/defs%3e%3cpath%20fill=\'url(%23puntos)\'%20d=\'M0%200h1000v360H0z\'/%3e%3cg%20opacity=\'.33\'%3e%3cuse%20href=\'%23flor\'%20transform=\'translate(62%20120)%20rotate(-22)\'/%3e%3cuse%20href=\'%23flor\'%20transform=\'translate(870%2065)%20rotate(28)%20scale(1.5)\'/%3e%3cuse%20href=\'%23flor\'%20transform=\'translate(540%20280)%20rotate(160)%20scale(.8)\'/%3e%3cpath%20stroke=\'%23fff\'%20stroke-width=\'3\'%20d=\'M0%20285C135%20200%20210%20388%20340%20252S578%2010%20680%20135S910%20378%201000%20210M0%20310C200%20160%20210%20340%20360%20230S590%2040%20690%20150\'/%3e%3c/g%3e%3c/svg%3e")';


function ensureCss(href) {
  if (document.querySelector('link[href="' + href + '"]')) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}
BASE_CSS.forEach(ensureCss);

function ensureStyles() {
  if (document.getElementById("mq-role-view-styles")) return;
  const style = document.createElement("style");
  style.id = "mq-role-view-styles";
  style.textContent = [
    "#mq-role-view{position:fixed;inset:0;z-index:2147483000;display:none;overflow-y:auto;overflow-x:hidden;background:var(--mq-fondo,#f7f3fc)}",
    "#mq-role-view .mq-app{min-height:100vh}",
    /* Banner decorativo: se dibuja DETRÁS del encabezado (título) de cada
       sección, con el mismo patrón floral lavanda que usan las pantallas de
       estudiante, familia, preceptor y docente (igual al encabezado "Mi
       agenda personal"). */
    "#mq-role-view .mq-cabecera-floral{position:relative;border:1px solid var(--mq-borde,#e9d5ff);border-radius:20px;background-color:var(--mq-bienvenida,#ede9fe);background-image:" +
      FLORAL +
      ";background-repeat:no-repeat;background-size:cover;background-position:center right;padding:clamp(20px,3vw,30px);margin-bottom:22px;box-shadow:0 14px 32px rgba(76,29,149,.08)}",
    /* Inicio de los paneles por rol: mismo orden que la pantalla de Inicio del
       estudiante (bienvenida con reloj, indicadores, paneles y accesos). */
    "#mq-role-view .mq-role-home{display:grid;grid-template-columns:minmax(0,1fr);align-content:start}",
    "#mq-role-view .mq-role-home > .mq-bienvenida{margin-bottom:26px}",
    /* Indicadores del inicio: filas simples dentro de la tarjeta. */
    "#mq-role-view .mq-role-home-metricas{display:grid;gap:0;margin:0;padding:0;list-style:none}",
    "#mq-role-view .mq-role-home-metricas li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:center;padding:14px 0;border-top:1px solid var(--mq-borde,#e9d5ff)}",
    "#mq-role-view .mq-role-home-metricas li:first-child{border-top:0}",
    "#mq-role-view .mq-role-home-metrica-label{color:var(--mq-suave,#6b21a8);font-size:13px}",
    "#mq-role-view .mq-role-home-metrica-value{color:var(--mq-tinta,#4c1d95);font-size:21px;font-weight:700;font-variant-numeric:tabular-nums}",
    "#mq-role-view .mq-role-home-metrica-note{grid-column:1 / -1;color:#8b7bb0;font-size:11px;margin-top:2px}",
    /* Formularios en línea (Cursos y orientaciones): la etiqueta con select
       acompaña a los input con el mismo lenguaje visual del maquetado. */
    "#mq-role-view .mq-role-inline-form label{display:grid;gap:6px;color:#6b21a8;font-size:12px;font-weight:700}",
    "#mq-role-view .mq-role-inline-form select{width:100%;min-width:0;padding:10px 12px;border:1px solid #d8b4fe;border-radius:9px;background:#fff;color:#4c1d95;font:inherit;font-size:13px}",
    /* Resumen de "Mi agenda personal": números y etiquetas alineados en
       tarjetas prolijas (antes los ceros serif gigantes se veían sueltos). */
    "#mq-role-view .mq-personal-resumen{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;padding:16px 0;border-bottom:1px solid var(--mq-borde,#e9d5ff)}",
    "#mq-role-view .mq-personal-resumen > span{display:flex;align-items:baseline;gap:8px;padding:14px 16px;border:1px solid var(--mq-borde,#e9d5ff);border-radius:14px;background:var(--mq-superficie,#fffdff);color:var(--mq-suave,#6b21a8);font-size:12px}",
    "#mq-role-view .mq-personal-resumen strong{font-family:var(--mq-display,Georgia,serif);font-size:20px;line-height:1;color:var(--mq-acento,#9d4edd);margin:0}",
  ].join("");
  document.head.appendChild(style);
}

let container = null;
let reactRoot = null;

function ensureContainer() {
  if (container && container.isConnected) return container;
  container = document.getElementById("mq-role-view");
  if (!container) {
    container = document.createElement("div");
    container.id = "mq-role-view";
    document.body.appendChild(container);
  }
  return container;
}

function RoleShell({ role }) {
  const meta = ROLE_META[role] || {};
  return React.createElement(
    "div",
    { className: "mq-app mq-app--role" },
    React.createElement(Header, {
      nombre: meta.nombre || "Dirección",
      rol: role,
      familia: false,
      onPerfil: function () {},
      onComunicados: function () {},
    }),
    React.createElement(RoleDashboard, { role, key: role }),
    React.createElement(
      "footer",
      { className: "mq-footer" },
      React.createElement("span", null, "Santa Rosa de la Merced"),
      null,
      React.createElement("span", null, "Vista de diseño · Datos de ejemplo")
    )
  );
}

function showRolePanel(role) {
  if (!ROLE_META[role]) {
    hideRolePanel();
    return;
  }
  const node = ensureContainer();
  node.style.display = "block";
  node.scrollTop = 0;
  if (!reactRoot) reactRoot = ReactDOM.createRoot(node);
  reactRoot.render(React.createElement(RoleShell, { role }));
}

function hideRolePanel() {
  if (container) {
    container.style.display = "none";
    if (reactRoot) reactRoot.render(null);
  }
}

function roleFromHash() {
  const match = /^#\/?rol\/(director|vicedirector|administrador)$/.exec(window.location.hash);
  return match ? match[1] : null;
}

function sync() {
  const role = roleFromHash();
  if (role) showRolePanel(role);
  else hideRolePanel();
}

window.__mqShowRolePanel = function (role) {
  if (roleFromHash() === role) {
    window.__mqHideRolePanel();
    return;
  }
  window.location.hash = "#/rol/" + role;
};

window.__mqHideRolePanel = function () {
  try {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  } catch (error) {
    window.location.hash = "";
  }
  hideRolePanel();
};

window.__mqRolePanelActive = function () {
  return roleFromHash();
};

window.addEventListener("hashchange", sync);

ensureStyles();
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", sync);
} else {
  sync();
}
