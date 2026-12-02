/* Lógica de la página. El contenido se edita en CONTENT_CONFIG.js, no aquí. */
{
  document.documentElement.classList.add('js');
  const C = window.CONTENT_CONFIG || {};
  const vacio = v => !v || !String(v).trim();
  const $ = id => document.getElementById(id);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Marcador de contenido pendiente (nunca se muestran reproductores rotos)
  const pendiente = (titulo, texto) => {
    const box = el('div', 'pendiente');
    const t = el('strong'); t.append(el('span', 'radar'), titulo);
    box.append(t, el('p', null, texto));
    return box;
  };

  /* ---------- 1. Textos generales ---------- */
  document.querySelectorAll('[data-cfg]').forEach(n => {
    const val = n.dataset.cfg.split('.').reduce((o, k) => (o || {})[k], C);
    if (!vacio(val)) n.textContent = val;
  });
  if (C.proyecto && !vacio(C.proyecto.titulo)) document.title = C.proyecto.titulo;

  // Título: las letras entran una por una
  const h1 = $('titulo');
  if (h1 && !quieto) {
    const palabras = h1.textContent.trim().split(/\s+/);
    h1.textContent = '';
    let i = 0;
    palabras.forEach((p, k) => {
      const w = el('span'); w.style.whiteSpace = 'nowrap'; w.style.display = 'inline-block';
      [...p].forEach(ch => { const s = el('span', 'letra', ch); s.style.animationDelay = (0.25 + i++ * 0.04) + 's'; w.append(s); });
      h1.append(w); if (k < palabras.length - 1) h1.append(' ');
    });
    h1.setAttribute('aria-label', palabras.join(' '));
  }

  /* ---------- 2. Comparador luz visible / infrarroja (ilustración) ---------- */
  const caja = $('lienzo-infra');
  if (caja) {
    let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const estrellas = n => Array.from({ length: n }, () => `<circle cx="${(r() * 400).toFixed(1)}" cy="${(r() * 300).toFixed(1)}" r="${(r() * 1.8 + .4).toFixed(1)}" fill="${r() < .3 ? '#FFD9A0' : '#fff'}"/>`).join('');
    const nube = 'M0 300 L0 210 C40 170 60 120 95 100 C120 85 130 40 160 30 C190 22 200 70 215 110 C230 150 250 120 270 90 C290 62 320 70 330 110 C345 160 380 170 400 160 L400 300 Z';
    caja.innerHTML = `
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración: a la izquierda una nube de polvo tapa las estrellas; a la derecha, con luz infrarroja, se ven estrellas naciendo dentro de la nube.">
      <defs>
        <linearGradient id="polvo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C0794A"/><stop offset="1" stop-color="#4A2A2A"/></linearGradient>
        <linearGradient id="polvoIR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E87954" stop-opacity=".55"/><stop offset="1" stop-color="#7044A5" stop-opacity=".35"/></linearGradient>
        <radialGradient id="bebe" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#FFE3A3"/><stop offset="1" stop-color="#E87954" stop-opacity="0"/></radialGradient>
        <clipPath id="corte"><rect id="corte-rect" x="0" y="0" width="180" height="300"/></clipPath>
      </defs>
      <g><rect width="400" height="300" fill="#0d0b22"/>${estrellas(90)}
        <circle cx="160" cy="150" r="40" fill="url(#bebe)"/><circle cx="265" cy="200" r="30" fill="url(#bebe)"/><circle cx="90" cy="230" r="26" fill="url(#bebe)"/>${estrellas(40)}
        <path d="${nube}" fill="url(#polvoIR)"/>
        <text x="390" y="22" text-anchor="end" fill="#F5F3FF" font-size="13" font-family="Nunito,sans-serif" font-weight="700">Infrarroja</text></g>
      <g clip-path="url(#corte)"><rect width="400" height="300" fill="#141633"/>${estrellas(30)}
        <path d="${nube}" fill="url(#polvo)"/>
        <text x="10" y="22" fill="#F5F3FF" font-size="13" font-family="Nunito,sans-serif" font-weight="700">Visible</text></g>
      <line id="corte-linea" x1="180" y1="0" x2="180" y2="300" stroke="#74D7E8" stroke-width="2"/>
    </svg>`;
    const rango = $('rango-infra');
    const mover = () => { const x = 400 * (1 - rango.value / 100); $('corte-rect').setAttribute('width', x); $('corte-linea').setAttribute('x1', x); $('corte-linea').setAttribute('x2', x); };
    rango.addEventListener('input', mover); mover();
  }

  /* ---------- 3. Descubrimientos del Webb (dibujos originales) ---------- */
  const descubrimientos = [
    { anio: 'Julio de 2022', titulo: 'Su primera gran imagen', texto: 'Mostró miles de galaxias en un pedacito de cielo tan pequeño como un grano de arena sostenido con el brazo estirado.',
      dibujo: `<g>${[...Array(26)].map((_, i) => `<ellipse cx="${(i * 73) % 300 + 10}" cy="${(i * 41) % 120 + 10}" rx="${3 + i % 5}" ry="${1.5 + i % 3}" fill="${['#FFE3A3', '#E87954', '#74D7E8', '#F5F3FF'][i % 4]}" transform="rotate(${i * 23} ${(i * 73) % 300 + 10} ${(i * 41) % 120 + 10})" opacity=".9"/>`).join('')}</g>` },
    { anio: 'Desde 2022', titulo: 'Guarderías de estrellas', texto: 'Fotografió lugares donde nacen estrellas, como los “Pilares de la Creación” y la Nebulosa de Carina, viendo a través del polvo.',
      dibujo: `<path d="M60 140 C70 90 62 60 80 40 C96 60 92 100 100 140Z M130 140 C140 70 150 40 165 20 C180 50 175 100 182 140Z M210 140 C215 100 225 80 238 70 C250 90 248 120 255 140Z" fill="#C0794A" opacity=".85"/><circle cx="165" cy="22" r="5" fill="#FFE3A3"/><circle cx="80" cy="42" r="4" fill="#FFE3A3"/><circle cx="238" cy="72" r="4" fill="#FFE3A3"/>` },
    { anio: '2022', titulo: 'Aire de otros mundos', texto: 'Encontró dióxido de carbono en la atmósfera de WASP-39b, un planeta que gira alrededor de otra estrella, fuera de nuestro Sistema Solar.',
      dibujo: `<circle cx="235" cy="60" r="34" fill="#FFE3A3"/><circle cx="235" cy="60" r="46" fill="#E5A94B" opacity=".25"/><circle cx="110" cy="80" r="30" fill="#7044A5"/><circle cx="110" cy="80" r="38" fill="none" stroke="#74D7E8" stroke-width="4" opacity=".6"/>` },
    { anio: 'Desde 2022', titulo: 'Las galaxias más antiguas', texto: 'Ha encontrado galaxias cuya luz salió cuando el universo tenía unos pocos cientos de millones de años. Esa luz viajó más de 13.000 millones de años.',
      dibujo: `<circle cx="150" cy="70" r="6" fill="#E87954"/><circle cx="150" cy="70" r="16" fill="#E87954" opacity=".25"/>${[30, 55, 80].map(r2 => `<circle cx="150" cy="70" r="${r2}" fill="none" stroke="#74D7E8" stroke-dasharray="3 6" opacity=".5"/>`).join('')}` }
  ];
  const zonaD = $('webb-descubre');
  if (zonaD) descubrimientos.forEach(d => {
    const t = el('article', 'tarjeta');
    t.innerHTML = `<svg viewBox="0 0 300 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${d.dibujo}</svg>`;
    const cuerpo = el('div');
    cuerpo.append(el('span', 'anio', d.anio), el('h3', null, d.titulo), el('p', null, d.texto));
    t.append(cuerpo); zonaD.append(t);
  });
  (C.imagenesCientificas || []).filter(x => !vacio(x.archivo)).forEach(x => {
    const f = el('figure'); const img = el('img'); img.src = 'assets/images/ciencia/' + x.archivo; img.alt = x.titulo || 'Imagen del telescopio James Webb'; img.loading = 'lazy';
    const cap = el('figcaption', null, x.titulo || ''); cap.append(el('small', null, 'Crédito: ' + (x.credito || 'NASA, ESA, CSA')));
    f.append(img, cap); $('webb-imagenes').append(f);
  });

  /* ---------- 4. ¿Qué lleva el disco? ---------- */
  const contenido = [
    { nombre: 'Imágenes', num: '115', texto: ['Imágenes guardadas dentro del disco que muestran cómo es la Tierra y la vida en ella.'], lista: ['Nuestro planeta y el Sistema Solar', 'Personas, familias y niños', 'Animales, plantas, ciudades y paisajes', 'Diagramas de matemáticas y del cuerpo humano'] },
    { nombre: 'Saludos', num: '55', texto: ['Saludos en 55 idiomas, de lenguas antiguas y modernas.', 'En español se escucha un saludo para quien lo encuentre.'], lista: ['También lleva un mensaje escrito del presidente de Estados Unidos, Jimmy Carter, y del Secretario General de la ONU, Kurt Waldheim.'] },
    { nombre: 'Sonidos', num: '🌍', texto: ['Una colección de “Sonidos de la Tierra”.'], lista: ['Viento, lluvia, truenos y olas', 'Cantos de aves y de ballenas', 'Pasos, latidos del corazón y risas', 'Un tren, un avión y un cohete despegando'] },
    { nombre: 'Música', num: '90′', texto: ['Unos 90 minutos de música de muchas culturas del mundo.'], lista: ['Bach, Mozart y Beethoven', 'Música de Perú, India, Japón, Senegal y otros países', '“El Cascabel”, una canción de México', '“Johnny B. Goode” de Chuck Berry'] },
    { nombre: 'Instrucciones', num: '?', texto: ['La tapa del disco tiene dibujos que explican cómo reproducirlo, sin usar palabras.'], lista: ['Trae una aguja para poder escucharlo', 'Un mapa de púlsares (estrellas que giran) para ubicar nuestro Sol', 'Un dibujo del átomo de hidrógeno, el más común del universo, que sirve como “unidad de medida”'] }
  ];
  const pest = $('pestanas'), panel = $('panel');
  const mostrar = i => {
    [...pest.children].forEach((b, k) => b.setAttribute('aria-selected', k === i));
    const c = contenido[i];
    panel.innerHTML = '';
    const n = el('div', 'num', c.num); n.setAttribute('aria-hidden', 'true');
    const d = el('div'); c.texto.forEach(t => d.append(el('p', null, t)));
    const ul = el('ul'); c.lista.forEach(t => ul.append(el('li', null, t))); d.append(ul);
    panel.append(n, d);
    panel.style.animation = 'none'; panel.offsetHeight; panel.style.animation = '';
  };
  contenido.forEach((c, i) => { const b = el('button', null, c.nombre); b.setAttribute('role', 'tab'); b.onclick = () => mostrar(i); pest.append(b); });
  mostrar(0);

  /* ---------- 5. Cuestionario ---------- */
  const preguntas = [
    { q: '¿En qué año despegaron las naves Voyager?', o: ['1969', '1977', '2021'], b: 1, e: 'Las dos Voyager despegaron en 1977.' },
    { q: '¿Qué tipo de luz observa principalmente el James Webb?', o: ['Ultravioleta', 'Infrarroja', 'Rayos X'], b: 1, e: 'La luz infrarroja atraviesa el polvo y llega desde las galaxias más lejanas.' },
    { q: '¿En cuántos idiomas saluda el Disco de Oro?', o: ['5', '55', '155'], b: 1, e: 'El disco lleva saludos en 55 idiomas.' },
    { q: '¿Cuántas piezas doradas tiene el espejo del Webb?', o: ['6', '18', '32'], b: 1, e: 'Son 18 piezas hexagonales cubiertas de oro.' }
  ];
  let puntos = 0, respondidas = 0;
  const zonaQ = $('quiz');
  const marcador = el('p', 'marcador', `Aciertos: 0 de ${preguntas.length}`);
  preguntas.forEach(p => {
    const box = el('div', 'pregunta'); box.append(el('h4', null, p.q));
    const ops = el('div', 'opciones'); const res = el('p', 'respuesta');
    let hecho = false;
    p.o.forEach((o, i) => {
      const b = el('button', null, o);
      b.onclick = () => {
        if (i === p.b) {
          b.classList.add('bien'); res.textContent = '¡Correcto! ' + p.e;
          if (!hecho) { puntos++; }
          hecho = true; respondidas++;
          [...ops.children].forEach(x => x.disabled = true);
          marcador.textContent = `Aciertos: ${puntos} de ${preguntas.length}` + (puntos === preguntas.length ? ' · ¡Misión cumplida!' : '');
        } else { b.classList.add('mal'); res.textContent = 'Casi. Intenta otra vez.'; hecho = true; }
      };
      ops.append(b);
    });
    box.append(ops, res); zonaQ.append(box);
  });
  zonaQ.append(marcador);

  /* ---------- 6. Entrevistas en video ---------- */
  const zonaVideo = $('video');
  const idYouTube = url => { const m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : null; };
  const lista = Array.isArray(C.entrevistas) ? C.entrevistas : (C.entrevista ? [C.entrevista] : []);
  const conVideo = lista.filter(v => !vacio(v.enlace));
  if (!conVideo.length) {
    zonaVideo.append(pendiente('Próximamente', 'Las entrevistas se están terminando de editar. Muy pronto podrás verlas aquí.'));
  }
  conVideo.forEach((v, k) => {
    const art = el('article', 'entrevista');
    const marco = el('div', 'marco');
    const id = idYouTube(v.enlace);
    if (v.tipo === 'youtube' && id) {
      const btn = el('button', 'portada-video'); btn.setAttribute('aria-label', 'Reproducir ' + (v.titulo || 'la entrevista'));
      const img = el('img'); img.alt = ''; img.src = vacio(v.portada) ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : v.portada;
      btn.append(img, el('span', 'play', '▶'));
      btn.onclick = () => { const f = el('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.title = v.titulo || 'Entrevista'; marco.innerHTML = ''; marco.append(f); };
      marco.append(btn);
    } else if (v.tipo === 'archivo') {
      const vid = el('video'); vid.controls = true; vid.preload = 'metadata'; vid.playsInline = true; vid.src = v.enlace; if (!vacio(v.portada)) vid.poster = v.portada;
      vid.onerror = () => art.replaceWith(pendiente(v.titulo || 'Entrevista', 'Este video todavía no está disponible.'));
      marco.classList.add('vertical');
      vid.addEventListener('loadedmetadata', () => { if (vid.videoWidth > vid.videoHeight) marco.classList.remove('vertical'); });
      vid.addEventListener('play', () => document.querySelectorAll('#video video').forEach(o => { if (o !== vid) o.pause(); }));
      marco.append(vid);
    } else { zonaVideo.append(pendiente(v.titulo || 'Entrevista', 'Este video todavía no está disponible.')); return; }
    art.append(marco);
    const info = el('div', 'info-video');
    info.append(el('span', 'etiqueta', 'Entrevista ' + String(k + 1).padStart(2, '0')), el('h3', 'nombre-deco', v.titulo || 'Entrevista'));
    if (!vacio(v.descripcion)) info.append(el('p', null, v.descripcion));
    if (v.tipo === 'youtube') { const a = el('a', 'enlace-video', 'Si no se reproduce, ábrela en YouTube ↗'); a.href = v.enlace; a.target = '_blank'; a.rel = 'noopener'; info.append(a); }
    art.append(info); zonaVideo.append(art);
  });

  /* ---------- 7. Galerías y visor ---------- */
  const num = n => String(n).padStart(2, '0');
  const visor = $('visor'); let listas = [], total = 0, carpeta = '', actual = 0, ultimoFoco = null;
  const pintar = () => {
    const f = listas[actual];
    $('visor-img').src = carpeta + f.archivo; $('visor-img').alt = f.titulo || `Fotografía ${f.n}`;
    $('visor-num').textContent = `${num(f.n)} / ${num(total)}`; $('visor-tit').textContent = f.titulo || ''; $('visor-desc').textContent = f.descripcion || '';
  };
  const abrir = (lista, tot, dir, i) => { if (i < 0) return; listas = lista; total = tot; carpeta = dir; actual = i; ultimoFoco = document.activeElement; visor.hidden = false; document.body.style.overflow = 'hidden'; pintar(); $('visor-cerrar').focus(); };
  const cerrar = () => { visor.hidden = true; document.body.style.overflow = ''; if (ultimoFoco) ultimoFoco.focus(); };
  const paso = d => { actual = (actual + d + listas.length) % listas.length; pintar(); };
  $('visor-cerrar').onclick = cerrar; $('visor-ant').onclick = () => paso(-1); $('visor-sig').onclick = () => paso(1);
  visor.addEventListener('click', e => { if (e.target === visor) cerrar(); });
  addEventListener('keydown', e => { if (visor.hidden) return; if (e.key === 'Escape') cerrar(); if (e.key === 'ArrowLeft') paso(-1); if (e.key === 'ArrowRight') paso(1); });
  let x0 = null;
  visor.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) paso(dx < 0 ? 1 : -1); x0 = null; });

  const crearGaleria = (fotos, dir, galeria, estado) => {
    if (!galeria) return;
    fotos = Array.isArray(fotos) ? fotos : [];
    const lista = fotos.map((f, i) => ({ ...f, n: i + 1 })).filter(f => !vacio(f.archivo));
    if (estado) estado.textContent = lista.length === fotos.length
      ? `${fotos.length} fotografías. Toca una para verla en grande.`
      : `${lista.length} de ${fotos.length} fotografías cargadas. Toca una para verla en grande.`;
    fotos.forEach((f, i) => {
      if (vacio(f.archivo)) {
        const ficha = el('div', 'ficha vacia'); ficha.append(el('b', null, num(i + 1)), el('span', null, 'Foto pendiente')); galeria.append(ficha); return;
      }
      const ficha = el('button', 'ficha'); ficha.setAttribute('aria-label', `Ver fotografía ${i + 1}` + (f.titulo ? ': ' + f.titulo : ''));
      const img = el('img'); img.src = dir + f.archivo; img.alt = f.titulo || `Fotografía ${i + 1}`; img.loading = 'lazy';
      ficha.append(img, el('span', 'n', num(i + 1)));
      ficha.onclick = () => abrir(lista, fotos.length, dir, lista.findIndex(x => x.n === i + 1));
      const caja = el('figure', 'foto'); caja.append(ficha);
      img.onerror = () => { const v = el('div', 'ficha vacia'); v.append(el('b', null, num(i + 1)), el('span', null, 'Foto pendiente')); caja.replaceWith(v); };
      if (!vacio(f.titulo) || !vacio(f.descripcion)) {
        const cap = el('figcaption');
        if (!vacio(f.titulo)) cap.append(el('b', 'nombre-deco', f.titulo));
        if (!vacio(f.descripcion)) cap.append(el('span', null, f.descripcion));
        caja.append(cap);
      }
      galeria.append(caja);
    });
  };
  crearGaleria(C.fotos, 'assets/images/', $('galeria'), $('fotos-estado'));
  crearGaleria(C.fotosColegios, 'assets/images/colegios/', $('galeria-colegios'), $('colegios-estado'));

  /* ---------- 8. Audios ---------- */
  const audios = (Array.isArray(C.audios) ? C.audios : []).filter(a => !vacio(a.archivo));
  const zonaA = $('lista-audios');
  const reloj = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '--:--';
  let sonando = null;
  if (!audios.length) {
    zonaA.append(pendiente('Transmisiones en camino', 'Los audios de las estudiantes aparecerán aquí muy pronto.'));
  }
  audios.forEach((a, k) => {
    const card = el('article', 'audio');
    const audio = new Audio(); audio.preload = 'metadata'; audio.src = 'assets/audio/' + a.archivo;
    const btn = el('button', 'boton-audio', '▶'); btn.setAttribute('aria-label', 'Reproducir ' + (a.nombre || 'audio'));
    const h = el('div', 'titulo-audio'); h.append(el('span', 'etiqueta', 'Transmisión ' + String(k + 1).padStart(2, '0')), el('h3', 'nombre-deco', a.nombre || 'Audio'));
    const desc = el('p', 'desc', a.descripcion || '');
    const pista = el('div', 'pista');
    const ondas = el('span', 'ondas'); ondas.innerHTML = '<i></i><i></i><i></i><i></i><i></i>';
    const barra = el('input'); barra.type = 'range'; barra.min = 0; barra.max = 1000; barra.value = 0; barra.setAttribute('aria-label', 'Progreso de ' + (a.nombre || 'audio'));
    const t = el('span', null, '0:00 / --:--');
    pista.append(ondas, barra, t);
    card.append(btn, h, desc, pista); zonaA.append(card);
    const act = () => { t.textContent = `${reloj(audio.currentTime)} / ${reloj(audio.duration)}`; if (audio.duration) barra.value = audio.currentTime / audio.duration * 1000; };
    audio.addEventListener('loadedmetadata', act); audio.addEventListener('timeupdate', act);
    audio.addEventListener('play', () => { if (sonando && sonando !== audio) sonando.pause(); sonando = audio; btn.textContent = '❚❚'; btn.setAttribute('aria-label', 'Pausar ' + (a.nombre || 'audio')); card.classList.add('sonando'); });
    audio.addEventListener('pause', () => { btn.textContent = '▶'; btn.setAttribute('aria-label', 'Reproducir ' + (a.nombre || 'audio')); card.classList.remove('sonando'); });
    audio.addEventListener('ended', () => { barra.value = 0; });
    audio.addEventListener('error', () => { card.replaceWith(pendiente(a.nombre || 'Audio', 'Este audio todavía no está disponible.')); });
    btn.onclick = () => { audio.paused ? audio.play().catch(() => {}) : audio.pause(); };
    barra.addEventListener('input', () => { if (audio.duration) audio.currentTime = barra.value / 1000 * audio.duration; });
  });

  /* ---------- 9. Menú, progreso, aparición y botón Inicio ---------- */
  const enlaces = [...document.querySelectorAll('.menu a')];
  const marcar = id => enlaces.forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    if (on && !a.classList.contains('activo')) a.parentElement.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
    a.classList.toggle('activo', on);
  });
  const obsMenu = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) marcar(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
  enlaces.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean).forEach(s => obsMenu.observe(s));
  const obsAparece = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obsAparece.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.aparece').forEach(n => obsAparece.observe(n));
  const barraP = $('progreso'), arriba = $('arriba');
  const alDesplazar = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    barraP.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
    arriba.hidden = scrollY < innerHeight * 0.8;
  };
  addEventListener('scroll', alDesplazar, { passive: true }); alDesplazar();

  /* ---------- 10. Cielo estrellado con estrellas fugaces ---------- */
  const lienzo = $('cielo'), ctx = lienzo.getContext('2d');
  let estrellas = [], fugaces = [], semilla = 7;
  const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647;
  const preparar = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    lienzo.width = innerWidth * dpr; lienzo.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    semilla = 7;
    estrellas = Array.from({ length: Math.round(innerWidth * innerHeight / 4500) }, () => ({
      x: azar() * innerWidth, y: azar() * innerHeight, r: azar() * 1.4 + .3, f: azar() * 6.28, v: azar() * .15 + .03,
      c: azar() < .12 ? '#E5A94B' : azar() < .2 ? '#74D7E8' : '#F5F3FF'
    }));
  };
  const dibujar = t => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const s of estrellas) {
      if (!quieto) { s.y -= s.v; if (s.y < -2) s.y = innerHeight + 2; }
      ctx.globalAlpha = quieto ? .8 : .45 + .55 * Math.abs(Math.sin(t / 1400 + s.f));
      ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    }
    if (!quieto) {
      if (Math.random() < .006 && fugaces.length < 2) fugaces.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight * .5, vida: 1 });
      ctx.lineWidth = 2; ctx.lineCap = 'round';
      fugaces = fugaces.filter(f => {
        f.x += 9; f.y += 4; f.vida -= .02;
        const g = ctx.createLinearGradient(f.x - 90, f.y - 40, f.x, f.y);
        g.addColorStop(0, 'rgba(255,227,163,0)'); g.addColorStop(1, `rgba(255,243,220,${f.vida})`);
        ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(f.x - 90, f.y - 40); ctx.lineTo(f.x, f.y); ctx.stroke();
        return f.vida > 0;
      });
      requestAnimationFrame(dibujar);
    }
  };
  preparar(); addEventListener('resize', preparar); requestAnimationFrame(dibujar);
}
