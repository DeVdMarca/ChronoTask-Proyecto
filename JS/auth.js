// =========================================================
// LÓGICA EXCLUSIVA PARA LOGIN.HTML (ROBOT NEÓN + AUTH API)
// =========================================================

const BASE_URL = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ? "http://localhost:8080"
    : "https://chronotask-proyecto.onrender.com";

const API_AUTH_URL = `${BASE_URL}/api/auth`;

// 1. INTERACCIÓN DEL CORDÓN CON CAMBIO DE COLOR EN CADA TIRÓN
const escenaLogin = document.getElementById("escenaLoginRobot");
const cordonRobot = document.getElementById("cordonRobot");
const textoInstruccion = document.getElementById("instruccionRobot");

// Paleta de colores neón que rotan cada vez que jalas el cordón
const temasNeon = [
    { nombre: "Verde Esmeralda", principal: "#10b981", secundario: "#06b6d4", rgb: "16, 185, 129" },
    { nombre: "Cian Cibernético", principal: "#22d3ee", secundario: "#3b82f6", rgb: "34, 211, 238" },
    { nombre: "Fucsia Neón", principal: "#e879f9", secundario: "#ec4899", rgb: "232, 121, 249" },
    { nombre: "Ámbar Solar", principal: "#f59e0b", secundario: "#ef4444", rgb: "245, 158, 11" }
];

let indiceColor = -1; // -1 = lámpara apagada

if (cordonRobot && escenaLogin) {
    cordonRobot.addEventListener("click", () => {
        // Animación física de bajar y subir el cordón
        cordonRobot.classList.remove("cordon-jalado");
        void cordonRobot.offsetWidth;
        cordonRobot.classList.add("cordon-jalado");

        indiceColor++;

        // Si ya pasó por todos los colores, apaga la lámpara y reinicia
        if (indiceColor >= temasNeon.length) {
            indiceColor = -1;
            escenaLogin.classList.remove("sistema-encendido");
            if (textoInstruccion) {
                textoInstruccion.innerHTML = '<i class="bi bi-hand-index-thumb me-1"></i>Jala el cordón para encender y cambiar color';
            }
            return;
        }

        // Aplica el nuevo color neón a las variables CSS
        const tema = temasNeon[indiceColor];
        document.documentElement.style.setProperty("--neon-principal", tema.principal);
        document.documentElement.style.setProperty("--neon-secundario", tema.secundario);
        document.documentElement.style.setProperty("--neon-rgb", tema.rgb);

        escenaLogin.classList.add("sistema-encendido");

        if (textoInstruccion) {
            textoInstruccion.innerHTML = `<i class="bi bi-lightbulb-fill me-1" style="color:${tema.principal}"></i>Modo: <strong>${tema.nombre}</strong> (jala de nuevo para cambiar)`;
        }
    });
}


// 2. FUNCIÓN PARA MOSTRAR ALERTAS DENTRO DEL LOGIN
function mostrarMensajeAuth(texto, tipo = "danger") {
    const alerta = document.getElementById("alertaAuth");
    if (!alerta) return;
    alerta.className = `alert alert-${tipo} py-2 small`;
    alerta.textContent = texto;
    alerta.classList.remove("d-none");
}

// 3. ACCESIBILIDAD: MOSTRAR / OCULTAR CONTRASEÑA CON EL ÍCONO DE OJO
document.querySelectorAll(".toggle-password").forEach((boton) => {
    boton.addEventListener("click", () => {
        const input = document.getElementById(boton.dataset.target);
        const icono = boton.querySelector("i");
        if (!input) return;

        const esPassword = input.type === "password";
        input.type = esPassword ? "text" : "password";
        icono.className = esPassword ? "bi bi-eye-slash-fill" : "bi bi-eye";
    });
});

// 4. REGLAS DE VALIDACIÓN EN TIEMPO REAL
const regexSoloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/;
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const regexPasswordSegura = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#._-]).{8,}$/;

function alternarErrorCampo(input, divError, esValido) {
    if (!input || !divError) return esValido;
    if (esValido) {
        input.classList.remove("input-error");
        divError.classList.add("d-none");
    } else {
        input.classList.add("input-error");
        divError.classList.remove("d-none");
    }
    return esValido;
}

const inputRegNombre = document.getElementById("regNombre");
const errorRegNombre = document.getElementById("errorRegNombre");
if (inputRegNombre) {
    inputRegNombre.addEventListener("input", () => {
        const valor = inputRegNombre.value.trim();
        const valido = valor.length > 0 && regexSoloLetras.test(valor);
        alternarErrorCampo(inputRegNombre, errorRegNombre, valido);
    });
}

const inputRegEmail = document.getElementById("regEmail");
const errorRegEmail = document.getElementById("errorRegEmail");
if (inputRegEmail) {
    inputRegEmail.addEventListener("input", () => {
        const valido = regexEmail.test(inputRegEmail.value.trim());
        alternarErrorCampo(inputRegEmail, errorRegEmail, valido);
    });
}

const inputRegPassword = document.getElementById("regPassword");
const errorRegPassword = document.getElementById("errorRegPassword");
if (inputRegPassword) {
    inputRegPassword.addEventListener("input", () => {
        const valido = regexPasswordSegura.test(inputRegPassword.value);
        alternarErrorCampo(inputRegPassword, errorRegPassword, valido);
    });
}

// 5. FORMULARIO DE REGISTRO (CREAR CUENTA)
const formRegister = document.getElementById("formRegister");
if (formRegister) {
    formRegister.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nombreVal = inputRegNombre.value.trim();
        const emailVal = inputRegEmail.value.trim();
        const passVal = inputRegPassword.value;

        const nombreOk = alternarErrorCampo(inputRegNombre, errorRegNombre, nombreVal.length > 0 && regexSoloLetras.test(nombreVal));
        const emailOk = alternarErrorCampo(inputRegEmail, errorRegEmail, regexEmail.test(emailVal));
        const passOk = alternarErrorCampo(inputRegPassword, errorRegPassword, regexPasswordSegura.test(passVal));

        if (!nombreOk || !emailOk || !passOk) {
            mostrarMensajeAuth("Corrige los campos marcados en rojo antes de continuar.", "danger");
            return;
        }

        try {
            const respuesta = await fetch(`${API_AUTH_URL}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre: nombreVal, email: emailVal, password: passVal })
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                mostrarMensajeAuth(resultado.error || "No se pudo crear la cuenta.", "danger");
                return;
            }

            localStorage.setItem("chronoUsuarioActivo", JSON.stringify(resultado));
            mostrarMensajeAuth(resultado.mensaje || "¡Cuenta creada! Entrando...", "success");
            setTimeout(() => { window.location.href = "index.html"; }, 800);

        } catch (error) {
            mostrarMensajeAuth("Error de conexión: verifica que tu servidor Java esté corriendo en el puerto 8080.", "warning");
        }
    });
}

// 6. FORMULARIO DE INICIO DE SESIÓN (LOGIN)
const formLogin = document.getElementById("formLogin");
const inputLoginEmail = document.getElementById("loginEmail");
const errorLoginEmail = document.getElementById("errorLoginEmail");

if (formLogin) {
    formLogin.addEventListener("submit", async (e) => {
        e.preventDefault();

        const emailVal = inputLoginEmail.value.trim();
        const passwordVal = document.getElementById("loginPassword").value;

        const emailOk = alternarErrorCampo(inputLoginEmail, errorLoginEmail, regexEmail.test(emailVal));
        if (!emailOk || !passwordVal) {
            mostrarMensajeAuth("Ingresa un correo válido y tu contraseña.", "danger");
            return;
        }

        try {
            const respuesta = await fetch(`${API_AUTH_URL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: emailVal, password: passwordVal })
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                mostrarMensajeAuth(resultado.error || "Correo o contraseña incorrectos.", "danger");
                return;
            }

            localStorage.setItem("chronoUsuarioActivo", JSON.stringify(resultado));
            mostrarMensajeAuth("¡Acceso concedido! Cargando centro de mando...", "success");
            setTimeout(() => { window.location.href = "index.html"; }, 700);

        } catch (error) {
            mostrarMensajeAuth("Error de conexión: verifica que tu servidor Java esté corriendo en el puerto 8080.", "warning");
        }
    });
}