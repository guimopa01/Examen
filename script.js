const preguntas = [
  {
    pregunta: "",
    respuestas: [
      "",
      "",
      "",
      ""
    ],
    correcta: 3
  },
  
];


// Función para barajar un array
function barajarArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Barajar el orden de las preguntas
barajarArray(preguntas);

// Barajar las respuestas dentro de cada pregunta y actualizar la respuesta correcta
preguntas.forEach(pregunta => {
    const respuestas = [...pregunta.respuestas];
    const correcta = pregunta.correcta;
    barajarArray(respuestas);
    pregunta.correcta = respuestas.indexOf(pregunta.respuestas[correcta]);
    pregunta.respuestas = respuestas;
});

let indicePregunta = 0;
let preguntaActual = 1;
let respuestasCorrectas = 0;
let inicioCronometro;
let intervaloCronometro;
let tiempoFinal;

function formatearTiempo(milisegundos) {
    const segundosTotales = Math.floor(milisegundos / 1000);
    const horas = Math.floor(segundosTotales / 3600);
    const minutos = Math.floor((segundosTotales % 3600) / 60);
    const segundos = segundosTotales % 60;
    const tiempo = [minutos, segundos]
        .map(valor => String(valor).padStart(2, '0'))
        .join(':');

    return horas > 0 ? `${String(horas).padStart(2, '0')}:${tiempo}` : tiempo;
}

function actualizarCronometro() {
    const tiempoTranscurrido = tiempoFinal ?? performance.now() - inicioCronometro;
    document.getElementById('cronometro').textContent =
        `Tiempo: ${formatearTiempo(tiempoTranscurrido)}`;
}

function iniciarCronometro() {
    clearInterval(intervaloCronometro);
    inicioCronometro = performance.now();
    tiempoFinal = null;
    actualizarCronometro();
    intervaloCronometro = setInterval(actualizarCronometro, 1000);
}

function detenerCronometro() {
    if (tiempoFinal === undefined || tiempoFinal === null) {
        tiempoFinal = performance.now() - inicioCronometro;
        clearInterval(intervaloCronometro);
        actualizarCronometro();
    }
}

// Función para mostrar la pregunta y las respuestas
function mostrarPregunta() {
    const preguntaContainer = document.getElementById('pregunta');
    const respuestasContainer = document.getElementById('respuestas-container');
    const inputContainer = document.getElementById('input-container');
    const respuestaBox = document.getElementById('respuesta-box');
    const respuestaText = document.getElementById('respuesta-text');
    const contadorPregunta = document.getElementById('contador-pregunta');

    preguntaContainer.innerText = preguntas[indicePregunta].pregunta;
    respuestasContainer.innerHTML = '';
    respuestaBox.style.display = 'none';
    contadorPregunta.innerText = `Pregunta ${preguntaActual} de ${preguntas.length}`;
    inputContainer.style.display = 'none';

    preguntas[indicePregunta].respuestas.forEach((respuesta, index) => {
        const respuestaElement = document.createElement('div');
        respuestaElement.classList.add('respuesta');
        respuestaElement.innerText = respuesta;
        respuestaElement.onclick = () => seleccionarRespuesta(index);
        respuestasContainer.appendChild(respuestaElement);
    });
}

// Función para seleccionar la respuesta
function seleccionarRespuesta(respuestaUsuario) {
    const respuestaBox = document.getElementById('respuesta-box');
    const respuestaText = document.getElementById('respuesta-text');
    const respuestasContainer = document.getElementById('respuestas-container');
    const respuestaCorrecta = preguntas[indicePregunta].correcta;
    const opciones = respuestasContainer.children;

    for (let i = 0; i < opciones.length; i++) {
        if (i === respuestaCorrecta) {
            opciones[i].classList.add('correcta');
        } else {
            opciones[i].classList.add('incorrecta');
        }
        opciones[i].onclick = null;
    }

    if (respuestaUsuario === respuestaCorrecta) {
        respuestaText.innerText = "¡Correcto!";
        respuestasCorrectas++;
    } else {
        respuestaText.innerText = `Incorrecto. Respuesta correcta: ${preguntas[indicePregunta].respuestas[respuestaCorrecta]}`;
    }

    respuestaBox.style.display = 'block';

    if (indicePregunta === preguntas.length - 1) {
        detenerCronometro();
    }
}

// Función para avanzar a la siguiente pregunta
function siguientePregunta() {
    indicePregunta++;
    preguntaActual++;

    if (indicePregunta < preguntas.length) {
        mostrarPregunta();
    } else {
        detenerCronometro();
        alert(`Has completado todas las preguntas.\nRespuestas correctas: ${respuestasCorrectas} / ${preguntas.length}\nTiempo: ${formatearTiempo(tiempoFinal)}`);
        // Reiniciar el cuestionario
        indicePregunta = 0;
        preguntaActual = 1;
        respuestasCorrectas = 0;
        barajarArray(preguntas); // Rebarajar preguntas
        preguntas.forEach(pregunta => {
            const respuestas = [...pregunta.respuestas];
            const correcta = pregunta.correcta;
            barajarArray(respuestas);
            pregunta.correcta = respuestas.indexOf(pregunta.respuestas[correcta]);
            pregunta.respuestas = respuestas;
        });
        iniciarCronometro();
        mostrarPregunta();
    }
}

// Inicializar la primera pregunta al cargar la página
window.onload = function() {
  let temaOscuroGuardado = false;
  const botonTema = document.getElementById('theme-toggle');

  try {
    temaOscuroGuardado = localStorage.getItem('modo-oscuro') === 'true';
  } catch (error) {
    // El tema sigue siendo alternable aunque el navegador bloquee el almacenamiento.
  }

  document.body.classList.toggle('modo-oscuro', temaOscuroGuardado);
  actualizarBotonTema(botonTema, temaOscuroGuardado);
  botonTema.addEventListener('click', alternarModoOscuro);
  iniciarCronometro();
  mostrarPregunta();
};

function alternarModoOscuro() {
  const modoOscuroActivo = document.body.classList.toggle('modo-oscuro');
  const botonTema = document.getElementById('theme-toggle');

  try {
    localStorage.setItem('modo-oscuro', modoOscuroActivo);
  } catch (error) {
    // El cambio visual no depende de que se pueda guardar la preferencia.
  }

  actualizarBotonTema(botonTema, modoOscuroActivo);
}

function actualizarBotonTema(boton, modoOscuroActivo) {
  boton.textContent = modoOscuroActivo ? 'Modo Xavi ON' : 'Modo Xavi OFF';
  boton.setAttribute('aria-pressed', modoOscuroActivo);
}



