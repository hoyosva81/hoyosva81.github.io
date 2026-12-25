/* Menú móvil y galería de trabajos (se arma desde proyectos.json) */
(function () {
  const raiz = document.documentElement;
  const lang = raiz.lang.startsWith('en') ? 'en' : 'es';
  const base = raiz.dataset.raiz || '';
  const T = {
    es: {
      abrir: 'Abrir visor', nueva: '(se abre en otra pestaña)', interno: 'De uso interno, sin enlace público',
      cuenta: (n, t) => `Se muestran ${n} de ${t} trabajos`, error: 'No se pudo cargar la lista de trabajos.'
    },
    en: {
      abrir: 'Open viewer', nueva: '(opens in a new tab)', interno: 'For internal use, no public link',
      cuenta: (n, t) => `Showing ${n} of ${t} projects`, error: 'The list of projects could not be loaded.'
    }
  }[lang];

  /* ---------- Menú ---------- */
  const boton = document.querySelector('.boton-menu');
  const menu = document.getElementById('menu');
  function ponerMenu(abierto) {
    menu.classList.toggle('abierto', abierto);
    boton.setAttribute('aria-expanded', String(abierto));
  }
  boton.addEventListener('click', () => ponerMenu(!menu.classList.contains('abierto')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) ponerMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { ponerMenu(false); boton.focus(); }
  });

  /* ---------- Trabajos ---------- */
  const lista = document.getElementById('lista-proyectos');
  const estado = document.getElementById('estado-filtro');
  const filtros = [...document.querySelectorAll('.filtros button')];
  const texto = (v) => (v && !Array.isArray(v) && typeof v === 'object' ? v[lang] : v);

  function crear(etiqueta, clase, contenido) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (contenido) el.textContent = contenido;
    return el;
  }
  function enlazar(a, url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; return a; }

  function trabajo(p) {
    const li = crear('li', 'trabajo' + (p.destacado ? ' destacado' : ''));
    li.dataset.temas = p.temas.join(' ');

    if (p.imagen) {
      const marco = p.enlace ? enlazar(crear('a', 'imagen'), p.enlace) : crear('div', 'imagen');
      /* El enlace de texto de abajo ya lleva al visor; este no se repite con teclado ni lector de pantalla */
      if (p.enlace) { marco.tabIndex = -1; marco.setAttribute('aria-hidden', 'true'); }
      const img = crear('img');
      img.src = base + p.imagen;
      img.alt = texto(p.alt) || '';
      img.loading = 'lazy';
      marco.append(img);
      li.append(marco);
    }

    const cuerpo = crear('div', 'cuerpo');
    cuerpo.append(
      crear('h3', '', texto(p.titulo)),
      crear('p', 'descripcion', texto(p.descripcion)),
      crear('p', 'herramientas', texto(p.herramientas).join(' · '))
    );
    if (p.enlace) {
      const linea = crear('p', 'acceso');
      const a = enlazar(crear('a', '', T.abrir), p.enlace);
      a.append(crear('span', 'oculto-visual', `: ${texto(p.titulo)} ${T.nueva}`));
      linea.append(a);
      cuerpo.append(linea);
    } else {
      cuerpo.append(crear('p', 'interno', T.interno));
    }
    li.append(cuerpo);
    return li;
  }

  function filtrar(tema) {
    let n = 0;
    for (const li of lista.children) {
      const visible = !tema || li.dataset.temas.split(' ').includes(tema);
      li.hidden = !visible;
      if (visible) n++;
    }
    filtros.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tema === tema)));
    estado.textContent = T.cuenta(n, lista.children.length);
  }

  fetch(base + 'proyectos.json')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((proyectos) => {
      lista.replaceChildren(...proyectos.map(trabajo));
      filtros.forEach((b) => b.addEventListener('click', () => filtrar(b.dataset.tema)));
    })
    .catch(() => { lista.replaceChildren(crear('li', '', T.error)); });

  document.getElementById('anio-actual').textContent = new Date().getFullYear();
})();
