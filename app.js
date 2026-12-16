
const modules = [
  {
    id: "radar",
    icon: "📡",
    name: "Radar",
    group: "Investigación",
    description: "Buscador general de convocatorias, filtros y oportunidades."
  },
  {
    id: "coincidencias",
    icon: "🎯",
    name: "Coincidencias",
    group: "Investigación",
    description: "Cruce entre proyectos registrados y convocatorias disponibles."
  },
  {
    id: "fichas",
    icon: "📄",
    name: "Fichas de convocatorias",
    group: "Investigación",
    description: "Consulta los detalles y condiciones de cada oportunidad."
  },
  {
    id: "evidencias",
    icon: "🔎",
    name: "Evidencias documentales",
    group: "Investigación",
    description: "Fuentes oficiales, requisitos y soportes verificables."
  },
  {
    id: "proyectos",
    icon: "📁",
    name: "Mis proyectos",
    group: "Proyectos",
    description: "Registra y administra tus ideas y proyectos."
  },
  {
    id: "perfil",
    icon: "🏢",
    name: "Perfil institucional",
    group: "Proyectos",
    description: "Información jurídica, administrativa y financiera."
  },
  {
    id: "encajes",
    icon: "⚖️",
    name: "Encajes y elegibilidad",
    group: "Proyectos",
    description: "Evaluación de compatibilidad y requisitos de postulación."
  },
  {
    id: "enjambre",
    icon: "🧩",
    name: "Enjambre de proyectos",
    group: "Proyectos",
    description: "Relaciona una idea con diferentes convocatorias."
  },
  {
    id: "aliados",
    icon: "🤝",
    name: "Aliados estratégicos",
    group: "Proyectos",
    description: "Identificación de organizaciones y socios potenciales."
  },
  {
    id: "alertas",
    icon: "🔔",
    name: "Alertas",
    group: "Seguimiento",
    description: "Seguimiento de coincidencias y fechas de cierre."
  },
  {
    id: "historial",
    icon: "🕘",
    name: "Historial",
    group: "Seguimiento",
    description: "Registro de consultas y evaluaciones."
  },
  {
    id: "cuenta",
    icon: "👤",
    name: "Mi cuenta",
    group: "Administración",
    description: "Datos de usuario y preferencias."
  },
  {
    id: "configuracion",
    icon: "⚙️",
    name: "Configuración",
    group: "Administración",
    description: "Personalización y ajustes de la plataforma."
  },
  {
    id: "api",
    icon: "🔌",
    name: "API / MCP",
    group: "Administración",
    description: "Integraciones y servicios de la plataforma."
  }
];

const app = document.getElementById("app");

function renderNavigation() {
  const groups = [
    "Investigación",
    "Proyectos",
    "Seguimiento",
    "Administración"
  ];

  return groups.map(group => `
    <div class="nav-section">${group}</div>
    ${modules
      .filter(module => module.group === group)
      .map(module => `
        <button class="nav-link ${module.id === "radar" ? "active" : ""}"
          data-module="${module.id}">
          <span class="nav-icon">${module.icon}</span>
          <span>${module.name}</span>
        </button>
      `).join("")}
  `).join("");
}

function renderHome() {
  return `
    <section class="welcome-card">
      <h2>Bienvenido a RADAR GLOBAL</h2>
      <p>
        Plataforma de inteligencia para identificar oportunidades
        de financiación, relacionar proyectos y evaluar su elegibilidad.
      </p>
    </section>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-value">RADAR</div>
        <div class="stat-label">Buscador de oportunidades</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">PROYECTOS</div>
        <div class="stat-label">Gestión de ideas y perfiles</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">ENCaje</div>
        <div class="stat-label">Evaluación de compatibilidad</div>
      </div>
    </div>

    <h2>Acceso a los módulos</h2>

    <div class="module-grid">
      ${modules.map(module => `
        <button class="module-card" data-module="${module.id}"
          style="text-align:left;cursor:pointer">
          <div class="module-symbol">${module.icon}</div>
          <h3>${module.name}</h3>
          <p>${module.description}</p>
        </button>
      `).join("")}
    </div>
  `;
}

function renderModule(id) {
  const module = modules.find(item => item.id === id);
  if (!module) return;

  const heading = document.getElementById("page-heading");
  const content = document.getElementById("page-content");

  heading.innerHTML = `
    <h1>${module.icon} ${module.name}</h1>
    <p>${module.description}</p>
  `;

  if (id === "inicio") {
    content.innerHTML = renderHome();
    return;
  }

  content.innerHTML = `
    <div class="page-placeholder">
      <div style="font-size:36px">${module.icon}</div>
      <h2>${module.name}</h2>
      <p>${module.description}</p>
      <p>Este módulo está contemplado en la arquitectura de RADAR GLOBAL.</p>
      <p>Su desarrollo funcional se realizará en las siguientes etapas.</p>
    </div>
  `;

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.module === id);
  });
}

function renderApp() {
  app.innerHTML = `
    <div class="app">
      <aside class="sidebar">
        <div class="logo">RADAR <span>GLOBAL</span></div>
        <div class="logo-subtitle">
          Inteligencia para identificar oportunidades de financiación.
        </div>

        <button class="nav-link active" data-module="inicio">
          <span class="nav-icon">⌂</span>
          <span>Panel principal</span>
        </button>

        ${renderNavigation()}

        <div class="footer">
          RADAR GLOBAL · Versión inicial
        </div>
      </aside>

      <main class="main">
        <header class="topbar">
          <div class="breadcrumb">RADAR GLOBAL / Panel de gestión</div>
          <div class="user-area">
            <span>Usuario</span>
            <div class="avatar">RG</div>
          </div>
        </header>

        <div class="content">
          <div class="page-heading" id="page-heading">
            <h1>Panel principal</h1>
            <p>Centro de gestión de oportunidades y proyectos.</p>
          </div>
          <div id="page-content">${renderHome()}</div>
        </div>
      </main>
    </div>
  `;

  app.addEventListener("click", event => {
    const button = event.target.closest("[data-module]");
    if (!button) return;

    const id = button.dataset.module;

    document.querySelectorAll(".nav-link").forEach(item => {
      item.classList.toggle("active", item.dataset.module === id);
    });

    if (id === "inicio") {
      document.getElementById("page-heading").innerHTML = `
        <h1>Panel principal</h1>
        <p>Centro de gestión de oportunidades y proyectos.</p>
      `;
      document.getElementById("page-content").innerHTML = renderHome();
    } else {
      renderModule(id);
    }
  });
}

if (app) {
  renderApp();
}
