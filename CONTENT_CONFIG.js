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
  titulos: {
    fotos: "Rostros que vamos a recordar",
    colegios: "Colegios expandidos"
  },

  mensajes: {
    colegios: "Porque aprender no cabe en un salón. En nuestras salidas escolares salimos a descubrir lugares nuevos, a mirar el mundo con curiosidad y a crear recuerdos juntos.",
    fotos: "Cada rostro es parte de esta misión. Juntos miramos las estrellas y aprendimos a hacernos preguntas sobre el universo.",
    audios: "Escucha nuestras voces: cada audio es un pequeño mensaje que quisimos compartir."
  },

  /* ---------- 2. Entrevistas en video ----------
     Hay un bloque { ... } por cada entrevista. Para agregar otra, copia un bloque completo.
     tipo: "youtube"  -> pega en "enlace" el link del video de YouTube (recomendado: "No listado").
     tipo: "archivo"  -> pega en "enlace" la ruta, ej. "assets/video/entrevista-1.mp4"
     Mientras "enlace" esté vacío, esa entrevista se muestra como "Próximamente". */
  entrevistasIntro: "Mira a nuestros compañeros contar, con sus propias palabras, lo que descubrimos sobre el James Webb y el Disco de Oro.",
  entrevistas: [
    { titulo: "Entrevista 1", descripcion: "", portada: "assets/video/entrevista-01.jpg", tipo: "archivo", enlace: "assets/video/entrevista-01.mp4" },
    { titulo: "Entrevista 2", descripcion: "", portada: "assets/video/entrevista-02.jpg", tipo: "archivo", enlace: "assets/video/entrevista-02.mp4" },
    { titulo: "Entrevista 3", descripcion: "", portada: "assets/video/entrevista-03.jpg", tipo: "archivo", enlace: "assets/video/entrevista-03.mp4" },
    { titulo: "Entrevista 4", descripcion: "", portada: "assets/video/entrevista-04.jpg", tipo: "archivo", enlace: "assets/video/entrevista-04.mp4" },
    { titulo: "Entrevista 5", descripcion: "", portada: "assets/video/entrevista-05.jpg", tipo: "archivo", enlace: "assets/video/entrevista-05.mp4" },
    { titulo: "Entrevista 6", descripcion: "", portada: "assets/video/entrevista-06.jpg", tipo: "archivo", enlace: "assets/video/entrevista-06.mp4" },
    { titulo: "Entrevista 7", descripcion: "", portada: "assets/video/entrevista-07.jpg", tipo: "archivo", enlace: "assets/video/entrevista-07.mp4" },
    { titulo: "Entrevista 8", descripcion: "", portada: "assets/video/entrevista-08.jpg", tipo: "archivo", enlace: "assets/video/entrevista-08.mp4" },
    { titulo: "Entrevista 9", descripcion: "", portada: "assets/video/entrevista-09.jpg", tipo: "archivo", enlace: "assets/video/entrevista-09.mp4" },
    { titulo: "Entrevista 10", descripcion: "", portada: "assets/video/entrevista-10.jpg", tipo: "archivo", enlace: "assets/video/entrevista-10.mp4" },
    { titulo: "Entrevista 11", descripcion: "", portada: "assets/video/entrevista-11.jpg", tipo: "archivo", enlace: "assets/video/entrevista-11.mp4" },
    { titulo: "Entrevista 12", descripcion: "", portada: "assets/video/entrevista-12.jpg", tipo: "archivo", enlace: "assets/video/entrevista-12.mp4" },
    { titulo: "Entrevista 13", descripcion: "", portada: "assets/video/entrevista-13.jpg", tipo: "archivo", enlace: "assets/video/entrevista-13.mp4" },
    { titulo: "Entrevista 14", descripcion: "", portada: "", tipo: "youtube", enlace: "" },
    { titulo: "Entrevista 15", descripcion: "", portada: "", tipo: "youtube", enlace: "" }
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

  /* ---------- 3. Rostros que vamos a recordar (22 fotos) ----------
     archivo: nombre del archivo dentro de assets/images/  (ej. "rostro-01.jpg")
     titulo y descripcion son opcionales. */
  fotos: [
    { id: "FOTO_01", archivo: "rostro-01.jpg", titulo: "Maximiliano", descripcion: "" },
    { id: "FOTO_02", archivo: "rostro-02.jpg", titulo: "Antonia", descripcion: "" },
    { id: "FOTO_03", archivo: "rostro-03.jpg", titulo: "Sara Nicolle", descripcion: "" },
    { id: "FOTO_04", archivo: "rostro-04.jpg", titulo: "Zahira", descripcion: "" },
    { id: "FOTO_05", archivo: "rostro-05.jpg", titulo: "Sara Maria", descripcion: "" },
    { id: "FOTO_06", archivo: "rostro-06.jpg", titulo: "Martina", descripcion: "" },
    { id: "FOTO_07", archivo: "rostro-07.jpg", titulo: "Samuel", descripcion: "" },
    { id: "FOTO_08", archivo: "rostro-08.jpg", titulo: "Jeronimo Ramirez", descripcion: "" },
    { id: "FOTO_09", archivo: "rostro-09.jpg", titulo: "Ashly", descripcion: "" },
    { id: "FOTO_10", archivo: "rostro-10.jpg", titulo: "Damian", descripcion: "" },
    { id: "FOTO_11", archivo: "rostro-11.jpg", titulo: "Lyonhel", descripcion: "" },
    { id: "FOTO_12", archivo: "rostro-12.jpg", titulo: "Maria Antonia", descripcion: "" },
    { id: "FOTO_13", archivo: "rostro-13.jpg", titulo: "Laura", descripcion: "" },
    { id: "FOTO_14", archivo: "rostro-14.jpg", titulo: "Luciana", descripcion: "" },
    { id: "FOTO_15", archivo: "rostro-15.jpg", titulo: "Salvatore", descripcion: "" },
    { id: "FOTO_16", archivo: "rostro-16.jpg", titulo: "Jeronimo Giraldo", descripcion: "" },
    { id: "FOTO_17", archivo: "rostro-17.jpg", titulo: "Antonella", descripcion: "" },
    { id: "FOTO_18", archivo: "rostro-18.jpg", titulo: "Violeta", descripcion: "" },
    { id: "FOTO_19", archivo: "rostro-19.jpg", titulo: "Mariana", descripcion: "" },
    { id: "FOTO_20", archivo: "rostro-20.jpg", titulo: "Maria Clara", descripcion: "" },
    { id: "FOTO_21", archivo: "rostro-21.jpg", titulo: "Jeronimo D", descripcion: "" },
    { id: "FOTO_22", archivo: "rostro-22.jpg", titulo: "Jeronimo Matias", descripcion: "" }
  ],

  /* ---------- 3b. Colegios expandidos (12 fotos) ----------
     archivo: nombre dentro de assets/images/colegios/  (ej. "colegio-01.jpg") */
  fotosColegios: [
    { id: "COLEGIO_01", archivo: "colegio-01.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_02", archivo: "colegio-02.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_03", archivo: "colegio-03.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_04", archivo: "colegio-04.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_05", archivo: "colegio-05.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_06", archivo: "colegio-06.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_07", archivo: "colegio-07.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_08", archivo: "colegio-08.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_09", archivo: "colegio-09.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_10", archivo: "colegio-10.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_11", archivo: "colegio-11.jpg", titulo: "", descripcion: "" },
    { id: "COLEGIO_12", archivo: "colegio-12.jpg", titulo: "", descripcion: "" }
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
    { nombre: "Audio 1", descripcion: "", archivo: "audio-01.m4a" },
    { nombre: "Audio 2", descripcion: "", archivo: "audio-02.m4a" },
    { nombre: "Audio 3", descripcion: "", archivo: "audio-03.m4a" },
    { nombre: "Audio 4", descripcion: "", archivo: "audio-04.m4a" },
    { nombre: "Audio 5", descripcion: "", archivo: "audio-05.m4a" },
    { nombre: "Audio 6", descripcion: "", archivo: "audio-06.m4a" },
    { nombre: "Audio 7", descripcion: "", archivo: "audio-07.m4a" },
    { nombre: "Audio 8", descripcion: "", archivo: "audio-08.m4a" },
    { nombre: "Audio 9", descripcion: "", archivo: "audio-09.m4a" },
    { nombre: "Audio 10", descripcion: "", archivo: "audio-10.m4a" },
    { nombre: "Audio 11", descripcion: "", archivo: "audio-11.m4a" },
    { nombre: "Audio 12", descripcion: "", archivo: "audio-12.m4a" },
    { nombre: "Audio 13", descripcion: "", archivo: "audio-13.m4a" },
    { nombre: "Audio 14", descripcion: "", archivo: "audio-14.m4a" },
    { nombre: "Audio 15", descripcion: "", archivo: "audio-15.m4a" },
    { nombre: "Audio 16", descripcion: "", archivo: "audio-16.m4a" },
    { nombre: "Audio 17", descripcion: "", archivo: "audio-17.m4a" },
    { nombre: "Audio 18", descripcion: "", archivo: "audio-18.m4a" },
    { nombre: "Audio 19", descripcion: "", archivo: "audio-19.m4a" },
    { nombre: "Audio 20", descripcion: "", archivo: "audio-20.m4a" },
    { nombre: "Audio 21", descripcion: "", archivo: "audio-21.m4a" }
  ]
};
