import { o as createLucideIcon } from "./x-YpqqD18N.js";

const ROLE_CHOICES = [
  { id: "estudiante", label: "Estudiante" },
  { id: "director", label: "Director" },
  { id: "vicedirector", label: "Vicedirector" },
  { id: "administrador", label: "Administrador" },
  { id: "preceptor", label: "Preceptor", href: "/maquetado/preceptores" },
  { id: "docente", label: "Docente", href: "/maquetado/profesores" },
  { id: "familia", label: "Familia", href: "/maquetado/familias" },
];

const ROLE_ICONS = {
  home: createLucideIcon("house", [
    ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "door" }],
    ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", key: "house" }],
  ]),
  messages: createLucideIcon("message-square", [
    ["path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z", key: "message" }],
  ]),
  people: createLucideIcon("users", [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "group" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "person" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "second-group" }],
    ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "second-person" }],
  ]),
  personal: createLucideIcon("user-round", [
    ["circle", { cx: "12", cy: "8", r: "5", key: "head" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "body" }],
  ]),
  reports: createLucideIcon("chart-no-axes-column-increasing", [
    ["path", { d: "M3 3v18h18", key: "axis" }],
    ["path", { d: "M18 17V9", key: "bar-one" }],
    ["path", { d: "M13 17V5", key: "bar-two" }],
    ["path", { d: "M8 17v-3", key: "bar-three" }],
  ]),
  calendar: createLucideIcon("calendar-days", [
    ["path", { d: "M8 2v4", key: "left-pin" }],
    ["path", { d: "M16 2v4", key: "right-pin" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "calendar" }],
    ["path", { d: "M3 10h18", key: "line" }],
    ["path", { d: "M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01", key: "days" }],
  ]),
  alerts: createLucideIcon("triangle-alert", [
    ["path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3", key: "alert" }],
    ["path", { d: "M12 9v4", key: "mark" }],
    ["path", { d: "M12 17h.01", key: "dot" }],
  ]),
  accounts: createLucideIcon("user-round-plus", [
    ["path", { d: "M18 21a8 8 0 0 0-16 0", key: "body" }],
    ["circle", { cx: "10", cy: "8", r: "5", key: "head" }],
    ["path", { d: "M19 8v6", key: "vertical" }],
    ["path", { d: "M22 11h-6", key: "horizontal" }],
  ]),
  school: createLucideIcon("school", [
    ["path", { d: "m22 10-10-5L2 10l10 5 10-5Z", key: "roof" }],
    ["path", { d: "M6 12v5c3.5 3 8.5 3 12 0v-5", key: "building" }],
    ["path", { d: "M22 10v6", key: "flag" }],
  ]),
  academic: createLucideIcon("clipboard-check", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", key: "clip" }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", key: "board" }],
    ["path", { d: "m9 14 2 2 4-4", key: "check" }],
  ]),
  settings: createLucideIcon("settings", [
    ["path", { d: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z", key: "center" }],
    ["path", { d: "m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.4.8l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.4-.8l-1.7.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.6l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.4-.8l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.4.8l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1 0 1.6Z", key: "gear" }],
  ]),
  citaciones: createLucideIcon("mail-warning", [
    ["path", { d: "M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5", key: "box" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "line" }],
    ["path", { d: "M20 14v4", key: "mark" }],
    ["path", { d: "M20 22v.01", key: "dot" }],
  ]),
  help: createLucideIcon("circle-question-mark", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "circle" }],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "question" }],
    ["path", { d: "M12 17h.01", key: "dot" }],
  ]),
  arrowRight: createLucideIcon("arrow-right", [
    ["path", { d: "M5 12h14", key: "line" }],
    ["path", { d: "m12 5 7 7-7 7", key: "arrow" }],
  ]),
  plus: createLucideIcon("plus", [
    ["path", { d: "M5 12h14", key: "horizontal" }],
    ["path", { d: "M12 5v14", key: "vertical" }],
  ]),
  search: createLucideIcon("search", [
    ["circle", { cx: "11", cy: "11", r: "8", key: "circle" }],
    ["path", { d: "m21 21-4.3-4.3", key: "line" }],
  ]),
  check: createLucideIcon("check", [
    ["path", { d: "M20 6 9 17l-5-5", key: "check" }],
  ]),
  pen: createLucideIcon("pencil", [
    ["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z", key: "pencil" }],
  ]),
  trash: createLucideIcon("trash-2", [
    ["path", { d: "M3 6h18", key: "line" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "bin" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "lid" }],
  ]),
  x: createLucideIcon("x", [
    ["path", { d: "M18 6 6 18", key: "one" }],
    ["path", { d: "m6 6 12 12", key: "two" }],
  ]),
};

const FEATURE_ICONS = {
  comunicados: ROLE_ICONS.messages,
  estudiantes: ROLE_ICONS.people,
  personal: ROLE_ICONS.personal,
  reportes: ROLE_ICONS.reports,
  calendario: ROLE_ICONS.calendar,
  alertas: ROLE_ICONS.alerts,
  personas: ROLE_ICONS.people,
  cuentas: ROLE_ICONS.accounts,
  estructura: ROLE_ICONS.school,
  "materias-horarios": ROLE_ICONS.calendar,
  academico: ROLE_ICONS.academic,
  configuracion: ROLE_ICONS.settings,
};

const DIRECTOR_FEATURES = [
  {
    id: "comunicados",
    category: "Comunidad",
    title: "Comunicados",
    description: "Consulta y gestiona comunicaciones para la comunidad educativa.",
    actions: ["Crear y enviar comunicados", "Revisar publicaciones institucionales"],
  },
  {
    id: "estudiantes",
    category: "Personas",
    title: "Estudiantes",
    description: "Accede al listado y seguimiento general de estudiantes.",
    actions: ["Consultar estudiantes", "Revisar asistencia y trayectoria"],
  },
  {
    id: "personal",
    category: "Personas",
    title: "Personal",
    description: "Consulta el equipo de trabajo de la institución.",
    actions: ["Ver docentes y preceptores", "Consultar personal de apoyo"],
  },
  {
    id: "reportes",
    category: "Seguimiento",
    title: "Reportes",
    description: "Revisa indicadores institucionales y reportes de seguimiento.",
    actions: ["Asistencia por curso", "Rendimiento académico general", "Estudiantes con alertas"],
  },
  {
    id: "calendario",
    category: "Organización",
    title: "Calendario",
    description: "Consulta eventos y fechas institucionales.",
    actions: ["Ver próximos eventos", "Revisar el calendario institucional"],
  },
  {
    id: "alertas",
    category: "Seguimiento",
    title: "Alertas",
    description: "Da seguimiento a situaciones que requieren atención.",
    actions: ["Consultar estudiantes con más de diez ausencias", "Revisar registros de asistencia"],
  },
  {
    id: "perfil",
    category: "Mi cuenta",
    title: "Mi perfil",
    description: "Consultá y actualizá los datos de tu cuenta institucional.",
    actions: ["Ver datos de la cuenta", "Revisar preferencias del portal"],
  },
];

const ROLE_DATA = {
  director: {
    label: "Director",
    heading: "Panel de Dirección",
    welcome: "Resumen institucional",
    description: "Accesos de gestión y seguimiento para la Dirección.",
    stats: ["Estudiantes activos", "Docentes en actividad", "Preceptores", "Asistencia de hoy"],
    features: DIRECTOR_FEATURES,
  },
  vicedirector: {
    label: "Vicedirector",
    heading: "Panel de Vicedirección",
    welcome: "Resumen institucional",
    description: "Accesos de gestión y seguimiento para la Vicedirección.",
    stats: ["Estudiantes activos", "Docentes en actividad", "Preceptores", "Asistencia de hoy"],
    features: DIRECTOR_FEATURES,
  },
  administrador: {
    label: "Administrador",
    heading: "Panel de Administración",
    welcome: "Gestión centralizada",
    description: "Accesos para administrar usuarios, estructura académica y operación institucional.",
    stats: ["Estudiantes", "Docentes activos", "Cursos activos", "Preceptores"],
    features: [
      {
        id: "personas",
        category: "Control de usuarios",
        title: "Personas",
        description: "Administra los perfiles de quienes forman parte de la institución.",
        actions: ["Consultar estudiantes", "Gestionar docentes y preceptores", "Ver personal y familias"],
      },
      {
        id: "cuentas",
        category: "Control de usuarios",
        title: "Cuentas y roles",
        description: "Gestiona el alta de usuarios y sus accesos al sistema.",
        actions: ["Agregar usuarios", "Crear cuentas", "Asignar roles institucionales"],
      },
      {
        id: "estructura",
        category: "Control institucional",
        title: "Cursos y orientaciones",
        description: "Organiza la estructura académica de la institución.",
        actions: ["Crear y consultar cursos", "Gestionar orientaciones"],
      },
      {
        id: "materias-horarios",
        category: "Control institucional",
        title: "Materias y horarios",
        description: "Administra las materias y la organización de horarios.",
        actions: ["Gestionar materias", "Consultar y organizar horarios"],
      },
      {
        id: "academico",
        category: "Gestión académica",
        title: "Asistencia y calificaciones",
        description: "Accede a las herramientas de seguimiento académico.",
        actions: ["Registrar asistencia", "Gestionar carga de notas", "Consultar asistencia del personal"],
      },
      {
        id: "comunicados",
        category: "Gestión y reportes",
        title: "Comunicados",
        description: "Prepara comunicaciones para estudiantes, familias y personal.",
        actions: ["Crear y enviar comunicados", "Consultar publicaciones institucionales"],
      },
      {
        id: "reportes",
        category: "Gestión y reportes",
        title: "Reportes y estadísticas",
        description: "Consulta indicadores generales para la gestión escolar.",
        actions: ["Revisar estadísticas", "Consultar reportes institucionales"],
      },
      {
        id: "calendario",
        category: "Gestión y reportes",
        title: "Calendario",
        description: "Organiza y consulta eventos institucionales.",
        actions: ["Ver próximos eventos", "Revisar fechas del calendario"],
      },
      {
        id: "configuracion",
        category: "Gestión del sistema",
        title: "Configuración",
        description: "Consulta las opciones generales de configuración del sistema.",
        actions: ["Revisar parámetros disponibles", "Consultar opciones institucionales"],
      },
      {
        id: "perfil",
        category: "Gestión del sistema",
        title: "Mi perfil",
        description: "Consultá y actualizá los datos de tu cuenta institucional.",
        actions: ["Ver datos de la cuenta", "Revisar preferencias del portal"],
      },
    ],
  },
};

function pad2(value) {
  return String(value).padStart(2, "0");
}

function dateKey(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function fechaCorta(key) {
  return new Date(`${key}T12:00:00`).toLocaleDateString("es-AR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function fechaLarga(date) {
  return date.toLocaleDateString("es-AR", { day: "numeric", month: "long" });
}

function fechaDeHoy() {
  const texto = new Date().toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function normalizar(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function fechaDeEsteMes(dia) {
  const ahora = new Date();
  return `${ahora.getFullYear()}-${pad2(ahora.getMonth() + 1)}-${pad2(dia)}`;
}

const SAMPLE_EVENTS = [
  { id: "evento-fisica", tipo: "trabajo", titulo: "Trabajo práctico", materia: "Física", fecha: fechaDeEsteMes(12) },
  { id: "evento-matematica", tipo: "examen", titulo: "Examen", materia: "Matemática", fecha: fechaDeEsteMes(16) },
  { id: "evento-reunion", tipo: "reunion", titulo: "Reunión de personal", materia: "Institucional", fecha: fechaDeEsteMes(20) },
];

const CARGO_LABELS = {
  preceptor: "Preceptor",
  docente: "Docente",
  vicedirector: "Vicedirector",
};

const SAMPLE_STAFF = [
  { id: "personal-1", nombre: "Lucía", apellido: "Fernández", dni: "31.204.556", cargo: "docente", detalle: "Matemática" },
  { id: "personal-2", nombre: "Martín", apellido: "Sosa", dni: "29.845.112", cargo: "docente", detalle: "Física" },
  { id: "personal-3", nombre: "Carolina", apellido: "Pérez", dni: "30.512.908", cargo: "preceptor", detalle: "Turno mañana" },
  { id: "personal-4", nombre: "Diego", apellido: "Ramírez", dni: "27.640.331", cargo: "preceptor", detalle: "Turno tarde" },
  { id: "personal-5", nombre: "María", apellido: "Gómez", dni: "26.118.774", cargo: "vicedirector", detalle: "Vicedirección" },
  { id: "personal-6", nombre: "Ana", apellido: "Martínez", dni: "32.907.415", cargo: "docente", detalle: "Literatura" },
  { id: "personal-7", nombre: "Julián", apellido: "Ibarra", dni: "28.334.602", cargo: "docente", detalle: "Historia" },
  { id: "personal-8", nombre: "Valeria", apellido: "Castro", dni: "33.512.087", cargo: "preceptor", detalle: "Turno vespertino" },
];

// Registros ficticios para probar los filtros hasta conectar la base de datos.
const SAMPLE_STUDENTS = [
  { id: "estudiante-demo-1", nombre: "Ana", apellido: "Ejemplo", dni: "00000001", curso: "1.º 1.ª" },
  { id: "estudiante-demo-2", nombre: "Lucía", apellido: "Muestra", dni: "00000002", curso: "2.º 2.ª" },
  { id: "estudiante-demo-3", nombre: "Sofía", apellido: "Prueba", dni: "00000003", curso: "4.º 2.ª" },
];

const AGENDA_STORAGE_KEY = "maquetado.agenda-personal.v1";

const AGENDA_TYPES = {
  anotacion: "Anotación",
  evaluacion: "Evaluación",
  entrega_trabajos: "Entrega de trabajos",
};

const AGENDA_COLORS = {
  rosa: "Rosa cremoso",
  malva: "Malva suave",
  durazno: "Durazno pastel",
};

function crearAgendaVacia() {
  return { version: 1, titulo: "Mi agenda personal", color: "rosa", entradas: [] };
}

function leerAgenda() {
  try {
    const raw = window.localStorage.getItem(AGENDA_STORAGE_KEY);
    if (!raw) return crearAgendaVacia();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.entradas)) {
      return crearAgendaVacia();
    }
    return {
      version: 1,
      titulo: typeof parsed.titulo === "string" && parsed.titulo.trim() ? parsed.titulo : "Mi agenda personal",
      color: AGENDA_COLORS[parsed.color] ? parsed.color : "rosa",
      entradas: parsed.entradas.filter((entrada) => (
        entrada
        && typeof entrada.id === "string"
        && typeof entrada.titulo === "string"
        && typeof entrada.fecha === "string"
        && AGENDA_TYPES[entrada.tipo]
      )),
    };
  } catch {
    return crearAgendaVacia();
  }
}

const FAQ_ROLE = [
  {
    q: "¿Cómo cambio de pantalla para ver otro rol?",
    a: ["Usá el selector ", { b: "Cambiar pantalla" }, " que está en la barra superior y elegí el perfil que quieras previsualizar. Podés volver al panel que estabas viendo en cualquier momento."],
  },
  {
    q: "¿Dónde consulto los comunicados y las novedades?",
    a: ["Entrá a ", { b: "Comunicados" }, " desde el menú lateral o desde el acceso directo del resumen. Ahí vas a encontrar las publicaciones dirigidas a la comunidad educativa."],
  },
  {
    q: "¿Cómo busco a una persona del equipo de trabajo?",
    a: ["Abrí ", { b: "Personal" }, " y usá el buscador por nombre, apellido o DNI. También podés filtrar por cargo para ver solo preceptores, docentes o vicedirectores."],
  },
  {
    q: "¿Quién puede crear eventos en el calendario?",
    a: ["Los equipos de ", { b: "Dirección, Vicedirección y Administración" }, " pueden crear eventos desde la sección Calendario. El resto de los roles solo consulta las fechas institucionales y su agenda personal."],
  },
];


export function createRoleScreens(React, { MonthCalendar }) {
  const h = React.createElement;
  const CLOCK_NUMBERS = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

  function RoleClock() {
    const [now, setNow] = React.useState(() => new Date());

    React.useEffect(() => {
      const interval = setInterval(() => setNow(new Date()), 1000);
      return () => clearInterval(interval);
    }, []);

    const minute = now.getMinutes() + now.getSeconds() / 60;

    return h("div", { className: "mq-reloj mq-role-clock" }, [
      h("div", { className: "mq-reloj-esfera", "aria-hidden": "true", key: "face" }, [
        ...CLOCK_NUMBERS.map((number, index) => h("span", {
          className: "mq-reloj-numero",
          style: { "--angulo": `${index * 30}deg` },
          key: number,
        }, number)),
        h("span", {
          className: "mq-manecilla mq-manecilla-hora",
          style: { transform: `rotate(${now.getHours() * 30 + minute / 2}deg)` },
          key: "hour",
        }),
        h("span", {
          className: "mq-manecilla mq-manecilla-minuto",
          style: { transform: `rotate(${minute * 6}deg)` },
          key: "minute",
        }),
        h("span", { className: "mq-reloj-centro", key: "center" }),
      ]),
      h("time", {
        dateTime: now.toISOString(),
        key: "time",
      }, now.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })),
    ]);
  }

  function CalendarAgenda({ eventos, seleccionada, onSelect }) {
    const hoyKey = dateKey(new Date());
    const proximos = eventos
      .filter((evento) => evento.fecha >= hoyKey)
      .sort((a, b) => a.fecha.localeCompare(b.fecha));
    const delDia = eventos.filter((evento) => evento.fecha === dateKey(seleccionada));

    return h("aside", { className: "mq-agenda" }, [
      h("h2", { key: "title" }, [
        h(ROLE_ICONS.calendar, { size: 22, "aria-hidden": "true", key: "icon" }),
        "Próximos eventos",
      ]),
      proximos.length
        ? h("ul", { key: "list" }, proximos.map((evento) => h("li", { key: evento.id }, h("button", {
            type: "button",
            className: `mq-agenda-evento mq-evento-${evento.tipo}`,
            onClick: () => onSelect(new Date(`${evento.fecha}T12:00:00`)),
          }, [
            h("span", { className: "mq-punto", "aria-hidden": "true", key: "dot" }),
            h("span", { key: "info" }, [
              h("strong", { key: "titulo" }, evento.titulo),
              h("span", { key: "materia" }, evento.materia),
              h("time", { dateTime: evento.fecha, key: "fecha" }, fechaCorta(evento.fecha)),
            ]),
          ]))))
        : h("p", { key: "empty" }, "No hay próximos eventos en este mes."),
      h("section", { className: "mq-agenda-detalle", "aria-live": "polite", key: "detail" }, [
        h("h3", { key: "day" }, fechaLarga(seleccionada)),
        delDia.length
          ? delDia.map((evento) => h("p", { key: evento.id }, [
              h("strong", { key: "titulo" }, evento.titulo),
              h("br", { key: "br" }),
              evento.materia,
            ]))
          : h("p", { key: "empty" }, "Sin eventos para este día."),
      ]),
    ]);
  }

  function PersonalAgenda({ role, onVolver, fechaInicial }) {
    const [agenda, setAgenda] = React.useState(leerAgenda);
    const [fecha, setFecha] = React.useState(() => (fechaInicial ? new Date(`${fechaInicial}T12:00:00`) : new Date()));
    const [mes, setMes] = React.useState(() => {
      const base = fechaInicial ? new Date(`${fechaInicial}T12:00:00`) : new Date();
      return new Date(base.getFullYear(), base.getMonth(), 1);
    });
    const [entrada, setEntrada] = React.useState(null);
    const [filtroTipo, setFiltroTipo] = React.useState("todos");
    const [busqueda, setBusqueda] = React.useState("");
    const [borrarId, setBorrarId] = React.useState(null);
    const [feedback, setFeedback] = React.useState("");
    const [tituloDraft, setTituloDraft] = React.useState(agenda.titulo);
    const [colorDraft, setColorDraft] = React.useState(agenda.color);

    React.useEffect(() => {
      try {
        window.localStorage.setItem(AGENDA_STORAGE_KEY, JSON.stringify(agenda));
      } catch {
        setFeedback("No se pudo guardar en este navegador.");
      }
    }, [agenda]);

    function guardar(datos, mensaje) {
      setAgenda(datos);
      setFeedback(mensaje);
    }

    function irAFecha(valor) {
      setFecha(valor);
      setMes(new Date(valor.getFullYear(), valor.getMonth(), 1));
    }

    function nuevaEntrada() {
      setEntrada({
        id: (window.crypto && window.crypto.randomUUID) ? window.crypto.randomUUID() : `entrada-${Date.now()}`,
        titulo: "",
        fecha: dateKey(fecha),
        tipo: "anotacion",
        materia: "",
        detalle: "",
        completado: false,
      });
      setFeedback("");
    }

    function editarEntrada(item) {
      setEntrada({ ...item });
      const valor = new Date(`${item.fecha}T12:00:00`);
      setFecha(valor);
      setMes(new Date(valor.getFullYear(), valor.getMonth(), 1));
      setFeedback("");
    }

    function guardarEntrada(event) {
      event.preventDefault();
      if (!entrada) return;
      const datos = {
        ...entrada,
        titulo: entrada.titulo.trim(),
        materia: entrada.materia.trim(),
        detalle: entrada.detalle.trim(),
      };
      if (!datos.titulo || !datos.fecha) {
        setFeedback("Revisá el título y la fecha.");
        return;
      }
      if (datos.fecha < dateKey(new Date())) {
        setFeedback("No se pueden crear entradas en fechas pasadas.");
        return;
      }
      const existe = agenda.entradas.some((item) => item.id === datos.id);
      const entradas = existe
        ? agenda.entradas.map((item) => (item.id === datos.id ? datos : item))
        : [...agenda.entradas, datos];
      guardar({ ...agenda, entradas }, existe ? "Entrada actualizada." : "Entrada guardada en este navegador.");
      irAFecha(new Date(`${datos.fecha}T12:00:00`));
      setEntrada(null);
    }

    function alternarCompletada(item) {
      const entradas = agenda.entradas.map((actual) => (
        actual.id === item.id ? { ...actual, completado: !actual.completado } : actual
      ));
      guardar({ ...agenda, entradas }, item.completado ? "Entrada marcada como pendiente." : "Entrada completada.");
    }

    function eliminarEntrada(id) {
      guardar({ ...agenda, entradas: agenda.entradas.filter((item) => item.id !== id) }, "Entrada eliminada.");
      setBorrarId(null);
    }

    const consulta = normalizar(busqueda);
    const filtradas = agenda.entradas
      .filter((item) => (filtroTipo === "todos" || item.tipo === filtroTipo)
        && normalizar(`${item.titulo} ${item.materia} ${item.detalle}`).includes(consulta))
      .sort((a, b) => b.fecha.localeCompare(a.fecha) || a.titulo.localeCompare(b.titulo, "es"));
    const delDia = filtradas.filter((item) => item.fecha === dateKey(fecha));
    const eventosCalendario = filtradas.map((item) => ({ ...item }));

    function renderEntrada(item) {
      return h("article", {
        className: `mq-personal-entrada mq-personal-${item.tipo}${item.completado ? " mq-personal-completada" : ""}`,
        key: item.id,
      }, [
        h("div", { className: "mq-personal-entrada-meta", key: "meta" }, [
          h("span", { key: "tipo" }, AGENDA_TYPES[item.tipo]),
          h("time", {
            dateTime: item.fecha,
            key: "fecha",
          }, new Date(`${item.fecha}T12:00:00`).toLocaleDateString("es-AR", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })),
          item.completado && h("span", { key: "done" }, "Completada"),
        ]),
        h("div", { className: "mq-personal-entrada-titulo", key: "title" }, [
          h("h3", { key: "h" }, item.titulo),
        ]),
        item.materia && h("p", { className: "mq-personal-materia", key: "materia" }, item.materia),
        item.detalle && h("p", { className: "mq-personal-detalle", key: "detalle" }, item.detalle),
        borrarId === item.id
          ? h("div", { className: "mq-personal-confirmacion", key: "confirm" }, [
              h("p", { key: "p" }, "¿Eliminar esta entrada?"),
              h("button", { key: "ok", onClick: () => eliminarEntrada(item.id) }, "Confirmar eliminación"),
              h("button", { key: "cancel", onClick: () => setBorrarId(null) }, "Cancelar"),
            ])
          : h("div", { className: "mq-personal-entrada-acciones", key: "actions" }, [
              h("button", {
                key: "completar",
                "aria-label": `${item.completado ? "Marcar pendiente" : "Completar"}: ${item.titulo}`,
                onClick: () => alternarCompletada(item),
              }, [
                h(ROLE_ICONS.check, { size: 14, key: "icon" }),
                item.completado ? "Reabrir" : "Completar",
              ]),
              h("button", {
                key: "editar",
                "aria-label": `Editar: ${item.titulo}`,
                onClick: () => editarEntrada(item),
              }, [
                h(ROLE_ICONS.pen, { size: 13, key: "icon" }),
                "Editar",
              ]),
              h("button", {
                key: "eliminar",
                "aria-label": `Eliminar: ${item.titulo}`,
                onClick: () => setBorrarId(item.id),
              }, [
                h(ROLE_ICONS.trash, { size: 13, key: "icon" }),
                "Eliminar",
              ]),
            ]),
      ]);
    }

    const panelDia = entrada
      ? h("form", { className: "mq-personal-formulario", onSubmit: guardarEntrada, key: "form" }, [
          h("div", { className: "mq-personal-form-cabecera", key: "head" }, [
            h("h2", { key: "title" }, agenda.entradas.some((item) => item.id === entrada.id) ? "Editar entrada" : "Nueva entrada"),
            h("button", {
              type: "button",
              "aria-label": "Cerrar formulario",
              key: "close",
              onClick: () => setEntrada(null),
            }, h(ROLE_ICONS.x, { size: 19 })),
          ]),
          h("label", { key: "titulo" }, [
            "Título",
            h("input", {
              autoFocus: true,
              value: entrada.titulo,
              maxLength: 100,
              required: true,
              onChange: (event) => setEntrada((prev) => ({ ...prev, titulo: event.target.value })),
            }),
          ]),
          h("div", { className: "mq-personal-campos", key: "campos" }, [
            h("label", { key: "tipo" }, [
              "Tipo",
              h("select", {
                "aria-label": "Tipo de nueva entrada",
                value: entrada.tipo,
                onChange: (event) => setEntrada((prev) => ({ ...prev, tipo: event.target.value })),
              }, Object.entries(AGENDA_TYPES).map(([value, label]) => h("option", { value, key: value }, label))),
            ]),
            h("label", { key: "fecha" }, [
              "Fecha",
              h("input", {
                type: "date",
                min: dateKey(new Date()),
                value: entrada.fecha,
                required: true,
                onChange: (event) => setEntrada((prev) => ({ ...prev, fecha: event.target.value })),
              }),
            ]),
          ]),
          h("label", { key: "materia" }, [
            "Materia (opcional)",
            h("input", {
              value: entrada.materia,
              maxLength: 80,
              onChange: (event) => setEntrada((prev) => ({ ...prev, materia: event.target.value })),
            }),
          ]),
          h("label", { key: "detalle" }, [
            "Mis anotaciones",
            h("textarea", {
              rows: 4,
              value: entrada.detalle,
              maxLength: 4000,
              onChange: (event) => setEntrada((prev) => ({ ...prev, detalle: event.target.value })),
            }),
          ]),
          h("div", { className: "mq-personal-form-acciones", key: "acciones" }, [
            h("button", { type: "submit", className: "mq-personal-primario", key: "save" }, "Guardar entrada"),
            h("button", { type: "button", className: "mq-enlace", key: "cancel", onClick: () => setEntrada(null) }, "Cancelar"),
          ]),
        ])
      : h(React.Fragment, { key: "day" }, [
          h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Mi día"),
          h("h2", { key: "title" }, fecha.toLocaleDateString("es-AR", { day: "numeric", month: "long" })),
          delDia.length
            ? delDia.map(renderEntrada)
            : h("div", { className: "mq-personal-vacio", key: "empty" }, [
                h(ROLE_ICONS.calendar, { size: 28, strokeWidth: 1.2, key: "icon" }),
                h("p", { key: "text" }, agenda.entradas.length
                  ? "No hay entradas para este día con los filtros actuales."
                  : "Tu agenda empieza con una idea. Agregá una anotación o tu próxima evaluación."),
              ]),
          h("button", { className: "mq-enlace", key: "add", onClick: nuevaEntrada }, [
            h(ROLE_ICONS.plus, { size: 15, key: "icon" }),
            "Agregar para este día",
          ]),
        ]);

    return h("section", {
      className: `mq-personal mq-personal-color-${agenda.color}`,
      "aria-labelledby": "mq-personal-titulo",
      key: `agenda-${role}`,
    }, [
      h("header", { className: "mq-personal-cabecera mq-floral", key: "header" }, [
        h("div", { key: "copy" }, [
          h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Mi espacio personal"),
          h("h1", { id: "mq-personal-titulo", key: "title" }, agenda.titulo),
          h("p", { key: "desc" }, "Anotaciones, evaluaciones y entregas a tu manera."),
          h("span", { key: "note" }, "Guardado en este navegador · Independiente del calendario institucional"),
        ]),
        h("div", { className: "mq-personal-cabecera-acciones", key: "actions" }, [
          h("button", {
            className: "mq-personal-primario",
            key: "nueva",
            onClick: nuevaEntrada,
          }, [
            h(ROLE_ICONS.plus, { size: 17, key: "icon" }),
            "Nueva entrada",
          ]),
          h("button", { className: "mq-enlace", key: "volver", onClick: onVolver }, "← Volver al resumen"),
        ]),
      ]),
      h("details", { className: "mq-personal-preferencias", key: "prefs" }, [
        h("summary", { key: "summary" }, "Personalizar mi agenda"),
        h("form", {
          key: "form",
          onSubmit: (event) => {
            event.preventDefault();
            if (!tituloDraft.trim()) return;
            guardar({ ...agenda, titulo: tituloDraft.trim(), color: colorDraft }, "Preferencias guardadas.");
          },
        }, [
          h("label", { key: "titulo" }, [
            "Nombre de mi agenda",
            h("input", {
              value: tituloDraft,
              maxLength: 60,
              required: true,
              onChange: (event) => setTituloDraft(event.target.value),
            }),
          ]),
          h("label", { key: "color" }, [
            "Color de mi agenda",
            h("select", {
              value: colorDraft,
              onChange: (event) => setColorDraft(event.target.value),
            }, Object.entries(AGENDA_COLORS).map(([value, label]) => h("option", { value, key: value }, label))),
          ]),
          h("button", { type: "submit", className: "mq-personal-primario", key: "save" }, "Guardar preferencias"),
        ]),
      ]),
      h("div", { className: "mq-personal-resumen", key: "summary" }, [
        h("span", { key: "total" }, [h("strong", { key: "n" }, agenda.entradas.length), " entradas personales"]),
        h("span", { key: "eval" }, [
          h("strong", { key: "n" }, agenda.entradas.filter((item) => item.tipo === "evaluacion" && !item.completado).length),
          " evaluaciones pendientes",
        ]),
        h("span", { key: "entrega" }, [
          h("strong", { key: "n" }, agenda.entradas.filter((item) => item.tipo === "entrega_trabajos").length),
          " entregas de trabajos",
        ]),
      ]),
      h("div", { className: "mq-personal-filtros", key: "filters" }, [
        h("label", { key: "search" }, [
          h("span", { key: "label" }, "Buscar en mi registro"),
          h("span", { className: "mq-personal-buscar", key: "wrap" }, [
            h(ROLE_ICONS.search, { size: 16, key: "icon" }),
            h("input", {
              type: "search",
              placeholder: "Título, materia o anotación",
              value: busqueda,
              onChange: (event) => setBusqueda(event.target.value),
            }),
          ]),
        ]),
        h("label", { key: "type" }, [
          "Tipo de entrada",
          h("select", {
            value: filtroTipo,
            onChange: (event) => setFiltroTipo(event.target.value),
          }, [
            h("option", { value: "todos", key: "todos" }, "Todas las entradas"),
            ...Object.entries(AGENDA_TYPES).map(([value, label]) => h("option", { value, key: value }, label)),
          ]),
        ]),
        h("button", { className: "mq-enlace", key: "today", onClick: () => irAFecha(new Date()) }, "Ir a hoy"),
      ]),
      h("p", { className: "mq-personal-feedback", role: "status", key: "feedback" }, feedback),
      h("div", { className: "mq-personal-distribucion", key: "distribution" }, [
        h("div", { key: "calendar" }, [
          h(MonthCalendar, {
            key: "month",
            mes,
            onMesChange: setMes,
            seleccionada: fecha,
            onSelect: irAFecha,
            eventos: eventosCalendario,
          }),
          h("div", { className: "mq-personal-leyenda", key: "legend" },
            Object.entries(AGENDA_TYPES).map(([value, label]) => h("span", {
              className: `mq-personal-${value}`,
              key: value,
            }, [h("i", { key: "dot" }), label]))),
        ]),
        h("aside", { className: "mq-personal-dia", key: "day" }, panelDia),
      ]),
      h("section", { className: "mq-personal-historial", key: "history" }, [
        h("div", { className: "mq-personal-historial-cabecera", key: "head" }, [
          h("div", { key: "copy" }, [
            h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Mi recorrido"),
            h("h2", { key: "title" }, "Registro personal"),
          ]),
          h("span", { key: "count" }, `${filtradas.length} entradas`),
        ]),
        filtradas.length
          ? h("div", { className: "mq-personal-listado", key: "list" }, filtradas.map(renderEntrada))
          : h("p", { className: "mq-vacio", key: "empty" }, agenda.entradas.length
              ? "No hay entradas que coincidan con tu búsqueda."
              : "Todavía no guardaste entradas personales."),
      ]),
    ]);
  }

  function RoleSwitcher({ role, onSelect }) {
    const [open, setOpen] = React.useState(false);
    const current = ROLE_CHOICES.find((choice) => choice.id === role) || ROLE_CHOICES[0];

    return h("div", {
      className: "mq-role-switcher",
      onKeyDown: (event) => {
        if (event.key === "Escape") setOpen(false);
      },
                }, [
                  h("button", {
        key: "trigger",
        type: "button",
        className: "mq-role-switcher-trigger",
        "aria-label": `Cambiar pantalla. Actual: ${current.label}`,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        onClick: () => setOpen((value) => !value),
      }, [
        h("span", { className: "mq-role-switcher-title", key: "title" }, "Cambiar pantalla"),
        h("span", { className: "mq-role-switcher-current", key: "current" }, current.label),
        h("span", { className: "mq-role-switcher-chevron", "aria-hidden": "true", key: "chevron" }, open ? "−" : "+"),
      ]),
      open && h("div", {
        key: "menu",
        className: "mq-role-switcher-menu",
        role: "menu",
        "aria-label": "Seleccionar pantalla de demostración",
      }, [
        h("p", { className: "mq-role-switcher-hint", key: "hint" }, "Vistas sin iniciar sesión"),
        ...ROLE_CHOICES.map((choice) => h("button", {
          key: choice.id,
          type: "button",
          role: "menuitem",
          className: `mq-role-switcher-option${choice.id === role ? " is-active" : ""}`,
          "aria-current": choice.id === role ? "page" : undefined,
          onClick: () => {
            if (choice.href) {
              window.location.assign(choice.href);
              return;
            }
            onSelect(choice.id);
            setOpen(false);
          },
        }, [
          h("span", { key: "label" }, choice.label),
          choice.id === role && h("span", { className: "mq-role-switcher-check", "aria-hidden": "true", key: "check" }, "✓"),
        ])),
      ]),
    ]);
  }

  function RoleDashboard({ role }) {
    const [selectedId, setSelectedId] = React.useState(null);
    const [month, setMonth] = React.useState(() => {
      const now = new Date();
      return new Date(now.getFullYear(), now.getMonth(), 1);
    });
    const [selectedDate, setSelectedDate] = React.useState(() => new Date());
    const [events, setEvents] = React.useState(() => SAMPLE_EVENTS.map((evento) => ({ ...evento })));
    const [eventFormOpen, setEventFormOpen] = React.useState(false);
    const [eventDraft, setEventDraft] = React.useState(() => ({
      titulo: "",
      fecha: dateKey(new Date()),
      tipo: "trabajo",
      materia: "",
    }));
    const [eventMessage, setEventMessage] = React.useState("");
    const [staffQuery, setStaffQuery] = React.useState("");
    const [staffCargo, setStaffCargo] = React.useState("todos");
    const [studentFilters, setStudentFilters] = React.useState({ nombre: "", apellido: "", dni: "" });
    const [agendaFecha, setAgendaFecha] = React.useState(() => dateKey(new Date()));
    const [faqOpen, setFaqOpen] = React.useState(-1);
    const [comunicados, setComunicados] = React.useState([
      { id: "com-1", titulo: "Inicio del ciclo lectivo", cuerpo: "Información institucional para toda la comunidad educativa.", destinatarios: "Toda la comunidad" },
      { id: "com-2", titulo: "Reunión de equipos", cuerpo: "La próxima reunión de equipos se realizará en la institución.", destinatarios: "Personal institucional" },
    ]);
    const [comunicadoForm, setComunicadoForm] = React.useState({ titulo: "", cuerpo: "", destinatarios: "Toda la comunidad" });
    const [mostrarComunicadoForm, setMostrarComunicadoForm] = React.useState(false);
    const [cursos, setCursos] = React.useState([
      { id: "curso-1", nombre: "1.º 1.ª", orientacion: "Ciclo básico", turno: "Mañana" },
      { id: "curso-2", nombre: "2.º 2.ª", orientacion: "Ciclo básico", turno: "Mañana" },
      { id: "curso-3", nombre: "6.º 5.ª", orientacion: "Ciencias sociales", turno: "Tarde" },
    ]);
    const [orientaciones, setOrientaciones] = React.useState([
      "Ciclo básico",
      "Ciencias sociales",
      "Economía",
      "Artes visuales",
    ]);
    const [nuevaOrientacion, setNuevaOrientacion] = React.useState("");
    const [cursoOrientacion, setCursoOrientacion] = React.useState("Ciclo básico");
    const [orientacionFiltro, setOrientacionFiltro] = React.useState("todas");
    const [materias, setMaterias] = React.useState(["Matemática", "Literatura", "Historia", "Física"]);
    const [cuentas, setCuentas] = React.useState([
      { id: "cuenta-1", nombre: "Administrador institucional", email: "Sin cargar", rol: "Administrador" },
      { id: "cuenta-2", nombre: "Equipo de Dirección", email: "Sin cargar", rol: "Director" },
    ]);
    const [nuevoCurso, setNuevoCurso] = React.useState("");
    const [nuevaMateria, setNuevaMateria] = React.useState("");
    const [nuevoNombreCuenta, setNuevoNombreCuenta] = React.useState("");
    const canCreateEvents = role === "director" || role === "vicedirector" || role === "administrador";
    const data = ROLE_DATA[role];
    if (!data) return null;

    const selectedFeature = data.features.find((feature) => feature.id === selectedId)
      || (selectedId === "ayuda" ? {
        id: "ayuda",
        category: "Navegación",
        title: "Ayuda",
        description: "Usá el menú lateral para acceder a las herramientas disponibles para este rol.",
        actions: ["Elegí una función del menú para consultar sus opciones", "Volvé a Inicio para ver el resumen institucional"],
      } : null);
    const navItems = [
      { id: "inicio", title: "Inicio", Icon: ROLE_ICONS.home },
      { id: "mi-agenda", title: "Mi agenda", Icon: ROLE_ICONS.calendar },
      ...data.features.map((feature) => ({
        id: feature.id,
        title: feature.title,
        Icon: FEATURE_ICONS[feature.id] || ROLE_ICONS.academic,
      })),
      ...(canCreateEvents ? [{ id: "citaciones", title: "Citaciones", Icon: ROLE_ICONS.citaciones }] : []),
    ];

    function renderEventForm() {
      const hoy = dateKey(new Date());

      function actualizar(campo, valor) {
        setEventDraft((prev) => ({ ...prev, [campo]: valor }));
        setEventMessage("");
      }

      return h("form", {
        className: "mq-role-event-form",
        key: "event-form",
        onSubmit: (event) => {
          event.preventDefault();
          const titulo = eventDraft.titulo.trim();
          if (!titulo || !eventDraft.fecha) {
            setEventMessage("Completá el título y la fecha del evento.");
            return;
          }
          if (eventDraft.fecha < hoy) {
            setEventMessage("No se pueden crear eventos en fechas pasadas.");
            return;
          }
          const nuevoEvento = {
            id: `evento-${Date.now()}`,
            tipo: eventDraft.tipo,
            titulo,
            materia: eventDraft.materia.trim() || "Institucional",
            fecha: eventDraft.fecha,
          };
          setEvents((prev) => [...prev, nuevoEvento]);
          setSelectedDate(new Date(`${nuevoEvento.fecha}T12:00:00`));
          setMonth(new Date(`${nuevoEvento.fecha}T12:00:00`));
          setEventDraft({ titulo: "", fecha: hoy, tipo: "trabajo", materia: "" });
          setEventMessage(`Evento "${titulo}" creado.`);
          setEventFormOpen(false);
        },
      }, [
        h("label", { key: "titulo" }, [
          "Título del evento",
          h("input", {
            type: "text",
            value: eventDraft.titulo,
            maxLength: 60,
            required: true,
            placeholder: "Ej.: Reunión de padres",
            onChange: (event) => actualizar("titulo", event.target.value),
          }),
        ]),
        h("label", { key: "fecha" }, [
          "Fecha",
          h("input", {
            type: "date",
            value: eventDraft.fecha,
            min: hoy,
            required: true,
            onChange: (event) => actualizar("fecha", event.target.value),
          }),
        ]),
        h("label", { key: "tipo" }, [
          "Tipo",
          h("select", {
            value: eventDraft.tipo,
            onChange: (event) => actualizar("tipo", event.target.value),
          }, [
            h("option", { value: "trabajo", key: "trabajo" }, "Trabajo práctico"),
            h("option", { value: "examen", key: "examen" }, "Examen"),
            h("option", { value: "reunion", key: "reunion" }, "Reunión"),
          ]),
        ]),
        h("label", { key: "materia" }, [
          "Área o materia",
          h("input", {
            type: "text",
            value: eventDraft.materia,
            maxLength: 60,
            placeholder: "Ej.: Matemática",
            onChange: (event) => actualizar("materia", event.target.value),
          }),
        ]),
        h("div", { className: "mq-role-event-form-acciones", key: "acciones" }, [
          h("button", { type: "submit", className: "mq-role-event-save", key: "save" }, "Guardar evento"),
          h("button", {
            type: "button",
            className: "mq-enlace",
            key: "cancel",
            onClick: () => {
              setEventFormOpen(false);
              setEventMessage("");
            },
          }, "Cancelar"),
        ]),
        eventMessage && h("p", { className: "mq-role-event-message", role: "status", key: "message" }, eventMessage),
      ]);
    }

    function renderCalendar({ conAgenda = false, compacto = false } = {}) {
      const leyenda = h("div", { className: "mq-leyenda", key: "leyenda" }, [
        h("span", { key: "trabajo" }, [
          h("i", { className: "mq-punto mq-evento-trabajo", key: "punto" }),
          "Trabajo práctico",
        ]),
        h("span", { key: "examen" }, [
          h("i", { className: "mq-punto mq-evento-examen", key: "punto" }),
          "Examen",
        ]),
        h("span", { key: "reunion" }, [
          h("i", { className: "mq-punto mq-evento-reunion", key: "punto" }),
          "Reunión",
        ]),
        h("span", { key: "hoy" }, [
          h(ROLE_ICONS.calendar, { size: 16, "aria-hidden": "true", key: "icono" }),
          "Fecha actual",
        ]),
      ]);

      return h("section", {
        className: `mq-tarjeta mq-agenda-mes mq-role-calendar ${conAgenda ? "mq-role-calendar--full" : "mq-role-calendar--home"}`,
        "aria-labelledby": "mq-role-calendar-title",
        key: conAgenda ? "calendar-full" : "calendar-home",
      }, [
        h("div", { className: "mq-tarjeta-cabecera mq-role-calendar-head", key: "heading" }, [
          h("div", { key: "title" }, [
            h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Para organizarte"),
            h("h2", { id: "mq-role-calendar-title", key: "heading" }, [
              h(ROLE_ICONS.calendar, { size: 18, strokeWidth: 1.4, "aria-hidden": "true", key: "icon" }),
              "Tu calendario",
            ]),
          ]),
          conAgenda && canCreateEvents && h("button", {
            type: "button",
            className: "mq-role-calendar-crear",
            key: "crear",
            "aria-expanded": eventFormOpen,
            onClick: () => {
              setEventFormOpen((value) => !value);
              setEventMessage("");
            },
          }, [
            h(ROLE_ICONS.calendar, { size: 15, "aria-hidden": "true", key: "icon" }),
            eventFormOpen ? "Cerrar formulario" : "Crear evento",
          ]),
        ]),
        conAgenda && canCreateEvents && eventFormOpen && renderEventForm(),
        h("div", {
          className: `mq-vista-calendario${conAgenda ? "" : " mq-vista-calendario--sin-agenda"}`,
          key: "vista",
        }, [
          h("div", { key: "calendario" }, [
            h(MonthCalendar, {
              key: "calendar",
              compacto,
              mes: month,
              onMesChange: setMonth,
              seleccionada: selectedDate,
              onSelect: (valor) => {
                setSelectedDate(valor);
                if (!conAgenda) {
                  setAgendaFecha(dateKey(valor));
                  setSelectedId("mi-agenda");
                }
              },
              eventos: events,
            }),
            leyenda,
          ]),
          conAgenda
            ? h(CalendarAgenda, {
                key: "agenda",
                eventos: events,
                seleccionada: selectedDate,
                onSelect: setSelectedDate,
              })
            : null,
        ]),
        !conAgenda && h("button", {
          type: "button",
          className: "mq-role-calendar-agenda",
          key: "agenda-link",
          onClick: () => {
            setAgendaFecha(dateKey(selectedDate));
            setSelectedId("mi-agenda");
          },
        }, [
          "Abrir mi agenda ",
          h(ROLE_ICONS.arrowRight, { size: 14, "aria-hidden": "true", key: "icon" }),
        ]),
      ]);
    }

    function renderQuickAccess() {
      const atajos = [
        { id: "comunicados", title: "Comunicados", description: "Novedades para la comunidad" },
        { id: "calendario", title: "Calendario general", description: "Próximos eventos institucionales" },
        { id: "reportes", title: "Reportes", description: "Indicadores y seguimiento" },
      ].filter((atajo) => data.features.some((feature) => feature.id === atajo.id));
      if (!atajos.length) return null;

      return h("section", { className: "mq-accesos", "aria-label": "Accesos directos", key: "quick" },
        atajos.map((atajo) => h("button", {
          type: "button",
          className: "mq-acceso",
          key: atajo.id,
          onClick: () => setSelectedId(atajo.id),
        }, [
          h("span", { className: "mq-acceso-icono", "aria-hidden": "true", key: "icon" },
            h(FEATURE_ICONS[atajo.id] || ROLE_ICONS.academic, { size: 21, strokeWidth: 1.4 })),
          h("span", { key: "copy" }, [
            h("strong", { key: "title" }, atajo.title),
            h("span", { key: "description" }, atajo.description),
          ]),
          h(ROLE_ICONS.arrowRight, { size: 17, strokeWidth: 1.5, "aria-hidden": "true", key: "arrow" }),
        ])));
    }

    function renderHomeComunicados() {
      const items = comunicados.slice(0, 2);

      return h("section", { className: "mq-tarjeta", key: "home-comunicados" }, [
        h("div", { className: "mq-tarjeta-cabecera", key: "head" }, h("div", {}, [
          h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Cerca de vos"),
          h("h2", { key: "title" }, [
            h(ROLE_ICONS.messages, { size: 18, strokeWidth: 1.4, "aria-hidden": "true", key: "icon" }),
            "Comunicados",
          ]),
        ])),
        h("div", { className: "mq-lista-comunicados", key: "list" },
          items.length
            ? items.map((item) => h("button", {
                type: "button",
                className: "mq-comunicado",
                key: item.id,
                onClick: () => setSelectedId("comunicados"),
              }, [
                h("span", { className: "mq-comunicado-meta", key: "meta" }, [
                  h("span", { key: "autor" }, item.destinatarios),
                  h("span", { key: "fecha" }, "Esta semana"),
                ]),
                h("span", { className: "mq-comunicado-titulo", key: "titulo" }, [
                  item.titulo,
                  h(ROLE_ICONS.arrowRight, { size: 15, "aria-hidden": "true", key: "icon" }),
                ]),
              ]))
            : h("p", { className: "mq-vacio", key: "empty" }, "No hay comunicados recientes."),
        ),
        h("button", {
          type: "button",
          className: "mq-enlace mq-enlace-pie",
          key: "ver",
          onClick: () => setSelectedId("comunicados"),
        }, [
          "Ver todos los comunicados ",
          h(ROLE_ICONS.arrowRight, { size: 14, "aria-hidden": "true", key: "icon" }),
        ]),
      ]);
    }

    function renderHomeIndicadores() {
      const indicadores = [
        { id: "asistencia", label: "Asistencia promedio", valor: "92%", nota: "Últimos 30 días" },
        { id: "rendimiento", label: "Rendimiento general", valor: "7,8", nota: "Promedio institucional" },
        { id: "alertas", label: "Estudiantes con alertas", valor: "14", nota: "Requieren seguimiento" },
      ];

      return h("section", { className: "mq-tarjeta", key: "home-indicadores" }, [
        h("div", { className: "mq-tarjeta-cabecera", key: "head" }, h("div", {}, [
          h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Tu seguimiento"),
          h("h2", { key: "title" }, [
            h(ROLE_ICONS.reports, { size: 18, strokeWidth: 1.4, "aria-hidden": "true", key: "icon" }),
            "Indicadores institucionales",
          ]),
        ])),
        h("ul", { className: "mq-role-home-metricas", key: "list" },
          indicadores.map((item) => h("li", { key: item.id }, [
            h("span", { className: "mq-role-home-metrica-label", key: "label" }, item.label),
            h("strong", { className: "mq-role-home-metrica-value", key: "value" }, item.valor),
            h("span", { className: "mq-role-home-metrica-note", key: "note" }, item.nota),
          ]))),
        h("button", {
          type: "button",
          className: "mq-enlace mq-enlace-pie",
          key: "ver",
          onClick: () => setSelectedId("reportes"),
        }, [
          "Ver reportes completos ",
          h(ROLE_ICONS.arrowRight, { size: 14, "aria-hidden": "true", key: "icon" }),
        ]),
      ]);
    }

    function renderReports() {
      const tarjetas = [
        { id: "asistencia", label: "Asistencia promedio", valor: "92%", nota: "Últimos 30 días", trend: "+2,4 pts", tono: "verde", Icon: ROLE_ICONS.check },
        { id: "rendimiento", label: "Rendimiento general", valor: "7,8", nota: "Promedio institucional", trend: "+0,3", tono: "violeta", Icon: ROLE_ICONS.academic },
        { id: "alertas", label: "Estudiantes con alertas", valor: "14", nota: "Requieren seguimiento", trend: "-3 este mes", tono: "rosa", Icon: ROLE_ICONS.alerts },
        { id: "hoy", label: "Asistencia de hoy", valor: "88%", nota: "Sobre el total de estudiantes", trend: "En curso", tono: "durazno", Icon: ROLE_ICONS.calendar },
      ];
      const cursos = [
        { curso: "1.º 1.ª", valor: 94 },
        { curso: "2.º 2.ª", valor: 89 },
        { curso: "4.º 2.ª", valor: 91 },
        { curso: "6.º 5.ª", valor: 96 },
      ];

      return h("section", { className: "mq-role-reports", "aria-label": "Indicadores institucionales", key: "reports" }, [
        h("div", { className: "mq-role-report-grid", key: "grid" },
          tarjetas.map((tarjeta) => h("article", {
            className: `mq-role-report-card mq-role-report-card--${tarjeta.tono}`,
            key: tarjeta.id,
          }, [
            h("div", { className: "mq-role-report-top", key: "top" }, [
              h("span", { className: "mq-role-report-icon", "aria-hidden": "true", key: "icon" },
                h(tarjeta.Icon, { size: 20, strokeWidth: 1.7 })),
              h("span", { className: "mq-role-report-trend", key: "trend" }, tarjeta.trend),
            ]),
            h("span", { className: "mq-role-report-label", key: "label" }, tarjeta.label),
            h("strong", { className: "mq-role-report-value", key: "value" }, tarjeta.valor),
            h("span", { className: "mq-role-report-note", key: "note" }, tarjeta.nota),
          ]))),
        h("article", { className: "mq-role-report-cursos", key: "cursos" }, [
          h("div", { className: "mq-role-report-cursos-head", key: "head" }, [
            h("div", { key: "copy" }, [
              h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Asistencia por curso"),
              h("h3", { key: "title" }, "Comparativo del mes"),
            ]),
            h("span", { className: "mq-role-report-cursos-tag", key: "tag" }, "Datos de ejemplo"),
          ]),
          h("ul", { className: "mq-role-report-bars", key: "bars" },
            cursos.map((curso) => h("li", { key: curso.curso }, [
              h("span", { className: "mq-role-report-bar-label", key: "label" }, curso.curso),
              h("span", { className: "mq-role-report-bar", key: "bar" },
                h("i", { style: { width: `${curso.valor}%` }, key: "fill" })),
              h("strong", { className: "mq-role-report-bar-value", key: "value" }, `${curso.valor}%`),
            ]))),
        ]),
      ]);
    }

    function renderFaq() {
      return h("section", { className: "mq-panel mq-faq", key: "faq" }, [
        h("div", { className: "mq-cabecera-floral", key: "cabecera" }, [
          h("h1", { key: "title" }, "Preguntas frecuentes"),
          h("p", { className: "mq-faq-bajada", key: "bajada" }, "Encontrá respuestas rápidas sobre las pantallas del portal."),
        ]),
        h("div", { className: "mq-faq-lista", key: "lista" },
          FAQ_ROLE.map((item, index) => h("article", {
            className: `mq-faq-item${faqOpen === index ? " mq-faq-item--abierto" : ""}`,
            key: item.q,
          }, [
            h("button", {
              type: "button",
              className: "mq-faq-pregunta",
              id: `mq-faq-p-${index}`,
              "aria-expanded": faqOpen === index,
              "aria-controls": `mq-faq-r-${index}`,
              onClick: () => setFaqOpen(faqOpen === index ? -1 : index),
              key: "pregunta",
            }, [
              h("span", { key: "texto" }, item.q),
              h("span", { className: "mq-faq-chevron", "aria-hidden": true, key: "chevron" }),
            ]),
            h("div", {
              id: `mq-faq-r-${index}`,
              className: "mq-faq-respuesta",
              role: "region",
              "aria-labelledby": `mq-faq-p-${index}`,
              hidden: faqOpen !== index,
              key: "respuesta",
            }, item.a.map((parte, i) => (
              typeof parte === "string" ? parte : h("strong", { key: i }, parte.b)
            ))),
          ]))),
        h("div", { className: "mq-faq-ayuda", key: "ayuda" }, [
          h("h2", { key: "title" }, "¿Necesitás más ayuda?"),
          h("p", { key: "texto" }, "Para consultas sobre información académica o datos de la cuenta, acercate a preceptoría o secretaría de tu institución."),
          h("button", {
            type: "button",
            className: "mq-enlace",
            key: "volver",
            onClick: () => setSelectedId(null),
          }, "Volver al inicio"),
        ]),
      ]);
    }

    function renderStudentDirectory() {
      const estudiantes = SAMPLE_STUDENTS.filter((estudiante) => (
        normalizar(estudiante.nombre).includes(normalizar(studentFilters.nombre))
        && normalizar(estudiante.apellido).includes(normalizar(studentFilters.apellido))
        && estudiante.dni.includes(studentFilters.dni)
      ));

      function actualizarFiltro(campo, valor) {
        const limpio = campo === "dni"
          ? valor.replace(/[^0-9]/g, "")
          : valor.replace(/[^\p{L}\s]/gu, "").replace(/\s+/g, " ");
        setStudentFilters((actual) => ({ ...actual, [campo]: limpio }));
      }

      return h("section", { className: "mq-role-staff mq-role-students", "aria-label": "Búsqueda de estudiantes", key: "students" }, [
        h("div", { className: "mq-role-staff-head", key: "head" }, [
          h("div", { key: "copy" }, [
            h("h3", { key: "title" }, "Estudiantes"),
            h("p", { className: "mq-role-students-description", key: "description" }, "Buscá por nombre, apellido o DNI."),
          ]),
          h("span", { className: "mq-role-staff-count", key: "count" }, String(estudiantes.length) + " resultados"),
        ]),
        h("div", { className: "mq-role-students-filters", key: "filters" }, [
          h("label", { className: "mq-role-staff-field", key: "nombre" }, [
            h("span", { key: "label" }, "Nombre"),
            h("input", {
              type: "text",
              value: studentFilters.nombre,
              autoComplete: "off",
              placeholder: "Solo letras",
              onChange: (event) => actualizarFiltro("nombre", event.target.value),
            }),
          ]),
          h("label", { className: "mq-role-staff-field", key: "apellido" }, [
            h("span", { key: "label" }, "Apellido"),
            h("input", {
              type: "text",
              value: studentFilters.apellido,
              autoComplete: "off",
              placeholder: "Solo letras",
              onChange: (event) => actualizarFiltro("apellido", event.target.value),
            }),
          ]),
          h("label", { className: "mq-role-staff-field", key: "dni" }, [
            h("span", { key: "label" }, "DNI"),
            h("input", {
              type: "search",
              inputMode: "numeric",
              pattern: "[0-9]*",
              maxLength: 8,
              value: studentFilters.dni,
              autoComplete: "off",
              placeholder: "Solo números, sin puntos",
              onChange: (event) => actualizarFiltro("dni", event.target.value),
            }),
          ]),
        ]),
        h("p", { className: "mq-role-students-demo-note", key: "note" }, "Listado de ejemplo mientras se conecta la base de datos."),
        estudiantes.length
          ? h("ul", { className: "mq-role-staff-list", key: "list" }, estudiantes.map((estudiante) => h("li", {
              className: "mq-role-staff-item",
              key: estudiante.id,
            }, [
              h("span", { className: "mq-role-staff-avatar", "aria-hidden": "true", key: "avatar" }, estudiante.nombre.charAt(0) + estudiante.apellido.charAt(0)),
              h("span", { className: "mq-role-staff-info", key: "info" }, [
                h("strong", { key: "name" }, estudiante.nombre + " " + estudiante.apellido),
                h("span", { key: "details" }, "DNI " + estudiante.dni + " · " + estudiante.curso),
              ]),
              h("span", { className: "mq-role-staff-cargo mq-role-student-tag", key: "tag" }, "Estudiante"),
            ])))
          : h("p", { className: "mq-role-staff-empty", role: "status", key: "empty" }, "No hay estudiantes que coincidan con esos filtros."),
      ]);
    }

    function renderCitaciones() {
      const citaciones = [
        { id: "citacion-1", titulo: "Reunión con la familia", detalle: "Entrevista de seguimiento", estado: "Pendiente" },
        { id: "citacion-2", titulo: "Entrevista institucional", detalle: "Acompañamiento de trayectoria", estado: "Pendiente" },
      ];

      return h("section", { className: "mq-role-citaciones mq-panel", "aria-label": "Citaciones", key: "citaciones" }, [
        h("div", { className: "mq-role-citaciones-head mq-cabecera-floral", key: "head" }, [
          h("div", { key: "copy" }, [
            h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Comunidad educativa"),
            h("h1", { key: "title" }, "Citaciones"),
            h("p", { className: "mq-role-description", key: "description" }, "Organizá entrevistas y avisos para las familias."),
          ]),
          h("button", { type: "button", className: "mq-role-calendar-crear", key: "create", onClick: () => window.alert("La creación de citaciones quedará disponible al conectar la base de datos.") }, [
            h(ROLE_ICONS.plus, { size: 16, "aria-hidden": "true", key: "icon" }),
            "Nueva citación",
          ]),
        ]),
        h("div", { className: "mq-role-citaciones-list", key: "list" },
          citaciones.map((citacion) => h("article", { className: "mq-role-citacion-card", key: citacion.id }, [
            h("span", { className: "mq-role-citacion-icon", "aria-hidden": "true", key: "icon" }, h(ROLE_ICONS.citaciones, { size: 20 })),
            h("div", { className: "mq-role-citacion-copy", key: "copy" }, [
              h("strong", { key: "title" }, citacion.titulo),
              h("span", { key: "detail" }, citacion.detalle),
            ]),
            h("span", { className: "mq-role-citacion-status", key: "status" }, citacion.estado),
          ])),
        ),
      ]);
    }

    function renderComunicados() {
      function guardarComunicado(event) {
        event.preventDefault();
        const titulo = comunicadoForm.titulo.trim();
        const cuerpo = comunicadoForm.cuerpo.trim();
        if (!titulo || !cuerpo) return;
        setComunicados((actuales) => [{ id: `com-${Date.now()}`, ...comunicadoForm, titulo, cuerpo }, ...actuales]);
        setComunicadoForm({ titulo: "", cuerpo: "", destinatarios: "Toda la comunidad" });
        setMostrarComunicadoForm(false);
      }
      return h("section", { className: "mq-role-functional mq-panel", key: "comunicados-panel" }, [
        h("div", { className: "mq-role-functional-head mq-cabecera-floral", key: "head" }, [
          h("div", { key: "copy" }, [
            h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Comunidad educativa"),
            h("h1", { key: "title" }, "Comunicados"),
            h("p", { className: "mq-role-description", key: "description" }, "Creá y consultá comunicaciones institucionales."),
          ]),
          h("button", { type: "button", className: "mq-role-calendar-crear", onClick: () => setMostrarComunicadoForm((actual) => !actual), key: "new" }, [
            h(ROLE_ICONS.plus, { size: 16, "aria-hidden": "true", key: "icon" }),
            mostrarComunicadoForm ? "Cerrar" : "Nuevo comunicado",
          ]),
        ]),
        mostrarComunicadoForm && h("form", { className: "mq-role-form", onSubmit: guardarComunicado, key: "form" }, [
          h("label", { key: "title" }, ["Título", h("input", { required: true, value: comunicadoForm.titulo, onChange: (event) => setComunicadoForm({ ...comunicadoForm, titulo: event.target.value }), placeholder: "Título del comunicado" })]),
          h("label", { key: "audience" }, ["Destinatarios", h("select", { value: comunicadoForm.destinatarios, onChange: (event) => setComunicadoForm({ ...comunicadoForm, destinatarios: event.target.value }) }, [
            h("option", { key: "all" }, "Toda la comunidad"), h("option", { key: "staff" }, "Personal institucional"), h("option", { key: "families" }, "Estudiantes y familias"),
          ])]),
          h("label", { key: "body" }, ["Mensaje", h("textarea", { required: true, rows: 4, value: comunicadoForm.cuerpo, onChange: (event) => setComunicadoForm({ ...comunicadoForm, cuerpo: event.target.value }), placeholder: "Escribí el mensaje" })]),
          h("button", { type: "submit", className: "mq-role-event-save", key: "save" }, "Publicar comunicado"),
        ]),
        h("div", { className: "mq-role-list", key: "list" }, comunicados.map((comunicado) => h("article", { className: "mq-role-list-card", key: comunicado.id }, [
          h("div", { key: "copy" }, [h("strong", { key: "title" }, comunicado.titulo), h("p", { key: "body" }, comunicado.cuerpo), h("small", { key: "audience" }, comunicado.destinatarios)]),
        ]))),
      ]);
    }

    function renderStructure() {
      const cursosFiltrados = orientacionFiltro === "todas"
        ? cursos
        : cursos.filter((curso) => curso.orientacion === orientacionFiltro);

      function agregarCurso(event) {
        event.preventDefault();
        const nombre = nuevoCurso.trim();
        if (!nombre) return;
        setCursos([...cursos, { id: `curso-${Date.now()}`, nombre, orientacion: cursoOrientacion, turno: "A confirmar" }]);
        setNuevoCurso("");
      }

      function agregarOrientacion(event) {
        event.preventDefault();
        const nombre = nuevaOrientacion.trim();
        if (!nombre || orientaciones.includes(nombre)) return;
        setOrientaciones([...orientaciones, nombre]);
        setCursoOrientacion(nombre);
        setNuevaOrientacion("");
      }

      return h("section", { className: "mq-role-functional mq-panel", key: "structure-panel" }, [
        h("div", { className: "mq-cabecera-floral", key: "cabecera" }, [
          h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Control institucional"),
          h("h1", { key: "title" }, "Cursos y orientaciones"),
          h("p", { className: "mq-role-description", key: "description" }, "Consultá la estructura académica, agregá cursos y orientaciones, y buscá por orientación."),
        ]),
        h("form", { className: "mq-role-inline-form", onSubmit: agregarCurso, key: "form-curso" }, [
          h("input", { required: true, value: nuevoCurso, onChange: (event) => setNuevoCurso(event.target.value), placeholder: "Nuevo curso, por ejemplo 3.º 1.ª" }),
          h("label", { className: "mq-role-inline-field", key: "orientacion-field" }, [
            "Orientación del curso",
            h("select", { value: cursoOrientacion, onChange: (event) => setCursoOrientacion(event.target.value) },
              orientaciones.map((orientacion) => h("option", { value: orientacion, key: orientacion }, orientacion))),
          ]),
          h("button", { type: "submit", className: "mq-role-event-save", key: "submit" }, "Agregar curso"),
        ]),
        h("form", { className: "mq-role-inline-form", onSubmit: agregarOrientacion, key: "form-orientacion" }, [
          h("input", { required: true, value: nuevaOrientacion, onChange: (event) => setNuevaOrientacion(event.target.value), placeholder: "Nueva orientación, por ejemplo Ciencias naturales" }),
          h("button", { type: "submit", className: "mq-role-event-save", key: "submit" }, "Agregar orientación"),
        ]),
        h("div", { className: "mq-role-staff-filters", key: "filters" }, [
          h("label", { className: "mq-role-staff-field", key: "search" }, [
            h("span", { key: "label" }, "Buscar por orientación"),
            h("select", { value: orientacionFiltro, onChange: (event) => setOrientacionFiltro(event.target.value) },
              [
                h("option", { value: "todas", key: "todas" }, "Todas las orientaciones"),
                ...orientaciones.map((orientacion) => h("option", { value: orientacion, key: orientacion }, orientacion)),
              ]),
          ]),
        ]),
        cursosFiltrados.length
          ? h("div", { className: "mq-role-list", key: "list" }, cursosFiltrados.map((curso) => h("article", { className: "mq-role-list-card", key: curso.id }, [
              h("strong", { key: "name" }, curso.nombre), h("span", { key: "detail" }, `${curso.orientacion} · Turno ${curso.turno}`),
            ])))
          : h("p", { className: "mq-vacio", key: "empty" }, "No hay cursos para esa orientación."),
      ]);
    }

    function renderSubjects() {
      return h("section", { className: "mq-role-functional mq-panel", key: "subjects-panel" }, [
        h("div", { className: "mq-cabecera-floral", key: "cabecera" }, [
          h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Control institucional"),
          h("h1", { key: "title" }, "Materias y horarios"),
          h("p", { className: "mq-role-description", key: "description" }, "Organizá las materias disponibles y consultá los horarios."),
        ]),
        h("form", { className: "mq-role-inline-form", onSubmit: (event) => { event.preventDefault(); if (nuevaMateria.trim()) { setMaterias([...materias, nuevaMateria.trim()]); setNuevaMateria(""); } }, key: "form" }, [
          h("input", { required: true, value: nuevaMateria, onChange: (event) => setNuevaMateria(event.target.value), placeholder: "Nueva materia" }),
          h("button", { type: "submit", className: "mq-role-event-save" }, "Agregar materia"),
        ]),
        h("div", { className: "mq-role-chip-list", key: "list" }, materias.map((materia) => h("span", { className: "mq-role-chip", key: materia }, materia))),
        h("p", { className: "mq-role-demo-note", key: "note" }, "Los horarios detallados se mostrarán cuando se conecte la base de datos institucional."),
      ]);
    }

    function renderAccounts() {
      return h("section", { className: "mq-role-functional mq-panel", key: "accounts-panel" }, [
        h("div", { className: "mq-cabecera-floral", key: "cabecera" }, [
          h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Control de usuarios"),
          h("h1", { key: "title" }, "Cuentas y roles"),
          h("p", { className: "mq-role-description", key: "description" }, "Administrá las cuentas y los roles institucionales."),
        ]),
        h("form", { className: "mq-role-inline-form", onSubmit: (event) => { event.preventDefault(); if (nuevoNombreCuenta.trim()) { setCuentas([...cuentas, { id: `cuenta-${Date.now()}`, nombre: nuevoNombreCuenta.trim(), email: "Sin cargar", rol: "A confirmar" }]); setNuevoNombreCuenta(""); } }, key: "form" }, [
          h("input", { required: true, value: nuevoNombreCuenta, onChange: (event) => setNuevoNombreCuenta(event.target.value), placeholder: "Nombre de la nueva cuenta" }),
          h("button", { type: "submit", className: "mq-role-event-save" }, "Agregar cuenta"),
        ]),
        h("div", { className: "mq-role-list", key: "list" }, cuentas.map((cuenta) => h("article", { className: "mq-role-list-card", key: cuenta.id }, [
          h("strong", { key: "name" }, cuenta.nombre), h("span", { key: "detail" }, `${cuenta.rol} · ${cuenta.email}`),
        ]))),
      ]);
    }

    function renderAdminProfile() {
      return h("section", { className: "mq-role-functional mq-panel mq-role-profile", key: "profile-panel" }, [
        h("div", { className: "mq-cabecera-floral", key: "cabecera" }, [
          h("p", { className: "mq-etiqueta", key: "eyebrow" }, "Cuenta institucional"),
          h("h1", { key: "title" }, "Mi perfil"),
          h("p", { className: "mq-role-description", key: "description" }, `Datos de tu cuenta como ${data.label}. Se completarán al conectar la cuenta institucional.`),
        ]),
        h("div", { className: "mq-role-profile-grid", key: "grid" }, [
          h("div", { key: "name" }, [h("span", { key: "label" }, "Nombre completo"), h("strong", { key: "value" }, "Sin cargar")]),
          h("div", { key: "email" }, [h("span", { key: "label" }, "Correo electrónico"), h("strong", { key: "value" }, "Sin cargar")]),
          h("div", { key: "role" }, [h("span", { key: "label" }, "Rol"), h("strong", { key: "value" }, data.label)]),
          h("div", { key: "institution" }, [h("span", { key: "label" }, "Institución"), h("strong", { key: "value" }, "Santa Rosa de la Merced")]),
        ]),
      ]);
    }

    function renderStaffDirectory() {
      const consulta = normalizar(staffQuery);
      const personal = SAMPLE_STAFF.filter((persona) => {
        const coincideCargo = staffCargo === "todos" || persona.cargo === staffCargo;
        if (!coincideCargo) return false;
        if (!consulta) return true;
        return normalizar(`${persona.nombre} ${persona.apellido} ${persona.dni}`).includes(consulta);
      });

      return h("section", { className: "mq-role-staff", "aria-label": "Directorio de personal", key: "staff" }, [
        h("div", { className: "mq-role-staff-filters", key: "filters" }, [
          h("label", { className: "mq-role-staff-field mq-role-staff-search", key: "search" }, [
            h("span", { key: "label" }, "Buscar"),
            h("input", {
              type: "search",
              value: staffQuery,
              placeholder: "Nombre, apellido o DNI",
              onChange: (event) => setStaffQuery(event.target.value),
            }),
          ]),
          h("label", { className: "mq-role-staff-field", key: "cargo" }, [
            h("span", { key: "label" }, "Cargo"),
            h("select", {
              value: staffCargo,
              onChange: (event) => setStaffCargo(event.target.value),
            }, [
              h("option", { value: "todos", key: "todos" }, "Todos los cargos"),
              h("option", { value: "preceptor", key: "preceptor" }, "Preceptor"),
              h("option", { value: "docente", key: "docente" }, "Docente"),
              h("option", { value: "vicedirector", key: "vicedirector" }, "Vicedirector"),
            ]),
          ]),
        ]),
        personal.length
          ? h("ul", { className: "mq-role-staff-list", key: "list" }, personal.map((persona) => h("li", {
              className: "mq-role-staff-item",
              key: persona.id,
            }, [
              h("span", { className: "mq-role-staff-avatar", "aria-hidden": "true", key: "avatar" },
                `${persona.nombre.charAt(0)}${persona.apellido.charAt(0)}`),
              h("span", { className: "mq-role-staff-info", key: "info" }, [
                h("strong", { key: "name" }, `${persona.nombre} ${persona.apellido}`),
                h("span", { key: "dni" }, `DNI ${persona.dni} · ${persona.detalle}`),
              ]),
              h("span", {
                className: `mq-role-staff-cargo mq-role-staff-cargo--${persona.cargo}`,
                key: "cargo",
              }, CARGO_LABELS[persona.cargo]),
            ])))
          : h("p", { className: "mq-role-staff-empty", key: "empty" }, "No encontramos personal con esos filtros."),
      ]);
    }

    return h("div", {
      className: `mq-cuerpo mq-role-layout mq-role-layout--${role}`,
    }, [
      h("aside", { className: "mq-barra mq-role-sidebar", key: "sidebar" }, [
        h("nav", { "aria-label": `Navegación de ${data.label}`, key: "nav" },
          navItems.map((item) => {
            const active = item.id === "mi-agenda"
              ? selectedId === "mi-agenda"
              : item.id === "inicio"
                ? !selectedFeature && selectedId !== "mi-agenda"
                : selectedFeature && item.id === selectedFeature.id;
            return h("button", {
              type: "button",
              className: "mq-role-nav-button",
              key: item.id,
              title: item.title,
              "aria-label": item.title,
              "aria-current": active ? "page" : undefined,
              onClick: () => setSelectedId(item.id === "inicio" ? null : item.id),
            }, [
              h(item.Icon, {
                className: "mq-role-nav-icon",
                size: 21,
                strokeWidth: 1.6,
                "aria-hidden": "true",
                key: "icon",
              }),
              h("span", { className: "mq-role-nav-label", key: "label" }, item.title),
            ]);
          })),
        h("div", { className: "mq-barra-pie mq-role-sidebar-footer", key: "footer" }, [
          h("button", {
            type: "button",
            title: "Ayuda",
            "aria-label": "Ayuda",
            "aria-current": selectedId === "ayuda" ? "page" : undefined,
            onClick: () => setSelectedId("ayuda"),
          }, [
            h(ROLE_ICONS.help, {
              className: "mq-role-nav-icon",
              size: 21,
              strokeWidth: 1.6,
              "aria-hidden": "true",
              key: "icon",
            }),
            h("span", { className: "mq-role-nav-label", key: "label" }, "Ayuda"),
          ]),
        ]),
      ]),
      h("main", {
        className: `mq-contenido mq-dashboard mq-role-dashboard mq-role-dashboard--${role}`,
        "aria-label": `Panel de ${data.label}`,
        key: "content",
      }, [
        selectedId === "mi-agenda"
          ? h(PersonalAgenda, {
              key: "personal-agenda",
              role,
              fechaInicial: agendaFecha,
              onVolver: () => setSelectedId(null),
            })
          : selectedId === "ayuda"
            ? renderFaq()
            : selectedId === "citaciones"
              ? renderCitaciones()
            : selectedFeature
              ? h("div", {
                className: "mq-role-detail mq-role-panel",
                "aria-labelledby": "mq-role-detail-title",
                key: "detail",
              }, [
                h("button", {
                  type: "button",
                  className: "mq-role-back",
                  onClick: () => setSelectedId(null),
                  key: "back",
                  }, "← Volver al resumen"),
                  selectedFeature.id === "comunicados" && renderComunicados(),
                  selectedFeature.id === "estructura" && renderStructure(),
                  selectedFeature.id === "materias-horarios" && renderSubjects(),
                  selectedFeature.id === "cuentas" && renderAccounts(),
                  selectedFeature.id === "perfil" && renderAdminProfile(),
                  !["comunicados", "estructura", "materias-horarios", "cuentas", "perfil"].includes(selectedFeature.id) && h("div", { className: "mq-cabecera-floral", key: "detail-head" }, [
                    h("span", { className: "mq-etiqueta", key: "category" }, selectedFeature.category),
                    h("h2", { id: "mq-role-detail-title", key: "title" }, selectedFeature.title),
                    h("p", { className: "mq-role-description", key: "description" }, selectedFeature.description),
                  ]),
                  selectedFeature.id === "personal" && renderStaffDirectory(),
                  (selectedFeature.id === "estudiantes" || (role === "administrador" && selectedFeature.id === "personas")) && renderStudentDirectory(),
                  selectedFeature.id === "calendario" && renderCalendar({ conAgenda: true }),
                  selectedFeature.id === "reportes" && renderReports(),
                  !["comunicados", "estructura", "materias-horarios", "cuentas", "perfil", "personal", "estudiantes", "personas", "calendario", "reportes"].includes(selectedFeature.id) && h("ul", { className: "mq-role-action-list", key: "actions" }, selectedFeature.actions.map((action) => h("li", { key: action }, action))),
                ])
              : h("div", { className: "mq-role-home", key: "overview" }, [
                h("section", {
                  className: "mq-bienvenida mq-floral",
                  "aria-labelledby": "mq-role-saludo",
                  key: "hero",
                }, [
                  h("div", { className: "mq-bienvenida-texto", key: "copy" }, [
                    h("p", { className: "mq-sobre-titulo", key: "eyebrow" }, data.welcome),
                    h("h1", { id: "mq-role-saludo", key: "title" }, data.heading),
                    h("p", { className: "mq-curso", key: "description" }, [
                      h("span", { key: "rol" }, data.label),
                      h("span", { className: "mq-curso-separador", "aria-hidden": "true", key: "sep" }, "·"),
                      h("span", { key: "texto" }, data.description),
                    ]),
                    h("p", { className: "mq-fecha-jornada", key: "fecha" }, fechaDeHoy()),
                  ]),
                  h(RoleClock, { key: "clock" }),
                ]),
                h("div", {
                  className: "mq-role-stats",
                  "aria-label": "Indicadores institucionales",
                  key: "stats",
                }, data.stats.map((label, index) => h("article", { className: "mq-role-stat mq-role-panel", key: label }, [
                  h("span", { className: "mq-role-stat-index", "aria-hidden": "true", key: "index" }, `0${index + 1}`),
                  h("span", { className: "mq-role-stat-label", key: "label" }, label),
                  h("strong", { className: "mq-role-stat-value", key: "value" }, "Sin cargar"),
                ]))),
                h("div", { className: "mq-panel-alumno", key: "home-content" }, [
                  h("div", { className: "mq-panel-principal", key: "principal" }, [
                    renderHomeComunicados(),
                    renderHomeIndicadores(),
                  ]),
                  h("div", { className: "mq-panel-agenda", key: "agenda" }, [
                    renderCalendar({ compacto: true }),
                    h("section", { className: "mq-tarjeta mq-proximos-inicio", key: "proximos" },
                      h(CalendarAgenda, {
                        eventos: events,
                        seleccionada: selectedDate,
                        onSelect: setSelectedDate,
                      })),
                  ]),
                ]),
                renderQuickAccess(),
              ]),
      ]),
    ]);
  }

  return { RoleDashboard, RoleSwitcher };
}
