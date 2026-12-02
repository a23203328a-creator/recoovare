/* =====================================================================
   Panel de inicio (privado). Solo LEE los datos de Pedidos, Agenda y
   Apuntes; no cambia nada.
   ===================================================================== */
(function () {
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var $ = function (id) { return document.getElementById(id); };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function leer(k, d) { try { var v = localStorage.getItem(k); var j = v ? JSON.parse(v) : d; return j == null ? d : j; } catch (e) { return d; } }
  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }
  function dinero(n) { n = Math.round(num(n)); return '$' + n.toLocaleString('es-MX'); }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function fechaDe(s) { var p = String(s).slice(0, 10).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function sumarDias(s, n) { var d = fechaDe(s); d.setDate(d.getDate() + n); return iso(d); }
  function aMin(h) { var p = String(h || '0:0').split(':'); return (+p[0] || 0) * 60 + (+p[1] || 0); }
  function corta(s) { var d = fechaDe(s); return DIAS[d.getDay()].slice(0, 3) + ' ' + d.getDate() + ' ' + MESES[d.getMonth()].slice(0, 3); }
  var HOY = iso(new Date()), FIN7 = sumarDias(HOY, 6);

  var pedidos = leer('recoovare_pedidos', []); if (!Array.isArray(pedidos)) pedidos = [];
  var agenda = leer('recoovare_agenda', []); if (!Array.isArray(agenda)) agenda = [];
  var apuntes = leer('admin_apuntes', []); if (!Array.isArray(apuntes)) apuntes = [];
  agenda = agenda.filter(function (e) { return e && !e.borrado && e.fecha; });
  var SIN_TIEMPO = ['pago', 'pendiente', 'recordatorio'];

  function activo(p) { return p.estado !== 'Entregado' && p.estado !== 'Cancelado'; }
  function saldo(p) {
    var total = num(p.precioProducto) + num(p.extras);
    var pagado = (p.pagos || []).reduce(function (s, x) { return s + num(x.monto); }, 0);
    return Math.max(0, total - pagado);
  }
  function pedidoPorId(id) { return pedidos.find(function (p) { return p.id === id; }) || null; }
  // Igual que la agenda: entregas de pedidos cancelados o borrados no se muestran; la fecha la manda el pedido.
  // Pendientes sin hacer de días pasados se muestran hoy como atrasados.
  agenda = agenda.filter(function (e) {
    if (e.tipo !== 'entrega_r' || !pedidos.length) return true;
    var p = pedidoPorId(e.pedidoId); return p && p.estado !== 'Cancelado';
  }).map(function (e) {
    if (e.tipo === 'entrega_r' && !e.hecho) { var p = pedidoPorId(e.pedidoId); if (p && p.entrega && p.entrega !== e.fecha) e = Object.assign({}, e, { fecha: p.entrega }); }
    if (e.tipo === 'pendiente' && !e.hecho && e.fecha < HOY) e = Object.assign({}, e, { fecha: HOY, atrasadoDe: e.fecha });
    return e;
  });
  function etiqueta(e) {
    if (e.tipo === 'cita_r') return { t: 'Cita de diseño', n: 'r' };
    if (e.tipo === 'entrega_r') return { t: e.metodo === 'instalacion' ? 'Instalación' : e.metodo === 'recoge' ? 'Recoge en el local' : 'Entrega', n: 'r' };
    if (e.tipo === 'essentia') return { t: e.modo === 'local' ? 'Visita al local' : 'Entrega', n: 'e' };
    if (e.tipo === 'ocupado') return { t: 'Ocupado', n: 'o' };
    var n = e.negocio === 'e' ? 'e' : 'r';
    return { t: { reunion: 'Reunión', pendiente: 'Pendiente', recordatorio: 'Recordatorio', pago: e.dir === 'cobrar' ? 'Cobrar' + (num(e.monto) ? ' ' + dinero(e.monto) : '') : 'Pagar' + (num(e.monto) ? ' ' + dinero(e.monto) : '') }[e.tipo] || 'Evento', n: n };
  }
  function quien(e) {
    if (e.tipo === 'ocupado') return e.razon || '';
    if (e.tipo === 'reunion' || SIN_TIEMPO.indexOf(e.tipo) >= 0) return e.asunto || '';
    if (e.tipo === 'entrega_r') { var p = pedidoPorId(e.pedidoId); return p ? (p.cliente || 'Sin nombre') + (p.folio ? ' · ' + p.folio : '') : (e.cliente || ''); }
    return e.cliente || '';
  }

  /* ---------- saludo ---------- */
  var ahora = new Date(), h = ahora.getHours();
  $('saludo').textContent = (h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches') + ', Lancer';
  var fTxt = DIAS[ahora.getDay()] + ' ' + ahora.getDate() + ' de ' + MESES[ahora.getMonth()];
  $('saludo-fecha').textContent = fTxt.charAt(0).toUpperCase() + fTxt.slice(1);

  /* ---------- datos base ---------- */
  var interesados = leer('essentia_interesados', []); if (!Array.isArray(interesados)) interesados = [];
  var activos = pedidos.filter(activo);
  var sinBoceto = activos.filter(function (p) { return p.estado === 'Pendiente de boceto'; });
  var enRevision = activos.filter(function (p) { return p.estado === 'En revisión'; });
  var entregasAg = agenda.filter(function (e) { return e.tipo === 'entrega_r' && !e.hecho && e.fecha >= HOY && e.fecha <= FIN7; });
  var agendados = {}; agenda.forEach(function (e) { if (e.tipo === 'entrega_r' && !e.hecho) agendados[e.pedidoId] = 1; });
  var acordadasSinAgendar = activos.filter(function (p) { return p.entrega && p.entrega >= HOY && p.entrega <= FIN7 && !agendados[p.id]; });
  var sinAgendar = activos.filter(function (p) { return !agendados[p.id]; });
  var conSaldo = pedidos.filter(function (p) { return p.estado !== 'Cancelado' && saldo(p) > 0; });
  var porCobrar = conSaldo.reduce(function (s, p) { return s + saldo(p); }, 0);
  var atrasados = activos.filter(function (p) { return p.entrega && p.entrega < HOY; });
  // Pagos de tarjeta: los pone Tarjetas en la agenda (uno por corte cerrado)
  var pagosTj = agenda.filter(function (e) { return e.tarjetaId && e.tipo === 'pago' && !e.hecho; }).sort(function (a, b) { return a.fecha.localeCompare(b.fecha); });
  var tjTotal = pagosTj.reduce(function (s, e) { return s + num(e.monto); }, 0);
  var intAct = interesados.filter(function (x) { return x && !x.borrado && (x.estado === 'esperando' || x.estado === 'avisado'); });
  var porAvisar = intAct.filter(function (x) { return x.llego && x.estado === 'esperando'; });
  function dias(f) { return Math.round((fechaDe(f) - fechaDe(HOY)) / 86400000); }
  function cuando(f) { var d = dias(f); return d < 0 ? 'Vencido hace ' + (-d) + (d === -1 ? ' día' : ' días') : d === 0 ? 'Vence hoy' : d === 1 ? 'Vence mañana' : 'Vence en ' + d + ' días'; }
  function nomTj(e) { return String(e.asunto || 'Tarjeta').replace(/^Pagar\s+/i, '').replace(/^Tarjeta\s+/i, ''); }

  /* ---------- íconos ---------- */
  var IC = {
    entrega: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
    cita: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    pago: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4"/>',
    pendiente: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',
    aviso: '<path d="M12 3v2M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    perfume: '<rect x="6" y="9" width="12" height="12" rx="3"/><path d="M10 9V6h4v3M12 3v3"/>',
    pedido: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (IC[k] || IC.pendiente) + '</svg>'; }
  function icoDe(e) {
    if (e.tipo === 'entrega_r' || e.tipo === 'essentia') return 'entrega';
    if (e.tipo === 'cita_r' || e.tipo === 'reunion') return 'cita';
    if (e.tipo === 'pago') return 'pago';
    if (e.tipo === 'recordatorio') return 'aviso';
    if (e.tipo === 'ocupado') return 'reloj';
    return 'pendiente';
  }
  // fila: { n: 'r'|'e'|'o', ico, tit, sub, href, chip, cls }
  function fila(x) {
    return '<li data-n="' + x.n + '" class="' + (x.cls || '') + '"><a href="' + x.href + '">' +
      '<span class="in-ico ' + x.n + (x.alerta ? ' rojo' : '') + '">' + svg(x.ico) + '</span>' +
      '<span class="in-txt"><b>' + esc(x.tit) + '</b>' + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</span>' +
      (x.chip ? '<span class="in-chip ' + (x.chipCls || '') + '">' + esc(x.chip) + '</span>' : '') + '</a></li>';
  }
  function filaEvento(e, conDia) {
    var et = etiqueta(e), q = quien(e);
    var hora = e.hora ? String(e.hora).slice(0, 5) : '';
    var cuandoTxt = conDia ? (e.fecha === sumarDias(HOY, 1) ? 'Mañana' : corta(e.fecha)) + (hora ? ' · ' + hora : '') : (hora || 'Todo el día');
    var negTxt = et.n === 'r' ? 'RECOOVARE' : et.n === 'e' ? 'ESSENTIA' : '';
    var esTj = e.tarjetaId && e.tipo === 'pago';
    return {
      n: et.n, ico: icoDe(e), tit: esTj ? 'Pagar ' + nomTj(e) : et.t + (q ? ' · ' + q : ''),
      sub: [cuandoTxt, esTj ? dinero(e.monto) : negTxt].filter(Boolean).join(' · '),
      href: esTj ? '../pedidos/tarjetas/' : '../pedidos/agenda/#' + e.fecha,
      chip: e.hecho ? 'Hecho' : e.atrasadoDe ? 'Atrasado' : esTj ? 'Pagar' : '', chipCls: e.hecho ? 'ok' : e.atrasadoDe ? 'rojo' : esTj ? 'azul' : '',
      cls: e.hecho ? 'hecho' : '', alerta: !!e.atrasadoDe
    };
  }

  /* ---------- listas ---------- */
  var filasHoy = [];
  atrasados.forEach(function (p) {
    filasHoy.push({ n: 'r', ico: 'pedido', tit: 'Entrega atrasada · ' + (p.cliente || 'Sin nombre'), sub: (p.folio || '') + ' · era el ' + corta(p.entrega), href: '../pedidos/?abrir=' + encodeURIComponent(p.id), chip: 'Revisar', chipCls: 'rojo', alerta: true });
  });
  pagosTj.filter(function (e) { return e.fecha <= HOY; }).forEach(function (e) {
    filasHoy.push({ n: 'e', ico: 'pago', tit: 'Pagar ' + nomTj(e), sub: dinero(e.monto) + ' · ' + cuando(e.fecha), href: '../pedidos/tarjetas/', chip: 'Pagar', chipCls: 'rojo', alerta: true });
  });
  // clientes por avisar, agrupados por perfume
  var grpAv = {};
  porAvisar.forEach(function (x) { var k = String(x.perfume || '').toLowerCase(); (grpAv[k] = grpAv[k] || { nom: x.perfume, n: 0 }).n++; });
  Object.keys(grpAv).forEach(function (k) {
    var g = grpAv[k];
    filasHoy.push({ n: 'e', ico: 'perfume', tit: 'Avisar a ' + g.n + (g.n === 1 ? ' cliente' : ' clientes'), sub: 'Ya llegó ' + g.nom, href: '../pedidos/interesados/', chip: 'WhatsApp', chipCls: 'verde' });
  });
  agenda.filter(function (e) { return e.fecha === HOY && !(e.tarjetaId && e.tipo === 'pago'); })
    .sort(function (a, b) { return (a.hecho ? 1 : 0) - (b.hecho ? 1 : 0) || (a.hora ? 1 : 0) - (b.hora ? 1 : 0) || aMin(a.hora) - aMin(b.hora); })
    .forEach(function (e) { filasHoy.push(filaEvento(e, false)); });

  var filasProx = agenda.filter(function (e) { return e.fecha > HOY && !e.hecho; })
    .sort(function (a, b) { return a.fecha.localeCompare(b.fecha) || (a.hora ? 1 : 0) - (b.hora ? 1 : 0) || aMin(a.hora) - aMin(b.hora); })
    .map(function (e) { return filaEvento(e, true); });

  var orden = { 'Pendiente de boceto': 1, 'En revisión': 2, 'Listo para entregar': 3 };
  var filasAten = activos.filter(function (p) { return orden[p.estado] || (p.entrega && p.entrega < HOY); })
    .sort(function (a, b) {
      var ra = (a.entrega && a.entrega < HOY) ? 0 : orden[a.estado], rb = (b.entrega && b.entrega < HOY) ? 0 : orden[b.estado];
      return ra - rb || (a.entrega || '9999').localeCompare(b.entrega || '9999');
    }).map(function (p) {
      var m = (p.entrega && p.entrega < HOY) ? ['Atrasado', 'rojo'] : p.estado === 'Pendiente de boceto' ? ['Hacer boceto', 'ambar'] : p.estado === 'En revisión' ? ['Por aprobar', 'azul'] : ['Avisar: listo', 'verde'];
      var s = saldo(p);
      return { n: 'r', ico: 'pedido', tit: (p.cliente || 'Sin nombre') + ' · ' + (p.producto || p.folio || ''), sub: [p.folio, p.entrega ? 'Entrega ' + corta(p.entrega) : '', s > 0 ? 'Debe ' + dinero(s) : ''].filter(Boolean).join(' · '), href: '../pedidos/?abrir=' + encodeURIComponent(p.id), chip: m[0], chipCls: m[1], alerta: m[1] === 'rojo' };
    });

  var filasTj = pagosTj.map(function (e) {
    var d = dias(e.fecha);
    return { n: 'e', ico: 'pago', tit: nomTj(e), sub: corta(e.fecha) + ' · ' + cuando(e.fecha), href: '../pedidos/tarjetas/', chip: dinero(e.monto), chipCls: d <= 3 ? 'rojo' : d <= 7 ? 'ambar' : '', alerta: d <= 3 };
  });

  /* ---------- pintar según negocio ---------- */
  var neg = 'todo';
  try { neg = localStorage.getItem('inicio_negocio') || 'todo'; } catch (e) {}
  if (['todo', 'r', 'e'].indexOf(neg) < 0) neg = 'todo';
  function kpi(href, titulo, valor, sub, color) {
    return '<a class="in-kpi' + (color ? ' ' + color : '') + '" href="' + href + '"><span>' + titulo + '</span><strong>' + valor + '</strong><small>' + sub + '</small></a>';
  }
  function deNeg(l) { return l.filter(function (x) { return neg === 'todo' || x.n === neg; }); }
  function lista(id, l, max, vacio) {
    var v = deNeg(l);
    $(id).innerHTML = v.length ? v.slice(0, max).map(fila).join('') + (v.length > max ? '<li class="in-mas">y ' + (v.length - max) + ' más</li>' : '') : '<li class="in-vacio">' + vacio + '</li>';
  }
  function pintar() {
    document.querySelectorAll('.in-neg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-neg') === neg)); });
    document.body.setAttribute('data-neg', neg);
    var nHoy = deNeg(filasHoy).filter(function (x) { return x.cls !== 'hecho'; }).length;
    var proxTj = pagosTj[0];
    var k = '';
    if (neg === 'todo') {
      k = kpi('../pedidos/', 'Pedidos activos', activos.length, 'RECOOVARE, sin entregar') +
        kpi('../pedidos/', 'Por cobrar', dinero(porCobrar), conSaldo.length + (conSaldo.length === 1 ? ' pedido con saldo' : ' pedidos con saldo'), porCobrar > 0 ? 'ambar' : '') +
        kpi('../pedidos/tarjetas/', 'Tarjetas por pagar', dinero(tjTotal), proxTj ? 'Próximo: ' + nomTj(proxTj) + ' ' + corta(proxTj.fecha) : 'Sin cortes por pagar', tjTotal > 0 ? 'rojo' : '') +
        kpi('../pedidos/agenda/#' + HOY, 'Para hoy', nHoy, nHoy ? 'Cosas por hacer' : 'Día libre', nHoy ? 'azul' : '');
    } else if (neg === 'r') {
      k = kpi('../pedidos/', 'Pedidos activos', activos.length, 'Sin entregar') +
        kpi('../pedidos/', 'Bocetos pendientes', sinBoceto.length + enRevision.length, sinBoceto.length + ' por hacer · ' + enRevision.length + ' por aprobar', (sinBoceto.length + enRevision.length) ? 'ambar' : '') +
        kpi('../pedidos/agenda/', 'Entregas en 7 días', entregasAg.length + acordadasSinAgendar.length, acordadasSinAgendar.length ? acordadasSinAgendar.length + ' sin hora en la agenda' : 'Entregas e instalaciones') +
        kpi('../pedidos/', 'Por cobrar', dinero(porCobrar), conSaldo.length + (conSaldo.length === 1 ? ' pedido con saldo' : ' pedidos con saldo'), porCobrar > 0 ? 'ambar' : '');
    } else {
      k = kpi('../pedidos/tarjetas/', 'Tarjetas por pagar', dinero(tjTotal), 'De cortes ya cerrados', tjTotal > 0 ? 'rojo' : '') +
        kpi('../pedidos/tarjetas/', 'Próximo pago', proxTj ? (dias(proxTj.fecha) <= 0 ? 'Hoy' : dias(proxTj.fecha) + (dias(proxTj.fecha) === 1 ? ' día' : ' días')) : '—', proxTj ? nomTj(proxTj) + ' · ' + dinero(proxTj.monto) : 'Nada pendiente', proxTj && dias(proxTj.fecha) <= 3 ? 'rojo' : '') +
        kpi('../pedidos/interesados/', 'Clientes esperando', intAct.length, 'Interesados en un perfume', intAct.length ? 'azul' : '') +
        kpi('../pedidos/interesados/', 'Por avisar', porAvisar.length, porAvisar.length ? 'Ya llegó su perfume' : 'Nadie pendiente', porAvisar.length ? 'verde' : '');
    }
    $('kpis').innerHTML = k;
    lista('hoy', filasHoy, 8, neg === 'e' ? 'Nada de ESSENTIA para hoy.' : neg === 'r' ? 'Nada de RECOOVARE para hoy.' : 'Nada pendiente para hoy. Buen día.');
    lista('proximos', filasProx, 6, 'No hay nada agendado en los próximos días.');
    lista('atencion', filasAten, 6, 'Todo en orden: no hay bocetos pendientes ni pedidos atrasados.');
    lista('pagos-tj', filasTj, 6, 'No tienes pagos de tarjeta pendientes.');
    $('sin-agendar').hidden = !(sinAgendar.length && neg !== 'e');
    if (sinAgendar.length) $('sin-agendar').innerHTML = '<span>' + sinAgendar.length + (sinAgendar.length === 1 ? ' pedido activo sin fecha en la agenda' : ' pedidos activos sin fecha en la agenda') + '</span><a href="../pedidos/agenda/">Agendar</a>';
  }
  document.querySelector('.in-neg').addEventListener('click', function (e) {
    var b = e.target.closest('[data-neg]'); if (!b) return;
    neg = b.getAttribute('data-neg'); try { localStorage.setItem('inicio_negocio', neg); } catch (er) {}
    pintar();
  });
  pintar();

  $('cargando').hidden = true; $('kpis').hidden = false; $('cuerpo').hidden = false;
  /* ---------- ventas de RECOOVARE (mismas cuentas que Pedidos › Reparto y comisiones) ---------- */
  var cfgR = Object.assign({ modo: 'porcentaje', pct: 50, fijo: 0 }, leer('recoovare_config_pedidos', {}));
  function calcR(p) {
    var total = num(p.precioProducto) + num(p.extras);
    var pagado = (p.pagos || []).reduce(function (s, x) { return s + num(x.monto); }, 0);
    var inter = num(p.intermediario && p.intermediario.monto);
    var base = Math.max(0, num(p.precioProducto) - inter);
    var r = p.regla || cfgR;
    var parteCalc = r.modo === 'fijo' ? num(r.fijo) : base * num(r.pct) / 100;
    var ajustada = p.ajuste !== null && p.ajuste !== '' && p.ajuste !== undefined;
    var parte = ajustada ? num(p.ajuste) : parteCalc;
    var m = p.mama || {};
    var tieneMonto = m.monto !== null && m.monto !== '' && m.monto !== undefined;
    var recibido = m.pagado ? (tieneMonto ? num(m.monto) : parte) : (tieneMonto ? num(m.monto) : 0);
    var meDebe = Math.max(0, Math.round((parte - recibido) * 100) / 100);
    return { total: total, pagado: pagado, inter: inter, parte: parte, recibido: recibido, meDebe: meDebe };
  }
  function mesDe(f) { return String(f || '').slice(0, 7); }
  function moverMes(m, n) { var p = m.split('-'); var d = new Date(+p[0], +p[1] - 1 + n, 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
  function nombreMes(m) { var p = m.split('-'); return MESES[+p[1] - 1] + ' ' + p[0]; }
  var vivosR = pedidos.filter(function (p) { return p.estado !== 'Cancelado'; });
  var VEND = ((window.CATALOGO && window.CATALOGO.vendedores) || []);
  var mesV = mesDe(HOY);
  function cuentasMes(m) {
    var del = vivosR.filter(function (p) { return mesDe(p.fecha) === m; });
    var o = { n: del.length, ventas: 0, parte: 0, mama: 0, cobrado: 0 };
    del.forEach(function (p) { var c = calcR(p); o.ventas += c.total; o.parte += c.parte; o.mama += c.recibido; });
    vivosR.forEach(function (p) { (p.pagos || []).forEach(function (x) { if (mesDe(x.fecha) === m) o.cobrado += num(x.monto); }); });
    o.lista = del; return o;
  }
  function pintarVentas() {
    if (!pedidos.length) return;
    $('ventas').hidden = false;
    var c = cuentasMes(mesV), ant = cuentasMes(moverMes(mesV, -1));
    var mamaDebe = vivosR.reduce(function (s, p) { return s + calcR(p).meDebe; }, 0);
    var comPend = vivosR.reduce(function (s, p) { return s + (p.intermediario && !p.intermediario.pagado ? num(p.intermediario.monto) : 0); }, 0);
    $('v-mes').textContent = nombreMes(mesV);
    $('v-sig').disabled = mesV >= mesDe(HOY);
    var comp = '';
    if (ant.ventas > 0) { var pct = Math.round((c.ventas - ant.ventas) / ant.ventas * 100); comp = (pct >= 0 ? '▲ ' : '▼ ') + Math.abs(pct) + '% vs. ' + MESES[+moverMes(mesV, -1).split('-')[1] - 1]; }
    var k = function (t, v, sub, cls, alc) { return '<div class="ad-v' + (cls ? ' ' + cls : '') + '"><span>' + t + (alc ? ' <em>' + alc + '</em>' : '') + '</span><strong>' + v + '</strong><small>' + sub + '</small></div>'; };
    $('v-kpis').innerHTML =
      k('Ventas', dinero(c.ventas), c.n + (c.n === 1 ? ' pedido' : ' pedidos') + (comp ? ' · ' + comp : ''), comp.indexOf('▼') === 0 ? 'baja' : comp ? 'sube' : '') +
      k('Cobrado a clientes', dinero(c.cobrado), 'Pagos recibidos en el mes') +
      k('Mi parte', dinero(c.parte), 'De los pedidos del mes') +
      k('Mi mamá me pagó', dinero(c.mama), 'De los pedidos del mes') +
      k('Mi mamá me debe', dinero(mamaDebe), 'Saldo pendiente conmigo', mamaDebe > 0 ? 'rojo' : 'verde', 'Total') +
      k('Comisiones por pagar', dinero(comPend), 'A asesores', comPend > 0 ? 'ambar' : '', 'Total');
    // últimos 6 meses
    var meses = [], i; for (i = 5; i >= 0; i--) meses.push(moverMes(mesV, -i));
    var datos = meses.map(function (m) { var x = cuentasMes(m); return { m: m, v: x.ventas, p: x.parte }; });
    var max = Math.max.apply(null, datos.map(function (d) { return d.v; }).concat([1]));
    $('v-meses').innerHTML = datos.map(function (d) {
      return '<button type="button" class="ad-mb' + (d.m === mesV ? ' sel' : '') + '" data-mes="' + d.m + '" aria-label="' + esc(nombreMes(d.m) + ': ventas ' + dinero(d.v) + ', mi parte ' + dinero(d.p)) + '">' +
        '<span class="ad-mb-val">' + (d.v ? dinero(d.v) : '—') + '</span>' +
        '<span class="ad-mb-col"><i class="v" style="height:' + Math.max(d.v ? 4 : 0, d.v / max * 100) + '%"></i><i class="p" style="height:' + Math.max(d.p ? 3 : 0, d.p / max * 100) + '%"></i></span>' +
        '<span class="ad-mb-mes">' + MESES[+d.m.split('-')[1] - 1].slice(0, 3) + '</span></button>';
    }).join('') + '<p class="ad-ley"><i class="v"></i>Ventas <i class="p"></i>Mi parte</p>';
    // por quién llegó
    var grupos = {};
    c.lista.forEach(function (p) {
      var i2 = p.intermediario || {}, v = VEND.find(function (x) { return x.codigo === i2.codigo || (i2.nombre && x.nombre.toLowerCase() === String(i2.nombre).trim().toLowerCase()); });
      var key = v ? v.nombre : (i2.nombre ? i2.nombre : 'Directo (tú)');
      grupos[key] = grupos[key] || { n: 0, v: 0, com: 0 }; grupos[key].n++; grupos[key].v += calcR(p).total; grupos[key].com += num(i2.monto);
    });
    var gl = Object.keys(grupos).map(function (k2) { return { k: k2, d: grupos[k2] }; }).sort(function (a, b) { return b.d.v - a.d.v; });
    $('v-vend').innerHTML = gl.length ? gl.map(function (g) {
      return '<li><span><b>' + esc(g.k) + '</b><small>' + g.d.n + (g.d.n === 1 ? ' pedido' : ' pedidos') + (g.d.com ? ' · comisión ' + dinero(g.d.com) : '') + '</small></span><b>' + dinero(g.d.v) + '</b></li>';
    }).join('') : '<li class="ad-vacio">Sin ventas este mes.</li>';
  }
  $('v-ant').addEventListener('click', function () { mesV = moverMes(mesV, -1); pintarVentas(); });
  $('v-sig').addEventListener('click', function () { if (mesV < mesDe(HOY)) { mesV = moverMes(mesV, 1); pintarVentas(); } });
  $('v-meses').addEventListener('click', function (e) { var b = e.target.closest('[data-mes]'); if (b) { mesV = b.getAttribute('data-mes'); pintarVentas(); } });
  pintarVentas();

  /* ---------- buscador general ---------- */
  function norm(t) { return String(t == null ? '' : t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function digitos(t) { return String(t || '').replace(/\D/g, ''); }
  var notas = leer('recoovare_notas', []); if (!Array.isArray(notas)) notas = [];
  var gastos = leer('essentia_gastos', []); if (!Array.isArray(gastos)) gastos = [];
  var agendaTodo = leer('recoovare_agenda', []); if (!Array.isArray(agendaTodo)) agendaTodo = [];
  function totalNota(n) { return (n.items || []).reduce(function (s, i) { return s + num(i.cant) * num(i.precio); }, 0); }
  var GRUPOS = [];
  function grupo(clave, titulo, items) { GRUPOS.push({ k: clave, t: titulo, items: items }); }
  grupo('pedidos', 'Pedidos', pedidos.map(function (p) {
    return { txt: [p.folio, p.notaFolio, p.cliente, p.producto, p.notas, p.ubicacion, p.intermediario && p.intermediario.nombre].join(' '), tel: p.tel, folio: [p.folio, p.notaFolio],
      orden: p.fecha || '', href: '../pedidos/?abrir=' + encodeURIComponent(p.id),
      tit: (p.folio || '') + ' · ' + (p.cliente || 'Sin nombre'), sub: [p.producto, p.estado, p.entrega ? 'Entrega ' + corta(p.entrega) : '', saldo(p) > 0 ? 'Debe ' + dinero(saldo(p)) : ''].filter(Boolean).join(' · '),
      tag: p.estado === 'Cancelado' ? 'Cancelado' : p.estado === 'Entregado' ? 'Entregado' : '' };
  }));
  grupo('notas', 'Notas de venta', notas.filter(function (n) { return n && n.folio; }).map(function (n) {
    var c = n.cliente || {};
    return { txt: [n.folio, c.nombre, (n.items || []).map(function (i) { return i.desc + ' ' + (i.detalle || ''); }).join(' '), n.notas, n.envio && n.envio.direccion].join(' '), tel: c.tel, folio: [n.folio],
      orden: n.fecha || '', href: '../notas/?abrir=' + encodeURIComponent(n.id),
      tit: n.folio + ' · ' + (c.nombre || 'Sin nombre'), sub: [(n.items || []).map(function (i) { return i.desc; }).join(', '), 'Total ' + dinero(totalNota(n)), n.fecha ? corta(String(n.fecha).slice(0, 10)) : ''].filter(Boolean).join(' · ') };
  }));
  grupo('agenda', 'Agenda', agendaTodo.filter(function (e) { return e && !e.borrado && e.fecha; }).map(function (e) {
    var et = etiqueta(e), q = quien(e);
    return { txt: [et.t, q, e.cliente, e.asunto, e.razon, e.detalle, e.lugar, e.notas, e.motivo].join(' '), tel: e.tel, folio: [],
      orden: e.fecha + ' ' + (e.hora || ''), href: '../pedidos/agenda/#' + e.fecha,
      tit: et.t + (q ? ' · ' + q : ''), sub: [corta(e.fecha) + (e.hora ? ' ' + String(e.hora).slice(0, 5) : ''), et.n === 'e' ? 'ESSENTIA' : et.n === 'r' ? 'RECOOVARE' : '', e.hecho ? 'Hecho' : ''].filter(Boolean).join(' · ') };
  }));
  grupo('apuntes', 'Apuntes', apuntes.filter(function (a) { return a && !a.borrado; }).map(function (a) {
    return { txt: [a.titulo, a.texto].join(' '), tel: a.texto, folio: [], orden: a.editado || a.creado || '', href: 'apuntes/?abrir=' + encodeURIComponent(a.id),
      tit: (a.importante ? '★ ' : '') + (a.titulo || 'Sin título'), sub: String(a.texto || '').replace(/\s+/g, ' ').slice(0, 90) };
  }));
  var EST_I = { esperando: 'Esperando', avisado: 'Avisado', vendido: 'Vendido', no: 'Ya no le interesa' };
  grupo('interesados', 'Interesados ESSENTIA', interesados.filter(function (x) { return x && !x.borrado; }).map(function (x) {
    return { txt: [x.nombre, x.perfume, x.notas, x.origen].join(' '), tel: x.tel, folio: [], orden: x.editado || x.creado || '', href: '../pedidos/interesados/?abrir=' + encodeURIComponent(x.id),
      tit: (x.nombre || 'Sin nombre') + ' · ' + (x.perfume || ''), sub: [EST_I[x.estado] || '', x.llego && (x.estado === 'esperando' || x.estado === 'avisado') ? 'Ya llegó' : '', x.tel || ''].filter(Boolean).join(' · ') };
  }));
  grupo('gastos', 'Gastos ESSENTIA', gastos.filter(function (g) { return g && !g.borrado; }).map(function (g) {
    return { txt: [g.concepto, g.categoria, g.notas, g.pago, g.negocio].join(' '), tel: '', folio: [], orden: g.fecha || '', href: '../pedidos/gastos/?abrir=' + encodeURIComponent(g.id),
      tit: (g.concepto || 'Gasto') + ' · ' + dinero(g.monto), sub: [g.fecha ? corta(g.fecha) : '', g.categoria, g.negocio === 'RECOOVARE' ? 'RECOOVARE' : ''].filter(Boolean).join(' · ') };
  }));
  GRUPOS.forEach(function (g) { g.items.forEach(function (it) { it.n = norm(it.txt); it.d = digitos(it.tel); it.f = (it.folio || []).filter(Boolean).map(norm); }); });

  function buscar(q) {
    var nq = norm(q).trim(), palabras = nq.split(/\s+/).filter(Boolean), dq = digitos(q);
    var soloNum = dq.length >= 3 && dq.length === q.replace(/[\s\-()+]/g, '').length;
    return GRUPOS.map(function (g) {
      var l = g.items.map(function (it) {
        var exacto = it.f.indexOf(nq) >= 0 ? 3 : it.f.some(function (f) { return f.indexOf(nq) >= 0; }) ? 2 : 0;
        var porTel = dq.length >= 3 && it.d.indexOf(dq) >= 0;
        var porTxt = palabras.every(function (w) { return it.n.indexOf(w) >= 0; });
        if (!(exacto || porTel || (!soloNum && porTxt) || (soloNum && porTxt))) return null;
        return { it: it, p: exacto + (porTel ? 1 : 0) };
      }).filter(Boolean).sort(function (a, b) { return b.p - a.p || String(b.it.orden).localeCompare(String(a.it.orden)); });
      return { g: g, l: l };
    }).filter(function (x) { return x.l.length; });
  }
  var abiertos = {};
  function pintarRes() {
    var q = $('buscar').value, box = $('resultados');
    if (q.trim().length < 2) { box.hidden = true; box.innerHTML = ''; return; }
    var res = buscar(q), total = res.reduce(function (s, x) { return s + x.l.length; }, 0);
    box.hidden = false;
    if (!total) { box.innerHTML = '<p class="ad-vacio">Nada coincide con «' + esc(q.trim()) + '». Prueba con otra parte del nombre o el teléfono.</p>'; return; }
    box.innerHTML = '<p class="ad-res-cab">' + total + (total === 1 ? ' resultado' : ' resultados') + ' para «' + esc(q.trim()) + '»</p>' +
      '<div class="ad-res-grid">' + res.map(function (x) {
        var max = abiertos[x.g.k] ? 50 : 5;
        return '<section class="ad-res-g"><h3>' + esc(x.g.t) + ' <span>' + x.l.length + '</span></h3><ul>' +
          x.l.slice(0, max).map(function (r) {
            return '<li><a href="' + r.it.href + '"><b>' + esc(r.it.tit) + '</b>' + (r.it.tag ? ' <span class="ad-res-tag">' + esc(r.it.tag) + '</span>' : '') + (r.it.sub ? '<small>' + esc(r.it.sub) + '</small>' : '') + '</a></li>';
          }).join('') + '</ul>' +
          (x.l.length > max ? '<button type="button" class="btn btn-claro btn-mini" data-mas="' + x.g.k + '">Ver ' + (x.l.length - max) + ' más</button>' : '') + '</section>';
      }).join('') + '</div>';
  }
  var tB = null;
  $('buscar').addEventListener('input', function () { abiertos = {}; clearTimeout(tB); tB = setTimeout(pintarRes, 120); });
  $('buscar').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { var a = $('resultados').querySelector('a'); if (a) { e.preventDefault(); location.href = a.href; } }
    if (e.key === 'Escape') { this.value = ''; pintarRes(); }
  });
  $('resultados').addEventListener('click', function (e) { var b = e.target.closest('[data-mas]'); if (b) { abiertos[b.getAttribute('data-mas')] = true; pintarRes(); } });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== $('buscar') && !/input|textarea|select/i.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); $('buscar').focus(); }
  });
})();
