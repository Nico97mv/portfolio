// ================= MENU =================

//Función que aplica el estilo a la opción seleccionada
function seleccionar(link) {
    var opciones = document.querySelectorAll('#links a');
    opciones.forEach(op => op.className = "");
    link.className = "seleccionado";

    // Ocultar menú responsive
    var x = document.getElementById("nav");
    x.className = "";
}

// Mostrar menú responsive
function responsiveMenu() {
    var x = document.getElementById("nav");
    x.className = (x.className === "") ? "responsive" : "";
}

// ================= SKILLS =================

window.onscroll = function () {
    efectoHabilidades();
};

function efectoHabilidades() {
    var skills = document.getElementById("skills");
    if (!skills) return;

    var distancia = window.innerHeight - skills.getBoundingClientRect().top;
    if (distancia >= 300) {
        document.getElementById("html")?.classList.add("barra-progreso1");
        document.getElementById("js")?.classList.add("barra-progreso2");
        document.getElementById("bd")?.classList.add("barra-progreso3");
        document.getElementById("ps")?.classList.add("barra-progreso4");
    }
}

// ================= FORMULARIO =================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("form-contacto");
    if (!form) return;

    const btnEnviar = document.getElementById("btn-enviar");
    const btnTexto = document.getElementById("btn-texto");
    const btnSpinner = document.getElementById("btn-spinner");
    const mensajeExito = document.getElementById("mensaje-exito");
    const mensajeError = document.getElementById("mensaje-error");
    const toast = document.getElementById("toast");

    const FORMSPREE_URL = "https://formspree.io/f/xpqqwbqp";

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        btnEnviar.disabled = true;
        btnTexto.style.display = "none";
        btnSpinner.style.display = "inline";
        mensajeExito.style.display = "none";
        mensajeError.style.display = "none";

        try {
            const response = await fetch(FORMSPREE_URL, {
                method: "POST",
                body: new FormData(form),
                headers: { "Accept": "application/json" }
            });

            if (!response.ok) throw new Error();

            form.reset();
            mensajeExito.style.display = "block";

            toast.classList.add("show");
            setTimeout(() => toast.classList.remove("show"), 3000);

        } catch (error) {
            mensajeError.style.display = "block";
        } finally {
            btnEnviar.disabled = false;
            btnTexto.style.display = "inline";
            btnSpinner.style.display = "none";
        }
    });
});
