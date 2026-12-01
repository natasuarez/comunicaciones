// ==========================================
// 1. AGRUPAR LOS PERFILES DE LOS ESTUDIANTES
// ==========================================
// Verificamos con typeof que cada variable exista antes de incluirla,
// evitando errores si algún compañero aún no ha cargado su archivo.
const perfiles = [
    typeof natalia !== "undefined" ? natalia : null,
    typeof joseDavid !== "undefined" ? joseDavid : null,
    typeof santiago !== "undefined" ? santiago : null
].filter(Boolean); // .filter(Boolean) elimina los valores null

// Referencia al contenedor donde se dibujan las tarjetas en la página principal
const contenedorEstudiantes = document.getElementById("contenedor-estudiantes");

// Guarda el objeto del estudiante que el usuario abrió actualmente
let estudianteActual = null;


// ==========================================
// 2. MOSTRAR TARJETAS EN LA PÁGINA PRINCIPAL
// ==========================================
function cargarEstudiantes() {
    // Limpiamos el contenedor antes de renderizar
    contenedorEstudiantes.innerHTML = "";

    // Recorremos cada estudiante disponible y creamos su tarjeta
    perfiles.forEach(estudiante => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-estudiante");

        // Al hacer clic en la tarjeta, abrimos el perfil correspondiente
        tarjeta.onclick = () => abrirPerfil(estudiante.id);

        tarjeta.innerHTML = `
            <img src="${estudiante.foto}" alt="Fotografía de ${estudiante.nombre}">
            <h3>${estudiante.nombre}</h3>
            <p>${estudiante.descripcion}</p>
            <button type="button" class="boton-principal">Ver portafolio →</button>
        `;

        contenedorEstudiantes.appendChild(tarjeta);
    });
}


// ==========================================
// 3. ABRIR EL PERFIL INDIVIDUAL
// ==========================================
function abrirPerfil(id) {
    // Buscamos dentro de 'perfiles' el estudiante cuyo id coincida
    const estudiante = perfiles.find(perfil => perfil.id === id);
    if (!estudiante) return;

    estudianteActual = estudiante;

    // Ocultamos la portada y la lista de aprendices; mostramos la vista de perfil
    document.getElementById("inicio").classList.add("oculto");
    document.getElementById("aprendices").classList.add("oculto");
    document.getElementById("perfil").classList.remove("oculto");

    // Construimos el encabezado y el menú de pestañas del estudiante
    construirNavbarPerfil(estudiante);

    // Subimos al inicio de la página
    window.scrollTo(0, 0);
}


// ==========================================
// 4. ENCABEZADO Y MENÚ DE SECCIONES
// ==========================================
function construirNavbarPerfil(estudiante) {
    const datosEstudiante = document.getElementById("datos-estudiante");
    const navbar = document.getElementById("navbar-perfil");

    // Pintamos la información principal del estudiante en el encabezado del perfil
    datosEstudiante.innerHTML = `
        <div class="avatar">${estudiante.avatar || "👩🏻‍🎓"}</div>
        <span class="etiqueta">PORTAFOLIO INDIVIDUAL</span>
        <h2>${estudiante.nombre}</h2>
        <p>${estudiante.descripcion}</p>
    `;

    // Definimos todas las pestañas que corresponden a las propiedades del objeto
const pestanas = [
    { clave: "presentacion", titulo: "Presentación", icono: "🌿" },
    { clave: "introduccion", titulo: "Introducción", icono: "💡" },
    { clave: "tematicas", titulo: "Temáticas", icono: "📚" },
    { clave: "reflexionReto", titulo: "Reflexión del Reto", icono: "🎯" },
    { clave: "evidencias", titulo: "Evidencias", icono: "📂" },
    { clave: "integrantes", titulo: "Integrantes", icono: "👥" },
    { clave: "reflexionFinal", titulo: "Reflexión Final", icono: "✨" }
];




    navbar.innerHTML = "";

    // Creamos un botón por cada pestaña
    pestanas.forEach((pestana, indice) => {
        const boton = document.createElement("button");
        boton.textContent = pestana.titulo;
        boton.classList.add("opcion-navbar");

        // Al hacer clic en una pestaña, mostramos su contenido
        boton.onclick = () => mostrarSeccion(pestana, indice);

        navbar.appendChild(boton);
    });

    // Mostramos la primera pestaña ("Presentación") por defecto al abrir el perfil
    mostrarSeccion(pestanas[0], 0);
}


// ==========================================
// 5. RENDERIZAR EL CONTENIDO DE CADA SECCIÓN
// ==========================================
function mostrarSeccion(pestana, indiceActivo) {
    const contenidoPerfil = document.getElementById("contenido-perfil");
    const valor = estudianteActual[pestana.clave];

    // CASO A: Sección de TEMÁTICAS (arreglo de objetos con título, descripción e imágenes)
    if (pestana.clave === "tematicas" && Array.isArray(valor)) {
        const htmlTematicas = valor.map(tema => `
            <div class="tarjeta-tema" style="margin-bottom: 2rem; padding-bottom: 1.5rem; border-bottom: 1px solid #eee;">
                <h3>${tema.titulo}</h3>
                <p style="white-space: pre-line;">${tema.descripcion.trim()}</p>
                ${tema.imagenes && tema.imagenes.length > 0
                    ? `<div class="galeria-tema" style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 1rem;">
                        ${tema.imagenes.map(img => `<img src="${img}" alt="${tema.titulo}" style="max-width: 300px; border-radius: 10px;">`).join("")}
                       </div>`
                    : ""
                }
            </div>
        `).join("");

        contenidoPerfil.innerHTML = `
            <article class="contenido-seccion">
                <span class="icono-seccion">${pestana.icono}</span>
                <span class="etiqueta">TEMÁTICAS DESARROLLADAS</span>
                <h2>${pestana.titulo}</h2>
                ${htmlTematicas}
            </article>
        `;
    }

    // CASO B: Sección de EVIDENCIAS (arreglo de objetos con enlaces externos)
    else if (pestana.clave === "evidencias" && Array.isArray(valor)) {
        const htmlEvidencias = valor.map(ev => `
            <div class="tarjeta-evidencia" style="margin-bottom: 1.5rem; padding: 1.2rem; border: 1px solid #e0e0e0; border-radius: 12px;">
                <span class="etiqueta">${ev.tipo.toUpperCase()}</span>
                <h3 style="margin: 0.5rem 0;">${ev.titulo}</h3>
                <p>${ev.descripcion}</p>
                <a href="${ev.enlace}" target="_blank" rel="noopener noreferrer" class="boton-principal" style="display: inline-block; margin-top: 0.8rem;">
                    Ver evidencia externa ↗
                </a>
            </div>
        `).join("");

        contenidoPerfil.innerHTML = `
            <article class="contenido-seccion">
                <span class="icono-seccion">${pestana.icono}</span>
                <span class="etiqueta">TRABAJOS Y ENTREGABLES</span>
                <h2>${pestana.titulo}</h2>
                ${htmlEvidencias}
            </article>
        `;
    }

    // CASO C: Sección de INTEGRANTES (arreglo con nombre, rol, foto y descripción)
    else if (pestana.clave === "integrantes" && Array.isArray(valor)) {
        const htmlIntegrantes = valor.map(integrante => `
            <div class="tarjeta-integrante" style="margin-bottom: 1.5rem; padding: 1.25rem; border: 1px solid #e0e0e0; border-radius: 12px; display: flex; gap: 1.25rem; align-items: center; flex-wrap: wrap;">
                ${integrante.foto
                    ? `<img src="${integrante.foto}" alt="Fotografía de ${integrante.nombre}" style="width: 90px; height: 90px; object-fit: cover; border-radius: 50%;">`
                    : ""
                }
                <div style="flex: 1; min-width: 220px;">
                    <h3 style="margin: 0 0 0.25rem 0;">${integrante.nombre}</h3>
                    ${integrante.rol ? `<span class="etiqueta">${integrante.rol}</span>` : ""}
                    <p style="white-space: pre-line; margin-top: 0.6rem; margin-bottom: 0;">${integrante.descripcion.trim()}</p>
                </div>
            </div>
        `).join("");

        contenidoPerfil.innerHTML = `
            <article class="contenido-seccion">
                <span class="icono-seccion">${pestana.icono}</span>
                <span class="etiqueta">EQUIPO DE TRABAJO</span>
                <h2>${pestana.titulo}</h2>
                ${htmlIntegrantes}
            </article>
        `;
    }

    // CASO D: Secciones de texto largo (Presentación, Introducción, Reflexiones)
    else {
        // Clave única por estudiante y sección para guardar cambios en localStorage
        const claveStorage = `comunicaciones_${estudianteActual.id}_${pestana.clave}`;
        const textoGuardado = localStorage.getItem(claveStorage);
        const textoFinal = textoGuardado !== null
            ? textoGuardado
            : (valor || "Contenido en construcción...");

        contenidoPerfil.innerHTML = `
            <article class="contenido-seccion">
                <span class="icono-seccion">${pestana.icono}</span>
                <span class="etiqueta">${pestana.titulo.toUpperCase()}</span>
                <h2>${pestana.titulo}</h2>
                <p style="white-space: pre-line;">${textoFinal.trim()}</p>
                <button class="boton-editar" onclick="editarTexto('${pestana.clave}', ${indiceActivo})">
                    ✏️ Editar contenido
                </button>
            </article>
        `;
    }

    // Resaltamos el botón correspondiente a la pestaña activa
    const botones = document.querySelectorAll(".opcion-navbar");
    botones.forEach((btn, pos) => {
        btn.classList.toggle("activo", pos === indiceActivo);
    });
}


// ==========================================
// 6. EDITAR TEXTO Y GUARDAR EN LOCALSTORAGE
// ==========================================
function editarTexto(claveSeccion, indiceActivo) {
    const claveStorage = `comunicaciones_${estudianteActual.id}_${claveSeccion}`;

    const textoActual = localStorage.getItem(claveStorage) !== null
        ? localStorage.getItem(claveStorage)
        : estudianteActual[claveSeccion];

    const nuevoTexto = prompt(
        "Escribe o modifica el contenido de esta sección:",
        textoActual.trim()
    );

    // Si el usuario cancela el prompt, no hacemos cambios
    if (nuevoTexto === null) return;

    // Guardamos el texto editado en el navegador
    localStorage.setItem(claveStorage, nuevoTexto);

    // Volvemos a cargar la pestaña activa para ver el cambio reflejado
    const botones = document.querySelectorAll(".opcion-navbar");
    if (botones[indiceActivo]) {
        botones[indiceActivo].click();
    }
}


// ==========================================
// 7. VOLVER A LA PÁGINA PRINCIPAL
// ==========================================
function mostrarInicio() {
    document.getElementById("inicio").classList.remove("oculto");
    document.getElementById("aprendices").classList.remove("oculto");
    document.getElementById("perfil").classList.add("oculto");
    window.scrollTo(0, 0);
}


// ==========================================
// 8. INICIALIZAR LA APLICACIÓN
// ==========================================
cargarEstudiantes();