// js/main.js · Mi portfolio VII: JavaScript

// 1. Estado
let proyectos = [];

// 2. Referencias al DOM
const raiz = document.documentElement;
const btnTema = document.querySelector("#btn-tema");
const contenedor = document.querySelector("#lista-proyectos");
const filtros = document.querySelector("#filtros");
const contador = document.querySelector("#contador");
const aviso = document.querySelector("#aviso");
const form = document.querySelector("#form-contacto");
const estadoFormulario = document.querySelector("#estado-formulario");

// 3. Funciones
function contarPorTecnologia(lista, tec) {
  return lista.filter((proyecto) => proyecto.tec.includes(tec)).length;
}

function filtrarPorTecnologia(lista, tec) {
  return lista.filter((proyecto) => proyecto.tec.includes(tec));
}

function ordenarPorAnio(lista) {
  return lista.toSorted((proyectoA, proyectoB) => proyectoB.anio - proyectoA.anio);
}

function titulosDestacados(lista) {
  return lista.filter((proyecto) => proyecto.destacado).map((proyecto) => proyecto.titulo);
}

function aplicarTema(oscuro) {
  raiz.classList.toggle("oscuro", oscuro);
  raiz.classList.toggle("claro", !oscuro);

  if (btnTema) {
    btnTema.setAttribute("aria-pressed", String(oscuro));
    btnTema.textContent = `Cambiar a modo ${oscuro ? "claro" : "oscuro"}`;
  }
}

function crearTarjeta(proyecto) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta tarjeta-proyecto";
  tarjeta.id = proyecto.id;

  if (proyecto.destacado) {
    tarjeta.classList.add("destacada");
  }

  const figura = document.createElement("figure");
  const imagen = document.createElement("img");
  imagen.src = proyecto.imagen;
  imagen.alt = proyecto.textoAlternativo;
  imagen.loading = "lazy";
  figura.append(imagen);

  const titulo = document.createElement("h3");
  titulo.textContent = proyecto.titulo;

  const anio = document.createElement("p");
  anio.className = "proyecto-anio";
  anio.textContent = `Año: ${proyecto.anio}`;

  const descripcion = document.createElement("p");
  descripcion.textContent = proyecto.descripcion;

  const tecnologias = document.createElement("ul");
  tecnologias.className = "etiquetas";
  for (const tecnologia of proyecto.tec) {
    const etiqueta = document.createElement("li");
    etiqueta.textContent = tecnologia;
    tecnologias.append(etiqueta);
  }

  const enlace = document.createElement("a");
  enlace.href = proyecto.enlace;
  enlace.textContent = proyecto.textoEnlace;
  if (proyecto.enlace.startsWith("https://")) {
    enlace.target = "_blank";
    enlace.rel = "noopener";
  }

  tarjeta.append(figura, titulo, anio, descripcion, tecnologias, enlace);
  return tarjeta;
}

function pintarProyectos(lista) {
  if (!contenedor) {
    return;
  }

  const proyectosOrdenados = ordenarPorAnio(lista);
  contenedor.replaceChildren(...proyectosOrdenados.map(crearTarjeta));

  if (contador) {
    contador.textContent = `Mostrando ${lista.length} de ${proyectos.length} proyectos`;
  }
}

function actualizarErrores(campo) {
  const mensaje = document.querySelector(`#error-${campo.id}`);

  if (campo.validity.valid) {
    campo.removeAttribute("aria-invalid");
    if (mensaje) {
      mensaje.textContent = "";
    }
    return;
  }

  let textoError = "Revisa este campo.";

  if (campo.validity.valueMissing) {
    const mensajesRequeridos = {
      nombre: "Escribe tu nombre.",
      email: "Escribe tu correo electrónico.",
      "tipo-proyecto": "Selecciona un tipo de proyecto.",
      "fecha-inicio": "Indica una fecha de inicio.",
      mensaje: "Escribe un mensaje.",
      privacidad: "Debes aceptar la política de privacidad."
    };
    textoError = mensajesRequeridos[campo.id] || textoError;
  } else if (campo.validity.typeMismatch) {
    textoError = "Escribe un correo electrónico válido.";
  } else if (campo.validity.tooShort) {
    textoError = campo.id === "nombre"
      ? "El nombre debe tener al menos 2 caracteres."
      : "El mensaje debe tener al menos 20 caracteres.";
  } else if (campo.validity.patternMismatch) {
    textoError = "Escribe un teléfono de 9 cifras que empiece por 6, 7, 8 o 9.";
  } else if (campo.validity.rangeUnderflow) {
    textoError = "La fecha debe ser igual o posterior al 30 de octubre de 2026.";
  }

  campo.setAttribute("aria-invalid", "true");
  if (mensaje) {
    mensaje.textContent = textoError;
  }
}

function limpiarErroresFormulario() {
  if (!form) {
    return;
  }

  for (const campo of form.querySelectorAll("input, select, textarea")) {
    campo.removeAttribute("aria-invalid");
    const mensaje = document.querySelector(`#error-${campo.id}`);
    if (mensaje) {
      mensaje.textContent = "";
    }
  }
}

async function cargarProyectos() {
  if (aviso) {
    aviso.textContent = "Cargando proyectos…";
  }

  try {
    const respuesta = await fetch("data/proyectos.json");
    if (!respuesta.ok) {
      throw new Error(`No se pudo cargar data/proyectos.json: HTTP ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    if (!Array.isArray(datos)) {
      throw new Error("El archivo de proyectos no contiene una lista.");
    }

    proyectos = datos;
    console.table(proyectos);
    console.info(`Ignacio Torres Priego · ${proyectos.length} proyectos · ${contarPorTecnologia(proyectos, "js")} con JavaScript`);
    console.info(`Proyectos destacados: ${titulosDestacados(proyectos).join(", ")}`);

    if (filtros) {
      for (const boton of filtros.querySelectorAll("button[data-tecnologia]")) {
        boton.disabled = false;
      }
    }
    pintarProyectos(proyectos);
    if (aviso) {
      aviso.textContent = "";
    }
  } catch (error) {
    if (contenedor) {
      contenedor.replaceChildren();
    }
    if (contador) {
      contador.textContent = `Mostrando 0 de ${proyectos.length} proyectos`;
    }
    if (aviso) {
      aviso.textContent = "No se pudieron cargar los proyectos.";
    }
  } finally {
    if (filtros) {
      filtros.setAttribute("aria-busy", "false");
    }
  }
}

// 4. Eventos
if (btnTema) {
  btnTema.addEventListener("click", () => {
    const oscuro = !raiz.classList.contains("oscuro");
    aplicarTema(oscuro);
    localStorage.setItem("portfolio-tema", oscuro ? "oscuro" : "claro");
  });
}

if (filtros) {
  filtros.addEventListener("click", (evento) => {
    if (!(evento.target instanceof Element)) {
      return;
    }

    const boton = evento.target.closest("[data-tecnologia]");
    if (!boton || boton.disabled) {
      return;
    }

    const tecnologia = boton.dataset.tecnologia;
    const proyectosFiltrados = tecnologia === "todas"
      ? proyectos
      : filtrarPorTecnologia(proyectos, tecnologia);

    pintarProyectos(proyectosFiltrados);
    for (const filtro of filtros.querySelectorAll("button[data-tecnologia]")) {
      filtro.setAttribute("aria-pressed", String(filtro === boton));
    }
  });
}

if (form) {
  for (const campo of form.querySelectorAll("input, select, textarea")) {
    campo.addEventListener("blur", () => actualizarErrores(campo));
  }

  form.addEventListener("reset", () => {
    limpiarErroresFormulario();
    if (estadoFormulario) {
      estadoFormulario.textContent = "";
    }
  });

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (estadoFormulario) {
      estadoFormulario.textContent = "";
    }

    const formularioValido = form.checkValidity();
    for (const campo of form.querySelectorAll("input, select, textarea")) {
      if (!campo.validity.valid) {
        actualizarErrores(campo);
      }
    }

    if (!formularioValido) {
      return;
    }

    form.reset();
    if (estadoFormulario) {
      estadoFormulario.textContent = "Mensaje listo para enviar";
    }
  });
}

// 5. Arranque
const temaGuardado = localStorage.getItem("portfolio-tema");
const temaSistema = matchMedia("(prefers-color-scheme: dark)").matches;
const modoOscuro = temaGuardado === "oscuro"
  ? true
  : temaGuardado === "claro"
    ? false
    : temaSistema;
aplicarTema(modoOscuro);

if (contenedor) {
  cargarProyectos();
}
