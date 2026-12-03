class TaskManager{
    constructor(currentId = 0){
        this.tasks = JSON.parse(localStorage.getItem("misTareasGuardadas")) || [];

        if(this.tasks.length > 0 ){
            const maxId= Math.max(...this.tasks.map(t =>t.id));
            this.currentId = maxId;

        } else{
            this.currentId = currentId;
        }
    }



    addTask(name, description = "", dueDate = "", status = "PORHACER", carpeta = "Personal", impacto = "media") {

        this.currentId++;

     const nuevaTarea = {
        id: this.currentId,
        name: name,
        titulo: name,
        description:description,
        descripcion:description,
        dueDate: dueDate,
        fecha: dueDate,
        status: status,
        carpeta:  carpeta,
        impacto: impacto,
        checklist: []
        };

        this.tasks.push(nuevaTarea);
        this.saveToLocalStorage();
        return nuevaTarea;
    }

    saveToLocalStorage(){
        localStorage.setItem("misTareasGuardadas", JSON.stringify(this.tasks));
    }
    getTaskById(taskId){
        return this.tasks.find(t=> t.id === taskId);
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

    deleteTask(taskId) {
        const idNumerico = Number(taskId);
        const newTasks = [];
        for (let task of this.tasks) {
            if (Number(task.id) !== idNumerico) {
                newTasks.push(task);
            }
        }
        this.tasks = newTasks;
    }


    save() {
        const tasksJson = JSON.stringify(this.tasks);
        localStorage.setItem('tasks', tasksJson);

        const currentId = String(this.currentId);
        localStorage.setItem('currentId', currentId);
    }

    load() {
        const tasksJson = localStorage.getItem('tasks');
        if (tasksJson) {
            this.tasks = JSON.parse(tasksJson);
        }

        const currentId = localStorage.getItem('currentId');
        if (currentId) {
            this.currentId = Number(currentId);
        }
    }


}

