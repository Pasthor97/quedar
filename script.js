// Botones
const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");

// Campo oculto
const respuesta = document.getElementById("respuesta");

// Pantallas
const pantallaInicial = 
    document.getElementById("pantalla-inicial");
const pantallaPlanes = 
    document.getElementById("pantalla-planes");
const pantallaFecha =
    document.getElementById("pantalla-fecha");

const btnFecha =
    document.getElementById("btn-fecha");

const inputFecha =
    document.getElementById("fecha");

const inputHora =
    document.getElementById("hora");

const pantallaComentarios =
    document.getElementById("pantalla-comentarios");

const comentarios =
    document.getElementById("comentarios");

const btnEnviar =
    document.getElementById("btn-enviar");

const pantallaFinal =
    document.getElementById("pantalla-final");

const resumenCita =
    document.getElementById("resumen-cita");

    // Playlist
    const musicaFondo = new Audio(
        "audio/fondo.mp3"
    );
    
    const sonidoVictoria = new Audio(
        "audio/victoria.mp3"
    );
    
    const sonidoNo = new Audio(
        "audio/no.mp3"
    );
    
    musicaFondo.loop = true;
    
    musicaFondo.volume = 0.12;
    
    sonidoVictoria.volume = 0.35;
    
    sonidoNo.volume = 0.30;

// Cuando pulse SÍ
btnSi.addEventListener("click", () => {

    sonidoVictoria.currentTime = 0;
    sonidoVictoria.play();

    respuesta.value = "Sí";

    datosCita.respuesta = "Sí";

    pantallaInicial.style.display = "none";

    pantallaPlanes.classList.remove("oculta");

});

// Cuando intente pulsar NO
btnNo.addEventListener("mouseenter", () => {

    sonidoNo.currentTime = 0;
sonidoNo.play();

    const margen = 20;

    const nuevaX =
        Math.random() * (window.innerWidth - btnNo.offsetWidth - margen);

    const nuevaY =
        Math.random() * (window.innerHeight - btnNo.offsetHeight - margen);

    btnNo.style.position = "fixed";
    btnNo.style.left = `${nuevaX}px`;
    btnNo.style.top = `${nuevaY}px`;

});

// Guardaremos los planes elegidos
const datosCita = {
    respuesta: "",
    planes: [],
    fecha: "",
    hora: "",
    comentario: ""
};

// Todos los botones de planes
const planes = document.querySelectorAll(".plan");

// Botón continuar
const btnContinuar =
    document.getElementById("btn-continuar");

planes.forEach(plan => {

    plan.addEventListener("click", () => {

        const nombrePlan = plan.dataset.plan;

        if (plan.classList.contains("seleccionado")) {

            plan.classList.remove("seleccionado");

            const indice =
    datosCita.planes.indexOf(nombrePlan);

            if (indice > -1) {
                datosCita.planes.splice(indice, 1);
            }

        } else {

            plan.classList.add("seleccionado");

            datosCita.planes.push(nombrePlan);

        }

        if (datosCita.planes.length > 0) {
            btnContinuar.classList.remove("oculta");
        } else {
            btnContinuar.classList.add("oculta");
        }

        console.log(datosCita);

    });

});

btnContinuar.addEventListener("click", () => {
    sonidoVictoria.currentTime = 0;
    sonidoVictoria.play();
    pantallaPlanes.classList.add("oculta");
    pantallaFecha.classList.remove("oculta");

});

btnFecha.addEventListener("click", () => {
    sonidoVictoria.currentTime = 0;
    sonidoVictoria.play();
    if (!inputFecha.value || !inputHora.value) {

        alert(
            "Selecciona una fecha y una hora ❤️"
        );

        return;

    }

    const fechaSeleccionada = new Date(inputFecha.value);

    const hoy = new Date();

    hoy.setHours(0, 0, 0, 0);

    if (fechaSeleccionada < hoy) {

        alert(
            "🏍️ La moto corre mucho, pero todavía no es un delorean, no puede viajar al pasado."
        );

        return;

    }

    datosCita.fecha = inputFecha.value;
    datosCita.hora = inputHora.value;
    
    pantallaFecha.style.display = "none";
    
    pantallaComentarios.classList.remove("oculta");

});

const hoy = new Date().toISOString().split("T")[0];

inputFecha.min = hoy;

btnEnviar.addEventListener("click", async () => {
    sonidoVictoria.currentTime = 0;
    sonidoVictoria.play();
    datosCita.comentario =
        comentarios.value;

    try {

        await fetch(
            "https://script.google.com/macros/s/AKfycbw4MASg5tWcYynIw7nrToa9DbNw2VDdhRXVlRauxfcnOj3S0MiHijIA-H6VULea8JoV/exec",
            {
                method: "POST",

                body:
                    JSON.stringify(datosCita)
            }
        );

        resumenCita.innerHTML = `
        <h3>📋 Resumen</h3>
    
        <p>
            <strong>Planes:</strong><br>
            ${datosCita.planes.join(", ")}
        </p>
    
        <p>
            <strong>Fecha:</strong><br>
            ${datosCita.fecha}
        </p>
    
        <p>
            <strong>Hora:</strong><br>
            ${datosCita.hora}
        </p>
    
        <p>
            <strong>Comentario:</strong><br>
            ${datosCita.comentario || "Sin comentarios"}
        </p>
    `;
    
    pantallaComentarios.classList.add("oculta");
    
    pantallaFinal.classList.remove("oculta");
    } catch (error) {

        alert(
            "Ha ocurrido un error al enviar la solicitud 😢"
        );

        console.error(error);

    }

});

  const pantallaBienvenida =
    document.getElementById("pantalla-bienvenida");

const btnEmpezar =
    document.getElementById("btn-empezar");

    btnEmpezar.addEventListener("click", () => {
        musicaFondo.play();
        pantallaBienvenida.classList.add("oculta");
    
        btnNo.style.position = "absolute";
        btnNo.style.left = "";
        btnNo.style.top = "";
    
        pantallaInicial.classList.remove("oculta");
    
    });


    let musicaIniciada = false;

    function reproducirPlaylist() {
    
        if (musicaIniciada) return;
    
        musicaIniciada = true;
    
        musica.src = playlist[indiceCancion];
    
        musica.play();
    
        musica.addEventListener("ended", () => {
    
            indiceCancion++;
    
            if (indiceCancion >= playlist.length) {
                indiceCancion = 0;
            }
    
            musica.src = playlist[indiceCancion];
    
            musica.play();
    
        });
    
    }