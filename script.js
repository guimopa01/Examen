const preguntas = [
  {
    pregunta: "¿Qué es una VPC (Virtual Private Cloud)?",
    respuestas: [
      "Es una red virtual aislada dentro de la nube donde puedes definir direcciones IP, subredes, rutas y políticas de seguridad",
      "Es una red virtual aislada dentro de la región donde defines subredes y tablas de rutas, pero cuyo tráfico hacia Internet y las reglas de cortafuegos se gestionan siempre de forma global fuera de la red",
      "Es una agrupación de instancias EC2 y subredes",
      "Componente de borde conectado a la red que traduce direcciones privadas a públicas para permitir la salida a Internet"
    ],
    correcta: 0
  },

  {
    pregunta: "¿Cuál de las siguientes no es una característica de una VPC?",
    respuestas: [
      "Aislar recursos en capas según seguridad y acceso",
      "Controlar el tráfico entre recursos y hacia Internet",
      "Aplicar políticas de seguridad a nivel de máquina o de subred",
      "Compilar automáticamente el código fuente de aplicaciones serverless"
    ],
    correcta: 3
  },

  {
    pregunta: "¿Para qué es ideal una subred privada?",
    respuestas: [
      "Para exponer páginas web",
      "Para alojar recursos que no deben ser expuestos",
      "Para almacenar cualquier copia de seguridad pública",
      "Para sustituir el DNS público"
    ],
    correcta: 1
  },

  {
    pregunta: "¿Qué es una subred pública?",
    respuestas: [
      "Aquella asociada a una ruta que pasa por un IGW",
      "Aquella que no tiene ninguna ruta hacia el exterior",
      "Aquella donde todas las instancias tienen prohibido usar direcciones IP",
      "Aquella que solo puede contener bases de datos"
    ],
    correcta: 0
  },

  {
    pregunta: "¿Qué es una subred privada?",
    respuestas: [
      "Aquella que no tiene una ruta hacia el exterior",
      "Aquella asociada a una ruta que pasa por un IGW",
      "Aquella donde todas las instancias tienen prohibido usar direcciones IP",
      "Aquella que solo puede contener bases de datos"
    ],
    correcta: 0
  },

  {
    pregunta: "¿Qué pasa si una VPC no tiene un Internet Gateway (IGW)?",
    respuestas: [
      "Las instancias privadas se pueden conectar a Internet",
      "Las VPC sin un IGW no tienen acceso a Internet",
      "AWS asigna automáticamente una IP elástica",
      "El Internet Gateway se queda calvo como Iker"
    ],
    correcta: 1
  },

  {
    pregunta: "¿Cómo viene configurada una VPC por defecto?",
    respuestas: [
      "Viene sin IGW y obliga a crearlo manualmente y configurar lo necesario para poder tener acceso a Internet",
      "Con IGW, aunque se tienen que habilitar las configuraciones en las instancias para el acceso a Internet",
      "Faaaaahhhh",
      "No existen las VPC por defecto, así que tienes que entrar en las VPC configurarlas y vincularlas a la instancia que quieres que tenga acceso a Internet"
    ],
    correcta: 1
  },

  {
    pregunta: "En las tablas de rutas, ¿qué representa la ruta 0.0.0.0/0 → IGW en una subred pública?",
    respuestas: [
      "Que todo el tráfico se bloquea y se envía a una subred privada para que todo el tráfico se guarde localmente",
      "Que todo el tráfico no local se envía hacia Internet a través del Internet Gateway indicado",
      "Que solo se permite el tráfico local dentro de la misma subred",
      "Que el tráfico se cifra obligatoriamente con una clave IAM"
    ],
    correcta: 1
  },

  {
    pregunta: "¿Por qué los Internet Gateway van asociados a las VPC?",
    respuestas: [
      "Para hacer posible la comunicación con Internet",
      "Para bloquear el tráfico de Internet",
      "Para hacer competencia con el NAT Gateway",
      "Para cifrar los datos enviados"
    ],
    correcta: 0
  },

  {
    pregunta: "¿Para qué se utilizan las tablas de rutas?",
    respuestas: [
      "Para determinar cómo sale el tráfico de cada subred",
      "Para asignar direcciones IP públicas fijas a cada instancia EC2",
      "Para bloquear direcciones IP sospechosas a nivel de subred",
      "Para almacenar los registros de actividad de las funciones Lambda"
    ],
    correcta: 0
  },

  {
    pregunta: "¿Qué es una IP elástica (EIP)?",
    respuestas: [
      "Es una IP privada que cambia cada vez que se reinicia la instancia",
      "Es una IP pública que no cambia hasta eliminarla",
      "Es una IP privada que nunca cambia hasta eliminarla",
      "Es una IP pública que cambia cada vez que se reinicia la instancia"
    ],
    correcta: 1
  },

  {
    pregunta: "¿Cuándo no son útiles las IP elásticas?",
    respuestas: [
      "Cuando necesitas una IP pública fija para una instancia o un servicio",
      "Cuando la asocias a una NAT Gateway para que salga a Internet",
      "Cuando sustituyes una instancia sin cambiar su dirección IP pública",
      "Cuando quieres dirigir el tráfico de red entre subredes dentro de una VPC"
    ],
    correcta: 3
  },

  {
    pregunta: "¿Cuál es la opción incorrecta cuando creas y usas una IP elástica (EIP)?",
    respuestas: [
      "AWS te asigna una y la reserva para tu cuenta",
      "Puedes asociarla a una instancia EC2, a una NAT Gateway o a otros servicios",
      "Esta dirección se mantiene asociada hasta que la desasocias o la liberas",
      "Se libera y se borra automáticamente al apagar AWS"
    ],
    correcta: 3
  },

  {
    pregunta: "¿Qué advertencia importante se destaca sobre el coste de una EIP?",
    respuestas: [
      "Es totalmente gratuita indefinidamente, aunque no esté asociada a ningún recurso",
      "Consume dinero solo por existir",
      "Solo tiene coste si se asocia a una instancia apagada durante más de un año",
      "Se elimina automáticamente si pasa una hora sin tráfico"
    ],
    correcta: 1
  },

  {
    pregunta: "¿Diferencia principal entre IP pública y EIP?",
    respuestas: [
      "La IP pública cambia al reiniciar y no se puede reasignar. La EIP todo lo contrario",
      "La IP pública no cambia al reiniciar y se puede reasignar. La EIP todo lo contrario",
      "Ninguna de las dos tiene coste por existir",
      "Las dos cambian cuando se reinicia el laboratorio AWS"
    ],
    correcta: 0
  },

  {
    pregunta: "¿Desde dónde podemos crear una EIP?",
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
  pregunta: "¿Diferencia entre Internet Gateway y NAT Gateway?",
  respuestas: [
    "IGW da acceso a Internet a subredes públicas y el NAT a las privadas",
    "IGW da acceso a Internet a subredes privadas y el NAT a las públicas",
    "No hay diferencia",
    "Iker mono de feria"
  ],
  correcta: 0
},

{
  pregunta: "¿Cómo es el funcionamiento básico del NAT Gateway y por qué la subred privada no sale directamente a Internet?",
  respuestas: [
    "Se ubica en subred pública con EIP; la privada envía el tráfico al NAT y este al IGW para salir a Internet sin exponer la privada",
    "Se ubica en subred privada con EIP; la privada envía el tráfico directo al IGW y recibe conexiones entrantes desde Internet",
    "Se ubica en subred pública sin EIP; el IGW envía el tráfico al NAT y este lo bloquea dentro de la subred privada",
    "Se ubica en subred privada sin IGW; la privada asigna una IP pública fija a cada instancia para salir directamente"
  ],
  correcta: 0
},

{
  pregunta: "En una NAT Gateway, ¿qué ruta tendrá habitualmente la tabla de rutas de la subred privada?",
  respuestas: [
    "0.0.0.0/0 → IGW",
    "0.0.0.0/0 → NAT",
    "10.0.0.0/16 → IGW",
    "10.0.0.0/16 → NAT"
  ],
  correcta: 1
},

{
  pregunta: "¿Cómo fluye la petición al instalar MySQL desde una EC2 en una subred privada con NAT Gateway?",
  respuestas: [
    "La EC2 privada envía la petición directamente al IGW sin pasar por el NAT Gateway",
    "La ruta 0.0.0.0/0 redirige al NAT Gateway, este envía la petición a Internet vía IGW y la respuesta vuelve sin exponer la EC2 privada",
    "La ruta 0.0.0.0/0 redirige al Internet Gateway, este envía la petición a Internet vía NAT y la respuesta vuelve sin exponer la EC2 privada",
    "La descarga falla porque las subredes privadas nunca pueden salir a Internet"
  ],
  correcta: 1
},

{
  pregunta: "¿A qué nivel actúan y cómo evalúan las reglas por defecto los SG y NACL?",
  respuestas: [
    "SG: actúa a nivel de instancia, tiene todo el tráfico denegado por defecto y tiene reglas ALLOW. NACL: actúan a nivel de subred, tienen todo permitido por defecto y reglas ALLOW/DENY",
    "SG: actúa a nivel de instancia, tiene todo permitido por defecto y reglas ALLOW/DENY. NACL: actúan a nivel de subred, tienen todo el tráfico denegado por defecto y reglas ALLOW",
    "SG: actúa a nivel de subred. NACL: actúan a nivel de instancia",
    "Son iguales"
  ],
  correcta: 0
},

{
  pregunta: "¿Qué tipo de filtro tienen los SG y NACL?",
  respuestas: [
    "SG (Stateful) y NACL (Stateless)",
    "SG (Stateless) y NACL (Stateful)",
    "SG y NACL pueden utilizar los mismos filtros",
    "Ninguna es correcta"
  ],
  correcta: 0
},

{
  pregunta: "¿Cómo es la direccionalidad y prioridad en los SG y NACL?",
  respuestas: [
    "SG inbound y sin orden de prioridad. NACL inbound/outbound y prioridad por orden numérico",
    "SG inbound/outbound y sin orden de prioridad. NACL inbound y prioridad por orden numérico",
    "Los dos tienen reglas inbound/outbound. SG sin orden de prioridad y NACL prioridad por orden numérico",
    "Ninguna es correcta"
  ],
  correcta: 2
},

{
  pregunta: "¿Cómo es la granularidad típica en SG y NACL?",
  respuestas: [
    "SG más precisa (grupo de instancias) y NACL global (todas las instancias de la subred)",
    "SG más global (todas las instancias) y NACL más precisa (grupo de instancias de la subred)",
    "Me acabo de inventar lo de granularidad típica",
    "Todas son falsas"
  ],
  correcta: 0
},

{
  pregunta: "¿Cómo es la flexibilidad en los SG y NACL?",
  respuestas: [
    "SG puede asignarse a muchas instancias y NACL solo a una por subred",
    "NACL puede asignarse a varias instancias y SG solo puede usarse una vez",
    "Ninguno de los dos se puede reutilizar",
    "Los dos permiten asignar múltiples NACL y SG"
  ],
  correcta: 0
},

{
  pregunta: "¿Caso de uso típico en SG y NACL?",
  respuestas: [
    "SG: definir accesos de servicios y NACL: bloquear IP concretas o aplicar filtros generales de subred",
    "SG: bloquear explícitamente una IP concreta y NACL: asignar una IP pública elástica",
    "SG gestiona tablas de rutas y NACL ejecutan código",
    "Los dos se utilizan para lo mismo"
  ],
  correcta: 0
},

{
  pregunta: "Ejemplo práctico de uso conjunto de SG y NACL (Defense in Depth) en la capa web. ¿Qué configuración corresponde a esta capa?",
  respuestas: [
    "NACL privada, permite HTTP/HTTPS desde cualquier lugar y SSH desde una IP fija",
    "NACL privada, permite HTTP/HTTPS desde cualquier lugar y SSH desde cualquier IP",
    "NACL pública, permite HTTP/HTTPS desde cualquier lugar y SSH desde una IP fija",
    "NACL pública, permite HTTP/HTTPS desde cualquier lugar y SSH desde cualquier IP"
  ],
  correcta: 2
},

{
  pregunta: "Ejemplo práctico de uso conjunto de SG y NACL (Defense in Depth) en la capa app. ¿Qué configuración corresponde a esta capa?",
  respuestas: [
    "NACL pública, permite tráfico solo desde SG-Web al puerto 8080",
    "NACL pública, permite tráfico desde cualquier origen al puerto 8080",
    "NACL privada, permite tráfico solo desde SG-Web al puerto 8080",
    "NACL privada, permite tráfico desde cualquier origen al puerto 8080"
  ],
  correcta: 2
},

{
  pregunta: "Ejemplo práctico de uso conjunto de SG y NACL (Defense in Depth) en la capa DB. ¿Qué configuración corresponde a esta capa?",
  respuestas: [
    "NACL pública, permite MySQL (3306) solo desde SG-App",
    "NACL pública, permite MySQL (3306) desde SG-Web y SG-App",
    "NACL privada (DB), permite MySQL (3306) solo desde SG-App",
    "NACL privada (DB), permite MySQL (3306) desde SG-Web y SG-App"
  ],
  correcta: 2
},

{
  pregunta: "¿Qué es Lambda?",
  respuestas: [
    "Servicio serverless de funciones pequeñas que se ejecutan ante eventos sin gestionar servidores",
    "Máquina virtual EC2 con sistema operativo manual para bases de datos",
    "Componente de red que traduce direcciones IP privadas a públicas",
    "Cortafuegos stateless aplicado a nivel de subred"
  ],
  correcta: 0
},

{
  pregunta: "¿De qué se encarga Lambda y cuáles son sus puntos fuertes?",
  respuestas: [
    "Escalado automático, gestión de infraestructura, pago por tiempo de uso y fácil integración con otros servicios",
    "Escalado manual, gestión de infraestructura, pago por tiempo de uso y fácil integración con otros servicios",
    "Escalado automático, gestión de clientes, pago por tiempo de uso y fácil integración con otros servicios",
    "Escalado automático, gestión de infraestructura, sin pagos y fácil integración con otros servicios"
  ],
  correcta: 0
},

{
  pregunta: "¿Cuál no es un ejemplo de uso de Lambda?",
  respuestas: [
    "Subida de un archivo a S3",
    "Llamada a una API mediante API Gateway",
    "Evento programado con EventBridge o notificación de otro servicio",
    "Enrutamiento de subredes privadas y bloqueo de IP"
  ],
  correcta: 3
},

{
  pregunta: "¿Cuál no es una característica que condiciona el diseño de Lambda?",
  respuestas: [
    "Funciones stateless",
    "Tiempo de ejecución limitado",
    "Consideraciones de cold start",
    "Configuración manual de IGW"
  ],
  correcta: 3
},

{
  pregunta: "¿Con cuál de estos servicios no se puede integrar Lambda?",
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
  pregunta: "¿Para qué se utiliza la integración con CloudWatch?",
  respuestas: [
    "Ejecutar funciones en horarios programados o en reacción a eventos del sistema",
    "Exponer la función como endpoint HTTP/REST",
    "Subir y procesar objetos en un bucket",
    "Guardar logs de ejecución y activar alarmas"
  ],
  correcta: 3
},

{
  pregunta: "¿Qué es el rol de ejecución de una función Lambda?",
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

let indicePregunta = 0;
let inicioCronometro;
let intervaloCronometro;
let tiempoFinal;
let finExamen;
let duracionExamenMinutos = 35;
let modoActual = null;
let respuestasExamen = [];
let preguntasMarcadas = [];

function prepararPreguntas() {
    barajarArray(preguntas);

    preguntas.forEach(pregunta => {
        const respuestas = pregunta.respuestas.map((texto, index) => ({
            texto,
            correcta: index === pregunta.correcta
        }));
        barajarArray(respuestas);
        pregunta.respuestas = respuestas.map(respuesta => respuesta.texto);
        pregunta.correcta = respuestas.findIndex(respuesta => respuesta.correcta);
    });
}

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
    if (modoActual === 'examen' && tiempoFinal === null) {
        const tiempoRestante = Math.max(0, finExamen - performance.now());
        document.getElementById('cronometro').textContent =
            `Tiempo restante: ${formatearTiempo(tiempoRestante)}`;
        if (tiempoRestante === 0) {
            mostrarResultados(true);
        }
        return;
    }

    const tiempoTranscurrido = tiempoFinal ?? performance.now() - inicioCronometro;
    document.getElementById('cronometro').textContent =
        `Tiempo: ${formatearTiempo(tiempoTranscurrido)}`;
}

function iniciarCronometro() {
    clearInterval(intervaloCronometro);
    inicioCronometro = performance.now();
    tiempoFinal = null;
    finExamen = modoActual === 'examen'
        ? inicioCronometro + duracionExamenMinutos * 60 * 1000
        : null;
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

function mostrarPantalla(id) {
    document.querySelectorAll('.pantalla').forEach(pantalla => {
        pantalla.hidden = pantalla.id !== id;
    });
    document.body.classList.toggle('selector-duracion-activo', id === 'pantalla-duracion');
}

function iniciarCuestionario(modo) {
    modoActual = modo;
    indicePregunta = 0;
    respuestasExamen = Array(preguntas.length).fill(null);
    preguntasMarcadas = Array(preguntas.length).fill(false);
    const esExamen = modo === 'examen';
    document.body.classList.toggle('examen-activo', esExamen);
    document.getElementById('pantalla-quiz').classList.toggle('modo-examen', esExamen);
    document.getElementById('navegacion-examen').hidden = !esExamen;
    document.getElementById('marcar-pregunta').hidden = !esExamen;
    prepararPreguntas();
    mostrarPantalla('pantalla-quiz');
    iniciarCronometro();
    mostrarPregunta();
}

function mostrarPregunta() {
    const respuestasContainer = document.getElementById('respuestas-container');
    const respuestaText = document.getElementById('respuesta-text');
    const contadorPregunta = document.getElementById('contador-pregunta');
    const botonMarca = document.getElementById('marcar-pregunta');
    const pregunta = preguntas[indicePregunta];
    const marcada = preguntasMarcadas[indicePregunta];

    document.getElementById('pregunta').innerText = pregunta.pregunta;
    respuestasContainer.innerHTML = '';
    respuestaText.hidden = true;
    respuestaText.innerText = '';
    contadorPregunta.innerText = `Pregunta ${indicePregunta + 1} de ${preguntas.length}`;
    botonMarca.classList.toggle('activa', marcada);
    botonMarca.setAttribute('aria-pressed', marcada);
    botonMarca.textContent = marcada ? 'Quitar marca' : 'Marcar para revisar';

    pregunta.respuestas.forEach((respuesta, index) => {
        const respuestaElement = document.createElement('button');
        respuestaElement.type = 'button';
        respuestaElement.classList.add('respuesta');
        respuestaElement.setAttribute('aria-label', `Opción ${index + 1}: ${respuesta}`);
        const numeroRespuesta = document.createElement('span');
        numeroRespuesta.className = 'numero-respuesta';
        numeroRespuesta.setAttribute('aria-hidden', 'true');
        numeroRespuesta.innerText = index + 1;
        const textoRespuesta = document.createElement('span');
        textoRespuesta.className = 'texto-respuesta';
        textoRespuesta.innerText = respuesta;
        respuestaElement.append(numeroRespuesta, textoRespuesta);
        respuestaElement.onclick = () => seleccionarRespuesta(index);
        if (modoActual === 'examen') {
            const seleccionada = respuestasExamen[indicePregunta] === index;
            respuestaElement.classList.toggle('selected', seleccionada);
            respuestaElement.setAttribute('aria-pressed', seleccionada);
        }
        respuestasContainer.appendChild(respuestaElement);
    });

    if (modoActual === 'examen') {
        renderizarNavegacionExamen();
    }
    actualizarBotonesNavegacion();
}

function renderizarNavegacionExamen() {
    const listaPreguntas = document.getElementById('lista-preguntas');
    listaPreguntas.innerHTML = '';

    preguntas.forEach((_, index) => {
        const respondida = respuestasExamen[index] !== null;
        const marcada = preguntasMarcadas[index];
        const esActual = index === indicePregunta;
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'pregunta-nav';
        boton.textContent = index + 1;
        boton.classList.toggle('respondida', respondida);
        boton.classList.toggle('marcada', marcada);
        boton.classList.toggle('actual', esActual);
        boton.setAttribute(
            'aria-label',
            `Pregunta ${index + 1}${respondida ? ', respondida' : ', sin responder'}${marcada ? ', marcada para revisar' : ''}${esActual ? ', actual' : ''}`
        );
        if (esActual) {
            boton.setAttribute('aria-current', 'step');
        }
        boton.onclick = () => {
            indicePregunta = index;
            mostrarPregunta();
        };
        listaPreguntas.appendChild(boton);
    });
}

function alternarMarcaPregunta() {
    if (modoActual !== 'examen') {
        return;
    }

    preguntasMarcadas[indicePregunta] = !preguntasMarcadas[indicePregunta];
    mostrarPregunta();
}

function seleccionarRespuesta(respuestaUsuario) {
    if (modoActual === 'examen') {
        respuestasExamen[indicePregunta] = respuestaUsuario;
        mostrarPregunta();
        return;
    }

    if (modoActual !== 'normal') {
        return;
    }

    if (respuestasExamen[indicePregunta] !== null) {
        return;
    }

    respuestasExamen[indicePregunta] = respuestaUsuario;
    const respuestasContainer = document.getElementById('respuestas-container');
    const respuestaCorrecta = preguntas[indicePregunta].correcta;
    const respuestaText = document.getElementById('respuesta-text');
    const opciones = respuestasContainer.children;

    for (let i = 0; i < opciones.length; i++) {
        if (i === respuestaCorrecta) {
            opciones[i].classList.add('correcta');
        } else {
            opciones[i].classList.add('incorrecta');
        }
        opciones[i].onclick = null;
        opciones[i].disabled = true;
    }

    if (respuestaUsuario === respuestaCorrecta) {
        respuestaText.innerText = "¡Correcto!";
    } else {
        respuestaText.innerText = "Incorrecto";
    }

    respuestaText.hidden = false;

    if (indicePregunta === preguntas.length - 1) {
        detenerCronometro();
    }
}

function siguientePregunta() {
    if (modoActual === 'examen') {
        if (indicePregunta === preguntas.length - 1) {
            mostrarResultados();
            return;
        }

        indicePregunta++;
        mostrarPregunta();
        return;
    }

    if (indicePregunta === preguntas.length - 1) {
        detenerCronometro();
        mostrarResultados();
        return;
    }

    indicePregunta++;
    mostrarPregunta();
}

function anteriorPregunta() {
    if (modoActual === 'examen' && indicePregunta > 0) {
        indicePregunta--;
        mostrarPregunta();
    }
}

function actualizarBotonesNavegacion() {
    const anterior = document.getElementById('previous-button');
    const siguiente = document.getElementById('next-button');
    const esExamen = modoActual === 'examen';

    anterior.hidden = !esExamen;
    anterior.disabled = indicePregunta === 0;
    siguiente.textContent = esExamen && indicePregunta === preguntas.length - 1
        ? 'Finalizar examen'
        : 'Siguiente pregunta';
}

function mostrarResultados(tiempoAgotado = false) {
    detenerCronometro();
    document.body.classList.remove('examen-activo');
    const respuestasCorrectas = respuestasExamen.reduce((total, respuesta, index) => (
        total + (respuesta === preguntas[index].correcta ? 1 : 0)
    ), 0);
    const respuestasIncorrectas = respuestasExamen.reduce((total, respuesta, index) => (
        total + (respuesta !== null && respuesta !== preguntas[index].correcta ? 1 : 0)
    ), 0);
    const notaSobreDiez = Math.max(
        0,
        ((respuestasCorrectas - respuestasIncorrectas * 0.33) / preguntas.length) * 10
    );

    const avisoTiempo = document.getElementById('aviso-tiempo');
    avisoTiempo.hidden = !tiempoAgotado;
    avisoTiempo.textContent = tiempoAgotado ? 'Tiempo agotado' : '';
    document.getElementById('resumen-resultados').innerText =
        `Tiempo: ${formatearTiempo(tiempoFinal)} · Aciertos: ${respuestasCorrectas}/${preguntas.length}`;
    document.getElementById('valor-nota').innerText =
        `${notaSobreDiez.toFixed(2).replace('.', ',')} / 10`;

    const revision = document.getElementById('revision-preguntas');
    revision.innerHTML = '';

    preguntas.forEach((pregunta, index) => {
        const esCorrecta = respuestasExamen[index] === pregunta.correcta;
        const tarjeta = document.createElement('article');
        tarjeta.className = `review-question ${esCorrecta ? 'correcta' : 'incorrecta'}`;

        const encabezado = document.createElement('div');
        encabezado.className = 'review-heading';
        const marca = document.createElement('span');
        marca.className = 'review-mark';
        marca.setAttribute('aria-label', esCorrecta ? 'Correcta' : 'Incorrecta');
        marca.innerText = esCorrecta ? '✓' : '✗';
        const textoPregunta = document.createElement('strong');
        textoPregunta.innerText = pregunta.pregunta;
        encabezado.append(marca, textoPregunta);
        tarjeta.appendChild(encabezado);

        const respuestaUsuario = respuestasExamen[index];
        const textoRespuesta = document.createElement('p');
        textoRespuesta.innerText = `Tu respuesta: ${respuestaUsuario === null
            ? 'Sin responder'
            : pregunta.respuestas[respuestaUsuario]}`;
        const textoCorrecta = document.createElement('p');
        textoCorrecta.innerText = `Respuesta correcta: ${pregunta.respuestas[pregunta.correcta]}`;
        tarjeta.append(textoRespuesta, textoCorrecta);
        revision.appendChild(tarjeta);
    });

    mostrarPantalla('pantalla-resultados');
}

function volverAInicio() {
    clearInterval(intervaloCronometro);
    modoActual = null;
    document.body.classList.remove('examen-activo');
    inicioCronometro = undefined;
    tiempoFinal = null;
    finExamen = null;
    mostrarPantalla('pantalla-modos');
}

function repetirModo() {
    iniciarCuestionario(modoActual);
}

function iniciarExamenConDuracion(minutos) {
    duracionExamenMinutos = minutos;
    iniciarCuestionario('examen');
}

function mostrarSelectorDuracion() {
    mostrarPantalla('pantalla-duracion');
    document.getElementById('opciones-duracion').querySelector('button')?.focus();
}

function prepararOpcionesDuracion() {
    const opciones = document.getElementById('opciones-duracion');

    for (let minutos = 5; minutos <= 60; minutos += 5) {
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'opcion-duracion';
        boton.setAttribute('aria-label', `Empezar examen de ${minutos} minutos`);

        const valor = document.createElement('span');
        valor.className = 'valor-duracion';
        valor.textContent = minutos;
        const unidad = document.createElement('span');
        unidad.className = 'unidad-duracion';
        unidad.textContent = 'min';

        boton.append(valor, unidad);
        boton.addEventListener('click', () => iniciarExamenConDuracion(minutos));
        opciones.appendChild(boton);
    }
}

function manejarAtajoTeclado(event) {
    if (
        modoActual === null ||
        document.getElementById('pantalla-quiz').hidden ||
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
    ) {
        return;
    }

    const numeroPulsado = /^[1-9]$/.test(event.key)
        ? Number(event.key)
        : /^Numpad[1-9]$/.test(event.code)
            ? Number(event.code.slice(-1))
            : 0;

    if (numeroPulsado > 0) {
        const opciones = document.getElementById('respuestas-container').children;
        if (
            numeroPulsado > opciones.length ||
            (modoActual === 'normal' && respuestasExamen[indicePregunta] !== null)
        ) {
            return;
        }

        event.preventDefault();
        seleccionarRespuesta(numeroPulsado - 1);
        return;
    }

    const avanzar = event.key === 'Enter' ||
        event.code === 'NumpadEnter' ||
        event.key === ' ' ||
        event.code === 'Space';
    if (!avanzar) {
        return;
    }

    const botonEnFoco = event.target.closest?.('button');
    const respuestaEnFoco = event.target.closest?.('.respuesta');
    if (botonEnFoco && !respuestaEnFoco) {
        return;
    }

    event.preventDefault();
    siguientePregunta();
}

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
    document.getElementById('modo-normal').addEventListener('click', () => iniciarCuestionario('normal'));
    prepararOpcionesDuracion();
    document.getElementById('modo-examen').addEventListener('click', mostrarSelectorDuracion);
    document.getElementById('volver-modos').addEventListener('click', () => {
        mostrarPantalla('pantalla-modos');
    });
    document.getElementById('previous-button').addEventListener('click', anteriorPregunta);
    document.getElementById('next-button').addEventListener('click', siguientePregunta);
    document.getElementById('marcar-pregunta').addEventListener('click', alternarMarcaPregunta);
    document.getElementById('menu-button').addEventListener('click', volverAInicio);
    document.getElementById('restart-button').addEventListener('click', repetirModo);
    document.addEventListener('keydown', manejarAtajoTeclado);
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



