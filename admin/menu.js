/* =====================================================================
   Menú común del área privada (ESSENTIA y RECOOVARE)
   - Computadora: menú lateral agrupado por negocio + botón "+ Nuevo".
   - Celular: barra abajo con Inicio, Pedidos, "+", Agenda y "Más".
   - El "+" abre un menú para crear cualquier cosa. Las páginas destino
     se abren con ?nuevo=… y aquí se toca su botón de "nuevo" cuando cargan.
   - Solo agrega el menú: no cambia los datos de ningún módulo.
   ===================================================================== */
(function () {
  if (window.__menuAdmin) return; window.__menuAdmin = true;

  var I = {
    inicio: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    pedidos: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
    agenda: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    ventas: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    gastos: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12h5v4h-5a2 2 0 0 1 0-4z"/><path d="M3 9h14"/>',
    tarjetas: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4"/>',
    interesados: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.7.8 2.7 2.5 3 5.2"/>',
    apuntes: '<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5M8 12h8M8 16h6"/>',
    catalogo: '<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',
    mas: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    pago: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19"/><path d="M15 15l2 2 3-4"/>',
    fuera: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
  };
  var ITEMS = [
    { k: 'inicio', t: 'Inicio', href: '/admin/', re: /^\/admin\/?(index\.html)?$/ },
    { g: 'RECOOVARE', n: 'r' },
    { k: 'pedidos', t: 'Pedidos', href: '/pedidos/', re: /^\/pedidos\/?(index\.html)?$/ },
    { k: 'ventas', t: 'Notas de venta', corto: 'Ventas', href: '/notas/', re: /^\/notas/ },
    { k: 'catalogo', t: 'Catálogo', href: '/?v=recoovare', externo: true },
    { g: 'ESSENTIA', n: 'e' },
    { k: 'gastos', t: 'Gastos', href: '/pedidos/gastos/', re: /^\/pedidos\/gastos/ },
    { k: 'tarjetas', t: 'Tarjetas', href: '/pedidos/tarjetas/', re: /^\/pedidos\/tarjetas/ },
    { k: 'interesados', t: 'Interesados', href: '/pedidos/interesados/', re: /^\/pedidos\/interesados/ },
    { g: 'Ambos', n: 'x' },
    { k: 'agenda', t: 'Agenda', href: '/pedidos/agenda/', re: /^\/pedidos\/agenda/ },
    { k: 'apuntes', t: 'Apuntes', href: '/admin/apuntes/', re: /^\/admin\/apuntes/ }
  ];
  // Lo que se puede crear con el "+"
  var NUEVO = [
    { k: 'ventas', n: 'r', t: 'Nota de venta', s: 'RECOOVARE', href: '/notas/?nueva=1' },
    { k: 'tarjetas', n: 'e', t: 'Gasto con tarjeta', s: 'Compra a contado o a meses', href: '/pedidos/tarjetas/?nuevo=compra', ruta: /^\/pedidos\/tarjetas/, btn: 'btn-compra' },
    { k: 'gastos', n: 'e', t: 'Gasto', s: 'Se resta de las utilidades', href: '/pedidos/gastos/?nuevo=1', ruta: /^\/pedidos\/gastos/, btn: 'btn-nuevo' },
    { k: 'interesados', n: 'e', t: 'Interesado', s: 'Cliente esperando un perfume', href: '/pedidos/interesados/?nuevo=1', ruta: /^\/pedidos\/interesados/, btn: 'nuevo' },
    { k: 'pago', n: 'e', t: 'Pago de tarjeta', s: 'Lo que le pagaste al banco', href: '/pedidos/tarjetas/?nuevo=pago', ruta: /^\/pedidos\/tarjetas/, btn: 'btn-pago' },
    { k: 'agenda', n: 'x', t: 'Evento en la agenda', s: 'Cita, entrega o pendiente', href: '/pedidos/agenda/?nuevo=1', ruta: /^\/pedidos\/agenda/, btn: 'btn-nuevo' },
    { k: 'apuntes', n: 'x', t: 'Apunte', s: 'Una nota para no olvidar', href: '/admin/apuntes/?nuevo=1', ruta: /^\/admin\/apuntes/, btn: 'nuevo' }
  ];
  var ABAJO = ['inicio', 'pedidos', 'agenda'];
  var ruta = location.pathname;
  var links = ITEMS.filter(function (it) { return it.k; });
  function ico(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[k] + '</svg>'; }
  function activo(it) { return it.re && it.re.test(ruta); }
  function enlace(it, clase, corto) {
    return '<a class="' + clase + '" href="' + it.href + '"' + (it.externo ? ' target="_blank" rel="noopener"' : '') + (activo(it) ? ' aria-current="page"' : '') + '>' +
      ico(it.k) + '<span>' + (corto && it.corto ? it.corto : it.t) + '</span>' + (it.externo ? '<svg class="ma-ext" viewBox="0 0 24 24" aria-hidden="true">' + I.fuera + '</svg>' : '') + '</a>';
  }

  var css = '' +
    '.ma-lado,.ma-abajo,.ma-hoja,.ma-nuevo,.ma-velo{font-family:Inter,system-ui,-apple-system,sans-serif;box-sizing:border-box}' +
    '.ma-lado *,.ma-abajo *,.ma-hoja *,.ma-nuevo *{box-sizing:border-box}' +
    '.ma-lado svg,.ma-abajo svg,.ma-hoja svg,.ma-nuevo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}' +
    '.ma-lado{position:fixed;left:0;top:0;bottom:0;width:212px;background:#111318;color:#C9CDD6;display:flex;flex-direction:column;gap:2px;padding:14px 10px;z-index:30;overflow-y:auto}' +
    '.ma-marca{display:flex;flex-direction:column;padding:4px 10px 12px;color:#fff;font-weight:800;font-size:17px;line-height:1.15;text-decoration:none}' +
    '.ma-marca small{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#7D838E;margin-bottom:2px}' +
    '.ma-mas-btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;margin:0 2px 10px;border:0;border-radius:12px;background:#2F7FD6;color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}' +
    '.ma-mas-btn:hover{background:#3A8BE3}' +
    '.ma-grupo{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:12px 10px 4px}' +
    '.ma-grupo.r{color:#E3B27A}.ma-grupo.e{color:#7EB6F2}.ma-grupo.x{color:#7D838E}' +
    '.ma-it{display:flex;align-items:center;gap:10px;min-height:42px;padding:8px 10px;border-radius:10px;color:inherit;text-decoration:none;font-size:14.5px;font-weight:600}' +
    '.ma-it:hover{background:rgba(255,255,255,.07);color:#fff}' +
    '.ma-it[aria-current]{background:#fff;color:#111318}' +
    '.ma-ext{width:14px!important;height:14px!important;margin-left:auto;opacity:.6}' +
    '.ma-abajo{display:none}' +
    'body.con-menu .barra-links{display:none!important}' +
    '.ma-hoja{display:none}' +
    /* menú de "+" */
    '.ma-velo{position:fixed;inset:0;background:rgba(17,19,24,.35);z-index:80;display:none}' +
    '.ma-velo.abierto{display:block}' +
    '.ma-nuevo{position:fixed;z-index:81;background:#fff;border:1px solid #E4E6EB;color:#111318;border-radius:18px;padding:10px;display:none;flex-direction:column;gap:2px;box-shadow:0 20px 50px rgba(17,19,24,.18)}' +
    '.ma-nuevo.abierto{display:flex}' +
    '.ma-nuevo h2{font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#5B616E;margin:4px 8px 6px}' +
    '.ma-op{display:flex;align-items:center;gap:12px;min-height:56px;padding:8px 10px;border-radius:12px;color:#111318;text-decoration:none}' +
    '.ma-op:hover,.ma-op:focus-visible{background:#F1F2F5}' +
    '.ma-op b{display:block;font-size:15px;font-weight:700}' +
    '.ma-op small{display:block;font-size:12.5px;color:#5B616E}' +
    '.ma-op i{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex:none}' +
    '.ma-op.r i{background:#F3E7DF;color:#6B3A22}.ma-op.e i{background:#E3ECFE;color:#1741A6}.ma-op.x i{background:#ECEDF0;color:#23262D}' +
    '.ma-sep2{height:1px;background:#E4E6EB;margin:4px 8px}' +
    '@media (min-width:1100px){body.con-menu{padding-left:212px!important}body.con-menu .nube-pill{left:224px!important}' +
      '.ma-nuevo{left:224px;top:64px;width:340px}' +
    '}' +
    '@media (max-width:1099.98px){' +
      '.ma-lado{display:none}' +
      'body.con-menu{padding-bottom:calc(72px + env(safe-area-inset-bottom))!important}' +
      '.ma-abajo{display:grid;grid-template-columns:repeat(5,1fr);align-items:center;position:fixed;left:0;right:0;bottom:0;z-index:69;background:#111318;padding:4px 4px calc(4px + env(safe-area-inset-bottom))}' +
      '.ma-ab{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:58px;color:#AEB4C0;text-decoration:none;font-size:11.5px;font-weight:700;border-radius:12px;background:none;border:0;font-family:inherit;cursor:pointer}' +
      '.ma-ab[aria-current],.ma-ab[aria-expanded="true"]{color:#fff}' +
      '.ma-ab[aria-current] svg{color:#7EB6F2}' +
      '.ma-ab-mas{display:flex;justify-content:center;background:none;border:0;padding:0;cursor:pointer}' +
      '.ma-ab-mas span{width:54px;height:54px;border-radius:50%;background:#2F7FD6;color:#fff;display:flex;align-items:center;justify-content:center;margin-top:-22px;border:4px solid #111318}' +
      '.ma-ab-mas svg{width:26px;height:26px;stroke-width:2.2}' +
      '.ma-ab-mas[aria-expanded="true"] span{background:#fff;color:#111318;transform:rotate(45deg)}' +
      '.ma-hoja{position:fixed;left:8px;right:8px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:70;background:#fff;border:1px solid #E4E6EB;border-radius:18px;box-shadow:0 10px 30px rgba(17,19,24,.2);padding:8px;flex-direction:column;gap:2px}' +
      '.ma-hoja.abierta{display:flex}' +
      '.ma-hoja .ma-it{color:#23262D}.ma-hoja .ma-it:hover{background:#F1F2F5}' +
      '.ma-hoja .ma-it[aria-current]{background:#111318;color:#fff}' +
      '.ma-hoja .ma-grupo{padding:8px 10px 2px}' +
      '.ma-hoja .ma-grupo.r{color:#6B3A22}.ma-hoja .ma-grupo.e{color:#1741A6}.ma-hoja .ma-grupo.x{color:#5B616E}' +
      '.ma-nuevo{left:0;right:0;bottom:0;border-radius:22px 22px 0 0;padding:10px 10px calc(14px + env(safe-area-inset-bottom));border-bottom:0;max-height:88vh;overflow-y:auto}' +
      '.ma-nuevo::before{content:"";width:40px;height:4px;border-radius:4px;background:#CDD1D9;margin:2px auto 6px;display:block;flex:none}' +
      'body.con-menu .nube-pill{bottom:calc(84px + env(safe-area-inset-bottom))!important}' +
      'body.con-menu:has(.modal:not([hidden])) .ma-abajo,body.con-menu:has(.modal:not([hidden])) .ma-hoja{display:none!important}' +
      'body.con-menu:has(.modal:not([hidden])) .nube-pill{bottom:12px!important}' +
      'body.con-menu .toast{bottom:calc(84px + env(safe-area-inset-bottom))!important}' +
      'body.con-menu .acciones-panel{bottom:calc(70px + env(safe-area-inset-bottom))!important}' +
    '}' +
    '@media (max-width:1000px){body.con-menu.ancho-80 .nube-pill,body.con-menu.ancho-58 .nube-pill{bottom:calc(168px + env(safe-area-inset-bottom))!important}' +
    '}' +
    '@media print{.ma-lado,.ma-abajo,.ma-hoja,.ma-nuevo,.ma-velo{display:none!important}body.con-menu{padding:0!important}}';

  function montar() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    var lado = document.createElement('nav');
    lado.className = 'ma-lado no-imprimir'; lado.setAttribute('aria-label', 'Menú del área privada');
    lado.innerHTML = '<a class="ma-marca" href="/admin/"><small>ESSENTIA · RECOOVARE</small>Mi negocio</a>' +
      '<button type="button" class="ma-mas-btn" data-nuevo aria-haspopup="dialog" aria-expanded="false">' + ico('plus') + 'Nuevo</button>' +
      ITEMS.map(function (it) { return it.g ? '<div class="ma-grupo ' + it.n + '">' + it.g + '</div>' : enlace(it, 'ma-it'); }).join('');

    var abajo = document.createElement('nav');
    abajo.className = 'ma-abajo no-imprimir'; abajo.setAttribute('aria-label', 'Menú del área privada');
    var porK = function (k) { return links.find(function (it) { return it.k === k; }); };
    var resto = ITEMS.filter(function (it) { return !it.k || ABAJO.indexOf(it.k) < 0; });
    var masActivo = resto.some(activo);
    abajo.innerHTML = enlace(porK('inicio'), 'ma-ab', true) + enlace(porK('pedidos'), 'ma-ab', true) +
      '<button type="button" class="ma-ab-mas" data-nuevo aria-haspopup="dialog" aria-expanded="false" aria-label="Crear nuevo"><span>' + ico('plus') + '</span></button>' +
      enlace(porK('agenda'), 'ma-ab', true) +
      '<button type="button" class="ma-ab" id="ma-mas" aria-expanded="false" aria-controls="ma-hoja"' + (masActivo ? ' aria-current="page"' : '') + '>' + ico('mas') + '<span>Más</span></button>';

    var hoja = document.createElement('div');
    hoja.className = 'ma-hoja no-imprimir'; hoja.id = 'ma-hoja';
    // quitar títulos de grupo que quedan vacíos
    var hojaHtml = '', pend = '';
    resto.forEach(function (it) { if (it.g) pend = '<div class="ma-grupo ' + it.n + '">' + it.g + '</div>'; else { hojaHtml += pend + enlace(it, 'ma-it'); pend = ''; } });
    hoja.innerHTML = hojaHtml;

    var velo = document.createElement('div'); velo.className = 'ma-velo no-imprimir';
    var nuevo = document.createElement('div');
    nuevo.className = 'ma-nuevo no-imprimir'; nuevo.setAttribute('role', 'dialog'); nuevo.setAttribute('aria-label', 'Crear nuevo');
    nuevo.innerHTML = '<h2>Crear nuevo</h2>' + NUEVO.map(function (o, i) {
      return (i === 4 ? '<div class="ma-sep2"></div>' : '') + '<a class="ma-op ' + o.n + '" href="' + o.href + '" data-i="' + i + '"><i>' + ico(o.k) + '</i><span><b>' + o.t + '</b><small>' + o.s + '</small></span></a>';
    }).join('');

    document.body.appendChild(lado); document.body.appendChild(hoja); document.body.appendChild(abajo);
    document.body.appendChild(velo); document.body.appendChild(nuevo);
    document.body.classList.add('con-menu');

    var btnMas = abajo.querySelector('#ma-mas');
    var btnsNuevo = document.querySelectorAll('[data-nuevo]');
    function cerrarHoja() { hoja.classList.remove('abierta'); btnMas.setAttribute('aria-expanded', 'false'); }
    function cerrarNuevo() { nuevo.classList.remove('abierto'); velo.classList.remove('abierto'); btnsNuevo.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
    function abrirNuevo() { cerrarHoja(); nuevo.classList.add('abierto'); velo.classList.add('abierto'); btnsNuevo.forEach(function (b) { b.setAttribute('aria-expanded', 'true'); }); var a = nuevo.querySelector('a'); if (a) a.focus({ preventScroll: true }); }
    btnMas.addEventListener('click', function (e) {
      e.stopPropagation(); cerrarNuevo();
      var ab = !hoja.classList.contains('abierta');
      hoja.classList.toggle('abierta', ab); btnMas.setAttribute('aria-expanded', String(ab));
    });
    btnsNuevo.forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); if (nuevo.classList.contains('abierto')) cerrarNuevo(); else abrirNuevo(); }); });
    velo.addEventListener('click', cerrarNuevo);
    nuevo.addEventListener('click', function (e) {
      var a = e.target.closest('[data-i]'); if (!a) return;
      var o = NUEVO[+a.getAttribute('data-i')];
      // Si ya estás en esa sección, abre el formulario sin recargar
      if (o.ruta && o.ruta.test(ruta) && document.getElementById(o.btn)) { e.preventDefault(); cerrarNuevo(); document.getElementById(o.btn).click(); }
    });
    document.addEventListener('click', function (e) { if (!hoja.contains(e.target)) cerrarHoja(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { cerrarHoja(); cerrarNuevo(); } });
    window.RecoovareMenu = { abrirNuevo: abrirNuevo };
  }
  if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);

  /* ---------- Como app: pantalla de carga y última sección ---------- */
  (function () {
    var app = false, abierta = false;
    try { app = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; } catch (e) {}
    try { abierta = sessionStorage.getItem('app_abierta') === '1'; } catch (e) {}
    var esInicio = /^\/admin\/?(index\.html)?$/.test(ruta);
    var sinParams = !location.search && !location.hash;
    // Al abrir la app instalada en el inicio, volver a la última sección que usaste
    var ult = ''; try { ult = localStorage.getItem('ultima_seccion') || ''; } catch (e) {}
    if (app && !abierta && esInicio && sinParams && ult && ult !== ruta && /^\/(pedidos|notas|admin)\//.test(ult)) { location.replace(ult); return; }
    try { localStorage.setItem('ultima_seccion', ruta); } catch (e) {}
    if (abierta) return;
    try { sessionStorage.setItem('app_abierta', '1'); } catch (e) {}

    var st = document.createElement('style');
    st.textContent = '.ma-splash{position:fixed;inset:0;z-index:200;background:#F6F7F9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:Inter,system-ui,sans-serif;color:#111318;transition:opacity .35s ease}' +
      '.ma-splash.fuera{opacity:0;pointer-events:none}' +
      '.ma-splash img{width:112px;height:112px;border-radius:26px;box-shadow:0 10px 30px rgba(17,19,24,.15);animation:ma-lat 1.6s ease-in-out infinite}' +
      '.ma-splash b{font-size:22px;font-weight:800;letter-spacing:-.01em}' +
      '.ma-splash small{font-size:11px;font-weight:800;letter-spacing:.16em;color:#5B616E;margin-top:-8px}' +
      '.ma-splash small span.r{color:#6B3A22}.ma-splash small span.e{color:#2563EB}' +
      '.ma-splash i{width:26px;height:26px;border-radius:50%;border:3px solid #E4E6EB;border-top-color:#2F7FD6;animation:ma-gira .8s linear infinite;margin-top:14px}' +
      '@keyframes ma-gira{to{transform:rotate(360deg)}}@keyframes ma-lat{50%{transform:scale(1.04)}}' +
      '@media (prefers-reduced-motion:reduce){.ma-splash img,.ma-splash i{animation:none}}';
    document.head.appendChild(st);
    var sp = document.createElement('div');
    sp.className = 'ma-splash'; sp.setAttribute('role', 'status'); sp.setAttribute('aria-label', 'Cargando');
    sp.innerHTML = '<img src="/fotos/app-192.png?v=3" alt=""><b>Mi negocio</b><small><span class="r">RECOOVARE</span> · <span class="e">ESSENTIA</span></small><i aria-hidden="true"></i>';
    (document.body || document.documentElement).appendChild(sp);
    var t0 = Date.now(), quitado = false;
    function quitar() {
      if (quitado) return; quitado = true;
      setTimeout(function () { sp.classList.add('fuera'); setTimeout(function () { sp.remove(); }, 400); }, Math.max(0, 700 - (Date.now() - t0)));
    }
    window.addEventListener('nube-lista', quitar);
    // Páginas sin datos en línea, o si algo tarda: no dejar la pantalla puesta
    window.addEventListener('load', function () { if (!window.RecoovareNube) quitar(); });
    setTimeout(quitar, 7000);
  })();

  /* Abrir el formulario de "nuevo" cuando se llega con ?nuevo=… */
  (function () {
    var q = new URLSearchParams(location.search), v = q.get('nuevo'); if (!v) return;
    var mapa = [
      [/^\/pedidos\/tarjetas/, v === 'pago' ? 'btn-pago' : 'btn-compra'],
      [/^\/pedidos\/gastos/, 'btn-nuevo'],
      [/^\/pedidos\/interesados/, 'nuevo'],
      [/^\/pedidos\/agenda/, 'btn-nuevo'],
      [/^\/admin\/apuntes/, 'nuevo']
    ].find(function (m) { return m[0].test(ruta); });
    if (!mapa) return;
    q.delete('nuevo');
    try { history.replaceState(null, '', ruta + (q.toString() ? '?' + q : '') + location.hash); } catch (e) {}
    var intentos = 0;
    (function probar() {
      if (document.querySelector('.modal:not([hidden])')) return;      // ya se abrió
      var b = document.getElementById(mapa[1]);
      if (b && document.readyState !== 'loading') b.click();
      if (++intentos < 40) setTimeout(probar, 250);
    })();
  })();

  // App instalable (Recoovare Admin)
  if ('serviceWorker' in navigator) { window.addEventListener('load', function () { navigator.serviceWorker.register('/sw-admin.js', { scope: '/' }).catch(function () {}); }); }
})();
