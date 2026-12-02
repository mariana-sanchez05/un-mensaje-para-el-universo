/* =====================================================================
   CONTENT_CONFIG  ·  Archivo central de contenido
   ---------------------------------------------------------------------
   Aquí se cambian los textos, las fotos, los audios y el video.
   NO hace falta tocar ningún otro archivo para actualizar el contenido.

   Reglas sencillas:
   - Escribe siempre entre comillas: "así".
   - Si un recurso todavía no existe, deja las comillas vacías: ""
     La página mostrará automáticamente "Contenido pendiente".
   - No borres las comas al final de cada línea.
   ===================================================================== */

window.CONTENT_CONFIG = {

  /* ---------- 1. Datos generales del proyecto ---------- */
  proyecto: {
    titulo: "Un mensaje para el universo",
    subtitulo: "James Webb y el Disco de Oro de las Voyager",
    presentacion:
      "Somos estudiantes de sexto grado. En esta exposición te contamos cómo la humanidad " +
      "observa el universo con instrumentos científicos y cómo ha intentado enviar al espacio " +
      "un mensaje sobre nuestro planeta.",
    firma: "Proyecto realizado por estudiantes de sexto grado.",
    mensajeFinal:
      "Quizás algún día alguien encuentre nuestro mensaje. Mientras tanto, seguimos mirando " +
      "las estrellas, haciendo preguntas y descubriendo el universo."
  },

  /* ---------- 1b. Mensajes cortos de cada sección ----------
     Una o dos frases que se leen arriba de las fotos y de los audios. */
  mensajes: {
    fotos: "Así vivimos nuestro proyecto. Toca cada foto para verla en grande y leer su historia.",
    audios: "Escucha nuestras voces: cada audio es un pequeño mensaje que quisimos compartir."
  },

  /* ---------- 2. Entrevistas en video ----------
     Hay un bloque { ... } por cada entrevista. Para agregar otra, copia un bloque completo.
     tipo: "youtube"  -> pega en "enlace" el link del video de YouTube (recomendado: "No listado").
     tipo: "archivo"  -> pega en "enlace" la ruta, ej. "assets/video/entrevista-1.mp4"
     Mientras "enlace" esté vacío, esa entrevista se muestra como "Próximamente". */
  entrevistasIntro: "Conversamos con personas que nos ayudaron a entender el universo. Mira sus respuestas.",
  entrevistas: [
    { titulo: "Entrevista 1", descripcion: "", portada: "", tipo: "youtube", enlace: "" },
    { titulo: "Entrevista 2", descripcion: "", portada: "", tipo: "youtube", enlace: "" }
  ],

  /* ---------- 2b. Imágenes científicas del James Webb (OPCIONAL) ----------
     Imágenes oficiales descargadas de esawebb.org o webb.nasa.gov.
     archivo: nombre dentro de assets/images/ciencia/  ·  credito: obligatorio (ej. "NASA, ESA, CSA, STScI")
     Si se dejan vacías, este bloque simplemente no aparece. */
  imagenesCientificas: [
    { archivo: "", titulo: "", credito: "" },
    { archivo: "", titulo: "", credito: "" },
    { archivo: "", titulo: "", credito: "" }
  ],

  /* ---------- 3. Las 24 fotografías ----------
     archivo: nombre del archivo dentro de assets/images/  (ej. "foto-01.jpg")
     titulo y descripcion son opcionales. */
  fotos: [
    { id: "FOTO_01", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_02", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_03", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_04", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_05", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_06", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_07", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_08", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_09", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_10", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_11", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_12", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_13", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_14", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_15", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_16", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_17", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_18", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_19", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_20", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_21", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_22", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_23", archivo: "", titulo: "", descripcion: "" },
    { id: "FOTO_24", archivo: "", titulo: "", descripcion: "" }
  ],

  /* ---------- 4. Audios ----------
     Para AGREGAR un audio, copia un bloque { ... } y cambia sus datos.
     Para QUITAR un audio, borra su bloque completo.
     archivo: nombre dentro de assets/audio/  (ej. "audio-01.mp3")
     Todavía no hemos recibido los audios: por eso la lista está vacía.

     Ejemplo de un bloque (quítale las barras // para usarlo):
     // { nombre: "Nombre del audio", descripcion: "De qué trata", archivo: "audio-01.mp3" },
  */
  audios: [
  ]
};
