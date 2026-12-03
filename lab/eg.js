
(async function(){
const CFG = {"navidad": true, "items": [["afnan-9pm-night-out-edp", "#b9c6e6", "M\u00e1s vendido"], ["xerjoff-xj-1861-naxos-edp", "#e9c98c", ""], ["yves-saint-laurent-y-edp", "#9db7e3", ""], ["lattafa-khamrah-edp", "#e0a66a", ""], ["jean-paul-gaultier-le-male-elixir-edp", "#e8c56f", "Nuevo"]]};
const money = c => '$' + (c/100).toLocaleString('es-MX',{maximumFractionDigits:0});
const esc = t => String(t||'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const prods = await Promise.all(CFG.items.map(it=>fetch('/products/'+it[0]+'.js').then(r=>r.json())));
const img = (u,w)=>u.replace(/(\?|$)/, m=>m)+(u.includes('?')?'&':'?')+'width='+w;
const nav = CFG.navidad;
let motas=''; for(let i=1;i<=16;i++){ motas+=`<span class="eg__mota" style="--x:${(i*37)%100}%;--d:-${(i*1.7)%13}s;--t:${(i%5)*2.2+13}s;--s:${i%3+2}px;"></span>`; }
const items = prods.map((p,i)=>{ const it=CFG.items[i]; const vs=[...p.variants].sort((a,b)=>a.price-b.price); const bot=vs[vs.length-1];
 return `<div class="eg__item" role="listitem"><button type="button" class="eg__vitrina" data-i="${i}" style="--c: ${it[1]};" aria-haspopup="dialog" aria-label="${esc(p.title)}, ${money(bot.price)}"><span class="eg__arco"><span class="eg__luz"></span><span class="eg__piso"></span><img class="eg__frasco" src="${img(p.featured_image,640)}" width="1200" height="1200" alt="" loading="eager"><img class="eg__reflejo" src="${img(p.featured_image,360)}" alt="" aria-hidden="true">${it[2]?`<span class="eg__etiqueta">${it[2]}</span>`:''}</span><span class="eg__pie"><span class="eg__nombre">${esc(p.title)}</span><span class="eg__precio">${money(bot.price)}</span></span></button></div>`;}).join('');
const fichas = prods.map((p,i)=>{ const vs=[...p.variants].sort((a,b)=>a.price-b.price); const bot=vs[vs.length-1], dec=vs[0];
 const D=p.description||''; const st=x=>x.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(); const tipo=D.includes('</strong></p>')?st(D.split('</strong></p>')[0].split('<strong>').pop()):''; let cab=D.includes('<h3>')?st(D.split('<h3>')[1].split('</h3>')[0]).toLowerCase():''; cab=cab.charAt(0).toUpperCase()+cab.slice(1); const frase=D.includes('</h3><p>')?st(D.split('</h3><p>')[1].split('</p>')[0]).replace(/ ,/g,',').split(' ').slice(0,30).join(' ').replace(/\.$/,'')+'…':'';
 return `<div class="eg__ficha" data-ficha="${i}" data-src="${img(p.featured_image,1100)}" data-w="1200" data-h="1200" data-alt="${esc(p.title)}" hidden><p class="eg__marca">${esc(p.vendor)}${tipo?' · '+esc(tipo.replace(' | ',' · ')):''}</p><h3 class="eg__ficha-titulo">${esc(p.title)}</h3>${cab?`<p class="eg__cabecera">${esc(cab)}</p>`:''}<p class="eg__frase">${esc(frase)}</p><dl class="eg__precios"><div><dt>Botella</dt><dd>${bot.compare_at_price>bot.price?`<s>${money(bot.compare_at_price)}</s> `:''}${money(bot.price)}</dd></div>${dec.price<bot.price?`<div><dt>Decants desde</dt><dd>${money(dec.price)}</dd></div>`:''}</dl><div class="eg__ficha-botones"><a class="eg__btn eg__btn--uno" href="/products/${p.handle}">Ver perfume</a><form action="/cart/add" method="post" class="eg__agregar"><input type="hidden" name="id" value="${bot.id}"><button type="submit" class="eg__btn eg__btn--dos">Agregar al carrito</button></form></div></div>`;}).join('');
const html = `<section class="eg${nav?' eg--navidad':''}" data-eg data-fin="2027-01-01" style="--eg-fondo:#0e0d0f;--eg-azul:#2563eb;--eg-offset:160px;" aria-label="El arte de dejar huella."><div class="eg__muro" aria-hidden="true"></div><div class="eg__polvo" aria-hidden="true">${motas}</div><div class="eg__dentro"><div class="eg__copy"><h2 class="eg__titulo"><span class="eg__t-base">El arte de <em>dejar huella.</em></span><span class="eg__t-nav">El regalo que <em>deja huella.</em></span></h2><p class="eg__sub"><span class="eg__t-base">Perfumes árabes, de diseñador y de nicho, 100% originales. Elige una vitrina y descubre cada fragancia.</span><span class="eg__t-nav">Perfumes 100% originales, listos para regalar. Elige una vitrina y encuentra el suyo.</span></p></div><div class="eg__repisa" role="list" data-repisa>${items}</div><div class="eg__acciones"><div class="eg__botones"><a class="eg__btn eg__btn--uno" href="/collections/all">Comprar perfumes</a><a class="eg__btn eg__btn--dos" href="/collections/all">Explorar decants</a></div><p class="eg__confianza">100% originales · Decants de 3, 5 y 10 ml</p></div><p class="eg__pista" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5c0 3.6-2.4 6.5-6 6.5-2.4 0-3.9-1-5.2-2.8L4.6 15a1.5 1.5 0 0 1 2.4-1.8L9 15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Elige una vitrina</span></p><div class="eg__puntos" aria-hidden="true">${prods.map(()=>'<i></i>').join('')}</div></div><div class="eg__escena" id="eg-escena-t" role="dialog" aria-modal="true" aria-label="Detalle del perfume" hidden data-escena><div class="eg__escena-vis" data-vis><span class="eg__arco eg__arco--grande"><span class="eg__luz"></span><span class="eg__piso"></span><img class="eg__frasco eg__frasco--grande" alt="" data-frasco-grande></span></div><div class="eg__escena-info"><button type="button" class="eg__volver" data-cerrar><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Volver a las vitrinas</button>${fichas}<div class="eg__nav"><button type="button" class="eg__flecha" data-paso="-1" aria-label="Perfume anterior"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="eg__cuenta" data-cuenta aria-live="polite"></span><button type="button" class="eg__flecha" data-paso="1" aria-label="Perfume siguiente"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div></div></section>`;
document.getElementById('__eg_css')?.remove();
const st=document.createElement('style'); st.id='__eg_css'; st.textContent="\n@property --eg-c { syntax: '<color>'; inherits: true; initial-value: #f3e7d3; }\n\n.eg {\n  --eg-ease-out: cubic-bezier(0.23, 1, 0.32, 1);\n  --eg-ease-io: cubic-bezier(0.77, 0, 0.175, 1);\n  --eg-tinta: #f4efe8;\n  --eg-suave: rgba(244, 239, 232, 0.68);\n  --eg-linea: rgba(244, 239, 232, 0.14);\n  --eg-oro: #d9b35b;\n  --eg-vino: #6d1a2b;\n  --eg-azul: #2563eb;\n  --eg-acento: var(--eg-azul);\n  position: relative;\n  isolation: isolate;\n  overflow: hidden;\n  background: var(--eg-fondo, #0e0d0f);\n  color: var(--eg-tinta);\n  font-family: Inter, system-ui, sans-serif;\n  min-height: clamp(620px, calc(100svh - var(--eg-offset, 160px)), 900px);\n  -webkit-tap-highlight-color: transparent;\n}\n.eg *, .eg *::before, .eg *::after { box-sizing: border-box; }\n.eg ::selection { background: rgba(217, 179, 91, 0.35); color: #fff; }\n\n/* Muro: estuco oscuro con grano propio */\n.eg__muro {\n  position: absolute; inset: 0; z-index: -1; pointer-events: none;\n  background:\n    radial-gradient(120% 70% at 50% 0%, rgba(255, 248, 236, 0.06), transparent 60%),\n    radial-gradient(90% 60% at 50% 110%, rgba(0, 0, 0, 0.7), transparent 70%);\n}\n.eg__muro::before {\n  content: \"\"; position: absolute; inset: 0; opacity: 0.22; mix-blend-mode: overlay;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\");\n}\n.eg__muro::after {\n  content: \"\"; position: absolute; inset: 0; opacity: 0.12; mix-blend-mode: overlay;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Cfilter id='m'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012 0.03' numOctaves='4' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 1.2 -0.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23m)'/%3E%3C/svg%3E\");\n}\n\n.eg__dentro {\n  position: relative; min-height: inherit;\n  display: grid; gap: 20px 40px;\n  grid-template-columns: minmax(0, 1fr) auto;\n  grid-template-areas: \"repisa repisa\" \"copy acciones\";\n  grid-template-rows: 1fr auto;\n  padding: clamp(28px, 4vh, 48px) clamp(20px, 4vw, 64px) clamp(28px, 4vh, 44px);\n  transition: opacity 260ms var(--eg-ease-out);\n}\n.eg.is-abierta .eg__dentro { opacity: 0; pointer-events: none; }\n\n/* Texto */\n.eg__copy { grid-area: copy; max-width: 34rem; }\n.eg__titulo {\n  margin: 0; font-family: \"Playfair Display\", Georgia, serif; font-weight: 400;\n  font-size: clamp(2.2rem, 3.6vw + 0.4rem, 3.9rem); line-height: 1.02; letter-spacing: -0.02em;\n  color: var(--eg-tinta); text-wrap: balance;\n}\n.eg__titulo em { font-style: italic; color: color-mix(in oklab, var(--eg-azul) 45%, #f4efe8); }\n.eg--navidad .eg__titulo em { color: var(--eg-oro); }\n.eg__sub { margin: 14px 0 0; font-size: 15px; line-height: 1.6; color: var(--eg-suave); max-width: 30rem; text-wrap: pretty; }\n.eg__t-nav { display: none; }\n.eg--navidad .eg__t-nav { display: inline; }\n.eg--navidad .eg__t-base { display: none; }\n\n.eg__acciones { grid-area: acciones; align-self: end; display: flex; flex-direction: column; align-items: flex-end; gap: 12px; }\n.eg__botones { display: flex; flex-wrap: wrap; gap: 10px; }\n.eg__btn {\n  display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 24px;\n  border-radius: 999px; font: 600 14px/1 Inter, system-ui, sans-serif; letter-spacing: 0.01em; text-decoration: none; cursor: pointer;\n  border: 1px solid transparent; touch-action: manipulation; user-select: none; -webkit-user-select: none;\n  transition: transform 140ms var(--eg-ease-out), background-color 200ms ease, border-color 200ms ease, color 200ms ease;\n}\n.eg__btn:active { transform: scale(0.97); }\n.eg__btn--uno { background: var(--eg-azul); color: #fff; border-color: color-mix(in oklab, var(--eg-azul) 70%, white); }\n.eg__btn--dos { background: transparent; color: var(--eg-tinta); border-color: rgba(244, 239, 232, 0.32); }\n.eg--navidad .eg__btn--uno { background: var(--eg-vino); color: #fbf1e4; border-color: rgba(217, 179, 91, 0.55); }\n@media (hover: hover) and (pointer: fine) {\n  .eg__btn--uno:hover { background: color-mix(in oklab, var(--eg-azul) 88%, white); }\n  .eg--navidad .eg__btn--uno:hover { background: #7d2035; }\n  .eg__btn--dos:hover { border-color: rgba(244, 239, 232, 0.7); }\n}\n.eg__btn:focus-visible, .eg__vitrina:focus-visible, .eg__volver:focus-visible, .eg__flecha:focus-visible { outline: 2px solid color-mix(in oklab, var(--eg-azul) 60%, white); outline-offset: 3px; }\n.eg--navidad .eg__btn:focus-visible, .eg--navidad .eg__vitrina:focus-visible, .eg--navidad .eg__volver:focus-visible, .eg--navidad .eg__flecha:focus-visible { outline-color: var(--eg-oro); }\n.eg__confianza { margin: 0; font-size: 13px; color: var(--eg-suave); }\n\n.eg__pista { position: absolute; right: clamp(20px, 4vw, 64px); top: clamp(14px, 2.2vh, 24px); margin: 0; display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--eg-suave); transition: opacity 300ms ease; }\n.eg.ya-toco .eg__pista { opacity: 0; }\n.eg__puntos { display: none; }\n\n/* Repisa de vitrinas */\n.eg__repisa {\n  grid-area: repisa; align-self: center;\n  display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr);\n  gap: clamp(12px, 1.8vw, 28px); align-items: start;\n  max-width: 1280px; width: 100%; margin-inline: auto;\n}\n.eg__item { min-width: 0; }\n.eg__vitrina {\n  all: unset; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px; width: 100%; cursor: pointer;\n  touch-action: manipulation; -webkit-user-select: none; user-select: none; border-radius: 999px 999px 14px 14px;\n}\n\n.eg__arco {\n  --eg-c: var(--c, #f3e7d3);\n  position: relative; display: block; aspect-ratio: 5 / 8; margin-inline: auto;\n  width: min(100%, max(170px, calc((100svh - var(--eg-offset, 160px) - 300px) * 0.625)));\n  border-radius: 999px 999px 10px 10px; overflow: hidden;\n  background: linear-gradient(180deg, #19171b 0%, #121013 55%, #0b0a0c 100%);\n  box-shadow: inset 0 26px 40px -12px rgba(0, 0, 0, 0.9), inset 12px 0 22px -12px rgba(0, 0, 0, 0.85), inset -12px 0 22px -12px rgba(0, 0, 0, 0.85), 0 1px 0 rgba(255, 255, 255, 0.05);\n}\n.eg__arco::after {\n  content: \"\"; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;\n  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--eg-azul) 38%, transparent);\n}\n.eg--navidad .eg__arco::after { box-shadow: inset 0 0 0 1px rgba(217, 179, 91, 0.32), inset 0 0 0 5px rgba(0, 0, 0, 0.25), inset 0 0 0 6px rgba(217, 179, 91, 0.12); }\n\n/* La luz: un cenital del color del frasco */\n.eg__luz {\n  position: absolute; inset: 0; opacity: 0.26;\n  background:\n    radial-gradient(16% 3.2% at 50% 6.5%, rgba(255, 252, 245, 0.95) 0%, color-mix(in oklab, var(--eg-c) 80%, transparent) 55%, transparent 100%),\n    linear-gradient(180deg, color-mix(in oklab, var(--eg-c) 34%, transparent) 4%, transparent 62%),\n    radial-gradient(46% 58% at 50% 8%, color-mix(in oklab, var(--eg-c) 55%, transparent) 0%, transparent 100%),\n    radial-gradient(38% 30% at 50% 60%, color-mix(in oklab, var(--eg-c) 26%, transparent) 0%, transparent 100%),\n    radial-gradient(48% 7% at 50% 88.5%, color-mix(in oklab, var(--eg-c) 75%, white) 0%, transparent 100%);\n  -webkit-mask-image: radial-gradient(130% 100% at 50% 0%, #000 55%, rgba(0,0,0,0.75) 100%); mask-image: radial-gradient(130% 100% at 50% 0%, #000 55%, rgba(0,0,0,0.75) 100%);\n  transition: opacity 420ms var(--eg-ease-out);\n}\n.eg__luz::before {\n  content: \"\"; position: absolute; inset: 0; opacity: 0.5; filter: blur(8px);\n  background: linear-gradient(180deg, color-mix(in oklab, var(--eg-c) 70%, white) 0%, color-mix(in oklab, var(--eg-c) 20%, transparent) 55%, transparent 88%);\n  clip-path: polygon(43% 6%, 57% 6%, 84% 90%, 16% 90%);\n}\n.eg--navidad .eg__luz { --eg-c: color-mix(in oklab, var(--c, #f3e7d3) 72%, #e7c27a); }\n.eg__piso {\n  position: absolute; left: 0; right: 0; bottom: 0; height: 12%;\n  background: linear-gradient(180deg, #232023 0%, #141214 35%, #0a090b 100%);\n  box-shadow: inset 0 1px 0 color-mix(in oklab, var(--eg-azul) 60%, white);\n}\n.eg--navidad .eg__piso { background: linear-gradient(180deg, #3a101b 0%, #200810 40%, #0d0507 100%); box-shadow: inset 0 1px 0 rgba(217, 179, 91, 0.45); }\n\n.eg__frasco {\n  position: absolute; left: 50%; bottom: 11%; width: 80%; height: auto; max-height: 58%; object-fit: contain; object-position: 50% 100%;\n  transform: translate(-50%, 0); transform-origin: 50% 100%;\n  filter: drop-shadow(0 16px 14px rgba(0, 0, 0, 0.55));\n  transition: transform 420ms var(--eg-ease-out);\n}\n.eg__frasco--vacio { fill: rgba(255, 255, 255, 0.18); height: 60%; }\n.eg__reflejo {\n  position: absolute; left: 50%; top: 89%; width: 80%; height: auto; transform: translate(-50%, 0) scaleY(-1); transform-origin: 50% 0;\n  opacity: 0.16; filter: blur(1px); pointer-events: none;\n  -webkit-mask-image: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent 24%); mask-image: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent 24%);\n}\n.eg__etiqueta {\n  position: absolute; top: 14%; left: 50%; transform: translateX(-50%); white-space: nowrap;\n  font-size: 11px; font-weight: 600; letter-spacing: 0.04em; padding: 5px 10px; border-radius: 999px;\n  background: #0b0a0c; color: #f4ead9; border: 1px solid rgba(244, 239, 232, 0.2);\n}\n.eg--navidad .eg__etiqueta { border-color: rgba(217, 179, 91, 0.45); color: #f3dca3; }\n\n.eg__pie { display: flex; flex-direction: column; align-items: center; gap: 3px; text-align: center; padding-inline: 4px; min-height: 3.6em; }\n.eg__nombre { font-family: \"Playfair Display\", Georgia, serif; font-size: 15px; line-height: 1.25; color: var(--eg-tinta); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.eg__precio { font-size: 13px; color: var(--eg-suave); font-variant-numeric: tabular-nums; }\n\n/* Encendido: la luz sigue tu atenci\u00f3n */\n.eg__vitrina.is-luz .eg__luz { opacity: 1; }\n.eg__vitrina.is-luz .eg__frasco { transform: translate(-50%, -3%); }\n.eg__vitrina:active .eg__arco { transform: scale(0.985); }\n.eg__arco { transition: transform 160ms var(--eg-ease-out); }\n@media (hover: hover) and (pointer: fine) {\n  .eg__repisa:has(.eg__vitrina:hover) .eg__vitrina:not(:hover) .eg__frasco { opacity: 0.72; }\n  .eg__frasco { transition: transform 420ms var(--eg-ease-out), opacity 300ms ease; }\n  .eg__vitrina:hover .eg__luz, .eg__vitrina:focus-visible .eg__luz { opacity: 1; }\n  .eg__vitrina:hover .eg__frasco, .eg__vitrina:focus-visible .eg__frasco { transform: translate(-50%, -3%); }\n}\n\n/* Al cargar: las luces se encienden una a una */\n.eg.is-entrada .eg__luz { animation: eg-encender 900ms var(--eg-ease-out) both; animation-delay: var(--eg-retraso, 0ms); }\n@keyframes eg-encender { 0% { opacity: 0; } 55% { opacity: 0.85; } 100% { opacity: 0.26; } }\n\n/* Polvo dorado (solo navidad) */\n.eg__polvo { position: absolute; inset: 0; z-index: 0; pointer-events: none; display: none; }\n.eg--navidad .eg__polvo { display: block; }\n.eg__mota {\n  position: absolute; top: -10px; left: var(--x); width: var(--s); height: var(--s); border-radius: 50%;\n  background: radial-gradient(circle, #f6dc9c 0%, rgba(217, 179, 91, 0.5) 60%, transparent 100%);\n  animation: eg-caer var(--t) linear infinite; animation-delay: var(--d); opacity: 0;\n}\n@keyframes eg-caer {\n  0% { transform: translate3d(0, 0, 0); opacity: 0; }\n  12% { opacity: 0.85; }\n  85% { opacity: 0.5; }\n  100% { transform: translate3d(28px, 105vh, 0); opacity: 0; }\n}\n\n/* Escenario: la vitrina abierta */\n.eg__escena {\n  position: absolute; inset: 0; z-index: 3;\n  display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); grid-template-areas: \"info vis\";\n  background: var(--eg-fondo, #0e0d0f);\n  overscroll-behavior: contain;\n}\n.eg__escena[hidden] { display: none; }\n.eg__escena::before { content: \"\"; position: absolute; inset: 0; z-index: -1; background: radial-gradient(60% 80% at 70% 30%, color-mix(in oklab, var(--eg-c) 16%, transparent), transparent 70%); transition: --eg-c 500ms ease; }\n.eg__escena-vis { grid-area: vis; position: relative; display: flex; align-items: center; justify-content: center; padding: 4% 6% 4% 2%; touch-action: pan-y; }\n.eg__arco--grande { height: 100%; width: auto; max-height: 100%; max-width: 100%; aspect-ratio: 5 / 8; margin: 0; transition: --eg-c 500ms ease; }\n.eg__arco--grande .eg__luz { opacity: 1; transition: --eg-c 500ms ease; }\n.eg__frasco--grande { transition: opacity 260ms ease, filter 260ms ease; }\n.eg__frasco--grande.is-cambio { opacity: 0; filter: blur(6px) drop-shadow(0 16px 14px rgba(0, 0, 0, 0.55)); }\n\n.eg__escena-info {\n  grid-area: info; position: relative; display: flex; flex-direction: column; justify-content: center; gap: 0;\n  padding: clamp(24px, 5vh, 56px) clamp(20px, 3vw, 40px) clamp(24px, 5vh, 56px) clamp(20px, 5vw, 80px);\n}\n.eg__volver, .eg__flecha {\n  all: unset; box-sizing: border-box; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; color: var(--eg-suave);\n  font-size: 14px; min-height: 44px; touch-action: manipulation; -webkit-user-select: none; user-select: none; transition: color 200ms ease, transform 140ms var(--eg-ease-out);\n}\n.eg__volver { position: absolute; top: clamp(16px, 3vh, 32px); left: clamp(16px, 5vw, 76px); padding-right: 8px; }\n.eg__volver:active, .eg__flecha:active { transform: scale(0.96); }\n@media (hover: hover) and (pointer: fine) { .eg__volver:hover, .eg__flecha:hover { color: var(--eg-tinta); } }\n\n.eg__ficha { max-width: 30rem; }\n.eg__ficha[hidden] { display: none; }\n.eg__marca { margin: 0 0 8px; font-size: 13px; color: var(--eg-suave); letter-spacing: 0.02em; }\n.eg__ficha-titulo { margin: 0; font-family: \"Playfair Display\", Georgia, serif; font-weight: 400; font-size: clamp(1.9rem, 2.6vw + 0.5rem, 3.1rem); line-height: 1.05; letter-spacing: -0.015em; color: var(--eg-tinta); text-wrap: balance; }\n.eg__cabecera { margin: 12px 0 0; font-family: \"Playfair Display\", Georgia, serif; font-style: italic; font-size: 18px; line-height: 1.35; color: color-mix(in oklab, var(--eg-azul) 40%, #f4efe8); }\n.eg--navidad .eg__cabecera { color: #e7c983; }\n.eg__frase { margin: 14px 0 0; font-size: 15px; line-height: 1.65; color: var(--eg-suave); text-wrap: pretty; }\n.eg__precios { display: flex; gap: 28px; margin: 24px 0 0; padding: 16px 0 0; border-top: 1px solid var(--eg-linea); }\n.eg__precios div { display: flex; flex-direction: column; gap: 4px; }\n.eg__precios dt { font-size: 12px; color: var(--eg-suave); }\n.eg__precios dd { margin: 0; font-size: 20px; font-weight: 600; color: var(--eg-tinta); font-variant-numeric: tabular-nums; }\n.eg__precios s { font-size: 14px; font-weight: 400; color: var(--eg-suave); margin-right: 6px; }\n.eg__ficha-botones { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }\n.eg__agregar { margin: 0; }\n.eg__agotado { align-self: center; font-size: 14px; color: var(--eg-suave); }\n.eg__nav { display: flex; align-items: center; gap: 6px; margin-top: 28px; }\n.eg__flecha { justify-content: center; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--eg-linea); }\n.eg__cuenta { min-width: 52px; text-align: center; font-size: 13px; color: var(--eg-suave); font-variant-numeric: tabular-nums; }\n\n/* La ficha entra despu\u00e9s de que la vitrina se abre */\n.eg__escena .eg__escena-info > * { transition: opacity 360ms var(--eg-ease-out), transform 420ms var(--eg-ease-out); }\n.eg__escena.is-preparando .eg__escena-info > * { opacity: 0; transform: translateY(14px); transition: none; }\n.eg__escena.is-saliendo .eg__escena-info > * { opacity: 0; transition: opacity 140ms ease; }\n\n/* ===== Celular: composici\u00f3n propia ===== */\n@media (max-width: 989px) {\n  .eg { min-height: 0; }\n  .eg__dentro {\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-areas: \"copy\" \"repisa\" \"puntos\" \"acciones\";\n    grid-template-rows: auto;\n    gap: 0; padding: 30px 0 30px;\n  }\n  .eg__copy { padding-inline: 22px; }\n  .eg__titulo { font-size: clamp(2.1rem, 9vw, 2.8rem); }\n  .eg__piso { height: 10%; }\n  .eg__sub { font-size: 14.5px; margin-top: 10px; }\n  .eg__pista { display: none; }\n  .eg__repisa {\n    --eg-ancho: min(58vw, 300px);\n    grid-auto-columns: var(--eg-ancho); gap: 14px; margin-top: 22px;\n    overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scrollbar-width: none;\n    padding: 8px calc((100% - var(--eg-ancho)) / 2) 4px; scroll-padding-inline: calc((100% - var(--eg-ancho)) / 2);\n  }\n  .eg__repisa::-webkit-scrollbar { display: none; }\n  .eg__item { scroll-snap-align: center; }\n  .eg__arco { width: 100%; }\n  .eg__vitrina { transition: transform 420ms var(--eg-ease-out), opacity 420ms var(--eg-ease-out); transform: scale(0.92); opacity: 0.6; }\n  .eg__vitrina.is-luz { transform: none; opacity: 1; }\n  .eg__pie { opacity: 0; transition: opacity 300ms ease; }\n  .eg__vitrina.is-luz .eg__pie { opacity: 1; }\n  .eg__puntos { grid-area: puntos; display: flex; justify-content: center; gap: 6px; margin-top: 16px; }\n  .eg__puntos i { width: 6px; height: 2px; border-radius: 2px; background: rgba(244, 239, 232, 0.25); transition: width 300ms var(--eg-ease-out), background-color 300ms ease; }\n  .eg__puntos i.is-on { width: 18px; background: color-mix(in oklab, var(--eg-azul) 70%, white); }\n  .eg--navidad .eg__puntos i.is-on { background: var(--eg-oro); }\n  .eg__acciones { padding: 24px 22px 0; flex-direction: column; align-items: stretch; gap: 14px; }\n  .eg__botones { display: grid; grid-template-columns: 1fr 1fr; }\n  .eg__btn { padding: 0 14px; }\n  .eg__confianza { text-align: center; }\n\n  .eg__escena { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) auto; grid-template-areas: \"vis\" \"info\"; overflow-y: auto; }\n  .eg__escena-vis { padding: 22px max(22%, calc(50% - 170px)) 0; min-height: 52%; }\n  .eg__arco--grande { width: 100%; height: auto; }\n  .eg__escena-info { display: grid; grid-template-columns: 1fr auto; grid-template-areas: \"volver nav\" \"ficha ficha\"; align-items: center; padding: 10px 22px calc(26px + env(safe-area-inset-bottom, 0px)); position: static; }\n  .eg__volver { grid-area: volver; position: static; margin-left: -6px; }\n  .eg__ficha { grid-area: ficha; margin-top: 8px; }\n  .eg__ficha-titulo { font-size: clamp(1.7rem, 7.4vw, 2.2rem); }\n  .eg__frase { font-size: 14.5px; margin-top: 10px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }\n  .eg__precios { margin-top: 16px; }\n  .eg__ficha-botones { display: grid; grid-template-columns: 1fr 1fr; margin-top: 18px; }\n  .eg__ficha-botones .eg__btn, .eg__agregar .eg__btn { width: 100%; }\n  .eg__nav { grid-area: nav; margin: 0; }\n  .eg__escena-vis { padding-top: 22px; }\n  .eg__cuenta { min-width: 40px; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .eg__mota { animation: none; display: none; }\n  .eg.is-entrada .eg__luz { animation: none; }\n  .eg__frasco, .eg__vitrina, .eg__arco { transition-property: opacity; }\n  .eg__vitrina.is-luz .eg__frasco { transform: translate(-50%, 0); }\n  .eg__escena .eg__escena-info > * { transform: none !important; }\n}\n"; document.head.appendChild(st);
const host=document.querySelector('.essentia-banner-section') || document.querySelector('#__eg_host');
host.innerHTML=html;

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var EASE_IO = 'cubic-bezier(0.77, 0, 0.175, 1)';
  var EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

  function iniciar(root) {
    if (!root || root.__eg) return;
    root.__eg = true;

    // La navidad se apaga sola en la fecha indicada (aunque la página esté en caché)
    var fin = root.getAttribute('data-fin');
    if (fin && new Date() >= new Date(fin + 'T00:00:00')) root.classList.remove('eg--navidad');

    var repisa = root.querySelector('[data-repisa]');
    var vitrinas = Array.prototype.slice.call(root.querySelectorAll('.eg__vitrina'));
    var puntos = Array.prototype.slice.call(root.querySelectorAll('.eg__puntos i'));
    var escena = root.querySelector('[data-escena]');
    var vis = root.querySelector('[data-vis]');
    var arcoG = escena.querySelector('.eg__arco--grande');
    var frascoG = escena.querySelector('[data-frasco-grande]');
    var fichas = Array.prototype.slice.call(escena.querySelectorAll('[data-ficha]'));
    var cuenta = escena.querySelector('[data-cuenta]');
    var movil = window.matchMedia('(max-width: 989px)');
    var actual = -1, abierta = false, ocupada = false;

    // Encendido inicial: retrasos que se acortan (ola, no metrónomo)
    var pasos = [0, 110, 200, 270, 330, 380, 420];
    vitrinas.forEach(function (v, i) { v.querySelector('.eg__luz').style.setProperty('--eg-retraso', (pasos[i] || 420 + i * 30) + 'ms'); });
    if (!reduce.matches) {
      root.classList.add('is-entrada');
      setTimeout(function () { root.classList.remove('is-entrada'); }, 1500);
    }

    // Celular: la vitrina del centro se enciende al deslizar
    function marcar(i) {
      vitrinas.forEach(function (v, k) { v.classList.toggle('is-luz', k === i); });
      puntos.forEach(function (p, k) { p.classList.toggle('is-on', k === i); });
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (ents) {
        if (!movil.matches) return;
        ents.forEach(function (e) { if (e.isIntersecting) marcar(vitrinas.indexOf(e.target)); });
      }, { root: repisa, rootMargin: '0px -40% 0px -40%', threshold: 0 });
      vitrinas.forEach(function (v) { io.observe(v); });
    }
    function alCambiarTamano() { if (!movil.matches) vitrinas.forEach(function (v) { v.classList.remove('is-luz'); }); else if (!vitrinas.some(function (v) { return v.classList.contains('is-luz'); })) marcar(0); }
    if (movil.addEventListener) movil.addEventListener('change', alCambiarTamano);
    alCambiarTamano();

    function poner(i) {
      actual = (i + fichas.length) % fichas.length;
      fichas.forEach(function (f, k) { f.hidden = k !== actual; });
      var f = fichas[actual], src = f.getAttribute('data-src');
      var w = +f.getAttribute('data-w'), h = +f.getAttribute('data-h');
      if (w && h) { frascoG.width = w; frascoG.height = h; }
      var chico = vitrinas[actual].querySelector('img.eg__frasco');
      if (src) { frascoG.src = (chico && chico.currentSrc) || src; frascoG.setAttribute('data-hd', src); frascoG.alt = f.getAttribute('data-alt') || ''; frascoG.hidden = false; } else { frascoG.removeAttribute('src'); frascoG.hidden = true; }
      var c = vitrinas[actual].style.getPropertyValue('--c') || '#f3e7d3';
      arcoG.style.setProperty('--c', c); arcoG.style.setProperty('--eg-c', c); escena.style.setProperty('--eg-c', c);
      if (cuenta) cuenta.textContent = (actual + 1) + ' / ' + fichas.length;
    }

    function mejorar() {
      var hd = frascoG.getAttribute('data-hd'); if (!hd || frascoG.src === hd) return;
      var im = new Image(); im.onload = function () { if (frascoG.getAttribute('data-hd') === hd) frascoG.src = hd; }; im.src = hd;
    }
    function rel(r, base) { return { top: r.top - base.top, left: r.left - base.left, right: base.right - r.right, bottom: base.bottom - r.bottom, w: r.width, h: r.height }; }

    function abrir(i) {
      if (abierta || ocupada) return;
      ocupada = true; abierta = true;
      root.classList.add('ya-toco');
      var v = vitrinas[i], arco = v.querySelector('.eg__arco'), fr = v.querySelector('.eg__frasco');
      poner(i);
      escena.hidden = false; escena.classList.add('is-preparando');
      if (movil.matches) {
        escena.scrollTop = 0;
        var arriba = root.getBoundingClientRect().top;
        if (arriba < 0 || arriba > window.innerHeight * 0.4) window.scrollBy({ top: arriba - 72, behavior: reduce.matches ? 'auto' : 'smooth' });
      }
      var base = root.getBoundingClientRect();
      var a = rel(arco.getBoundingClientRect(), base);
      root.classList.add('is-abierta');
      vitrinas.forEach(function (x) { x.setAttribute('tabindex', '-1'); });

      var terminar = function () {
        mejorar();
        escena.classList.remove('is-preparando');
        fr.style.visibility = '';
        ocupada = false;
        var b = escena.querySelector('[data-cerrar]'); if (b) b.focus({ preventScroll: true });
      };
      if (reduce.matches || !escena.animate) {
        escena.animate && escena.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease' });
        requestAnimationFrame(terminar); return;
      }
      // La vitrina crece hasta volverse el escenario (clip-path, sin deformar nada)
      var radio = Math.round(a.w / 2);
      escena.animate([
        { clipPath: 'inset(' + a.top + 'px ' + a.right + 'px ' + a.bottom + 'px ' + a.left + 'px round ' + radio + 'px ' + radio + 'px 10px 10px)' },
        { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)' }
      ], { duration: 640, easing: EASE_IO });
      // El frasco viaja de su vitrina al escenario
      var desde = fr.getBoundingClientRect();
      fr.style.visibility = 'hidden';
      var hacia = frascoG.getBoundingClientRect();
      if (hacia.width && desde.width) {
        var s = desde.width / hacia.width;
        frascoG.animate([
          { transform: 'translate(' + (desde.left - hacia.left) + 'px,' + (desde.top - hacia.top) + 'px) scale(' + s + ')', transformOrigin: '0 0' },
          { transform: 'translate(0,0) scale(1)', transformOrigin: '0 0' }
        ], { duration: 640, easing: EASE_IO });
      }
      setTimeout(function () { escena.classList.remove('is-preparando'); }, 300);
      setTimeout(terminar, 650);
    }

    function cerrar() {
      if (!abierta || ocupada) return;
      ocupada = true;
      var v = vitrinas[actual], arco = v.querySelector('.eg__arco'), fr = v.querySelector('.eg__frasco');
      if (!movil.matches) { /* vuelve a la vitrina desde donde abrió */ }
      else { v.scrollIntoView({ block: 'nearest', inline: 'center' }); }
      var fin = function () {
        escena.hidden = true; escena.classList.remove('is-saliendo');
        fr.style.visibility = ''; abierta = false; ocupada = false;
        vitrinas.forEach(function (x) { x.removeAttribute('tabindex'); });
        v.focus({ preventScroll: true });
      };
      root.classList.remove('is-abierta');
      if (reduce.matches || !escena.animate) { fin(); return; }
      escena.classList.add('is-saliendo');
      var base = root.getBoundingClientRect();
      var a = rel(arco.getBoundingClientRect(), base), radio = Math.round(a.w / 2);
      var desde = frascoG.getBoundingClientRect(), hacia = fr.getBoundingClientRect();
      fr.style.visibility = 'hidden';
      var anim = escena.animate([
        { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)' },
        { clipPath: 'inset(' + a.top + 'px ' + a.right + 'px ' + a.bottom + 'px ' + a.left + 'px round ' + radio + 'px ' + radio + 'px 10px 10px)' }
      ], { duration: 460, easing: EASE_IO, fill: 'forwards' });
      if (desde.width && hacia.width) {
        frascoG.animate([
          { transform: 'translate(0,0) scale(1)', transformOrigin: '0 0' },
          { transform: 'translate(' + (hacia.left - desde.left) + 'px,' + (hacia.top - desde.top) + 'px) scale(' + (hacia.width / desde.width) + ')', transformOrigin: '0 0' }
        ], { duration: 460, easing: EASE_IO, fill: 'forwards' });
      }
      anim.onfinish = function () { fin(); escena.getAnimations().forEach(function (x) { x.cancel(); }); frascoG.getAnimations().forEach(function (x) { x.cancel(); }); };
    }

    function pasar(d) {
      if (!abierta || ocupada) return;
      var sig = (actual + d + fichas.length) % fichas.length;
      if (reduce.matches) { poner(sig); return; }
      ocupada = true;
      frascoG.classList.add('is-cambio');
      var info = escena.querySelector('.eg__escena-info');
      fichas[actual].animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-d * 12) + 'px)' }], { duration: 160, easing: 'ease', fill: 'forwards' });
      setTimeout(function () {
        fichas[actual].getAnimations().forEach(function (x) { x.cancel(); });
        poner(sig);
        var listo = function () {
          frascoG.classList.remove('is-cambio'); mejorar();
          fichas[actual].animate([{ opacity: 0, transform: 'translateX(' + (d * 16) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: EASE_OUT });
          ocupada = false;
        };
        if (frascoG.complete) listo(); else { frascoG.onload = listo; setTimeout(function () { if (ocupada) listo(); }, 400); }
      }, 170);
    }

    vitrinas.forEach(function (v, i) {
      v.addEventListener('click', function () {
        // En celular, tocar una vitrina lateral primero la centra
        if (movil.matches && !v.classList.contains('is-luz')) { v.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'nearest', inline: 'center' }); return; }
        abrir(i);
      });
    });
    escena.addEventListener('click', function (e) {
      if (e.target.closest('[data-cerrar]')) cerrar();
      var p = e.target.closest('[data-paso]'); if (p) pasar(+p.getAttribute('data-paso'));
    });
    root.addEventListener('keydown', function (e) {
      if (!abierta) return;
      if (e.key === 'Escape') { e.preventDefault(); cerrar(); }
      else if (e.key === 'ArrowRight') pasar(1);
      else if (e.key === 'ArrowLeft') pasar(-1);
      else if (e.key === 'Tab') {
        var f = Array.prototype.filter.call(escena.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])'), function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    // Deslizar el frasco grande para cambiar de perfume
    var x0 = null;
    vis.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    vis.addEventListener('pointerup', function (e) { if (x0 === null) return; var dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 44) pasar(dx < 0 ? 1 : -1); });
    vis.addEventListener('pointercancel', function () { x0 = null; });

    root.__egAbrir = function (i) { if (abierta) { cerrar(); } setTimeout(function () { abrir(i); }, abierta ? 520 : 0); };
  }

  function todos() { document.querySelectorAll('[data-eg]').forEach(iniciar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', todos); else todos();
  document.addEventListener('shopify:section:load', function (e) { iniciar(e.target.querySelector('[data-eg]')); });
  document.addEventListener('shopify:block:select', function (e) {
    var root = e.target.closest('[data-eg]'); if (!root || !root.__egAbrir) return;
    var items = Array.prototype.slice.call(root.querySelectorAll('.eg__item'));
    var i = items.indexOf(e.target.closest('.eg__item')); if (i >= 0) root.__egAbrir(i);
  });
})();

return 'listo';
})()
