const preguntas = [
  {
    pregunta: "1. ¿Qué es una VPC (Virtual Private Cloud)?",
    respuestas: [
      "Es una red virtual aislada dentro de la nube donde puedes definir direcciones IP, subredes, rutas y políticas de seguridad",
      "Es una red virtual aislada dentro de la región donde defines subredes y tablas de rutas, pero cuyo tráfico hacia Internet y las reglas de cortafuegos se gestionan siempre de forma global fuera de la red",
      "Es una agrupación de instancias EC2 y subredes",
      "Componente de borde conectado a la red que traduce direcciones privadas a públicas para permitir la salida a Internet"
    ],
    correcta: 0
  },

  {
    pregunta: "2. ¿Cuál de las siguientes no es una característica de una VPC?",
    respuestas: [
      "Aislar recursos en capas según seguridad y acceso",
      "Controlar el tráfico entre recursos y hacia Internet",
      "Aplicar políticas de seguridad a nivel de máquina o de subred",
      "Compilar automáticamente el código fuente de aplicaciones serverless"
    ],
    correcta: 3
  },

  {
    pregunta: "3. ¿Para qué es ideal una subred privada?",
    respuestas: [
      "Para exponer páginas web",
      "Para alojar recursos que no deben ser expuestos",
      "Para almacenar cualquier copia de seguridad pública",
      "Para sustituir el DNS público"
    ],
    correcta: 1
  },

  {
    pregunta: "4. ¿Qué es una subred pública?",
    respuestas: [
      "Aquella asociada a una ruta que pasa por un IGW",
      "Aquella que no tiene ninguna ruta hacia el exterior",
      "Aquella donde todas las instancias tienen prohibido usar direcciones IP",
      "Aquella que solo puede contener bases de datos"
    ],
    correcta: 0
  },

  {
    pregunta: "5. ¿Qué es una subred privada?",
    respuestas: [
      "Aquella que no tiene una ruta hacia el exterior",
      "Aquella asociada a una ruta que pasa por un IGW",
      "Aquella donde todas las instancias tienen prohibido usar direcciones IP",
      "Aquella que solo puede contener bases de datos"
    ],
    correcta: 0
  },

  {
    pregunta: "6. ¿Qué pasa si una VPC no tiene un Internet Gateway (IGW)?",
    respuestas: [
      "Las instancias privadas se pueden conectar a Internet",
      "Las VPC sin un IGW no tienen acceso a Internet",
      "AWS asigna automáticamente una IP elástica",
      "El Internet Gateway se queda calvo como Iker"
    ],
    correcta: 1
  },

  {
    pregunta: "7. ¿Cómo viene configurada una VPC por defecto?",
    respuestas: [
      "Viene sin IGW y obliga a crearlo manualmente y configurar lo necesario para poder tener acceso a Internet",
      "Con IGW, aunque se tienen que habilitar las configuraciones en las instancias para el acceso a Internet",
      "Faaaaahhhh",
      "No existen las VPC por defecto, así que tienes que entrar en las VPC configurarlas y vincularlas a la instancia que quieres que tenga acceso a Internet"
    ],
    correcta: 1
  },

  {
    pregunta: "8. En las tablas de rutas, ¿qué representa la ruta 0.0.0.0/0 → IGW en una subred pública?",
    respuestas: [
      "Que todo el tráfico se bloquea y se envía a una subred privada para que todo el tráfico se guarde localmente",
      "Que todo el tráfico no local se envía hacia Internet a través del Internet Gateway indicado",
      "Que solo se permite el tráfico local dentro de la misma subred",
      "Que el tráfico se cifra obligatoriamente con una clave IAM"
    ],
    correcta: 1
  },

  {
    pregunta: "9. ¿Por qué los Internet Gateway van asociados a las VPC?",
    respuestas: [
      "Para hacer posible la comunicación con Internet",
      "Para bloquear el tráfico de Internet",
      "Para hacer competencia con el NAT Gateway",
      "Para cifrar los datos enviados"
    ],
    correcta: 0
  },

  {
    pregunta: "10. ¿Para qué se utilizan las tablas de rutas?",
    respuestas: [
      "Para determinar cómo sale el tráfico de cada subred",
      "Para asignar direcciones IP públicas fijas a cada instancia EC2",
      "Para bloquear direcciones IP sospechosas a nivel de subred",
      "Para almacenar los registros de actividad de las funciones Lambda"
    ],
    correcta: 0
  },

  {
    pregunta: "11. ¿Qué es una IP elástica (EIP)?",
    respuestas: [
      "Es una IP privada que cambia cada vez que se reinicia la instancia",
      "Es una IP pública que no cambia hasta eliminarla",
      "Es una IP privada que nunca cambia hasta eliminarla",
      "Es una IP pública que cambia cada vez que se reinicia la instancia"
    ],
    correcta: 1
  },

  {
    pregunta: "12. ¿Cuándo no son útiles las IP elásticas?",
    respuestas: [
      "Tener una IP pública para una instancia o un servicio",
      "Asociar a una NAT Gateway para salir a Internet",
      "Sustituir una instancia sin cambiar su dirección IP pública",
      "Evitar configurar las reglas de red"
    ],
    correcta: 3
  },

  {
    pregunta: "13. ¿Cuál es la opción incorrecta cuando creas y usas una IP elástica (EIP)?",
    respuestas: [
      "AWS te asigna una y la reserva para tu cuenta",
      "Puedes asociarla a una instancia EC2, a una NAT Gateway o a otros servicios",
      "Esta dirección se mantiene asociada hasta que la desasocias o la liberas",
      "Se libera y se borra automáticamente al apagar AWS"
    ],
    correcta: 3
  },

  {
    pregunta: "14. ¿Qué advertencia importante se destaca sobre el coste de una EIP?",
    respuestas: [
      "Es totalmente gratuita indefinidamente, aunque no esté asociada a ningún recurso",
      "Consume dinero solo por existir",
      "Solo tiene coste si se asocia a una instancia apagada durante más de un año",
      "Se elimina automáticamente si pasa una hora sin tráfico"
    ],
    correcta: 1
  },

  {
    pregunta: "15. ¿Diferencia principal entre IP pública y EIP?",
    respuestas: [
      "La IP pública cambia al reiniciar y no se puede reasignar. La EIP todo lo contrario",
      "La IP pública no cambia al reiniciar y se puede reasignar. La EIP todo lo contrario",
      "Ninguna de las dos tiene coste por existir",
      "Las dos cambian cuando se reinicia el laboratorio AWS"
    ],
    correcta: 0
  },

  {
    pregunta: "16. ¿Desde dónde podemos crear una EIP?",
    respuestas: [
      "Solo desde el servicio IAM",
      "Solo desde EC2",
      "Solo desde VPC",
      "Solo desde EC2 y VPC",
      "Solo desde IAM y EC2",
      "Solo desde IAM y VPC",
      "En los tres porque es un servicio común"
    ],
    correcta: 3
  },

  {
  pregunta: "17. ¿Diferencia entre Internet Gateway y NAT Gateway?",
  respuestas: [
    "IGW da acceso a Internet a subredes públicas y el NAT a las privadas",
    "IGW da acceso a Internet a subredes privadas y el NAT a las públicas",
    "No hay diferencia",
    "Iker mono de feria"
  ],
  correcta: 0
},

{
  pregunta: "18. ¿Cómo es el funcionamiento básico del NAT Gateway y por qué la subred privada no sale directamente a Internet?",
  respuestas: [
    "Se ubica en subred pública con EIP; la privada envía el tráfico al NAT y este al IGW para salir a Internet sin exponer la privada",
    "Se ubica en subred privada con EIP; la privada envía el tráfico directo al IGW y recibe conexiones entrantes desde Internet",
    "Se ubica en subred pública sin EIP; el IGW envía el tráfico al NAT y este lo bloquea dentro de la subred privada",
    "Se ubica en subred privada sin IGW; la privada asigna una IP pública fija a cada instancia para salir directamente"
  ],
  correcta: 0
},

{
  pregunta: "19. En una NAT Gateway, ¿qué ruta tendrá habitualmente la tabla de rutas de la subred privada?",
  respuestas: [
    "0.0.0.0/0 → IGW",
    "0.0.0.0/0 → NAT",
    "10.0.0.0/16 → IGW",
    "10.0.0.0/16 → NAT"
  ],
  correcta: 1
},

{
  pregunta: "20. ¿Cómo fluye la petición al instalar MySQL desde una EC2 en una subred privada con NAT Gateway?",
  respuestas: [
    "La EC2 privada envía la petición directamente al IGW sin pasar por el NAT Gateway",
    "La ruta 0.0.0.0/0 redirige al NAT Gateway, este envía la petición a Internet vía IGW y la respuesta vuelve sin exponer la EC2 privada",
    "La ruta 0.0.0.0/0 redirige al Internet Gateway, este envía la petición a Internet vía NAT y la respuesta vuelve sin exponer la EC2 privada",
    "La descarga falla porque las subredes privadas nunca pueden salir a Internet"
  ],
  correcta: 1
},

{
  pregunta: "21. ¿A qué nivel actúan y cómo evalúan las reglas por defecto los SG y NACL?",
  respuestas: [
    "SG: actúa a nivel de instancia, tiene todo el tráfico denegado por defecto y tiene reglas ALLOW. NACL: actúan a nivel de subred, tienen todo permitido por defecto y reglas ALLOW/DENY",
    "SG: actúa a nivel de instancia, tiene todo permitido por defecto y reglas ALLOW/DENY. NACL: actúan a nivel de subred, tienen todo el tráfico denegado por defecto y reglas ALLOW",
    "SG: actúa a nivel de subred. NACL: actúan a nivel de instancia",
    "Son iguales"
  ],
  correcta: 0
},

{
  pregunta: "22. ¿Qué tipo de filtro tienen los SG y NACL?",
  respuestas: [
    "SG (Stateful) y NACL (Stateless)",
    "SG (Stateless) y NACL (Stateful)",
    "SG y NACL pueden utilizar los mismos filtros",
    "Ninguna es correcta"
  ],
  correcta: 0
},

{
  pregunta: "23. ¿Cómo es la direccionalidad y prioridad en los SG y NACL?",
  respuestas: [
    "SG inbound y sin orden de prioridad. NACL inbound/outbound y prioridad por orden numérico",
    "SG inbound/outbound y sin orden de prioridad. NACL inbound y prioridad por orden numérico",
    "Los dos tienen reglas inbound/outbound. SG sin orden de prioridad y NACL prioridad por orden numérico",
    "Ninguna es correcta"
  ],
  correcta: 2
},

{
  pregunta: "24. ¿Cómo es la granularidad típica en SG y NACL?",
  respuestas: [
    "SG más precisa (grupo de instancias) y NACL global (todas las instancias de la subred)",
    "SG más global (todas las instancias) y NACL más precisa (grupo de instancias de la subred)",
    "Me acabo de inventar lo de granularidad típica",
    "Todas son falsas"
  ],
  correcta: 0
},

{
  pregunta: "25. ¿Cómo es la flexibilidad en los SG y NACL?",
  respuestas: [
    "SG puede asignarse a muchas instancias y NACL solo a una por subred",
    "NACL puede asignarse a varias instancias y SG solo puede usarse una vez",
    "Ninguno de los dos se puede reutilizar",
    "Los dos permiten asignar múltiples NACL y SG"
  ],
  correcta: 0
},

{
  pregunta: "26. ¿Caso de uso típico en SG y NACL?",
  respuestas: [
    "SG: definir accesos de servicios y NACL: bloquear IP concretas o aplicar filtros generales de subred",
    "SG: bloquear explícitamente una IP concreta y NACL: asignar una IP pública elástica",
    "SG gestiona tablas de rutas y NACL ejecutan código",
    "Los dos se utilizan para lo mismo"
  ],
  correcta: 0
},

{
  pregunta: "27. Ejemplo práctico de uso conjunto de SG y NACL (Defense in Depth) en la capa web. ¿Qué configuración corresponde a esta capa?",
  respuestas: [
    "NACL privada, permite HTTP/HTTPS desde cualquier lugar y SSH desde una IP fija",
    "NACL privada, permite HTTP/HTTPS desde cualquier lugar y SSH desde cualquier IP",
    "NACL pública, permite HTTP/HTTPS desde cualquier lugar y SSH desde una IP fija",
    "NACL pública, permite HTTP/HTTPS desde cualquier lugar y SSH desde cualquier IP"
  ],
  correcta: 2
},

{
  pregunta: "28. Ejemplo práctico de uso conjunto de SG y NACL (Defense in Depth) en la capa app. ¿Qué configuración corresponde a esta capa?",
  respuestas: [
    "NACL pública, permite tráfico solo desde SG-Web al puerto 8080",
    "NACL pública, permite tráfico desde cualquier origen al puerto 8080",
    "NACL privada, permite tráfico solo desde SG-Web al puerto 8080",
    "NACL privada, permite tráfico desde cualquier origen al puerto 8080"
  ],
  correcta: 2
},

{
  pregunta: "29. Ejemplo práctico de uso conjunto de SG y NACL (Defense in Depth) en la capa DB. ¿Qué configuración corresponde a esta capa?",
  respuestas: [
    "NACL pública, permite MySQL (3306) solo desde SG-App",
    "NACL pública, permite MySQL (3306) desde SG-Web y SG-App",
    "NACL privada (DB), permite MySQL (3306) solo desde SG-App",
    "NACL privada (DB), permite MySQL (3306) desde SG-Web y SG-App"
  ],
  correcta: 2
},

{
  pregunta: "30. ¿Qué es Lambda?",
  respuestas: [
    "Servicio serverless de funciones pequeñas que se ejecutan ante eventos sin gestionar servidores",
    "Máquina virtual EC2 con sistema operativo manual para bases de datos",
    "Componente de red que traduce direcciones IP privadas a públicas",
    "Cortafuegos stateless aplicado a nivel de subred"
  ],
  correcta: 0
},

{
  pregunta: "31. ¿De qué se encarga Lambda y cuáles son sus puntos fuertes?",
  respuestas: [
    "Escalado automático, gestión de infraestructura, pago por tiempo de uso y fácil integración con otros servicios",
    "Escalado manual, gestión de infraestructura, pago por tiempo de uso y fácil integración con otros servicios",
    "Escalado automático, gestión de clientes, pago por tiempo de uso y fácil integración con otros servicios",
    "Escalado automático, gestión de infraestructura, sin pagos y fácil integración con otros servicios"
  ],
  correcta: 0
},

{
  pregunta: "32. ¿Cuál no es un ejemplo de uso de Lambda?",
  respuestas: [
    "Subida de un archivo a S3",
    "Llamada a una API mediante API Gateway",
    "Evento programado con EventBridge o notificación de otro servicio",
    "Enrutamiento de subredes privadas y bloqueo de IP"
  ],
  correcta: 3
},

{
  pregunta: "33. ¿Cuál no es una característica que condiciona el diseño de Lambda?",
  respuestas: [
    "Funciones stateless",
    "Tiempo de ejecución limitado",
    "Consideraciones de cold start",
    "Configuración manual de IGW"
  ],
  correcta: 3
},

{
  pregunta: "34. ¿Con cuál de estos servicios no se puede integrar Lambda?",
  respuestas: [
    "S3",
    "API Gateway",
    "EventBridge",
    "CloudWatch",
    "NAT Gateway"
  ],
  correcta: 4
},

{
  pregunta: "35. ¿Para qué se utiliza la integración con CloudWatch?",
  respuestas: [
    "Ejecutar funciones en horarios programados o en reacción a eventos del sistema",
    "Exponer la función como endpoint HTTP/REST",
    "Subir y procesar objetos en un bucket",
    "Guardar logs de ejecución y activar alarmas"
  ],
  correcta: 3
},

{
  pregunta: "36. ¿Qué es el rol de ejecución de una función Lambda?",
  respuestas: [
    "Una identidad de IAM que otorga permisos a la función para acceder a otros servicios",
    "Es un tipo de clave que tiene que utilizar la función Lambda para poder acceder a otros servicios",
    "Es un tipo de tabla de rutas",
    "Xavi mono de feria"
  ],
  correcta: 0
}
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



