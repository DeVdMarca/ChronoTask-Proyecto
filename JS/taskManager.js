class TaskManager {
    constructor(currentId = 0) {
        // Ya no leemos de localStorage; arrancamos limpio para cargar desde PostgreSQL
        this.tasks = [];
        this.currentId = currentId;
    }

    // 1. Carga todas las tareas del usuario conectado desde PostgreSQL
    async cargarDesdeServidor() {
        if (typeof window.cargarTareasDesdeBackend !== "function") return;

        const tareasServidor = await window.cargarTareasDesdeBackend();

        // Mantenemos compatibilidad total con los nombres de propiedades que usa tu app.js
        this.tasks = tareasServidor.map(t => ({
            id: t.id,
            name: t.titulo,
            titulo: t.titulo,
            description: t.descripcion || "",
            descripcion: t.descripcion || "",
            dueDate: t.fecha,
            fecha: t.fecha,
            status: t.status,
            carpeta: t.carpeta,
            impacto: t.impacto,
            checklist: t.checklist || []
        }));

        if (this.tasks.length > 0) {
            this.currentId = Math.max(...this.tasks.map(t => Number(t.id)));
        }
    }

    // 2. Crea la tarea en PostgreSQL y la agrega a la lista en pantalla
    async addTask(name, description = "", dueDate = "", status = "PORHACER", carpeta = "Personal", impacto = "media") {
        const datosTarea = {
            titulo: name,
            descripcion: description,
            fecha: dueDate,
            status: status,
            carpeta: carpeta,
            impacto: impacto,
            checklist: []
        };

        // Guardamos en Spring Boot + PostgreSQL para obtener el ID real de la base de datos
        const guardada = await window.crearTareaEnBackend(datosTarea);

        const nuevaTarea = {
            id: guardada ? guardada.id : ++this.currentId,
            name: name,
            titulo: name,
            description: description,
            descripcion: description,
            dueDate: dueDate,
            fecha: dueDate,
            status: status,
            carpeta: carpeta,
            impacto: impacto,
            checklist: []
        };

        this.tasks.push(nuevaTarea);
        return nuevaTarea;
    }

    // 3. Mantenemos este nombre de método para que app.js siga funcionando al editar checklist, descripción o estado
    async saveToLocalStorage(tareaEspecifica = null) {
        if (typeof window.actualizarTareaEnBackend !== "function") return;

        if (tareaEspecifica) {
            await window.actualizarTareaEnBackend(tareaEspecifica);
        } else {
            // Sincroniza las tareas actuales con PostgreSQL
            for (const tarea of this.tasks) {
                await window.actualizarTareaEnBackend(tarea);
            }
        }
    }

    getTaskById(taskId) {
        let foundTask;
        for (let task of this.tasks) {
            if (Number(task.id) === Number(taskId)) {
                foundTask = task;
            }
        }
        return foundTask;
    }

    // 4. Elimina la tarea tanto de la memoria como de PostgreSQL
    async deleteTask(taskId) {
        const idNumerico = Number(taskId);
        this.tasks = this.tasks.filter(task => Number(task.id) !== idNumerico);

        if (typeof window.eliminarTareaEnBackend === "function") {
            await window.eliminarTareaEnBackend(idNumerico);
        }
    }
}
