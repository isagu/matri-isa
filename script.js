// Contador de matrículas
let contadorMatricula = 1;

// Referencias al DOM
const form = document.getElementById('form-matricula');
const tabla = document.querySelector('#tabla-estudiantes tbody');
const mensajeError = document.getElementById('mensaje-error');
const btnLimpiar = document.getElementById('limpiar');

// Escuchar el evento submit del formulario
form.addEventListener('submit', function (e) {
    e.preventDefault(); // Evita recargar la página

    // Capturar los valores
    const nombre = document.getElementById('nombre').value.trim();
    const cedula = document.getElementById('cedula').value.trim();
    const fecha = document.getElementById('fecha').value;
    const grado = document.getElementById('grado').value;
    const encargado = document.getElementById('encargado').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const seccionRadio = document.querySelector('input[name="seccion"]:checked');

    // Validar campos obligatorios
    if (!nombre || !cedula || !encargado || !telefono || !seccionRadio) {
        mostrarError('⚠️ Por favor, complete todos los campos obligatorios.');
        return;
    }

    // Validar teléfono simple (solo números y mínimo 8 dígitos)
    const regexTelefono = /^[0-9]{8,}$/;
    if (!regexTelefono.test(telefono)) {
        mostrarError('📞 El teléfono debe tener al menos 8 dígitos numéricos.');
        return;
    }

    mensajeError.textContent = '';

    // Crear una nueva fila en la tabla
    const fila = document.createElement('tr');
    fila.innerHTML = `
    <td>${contadorMatricula++}</td>
    <td>${escapeHtml(nombre)}</td>
    <td>${escapeHtml(cedula)}</td>
    <td>${fecha || '-'}</td>
    <td>${escapeHtml(grado || '-')}</td>
    <td>${escapeHtml(encargado)}</td>
    <td>${escapeHtml(telefono)}</td>
    <td>${escapeHtml(correo || '-')}</td>
    <td>${escapeHtml(seccionRadio.value)}</td>
  `;

    tabla.appendChild(fila);

    // Mostrar ventana emergente de confirmación
    alert(`✅ Estudiante "${nombre}" matriculado correctamente en el grado  ${grado || '-'} sección ${seccionRadio.value}.ᕙ( •̀ ᗜ •́ )ᕗ`);

    // Pequeña animación al agregar
    fila.style.backgroundColor = '#d4f8d4';
    setTimeout(() => (fila.style.backgroundColor = ''), 800);

    // Limpiar el formulario
    form.reset();
    mensajeError.textContent = '';
});

// Escuchar el botón "Limpiar"
btnLimpiar.addEventListener('click', function () {
    // Confirmación antes de eliminar
    const confirmar = confirm(" ¿Deseas eliminar todas las matrículas registradas y limpiar el formulario? (╹-╹)? ");
    if (!confirmar) return;

    // Limpia el formulario
    form.reset();
    mensajeError.textContent = '';

    // Borra todas las filas de la tabla
    tabla.innerHTML = '';

    // Deseleccionar radios por si acaso
    const radios = document.querySelectorAll('input[name="seccion"]');
    radios.forEach(radio => radio.checked = false);

    // Reinicia el contador de matrículas
    contadorMatricula = 1;

    // Mensaje informativo
    alert(" Se han eliminado todas las matrículas y el formulario ha sido limpiado. ദ്ദി(ᵔᗜᵔ)");
});

// Función para mostrar errores con estilo
function mostrarError(mensaje) {
    mensajeError.textContent = mensaje;
    mensajeError.style.animation = 'parpadeo 0.5s';
    setTimeout(() => (mensajeError.style.animation = ''), 500);
}

// Animación de parpadeo del mensaje (inserta solo una vez)
(function insertarAnimacionParpadeo() {
    if (document.getElementById('estilo-parpadeo')) return;
    const estiloAnimacion = document.createElement('style');
    estiloAnimacion.id = 'estilo-parpadeo';
    estiloAnimacion.innerHTML = `
  @keyframes parpadeo {
    0% { opacity: 1; }
    50% { opacity: 0.3; }
    100% { opacity: 1; }
  }`;
    document.head.appendChild(estiloAnimacion);
})();

// Pequeña función para evitar inyección de HTML al insertar texto en la tabla
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return String(text).replace(/[&<>"']/g, function (m) { return map[m]; });
}
