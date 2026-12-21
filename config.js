/* config.js: ÚNICO archivo a editar. Cada clave tiene su aclaración. */
const CONFIG = {
  negocio: {
    nombre: "Dr. Mauricio Zavalla",            // nombre que se muestra
    anios: 5,                                  // años de experiencia
    direccion: "Caseros Sur 73, San Juan",     // dirección visible
    mapa: "https://www.google.com/maps/search/?api=1&query=Caseros+Sur+73+San+Juan+Argentina", // enlace a Maps
    mapaEmbed: "https://www.google.com/maps?q=Caseros+Sur+73+San+Juan+Argentina&output=embed", // mapa incrustado
    matricula: "Matrícula - 333",              // EJEMPLO: reemplazar por la real
    colegio: "Colegio de Abogados de San Juan",// EJEMPLO: confirmar
    redes: []                                  // sin redes: no se muestra nada
  },
  whatsapp: "5492645035347",                   // internacional, sin + (con 9 de celular)
  terminologia: { persona: "consultante", personas: "consultantes", reserva: "consulta" }, // se usa en {reserva}, {persona}
  imagenes: { profesional: "assets/abogado.jpeg", local: "assets/fachada.jpeg" }, // rutas relativas
  textos: {
    heroTitulo: "Te escuchamos y te acompañamos con experiencia",
    heroTexto: "Estudio jurídico en San Juan con {anios} años de ejercicio. Atención presencial y online.",
    sobre: "Soy el Dr. Mauricio Zavalla y ejerzo la abogacía hace {anios} años. Escucho cada situación con atención y explico con claridad qué caminos existen, sin tecnicismos innecesarios.",
    consulta: "Es una charla inicial para evaluar tu caso. No genera relación profesional hasta que el estudio la acepte. Si corresponde, te informamos el arancel al confirmar y verificamos que no haya conflicto de intereses."
  },
  servicios: [ // n: nombre, d: descripción, img: foto 3:4
    { n: "Inicio y culminación de sucesorios", d: "Te orientamos desde la apertura de la sucesión hasta su cierre.", img: "assets/inicio.jpeg" },
    { n: "Posesiones", d: "Asesoramiento sobre posesión y regularización de inmuebles.", img: "assets/posesiones.jpeg" },
    { n: "Accidentes de tránsito", d: "Analizamos tu situación tras un siniestro vial y los pasos a seguir.", img: "assets/accidentes.jpeg" },
    { n: "Jubilaciones", d: "Te explicamos requisitos y trámites para acceder a tu jubilación.", img: "assets/jubilados.jpeg" },
    { n: "Reajustes", d: "Revisamos tu haber y evaluamos si corresponde un reajuste.", img: "assets/reajustes.jpeg" },
    { n: "Divorcios", d: "Acompañamiento en el proceso, con respeto y claridad.", img: "assets/divorcios.jpeg" },
    { n: "Consultar otros", d: "¿Tu tema no figura? Consultanos y lo evaluamos.", img: "assets/otros.jpeg" }
  ],
  docs: ["DNI", "Documentación relacionada con tu caso (la llevás a la consulta; no la envíes por WhatsApp)", "Cédulas, notificaciones o fechas de audiencia, si las tenés"], // qué llevar
  pasos: ["Elegí el día y el horario.", "Completá tus datos y enviá la solicitud por WhatsApp.", "Te confirmamos la {reserva} por el mismo medio."], // cómo reservar
  duracionMin: 60,            // duración de la consulta
  intervaloMin: 60,           // los horarios salen cada X minutos
  bufferMin: 15,              // margen extra alrededor de turnos ya confirmados
  antelacionMinimaHoras: 1,   // desde cuántas horas antes se puede pedir
  antelacionMaximaDias: 7,    // hasta cuántos días adelante (1 semana)
  horarios: {                 // 0=Domingo ... 6=Sábado; franjas ["desde","hasta"]; [] = cerrado
    0: [], 1: [["08:00","20:00"]], 2: [["08:00","20:00"]], 3: [["08:00","20:00"]],
    4: [["08:00","20:00"]], 5: [["08:00","20:00"]], 6: [["10:00","12:00"]]
  },
  diasBloqueados: [ // feriados AAAA-MM-DD. Los puentes turísticos 2027 y los traslados NO están confirmados oficialmente: revisar
    "2026-12-25","2027-01-01","2027-02-08","2027-02-09","2027-03-24","2027-03-26","2027-04-02",
    "2027-05-01","2027-05-25","2027-06-21","2027-07-09","2027-08-16","2027-10-11","2027-11-20","2027-12-08","2027-12-25"
  ],
  horariosOcupados: [], // turnos ya confirmados: { fecha:"2027-01-05", desde:"10:00", hasta:"11:00" }
  campos: [ // tipos: text, tel, select, textarea, checkbox. opc:"servicios" usa la lista de servicios
    { id: "nombre", et: "Nombre y apellido", tipo: "text", req: 1 },
    { id: "tel", et: "Teléfono", tipo: "tel", req: 1, ayuda: "Ej: 264 503 5347" },
    { id: "servicio", et: "Servicio", tipo: "select", req: 1, opc: "servicios" },
    { id: "modalidad", et: "Modalidad", tipo: "select", req: 1, opc: ["Presencial", "Videollamada"], ayuda: "En videollamada, el estudio envía el enlace luego de confirmar." },
    { id: "primera", et: "¿Es tu primera consulta con el estudio?", tipo: "select", req: 1, opc: ["Sí", "No"] },
    { id: "plazo", et: "¿Hay un plazo o audiencia próxima?", tipo: "select", req: 1, opc: ["No", "Sí, dentro de 7 días", "Sí, más adelante"] },
    { id: "desc", et: "Descripción breve del tema", tipo: "textarea", max: 300, ayuda: "No incluyas datos sensibles ni documentación por este medio." },
    { id: "ok", et: "Acepto el envío de mis datos por WhatsApp y la <a href='#' data-priv>política de privacidad</a>.", tipo: "checkbox", req: 1 }
  ],
  mensajes: {
    intro: "Hola, quiero solicitar una consulta. Esto es una SOLICITUD sujeta a confirmación.",
    cierre: "Enviar esta solicitud no implica una relación profesional con el estudio.",
    hola: "Hola, quisiera hacer una consulta.",
    urgente: "Si el plazo es urgente, escribinos directo por WhatsApp:",
    ok: "Tu solicitud queda confirmada recién cuando el estudio te responda por WhatsApp."
  },
  faq: [ // [pregunta, respuesta]
    ["¿Mi consulta es confidencial?", "Sí, está protegida por el secreto profesional. Igual, no envíes datos sensibles ni documentos por este formulario ni por WhatsApp."],
    ["¿Cuánto cuesta la consulta?", "Si corresponde un arancel, te lo informamos por WhatsApp al confirmar el turno."],
    ["¿Cuánto demora conseguir turno?", "Podés solicitar turno dentro de los próximos 7 días. Si tenés un plazo o una audiencia urgente, escribinos directo por WhatsApp."]
  ],
  legal: {
    aviso: "El estudio no representa en todas las causas y no garantiza resultados. Información de carácter orientativo. Enviar una solicitud no constituye relación profesional.",
    privacidad: [ // ORIENTATIVO: revisar con un profesional (Ley 25.326)
      "Los datos que completás se envían únicamente por WhatsApp para gestionar tu solicitud. Esta página no los almacena ni usa cookies.",
      "Conforme a la Ley 25.326 de Protección de Datos Personales, podés pedir el acceso, la rectificación o la supresión de tus datos escribiendo al estudio.",
      "No envíes datos sensibles ni documentación por este medio: el secreto profesional rige desde que el estudio acepta el caso."
    ]
  }
};
