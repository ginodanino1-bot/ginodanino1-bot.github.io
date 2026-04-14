const datos = [
    {
        foto: "https://via.placeholder.com/300x150/007BFF/FFFFFF?text=Sagrado+Corazon",
        centro: "LA SALLE SAGRADO CORAZÓN",
        accion: "OPERACIÓN KILO",
        descripcion: "Recogida, selección, embalaje, pesaje, rotulado, etc. de los productos de la Operación Kilo."
    },
    {
        foto: "https://via.placeholder.com/300x150/28A745/FFFFFF?text=Seu+d'Urgell",
        centro: "La Salle La Seu d'Urgell",
        accion: "Captura la Vida: Fotografía Móvil Intergeneracional",
        descripcion: "El proyecto \"Captura la Vida\" es una iniciativa de Aprendizaje y Servicio (ApS) impulsada por el alumnado del CFGS de Marketing y Publicidad, que tiene como objetivo organizar e impartir un taller de fotografía con teléfono móvil dirigido a personas jubiladas del municipio. La actividad combina aprendizaje técnico y creativo con un servicio comunitario que fomenta la inclusión digital, la comunicación intergeneracional y la participación social activa."
    },
    {
        foto: "https://via.placeholder.com/300x150/DC3545/FFFFFF?text=Seu+d'Urgell",
        centro: "La Salle La Seu d'Urgell",
        accion: "Proyecto Uniraid",
        descripcion: "UNIRAID es una aventura solidaria y formativa dirigida principalmente a estudiantes universitarios, que consiste en recorrer Marruecos en un coche antiguo (de más de 20 años) durante una semana, navegando con brújula y roadbook, sin GPS ni ayuda externa. Su objetivo no es la velocidad, sino la superación personal, el trabajo en equipo y la solidaridad, ya que cada equipo transporta y entrega material solidario en aldeas y escuelas del desierto."
    },
    {
        foto: "https://via.placeholder.com/300x150/FFC107/FFFFFF?text=Mollerussa",
        centro: "La Salle Mollerussa",
        accion: "SOLIDARIDAD Y DEPORTE \"Torneo solidario a favor de PROYDE\"",
        descripcion: "Es un proyecto que implica la planificación, organización y ejecución de un torneo deportivo multidisciplinar con el objetivo de recaudar fondos o apoyar uno de los proyectos de la ONG PROYDE."
    },
    {
        foto: "https://via.placeholder.com/300x150/17A2B8/FFFFFF?text=Mollerussa",
        centro: "La Salle Mollerussa",
        accion: "MERCADO SOLIDARIO DE NAVIDAD",
        descripcion: "El alumnado de Ciclos Formativos participa activamente en la organización, montaje y dinamización del Mercado Solidario de Navidad de la escuela, en colaboración con el equipo de Pastoral. Otros grupos de alumnos dinamizaron talleres y actividades lúdicas. Este proyecto se convirtió en un espacio de encuentro y fraternidad, contribuyendo a una causa social."
    },
    {
        foto: "https://via.placeholder.com/300x150/6610F2/FFFFFF?text=Seu+d'Urgell",
        centro: "La Salle La Seu d'Urgell",
        accion: "Campaña publicitaria de \"La Encesa Solidària\"",
        descripcion: "El Proyecto APS: Campaña publicitaria de \"La Encesa Solidària\" es una iniciativa educativa en la que los alumnos de Marketing y Publicidad diseñan y ejecutan una campaña real para dar visibilidad a un acto que el colegio organiza cada año para recaudar fondos destinados a proyectos de Proide en Togo. Implica a toda la comunidad educativa."
    },
    {
        foto: "https://via.placeholder.com/300x150/E83E8C/FFFFFF?text=Sagrado+Corazon",
        centro: "LA SALLE SAGRADO CORAZÓN",
        accion: "ACTIVIDAD DE SERVICIO DEL PROYECTO RUTA PEREGRINA",
        descripcion: "El proyecto de Ruta Peregrina, está destinado a alumnos de 2º CFGS y consiste en tres momentos a lo largo del curso, destinados cada uno a promocionar los tres pilares de FE, FRATERNIDAD y SERVICIO. En la actividad de servicio, los alumnos voluntarios hacen distintas actividades relacionadas con la ayuda a los demás."
    },
    {
        foto: "https://via.placeholder.com/300x150/FD7E14/FFFFFF?text=Sagrado+Corazon",
        centro: "LA SALLE SAGRADO CORAZÓN",
        accion: "LA SALLE ACTIVA",
        descripcion: "Actividades deportivas en todas las secciones del colegio: Día del Deporte, Navidad, Carrera contra la Leucemia Infantil, etc."
    },
    {
        foto: "https://via.placeholder.com/300x150/20C997/FFFFFF?text=Virlecha",
        centro: "La Salle Virlecha",
        accion: "Mercadillo solidario",
        descripcion: "Se ha realizado un mercadillo en el colegio usando metodología NCA y el dinero recaudado se destina a una ONG."
    },
    {
        foto: "https://via.placeholder.com/300x150/343A40/FFFFFF?text=Virlecha",
        centro: "La Salle Virlecha",
        accion: "Tienda Física",
        descripcion: "El alumnado de comercio creó una tienda física en la asociación ADIPA para que las personas con discapacidad aprendieran su funcionamiento."
    },
    {
        foto: "https://via.placeholder.com/300x150/6C757D/FFFFFF?text=Virlecha",
        centro: "La Salle Virlecha",
        accion: "Parque biosaludable",
        descripcion: "El alumnado de carrocería construye maquinaria de ejercicios para que sean usadas por personas con discapacidad."
    },
    {
        foto: "https://via.placeholder.com/300x150/007BFF/FFFFFF?text=Virgen+del+Mar",
        centro: "COLEGIO LA SALLE VIRGEN DEL MAR",
        accion: "JUEGATERAPIA",
        descripcion: "Acompañamiento de pacientes pediátricos en el hospital Torrecárdenas dos horas por semana. La actividad consiste en llevar a los niños al cine disney y volver a llevarlos a su habitación."
    }
];

// 2. Referencias al DOM
const container = document.getElementById('cards-container');
const inputBusqueda = document.getElementById('input-busqueda');
const selectCentro = document.getElementById('select-centro');
const selectAccion = document.getElementById('select-accion');
const btnBuscar = document.getElementById('btn-buscar');

// 3. Función para renderizar las cards en el HTML
function renderizarCards(arrayDatos) {
    container.innerHTML = ""; // Limpiar el contenedor

    if (arrayDatos.length === 0) {
        container.innerHTML = "<p>No se encontraron resultados.</p>";
        return;
    }

    arrayDatos.forEach(item => {
        const cardHTML = `
            <div class="card">
                <img src="${item.foto}" alt="${item.centro}">
                <h3>${item.centro}</h3>
                <h4>${item.accion}</h4>
                <p>${item.descripcion}</p>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

// 4. Función para poblar los selects dinámicamente sin duplicados
function poblarSelects() {
    const centros = [...new Set(datos.map(item => item.centro))];
    const acciones = [...new Set(datos.map(item => item.accion))];

    centros.forEach(centro => {
        selectCentro.innerHTML += `<option value="${centro}">${centro}</option>`;
    });

    acciones.forEach(accion => {
        selectAccion.innerHTML += `<option value="${accion}">${accion}</option>`;
    });
}

// 5. Función principal de filtrado
function filtrarDatos() {
    const texto = inputBusqueda.value.toLowerCase();
    const centroElegido = selectCentro.value;
    const accionElegida = selectAccion.value;

    const datosFiltrados = datos.filter(item => {
        // Verifica si el texto buscado está en el nombre del centro o en la acción
        const coincideTexto = item.centro.toLowerCase().includes(texto) ||
            item.accion.toLowerCase().includes(texto);

        // Verifica si coincide con el select (si está vacío, significa "Todos")
        const coincideCentro = centroElegido === "" || item.centro === centroElegido;
        const coincideAccion = accionElegida === "" || item.accion === accionElegida;

        return coincideTexto && coincideCentro && coincideAccion;
    });

    renderizarCards(datosFiltrados);
}

// 6. Inicializar la app
poblarSelects();
renderizarCards(datos);

// 7. Eventos
btnBuscar.addEventListener('click', filtrarDatos);

// Opcional: Que también filtre al presionar "Enter" en el input text
inputBusqueda.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        filtrarDatos();
    }
});