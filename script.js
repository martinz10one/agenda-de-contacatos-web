// Referencias al DOM
const form = document.getElementById('contacto-form');
const listaContactos = document.getElementById('lista-contactos');
const filtroCategoria = document.getElementById('filtro-categoria');
const indexEdit = document.getElementById('index-edit');

// Cargar datos al iniciar
document.addEventListener('DOMContentLoaded', mostrarContactos);

// Evento para Guardar o Editar
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const contacto = {
        nombre: document.getElementById('nombre').value.trim(),
        telefono: document.getElementById('telefono').value.trim(),
        correo: document.getElementById('correo').value.trim(),
        categoria: document.getElementById('categoria').value
    };

    // Validaciones básicas
    if (!validarCorreo(contacto.correo)) {
        alert("Por favor, ingrese un correo válido.");
        return;
    }

    let contactos = JSON.parse(localStorage.getItem('contactos')) || [];

    if (indexEdit.value === "") {
        // Crear nuevo
        contactos.push(contacto);
    } else {
        // Editar existente
        contactos[indexEdit.value] = contacto;
        indexEdit.value = "";
    }

    localStorage.setItem('contactos', JSON.stringify(contactos));
    form.reset();
    mostrarContactos();
});

// Función para mostrar/renderizar contactos
function mostrarContactos() {
    const contactos = JSON.parse(localStorage.getItem('contactos')) || [];
    const filtro = filtroCategoria.value;
    
    listaContactos.innerHTML = '';

    contactos.forEach((contacto, index) => {
        if (filtro === "Todos" || contacto.categoria === filtro) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${contacto.nombre}</td>
                <td>${contacto.telefono}</td>
                <td>${contacto.correo}</td>
                <td>${contacto.categoria}</td>
                <td>
                    <button class="btn-edit" onclick="prepararEdicion(${index})">Editar</button>
                    <button class="btn-delete" onclick="eliminarContacto(${index})">Eliminar</button>
                </td>
            `;
            listaContactos.appendChild(row);
        }
    });
}

// Eliminar contacto
window.eliminarContacto = (index) => {
    if (confirm("¿Estás seguro de eliminar este contacto?")) {
        let contactos = JSON.parse(localStorage.getItem('contactos'));
        contactos.splice(index, 1);
        localStorage.setItem('contactos', JSON.stringify(contactos));
        mostrarContactos();
    }
};

// Preparar edición (cargar datos al formulario)
window.prepararEdicion = (index) => {
    const contactos = JSON.parse(localStorage.getItem('contactos'));
    const c = contactos[index];

    document.getElementById('nombre').value = c.nombre;
    document.getElementById('telefono').value = c.telefono;
    document.getElementById('correo').value = c.correo;
    document.getElementById('categoria').value = c.categoria;
    indexEdit.value = index;
    document.getElementById('btn-guardar').innerText = "Actualizar Contacto";
};

// Filtro de categoría
filtroCategoria.addEventListener('change', mostrarContactos);

// Validación de formato de correo (Regex)
function validarCorreo(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}