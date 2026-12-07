# ⚡ ChronoTask — Gestor Inteligente de Tareas Full-Stack

**ChronoTask** es una aplicación web Full-Stack de productividad y gestión de misiones con estética *Cyber-Neón / Digital Brain*. Permite organizar actividades por carpetas, ejecutar sesiones de concentración profunda (Modo Enfoque), gestionar subtareas, visualizar vencimientos en un calendario interactivo y sincronizar toda la información de forma persistente por usuario en **PostgreSQL**.

---
deploy
--
https://devdmarca.github.io/ChronoTask-Proyecto/

render: https://chronotask-web.onrender.com

## 🚀 Características Principales

* **Autenticación y Gestión de Usuarios:** Registro e inicio de sesión seguro con pantalla interactiva, validación de credenciales y protección de rutas mediante sesión activa (`sesion.js`).
* **CRUD Completo en PostgreSQL:** Creación, consulta filtrada por usuario, edición de detalles/checklists, cambio de estado (`PORHACER` / `DONE`) y eliminación de tareas conectadas a una API REST en **Spring Boot**.
* **Protocolo de Enfoque Neural (Modo Enfoque):**
  * Temporizador configurable (`25`, `45` y `60` minutos) con controles de inicio, pausa y reinicio.
  * Edición de notas/descripción y checklist interactiva de subtareas persistentes en base de datos.
  * **Captura Rápida de Distracciones:** Permite anotar ideas emergentes sin salir de la sesión, heredando automáticamente la carpeta de la misión actual con 24 horas de margen.
* **Sistema de Gamificación (Núcleo XP):** Barra de sincronización dinámica y subida de nivel según el impacto (`Baja`, `Media`, `Alta`) de las tareas completadas.
* **Terminal Jarvis (Comandos de Texto y Voz):** Consola integrada para crear, filtrar o iniciar enfoque mediante comandos rápidos y reconocimiento de voz.
* **Organización Visual y Calendario:** Filtrado por nodos de carpeta, radar crítico de tareas próximas a vencer (`< 24h`) y calendario mensual interactivo que resalta los días con entregas programadas.

---

## 🛠️ Stack Tecnológico

### Frontend
* **HTML5 & CSS3:** Diseño responsivo personalizado con estética neón, animaciones CSS y alto contraste.
* **Bootstrap 5.3 & Bootstrap Icons:** Sistema de rejilla, modales interactivos, Offcanvas de perfil y componentes adaptables.
* **JavaScript (ES6+):** Programación orientada a objetos (`TaskManager`), consumo de API REST con `fetch` (`async/await`) y manipulación dinámica del DOM.

### Backend & Base de Datos
* **Java 17+ & Spring Boot:** Arquitectura en capas (`Controller`, `Service`, `Repository`, `Model`) exponiendo endpoints RESTful (`/api/auth` y `/api/tasks`).
* **Spring Data JPA / Hibernate:** Mapeo objeto-relacional y persistencia automática de entidades (`Usuario` y `Tarea`).
* **PostgreSQL:** Base de datos relacional para el almacenamiento seguro y persistente de cuentas y tareas por usuario.

---

## 📂 Estructura del Proyecto

```text
ChronoTask-Proyecto/
├── index.html              # Tablero principal (Núcleo XP, Formulario, Matriz y Modales)
├── login.html              # Vista de inicio de sesión y registro con lámpara interactiva
├── css/
│   ├── style.css           # Estilos principales, bordes LED neón y calendario
│   └── login.css           # Estilos y animaciones de la vista de autenticación
├── JS/
│   ├── auth.js             # Lógica de registro e inicio de sesión contra el backend
│   ├── sesion.js           # Guardián de sesión activa y puente fetch hacia Spring Boot
│   ├── taskManager.js      # Clase TaskManager para gestión y sincronización de tareas
│   └── app.js              # Controlador de interfaz, Modo Enfoque, Jarvis y XP
└── backend/                # Proyecto Spring Boot (Maven, JPA y conexión PostgreSQL)
```

---

## ⚙️ Instalación y Ejecución Local

### 1. Base de Datos (PostgreSQL)
1. Crea una base de datos en PostgreSQL llamada `chronotask_db`.
2. Configura tus credenciales en el archivo `src/main/resources/application.properties` del backend:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/chronotask_db
   spring.datasource.username=tu_usuario
   spring.datasource.password=tu_contraseña
   spring.jpa.hibernate.ddl-auto=update
   ```

### 2. Backend (Spring Boot)
1. Abre la carpeta del backend en **IntelliJ IDEA** (o tu IDE preferido).
2. Ejecuta la clase principal `BackendApplication` (el servidor iniciará en `http://localhost:8080`).

### 3. Frontend
1. Abre la carpeta raíz en **VS Code**.
2. Inicia un servidor local (con **Live Server** o ejecutando `python -m http.server 5500` en la terminal).
3. Ingresa en tu navegador a `http://localhost:5500/login.html`, crea tu cuenta y comienza a gestionar tus misiones.

---

## 👨‍💻 Autor

**David Ricardo Marca Salazar**  
*Junior Full-Stack Java Developer 




