(() => {
  const storageKey = "maquetado.comunicados.leidos.v1";
  const cardSelector =
    ".mq-lista-comunicados .mq-comunicado, .com-list .com-card";
  let comunicadosLeidos = null;

  try {
    const guardados = window.localStorage.getItem(storageKey);
    if (guardados !== null) {
      const datos = JSON.parse(guardados);
      if (Array.isArray(datos)) {
        comunicadosLeidos = new Set(
          datos.filter((item) => typeof item === "string"),
        );
      }
    }
  } catch (error) {
    console.error("No se pudieron cargar los comunicados leídos.", error);
  }

  function obtenerTitulos() {
    return Array.from(document.querySelectorAll(cardSelector))
      .map((tarjeta) =>
        tarjeta
          .querySelector(".mq-comunicado-titulo, h3")
          ?.textContent.trim(),
      )
      .filter(Boolean);
  }

  function guardarLeidos(titulos) {
    comunicadosLeidos = new Set(titulos);
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify(Array.from(comunicadosLeidos)),
      );
    } catch (error) {
      console.error("No se pudieron guardar los comunicados leídos.", error);
    }
  }

  function actualizarIndicador() {
    if (
      !document.querySelector(".mq-app") ||
      !document.querySelector(".mq-lista-comunicados, .com-list")
    ) {
      return;
    }

    const titulos = obtenerTitulos();
    if (comunicadosLeidos === null) {
      guardarLeidos(titulos);
    }

    const boton = document.querySelector(
      '.mq-barra button[title="Comunicados"]',
    );
    if (!boton) {
      return;
    }

    const estaAbierto = boton.getAttribute("aria-current") === "page";
    if (estaAbierto) {
      guardarLeidos(titulos);
    }

    const hayNuevos =
      !estaAbierto && titulos.some((titulo) => !comunicadosLeidos.has(titulo));
    boton.classList.toggle("mq-comunicado-nuevo", hayNuevos);
    boton.setAttribute(
      "aria-label",
      hayNuevos ? "Comunicados (hay nuevos)" : "Comunicados",
    );
  }

  const observer = new MutationObserver(actualizarIndicador);
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["aria-current"],
    characterData: true,
    childList: true,
    subtree: true,
  });
  actualizarIndicador();
})();
