
// GESTIÓN DE SESIÓN EN INDEX.HTML (OFFCANVAS)


// 1. Verificación inmediata antes de cargar el resto de la página
const sesionRaw = localStorage.getItem("chronoUsuarioActivo");
if (!sesionRaw) {
    window.location.replace("login.html"); // Redirige sin dejar volver con el botón "Atrás"
}

// Exponemos el usuario activo globalmente para que TaskManager lo use al pedir tareas a Java
window.USUARIO_ACTIVO = sesionRaw ? JSON.parse(sesionRaw) : null;

// 2. Rellena perfil en el Offcanvas y configurar el botón Cerrar Sesión
document.addEventListener("DOMContentLoaded", () => {
    if (!window.USUARIO_ACTIVO) return;

    const elNombre = document.getElementById("nombreUsuarioOffcanvas");
    const elEmail = document.getElementById("emailUsuarioOffcanvas");

    if (elNombre) elNombre.textContent = window.USUARIO_ACTIVO.nombre || "Agente";
    if (elEmail) elEmail.textContent = window.USUARIO_ACTIVO.email || "";

    const btnCerrarSesion = document.getElementById("btnCerrarSesion");
    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", () => {
            localStorage.removeItem("chronoUsuarioActivo");
            window.location.replace("login.html");
        });
    }
});


// PUENTE DE CONEXIÓN: TAREAS CON SPRING BOOT + POSTGRESQL

const TASKS_BASE_URL = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ? "http://localhost:8080"
    : "https://chronotask-proyecto.onrender.com";

const API_TASKS_URL = `${TASKS_BASE_URL}/api/tasks`;

// 1. Traer todas las tareas del usuario conectado desde PostgreSQL
window.cargarTareasDesdeBackend = async function () {
    if (!window.USUARIO_ACTIVO || !window.USUARIO_ACTIVO.userId) return [];

    try {
        const res = await fetch(`${API_TASKS_URL}/user/${window.USUARIO_ACTIVO.userId}`);
        if (!res.ok) return [];

        const tareasBackend = await res.json();

       
        return tareasBackend.map(t => ({
            id: t.id,
            titulo: t.titulo,
            descripcion: t.descripcion || "",
            impacto: t.impacto,
            carpeta: t.carpeta,
            status: t.status,
            fecha: t.fecha,
            checklist: t.checklistJson ? JSON.parse(t.checklistJson) : []
        }));
    } catch (error) {
        console.error("Error al cargar tareas desde PostgreSQL:", error);
        return [];
    }
};

// 2. Guardar la tarea nueva en PostgreSQL
window.crearTareaEnBackend = async function (tarea) {
    if (!window.USUARIO_ACTIVO) return null;

    const payload = {
        titulo: tarea.titulo,
        descripcion: tarea.descripcion || "",
        impacto: tarea.impacto,
        carpeta: tarea.carpeta,
        status: tarea.status || "PORHACER",
        fecha: tarea.fecha,
        checklistJson: JSON.stringify(tarea.checklist || [])
    };

    const res = await fetch(`${API_TASKS_URL}/user/${window.USUARIO_ACTIVO.userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    if (!res.ok) return null;
    const guardada = await res.json();
    return {
        ...guardada,
        checklist: guardada.checklistJson ? JSON.parse(guardada.checklistJson) : []
    };
};

// 3. Actualiza una tarea en PostgreSQL (completar DONE, editar descripción o checklist)
window.actualizarTareaEnBackend = async function (tarea) {
    const payload = {
        titulo: tarea.titulo,
        descripcion: tarea.descripcion || "",
        impacto: tarea.impacto,
        carpeta: tarea.carpeta,
        status: tarea.status,
        fecha: tarea.fecha,
        checklistJson: JSON.stringify(tarea.checklist || [])
    };

    await fetch(`${API_TASKS_URL}/${tarea.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });
};

// 4. Eliminar una tarea de PostgreSQL
window.eliminarTareaEnBackend = async function (taskId) {
    await fetch(`${API_TASKS_URL}/${taskId}`, {
        method: "DELETE"
    });
};

