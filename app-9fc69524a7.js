
/* ═══════════════════════════════════════════════════════════════
   MONOCONTROL PRO v2 — Motor completo
   Persistencia: localStorage | Multi-cliente
   ═══════════════════════════════════════════════════════════════ */

const STORAGE_KEY = 'monocontrol_v2';

/* Logo original de la marca MC Monocontrol (se setea por JS en dos <img> para no duplicar el data-URI en el HTML). */
const LOGO_MC_DATAURI = 'logo.jpg';

const TOPES_MONOTRIBUTO = [
  // [cat, ingAnual, supM2, energKwh, alqAnual, cuotaServ, cuotaBienes]
  ['A', 12009410, 30,  3330,  2792886, 49527,   49527],
  ['B', 17595183, 45,  5000,  2792886, 56379,   56379],
  ['C', 24670494, 60,  6700,  3816944, 66020,   64531],
  ['D', 30628651, 85,  10000, 3816944, 84613,   82565],
  ['E', 36028231, 110, 13000, 4841003, 119811,  108268],
  ['F', 45151659, 150, 16500, 4841003, 150784,  129931],
  ['G', 53995799, 200, 20000, 5771965, 230313,  158815],
  ['H', 81924660, 200, 20000, 8378658, 522707,  317895],
  ['I', 91699762, 200, 20000, 8378658, 963748,  474993],
  ['J', 105012519,200, 20000, 8378658, 1167300, 580794],
  ['K', 126610839,200, 20000, 8378658, 1614446, 702103],
];

const CATS_GF = { alquiler:'Alquiler', sueldo:'Sueldo', servicio:'Servicio', seguro:'Seguro', publicidad:'Publicidad', impuesto:'Impuesto/Tasa', cuota:'Cuota mono', otro:'Otro' };

/* Listado ampliado de códigos de actividad (simulado a partir del nomenclador
   CLAEN de ARCA/AFIP), pensado para cubrir las actividades más frecuentes de
   monotributistas. No pretende ser el nomenclador oficial completo (son más de
   1500 códigos): si el cliente no encuentra la suya exacta acá, puede cargarla
   a mano y verificar el código correcto en su constancia de inscripción o en
   arca.gob.ar. */
const CODIGOS_ARCA_OFICIALES = [
  // Agro, ganadería, pesca
  ['011111','Cultivo de cereales (excepto arroz), oleaginosas y forrajeras'],
  ['011210','Cultivo de hortalizas y legumbres'],
  ['011300','Cultivo de frutas y nueces'],
  ['014110','Cría de ganado bovino'],
  ['014300','Cría de ganado porcino'],
  ['014510','Cría de aves de corral'],
  ['016010','Servicios de apoyo agrícola'],
  ['031100','Pesca marítima'],
  // Industria manufacturera
  ['107110','Elaboración de productos de panadería'],
  ['107911','Elaboración de comidas y platos preparados'],
  ['110101','Elaboración de bebidas alcohólicas'],
  ['139090','Fabricación de otros productos textiles n.c.p.'],
  ['141901','Confección de prendas de vestir de tela'],
  ['151100','Curtido y terminación de cueros'],
  ['161001','Aserrado y cepillado de madera'],
  ['181300','Servicios relacionados con la impresión'],
  ['222020','Fabricación de envases plásticos'],
  ['252010','Fabricación de productos metálicos para uso estructural'],
  ['310010','Fabricación de muebles'],
  ['321200','Fabricación de joyas y artículos conexos'],
  ['329009','Otras industrias manufactureras n.c.p.'],
  // Construcción
  ['412000','Construcción de edificios residenciales y no residenciales'],
  ['422000','Obras de ingeniería civil — redes'],
  ['432100','Instalaciones eléctricas'],
  ['432200','Instalaciones de gas, agua sanitaria y climatización'],
  ['433000','Terminación y acabado de edificios'],
  ['439900','Otras obras de ingeniería y construcción especializada n.c.p.'],
  // Comercio al por mayor y al por menor
  ['451000','Venta de vehículos automotores'],
  ['452010','Mantenimiento y reparación de vehículos automotores'],
  ['463000','Venta al por mayor de alimentos, bebidas y tabaco'],
  ['465100','Venta al por mayor de equipos informáticos'],
  ['471100','Venta al por menor en comercios de artículos generales'],
  ['471900','Venta al por menor en comercios no especializados n.c.p.'],
  ['472100','Venta al por menor de productos alimenticios'],
  ['477210','Venta al por menor de prendas de vestir'],
  ['477220','Venta al por menor de calzado y artículos de marroquinería'],
  ['477310','Venta al por menor de productos farmacéuticos'],
  ['477930','Venta al por menor de artículos de librería y papelería'],
  ['479100','Venta al por menor por internet (comercio electrónico)'],
  ['479900','Venta al por menor por otros medios n.c.p. (ferias, puestos)'],
  // Transporte y almacenamiento
  ['492200','Transporte automotor de cargas'],
  ['493100','Transporte urbano y suburbano de pasajeros'],
  ['493910','Servicios de transporte automotor de pasajeros (remises, apps)'],
  ['494100','Transporte de mudanzas'],
  ['522010','Servicios de almacenamiento y depósito'],
  ['531000','Actividades postales'],
  ['532000','Actividades de mensajería y courier'],
  // Alojamiento y servicios de comida
  ['551010','Servicios de alojamiento en hoteles'],
  ['552000','Servicios de alojamiento tipo cabañas, cabinas'],
  ['561011','Servicios de restaurantes y cantinas'],
  ['561012','Servicios de catering para eventos'],
  ['563000','Servicios de bares, cafés y confiterías'],
  ['569000','Otros servicios de expendio de comidas y bebidas n.c.p.'],
  // Información y comunicaciones
  ['582000','Edición de programas informáticos (software)'],
  ['591100','Producción de películas, videos y programas de TV'],
  ['602000','Programación y transmisión de radio y televisión'],
  ['620100','Servicios de consultoría en informática'],
  ['620200','Programación informática (desarrollo de software a medida)'],
  ['631100','Procesamiento de datos, hospedaje web y actividades conexas'],
  ['631200','Portales web'],
  ['639900','Otros servicios de información n.c.p.'],
  // Financieras y seguros
  ['641100','Actividades de banca central'],
  ['641991','Otras actividades de servicios financieros n.c.p.'],
  ['649200','Actividades de préstamo de dinero (fuera del sistema bancario)'],
  ['661200','Actividades de agentes y corredores de seguros'],
  ['663000','Actividades auxiliares de los servicios financieros'],
  // Inmobiliarias
  ['681000','Servicios inmobiliarios realizados por cuenta propia'],
  ['682010','Alquiler de inmuebles residenciales'],
  ['682020','Alquiler de inmuebles no residenciales'],
  ['683010','Servicios de las agencias inmobiliarias (comisiones)'],
  // Profesionales, científicas y técnicas
  ['691100','Servicios jurídicos'],
  ['692010','Servicios de contabilidad, auditoría y asesoramiento impositivo'],
  ['701000','Servicios de dirección y gestión empresarial'],
  ['702000','Servicios de consultoría en gestión empresarial'],
  ['711100','Servicios de arquitectura'],
  ['711200','Servicios de ingeniería y asesoramiento técnico'],
  ['712000','Ensayos y análisis técnicos'],
  ['721000','Investigación y desarrollo experimental en ciencias naturales'],
  ['731000','Servicios de publicidad'],
  ['732000','Estudios de mercado y encuestas de opinión pública'],
  ['741000','Actividades de diseño especializado'],
  ['742000','Actividades de fotografía'],
  ['749090','Otras actividades profesionales, científicas y técnicas n.c.p.'],
  ['750000','Servicios veterinarios'],
  // Administrativas y de apoyo
  ['771100','Alquiler de vehículos automotores'],
  ['781000','Actividades de agencias de empleo'],
  ['782000','Actividades de agencias de empleo temporal'],
  ['801000','Actividades de seguridad privada'],
  ['811000','Servicios de apoyo a edificios (limpieza integral)'],
  ['812010','Servicios de limpieza en general'],
  ['821100','Actividades combinadas de apoyo a oficinas (secretariales)'],
  ['823000','Organización de convenciones y eventos'],
  ['829200','Actividades de envasado y empaque'],
  ['829909','Otras actividades de servicios de apoyo a empresas n.c.p.'],
  // Enseñanza
  ['854110','Enseñanza secundaria'],
  ['854310','Enseñanza terciaria'],
  ['854420','Enseñanza deportiva y recreativa'],
  ['854430','Enseñanza de idiomas'],
  ['855100','Enseñanza cultural (música, arte, danza)'],
  ['856010','Servicios de apoyo escolar (clases particulares)'],
  // Salud humana y servicios sociales
  ['862100','Servicios de consultorios médicos y odontológicos'],
  ['862900','Actividades de otros profesionales de la salud (kinesiología, nutrición)'],
  ['869010','Servicios de laboratorios de análisis clínicos'],
  ['869090','Otras actividades relacionadas con la salud humana n.c.p.'],
  ['879000','Servicios sociales con alojamiento n.c.p.'],
  // Artes, entretenimiento y otros servicios
  ['900001','Creación artística y actividades teatrales'],
  ['900002','Actividades de músicos y otros artistas independientes'],
  ['931200','Actividades de clubes deportivos'],
  ['931900','Otras actividades deportivas n.c.p. (entrenadores, gimnasios)'],
  ['932900','Otras actividades recreativas y de esparcimiento n.c.p.'],
  ['951100','Reparación de computadoras y equipos periféricos'],
  ['952900','Reparación de efectos personales y enseres domésticos'],
  ['960210','Servicios de peluquería y tratamientos de belleza'],
  ['960920','Servicios de cuidado y paseo de mascotas'],
  ['960990','Otras actividades de servicios personales n.c.p.'],
];

let clientes = [];
let clienteActualId = null;

/* MODO CLIENTE: el celular de un cliente al que el contador le compartió su seguimiento (ver
   "COMPARTIR CON EL CLIENTE"). Ve solo su ficha y no puede cambiar nada: no se guarda nada de lo que toque. */
const COMP_CLI_KEY = 'monocontrol_cliente';
let compVista = (() => { try { const v = JSON.parse(localStorage.getItem(COMP_CLI_KEY) || 'null'); return v && v.datos && v.datos.cliente ? v : null; } catch (e) { return null; } })();
const modoCliente = !!compVista && !window.monoSync;

/* ── PERSISTENCIA ── */
/* Completa lo que falte en un cliente (datos viejos, backups a medias) para que ningún
   render reviente por un campo ausente. No pisa nada de lo que ya exista. */
const PARAMETROS_BASE = { categoria:'A', tipoActividad:'servicios', superficieAfectada:0, energiaConsumida:0, alquileresDevengados:0, proximaRecategorizacion:'' };
function normalizarCliente(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c) || c.id === undefined || c.id === null || c.id === '') return null;
  c.id = String(c.id);
  if (!c.ficha || typeof c.ficha !== 'object' || Array.isArray(c.ficha)) c.ficha = {};
  c.parametros = Object.assign({}, PARAMETROS_BASE, (c.parametros && typeof c.parametros === 'object') ? c.parametros : {});
  if (!TOPES_MONOTRIBUTO.some(t => t[0] === c.parametros.categoria)) c.parametros.categoria = 'A';
  if (c.parametros.tipoActividad !== 'bienes') c.parametros.tipoActividad = 'servicios';
  if (!c.ingresosGastos || typeof c.ingresosGastos !== 'object' || Array.isArray(c.ingresosGastos)) c.ingresosGastos = {};
  ['vencimientos','gastosARCA','gastosFijos','arcaActividades','iibbCalculos','arcaHistorial','arcaConflictos'].forEach(k => { if (!Array.isArray(c[k])) c[k] = []; });
  if (!c.pausado || typeof c.pausado !== 'object') c.pausado = { activo:false, motivo:'', fecha:'' };
  /* De dónde salió cada dato (ARCA o carga a mano): así una actualización no pisa lo que corregiste vos */
  if (!c.fichaOrigen || typeof c.fichaOrigen !== 'object' || Array.isArray(c.fichaOrigen)) c.fichaOrigen = {};
  /* "Clave fiscal" ahora es solo el NIVEL (nunca la contraseña): "3", "nivel 3" → "Nivel 3" */
  const nivel = String(c.ficha.claveFiscal || '').match(/^\s*(?:nivel\s*)?([1-4])\s*$/i);
  if (nivel) c.ficha.claveFiscal = 'Nivel ' + nivel[1];
  return c;
}
function cargarClientes() {
  if (modoCliente) { clientes = [normalizarCliente(compVista.datos.cliente)].filter(Boolean); return; }
  let bruto = null;
  try {
    bruto = localStorage.getItem(STORAGE_KEY);
    const datos = JSON.parse(bruto || '[]');
    const lista = Array.isArray(datos) ? datos : [];
    clientes = lista.map(normalizarCliente).filter(Boolean);
    const descartados = lista.length - clientes.length + (Array.isArray(datos) ? 0 : 1);
    if (descartados > 0) {
      /* no perdemos nada en silencio: queda una copia intacta de lo que había */
      try { localStorage.setItem(STORAGE_KEY + '_respaldo_descartados', bruto); } catch(e2) {}
      setTimeout(()=>mostrarToast('Al abrir la app se omitieron datos dañados. Quedó una copia de respaldo en este navegador.', 'danger'), 400);
    }
  } catch(e) {
    clientes = [];
    if (bruto) { try { localStorage.setItem(STORAGE_KEY + '_respaldo_descartados', bruto); } catch(e2) {} }
  }
}
function guardarClientes() {
  _memoLimpiar();
  if (modoCliente) return true;   /* el cliente solo mira: nada se guarda y lo próximo que baja lo deja como estaba */
  try {
    localStorage.setItem(STORAGE_KEY, syncSerializar(false));   /* además anota qué clientes cambiaron (sincronización) */
    programarCopiaAuto();
    syncProgramar();
    compProgramar();
    return true;
  } catch(e) {
    console.error('No se pudo guardar en localStorage:', e);
    mostrarToast('No se pudo guardar. Revisá que no estés en una pestaña de incógnito o que el almacenamiento del navegador no esté lleno.', 'danger');
    return false;
  }
}
function getCliente(id) { return clientes.find(c => c.id === id); }
function generarId(p) { return p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2,8); }
function fechaISOEnDias(n) { const d=new Date(); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); }

/* ── UTILIDADES COMUNES ── */
function esc(t) { return String(t ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
function sinAcentos(t) { return String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
/* Reescribe un contenedor solo si el HTML cambió (evita reflows y reiniciar animaciones).
   Devuelve true si realmente escribió. Usar solo en contenedores que maneja únicamente esta función. */
function setHTML(el, html) {
  if (!el || el.__html === html) return false;
  el.__html = html;
  el.innerHTML = html;
  return true;
}

/* ── MEMO DE UNA PASADA ──
   Los cálculos por cliente (KPIs, mora, peor % del semáforo, avisos) se necesitan a la vez
   para las tarjetas del directorio, la campana y la pantalla de bienvenida. Se calculan una
   sola vez por acción: el resultado se descarta al terminar el ciclo de eventos actual o
   apenas se guarda algo (guardarClientes), así nunca se muestran datos viejos entre acciones. */
const _memo = { resumen: null, notif: null, hoy: null, prog: false };
function _memoLimpiar() { _memo.resumen = _memo.notif = _memo.hoy = null; _memo.prog = false; }
function _memoUsar() { if (!_memo.prog) { _memo.prog = true; Promise.resolve().then(_memoLimpiar); } }
function hoyMedianoche() {
  _memoUsar();
  if (!_memo.hoy) { const h = new Date(); h.setHours(0,0,0,0); _memo.hoy = h; }
  return _memo.hoy;
}
function resumenDe(c) {
  _memoUsar();
  const mapa = _memo.resumen || (_memo.resumen = new Map());
  let r = mapa.get(c);
  if (r) return r;
  const kpis = calcularKPIs(c);
  const metricas = construirMetricas(c, kpis);
  let peor = null;
  metricas.forEach(m => { const p = m.tope > 0 ? Math.round((m.valor / m.tope) * 100) : 0; if (!peor || p > peor.pct) peor = { label: m.label, pct: p }; });
  r = { kpis, metricas, peor, peorPct: peor ? peor.pct : 0, mora: estaEnMora(c) };
  mapa.set(c, r);
  return r;
}

/* ── BACKUP: EXPORTAR / IMPORTAR JSON ──
   Copia de seguridad manual de toda la base de clientes, para no depender
   únicamente del localStorage del navegador (se pierde si se borra caché,
   se cambia de equipo, o se navega en una ventana de incógnito). */
function descargarJSONClientes(lista, nombreArchivo) {
  const payload = { app:'MC Monocontrol', version:1, exportadoEl:new Date().toISOString(), clientes:lista };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombreArchivo;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 2000);   /* revocar al instante cancela la descarga en algunos navegadores */
}
function exportarBackup() {
  try {
    descargarJSONClientes(clientes, `MC Monocontrol - copia de seguridad ${fechaHoyISO()}.json`);
    try { localStorage.setItem(ULTIMA_COPIA_KEY, fechaHoyISO()); } catch(e) {}
    mostrarToast(`Copia de seguridad descargada: ${clientes.length} cliente(s). Guardala en un lugar seguro (pendrive, Drive, etc.).`, 'success');
    renderAvisoCopia();
  } catch(e) {
    console.error('No se pudo exportar el backup:', e);
    mostrarToast('No se pudo generar la copia de seguridad.', 'danger');
  }
}
/* Exporta SOLO el cliente abierto: es el archivo que se le pasa a ese cliente
   junto con el HTML (lo abre con "Importar cliente"). No incluye a nadie más. */
function exportarClienteActual() {
  const c = getCliente(clienteActualId);
  if (!c) return;
  try {
    const nombre = String(c.ficha?.razonSocial || 'cliente').replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60) || 'cliente';
    const { compartir, ...sinCodigo } = c;   /* el código para compartir con el cliente no viaja en el archivo */
    descargarJSONClientes([sinCodigo], `${nombre} - MC Monocontrol.json`);
    mostrarToast(`Se descargó el archivo de ${c.ficha?.razonSocial || 'este cliente'} (solo sus datos). Mandáselo junto con la app.`, 'success');
  } catch(e) {
    console.error('No se pudo exportar el cliente:', e);
    mostrarToast('No se pudo generar el archivo del cliente.', 'danger');
  }
}
/* Recordatorio semanal de copia de seguridad (los datos viven en el navegador:
   si se borra Chrome o se cambia de compu, la copia es lo que los salva). */
const ULTIMA_COPIA_KEY = 'monocontrol_ultima_copia';
const POSPONER_COPIA_KEY = 'monocontrol_copia_pospuesta';
/* ── COPIA DE SEGURIDAD AUTOMÁTICA (programa de escritorio) ──
   Después de cada cambio (y al abrir), espera unos segundos y guarda la copia del día en
   OneDrive\MC Monocontrol\Copias de seguridad (o Documentos si no hay OneDrive). Un archivo por día,
   se guardan los últimos 30. Es el mismo formato que "Copia de seguridad", así que se recupera con "Importar cliente". */
const COPIA_AUTO_KEY = 'monocontrol_copia_auto';
let _copiaAutoTimer = 0, _copiaAutoEnCurso = false;
function leerCopiaAuto() { try { return JSON.parse(localStorage.getItem(COPIA_AUTO_KEY) || 'null'); } catch(e) { return null; } }
function programarCopiaAuto(ms = 15000) {
  if (!window.monoApp?.copiaAuto) return;
  clearTimeout(_copiaAutoTimer);
  _copiaAutoTimer = setTimeout(hacerCopiaAuto, ms);
}
async function hacerCopiaAuto() {
  _copiaAutoTimer = 0;
  if (_copiaAutoEnCurso) { programarCopiaAuto(5000); return; }
  const reales = clientes.filter(c => !c.esEjemplo && !/CLIENTE DE EJEMPLO/i.test(c.ficha?.razonSocial || '')).length;
  if (!reales) return;                                 /* sin clientes reales no hay nada que cuidar (y no se pisa una copia buena) */
  _copiaAutoEnCurso = true;
  const hoy = fechaHoyISO();
  try {
    const cfg = (() => { try { return leerConfigNotif(); } catch (e) { return {}; } })();
    /* también van tu nombre y tu WhatsApp para los clientes: si el almacenamiento se pierde, se recuperan */
    const ajustes = { nombreParaClientes: String(cfg.nombreParaClientes || ''), whatsapp: String(cfg.whatsapp || '') };
    const json = JSON.stringify({ app:'MC Monocontrol', version:1, exportadoEl:new Date().toISOString(), automatica:true, ajustes, clientes });
    const r = await window.monoApp.copiaAuto(json, hoy);
    const info = r?.ok ? { fecha: hoy, hora: new Date().toTimeString().slice(0, 5), carpeta: r.carpeta, nube: !!r.nube, clientes: reales }
                       : { ...(leerCopiaAuto() || {}), error: r?.error || 'error desconocido', errorFecha: hoy };
    try { localStorage.setItem(COPIA_AUTO_KEY, JSON.stringify(info)); if (r?.ok) localStorage.setItem(ULTIMA_COPIA_KEY, hoy); } catch(e) {}
    if (!r?.ok) console.error('Copia automática:', r?.error);
  } catch(e) { console.error('Copia automática:', e); }
  finally { _copiaAutoEnCurso = false; renderAvisoCopia(); renderEstadoCopiaAuto(); }
}
function renderEstadoCopiaAuto() {
  const el = document.getElementById('copia-auto-estado'); if (!el) return;
  if (!window.monoApp?.copiaAuto) { el.style.display = 'none'; return; }
  const I = leerCopiaAuto();
  el.style.display = '';
  const fallo = I?.error && I.errorFecha === fechaHoyISO();
  const cuando = !I?.fecha ? '' : I.fecha === fechaHoyISO() ? `hoy ${I.hora || ''}`.trim() : fFecha(I.fecha);
  el.className = 'copia-auto-estado' + (fallo ? ' error' : '');
  el.title = fallo ? `La última copia automática falló: ${I.error}` : I?.carpeta ? `Copia automática diaria en ${I.carpeta}. Se guardan los últimos 30 días. Clic para abrir la carpeta.` : 'La copia automática se hace sola después de cada cambio.';
  el.innerHTML = `<i class="ti ti-${fallo ? 'alert-triangle' : I?.nube ? 'cloud-check' : 'device-floppy'}"></i> ${fallo ? 'Falló la copia automática' : cuando ? `Copia automática: ${esc(cuando)}${I.nube ? ' · OneDrive' : ''}` : 'Copia automática activa'}`;
}
async function abrirCarpetaCopias() {
  const r = await window.monoApp?.abrirCopias?.();
  if (r && !r.ok) mostrarToast('No se pudo abrir la carpeta de copias: ' + r.error, 'danger');
}
function renderAvisoCopia() {
  const el = document.getElementById('aviso-copia');
  if (!el) return;
  /* con la sincronización activa, la copia cifrada de la nube ya protege la cartera */
  if (syncCred && !syncEstado.error) { el.style.display = 'none'; return; }
  const reales = clientes.filter(c => !/CLIENTE DE EJEMPLO/i.test(c.ficha?.razonSocial || '')).length;
  let ultima = null, pospuesta = null;
  try { ultima = localStorage.getItem(ULTIMA_COPIA_KEY); pospuesta = localStorage.getItem(POSPONER_COPIA_KEY); } catch(e) {}
  const dias = ultima ? -diasHasta(ultima) : null;
  /* en el escritorio la copia es automática: el aviso solo aparece si dejó de funcionar (2 días sin copia) */
  const limite = window.monoApp?.copiaAuto ? 2 : 7;
  const toca = reales > 0 && (dias === null || dias >= limite) && pospuesta !== fechaHoyISO();
  if (!toca) { el.style.display = 'none'; return; }
  if (window.monoApp?.copiaAuto && dias === null && !leerCopiaAuto()?.error) { el.style.display = 'none'; return; }   /* primera vez: la copia está en camino */
  el.style.display = '';
  const errAuto = window.monoApp?.copiaAuto ? leerCopiaAuto()?.error : '';
  el.innerHTML = `<i class="ti ti-shield-check"></i>
    <span>${errAuto ? `La copia automática no se pudo guardar (${esc(errAuto)}).` : dias === null ? 'Todavía no hiciste ninguna copia de seguridad de tu cartera.' : `Hace ${dias} días que no hacés una copia de seguridad.`} Tus datos se guardan en este navegador: si se borra o cambiás de compu, la copia es lo que te salva.</span>
    <button type="button" class="btn btn-secondary btn-sm" onclick="posponerAvisoCopia()">Más tarde</button>
    <button type="button" class="btn btn-primary btn-sm" onclick="exportarBackup()"><i class="ti ti-download"></i> Hacer copia</button>`;
}
function posponerAvisoCopia() {
  try { localStorage.setItem(POSPONER_COPIA_KEY, fechaHoyISO()); } catch(e) {}
  renderAvisoCopia();
}
const BACKUP_MAX_BYTES = 25 * 1024 * 1024;
function importarBackup(event) {
  const input = event.target;
  const archivo = input.files && input.files[0];
  if (!archivo) return;
  const limpiar = () => { try { input.value = ''; } catch(e) {} };
  if (!/\.json$/i.test(archivo.name) && archivo.type !== 'application/json') {
    mostrarToast(`«${archivo.name}» no es un archivo de MC Monocontrol: hace falta el .json que genera "Exportar cliente" o "Copia de seguridad".`, 'danger'); limpiar(); return;
  }
  if (archivo.size === 0) { mostrarToast('El archivo está vacío.', 'danger'); limpiar(); return; }
  if (archivo.size > BACKUP_MAX_BYTES) { mostrarToast(`El archivo pesa demasiado para ser un backup (máximo ${Math.round(BACKUP_MAX_BYTES/1048576)} MB).`, 'danger'); limpiar(); return; }
  const lector = new FileReader();
  lector.onload = () => {
    try {
      let datos;
      try { datos = JSON.parse(String(lector.result || '').replace(/^\uFEFF/, '')); }
      catch(e) { mostrarToast('El archivo no es un JSON válido (¿se cortó la descarga o se editó a mano?).', 'danger'); return; }
      // Acepta tanto un backup completo ({clientes:[...]}) como un array de clientes suelto.
      const lista = Array.isArray(datos) ? datos : Array.isArray(datos?.clientes) ? datos.clientes : null;
      if (!lista) { mostrarToast('El archivo no tiene el formato esperado (backup de MC Monocontrol).', 'danger'); return; }
      let actualizados = 0, agregados = 0, invalidos = 0;
      const resultado = clientes.slice(); // se arma aparte: no tocamos la lista real hasta confirmar
      lista.forEach(nuevo => {
        const ok = normalizarCliente(nuevo);
        if (!ok) { invalidos++; return; }
        const idx = resultado.findIndex(c => c.id === ok.id);
        if (idx >= 0) { resultado[idx] = ok; actualizados++; } else { resultado.push(ok); agregados++; }
      });
      if (!agregados && !actualizados) {
        mostrarToast(invalidos ? `El archivo tiene ${invalidos} registro(s) pero ninguno es un cliente válido.` : 'El archivo no tenía clientes para importar.', 'danger'); return;
      }
      pedirConfirmacion(
        `Se van a importar ${agregados+actualizados} cliente(s)${lista.length<=3 ? ` (${lista.map(x=>x?.ficha?.razonSocial).filter(Boolean).join(', ')})` : ''}: ${agregados} nuevo(s)${actualizados ? ` y ${actualizados} que ya tenías (se reemplazan por la versión del archivo)` : ''}.${invalidos ? ` Se ignoran ${invalidos} registro(s) inválido(s).` : ''} ¿Confirmás?`,
        ()=>{
          const previos = clientes;
          clientes = resultado;
          if (guardarClientes()) { mostrarToast(`Listo: ${agregados+actualizados} cliente(s) importado(s).`, 'success'); mostrarInicio(); }
          else clientes = previos;   /* si no se pudo persistir, no dejamos datos "fantasma" en memoria */
        },
        { texto:'Sí, importar', icono:'ti-upload' }
      );
    } catch(e) {
      console.error('Error al importar el backup:', e);
      mostrarToast('No se pudo procesar el backup.', 'danger');
    } finally { limpiar(); }
  };
  lector.onerror = () => { mostrarToast('No se pudo leer el archivo.', 'danger'); limpiar(); };
  lector.readAsText(archivo);
}

/* ── CLIENTE DE EJEMPLO PRECARGADO (punto 5) ── */
/* ── CASO DE PRUEBA PRECARGADO (caso fiscal completo de Martina Sofía Aguilar) ──
   Se siembra una única vez (guardado bajo 'monocontrol_seed_v1'). Todas las
   fechas se calculan en relación a "hoy" en el momento del primer uso —no
   quedan fechas fijas del año 2026 pisadas en el código—, así el caso se
   arma siempre como "los últimos 12 meses hasta el mes en curso", con el
   mismo criterio que usa getUltimos12(). Si esto se abre por primera vez
   cerca de septiembre de 2026, el resultado es exactamente oct/2025 a
   sep/2026 con el pico en marzo/2026, tal como se armó el caso de prueba. */
function sembrarClienteEjemplo() {
  if (localStorage.getItem('monocontrol_seed_v1')) return;
  localStorage.setItem('monocontrol_seed_v1', '1');
  if (clientes.length) return; // no pisar datos reales si ya existe algo cargado

  const hoy = new Date();
  const claveMes = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
  // i=0 → hace 11 meses ... i=11 → mes en curso (mismo criterio que getUltimos12()).
  const fechaMes = (i, dia=1) => new Date(hoy.getFullYear(), hoy.getMonth()-11+i, dia);
  const iso = d => d.toISOString().slice(0,10);
  const sumarDias = (d, n) => { const x=new Date(d); x.setDate(x.getDate()+n); return x; };

  // Facturación de los últimos 12 meses, con un pico atípico en el mes 5
  // (oct/2025→i=0 ... sep/2026→i=11 si se abre ahora): deja el acumulado
  // móvil justo al borde del tope de la categoría D.
  const FACTURACION   = [2050000,2120000,2400000,1980000,2050000,5800000,2200000,2150000,2300000,2400000,2250000,2300000];
  const GASTOS         = [480000, 495000, 560000, 410000, 470000, 1450000, 505000, 495000, 530000, 545000, 520000, 525000];
  const OBSERVACIONES  = { 5: 'Pico atípico: rediseño integral de marca para un cliente corporativo (proyecto único, no recurrente).' };
  const ingresosGastos = {};
  FACTURACION.forEach((ingresos,i)=>{
    ingresosGastos[claveMes(fechaMes(i))] = { ingresos, gastos:GASTOS[i], comprobantes: 6+Math.round(i/2), observacion: OBSERVACIONES[i]||'' };
  });

  // Cuenta corriente del monotributo: abril/mayo/junio pagadas en término,
  // julio pagada con 10 días de mora (interés ya cerrado, a modo de ejemplo),
  // agosto impaga/vencida (interés en curso, se recalcula solo) y septiembre
  // (mes en curso) todavía pendiente.
  const CUOTA_ESCALA_ANTERIOR = 72443; // vigente hasta el pago de julio/2026
  const CUOTA_ESCALA_ACTUAL   = 84613; // vigente desde el ajuste semestral de agosto/2026
  const vAbril=fechaMes(6,20), vMayo=fechaMes(7,20), vJunio=fechaMes(8,20),
        vJulio=fechaMes(9,20), vAgosto=fechaMes(10,20), vSeptiembre=fechaMes(11,20);
  const vencimientos = [
    { id:generarId('v'), obligacion:'Cuota Monotributo', periodo:claveMes(vAbril), vencimiento:iso(vAbril), importe:CUOTA_ESCALA_ANTERIOR, tipo:'cuota', observacion:'', pagada:true, fechaPago:iso(sumarDias(vAbril,-3)) },
    { id:generarId('v'), obligacion:'Cuota Monotributo', periodo:claveMes(vMayo), vencimiento:iso(vMayo), importe:CUOTA_ESCALA_ANTERIOR, tipo:'cuota', observacion:'', pagada:true, fechaPago:iso(sumarDias(vMayo,-1)) },
    { id:generarId('v'), obligacion:'Cuota Monotributo', periodo:claveMes(vJunio), vencimiento:iso(vJunio), importe:CUOTA_ESCALA_ANTERIOR, tipo:'cuota', observacion:'', pagada:true, fechaPago:iso(vJunio) },
    { id:generarId('v'), obligacion:'Cuota Monotributo', periodo:claveMes(vJulio), vencimiento:iso(vJulio), importe:CUOTA_ESCALA_ANTERIOR, tipo:'cuota', observacion:'Pagada con atraso: ejemplo de interés resarcitorio ya cerrado.', pagada:true, fechaPago:iso(sumarDias(vJulio,10)) },
    { id:generarId('v'), obligacion:'Cuota Monotributo', periodo:claveMes(vAgosto), vencimiento:iso(vAgosto), importe:CUOTA_ESCALA_ACTUAL, tipo:'cuota', observacion:'Primera cuota con el valor de la escala ajustada en agosto/2026.', pagada:false, fechaPago:'' },
    { id:generarId('v'), obligacion:'Cuota Monotributo', periodo:claveMes(vSeptiembre), vencimiento:iso(vSeptiembre), importe:CUOTA_ESCALA_ACTUAL, tipo:'cuota', observacion:'', pagada:false, fechaPago:'' },
  ];

  // Ingresos Brutos — Régimen Local, Buenos Aires (alícuota de referencia 5% servicios):
  // un mes típico y el mes del pico, para ver el mismo pico impactando distinto en cada cálculo.
  const iibbCalculos = [
    { id:generarId('iibb'), periodo:claveMes(fechaMes(10)), regimen:'local', provincia:'Buenos Aires', facturacion:2250000, alicuota:5, cuotaFija:0, monto:112500, fecha:iso(fechaMes(10,25)) },
    { id:generarId('iibb'), periodo:claveMes(fechaMes(5)), regimen:'local', provincia:'Buenos Aires', facturacion:5800000, alicuota:5, cuotaFija:0, monto:290000, fecha:iso(fechaMes(5,25)) },
  ];

  // Próxima recategorización obligatoria: 1° de enero o 1° de julio más cercano hacia adelante.
  const proximaRecateg = [new Date(hoy.getFullYear(),0,1), new Date(hoy.getFullYear(),6,1), new Date(hoy.getFullYear()+1,0,1)].find(d=>d>hoy) || new Date(hoy.getFullYear()+1,0,1);

  const cliente = {
    id: generarId('cli'),
    esEjemplo: true,
    ficha: {
      razonSocial: 'Aguilar, Martina Sofía (CLIENTE DE EJEMPLO — no es una persona real)',
      cuit: '27-31245678-3', cuil: '27-31245678-3',
      domicilioFiscal: 'Calle 47 n.º 682, La Plata, Buenos Aires',
      domicilioReal: 'Calle 47 n.º 682, La Plata, Buenos Aires',
      telefono: '221-455-6789', email: 'martina.aguilar.disenio@mail.com',
      inicioActividad: '2019-03-01',
      actividadPrincipal: '741000 — Actividades de diseño especializado',
      actividadesSecundarias: '731000 — Servicios de publicidad',
      obraSocial: 'Swiss Medical', cbu: '0110999530057712345671', banco: 'Banco Nación',
      claveFiscal: 'Nivel 3', usuarioARBA: 'Régimen Local — CIT propia', rentasMunicipal: '', otrosAccesos: '',
      observaciones: 'Cliente de ejemplo precargado con un caso de prueba fiscal completo: facturación al borde del tope de categoría D (con un pico puntual), una cuota de monotributo vencida para probar el cálculo de intereses, y cálculos de Ingresos Brutos por Régimen Local (Buenos Aires). Podés editarlo, pausarlo o eliminarlo cuando quieras.'
    },
    parametros: { categoria:'D', tipoActividad:'servicios', superficieAfectada:32, energiaConsumida:2350, alquileresDevengados:1800000, proximaRecategorizacion: iso(proximaRecateg) },
    ingresosGastos,
    vencimientos,
    gastosARCA: [],
    gastosFijos: [
      { id: generarId('gf'), concepto:'Alquiler estudio', categoria:'alquiler', importe:150000, observacion:'', activo:true },
      { id: generarId('gf'), concepto:'Software de diseño (licencias)', categoria:'servicio', importe:45000, observacion:'', activo:true },
    ],
    arcaActividades: [
      {id:generarId('act'), codigo:'741000', descripcion:'Actividades de diseño especializado', principal:true},
      {id:generarId('act'), codigo:'731000', descripcion:'Servicios de publicidad', principal:false},
    ],
    iibbCalculos,
    cuentaCorrienteMono: null,
    pausado: {activo:false, motivo:'', fecha:''},
  };
  clientes.push(cliente);
  guardarClientes();
}

/* ── TOASTS ── */
function mostrarToast(msg, tipo) {
  const cont = document.getElementById('toast-container');
  if(!cont) return;
  while (cont.children.length >= 3) cont.firstElementChild.remove();   // nunca se apilan más de 3
  const t = document.createElement('div');
  t.className = 'toast toast-' + (tipo||'success');
  const ic = document.createElement('i');
  ic.className = 'ti ' + (tipo==='danger' ? 'ti-alert-triangle' : tipo==='info' ? 'ti-info-circle' : 'ti-circle-check');
  const tx = document.createElement('span');
  tx.textContent = String(msg);
  t.append(ic, tx);
  cont.appendChild(t);
  requestAnimationFrame(()=>t.classList.add('toast-show'));
  setTimeout(()=>{
    t.classList.remove('toast-show');
    setTimeout(()=>t.remove(), 250);
  }, tipo==='danger' ? 6000 : 3200);
}

/* ── ASISTENTE VIRTUAL (FAQ automatizado, JS local, sin backend) ── */
const FAQS_ASISTENTE = [
  { id:'semaforo', q:'¿Qué significa el semáforo de colores?',
    a:'<strong style="color:var(--success-text)">Verde:</strong> todo dentro de los límites, no hace falta actuar. <strong style="color:var(--warning-text)">Amarillo:</strong> te acercás al tope de la categoría, prestá atención. <strong style="color:var(--danger-text)">Rojo:</strong> superaste el 85% del tope; hablá con el cliente porque puede que tenga que recategorizarse.' },
  { id:'recateg', q:'¿Cuándo hay que recategorizarse?',
    a:'ARCA revisa todas las categorías dos veces al año: en enero (con efecto desde febrero) y en julio (con efecto desde agosto). Cargá la fecha en la pestaña "Recategorización" para que la app te avise con anticipación.' },
  { id:'clave', q:'¿Cómo consigo mi Clave Fiscal?',
    a:'Entrá a <a href="https://www.arca.gob.ar/clavefiscal/ayuda/obtener-clave-fiscal.asp" target="_blank" rel="noopener">arca.gob.ar</a> y seguí los pasos oficiales. Nunca la compartas por teléfono, email o WhatsApp: solo se usa dentro del sitio oficial de ARCA.' },
  { id:'agregar', q:'¿Cómo cargo un cliente nuevo?',
    a:'Desde el directorio, tocá "Agregar cliente", completá al menos la razón social y guardá. Después vas a poder cargar el resto de sus datos (parámetros, ingresos, vencimientos) desde su ficha.' },
  { id:'datos', q:'¿Mis datos quedan guardados en algún servidor?',
    a:'No. Toda la información se guarda únicamente en el navegador donde estás usando la app. Nadie más tiene acceso a estos datos, y si cambiás de computadora vas a tener que volver a cargarlos ahí.' },
  { id:'categoria', q:'¿Servicios o Venta de bienes, cuál elijo?',
    a:'"Venta de bienes" si el cliente vende productos o mercadería. "Servicios" si factura por su trabajo, asesoramiento o prestaciones. Cada una tiene topes y cuotas distintas.' },
  { id:'vencido', q:'¿Qué pasa si una cuota queda vencida?',
    a:'Queda marcada en rojo en la pestaña "Deudas" y también aparece como alerta en el Dashboard del cliente, para que puedas actuar antes de que se acumule.' },
  { id:'asesor', q:'¿Qué hace la pestaña Asesor?',
    a:'Analiza los datos cargados del cliente y arma un diagnóstico: cuánto le falta para el tope de su categoría, si se perfila una recategorización, cuánto le queda realmente después de costos e impuestos, qué obligaciones tiene atrasadas y cuánto conviene apartar cada mes. Es orientativo: no reemplaza al contador ni a la liquidación oficial de ARCA.' },
];
function toggleAsistente() {
  const panel = document.getElementById('asistente-panel');
  const abierto = panel.classList.toggle('asistente-open');
  if (abierto && !panel.dataset.iniciado) {
    panel.dataset.iniciado = '1';
    document.getElementById('asistente-body').innerHTML =
      `<div class="asistente-msg asistente-msg-bot">Elegí una pregunta y te respondo al instante.</div>`;
    document.getElementById('asistente-preguntas').innerHTML = FAQS_ASISTENTE.map(f=>
      `<button type="button" class="asistente-chip" onclick="responderAsistente('${f.id}')">${f.q}</button>`
    ).join('');
  }
}
function responderAsistente(id) {
  const f = FAQS_ASISTENTE.find(x=>x.id===id);
  if (!f) return;
  const body = document.getElementById('asistente-body');
  body.insertAdjacentHTML('beforeend', `<div class="asistente-msg asistente-msg-user">${f.q}</div>`);
  body.insertAdjacentHTML('beforeend', `<div class="asistente-msg asistente-msg-bot">${f.a}</div>`);
  body.scrollTop = body.scrollHeight;
}

/* ── FORMATO ── */
function $m(n) { return '$' + Math.round(Number(n)||0).toLocaleString('es-AR'); }
function fFecha(iso) {
  if (!iso) return '—';
  const [a,m,d] = iso.split('-');
  return d ? `${d}/${m}/${a}` : '—';
}
function diasHasta(iso) {
  if (!iso) return null;
  const hoy = hoyMedianoche();
  const obj = new Date(iso + 'T00:00:00');
  return isNaN(obj) ? null : Math.round((obj-hoy)/86400000);
}
let _u12 = null, _u12Clave = -1;
function getUltimos12() {   // se recalcula solo al cambiar de mes; los llamadores solo leen el array
  const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const hoy = new Date();
  const clave = hoy.getFullYear() * 12 + hoy.getMonth();
  if (_u12 && _u12Clave === clave) return _u12;
  _u12Clave = clave;
  return _u12 = Array.from({length:12},(_,i)=>{
    const d = new Date(hoy.getFullYear(), hoy.getMonth()-11+i, 1);
    return { key: d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),
             label: meses[d.getMonth()]+'/'+String(d.getFullYear()).slice(-2) };
  });
}
function getDatosMes(c, k) { return (c.ingresosGastos?.[k]) || {ingresos:0, gastos:0}; }
function getTope(cat) { return TOPES_MONOTRIBUTO.find(t=>t[0]===cat) || TOPES_MONOTRIBUTO[0]; }
function getCuota(c) { const t=getTope(c.parametros.categoria); return c.parametros.tipoActividad==='bienes' ? t[6] : t[5]; }

/* ── INTERÉS RESARCITORIO ORIENTATIVO (Art. 37 Ley 11.683) ──
   Tasa mensual vigente informada por ARCA (RG 823/2025): 2,75%. Se prorratea
   a tasa diaria (tasa mensual / 30) sobre los días corridos de mora. Es un
   valor ENUNCIATIVO para anticipar el monto — la liquidación oficial la hace
   ARCA al momento del pago. Verificar vigencia en arca.gob.ar. */
const TASA_RESARCITORIA_MENSUAL = 2.75;
function diasEntreFechas(fechaIniISO, fechaFinISO) {
  const a = new Date(fechaIniISO+'T00:00:00'), b = new Date(fechaFinISO+'T00:00:00');
  if (isNaN(a) || isNaN(b)) return null;
  return Math.round((b-a)/86400000);
}
function calcularInteresResarcitorio(importe, dias) {
  if (!importe || !dias || dias<=0) return 0;
  return importe * (TASA_RESARCITORIA_MENSUAL/100/30) * dias;
}
function moraVencimiento(v) {
  if (!v.vencimiento || !v.importe) return null;
  if (v.pagada) {
    if (!v.fechaPago) return null;
    const dias = diasEntreFechas(v.vencimiento, v.fechaPago);
    if (!dias || dias<=0) return null; // pagada en término o sin fecha real cargada
    return { dias, interes: calcularInteresResarcitorio(v.importe, dias), enCurso:false };
  }
  const dias = -diasHasta(v.vencimiento); // diasHasta da negativo cuando ya venció
  if (dias===null || dias<=0) return null; // todavía no vence
  return { dias, interes: calcularInteresResarcitorio(v.importe, dias), enCurso:true };
}

function estaEnMora(c) {
  const hoy = hoyMedianoche();
  return (c.vencimientos||[]).some(v=>{
    if (v.pagada||!v.vencimiento) return false;
    const f = new Date(v.vencimiento+'T00:00:00');
    return !isNaN(f) && f < hoy;
  });
}

/* ── SEMÁFORO ── */
function sem(pct) {
  if (pct>=85) return {fill:'fill-red',   color:'var(--danger)',  texto:'Crítico',  etiqueta:'Crítico', dot:'dot-danger', badge:'badge-danger',  clase:'rojo'};
  if (pct>=60) return {fill:'fill-amber', color:'var(--warning)', texto:'Alerta',   etiqueta:'Alerta',  dot:'dot-warn',   badge:'badge-warning', clase:'amarillo'};
  return             {fill:'fill-green', color:'var(--success)', texto:'Normal',   etiqueta:'Normal',  dot:'',           badge:'badge-success', clase:'verde'};
}
function semTag(s) { return `<span class="dot ${s.dot}"></span> ${s.etiqueta}`; }
/* Texto dinámico del tooltip de cada métrica del semáforo: cuánto margen queda
   (o cuánto se excedió) antes del tope de la categoría actual. */
function tooltipMetrica(m, pct) {
  const restante = m.tope - m.valor;
  if (pct >= 100) return `Hoy está ${m.formato(Math.abs(restante))} por encima del tope vigente. A mitad de semestre no obliga a nada: se define en la próxima recategorización, con los topes actualizados por inflación.`;
  if (pct >= 85)  return `${pct}% del tope vigente. Margen disponible: ${m.formato(restante)}. La próxima recategorización se define con lo facturado en el período que evalúa ARCA, contra los topes actualizados por inflación.`;
  if (pct >= 60)  return `${pct}% del tope. Margen disponible: ${m.formato(restante)}. Conviene empezar a monitorear de cerca.`;
  return `${pct}% del tope. Margen disponible: ${m.formato(restante)}.`;
}

function estadoVenc(v) {
  if (v.pagada && v.porDebito) return {texto:'Débito automático', clase:'badge-success', icon:'ti-repeat'};
  if (v.pagada) return {texto:'Pagada', clase:'badge-success', icon:'ti-check'};
  const d = diasHasta(v.vencimiento);
  if (d===null) return {texto:'Pendiente', clase:'badge-neutral', icon:'ti-clock'};
  if (d<0)  return {texto:'Vencida', clase:'badge-danger', icon:'ti-alert-triangle'};
  if (d<=15) return {texto:`Próxima (${d}d)`, clase:'badge-warning', icon:'ti-clock'};
  return {texto:'Pendiente', clase:'badge-neutral', icon:'ti-clock'};
}

/* ── KPIs ── */
function calcularKPIs(c) {
  const p12 = getUltimos12();
  let ing12=0, gas12=0;
  p12.forEach(p=>{ const d=getDatosMes(c,p.key); ing12+=Number(d.ingresos)||0; gas12+=Number(d.gastos)||0; });
  const mesAct = p12[p12.length-1];
  const dMes = getDatosMes(c, mesAct.key);
  const resMes = (Number(dMes.ingresos)||0) - (Number(dMes.gastos)||0);
  const anio = new Date().getFullYear();
  let ingAnio = 0;
  p12.forEach(p=>{ if(parseInt(p.key)===anio) ingAnio+=Number(getDatosMes(c,p.key).ingresos)||0; });
  const impagos = (c.vencimientos||[]).filter(v=>!v.pagada);
  const deuda = impagos.reduce((s,v)=>s+(Number(v.importe)||0),0);
  const gastosFijos = (c.gastosFijos||[]).filter(g=>g.activo).reduce((s,g)=>s+(Number(g.importe)||0),0);
  return { ing12, gas12, resMes, ingAnio, deuda, impagosCount:impagos.length, mesActualLabel:mesAct.label, gastosFijos };
}

function construirMetricas(c, kpis) {
  const tope = getTope(c.parametros.categoria);
  return [
    { label:'Facturación acumulada (12 meses)', valor:kpis.ing12, tope:tope[1], formato:$m },
    { label:'Superficie afectada', valor:Number(c.parametros.superficieAfectada)||0, tope:tope[2], formato:v=>v.toLocaleString('es-AR')+' m²' },
    { label:'Alquileres devengados', valor:Number(c.parametros.alquileresDevengados)||0, tope:tope[4], formato:$m },
    { label:'Energía eléctrica', valor:Number(c.parametros.energiaConsumida)||0, tope:tope[3], formato:v=>v.toLocaleString('es-AR')+' kWh' },
  ];
}

/* ── VISTA: DIRECTORIO ── */
function mostrarInicio() {
  if (modoCliente) { if (clientes[0]) abrirDashboard(clientes[0].id); return; }   /* el cliente no tiene directorio */
  cancelarImportacionFacturas();   /* una importación a medias no debe sobrevivir al cambio de pantalla */
  clienteActualId = null;
  document.getElementById('vista-inicio').classList.add('activa');
  document.getElementById('vista-dashboard').classList.remove('activa');
  document.getElementById('header-cliente-zone').style.display = 'none';
  _dirAnimarProx = true;
  renderDirectorio();
}

function renderStatsInicio() {
  const cont = document.getElementById('stats-inicio');
  if (!cont) return;
  /* Resumen de la cartera: cada número es también un filtro de la tabla */
  let activos = 0, pausados = 0, enMora = 0, cercaTope = 0, deudaVencida = 0, proximosVenc = 0, proxima = null, atencion = 0;
  clientes.forEach(c => {
    const D = datosDirectorio(c);
    if (D.pausado) { pausados++; return; }
    activos++;
    if (D.r.mora) { enMora++; deudaVencida += D.V.montoVencido; }
    if (D.pct >= 85) cercaTope++;
    if (D.r.mora || D.pct >= 85) atencion++;
    (c.vencimientos || []).forEach(v => {
      if (v.pagada || !v.vencimiento) return;
      const d = diasHasta(v.vencimiento);
      if (d !== null && d >= 0 && d <= 30) { proximosVenc++; if (!proxima || v.vencimiento < proxima) proxima = v.vencimiento; }
    });
  });
  const sub = document.getElementById('dir-sub');
  if (sub) setHTML(sub, !clientes.length ? 'Todavía no cargaste clientes'
    : `${clientes.length} ${clientes.length === 1 ? 'cliente' : 'clientes'} · ${atencion ? `<b class="dir-sub-alerta">${atencion} ${atencion === 1 ? 'necesita' : 'necesitan'} atención</b>` : '<b class="dir-sub-ok">todo en orden</b>'}`);
  cont.hidden = !clientes.length;
  setHTML(cont, `
    <button type="button" class="dr-celda" data-filtro="todos"><span class="dr-et">Clientes activos</span><span class="stat-valor">${activos}</span><span class="dr-sub">${pausados ? `${pausados} ${pausados === 1 ? 'pausado' : 'pausados'}` : 'Ninguno pausado'}</span></button>
    <button type="button" class="dr-celda${enMora ? ' dr-mal' : ''}" data-filtro="mora"><span class="dr-et"><i class="dr-punto"></i>En mora</span><span class="stat-valor">${enMora}</span><span class="dr-sub">${enMora ? `${$m(deudaVencida)} vencido` : 'Nadie debe nada vencido'}</span></button>
    <button type="button" class="dr-celda${cercaTope ? ' dr-ojo' : ''}" data-filtro="tope"><span class="dr-et"><i class="dr-punto"></i>Cerca del tope</span><span class="stat-valor">${cercaTope}</span><span class="dr-sub">${cercaTope ? '85% o más de su categoría' : 'Todos con margen'}</span></button>
    <button type="button" class="dr-celda" data-filtro="venc"><span class="dr-et">Vencimientos en 30 días</span><span class="stat-valor">${proximosVenc}</span><span class="dr-sub">${proxima ? `El próximo: ${fFecha(proxima)}` : 'Nada por vencer'}</span></button>`);
  renderAvisoCopia();
  renderEstadoCopiaAuto();
  renderBotonDesactualizados();
  renderRecatInicio();
  renderNotificaciones();
  renderBienvenidaKPIs();
}

/* ── KPIs EJECUTIVOS DE LA PANTALLA DE BIENVENIDA ── */
/* La bienvenida según quién abre: el cliente (su seguimiento), alguien con el link sin vincular, o el contador. */
function renderBienvenidaSegunQuien() {
  const $ = (id) => document.getElementById(id);
  const eyebrow = document.querySelector('.bienvenida-eyebrow'), titulo = document.querySelector('.bienvenida-titulo'), bajada = document.querySelector('.bienvenida-bajada'), boton = document.querySelector('.btn-bienvenida'), kpis = $('bienvenida-kpis');
  if (!eyebrow || !titulo || !bajada || !boton || !kpis) return false;
  const kpi = (i, ic, valor, label) => { const k = kpis.children[i]; if (!k) return; k.querySelector('i').className = 'ti ' + ic; k.querySelector('.bienvenida-kpi-valor').textContent = valor; k.querySelector('.bienvenida-kpi-label').textContent = label; };
  if (modoCliente && clientes[0]) {
    const c = clientes[0], est = compVista?.datos?.estudio || 'Tu contador';
    const nombre = String(c.ficha?.razonSocial || '').trim().split(/\s+/)[0] || '';
    const D = datosDirectorio(c);
    const pend = (c.vencimientos || []).filter(v => !v.pagada && v.vencimiento && diasHasta(v.vencimiento) !== null && diasHasta(v.vencimiento) < 0).length;
    eyebrow.textContent = 'TU SEGUIMIENTO DE MONOTRIBUTO';
    titulo.textContent = nombre ? `Hola, ${nombre}` : 'Hola';
    bajada.textContent = `${est} lleva el control de tu Monotributo: tu categoría, lo que facturás, tus vencimientos y tus pagos, al día y en un solo lugar.`;
    setHTML(boton, '<i class="ti ti-arrow-right"></i> Ver mi seguimiento');
    kpis.hidden = false;
    kpi(0, 'ti-tag', c.parametros?.categoria || '—', 'Tu categoría');
    kpi(1, 'ti-gauge', D.pct + '%', 'Del tope usado');
    kpi(2, pend ? 'ti-alert-circle' : 'ti-shield-check', pend ? String(pend) : 'Al día', pend ? (pend === 1 ? 'Vencida' : 'Vencidas') : 'Tus pagos');
    return true;
  }
  if (!window.monoSync && !syncEstado.ultima) {   /* la página abierta por alguien con el link, todavía sin vincular */
    eyebrow.textContent = 'SEGUIMIENTO DE MONOTRIBUTO';
    titulo.textContent = 'MC Monocontrol';
    bajada.textContent = 'Tu Monotributo en orden, de la mano de tu contador: categoría, facturación, vencimientos y pagos. Ingresá y pedile acceso a tu contador con tu CUIT.';
    kpis.hidden = true;
    return true;
  }
  kpis.hidden = false;
  return false;
}
function renderBienvenidaKPIs() {
  const elC=document.getElementById('bkpi-clientes');
  if(!elC) return;
  if (renderBienvenidaSegunQuien()) return;
  const total=clientes.length;
  const enMora=clientes.filter(c=>resumenDe(c).mora).length;
  const alertas=separarAvisos(getNotificaciones()).visibles.length;
  elC.textContent=total;
  document.getElementById('bkpi-alertas').textContent=alertas;
  document.getElementById('bkpi-aldia').textContent= total ? Math.round(((total-enMora)/total)*100)+'%' : '100%';
}

/* ── NOTIFICACIONES (campana, punto 7) ── */
function getNotificaciones() {
  if (_memo.notif) return _memo.notif;
  _memoUsar();
  const items = [];
  clientes.forEach(c=>{
    const nombre = esc(c.ficha?.razonSocial || 'Cliente sin nombre');
    (c.vencimientos||[]).forEach(v=>{
      if (v.pagada || !v.vencimiento) return;
      const d = diasHasta(v.vencimiento);
      if (d===null) return;
      const obl = esc(v.obligacion||'Obligación');
      /* key: identifica el aviso de forma estable (sin los días, que cambian a diario)
         para las notificaciones de escritorio; mailCliente: texto del recordatorio al cliente. */
      const oblPlano = v.obligacion||'Obligación';
      const fVenc = fechaCortaAviso(v.vencimiento);
      const importeTxt = v.importe ? ` por ${$m(v.importe)}` : '';
      if (d<0) items.push({ icon:'ti-alert-triangle', clase:'var(--danger)', texto:`<strong>${nombre}</strong>: "${obl}" vencida hace ${Math.abs(d)} día(s).`, clienteId:c.id, tab:'tab-deudas', prioridad:2,
        key:`venc:${c.id}:${v.id}:vencida`, mailCliente:`Te escribo para recordarte que "${oblPlano}"${importeTxt} venció el ${fVenc} y todavía figura impaga. Te recomiendo regularizarla a la brevedad, para que no sigan corriendo los intereses resarcitorios.` });
      else if (d<=15) items.push({ icon:'ti-clock', clase:'var(--warning)', texto:`<strong>${nombre}</strong>: "${obl}" vence en ${d} día(s).`, clienteId:c.id, tab:'tab-deudas', prioridad:1,
        key:`venc:${c.id}:${v.id}:proxima`, mailCliente:`Te escribo para recordarte que el ${fVenc} vence "${oblPlano}"${importeTxt}. Te recomiendo tener el pago previsto para evitar intereses por mora.` });
    });
    /* Hace mucho que no se actualiza desde ARCA (solo en el programa de escritorio, donde se puede) */
    if (window.monoArca && !c.esEjemplo && c.ficha?.cuit) {
      const { dias: diasArca, plan } = estadoActualizacionArca(c);
      const limite = Number(leerConfigNotif().diasArca) || 30;
      if (plan.pendiente) items.push({ icon:'ti-cloud-download', clase:'var(--accent)', prioridad:1, clienteId:c.id, tab:'tab-ficha',
        texto:`<strong>${nombre}</strong>: toca actualizar desde ARCA para ${esc(plan.pendiente.motivos[0])}${plan.pendiente.motivos.length > 1 ? ` (y ${plan.pendiente.motivos.length - 1} control(es) más)` : ''}.`,
        key:`arcaplan:${c.id}:${plan.pendiente.fecha}` });
      else if (diasArca === null || diasArca >= limite) items.push({ icon:'ti-cloud-download', clase:'var(--accent)', prioridad:1, clienteId:c.id, tab:'tab-ficha',
        texto: diasArca === null ? `<strong>${nombre}</strong>: todavía no se actualizó desde ARCA.` : `<strong>${nombre}</strong>: hace ${diasArca} días que no se actualiza desde ARCA.`,
        key:`arca:${c.id}:${c.arcaActualizado || 'nunca'}` });
    }
    /* Saldo a favor en ARCA (por ejemplo, un débito doble): plata del cliente que se puede aprovechar */
    if (c.arcaCuenta?.acreedor > 1 && !c.esEjemplo) {
      const doble = (c.arcaCuenta.pagosDobles || []).length || (c.arcaCuenta.aFavor || []).some(a => /pago de más|veces/.test(a.origen));
      items.push({ icon:'ti-coin', clase:'var(--success)', prioridad:1, clienteId:c.id, tab:'tab-deudas',
        texto:`<strong>${nombre}</strong>: tiene ${$m(c.arcaCuenta.acreedor)} a favor en ARCA${doble ? ' por un pago de más' : ''}${c.arcaCuenta.deudor > 1 ? '. Se puede reimputar a la deuda del mismo impuesto' : ''}.`,
        key:`afavor:${c.id}:${c.arcaCuenta.fecha}:${Math.round(c.arcaCuenta.acreedor)}`,
        mailCliente:`Revisando tu cuenta corriente del Monotributo en ARCA, tenés ${$m(c.arcaCuenta.acreedor)} a favor${doble ? ', porque una cuota se pagó de más (por ejemplo, un débito que se hizo dos veces)' : ''}. ${c.arcaCuenta.deudor > 1 ? 'Lo podemos usar para cancelar parte de lo que quedó pendiente, así no siguen corriendo intereses.' : 'Queda disponible para cancelar cuotas del mismo impuesto.'} Si querés, me encargo de hacerlo.` });
    }
    /* Respuesta del formulario de datos: aviso mientras haya algo para revisar (o los 3 días siguientes) */
    const PD = c.pedidoDatos;
    if (PD?.estado === 'respondido' && PD.respuesta) {
      const cam = PD.respuesta.cambios || [];
      const rev = cam.filter(_pendientePedido).length, carg = cam.filter(x => x.estado === 'cargado' || x.estado === 'elegido').length;
      if (rev || (diasHasta(PD.respuesta.cargado) ?? -99) >= -3) items.push({ icon:'ti-forms', clase: rev ? 'var(--warning)' : 'var(--success)', prioridad:1, clienteId:c.id, tab:'tab-ficha',
        texto:`<strong>${nombre}</strong>: completó el formulario de datos (${carg} dato(s) cargado(s)${rev ? `, ${rev} para revisar` : ''}).`,
        key:`pedido:${c.id}:${PD.token}:${rev}` });
    }
    const peor = resumenDe(c).peor;
    if (peor?.pct>=85) items.push({ icon:'ti-traffic-lights', clase:'var(--danger)', texto:`<strong>${nombre}</strong>: ${peor.label} al ${peor.pct}% del tope vigente. Revisar la próxima recategorización.`, clienteId:c.id, tab:'tab-recateg', prioridad:2,
      key:`tope:${c.id}:critico`, mailCliente:`Revisando tus números, ${peor.label.toLowerCase()} ya alcanza el ${peor.pct}% del tope de tu categoría. Es necesario evaluar la recategorización del Monotributo, así que cuando puedas coordinemos una revisión.` });
    else if (peor?.pct>=60) items.push({ icon:'ti-traffic-lights', clase:'var(--warning)', texto:`<strong>${nombre}</strong>: ${peor.label} al ${peor.pct}% del tope. Monitorear.`, clienteId:c.id, tab:'tab-recateg', prioridad:1,
      key:`tope:${c.id}:alerta` });
    const dRecat = diasHasta(c.parametros?.proximaRecategorizacion);
    if (dRecat!==null && dRecat>=0 && dRecat<=30) items.push({ icon:'ti-calendar-due', clase:'var(--warning)', texto:`<strong>${nombre}</strong>: recategorización programada en ${dRecat} día(s).`, clienteId:c.id, tab:'tab-recateg', prioridad:1,
      key:`recat:${c.id}:${c.parametros.proximaRecategorizacion}`, mailCliente:`Se acerca la recategorización del Monotributo (${fechaCortaAviso(c.parametros.proximaRecategorizacion)}). Para prepararla a tiempo, enviame por favor la facturación de los últimos meses.` });
    ['cuota1','cuota2'].forEach(k=>{
      const cuota=c.cuentaCorrienteMono?.[k];
      if(!cuota || cuota.pagada || !cuota.vencimiento) return;
      const d=diasHasta(cuota.vencimiento);
      if(d===null) return;
      const nCuota = k==='cuota1'?'1ª':'2ª';
      if(d<0) items.push({ icon:'ti-credit-card-pay', clase:'var(--danger)', texto:`<strong>${nombre}</strong>: ${nCuota} cuota del monotributo vencida hace ${Math.abs(d)} día(s).`, clienteId:c.id, tab:'tab-cc-mono', prioridad:2,
        key:`cuota:${c.id}:${k}:${cuota.vencimiento}:vencida`, mailCliente:`Te escribo para recordarte que la ${nCuota} cuota del Monotributo venció el ${fechaCortaAviso(cuota.vencimiento)} y todavía figura impaga. Te recomiendo regularizarla a la brevedad para evitar intereses.` });
      else if(d<=15) items.push({ icon:'ti-credit-card-pay', clase:'var(--warning)', texto:`<strong>${nombre}</strong>: ${nCuota} cuota del monotributo vence en ${d} día(s).`, clienteId:c.id, tab:'tab-cc-mono', prioridad:1,
        key:`cuota:${c.id}:${k}:${cuota.vencimiento}:proxima`, mailCliente:`Te escribo para recordarte que la ${nCuota} cuota del Monotributo vence el ${fechaCortaAviso(cuota.vencimiento)}. Te recomiendo tener el pago previsto para evitar intereses.` });
    });
  });
  return _memo.notif = items.sort((a,b)=>b.prioridad-a.prioridad);
}
/* ── AVISOS DESCARTADOS ──
   Los avisos se calculan a partir de los datos, así que "borrar" uno es
   descartarlo: se guarda su key y deja de mostrarse en la campana. Si la
   situación cambia (por ejemplo, un vencimiento "próximo" pasa a "vencido"),
   la key es otra y el aviso vuelve a aparecer. Cuando el aviso deja de existir
   (se pagó, se resolvió), su key se limpia sola. */
const DESCARTADOS_KEY = 'monocontrol_avisos_descartados';
let _verDescartados = false;
function leerDescartados() {
  try { return JSON.parse(localStorage.getItem(DESCARTADOS_KEY) || '{}') || {}; } catch (e) { return {}; }
}
function guardarDescartados(d) { try { localStorage.setItem(DESCARTADOS_KEY, JSON.stringify(d)); } catch (e) {} }
function separarAvisos(items) {
  const desc = leerDescartados();
  const vigentes = new Set(items.map(it => it.key));
  let limpiar = false;
  Object.keys(desc).forEach(k => { if (!vigentes.has(k)) { delete desc[k]; limpiar = true; } });
  if (limpiar) guardarDescartados(desc);
  return { visibles: items.filter(it => !desc[it.key]), descartados: items.filter(it => desc[it.key]) };
}
function descartarAviso(key) {
  const d = leerDescartados(); d[key] = fechaHoyISO(); guardarDescartados(d);
  renderNotificaciones(); renderBienvenidaKPIs();
}
function descartarTodosLosAvisos() {
  const d = leerDescartados();
  separarAvisos(getNotificaciones()).visibles.forEach(it => { d[it.key] = fechaHoyISO(); });
  guardarDescartados(d);
  renderNotificaciones(); renderBienvenidaKPIs();
  mostrarToast('Avisos borrados de la campanita. Si algo cambia, vuelven a aparecer.', 'success');
}
function restaurarAvisos() {
  guardarDescartados({}); _verDescartados = false;
  renderNotificaciones(); renderBienvenidaKPIs();
}
function htmlItemAviso(it, descartado) {
  const emailCli = getCliente(it.clienteId)?.ficha?.email;
  const btnMail = (!descartado && it.mailCliente && emailCli)
    ? `<button type="button" class="notif-mail-btn" data-mail="${esc(it.key)}" title="Mandarle un recordatorio por mail al cliente"><i class="ti ti-mail-forward"></i></button>` : '';
  const btnDesc = descartado ? '' : `<button type="button" class="notif-descartar-btn" data-descartar="${esc(it.key)}" title="Borrar este aviso" aria-label="Borrar este aviso"><i class="ti ti-x"></i></button>`;
  return `<div class="notif-item" data-cid="${esc(it.clienteId)}" data-tab="${esc(it.tab)}">
        <i class="ti ${it.icon}" style="color:${it.clase}"></i>
        <div class="txt">${it.texto}</div>${btnMail}${btnDesc}
      </div>`;
}
function renderNotificaciones() {
  const badge=document.getElementById('notif-badge');
  const panel=document.getElementById('notif-panel');
  if(!badge||!panel) return;
  const todos=getNotificaciones();
  const { visibles:items, descartados } = separarAvisos(todos);
  if(items.length){ badge.textContent=items.length>99?'99+':items.length; badge.style.display='flex'; }
  else badge.style.display='none';
  const pie = `<div style="padding:8px 10px 4px;border-top:1px solid var(--border);margin-top:4px;display:flex;gap:14px;flex-wrap:wrap">
        <button type="button" class="link-edit" onclick="enviarResumenMail()"><i class="ti ti-send"></i> Mandarme el resumen por mail</button>
        <button type="button" class="link-edit" onclick="abrirModalConfigNotif(event)"><i class="ti ti-mail-cog"></i> Configurar avisos</button>
      </div>`;
  const bloqueDescartados = descartados.length ? `<div class="notif-descartados">
        <button type="button" class="link-edit" data-ver-descartados="1">${_verDescartados ? 'Ocultar' : 'Ver'} avisos borrados (${descartados.length})</button>
        ${_verDescartados ? descartados.map(it => htmlItemAviso(it, true)).join('') + `<button type="button" class="link-edit" data-restaurar="1"><i class="ti ti-arrow-back-up"></i> Volver a mostrarlos</button>` : ''}
      </div>` : '';
  let html;
  if(!items.length){
    html=`<div class="notif-vacio"><i class="ti ti-bell-off"></i>No tenés avisos pendientes por ahora.</div>` + bloqueDescartados + pie;
  } else {
    const pendiente = resumenMailPendiente();
    html = `<div class="notif-panel-cabecera"><div class="notif-panel-title">Avisos y vencimientos (${items.length})</div>
        <button type="button" class="link-edit" data-descartar-todos="1" title="Borrar todos los avisos de la campanita"><i class="ti ti-trash"></i> Borrar todos</button></div>` +
      (pendiente ? `<div class="notif-resumen-listo"><i class="ti ti-mail-fast"></i><span>Te toca el resumen ${pendiente} por mail.</span><button type="button" class="link-edit" data-resumen="1">Enviar</button></div>` : '') +
      items.map(it => htmlItemAviso(it, false)).join('') + bloqueDescartados + pie;
  }
  setHTML(panel, html);
  notificarEscritorio(todos);
}
function toggleNotificaciones(event) {
  event?.stopPropagation();
  const panel=document.getElementById('notif-panel');
  if(!panel) return;
  const abrir = !panel.classList.contains('abierto');
  if(abrir){ renderNotificaciones(); panel.classList.add('abierto'); }
  else panel.classList.remove('abierto');
}
function irANotificacion(clienteId, tab) {
  document.getElementById('notif-panel')?.classList.remove('abierto');
  abrirDashboard(clienteId);
  if(tab) activarTab(tab);
}
document.addEventListener('click', (e)=>{
  const panel=document.getElementById('notif-panel');
  const wrap=document.querySelector('.notif-wrap');
  if(panel?.classList.contains('abierto') && wrap && !wrap.contains(e.target)) panel.classList.remove('abierto');
  const resultados=document.getElementById('resultados-codigo-arca');
  const buscador=document.getElementById('buscador-codigo-arca');
  if(resultados?.classList.contains('abierta') && e.target!==buscador && !resultados.contains(e.target)) cerrarResultadosCodigoARCA();
});

/* Red de seguridad del dropzone: si el archivo se suelta apenas fuera del área
   exacta, el navegador por defecto lo abre/navega y "rompe" la app (bug real
   reportado). Frenamos ese comportamiento en toda la ventana. */
const _zonaDeArchivos = t => !!(t && t.closest && t.closest('input[type="file"], .dropzone'));
window.addEventListener('dragover', e=>{ if (!_zonaDeArchivos(e.target)) e.preventDefault(); });
window.addEventListener('drop', e=>{
  if (_zonaDeArchivos(e.target)) return;   /* la zona (o el input) se encarga */
  e.preventDefault();
  if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length)
    mostrarToast('Para importar facturas, soltá el archivo dentro del recuadro punteado de "Importar facturas de gastos" (pestaña Control ARCA).', 'danger');
});


/* ── CONFIGURACIÓN Y SIMULADOR DE EMAIL DE NOTIFICACIONES (punto 7) ── */
const CONFIG_NOTIF_KEY = 'monocontrol_notif_config';
function abrirModalConfigNotif(event) {
  event?.stopPropagation();
  document.getElementById('notif-panel')?.classList.remove('abierto');
  let cfg={};
  try{ cfg=JSON.parse(localStorage.getItem(CONFIG_NOTIF_KEY)||'{}'); }catch(e){ cfg={}; }
  const form=document.getElementById('form-config-notif');
  form.reset();
  form.email.value=cfg.email||'';
  form.avisarVencimientos.checked = cfg.avisarVencimientos!==false;
  form.avisarRecateg.checked = cfg.avisarRecateg!==false;
  form.frecuencia.value = cfg.frecuencia||'diario';
  form.escritorio.checked = !!cfg.escritorio;
  form.mailInmediato.checked = cfg.mailInmediato!==false;
  form.recordatorios.checked = cfg.recordatorios!==false;
  const dias = diasRecordatorio(cfg);
  [7,3,1,0].forEach(n => { form['recDia'+n].checked = dias.includes(n); });
  form.recMono20.checked = cfg.recMono20!==false;
  form.firma.value = cfg.firma || '';
  form.diasArca.value = String(cfg.diasArca || 30);
  form.velocidadScroll.value = cfg.velocidadScroll || (window.monoArca ? 'lenta' : 'rapida');
  form.inicioWindows.checked = false;
  if (window.monoApp) window.monoApp.inicioWindows().then(v => { form.inicioWindows.checked = !!v; }).catch(() => {});
  document.getElementById('config-notif-envio-estado').textContent='';
  renderCuentaEnvio();
  abrirModal('modal-config-notif');
}
function leerConfigNotif() {
  try{ return JSON.parse(localStorage.getItem(CONFIG_NOTIF_KEY)||'{}') || {}; }catch(e){ return {}; }
}
function escribirConfigNotif(cfg) {
  try{ localStorage.setItem(CONFIG_NOTIF_KEY, JSON.stringify(cfg)); return true; }catch(err){ return false; }
}
function guardarConfigNotif(e) {
  e.preventDefault();
  const form=document.getElementById('form-config-notif');
  const cfg={ ...leerConfigNotif(), email:form.email.value.trim(), avisarVencimientos:form.avisarVencimientos.checked, avisarRecateg:form.avisarRecateg.checked, frecuencia:form.frecuencia.value, escritorio:form.escritorio.checked, mailInmediato:form.mailInmediato.checked,
    recordatorios:form.recordatorios.checked, recDias:[7,3,1,0].filter(n => form['recDia'+n].checked),
    recMono20:form.recMono20.checked, firma:form.firma.value.trim(), diasArca:Number(form.diasArca.value)||30, velocidadScroll:form.velocidadScroll.value };
  escribirConfigNotif(cfg);
  if (window.monoApp) window.monoApp.inicioWindows(form.inicioWindows.checked).catch(() => {});
  _memoLimpiar(); renderNotificaciones();
  cerrarModal('modal-config-notif');
  mostrarToast('Preferencias de avisos guardadas.', 'success');
  if (envioAuto.configurado && cfg.email) setTimeout(revisarMailsAutomaticos, 500);
  if (cfg.escritorio && 'Notification' in window && Notification.permission==='default') {
    Notification.requestPermission().then(p=>{
      if (p!=='granted') mostrarToast('Windows no dio permiso para mostrar avisos de escritorio. Lo podés habilitar desde el candadito de la barra de direcciones.', 'danger');
      renderNotificaciones();
    });
  } else if (cfg.escritorio && 'Notification' in window && Notification.permission==='denied') {
    mostrarToast('El navegador tiene bloqueados los avisos para esta página. Habilitalos desde el candadito de la barra de direcciones.', 'danger');
  }
  renderNotificaciones();
  return false;
}

/* ── AVISOS: FILTRO, MAILS Y NOTIFICACIONES DE ESCRITORIO ──
   Idea tomada de Panel CEDEARs: avisar cuando algo CAMBIA (aparece un aviso
   nuevo), no repetir el mismo aviso en cada apertura. Como es un HTML sin
   servidor, los mails no se mandan solos: se arman con los datos reales y se
   abren en el programa de mail del usuario (mailto:) para que solo toque Enviar. */
function fechaCortaAviso(iso) {
  if (!iso) return '';
  const [a, m, d] = String(iso).slice(0, 10).split('-');
  return d && m && a ? `${d}/${m}/${a}` : String(iso);
}
function textoPlanoAviso(html) {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || '';
}
function esAvisoDeVencimiento(it) { return /^(venc|cuota):/.test(it.key||''); }
function avisosSegunPreferencias(items, cfg) {
  return items.filter(it => esAvisoDeVencimiento(it) ? cfg.avisarVencimientos!==false : cfg.avisarRecateg!==false);
}
function abrirMail(para, asunto, cuerpo) {
  const MAX = 1800;   /* algunos programas de mail cortan los mailto muy largos */
  if (cuerpo.length > MAX) cuerpo = cuerpo.slice(0, MAX) + '\n\n[...] El resto de los avisos está en MC Monocontrol.';
  const a = document.createElement('a');
  a.href = `mailto:${encodeURIComponent(para)}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
/* ── ENVÍO AUTOMÁTICO (solo app de escritorio) ──
   En la app de escritorio existe window.monoMail (preload.js): los mails salen
   solos por Gmail (SMTP) con la cuenta configurada una vez. Abierto como HTML
   en el navegador no existe, y se sigue usando mailto: como antes. */
const envioAuto = { disponible: !!(window.monoMail), configurado: false };
async function actualizarEstadoEnvio() {
  if (!envioAuto.disponible) return envioAuto;
  try { const e = await window.monoMail.estado(); envioAuto.configurado = !!e.configurado; } catch (e) {}
  return envioAuto;
}
function renderCuentaEnvio() {
  document.getElementById('config-notif-modo').innerHTML = envioAuto.configurado
    ? 'Los avisos te llegan <strong>solos</strong> al email de arriba: el resumen según la frecuencia elegida y, si lo marcaste, un mail apenas aparece un aviso nuevo. La app tiene que estar abierta (o abrirse ese día) para mandarlos. Desde cada aviso también podés mandarle un recordatorio al cliente con un clic.'
    : 'El resumen se arma con los avisos reales y se abre listo en tu programa de mail: solo tenés que tocar <strong>Enviar</strong>. En la app de escritorio (el programa instalado) los mails salen solos.';
}
/* ── PLANTILLA DE MAILS ──
   Todos los mails salen con el mismo formato: versión HTML prolija (tabla
   simple con estilos en línea, que es lo que mejor muestran Gmail y Outlook)
   y versión de texto plano equivalente. Mandar las dos, con un remitente y un
   "responder a" reales, ayuda a que los filtros no los marquen como spam. */
const MAIL_COLORES = { rojo:'#c62839', ambar:'#b26b00', azul:'#3f6ef7', verde:'#1f8a5b', gris:'#5b6478' };
function plural(n, uno, varios) { return `${n} ${n === 1 ? uno : varios}`; }
function pluralizarTexto(t) {
  return String(t)
    .replace(/\b1 día\(s\)/g, '1 día').replace(/(\d+) día\(s\)/g, '$1 días')
    .replace(/\b1 obligación\(es\)/g, '1 obligación').replace(/(\d+) obligación\(es\)/g, '$1 obligaciones');
}
function fechaLargaMail(iso) {
  const d = new Date(String(iso).slice(0, 10) + 'T00:00:00');
  if (isNaN(d)) return String(iso || '');
  const t = d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function cuandoVence(d) { return d === 0 ? 'hoy' : d === 1 ? 'mañana' : `en ${d} días`; }
/* { titulo, intro, parrafos[], secciones[{titulo, color, items[{principal, detalle, monto, color}]}], cierre, firma, pie } */
function armarMail(m) {
  const secciones = (m.secciones || []).filter(s => s.items && s.items.length);
  let t = `${m.titulo}\n\n`;
  if (m.intro) t += `${m.intro}\n\n`;
  (m.parrafos || []).forEach(p => { t += `${p}\n\n`; });
  if (m.boton) t += `${m.boton.texto}: ${m.boton.url}\n\n`;
  secciones.forEach(s => {
    t += `${s.titulo.toUpperCase()}\n` + s.items.map(i => `• ${i.principal}${i.detalle ? ' — ' + i.detalle : ''}${i.monto ? ' (' + i.monto + ')' : ''}`).join('\n') + '\n\n';
  });
  if (m.cierre) t += `${m.cierre}\n\n`;
  if (m.firma) t += `${m.firma}\n\n`;
  const PIE_CONTACTO = 'Para recibir siempre estos mails en tu bandeja de entrada, agregá avisos.mcmonocontrol@gmail.com a tus contactos.';
  t += `—\n${m.pie || 'Mail enviado automáticamente por MC Monocontrol.'}\n${PIE_CONTACTO}`;

  const e = esc;
  const celda = 'border-bottom:1px solid #eef0f5;';
  const filas = s => s.items.map(i => `<tr>
      <td style="${celda}padding:11px 0;width:12px;vertical-align:top"><div style="width:8px;height:8px;border-radius:4px;background:${MAIL_COLORES[i.color || s.color || 'azul']};margin-top:7px"></div></td>
      <td style="${celda}padding:11px 10px;font-size:14px;line-height:1.5;color:#1d2433;vertical-align:top"><strong>${e(i.principal)}</strong>${i.detalle ? `<br><span style="color:#4a5468">${e(i.detalle)}</span>` : ''}</td>
      <td style="${celda}padding:11px 0;font-size:14px;line-height:1.5;color:#1d2433;text-align:right;white-space:nowrap;vertical-align:top">${i.monto ? e(i.monto) : ''}</td></tr>`).join('');
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(m.titulo)}</title></head>
<body style="margin:0;padding:0;background:#f3f5f9;font-family:'Segoe UI',Arial,Helvetica,sans-serif">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${e(m.intro || (m.parrafos || [])[0] || m.titulo)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f5f9"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e3e7ef;border-radius:14px">
<tr><td style="padding:18px 28px;border-bottom:1px solid #eef0f5;font-size:12px;font-weight:700;letter-spacing:.08em;color:#3f6ef7">MC MONOCONTROL</td></tr>
<tr><td style="padding:24px 28px 6px"><h1 style="margin:0 0 10px;font-size:20px;line-height:1.35;font-weight:600;color:#141a29">${e(m.titulo)}</h1>
${m.intro ? `<p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#4a5468">${e(m.intro)}</p>` : ''}
${(m.parrafos || []).map(p => `<p style="margin:0 0 12px;font-size:15px;line-height:1.65;color:#1d2433">${e(p)}</p>`).join('')}</td></tr>
${m.boton ? `<tr><td style="padding:6px 28px 8px"><a href="${e(m.boton.url)}" style="display:inline-block;background:#3f6ef7;color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:13px 24px;border-radius:10px">${e(m.boton.texto)}</a>
<div style="margin-top:10px;font-size:12px;line-height:1.5;color:#8a93a6">Si el botón no abre, copiá este link en el navegador:<br><span style="word-break:break-all">${e(m.boton.url)}</span></div></td></tr>` : ''}
${secciones.map(s => `<tr><td style="padding:16px 28px 2px"><div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:${MAIL_COLORES[s.color || 'gris']}">${e(s.titulo)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${filas(s)}</table></td></tr>`).join('')}
${m.cierre ? `<tr><td style="padding:18px 28px 0;font-size:14px;line-height:1.6;color:#4a5468">${e(m.cierre)}</td></tr>` : ''}
${m.firma ? `<tr><td style="padding:14px 28px 0;font-size:14px;line-height:1.6;color:#1d2433;white-space:pre-line">${e(m.firma)}</td></tr>` : ''}
<tr><td style="padding:22px 28px 24px;font-size:12px;line-height:1.5;color:#8a93a6">${e(m.pie || 'Mail enviado automáticamente por MC Monocontrol.')}<br>${e(PIE_CONTACTO)}</td></tr>
</table></td></tr></table></body></html>`;
  return { texto: t.trim(), html };
}
/* Un aviso de la campana → { principal: cliente, detalle: situación }. */
function partesAviso(it) {
  const t = pluralizarTexto(textoPlanoAviso(it.texto));
  const i = t.indexOf(': ');
  return i > 0 ? { principal: t.slice(0, i), detalle: t.slice(i + 2) } : { principal: t, detalle: '' };
}

/* Envía un mail: automático si está el servicio de envío; si no, lo abre (mailto).
   contenido: texto o { texto, html }. opciones: { responderA, remitente }. Devuelve true si salió. */
async function mandarMail(para, asunto, contenido, opciones = {}) {
  const texto = typeof contenido === 'string' ? contenido : contenido.texto;
  const html = typeof contenido === 'string' ? '' : contenido.html;
  if (envioAuto.configurado) {
    const r = await window.monoMail.enviar(para, asunto, texto, html, opciones.responderA || '', opciones.remitente || '');
    if (!r.ok) mostrarToast(r.error, 'danger');
    return r.ok;
  }
  abrirMail(para, asunto, texto);
  return false;
}
function remitenteDeFirma(firma) {
  return String(firma || '').split(/[·|\n]/)[0].trim().slice(0, 60);
}
function enviarMailCliente(key) {
  const it = getNotificaciones().find(x => x.key === key);
  const c = it && getCliente(it.clienteId);
  const email = c?.ficha?.email;
  if (!it || !email) { mostrarToast('Este cliente no tiene un email cargado en su ficha.', 'danger'); return; }
  const cfg = leerConfigNotif();
  const nombre = (c.ficha.razonSocial || '').split(',').pop().trim() || c.ficha.razonSocial || '';
  const mail = armarMail({
    titulo: 'Recordatorio sobre tu Monotributo',
    parrafos: [`Hola ${nombre}:`, it.mailCliente],
    cierre: 'Ante cualquier duda, respondé este mail y lo vemos juntos.',
    firma: cfg.firma ? `Saludos,\n${cfg.firma}` : 'Saludos.',
    pie: 'Recordatorio enviado desde MC Monocontrol.',
  });
  const asunto = 'Recordatorio sobre tu Monotributo';
  if (!envioAuto.configurado) { abrirMail(email, asunto, mail.texto); return; }
  /* sale directo al cliente: se confirma antes, mostrando el texto */
  pedirConfirmacion(`Se va a mandar este recordatorio a ${email}:\n\n${mail.texto}`, async () => {
    if (await mandarMail(email, asunto, mail, { responderA: cfg.email, remitente: remitenteDeFirma(cfg.firma) }))
      mostrarToast(`Recordatorio enviado a ${email}.`, 'success');
  }, { texto: 'Sí, enviar', icono: 'ti-send' });
}
function construirResumenMail(items) {
  const hoy = fechaLargaMail(fechaHoyISO());
  const urgentes = items.filter(it => it.prioridad >= 2);
  const atentos = items.filter(it => it.prioridad < 2);
  const enMora = clientes.filter(c => resumenDe(c).mora).length;
  const aItem = color => it => ({ ...partesAviso(it), color });
  const indicadores = [
    { principal: 'Clientes en seguimiento', detalle: String(clientes.length), color: 'gris' },
    { principal: 'Clientes con pagos vencidos', detalle: enMora ? String(enMora) : 'Ninguno', color: enMora ? 'rojo' : 'verde' },
  ];
  const ipc = resumenIPCVivo();
  if (ipc) indicadores.push({ principal: `Inflación INDEC de ${nombreMesIPC(ipc.ultimo.mes)}`, detalle: `${pctIPC(ipc.ultimo.valor)} mensual · ${pctIPC(ipc.acum12)} en los últimos ${ipc.meses12} meses`, color: 'gris' });
  const mail = armarMail({
    titulo: `Resumen de tu cartera · ${hoy}`,
    intro: items.length
      ? `Hay ${[urgentes.length ? `${plural(urgentes.length, 'aviso que requiere', 'avisos que requieren')} atención` : '',
               atentos.length ? `${plural(atentos.length, 'punto', 'puntos')} para seguir de cerca` : ''].filter(Boolean).join(' y ')}.`
      : 'Tu cartera está en orden: no hay vencimientos próximos ni alertas pendientes.',
    secciones: [
      { titulo: 'Requiere atención', color: 'rojo', items: urgentes.map(aItem('rojo')) },
      { titulo: 'Para seguir de cerca', color: 'ambar', items: atentos.map(aItem('ambar')) },
      { titulo: 'Indicadores', color: 'gris', items: indicadores },
    ],
    cierre: items.length ? 'Abrí MC Monocontrol para ver el detalle de cada caso.' : '',
  });
  const asunto = urgentes.length ? `Resumen de tu cartera: ${plural(urgentes.length, 'aviso', 'avisos')} para atender`
    : items.length ? `Resumen de tu cartera: ${plural(atentos.length, 'punto', 'puntos')} para revisar`
    : 'Resumen de tu cartera: todo en orden';
  return { asunto, mail };
}
/* Candados: si dos revisiones coinciden (al abrir, cada 30 min, al guardar la
   configuración, o a mano), la segunda no vuelve a mandar lo mismo. */
let _enviandoResumen = false, _enviandoRecordatorios = false;
async function enviarResumenMail(emailForzado, automatico) {
  const cfg = leerConfigNotif();
  const email = emailForzado || cfg.email;
  if (!email) { if (!automatico) { mostrarToast('Cargá primero tu email en "Configurar avisos".', 'danger'); abrirModalConfigNotif(); } return; }
  if (_enviandoResumen) return;
  if (automatico && !resumenMailPendiente()) return;   /* otra revisión ya lo mandó */
  _enviandoResumen = true;
  try {
    const items = avisosSegunPreferencias(getNotificaciones(), cfg);
    const { asunto, mail } = construirResumenMail(items);
    const enviado = await mandarMail(email, asunto, mail);
    if (envioAuto.configurado && !enviado) return;   /* falló el envío automático: se reintenta más tarde */
    escribirConfigNotif({ ...leerConfigNotif(), email, ultimoResumen: fechaHoyISO() });
    if (enviado && !automatico) mostrarToast(`Resumen enviado a ${email}.`, 'success');
    renderNotificaciones();
  } finally { _enviandoResumen = false; }
}

/* ── RECORDATORIOS DE VENCIMIENTOS POR MAIL ──
   Antes de cada vencimiento cargado (Deudas y cuotas de la credencial del
   Monotributo) sale un recordatorio en los días elegidos (7, 3, 1 y el mismo
   día). Si la app se abre tarde, se manda solo la etapa que corresponde hoy y
   se dan por cumplidas las anteriores, para no mandar tres mails juntos. Todo
   lo que toca en un mismo momento va en UN solo mail. También recuerda el
   vencimiento mensual general del Monotributo (día 20, o el siguiente hábil). */
const RECORDATORIOS_KEY = 'monocontrol_recordatorios_enviados';
function diasRecordatorio(cfg) { return Array.isArray(cfg.recDias) ? cfg.recDias.map(Number) : [7, 3, 1, 0]; }
function isoFecha(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function proximoVencimientoMonotributo() {
  const hoy = hoyMedianoche();
  for (let k = 0; k < 2; k++) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() + k, 20);
    while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);   /* fin de semana → siguiente día hábil */
    if (d >= hoy) return isoFecha(d);
  }
  return null;
}
function leerRecordatoriosEnviados() { try { return JSON.parse(localStorage.getItem(RECORDATORIOS_KEY) || '{}') || {}; } catch (e) { return {}; } }
function calcularRecordatorios(cfg) {
  const etapas = diasRecordatorio(cfg).sort((a, b) => a - b);
  const enviados = leerRecordatoriosEnviados();
  const vencimientos = [];
  let monotributo = null;
  if (!etapas.length) return { vencimientos, monotributo };
  const etapaDe = fechaIso => {
    const d = diasHasta(fechaIso);
    if (d === null || d < 0) return null;
    const s = etapas.find(x => d <= x);
    return s === undefined ? null : { d, s };
  };
  if (cfg.recordatorios !== false && cfg.avisarVencimientos !== false) {
    clientes.filter(c => !c.pausado?.activo).forEach(c => {
      const cliente = c.ficha?.razonSocial || 'Cliente sin nombre';
      const agregar = (base, fecha, concepto, importe) => {
        const e = etapaDe(fecha);
        if (e && !enviados[`${base}:${e.s}`]) vencimientos.push({ base, etapa: e.s, dias: e.d, fecha, cliente, concepto, importe });
      };
      (c.vencimientos || []).forEach(v => {
        if (v.pagada || !v.vencimiento) return;
        agregar(`rv:${c.id}:${v.id}:${v.vencimiento}`, v.vencimiento, (v.obligacion || 'Obligación') + (v.periodo ? ` (${v.periodo})` : ''), v.importe);
      });
      ['cuota1', 'cuota2'].forEach(k => {
        const q = c.cuentaCorrienteMono?.[k];
        if (!q || q.pagada || !q.vencimiento) return;
        agregar(`rc:${c.id}:${k}:${q.vencimiento}`, q.vencimiento, `${k === 'cuota1' ? '1ª' : '2ª'} cuota del Monotributo`, q.importe);
      });
    });
    vencimientos.sort((a, b) => a.dias - b.dias || a.cliente.localeCompare(b.cliente));
  }
  if (cfg.recMono20 !== false) {
    const fecha = proximoVencimientoMonotributo();
    const e = fecha && etapaDe(fecha);
    if (e && !enviados[`m20:${fecha}:${e.s}`]) monotributo = { base: `m20:${fecha}`, etapa: e.s, dias: e.d, fecha };
  }
  return { vencimientos, monotributo };
}
/* Estado del mes para el recordatorio del día 20: ¿la cuota de ese mes está cargada/pagada? */
function estadoCuotaMes(c, fechaIso) {
  const mes = fechaIso.slice(0, 7);
  const cuotas = [
    ...(c.vencimientos || []).filter(v => v.tipo === 'cuota' && String(v.vencimiento || '').slice(0, 7) === mes),
    ...['cuota1', 'cuota2'].map(k => c.cuentaCorrienteMono?.[k]).filter(q => q && String(q.vencimiento || '').slice(0, 7) === mes),
  ];
  if (!cuotas.length) return { texto: 'cuota del mes sin cargar', color: 'gris' };
  return cuotas.every(q => q.pagada) ? { texto: 'cuota del mes pagada', color: 'verde' } : { texto: 'cuota del mes pendiente de pago', color: 'ambar' };
}
async function enviarRecordatorios(cfg) {
  if (_enviandoRecordatorios) return;
  _enviandoRecordatorios = true;
  try { await _enviarRecordatorios(cfg); } finally { _enviandoRecordatorios = false; }
}
async function _enviarRecordatorios(cfg) {
  const { vencimientos, monotributo } = calcularRecordatorios(cfg);
  if (!vencimientos.length && !monotributo) return;
  const secciones = [];
  if (monotributo) {
    const activos = clientes.filter(c => !c.pausado?.activo);
    secciones.push({
      titulo: `Monotributo · vence ${cuandoVence(monotributo.dias)} (${fechaCortaAviso(monotributo.fecha)})`, color: monotributo.dias <= 1 ? 'rojo' : 'azul',
      items: activos.map(c => {
        const est = estadoCuotaMes(c, monotributo.fecha);
        return { principal: c.ficha?.razonSocial || 'Cliente sin nombre', detalle: `Categoría ${c.parametros.categoria} · ${est.texto}`, monto: $m(getCuota(c)), color: est.color };
      }),
    });
  }
  if (vencimientos.length) {
    secciones.push({
      titulo: 'Vencimientos cargados', color: 'ambar',
      items: vencimientos.map(v => ({
        principal: v.cliente,
        detalle: `${v.concepto} · vence ${cuandoVence(v.dias)}, ${fechaLargaMail(v.fecha).toLowerCase()}`,
        monto: v.importe ? $m(v.importe) : '',
        color: v.dias <= 1 ? 'rojo' : v.dias <= 3 ? 'ambar' : 'azul',
      })),
    });
  }
  const total = vencimientos.length;
  const mail = armarMail({
    titulo: monotributo && !total ? 'Se acerca el vencimiento del Monotributo' : 'Vencimientos próximos en tu cartera',
    intro: monotributo && !total
      ? `La cuota mensual del Monotributo vence ${cuandoVence(monotributo.dias)}, ${fechaLargaMail(monotributo.fecha).toLowerCase()}. Este es el estado de cada cliente según lo cargado en la app.`
      : `${total ? `Se ${total === 1 ? 'acerca 1 vencimiento' : `acercan ${total} vencimientos`}` : ''}${total && monotributo ? ' y ' : ''}${monotributo ? `el Monotributo vence ${cuandoVence(monotributo.dias)}` : ''}. Conviene confirmar los pagos con cada cliente para evitar intereses.`,
    secciones,
    cierre: 'Cuando un pago esté hecho, marcalo como pagado en MC Monocontrol y no vas a recibir más recordatorios de ese vencimiento.',
  });
  const asunto = monotributo && !total ? `Recordatorio: el Monotributo vence ${cuandoVence(monotributo.dias)} (${fechaCortaAviso(monotributo.fecha)})`
    : total === 1 && !monotributo ? `Recordatorio: ${vencimientos[0].concepto} de ${vencimientos[0].cliente} vence ${cuandoVence(vencimientos[0].dias)}`
    : `Recordatorio: ${plural(total + (monotributo ? 1 : 0), 'vencimiento próximo', 'vencimientos próximos')}`;
  if (!(await mandarMail(cfg.email, asunto, mail))) return;
  /* se marca la etapa enviada y las anteriores (más lejanas), para no repetirlas */
  const enviados = leerRecordatoriosEnviados();
  const hoy = fechaHoyISO();
  const etapas = diasRecordatorio(cfg);
  [...vencimientos, ...(monotributo ? [monotributo] : [])].forEach(r => {
    etapas.filter(s => s >= r.etapa).forEach(s => { enviados[`${r.base}:${s}`] = hoy; });
  });
  Object.keys(enviados).forEach(k => { if (-diasHasta(enviados[k]) > 120) delete enviados[k]; });   /* limpieza */
  try { localStorage.setItem(RECORDATORIOS_KEY, JSON.stringify(enviados)); } catch (e) {}
}

/* Al abrir la app y cada 30 min: resumen (si toca por frecuencia) y recordatorios de vencimientos. */
let _revisandoMails = false;
async function revisarMailsAutomaticos() {
  if (!envioAuto.configurado || _revisandoMails) return;
  const cfg = leerConfigNotif();
  if (!cfg.email) return;
  _revisandoMails = true;
  try {
    if (resumenMailPendiente()) await enviarResumenMail(null, true);
    await enviarRecordatorios(cfg);
  } finally { _revisandoMails = false; }
}
function fechaHoyISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
/* Devuelve 'diario'/'semanal' si toca mandar el resumen, o null. */
function resumenMailPendiente() {
  const cfg = leerConfigNotif();
  if (!cfg.email) return null;
  const frecuencia = cfg.frecuencia === 'semanal' ? 'semanal' : 'diario';
  if (!cfg.ultimoResumen) return frecuencia;
  const dias = -diasHasta(cfg.ultimoResumen);
  return dias >= (frecuencia === 'semanal' ? 7 : 1) ? frecuencia : null;
}
const AVISOS_VISTOS_KEY = 'monocontrol_avisos_vistos';
function notificarEscritorio(items) {
  const cfg = leerConfigNotif();
  const porEscritorio = cfg.escritorio && ('Notification' in window) && Notification.permission === 'granted';
  const porMail = envioAuto.configurado && cfg.email && cfg.mailInmediato !== false;
  if (!porEscritorio && !porMail) return;
  const actuales = avisosSegunPreferencias(items, cfg).filter(it => it.key);
  let vistos = null;
  try { vistos = JSON.parse(localStorage.getItem(AVISOS_VISTOS_KEY) || 'null'); } catch(e) {}
  try { localStorage.setItem(AVISOS_VISTOS_KEY, JSON.stringify(actuales.map(it => it.key))); } catch(e) {}
  if (!Array.isArray(vistos)) return;   /* primera vez: es la línea de base, no "novedades" */
  const previos = new Set(vistos);
  const nuevos = actuales.filter(it => !previos.has(it.key));
  if (!nuevos.length) return;
  const titulo = nuevos.length === 1 ? 'MC Monocontrol — nuevo aviso' : `MC Monocontrol — ${nuevos.length} avisos nuevos`;
  if (porEscritorio) {
    const cuerpo = nuevos.slice(0, 4).map(it => textoPlanoAviso(it.texto)).join('\n') + (nuevos.length > 4 ? `\ny ${nuevos.length-4} más...` : '');
    try {
      const n = new Notification(titulo, { body: cuerpo, tag: 'monocontrol-avisos' });
      n.onclick = () => { window.focus(); if (nuevos.length === 1) irANotificacion(nuevos[0].clienteId, nuevos[0].tab); n.close(); };
    } catch(e) {}
  }
  /* Por mail van solo los avisos importantes (vencidos, tope, recategorización):
     los vencimientos próximos ya llegan como recordatorios en los días elegidos. */
  const paraMail = nuevos.filter(it => it.prioridad >= 2 || !esAvisoDeVencimiento(it) || cfg.recordatorios === false);
  if (porMail && paraMail.length) {
    const urg = paraMail.filter(it => it.prioridad >= 2), otros = paraMail.filter(it => it.prioridad < 2);
    const mail = armarMail({
      titulo: paraMail.length === 1 ? 'Nuevo aviso en tu cartera' : `${paraMail.length} avisos nuevos en tu cartera`,
      intro: 'MC Monocontrol detectó cambios que conviene revisar.',
      secciones: [
        { titulo: 'Requiere atención', color: 'rojo', items: urg.map(it => ({ ...partesAviso(it), color: 'rojo' })) },
        { titulo: 'Para seguir de cerca', color: 'ambar', items: otros.map(it => ({ ...partesAviso(it), color: 'ambar' })) },
      ],
      cierre: 'Abrí MC Monocontrol para ver el detalle.',
    });
    const p = partesAviso(paraMail[0]);
    mandarMail(cfg.email, paraMail.length === 1 ? `Aviso: ${p.principal} — ${p.detalle.replace(/\.$/, '')}` : `${paraMail.length} avisos nuevos en tu cartera`, mail);
  }
}
/* Los avisos dependen de la fecha: se recalculan cada 30 min por si la app queda abierta de un día para otro. */
setInterval(()=>{ _memoLimpiar(); generarCuotasAutomaticas(); renderNotificaciones(); revisarMailsAutomaticos(); actualizarIPCVivo(false); }, 30*60*1000);   /* INDEC: como mucho una consulta cada 12 h */
/* Al abrir: se consulta si la cuenta de envío está configurada y, si toca, sale el resumen. */
if (envioAuto.disponible) {
  actualizarEstadoEnvio().then(() => { if (envioAuto.configurado) document.body.classList.add('con-envio-auto'); setTimeout(revisarMailsAutomaticos, 4000); setTimeout(() => revisarPedidosDatos(false), 2500); setTimeout(enviarAvisosPagoAutomaticos, 6000); });
}

/* ── DIRECTORIO ──
   Una fila por cliente. Todo dato del cliente se escapa; las acciones usan data-act/data-id
   (un único listener delegado sobre el <tbody>). Cada fila lleva en data-* lo que hace falta
   para ordenar, filtrar y buscar, así esas acciones no recalculan nada: solo reacomodan las
   filas ya dibujadas. */
const DIR_ORDEN_KEY = 'monocontrol_dir_orden';
const DIR_COLUMNAS = { nombre: true, cat: true, tope: false, venc: true, estado: false };   /* columna → arranca ascendente */
let dirOrden = (() => {
  try { const o = JSON.parse(localStorage.getItem(DIR_ORDEN_KEY) || 'null'); if (o && o.col in DIR_COLUMNAS) return { col: o.col, asc: !!o.asc }; } catch (e) {}
  return { col: 'prioridad', asc: false };
})();
let dirFiltro = 'todos';
const DIR_FILTROS = [['todos', 'Todos'], ['mora', 'En mora'], ['tope', 'Cerca del tope'], ['venc', 'Vencen en 30 días'], ['pausado', 'Pausados']];

/* Próximo vencimiento impago y lo que ya está vencido */
function vencimientosCliente(c) {
  let prox = null, vencida = null, montoVencido = 0;
  (c.vencimientos || []).forEach(v => {
    if (v.pagada || !v.vencimiento) return;
    const d = diasHasta(v.vencimiento); if (d === null) return;
    if (d < 0) { montoVencido += Number(v.importe) || 0; if (!vencida || d < vencida.d) vencida = { v, d }; }
    else if (!prox || d < prox.d) prox = { v, d };
  });
  return { prox, vencida, montoVencido };
}
function datosDirectorio(c) {
  const r = resumenDe(c), V = vencimientosCliente(c);
  const pausado = !!c.pausado?.activo, pct = r.peorPct;
  const f = pausado ? ['pausado'] : [r.mora && 'mora', pct >= 85 && 'tope', V.prox && V.prox.d <= 30 && 'venc'].filter(Boolean);
  /* prioridad: primero los que deben algo vencido, después los más cerca del tope; los pausados al final */
  const prioridad = pausado ? -1 : (r.mora ? 10000 : 0) + Math.min(pct, 9999);
  return { r, V, pausado, pct, f, prioridad };
}
function _diasTexto(d) { return d === 0 ? 'Vence hoy' : d === 1 ? 'Vence mañana' : `En ${d} días`; }

function filaDirectorioHTML(c) {
  const D = datosDirectorio(c), r = D.r, V = D.V;
  const n = c.ficha?.razonSocial || 'Sin nombre';
  const cuit = c.ficha?.cuit || '';
  const s = sem(D.pct);
  const id = esc(c.id);
  const cat = c.parametros?.categoria || '—';
  const A = window.monoArca ? estadoActualizacionArca(c) : null;
  const chips = (A?.toca ? `<span class="dir-chip" title="${esc(A.motivo ? `Toca actualizar desde ARCA para ${A.motivo}` : A.dias === null ? 'Todavía no se actualizó desde ARCA' : `Última actualización desde ARCA: ${fFecha(c.arcaActualizado)}`)}"><i class="ti ti-refresh"></i> ${esc(A.texto)}</span>` : '')
    + (c.esEjemplo ? '<span class="dir-chip dir-chip-demo" title="Cliente de ejemplo precargado, no es una persona real">Demo</span>' : '');
  const venc = V.vencida
    ? `<span class="dv-fecha dv-mal">${fFecha(V.vencida.v.vencimiento)}</span><span class="dv-sub dv-mal">Vencida hace ${-V.vencida.d} ${V.vencida.d === -1 ? 'día' : 'días'}</span>`
    : V.prox
      ? `<span class="dv-fecha">${fFecha(V.prox.v.vencimiento)}</span><span class="dv-sub${V.prox.d <= 5 ? ' dv-pronto' : ''}">${_diasTexto(V.prox.d)}</span>`
      : `<span class="dv-sub">Sin vencimientos pendientes</span>`;
  const estado = D.pausado
    ? `<span class="de de-pausa" title="${esc(c.pausado.motivo || '')}">Pausado</span>`
    : r.mora
      ? `<span class="de de-mora">En mora</span>${V.montoVencido ? `<span class="dv-sub">${$m(V.montoVencido)} vencido</span>` : ''}`
      : `<span class="de de-ok">Al día</span>`;
  const tituloTope = r.peor ? `${r.peor.label}: ${D.pct}% del tope de la categoría ${cat}` : '';
  const ordVenc = V.vencida ? V.vencida.d : V.prox ? V.prox.d : 99999;
  return `<tr class="${D.pausado ? 'fila-pausada' : ''}" data-cid="${id}" data-q="${esc(sinAcentos(n + ' ' + cuit))}" data-d="${String(cuit).replace(/\D/g, '')}"
      data-f="${D.f.join(' ')}" data-o-nombre="${esc(sinAcentos(n).toLowerCase())}" data-o-cat="${esc(cat)}" data-o-tope="${D.pct}" data-o-venc="${ordVenc}" data-o-prio="${D.prioridad}">
      <td class="dc-cliente"><div class="cliente-cell"><span class="avatar" style="--h:${hueCliente(c.id || n)}" aria-hidden="true">${escIni(inicialesDe(c.ficha?.razonSocial))}</span>
        <div class="dcl-txt"><span class="dcl-nombre"><strong>${esc(n)}</strong>${chips}</span><span class="dcl-cuit">${esc(cuit || 'Sin CUIT')}</span></div></div></td>
      <td class="dc-cat"><div class="dcat-cell"><span class="dcat">${esc(cat)}</span><span class="dv-sub">${c.parametros?.tipoActividad === 'bienes' ? 'Bienes' : 'Servicios'}</span></div></td>
      <td class="dc-tope"><div class="dt t-${s.clase}" title="${esc(tituloTope)}"><span class="dt-barra"><span class="dt-rel" style="--p:${Math.min(D.pct, 100)}"></span></span><span class="dt-pct">${D.pct}%</span></div></td>
      <td class="dc-venc"><div class="dv"${V.vencida || V.prox ? ` title="${esc((V.vencida || V.prox).v.obligacion || '')}"` : ''}>${venc}</div></td>
      <td class="dc-estado"><div class="dv">${estado}</div></td>
      <td class="dc-acc"><div class="acciones-cell">
        <button type="button" class="icon-btn dir-acc" data-act="pausar" data-id="${id}" title="${D.pausado ? 'Reanudar cliente' : 'Pausar por falta de pago'}" aria-label="${D.pausado ? 'Reanudar cliente' : 'Pausar por falta de pago'}"><i class="ti ${D.pausado ? 'ti-player-play' : 'ti-player-pause'}"></i></button>
        <button type="button" class="icon-btn icon-btn-danger dir-acc" data-act="eliminar" data-id="${id}" title="Eliminar" aria-label="Eliminar cliente"><i class="ti ti-trash"></i></button>
        <button type="button" class="icon-btn dir-ir" data-act="ver" data-id="${id}" title="Abrir" aria-label="Abrir cliente"><i class="ti ti-chevron-right"></i></button>
      </div></td>
    </tr>`;
}

let _filtroRAF = 0, _filaUlt = null, _dirAnimarProx = false;
function renderDirectorio() {
  const tbody = document.getElementById('tabla-directorio');
  const vacio = document.getElementById('directorio-vacio');
  renderStatsInicio();
  renderBotonDesactualizados();
  renderBotonInformesMes();
  if (!clientes.length) {
    if (setHTML(tbody, '')) _filaUlt = null;
    vacio.style.display = 'block';
    renderFiltrosDirectorio();
    aplicarFiltroDirectorio();
    return;
  }
  vacio.style.display = 'none';
  if (setHTML(tbody, clientes.map(filaDirectorioHTML).join(''))) _filaUlt = null;
  ordenarDirectorio(false);
  renderFiltrosDirectorio();
  aplicarFiltroDirectorio();
  if (_dirAnimarProx) { _dirAnimarProx = false; animarFilasDirectorio(); }
}

/* Ordena las filas ya dibujadas. Con "animar", cada fila se desliza desde donde estaba hasta su lugar nuevo. */
function ordenarDirectorio(animar) {
  const tbody = document.getElementById('tabla-directorio'); if (!tbody) return;
  const filas = [...tbody.rows];
  const { col, asc } = dirOrden, sig = asc ? 1 : -1;
  const num = (tr, k) => Number(tr.dataset[k]) || 0;
  const cmp = {
    prioridad: (a, b) => num(b, 'oPrio') - num(a, 'oPrio'),
    nombre: (a, b) => sig * (a.dataset.oNombre || '').localeCompare(b.dataset.oNombre || '', 'es'),
    cat: (a, b) => sig * (a.dataset.oCat || '').localeCompare(b.dataset.oCat || ''),
    tope: (a, b) => sig * (num(a, 'oTope') - num(b, 'oTope')),
    venc: (a, b) => sig * (num(a, 'oVenc') - num(b, 'oVenc')),
    estado: (a, b) => sig * (num(a, 'oPrio') - num(b, 'oPrio')),
  }[col] || (() => 0);
  const orden = filas.map((tr, i) => ({ tr, i })).sort((x, y) => cmp(x.tr, y.tr) || (x.i - y.i)).map(x => x.tr);
  document.querySelectorAll('.dir-tabla th[aria-sort]').forEach(th => {
    const b = th.querySelector('[data-orden]'), activa = b?.dataset.orden === col;
    th.setAttribute('aria-sort', activa ? (asc ? 'ascending' : 'descending') : 'none');
  });
  if (orden.every((tr, i) => tr === filas[i])) return;
  const mover = animar && !_menosMovimiento() && orden.length <= 60;
  const antes = mover ? new Map(orden.map(tr => [tr, tr.hidden ? null : tr.getBoundingClientRect().top])) : null;
  tbody.append(...orden);
  _filaUlt?.classList.remove('fila-ult'); _filaUlt = null;
  if (!mover) return;
  orden.forEach(tr => {
    const t0 = antes.get(tr); if (t0 === null || tr.hidden) return;
    const dy = t0 - tr.getBoundingClientRect().top;
    if (Math.abs(dy) > 1) tr.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
  });
}
function cambiarOrdenDirectorio(col) {
  /* 1er clic: ordena por esa columna; 2do: invierte; 3ro: vuelve al orden por prioridad */
  if (dirOrden.col !== col) dirOrden = { col, asc: DIR_COLUMNAS[col] };
  else if (dirOrden.asc === DIR_COLUMNAS[col]) dirOrden = { col, asc: !dirOrden.asc };
  else dirOrden = { col: 'prioridad', asc: false };
  try { localStorage.setItem(DIR_ORDEN_KEY, JSON.stringify(dirOrden)); } catch (e) {}
  ordenarDirectorio(true);
  aplicarFiltroDirectorio();
}

/* Filtros rápidos con su cantidad. Los que no tienen a nadie no se muestran (salvo el elegido). */
function renderFiltrosDirectorio() {
  const cont = document.getElementById('dir-filtros'); if (!cont) return;
  const cuenta = { todos: clientes.length };
  clientes.forEach(c => datosDirectorio(c).f.forEach(f => { cuenta[f] = (cuenta[f] || 0) + 1; }));
  if (dirFiltro !== 'todos' && !cuenta[dirFiltro]) dirFiltro = 'todos';
  const html = DIR_FILTROS.filter(([k]) => k === 'todos' || cuenta[k] || k === dirFiltro).map(([k, t]) =>
    `<button type="button" class="dir-filtro" role="tab" data-filtro="${k}" aria-selected="${k === dirFiltro}">${t} <span class="n">${cuenta[k] || 0}</span></button>`).join('');
  if (cont.__html !== html) { cont.__html = html; cont.querySelectorAll('.dir-filtro').forEach(b => b.remove()); cont.insertAdjacentHTML('beforeend', html); }
  cont.hidden = clientes.length < 2;
  requestAnimationFrame(() => moverIndicadorFiltro(false));
  document.querySelectorAll('#stats-inicio [data-filtro]').forEach(b => b.classList.toggle('activo', b.dataset.filtro === dirFiltro && dirFiltro !== 'todos'));
}
/* Detrás de la bienvenida no se mide nada: medir obliga al navegador a armar toda la página de golpe
   (en un celular eran casi 0,8 s). Al despertar lo de atrás se acomoda solo (ver APERTURA FLUIDA). */
const _atrasDormido = () => document.documentElement.classList.contains('atras-dormido');
function moverIndicadorFiltro(animar) {
  if (_atrasDormido()) return;
  const cont = document.getElementById('dir-filtros'), ind = cont?.querySelector('.dir-filtros-ind');
  const b = cont?.querySelector('.dir-filtro[aria-selected="true"]');
  if (!ind || !b || !b.offsetWidth) return;
  if (!animar) ind.style.transition = 'none';
  ind.style.width = b.offsetWidth + 'px';
  ind.style.transform = `translateX(${b.offsetLeft}px)`;
  if (!animar) { void ind.offsetWidth; ind.style.transition = ''; }
}
function elegirFiltroDirectorio(f) {
  if (!DIR_FILTROS.some(([k]) => k === f)) return;
  dirFiltro = dirFiltro === f && f !== 'todos' ? 'todos' : f;   /* tocar de nuevo el mismo filtro lo saca */
  const cont = document.getElementById('dir-filtros');
  renderFiltrosDirectorio();
  cont?.querySelectorAll('.dir-filtro').forEach(b => b.setAttribute('aria-selected', String(b.dataset.filtro === dirFiltro)));
  moverIndicadorFiltro(true);
  aplicarFiltroDirectorio();
  animarFilasDirectorio();
}
/* Las filas visibles entran en cascada (al llegar al directorio o al cambiar de filtro, no al escribir en el buscador) */
let _dirAnimTimer = 0;
function animarFilasDirectorio() {
  const tbody = document.getElementById('tabla-directorio');
  if (!tbody || _menosMovimiento() || _atrasDormido()) return;   /* detrás de la bienvenida: anima Ingresar */
  tbody.classList.remove('dir-animar'); void tbody.offsetWidth;
  tbody.classList.add('dir-animar');
  clearTimeout(_dirAnimTimer); _dirAnimTimer = setTimeout(() => tbody.classList.remove('dir-animar'), 1400);
}

/* Buscador y filtro: NO reconstruyen la tabla. Solo muestran/ocultan las filas ya dibujadas (una vez por
   cuadro como máximo). Ignora tildes y mayúsculas y encuentra el CUIT con o sin guiones. */
function filtrarDirectorio() {
  if (_filtroRAF) return;
  _filtroRAF = requestAnimationFrame(aplicarFiltroDirectorio);
}
function aplicarFiltroDirectorio() {
  _filtroRAF = 0;
  const tbody = document.getElementById('tabla-directorio');
  if (!tbody) return;
  const bruto = (document.getElementById('buscador-clientes')?.value || '').trim();
  const q = sinAcentos(bruto);
  const qd = bruto.replace(/\D/g, '');
  const filtro = dirFiltro;
  const filas = tbody.rows;
  let visibles = 0, ultimo = null;
  for (let i = 0; i < filas.length; i++) {
    const tr = filas[i];
    const okFiltro = filtro === 'todos' || (' ' + (tr.dataset.f || '') + ' ').includes(' ' + filtro + ' ');
    const ok = okFiltro && (!q || (tr.dataset.q || '').includes(q) || (qd.length >= 3 && (tr.dataset.d || '').includes(qd)));
    if (tr.hidden === ok) tr.hidden = !ok;
    if (ok) { if (visibles < 16) tr.style.setProperty('--i', visibles); visibles++; ultimo = tr; }
  }
  if (_filaUlt && _filaUlt !== ultimo) _filaUlt.classList.remove('fila-ult');
  if (ultimo) ultimo.classList.add('fila-ult');
  _filaUlt = ultimo;
  const sinResultados = clientes.length > 0 && visibles === 0;
  const wrap = document.getElementById('directorio-tabla-wrap');
  const aviso = document.getElementById('directorio-sin-resultados');
  if (wrap && wrap.hidden !== sinResultados) wrap.hidden = sinResultados;
  if (aviso) {
    aviso.style.display = sinResultados ? 'block' : 'none';
    if (sinResultados) aviso.querySelector('p').textContent = bruto ? `No hay clientes que coincidan con "${bruto}".` : 'No hay clientes en este filtro.';
  }
}

/* Menús desplegables del encabezado (ARCA y "Más opciones") */
function cerrarMenus(excepto) {
  document.querySelectorAll('.menu-pop.abierto').forEach(m => {
    if (m === excepto) return;
    m.classList.remove('abierto');
    document.querySelector(`[data-menu="${m.id}"]`)?.setAttribute('aria-expanded', 'false');
    clearTimeout(m._t); m._t = setTimeout(() => { if (!m.classList.contains('abierto')) m.hidden = true; }, 180);
  });
}
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-menu]');
  if (b) {
    const m = document.getElementById(b.dataset.menu); if (!m) return;
    const abrir = !m.classList.contains('abierto');
    cerrarMenus(abrir ? m : null);
    if (abrir) {
      clearTimeout(m._t); m.hidden = false; void m.offsetWidth;
      m.classList.add('abierto'); b.setAttribute('aria-expanded', 'true');
    } else cerrarMenus();
    return;
  }
  if (e.target.closest?.('.menu-pop [role="menuitem"]') || !e.target.closest?.('.menu-pop')) cerrarMenus();
  const ord = e.target.closest?.('.dir-tabla [data-orden]'); if (ord) { cambiarOrdenDirectorio(ord.dataset.orden); return; }
  const fil = e.target.closest?.('#dir-filtros [data-filtro], #stats-inicio [data-filtro]'); if (fil) elegirFiltroDirectorio(fil.dataset.filtro);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.querySelector('.menu-pop.abierto')) { cerrarMenus(); return; }
  /* "/" lleva al buscador del directorio (como en la mayoría de los programas) */
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && document.getElementById('vista-inicio')?.classList.contains('activa')
      && !e.target.closest?.('input, textarea, select, [contenteditable="true"]') && !document.querySelector('.modal-overlay.modal-open')) {
    const q = document.getElementById('buscador-clientes'); if (q) { e.preventDefault(); q.focus(); q.select(); }
  }
  if (e.key === 'Escape' && e.target.id === 'buscador-clientes' && e.target.value) { e.target.value = ''; aplicarFiltroDirectorio(); }
});
window.addEventListener('resize', () => moverIndicadorFiltro(false), { passive: true });

/* ── CONFIRMACIÓN GENÉRICA (reemplaza confirm() nativo, que puede no dispararse en algunos entornos/vistas previas) ── */
let accionConfirmadaPendiente = null;
/* boton (opcional): { texto, icono } para acciones que no son borrar (ej. importar). */
function pedirConfirmacion(texto, accion, boton) {
  document.getElementById('confirmar-accion-texto').textContent = texto;
  const btn = document.getElementById('confirmar-accion-btn');
  btn.className = boton ? 'btn btn-primary' : 'btn btn-danger';
  btn.innerHTML = boton ? `<i class="ti ${boton.icono}"></i> ${boton.texto}` : '<i class="ti ti-trash"></i> Sí, eliminar';
  accionConfirmadaPendiente = accion;
  abrirModal('modal-confirmar-accion');
}
function ejecutarConfirmacionPendiente() {
  const accion = accionConfirmadaPendiente;
  cerrarModal('modal-confirmar-accion');
  accionConfirmadaPendiente = null;
  if (typeof accion === 'function') accion();
}

let idEliminarPendiente = null;
function confirmarEliminar(id, nombre) {
  idEliminarPendiente = id;
  document.getElementById('confirmar-eliminar-texto').innerHTML = `¿Eliminar a <strong>"${esc(nombre)}"</strong>? Esta acción no se puede deshacer.`;
  abrirModal('modal-confirmar-eliminar');
}
function ejecutarEliminarCliente() {
  if(!idEliminarPendiente) return;
  clientes = clientes.filter(c=>c.id!==idEliminarPendiente);
  guardarClientes();
  cerrarModal('modal-confirmar-eliminar');
  idEliminarPendiente = null;
  renderDirectorio();
  mostrarToast('Cliente eliminado.', 'success');
}

/* ── PAUSA DE CLIENTE POR FALTA DE PAGO ── */
let idPausarPendiente = null;
function togglePausaCliente(id) {
  const c=getCliente(id); if(!c) return;
  if(!c.pausado) c.pausado={activo:false, motivo:'', fecha:''};
  if(c.pausado.activo){
    c.pausado={activo:false, motivo:'', fecha:''};
    guardarClientes();
    mostrarToast('Cliente reanudado.', 'success');
    renderDirectorio();
    if(clienteActualId===id) renderClienteActual();
  } else {
    idPausarPendiente = id;
    document.getElementById('pausar-cliente-texto').innerHTML = `Vas a pausar a <strong>"${esc(c.ficha?.razonSocial||'este cliente')}"</strong> por falta de pago. Mientras esté pausado no se van a poder editar sus datos.`;
    document.getElementById('form-pausar-cliente').reset();
    abrirModal('modal-pausar-cliente');
  }
}
function confirmarPausarCliente(e) {
  e.preventDefault();
  if(!idPausarPendiente) return false;
  const c=getCliente(idPausarPendiente); if(!c) return false;
  const form=document.getElementById('form-pausar-cliente');
  c.pausado={activo:true, motivo:form.motivo.value.trim(), fecha:new Date().toISOString().slice(0,10)};
  if(!guardarClientes()) return false;
  cerrarModal('modal-pausar-cliente');
  mostrarToast('Cliente pausado.', 'danger');
  renderDirectorio();
  if(clienteActualId===idPausarPendiente) renderClienteActual();
  idPausarPendiente = null;
  return false;
}
function bloqueadoPorPausa(accion) {
  if (modoCliente) { mostrarToast(`Esto es solo para ver: los cambios los carga ${compVista?.datos?.estudio || 'tu contador'}.`, 'info'); return true; }
  const c=getCliente(clienteActualId);
  if(c && c.pausado?.activo){
    mostrarToast(`Este cliente está pausado por falta de pago. Reanudalo para poder ${accion||'modificar sus datos'}.`, 'danger');
    return true;
  }
  return false;
}

/* ── VISTA: DASHBOARD ── */
function abrirDashboard(id) {
  cancelarImportacionFacturas();
  clienteActualId = id;
  document.getElementById('vista-inicio').classList.remove('activa');
  document.getElementById('vista-dashboard').classList.add('activa');
  document.getElementById('header-cliente-zone').style.display = 'flex';
  activarTab('tab-dashboard', true);   // true: el render lo hace renderClienteActual (evita dibujar dos veces)
  renderClienteActual();
}

/* ── LENTE DESLIZANTE DE LAS PESTAÑAS ──
   Mueve .tab-indicator debajo de la pestaña activa. Si algo falla (o no hay JS),
   el CSS pinta la pestaña activa sola. */
/* Se mide en el cuadro siguiente, cuando el navegador ya acomodó la página por su cuenta: medir apenas
   se dibuja la pestaña nueva lo obligaba a recalcular todo el diseño una vez más en cada clic. */
let _indicadorPend = null;
function posicionarIndicadorTabs(centrar) {
  if (_indicadorPend) { _indicadorPend.centrar ||= centrar; return; }
  _indicadorPend = { centrar };
  requestAnimationFrame(() => { const c = _indicadorPend.centrar; _indicadorPend = null; _posicionarIndicadorTabsYa(c); });
}
function _posicionarIndicadorTabsYa(centrar) {
  if (_atrasDormido()) return;
  const nav = document.querySelector('nav.tabs');
  if (!nav || !nav.offsetWidth) return;
  const ind = nav.querySelector('.tab-indicator');
  const act = nav.querySelector('.tab.active');
  if (!ind) return;
  if (!act) { nav.classList.remove('has-indicator'); return; }   /* abierta una herramienta de la fila secundaria */
  const primera = !nav.classList.contains('has-indicator');
  if (primera) ind.style.transition = 'none';
  ind.style.width = act.offsetWidth + 'px';
  ind.style.transform = 'translateX(' + act.offsetLeft + 'px)';
  if (primera) { void ind.offsetWidth; ind.style.transition = ''; nav.classList.add('has-indicator'); }
  actualizarFadeTabs();
  if (centrar && nav.scrollWidth > nav.clientWidth) {
    nav.scrollTo({ left: act.offsetLeft - (nav.clientWidth - act.offsetWidth) / 2, behavior: 'smooth' });
  }
}
function actualizarFadeTabs() {
  const nav = document.querySelector('nav.tabs');
  if (!nav) return;
  const max = nav.scrollWidth - nav.clientWidth;
  nav.classList.toggle('fade-r', max > 2 && nav.scrollLeft < max - 2);
  nav.classList.toggle('fade-l', nav.scrollLeft > 2);
}
(function initIndicadorTabs(){
  const nav = document.querySelector('nav.tabs');
  if (!nav) return;
  nav.addEventListener('scroll', actualizarFadeTabs, { passive: true });
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(()=>posicionarIndicadorTabs(false));
    ro.observe(nav);
    nav.querySelectorAll('.tab').forEach(t=>ro.observe(t));
  }
  window.addEventListener('resize', ()=>posicionarIndicadorTabs(false));
  /* document.fonts.ready obliga a calcular los estilos de toda la página en el momento: se pide recién
     cuando la pantalla ya se dibujó (antes frenaba ~0,35 s el arranque en un celular) */
  if (document.fonts) addEventListener('load', () => setTimeout(() => document.fonts.ready?.then(() => posicionarIndicadorTabs(false)), 0), { once: true });
})();

/* ── AVATARES: cada cliente toma un matiz propio y estable ── */
const HUES_AVATAR = [214, 232, 258, 280, 312, 340, 166, 186];
function hueCliente(clave) {
  const s = String(clave || '');
  let x = 0;
  for (let k = 0; k < s.length; k++) x = (x * 31 + s.charCodeAt(k)) >>> 0;
  return HUES_AVATAR[x % HUES_AVATAR.length];
}
function inicialesDe(razonSocial) {
  let ini = 'CL';
  if (razonSocial) {
    const partes = razonSocial.split(',');
    if (partes.length >= 2 && partes[0].trim() && partes[1].trim()) ini = partes[0].trim()[0] + partes[1].trim()[0];
    else { const pal = razonSocial.trim().split(/\s+/); ini = (pal[0] ? pal[0][0] : '') + (pal[1] ? pal[1][0] : ''); }
    ini = (ini || 'CL').toUpperCase();
  }
  return ini;
}
function escIni(t) { return String(t).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }

function activarTab(id, sinRender) {
  tabActivaId = id;
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t=>{ t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
  document.getElementById(id)?.classList.add('active');
  const btn = document.querySelector(`.tab[data-tab="${id}"]`);
  if(btn){ btn.classList.add('active'); btn.setAttribute('aria-selected','true'); }
  /* herramientas de análisis: se marcan en su propia fila (la barra principal queda sin selección) */
  document.querySelectorAll('.mas-item').forEach(m=>{ const on = m.dataset.tab===id; m.classList.toggle('active', on); m.setAttribute('aria-selected', String(on)); });
  if (!sinRender) renderTabPendiente(id);
  posicionarIndicadorTabs(true);
  // re-renderizar tab IPC cuando se abre
  if(id==='tab-ipc') { renderTablaIPC(); actualizarIPCVivo(false); }
}

/* ── RENDER POR PESTAÑA ──
   Cada función de render escribe únicamente dentro de su pestaña, así que al abrir o actualizar
   un cliente se dibuja SOLO la pestaña visible; las demás quedan "pendientes" y se dibujan la
   primera vez que se entra a ellas (antes se dibujaban las 11 en cada apertura y cada guardado). */
const RENDER_POR_TAB = {
  'tab-dashboard':    (c,k)=>{ renderKPIs(c,k); renderAlertas(c,k); renderSemaforoDashboard(c,k); renderVencimientosDash(c); },
  'tab-asesor':       (c,k)=>renderAsesor(c,k),
  'tab-ficha':        (c,k)=>{ renderFicha(c,k); renderPlanArca(c); renderFaltantes(c); },
  'tab-deudas':       (c,k)=>{ renderVencimientosDeudas(c); renderResumenDeuda(c,k); },
  'tab-ingresos':     (c)=>{ renderChartMensual(c); renderTabla12Meses(c); },
  'tab-gastos-arca':  (c)=>renderTablaARCA(c),
  'tab-iibb':         (c)=>renderTablaIIBB(c),
  'tab-cc-mono':      (c)=>{ generarCuotasAutomaticas(); renderCuotaAuto(c); renderPagoMes(c); renderCuentaCorrienteMono(c); },
  'tab-gastos-fijos': (c)=>renderTablaGastosFijos(c),
  'tab-resultados':   (c,k)=>renderEstadoResultados(c,k),
  'tab-recateg':      (c,k)=>{ renderProyeccionRecat(c); renderAlertaRecateg(c,k); renderSemaforoRecateg(c,k); renderTablaTopes(c); },
};
let tabsPendientes = new Set(Object.keys(RENDER_POR_TAB));
let tabActivaId = 'tab-dashboard';
function renderTabPendiente(id) {
  if (!tabsPendientes.has(id)) return;
  const c = clienteActualId ? getCliente(clienteActualId) : null;
  if (!c) return;
  tabsPendientes.delete(id);
  RENDER_POR_TAB[id](c, calcularKPIs(c));
}

function renderClienteActual() {
  if (!clienteActualId) return;
  const c = getCliente(clienteActualId);
  if (!c) { mostrarInicio(); return; }
  document.getElementById('header-cliente-nombre').textContent = c.ficha?.razonSocial || 'Cliente';
  renderCabeceraCliente(c);
  tabsPendientes = new Set(Object.keys(RENDER_POR_TAB));   // los datos pueden haber cambiado: todo queda por redibujar
  renderTabPendiente(tabActivaId);
  renderNotificaciones();
  renderBannersCliente(c);
}
/* Encabezado del cliente: quién es, su situación en una línea y las acciones de siempre */
function renderCabeceraCliente(c) {
  const av = document.getElementById('cli-head-avatar'); if (!av) return;
  const n = c.ficha?.razonSocial || 'Sin nombre';
  av.style.setProperty('--h', hueCliente(c.id || n));
  av.textContent = inicialesDe(c.ficha?.razonSocial);
  document.getElementById('cli-head-nombre').textContent = n;
  const D = datosDirectorio(c), s = sem(D.pct);
  const estado = D.pausado ? '<span class="de de-pausa">Pausado</span>' : D.r.mora ? '<span class="de de-mora">En mora</span>' : '<span class="de de-ok">Al día</span>';
  setHTML(document.getElementById('cli-head-meta'), `${estado}
    <span class="cli-head-sep"></span><span>${esc(c.ficha?.cuit || 'Sin CUIT')}</span>
    <span class="cli-head-sep"></span><span>Categoría <b>${esc(c.parametros?.categoria || '—')}</b></span>
    <span class="cli-head-sep"></span><span>${c.parametros?.tipoActividad === 'bienes' ? 'Bienes' : 'Servicios'}</span>
    ${c.compartir?.codigo && !modoCliente ? '<span class="cli-head-sep"></span><span class="cli-head-comp" title="El cliente ve su seguimiento en el celular (⋯ → Compartir con el cliente)"><i class="ti ti-share"></i> Compartido</span>' : ''}
    <span class="cli-head-sep"></span><span class="cli-head-tope t-${s.clase}" title="${esc(D.r.peor ? `${D.r.peor.label}: ${D.pct}% del tope de la categoría ${c.parametros?.categoria}` : '')}"><span class="dt-barra"><span class="dt-rel" style="--p:${Math.min(D.pct, 100)}"></span></span>${D.pct}% del tope</span>`);
  setHTML(document.getElementById('cli-head-pausa'), D.pausado
    ? '<i class="ti ti-player-play"></i><span><strong>Reanudar cliente</strong><small>Vuelve a quedar activo</small></span>'
    : '<i class="ti ti-player-pause"></i><span><strong>Pausar por falta de pago</strong><small>No se puede editar mientras esté pausado</small></span>');
}
function renderBannersCliente(c) {
  const bp=document.getElementById('banner-pausado');
  const bd=document.getElementById('banner-demo');
  if(bp){
    if(c.pausado?.activo){
      bp.style.display='block';
      bp.innerHTML=`<div class="alert alert-danger" style="margin-bottom:18px">
        <i class="ti ti-player-pause"></i>
        <div><strong>Cliente pausado</strong> por falta de pago${c.pausado.fecha?' desde el '+fFecha(c.pausado.fecha):''}.${c.pausado.motivo?' Motivo: "'+c.pausado.motivo+'".':''} No se pueden editar sus datos hasta reanudarlo.
          <button type="button" class="btn btn-primary btn-sm" style="margin-left:10px" onclick="togglePausaCliente('${c.id}')"><i class="ti ti-player-play"></i> Reanudar ahora</button>
        </div>
      </div>`;
    } else { bp.style.display='none'; bp.innerHTML=''; }
  }
  if(bd){
    if(c.esEjemplo){
      bd.style.display='block';
      bd.innerHTML=`<div class="alert alert-accent" style="margin-bottom:18px">
        <i class="ti ti-flask"></i>
        <div><strong>Este es un cliente de ejemplo/demostración</strong> precargado para que veas cómo funciona la aplicación. Podés editarlo, pausarlo o eliminarlo cuando quieras — no representa a una persona real.</div>
      </div>`;
    } else { bd.style.display='none'; bd.innerHTML=''; }
  }
}

/* ── KPIs ── */
function renderKPIs(c, kpis) {
  const tope = getTope(c.parametros.categoria);
  document.getElementById('kpi-ingresos12').textContent = $m(kpis.ing12);
  /* se muestra el período exacto: es una ventana móvil, distinta del período que evalúa ARCA */
  const p12 = getUltimos12();
  document.getElementById('kpi-ingresos12-sub').textContent = `${p12[0].label} a ${p12[11].label} · tope cat. ${c.parametros.categoria}: ${$m(tope[1])}`;
  const Rk = recatProxima();
  document.getElementById('kpi-ingresos12-tip').textContent = `Suma de lo facturado de ${_asPeriodoLabel(p12[0].key)} a ${_asPeriodoLabel(p12[11].key)} (últimos 12 meses, contando el mes en curso). Se corre todos los meses. No es el número que usa ARCA: para la recategorización de ${Rk.nombre} cuenta lo facturado de ${Rk.periodoTxt}. Eso está en la pestaña Recategorización.`;
  document.getElementById('kpi-categoria').textContent = c.parametros.categoria;
  document.getElementById('kpi-categoria-sub').textContent = `Cuota mensual: ${$m(getCuota(c))}`;
  const elD = document.getElementById('kpi-deuda');
  elD.textContent = $m(kpis.deuda);
  elD.style.color = kpis.deuda>0 ? 'var(--warning)' : 'var(--success)';
  document.getElementById('kpi-deuda-sub').textContent = kpis.impagosCount>0 ? `${kpis.impagosCount} obligación(es) impaga(s)` : 'Sin deuda registrada';
  const elR = document.getElementById('kpi-resultado');
  elR.textContent = (kpis.resMes>=0?'+':'') + $m(kpis.resMes);
  elR.style.color = kpis.resMes>=0 ? 'var(--success)' : 'var(--danger)';
  document.getElementById('kpi-resultado-sub').textContent = `Resultado de ${kpis.mesActualLabel}`;
  document.getElementById('kpi-facturado').textContent = $m(kpis.ingAnio);
  document.getElementById('kpi-facturado-sub').textContent = `Año ${new Date().getFullYear()}`;
  document.getElementById('kpi-obrasocial').textContent = c.ficha?.obraSocial || '—';
  document.getElementById('kpi-obrasocial').title = c.ficha?.obraSocial || '';
}

/* ── ALERTAS ── */
function renderAlertas(c, kpis) {
  const cont = document.getElementById('alertas-dashboard');
  const bloques = [];
  renderTrabajoCliente(c, kpis);
  if (modoCliente) {   /* el cliente ve el estado, no el diagnóstico: las recomendaciones se las da su contador */
    if (kpis.impagosCount > 0) bloques.push(`<div class="alert alert-danger"><i class="ti ti-alert-triangle"></i><div><strong>${kpis.impagosCount} obligación(es) vencida(s) o pendiente(s)</strong>, por un total de ${$m(kpis.deuda)}. El detalle está en la pestaña "Deudas".</div></div>`);
    const D = datosDirectorio(c);
    if (D.pct >= 85) bloques.push(`<div class="alert alert-warning"><i class="ti ti-gauge"></i><div><strong>Tu facturación está al ${D.pct}% del tope de la categoría ${esc(c.parametros.categoria)}.</strong> ${compVista?.datos?.estudio ? esc(compVista.datos.estudio) + ' lo está' : 'Tu contador lo está'} siguiendo de cerca.</div></div>`);
    const d = diasHasta(c.parametros.proximaRecategorizacion);
    if (d !== null && d >= 0 && d <= 30) bloques.push(`<div class="alert alert-warning"><i class="ti ti-calendar-due"></i><div><strong>Recategorización el ${fFecha(c.parametros.proximaRecategorizacion)}</strong>: la prepara ${compVista?.datos?.estudio ? esc(compVista.datos.estudio) : 'tu contador'}.</div></div>`);
    if (!bloques.length) bloques.push(`<div class="alert alert-success"><i class="ti ti-circle-check"></i><div><strong>Todo en orden:</strong> sin deudas pendientes y dentro de los topes de tu categoría.</div></div>`);
    cont.innerHTML = bloques.join('');
    return;
  }
  if (kpis.impagosCount>0)
    bloques.push(`<div class="alert alert-danger"><i class="ti ti-alert-triangle"></i><div><strong>${kpis.impagosCount} obligación(es) vencida(s) o pendiente(s)</strong>, por un total de ${$m(kpis.deuda)}. Revisá la solapa "Deudas".</div></div>`);
  const metricas = construirMetricas(c, kpis);
  let peor=null;
  metricas.forEach(m=>{ const p=m.tope>0?Math.round((m.valor/m.tope)*100):0; if(!peor||p>peor.pct) peor={label:m.label,pct:p}; });
  if(peor?.pct>=85) bloques.push(`<div class="alert alert-danger"><i class="ti ti-alert-triangle"></i><div><strong>${peor.label} al ${peor.pct}% del tope vigente</strong> de la categoría ${c.parametros.categoria}. Lo que define la próxima recategorización es la proyección con los topes nuevos.</div></div>`);
  else if(peor?.pct>=60) bloques.push(`<div class="alert alert-warning"><i class="ti ti-alert-triangle"></i><div><strong>${peor.label} al ${peor.pct}% del tope vigente</strong>. Monitorear de cara a la próxima recategorización.</div></div>`);
  const d = diasHasta(c.parametros.proximaRecategorizacion);
  if(d!==null && d>=0 && d<=30) bloques.push(`<div class="alert alert-warning"><i class="ti ti-calendar-due"></i><div><strong>Recategorización en ${d} día(s)</strong> (${fFecha(c.parametros.proximaRecategorizacion)}). Revisá los parámetros.</div></div>`);
  /* proyección a la próxima recategorización con topes ajustados por inflación (detalle en la pestaña Recategorización) */
  const P = recatProyectar(c);
  if (P.conDato >= 2 || P.real > 0) {
    const ir = `<button type="button" class="link-edit" onclick="activarTab('tab-recateg')">Ver detalle →</button>`;
    if (P.estado === 'sube' || P.estado === 'excluye') bloques.push(`<div class="alert alert-danger"><i class="ti ti-arrow-big-up-lines"></i><div><strong>En la recategorización de ${P.R.nombre} ${P.catTip.cat ? `pasa a la categoría ${P.catTip.cat}` : 'supera el tope máximo del régimen'}</strong>, según lo que viene facturando y los topes actualizados por inflación. ${ir}</div></div>`);
    else if (P.estado === 'justo') bloques.push(`<div class="alert alert-warning"><i class="ti ti-alert-triangle"></i><div><strong>En ${P.R.nombre} sigue en la ${P.cat}, pero queda justo</strong> (${Math.round(P.pctTip * 100)}% del tope nuevo). ${ir}</div></div>`);
    else if (P.estado === 'baja') bloques.push(`<div class="alert alert-success"><i class="ti ti-arrow-big-down-lines"></i><div><strong>En ${P.R.nombre} puede bajar a la categoría ${P.catTip.cat}</strong> y pagar menos. ${ir}</div></div>`);
  }
  if(!bloques.length) bloques.push(`<div class="alert alert-success"><i class="ti ti-circle-check"></i><div>Todos los parámetros dentro de límites normales. Sin vencimientos impagos.</div></div>`);
  cont.innerHTML = bloques.join('');
}

/* ── LO QUE HACE TU CONTADOR (solo en el celular del cliente) ──
   Un pantallazo del seguimiento que se le hace, armado con sus propios datos, y la invitación a consultar. */
function compWhatsAppLink(num, texto) {
  let d = String(num || '').replace(/\D/g, '').replace(/^0+/, '');
  if (d.length < 8) return '';
  if (!d.startsWith('54')) d = '549' + d;
  return 'https://wa.me/' + d + '?text=' + encodeURIComponent(texto || '');
}
function renderTrabajoCliente(c, kpis) {
  const cont = document.getElementById('cliente-trabajo');
  if (!cont) return;
  if (!modoCliente) { if (cont.innerHTML) cont.innerHTML = ''; return; }
  const est = compVista?.datos?.estudio || '', wa = compVista?.datos?.whatsapp || '';
  const meses = getUltimos12().filter(p => { const m = c.ingresosGastos?.[p.key]; return m && (Number(m.ingresos) || Number(m.gastos) || Number(m.comprobantes)); });
  const ultimo = meses.length ? meses[meses.length - 1].label : '';
  const venc = c.vencimientos || [], pagadas = venc.filter(v => v.pagada).length;
  const D = datosDirectorio(c);
  const items = [];
  if (meses.length) items.push(['ti-receipt', `<strong>Facturación controlada mes a mes</strong>: ${meses.length} de los últimos 12 meses revisados${ultimo ? ` (último: ${esc(ultimo)})` : ''}.`]);
  items.push(['ti-gauge', `<strong>Tope de la categoría ${esc(c.parametros.categoria)} vigilado</strong>: vas en el ${D.pct}% de lo permitido.`]);
  if (venc.length) items.push(['ti-calendar-check', `<strong>${venc.length} vencimientos en seguimiento</strong>${pagadas ? `, ${pagadas} con el pago registrado` : ''}.`]);
  if ((c.iibbCalculos || []).length) items.push(['ti-building-community', `<strong>Ingresos Brutos al día</strong>: ${c.iibbCalculos.length} período${c.iibbCalculos.length === 1 ? '' : 's'} calculado${c.iibbCalculos.length === 1 ? '' : 's'}.`]);
  if (c.arcaActualizado) items.push(['ti-shield-check', `<strong>Datos verificados con ARCA</strong> el ${esc(fFecha(String(c.arcaActualizado).slice(0, 10)))}.`]);
  items.push(['ti-calendar-event', `<strong>Próxima recategorización</strong>: la analiza ${est ? esc(est) : 'tu contador'} con tus números.`]);
  const link = compWhatsAppLink(wa, `Hola! Soy ${c.ficha?.razonSocial || ''}. Tengo una consulta sobre mi Monotributo.`);
  setHTML(cont, `<div class="card trabajo-card">
      <div class="card-title"><i class="ti ti-briefcase"></i> Lo que hace ${est ? esc(est) : 'tu contador'} por vos</div>
      <ul class="trabajo-lista">${items.map(([i, t]) => `<li><i class="ti ${i}"></i><span>${t}</span></li>`).join('')}</ul>
    </div>
    <div class="consulta-card">
      <i class="ti ti-message-circle-question"></i>
      <div><strong>¿Te conviene cambiar de categoría? ¿Podés pagar menos?</strong><span>Las recomendaciones para tu caso te las da ${est ? esc(est) : 'tu contador'}, con todos tus números a la vista.</span></div>
      ${link ? `<a class="btn btn-whatsapp btn-sm" href="${esc(link)}" target="_blank" rel="noopener"><i class="ti ti-brand-whatsapp"></i> Consultar por WhatsApp</a>` : ''}
    </div>`);
}

/* ── SEMÁFORO DASHBOARD ── */
function renderSemaforoDashboard(c, kpis) {
  const cont = document.getElementById('semaforo-dashboard');
  document.getElementById('cat-dashboard-titulo').textContent = c.parametros.categoria;
  cont.innerHTML = construirSemaforoHTML(c, kpis);
}

function construirSemaforoHTML(c, kpis) {
  const metricas = construirMetricas(c, kpis);
  const iconos = ['ti-cash','ti-ruler','ti-home-dollar','ti-bolt'];
  const cards = metricas.map((m,i)=>{
    const pct = m.tope>0 ? Math.round((m.valor/m.tope)*100) : 0;
    const s = sem(pct);
    return `<div class="sem-card ${s.clase}">
      <i class="ti ${iconos[i]} sem-icon" style="color:${s.color};opacity:.5"></i>
      <div class="sem-label">${m.label}<span class="info-tip" tabindex="0"><span class="tip-bubble">${tooltipMetrica(m,pct)}</span></span></div>
      <div class="sem-val" style="color:${s.color}">${m.formato(m.valor)}</div>
      <div class="sem-tope">Tope: ${m.formato(m.tope)}</div>
      <div style="margin-top:6px">
        <div class="progress-track" style="height:7px">
          <div class="progress-fill ${s.fill}" style="width:${Math.min(pct,100)}%"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;margin-top:4px">
          <span style="color:${s.color};font-weight:700">${semTag(s)}</span>
          <span style="color:var(--text-muted)">${pct}%</span>
        </div>
      </div>
    </div>`;
  }).join('');
  return `<div class="semaforo-grid">${cards}</div>`;
}

/* ── SEMÁFORO RECATEG ── */
function renderAlertaRecateg(c, kpis) {
  const cont = document.getElementById('alerta-recateg');
  const metricas = construirMetricas(c, kpis);
  let peor=null;
  metricas.forEach(m=>{ const p=m.tope>0?Math.round((m.valor/m.tope)*100):0; if(!peor||p>peor.pct) peor={label:m.label,pct:p}; });
  if(peor?.pct>=60){
    const critico = peor.pct>=85;
    /* estado de HOY contra el tope vigente: informativo (amarillo), la decisión la da la proyección de arriba */
    cont.innerHTML = `<div class="alert alert-warning"><i class="ti ti-traffic-lights"></i><div><strong>Hoy: ${peor.label} al ${peor.pct}% del tope vigente.</strong> ${critico?'A mitad de semestre no obliga a nada: lo que define la categoría es la proyección de arriba.':'Monitorear.'}</div></div>`;
  } else {
    cont.innerHTML = `<div class="alert alert-success"><i class="ti ti-circle-check"></i><div>Todos los parámetros dentro de límites normales para la categoría ${c.parametros.categoria}.</div></div>`;
  }
}

function renderSemaforoRecateg(c, kpis) {
  document.getElementById('cat-recateg-titulo').textContent = c.parametros.categoria;
  document.getElementById('semaforo-recateg').innerHTML = construirSemaforoHTML(c, kpis);
  const metricas = construirMetricas(c, kpis);
  const html = metricas.map(m=>{
    const pct = m.tope>0 ? Math.round((m.valor/m.tope)*100) : 0;
    const s = sem(pct);
    return `<div class="progress-group">
      <div class="progress-meta">
        <span class="progress-label">${m.label}<span class="info-tip" tabindex="0"><span class="tip-bubble">${tooltipMetrica(m,pct)}</span></span></span>
        <span class="progress-pct" style="color:${s.color}">${pct}%</span>
      </div>
      <div class="progress-track"><div class="progress-fill ${s.fill}" style="width:${Math.min(pct,100)}%"></div></div>
      <div class="progress-detail">${m.formato(m.valor)} de ${m.formato(m.tope)} — ${semTag(s)}</div>
    </div>`;
  }).join('');
  document.getElementById('progresos-recateg').innerHTML = html;
}

/* ══ PRÓXIMA RECATEGORIZACIÓN: PROYECCIÓN CON TOPES AJUSTADOS POR INFLACIÓN ══
   Cómo funciona en la realidad (Ley 27.743, Dto. 661/2024, RG ARCA 4309): dos
   veces por año ARCA actualiza topes y cuotas con la inflación del INDEC
   acumulada en el semestre anterior, y la recategorización se hace contra esos
   topes NUEVOS:
   - febrero: se compara lo facturado de enero a diciembre; topes ajustados por la inflación de julio a diciembre.
   - agosto:  se compara lo facturado de julio a junio;     topes ajustados por la inflación de enero a junio.
   Verificado con datos reales: la inflación del INDEC que baja la app reproduce
   los ajustes de ARCA (febrero 2026: 14,3%; agosto 2026: 16,8%).
   Qué es real y qué es estimado:
   - meses ya cerrados: la facturación cargada (real);
   - meses que faltan hasta el cierre: el ritmo del propio cliente (estimado);
   - inflación ya publicada: la del INDEC (real); la que falta publicar: el
     promedio de los últimos 3 meses publicados (estimado).
   Superficie y energía no se actualizan por inflación; los alquileres sí. */
const _MESES_LARGOS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function _mesKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
function _mesNombre(key) { const [a, m] = String(key).split('-'); return _MESES_LARGOS[+m - 1] + ' ' + a; }
function _rangoMeses(ini, n) { return Array.from({ length: n }, (_, i) => _mesKey(new Date(ini.getFullYear(), ini.getMonth() + i, 1))); }
function _pctTxt(x, dec = 1) { return (Math.round(x * 100 * 10 ** dec) / 10 ** dec).toLocaleString('es-AR') + '%'; }

function recatProxima() {
  const hoy = hoyMedianoche(), y = hoy.getFullYear();
  const r = [{ f: new Date(y, 1, 5), feb: true, a: y }, { f: new Date(y, 7, 5), feb: false, a: y }, { f: new Date(y + 1, 1, 5), feb: true, a: y + 1 }]
    .find(x => x.f >= hoy);
  const finFact = r.feb ? new Date(r.a - 1, 11, 1) : new Date(r.a, 5, 1);
  const iniFact = new Date(finFact.getFullYear(), finFact.getMonth() - 11, 1);
  const iniInfl = r.feb ? new Date(r.a - 1, 6, 1) : new Date(r.a, 0, 1);
  const mesesFact = _rangoMeses(iniFact, 12), mesesInfl = _rangoMeses(iniInfl, 6);
  return {
    nombre: (r.feb ? 'febrero ' : 'agosto ') + r.a, feb: r.feb, anio: r.a, limite: `5 de ${r.feb ? 'febrero' : 'agosto'} de ${r.a}`,
    mesesFact, mesesInfl,
    periodoTxt: `${_mesNombre(mesesFact[0])} a ${_mesNombre(mesesFact[11])}`,
    inflTxt: `${_MESES_LARGOS[iniInfl.getMonth()]} a ${_MESES_LARGOS[iniInfl.getMonth() + 5]} de ${iniInfl.getFullYear()}`,
    mesSiguienteCierre: _mesKey(new Date(finFact.getFullYear(), finFact.getMonth() + 1, 1)),
  };
}
/* Inflación acumulada de una lista de meses: la publicada es real, la que falta se estima. */
function recatInflacion(meses) {
  const v = leerIPCVivoCache()?.variaciones || [];
  const mapa = {}; v.forEach(x => { mapa[x.mes] = x.valor; });
  const ult = v.slice(-3).map(x => x.valor);
  const estMensual = ult.length ? ult.reduce((s, x) => s + x, 0) / ult.length : 0.02;
  let factor = 1, reales = 0;
  const detalle = meses.map(k => {
    const real = mapa[k] !== undefined;
    const val = real ? mapa[k] : estMensual;
    if (real) reales++;
    factor *= 1 + val;
    return { k, val, real };
  });
  return { factor, pct: factor - 1, reales, estimados: meses.length - reales, estMensual, sinDatos: !v.length, detalle };
}
/* Categoría que corresponde a un nivel de ingresos con los topes multiplicados por `factor`
   (ingresos y alquileres se ajustan; superficie y energía no). */
function recatCategoriaPara(c, ingresos, factor) {
  const p = c.parametros;
  const sup = Number(p.superficieAfectada) || 0, ene = Number(p.energiaConsumida) || 0, alq = Number(p.alquileresDevengados) || 0;
  const t = TOPES_MONOTRIBUTO.find(t => ingresos <= t[1] * factor && sup <= t[2] && ene <= t[3] && alq <= t[4] * factor);
  if (t) return { cat: t[0], idx: TOPES_MONOTRIBUTO.indexOf(t), tope: t[1] * factor };
  return { cat: null, idx: TOPES_MONOTRIBUTO.length, tope: TOPES_MONOTRIBUTO[TOPES_MONOTRIBUTO.length - 1][1] * factor };
}
function recatProyectar(c) {
  const R = recatProxima();
  const inf = recatInflacion(R.mesesInfl);
  const f = inf.factor;
  const hoy = hoyMedianoche();
  const mesAct = _mesKey(hoy);
  const esBienes = c.parametros.tipoActividad === 'bienes';
  const cuotaDe = letra => { const t = getTope(letra); return esBienes ? t[6] : t[5]; };
  const cargado = k => !!(c.ingresosGastos && c.ingresosGastos[k]);
  const ing = k => Number(getDatosMes(c, k).ingresos) || 0;
  const inicio = String(c.ficha?.inicioActividad || '').slice(0, 7);

  /* ritmos: últimos meses cerrados con facturación cargada */
  const cerrados = Array.from({ length: 24 }, (_, i) => _mesKey(new Date(hoy.getFullYear(), hoy.getMonth() - 1 - i, 1)));   // más reciente primero
  const conDato = cerrados.slice(0, 12).filter(cargado).map(ing);
  const tipico = _asMediana(conDato.slice(0, 6));
  const reciente = _asPromedio(conDato.slice(0, 3));

  /* período que evalúa ARCA: real (cerrado) + estimado (lo que falta) */
  let real = 0; const faltantes = [], restantes = [];
  R.mesesFact.forEach(k => {
    if (k < mesAct) {
      real += ing(k);
      if (!cargado(k) && !(inicio && k < inicio)) faltantes.push(k);
    } else restantes.push(k);
  });
  const estimar = ritmo => restantes.reduce((s, k) => s + Math.max(ing(k), ritmo), 0);
  const totalTip = real + estimar(tipico), totalRec = real + estimar(reciente);

  const cat = c.parametros.categoria;
  const idxAct = TOPES_MONOTRIBUTO.findIndex(t => t[0] === cat);
  const catTip = recatCategoriaPara(c, totalTip, f);
  const catRec = recatCategoriaPara(c, totalRec, f);
  const topeActProy = getTope(cat)[1] * f;
  const pctTip = totalTip / catTip.tope, pctRec = totalRec / catRec.tope;
  const pctEnActual = totalTip / topeActProy;

  let estado;
  if (!catTip.cat) estado = 'excluye';
  else if (catTip.idx > idxAct) estado = 'sube';
  else if (catTip.idx < idxAct) estado = 'baja';
  else if (catRec.idx > idxAct || pctTip >= 0.9) estado = 'justo';
  else estado = 'sigue';

  /* cuánto puede facturar por mes hasta el cierre (sin superar el tope nuevo de su categoría) */
  const nRest = restantes.length;
  const puedeMes = nRest ? (topeActProy - real) / nRest : null;
  const inferior = idxAct > 0 ? TOPES_MONOTRIBUTO[idxAct - 1] : null;
  const paraBajarMes = inferior && nRest ? (inferior[1] * f - real) / nRest : null;

  /* crecimiento real: últimos 12 meses cerrados contra los 12 anteriores, descontando la inflación */
  const ult12 = cerrados.slice(0, 12), ant12 = cerrados.slice(12, 24);
  let crec = null;
  if (ult12.filter(cargado).length >= 9 && ant12.filter(cargado).length >= 9) {
    const s1 = ult12.reduce((s, k) => s + ing(k), 0), s0 = ant12.reduce((s, k) => s + ing(k), 0);
    const infl12 = recatInflacion(ult12.slice().reverse());
    if (s0 > 0 && infl12.reales >= 10) crec = { nominal: s1 / s0 - 1, inflacion: infl12.pct, real: (s1 / s0) / infl12.factor - 1 };
  }

  return { R, inf, f, cat, idxAct, esBienes, cuotaDe, tipico, reciente, conDato: conDato.length, real, faltantes, restantes, nRest,
    totalTip, totalRec, catTip, catRec, pctTip, pctRec, pctEnActual, topeActProy, estado, puedeMes, inferior, paraBajarMes, crec,
    cuotaHoy: cuotaDe(cat), cuotaProy: letra => cuotaDe(letra) * f };
}

/* ── Tarjeta en la pestaña Recategorización ── */
let _recatUltima = null;
function _tip(texto) { return `<span class="info-tip" tabindex="0"><span class="tip-bubble">${texto}</span></span>`; }
function renderProyeccionRecat(c) {
  const cont = document.getElementById('proy-recat');
  if (!cont) return;
  if (!leerIPCVivoCache()) actualizarIPCVivo(false).then(() => { if (clienteActualId === c.id) renderProyeccionRecat(c); });
  const P = recatProyectar(c);
  _recatUltima = { c, P };
  const R = P.R, n = esc(c.ficha?.razonSocial || 'el cliente');
  const conf = P.nRest ? `${12 - P.nRest} ${12 - P.nRest === 1 ? 'mes real' : 'meses reales'} + ${P.nRest} ${P.nRest === 1 ? 'estimado' : 'estimados'}` : '12 meses reales';

  if (P.conDato < 2 && P.real === 0) {
    cont.innerHTML = `<div class="card-title"><i class="ti ti-calendar-event"></i> Próxima recategorización · ${R.nombre}</div>
      <div class="alert alert-accent"><i class="ti ti-database-off"></i><div>Para proyectar la recategorización hace falta la facturación de al menos los últimos 2 meses. Cargala en <button type="button" class="link-edit" onclick="activarTab('tab-ingresos')">Ingresos y Gastos</button>.</div></div>`;
    return;
  }

  /* respuesta principal */
  const dif = letra => P.cuotaProy(letra) - P.cuotaProy(P.cat);
  let clase, icono, titulo, detalle;
  if (P.estado === 'excluye') {
    clase = 'alert-danger'; icono = 'ti-alert-octagon';
    titulo = `Con lo que viene facturando, en ${R.nombre} supera el tope máximo del Monotributo.`;
    detalle = `El total estimado (${$m(P.totalTip)}) supera el tope proyectado de la categoría K (${$m(TOPES_MONOTRIBUTO[10][1] * P.f)}). Corresponde evaluar con tiempo el pase al Régimen General.`;
  } else if (P.estado === 'sube') {
    clase = 'alert-danger'; icono = 'ti-arrow-big-up-lines';
    titulo = `En ${R.nombre} tiene que pasar a la categoría ${P.catTip.cat}.`;
    detalle = `Su facturación estimada (${$m(P.totalTip)}) supera el tope nuevo de la ${P.cat}. La cuota pasaría de unos ${$m(P.cuotaProy(P.cat))} a ${$m(P.cuotaProy(P.catTip.cat))} por mes (${$m(dif(P.catTip.cat))} más).`;
  } else if (P.estado === 'baja') {
    clase = 'alert-success'; icono = 'ti-arrow-big-down-lines';
    titulo = `En ${R.nombre} puede bajar a la categoría ${P.catTip.cat} y pagar menos.`;
    detalle = `Su facturación estimada (${$m(P.totalTip)}) entra en el tope nuevo de la ${P.catTip.cat}. Ahorraría unos ${$m(-dif(P.catTip.cat))} por mes.`;
  } else if (P.estado === 'justo') {
    clase = 'alert-warning'; icono = 'ti-alert-triangle';
    titulo = `En ${R.nombre} sigue en la categoría ${P.cat}, pero queda justo (${Math.round(P.pctTip * 100)}% del tope nuevo).`;
    detalle = P.catRec.idx > P.idxAct
      ? `Si sigue facturando como en los últimos 3 meses (${$m(P.reciente)} por mes), llega al ${Math.round(P.totalRec / P.topeActProy * 100)}% y pasa a la ${P.catRec.cat}. Conviene avisarle ahora.`
      : `Tiene poco margen: un mes más fuerte de lo habitual lo puede llevar a la categoría siguiente.`;
  } else {
    clase = 'alert-success'; icono = 'ti-circle-check';
    titulo = `En ${R.nombre} sigue en la categoría ${P.cat} (${Math.round(P.pctTip * 100)}% del tope nuevo).`;
    detalle = `No necesita hacer nada: mantiene margen aun con la facturación estimada hasta el cierre.`;
  }

  /* 1 · lo que tiene que saber el cliente */
  const puede = P.puedeMes;
  const puedeHTML = puede === null ? '<div class="v">—</div><div class="s">el período ya cerró</div>'
    : puede <= 0 ? `<div class="v" style="color:var(--danger-text)">Sin margen</div><div class="s">con lo ya facturado supera el tope nuevo de la ${P.cat}</div>`
    : `<div class="v">${$m(puede)}</div><div class="s">por mes de acá al cierre, sin pasar de la ${P.cat}${P.tipico > 0 ? ` · hoy factura unos ${$m(P.tipico)}${P.tipico > puede ? ' (por encima)' : ''}` : ''}</div>`;
  const topeHoy = getTope(P.cat)[1];
  const bloque1 = `<div class="recat-grid">
      <div class="recat-m"><div class="l">Puede facturar hasta${_tip(`Es el promedio mensual máximo que ${n} puede facturar en ${P.nRest} ${P.nRest === 1 ? 'mes' : 'meses'} (hasta ${_mesNombre(R.mesesFact[11])}) sin superar el tope estimado de la categoría ${P.cat} para ${R.nombre}: ${$m(P.topeActProy)}. Ya lleva facturados ${$m(P.real)} en el período que evalúa ARCA (${R.periodoTxt}).`)}</div>${puedeHTML}</div>
      <div class="recat-m"><div class="l">Tope de la ${P.cat} en ${R.nombre}${_tip(`Hoy el tope de la ${P.cat} es ${$m(topeHoy)}. ARCA lo actualiza con la inflación de ${R.inflTxt}: ${_pctTxt(P.inf.pct)} (${P.inf.reales} ${P.inf.reales === 1 ? 'mes publicado' : 'meses publicados'} por el INDEC${P.inf.estimados ? ` + ${P.inf.estimados} estimados al ${_pctTxt(P.inf.estMensual, 2)} mensual` : ''}). Tope estimado: ${$m(P.topeActProy)}.`)}</div><div class="v">${$m(P.topeActProy)}</div><div class="s">hoy ${$m(topeHoy)} · +${_pctTxt(P.inf.pct)} por inflación</div></div>
      <div class="recat-m"><div class="l">Cuota estimada en ${R.nombre}${_tip(`La cuota de la ${P.cat} hoy es ${$m(P.cuotaHoy)}. ARCA también la actualiza por inflación, así que se estima en ${$m(P.cuotaProy(P.cat))}. ${P.catTip.cat && P.catTip.cat !== P.cat ? `Si pasa a la ${P.catTip.cat}, sería de unos ${$m(P.cuotaProy(P.catTip.cat))}.` : ''}`)}</div><div class="v">${$m(P.cuotaProy(P.catTip.cat || P.cat))}</div><div class="s">${P.catTip.cat && P.catTip.cat !== P.cat ? `categoría ${P.catTip.cat} · hoy paga ${$m(P.cuotaHoy)}` : `categoría ${P.cat} · hoy ${$m(P.cuotaHoy)}`}</div></div>
    </div>
    ${P.paraBajarMes !== null && P.paraBajarMes > 0 && P.estado !== 'baja' && P.estado !== 'sube' && P.estado !== 'excluye'
      ? `<div class="recat-nota"><i class="ti ti-arrow-big-down-lines"></i>Si factura menos de ${$m(P.paraBajarMes)} por mes hasta el cierre, puede bajar a la ${P.inferior[0]} y pagar unos ${$m(P.cuotaProy(P.cat) - P.cuotaProy(P.inferior[0]))} menos por mes.</div>` : ''}`;

  /* 2 · cómo viene facturando */
  const crecHTML = P.crec
    ? `<div class="v" style="color:${P.crec.real >= 0 ? 'var(--success-text)' : 'var(--danger-text)'}">${P.crec.real >= 0 ? '+' : '−'}${_pctTxt(Math.abs(P.crec.real))} real</div><div class="s">facturó ${P.crec.nominal >= 0 ? '+' : '−'}${_pctTxt(Math.abs(P.crec.nominal))} en un año; inflación ${_pctTxt(P.crec.inflacion)}</div>`
    : `<div class="v">—</div><div class="s">hace falta la facturación de los últimos 24 meses</div>`;
  const tend = P.tipico > 0 ? P.reciente / P.tipico - 1 : 0;
  const bloque2 = `<div class="recat-grid">
      <div class="recat-m"><div class="l">Ritmo típico${_tip(`Lo que factura ${n} en un mes normal: la mediana de los últimos 6 meses cerrados. No se deja llevar por un mes excepcional (un trabajo grande o un mes flojo). Es la base de la estimación hasta el cierre.`)}</div><div class="v">${$m(P.tipico)}</div><div class="s">por mes, sin contar meses atípicos</div></div>
      <div class="recat-m"><div class="l">Ritmo reciente${_tip(`El promedio de los últimos 3 meses cerrados. Si es mayor que el ritmo típico, el cliente viene facturando más que de costumbre; si es menor, viene bajando.`)}</div><div class="v">${$m(P.reciente)}</div><div class="s">${Math.abs(tend) < 0.05 ? 'estable' : tend > 0 ? `viene subiendo (+${_pctTxt(tend, 0)})` : `viene bajando (−${_pctTxt(-tend, 0)})`} · últimos 3 meses</div></div>
      <div class="recat-m"><div class="l">Crecimiento contra la inflación${_tip(P.crec ? `Compara lo facturado en los últimos 12 meses con los 12 anteriores (${P.crec.nominal >= 0 ? '+' : '−'}${_pctTxt(Math.abs(P.crec.nominal))}) y le descuenta la inflación del INDEC del mismo período (${_pctTxt(P.crec.inflacion)}). ${P.crec.real >= 0 ? 'Su actividad creció de verdad: si sigue así, se acerca cada vez más al tope aunque ARCA lo actualice.' : 'En términos reales factura menos que hace un año: la actualización por inflación le da más margen.'}` : 'Se calcula comparando los últimos 12 meses con los 12 anteriores, descontando la inflación. Hace falta tener cargada la facturación de 24 meses.')}</div>${crecHTML}</div>
    </div>`;

  /* 3 · simulador de trabajo grande */
  const opcionesMes = P.restantes.map(k => `<option value="${k}">${_mesNombre(k)}</option>`).join('')
    + `<option value="despues">${_mesNombre(R.mesSiguienteCierre)} o después</option>`;
  const bloque3 = P.nRest ? `<div class="recat-sim">
      <div class="recat-sim-fila">
        <label for="recat-sim-monto">Monto del trabajo ($)</label>
        <input type="number" id="recat-sim-monto" min="0" step="any" placeholder="Ej: 2000000" oninput="recatSimular()">
        <label for="recat-sim-mes">Se realiza y factura en</label>
        <select id="recat-sim-mes" onchange="recatSimular()">${opcionesMes}</select>
      </div>
      <div id="recat-sim-res" class="recat-sim-res">Ingresá un monto para ver cómo impacta en la recategorización.</div>
      <div class="recat-sim-legal"><i class="ti ti-info-circle"></i>Cuenta en el mes en que el trabajo efectivamente se realiza y se factura. Postergar la emisión de una factura para no cambiar de categoría no está permitido.</div>
    </div>` : `<div class="recat-nota">El período que evalúa ARCA ya cerró: la recategorización de ${R.nombre} se define con lo facturado de ${R.periodoTxt}.</div>`;

  /* cómo se calcula */
  const inflFilas = P.inf.detalle.map(d => `<tr><td>${_mesNombre(d.k)}</td><td>${_pctTxt(d.val, 2)}</td><td>${d.real ? 'INDEC' : 'estimado'}</td></tr>`).join('');
  const detalleHTML = `<details class="recat-detalle"><summary>Ver cómo se calcula</summary>
      <table class="recat-tabla">
        <tr><td>Facturado ${R.periodoTxt.split(' a ')[0]} a ${P.nRest ? _mesNombre(P.R.mesesFact[11 - P.nRest]) : _mesNombre(R.mesesFact[11])} (real, cargado)</td><td>${$m(P.real)}</td></tr>
        ${P.nRest ? `<tr><td>Estimado ${_mesNombre(P.restantes[0])} a ${_mesNombre(P.restantes[P.nRest - 1])} (${P.nRest} × ritmo típico)</td><td>${$m(P.totalTip - P.real)}</td></tr>` : ''}
        <tr class="tot"><td>Total estimado del período que evalúa ARCA</td><td>${$m(P.totalTip)}</td></tr>
        <tr><td>Tope de la ${P.cat} hoy</td><td>${$m(topeHoy)}</td></tr>
        <tr><td>Actualización por inflación (${R.inflTxt})</td><td>+${_pctTxt(P.inf.pct)}</td></tr>
        <tr class="tot"><td>Tope estimado de la ${P.cat} en ${R.nombre}</td><td>${$m(P.topeActProy)}</td></tr>
      </table>
      <table class="recat-tabla recat-infl"><tr><th>Mes</th><th>Inflación</th><th>Dato</th></tr>${inflFilas}</table>
      <p>Para la recategorización de ${R.nombre} (se presenta hasta el ${R.limite}), ARCA compara lo facturado de ${R.periodoTxt} con los topes actualizados por la inflación de ${R.inflTxt}. Cada mes que cargás la facturación y que el INDEC publica un dato nuevo, la estimación se vuelve más exacta.</p>
      ${P.faltantes.length ? `<p class="aviso"><i class="ti ti-alert-circle"></i> Faltan cargar ${P.faltantes.length} ${P.faltantes.length === 1 ? 'mes' : 'meses'} (${P.faltantes.map(_asPeriodoLabel).join(', ')}): se toman como $0 y la estimación puede quedar corta.</p>` : ''}
      ${P.inf.sinDatos ? `<p class="aviso"><i class="ti ti-wifi-off"></i> Sin conexión con el INDEC: la inflación se estima en 2% mensual hasta que se pueda bajar el dato real.</p>` : ''}
    </details>`;

  /* la cuenta a la vista: período que evalúa ARCA, lo ya facturado y lo que queda hasta el cierre
     (para no confundirlo con los "últimos 12 meses" del Dashboard, que es otra ventana) */
  const ultimoReal = P.nRest < 12 ? R.mesesFact[11 - P.nRest] : null;
  const queda = P.topeActProy - P.real;
  const cuentaHTML = `<div class="recat-cuenta">
      <div><span class="k">Período que evalúa ARCA</span><span class="v">${R.periodoTxt}</span></div>
      <div><span class="k">Ya facturó${ultimoReal ? ` (${_asPeriodoLabel(R.mesesFact[0])} a ${_asPeriodoLabel(ultimoReal)})` : ''}</span><span class="v">${$m(P.real)}</span></div>
      ${P.nRest ? `<div><span class="k">Le queda hasta ${_asPeriodoLabel(R.mesesFact[11])} sin pasar de la ${P.cat}</span><span class="v" style="color:${queda > 0 ? 'var(--text-primary)' : 'var(--danger-text)'}">${queda > 0 ? $m(queda) : 'Sin margen'}${queda > 0 ? ` <small>(${$m(queda / P.nRest)} por mes)</small>` : ''}</span></div>` : ''}
    </div>`;
  cont.innerHTML = `
    <div class="card-title" style="flex-wrap:wrap"><i class="ti ti-calendar-event"></i> Próxima recategorización · ${R.nombre}
      <span class="recat-confianza">${conf}</span></div>
    <div class="alert ${clase}"><i class="ti ${icono}"></i><div><strong>${titulo}</strong><br><span style="font-size:13px">${detalle}</span></div></div>
    ${cuentaHTML}
    <div class="recat-sec">1 · Lo que tiene que saber el cliente</div>${bloque1}
    <div class="recat-sec">2 · Cómo viene facturando</div>${bloque2}
    <div class="recat-sec">3 · ¿Y si entra un trabajo grande?</div>${bloque3}
    ${detalleHTML}`;
}
function recatSimular() {
  const res = document.getElementById('recat-sim-res');
  if (!res || !_recatUltima) return;
  const { c, P } = _recatUltima;
  const monto = Math.max(0, Number(document.getElementById('recat-sim-monto').value) || 0);
  const mes = document.getElementById('recat-sim-mes').value;
  if (!monto) { res.innerHTML = 'Ingresá un monto para ver cómo impacta en la recategorización.'; return; }
  const R = P.R;
  if (mes === 'despues') {
    res.innerHTML = `<span style="color:var(--success-text)"><i class="ti ti-circle-check"></i> <strong>No cuenta para ${R.nombre}.</strong></span> Si el trabajo se realiza en ${_mesNombre(R.mesSiguienteCierre)} o después, queda fuera del período que evalúa ARCA (${R.periodoTxt}). Para ${R.nombre} sigue la proyección actual (categoría ${P.catTip.cat || '—'}). Ese ingreso se va a considerar en la recategorización siguiente.`;
    return;
  }
  /* ese mes se reemplaza: lo que ya tenía (o el ritmo típico) + el trabajo */
  const total = P.totalTip + monto;
  const cat = recatCategoriaPara(c, total, P.f);
  const pct = total / P.topeActProy;
  /* la cuenta del simulador a la vista: siempre el período que evalúa ARCA, no los últimos 12 meses */
  const ultimoReal = P.nRest < 12 ? R.mesesFact[11 - P.nRest] : null;
  const cuenta = `<div class="recat-sim-cuenta">${ultimoReal ? `Ya facturado (${_asPeriodoLabel(R.mesesFact[0])} a ${_asPeriodoLabel(ultimoReal)}): ${$m(P.real)} + ` : ''}estimado hasta ${_asPeriodoLabel(R.mesesFact[11])}: ${$m(P.totalTip - P.real)} + este trabajo: ${$m(monto)} = <strong>${$m(total)}</strong> · tope nuevo de la ${P.cat}: ${$m(P.topeActProy)}</div>`;
  const barra = cuenta + `<div class="progress-track" style="height:7px;margin-top:8px"><div class="progress-fill ${pct > 1 ? 'fill-red' : pct >= 0.9 ? 'fill-amber' : 'fill-green'}" style="width:${Math.min(100, pct * 100)}%"></div></div>`;
  if (!cat.cat) {
    res.innerHTML = `<span style="color:var(--danger-text)"><i class="ti ti-alert-octagon"></i> <strong>Supera el tope máximo del Monotributo.</strong></span> El total del período llegaría a ${$m(total)}, por encima de la categoría K (${$m(cat.tope)}). Correspondería la exclusión del régimen.${barra}`;
  } else if (cat.idx > P.idxAct) {
    const d = P.cuotaProy(cat.cat) - P.cuotaProy(P.cat);
    const margen = Math.max(0, P.topeActProy - P.totalTip);
    res.innerHTML = `<span style="color:var(--danger-text)"><i class="ti ti-arrow-big-up-lines"></i> <strong>Con este trabajo pasa a la categoría ${cat.cat} en ${R.nombre}.</strong></span> El período llegaría a ${$m(total)} (${Math.round(pct * 100)}% del tope nuevo de la ${P.cat}). La cuota subiría unos ${$m(d)} por mes durante 6 meses (≈ ${$m(d * 6)} en total).${margen > 0 ? ` Un trabajo de hasta ${$m(margen)} no cambia su categoría.` : ''} Si el trabajo se realiza en ${_mesNombre(R.mesSiguienteCierre)} o después, no afecta a esta recategorización.${barra}`;
  } else {
    res.innerHTML = `<span style="color:var(--success-text)"><i class="ti ti-circle-check"></i> <strong>Sigue en la categoría ${cat.cat} en ${R.nombre}.</strong></span> El período llegaría a ${$m(total)} (${Math.round(total / cat.tope * 100)}% del tope nuevo). Le quedarían ${$m(cat.tope - total)} de margen.${barra}`;
  }
}

/* ── Resumen para el Inicio: quién cambia de categoría en la próxima recategorización ── */
function renderRecatInicio() {
  const cont = document.getElementById('recat-inicio');
  if (!cont) return;
  const lista = clientes.filter(c => !c.pausado?.activo).map(c => ({ c, P: recatProyectar(c) })).filter(x => x.P.conDato >= 2 || x.P.real > 0);
  if (!lista.length) { cont.style.display = 'none'; return; }
  const R = lista[0].P.R;
  const grupo = est => lista.filter(x => est.includes(x.P.estado));
  const nombres = arr => arr.map(x => `<button type="button" class="link-edit" data-recat-cliente="${esc(x.c.id)}">${esc((x.c.ficha?.razonSocial || 'Sin nombre').split('(')[0].trim())}</button>`).join(', ');
  const suben = grupo(['sube', 'excluye']), justos = grupo(['justo']), bajan = grupo(['baja']), siguen = grupo(['sigue']);
  cont.style.display = '';
  cont.innerHTML = `<i class="ti ti-calendar-event"></i><div><strong>Recategorización de ${R.nombre}</strong> <span class="recat-inicio-sub">(estimación con la inflación real del INDEC)</span>
    <div class="recat-inicio-lineas">
      ${suben.length ? `<div><span class="dot dot-danger"></span> ${suben.length === 1 ? 'Sube' : 'Suben'} de categoría: ${nombres(suben)}</div>` : ''}
      ${justos.length ? `<div><span class="dot dot-warn"></span> ${justos.length === 1 ? 'Queda' : 'Quedan'} justo: ${nombres(justos)}</div>` : ''}
      ${bajan.length ? `<div><span class="dot"></span> ${bajan.length === 1 ? 'Puede' : 'Pueden'} bajar y pagar menos: ${nombres(bajan)}</div>` : ''}
      ${siguen.length ? `<div class="recat-inicio-ok">${siguen.length} ${siguen.length === 1 ? 'sigue' : 'siguen'} igual</div>` : ''}
    </div></div>`;
}

/* ── VENCIMIENTOS DASHBOARD ── */
function renderVencimientosDash(c) {
  const tbody = document.getElementById('tabla-vencimientos-dash');
  const lista = [...(c.vencimientos||[])].sort((a,b)=>new Date(a.vencimiento)-new Date(b.vencimiento)).slice(0,5);
  if(!lista.length){ tbody.innerHTML=`<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:22px">Sin vencimientos cargados. <button class="link-edit" onclick="activarTab('tab-deudas')">Ir a Deudas</button></td></tr>`; return; }
  tbody.innerHTML = lista.map(v=>{
    const est = estadoVenc(v);
    return `<tr>
      <td>${v.obligacion}</td>
      <td class="col-periodo" style="color:var(--text-secondary)">${v.periodo||'—'}</td>
      <td class="col-periodo">${fFecha(v.vencimiento)}</td>
      <td class="col-periodo">${v.importe ? $m(v.importe) : '—'}</td>
      <td><span class="badge ${est.clase}"><i class="ti ${est.icon}" style="font-size:10px"></i> ${est.texto}</span></td>
      <td><button class="icon-btn" onclick="activarTab('tab-deudas')"><i class="ti ti-arrow-right"></i></button></td>
    </tr>`;
  }).join('');
}

/* ── VENCIMIENTOS DEUDAS (completo) ── */
function renderVencimientosDeudas(c) {
  const tbody = document.getElementById('tabla-vencimientos');
  const lista = [...(c.vencimientos||[])].sort((a,b)=>new Date(a.vencimiento)-new Date(b.vencimiento));
  if(!lista.length){ tbody.innerHTML=`<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:22px">Sin deudas/vencimientos cargados.</td></tr>`; return; }
  tbody.innerHTML = lista.map(v=>{
    const est = estadoVenc(v);
    const mora = moraVencimiento(v);
    const tipos = {cuota:'Cuota',deuda:'Deuda',plan:'Plan de pagos',otro:'Otro'};
    const moraHTML = mora ? `<span class="mora-detalle" tabindex="0" title="Tasa resarcitoria orientativa ARCA: ${TASA_RESARCITORIA_MENSUAL}% mensual (RG 823/2025), prorrateada por día."><i class="ti ti-percentage" style="font-size:9px"></i> ${mora.enCurso ? `${mora.dias} día(s) de mora — interés estimado a hoy: ${$m(mora.interes)}` : `Pagada con ${mora.dias} día(s) de mora — interés: ${$m(mora.interes)}`}</span>` : '';
    return `<tr>
      <td><strong>${v.obligacion}</strong>${v.observacion ? `<br><span style="font-size:11px;color:var(--text-muted)">${v.observacion}</span>` : ''}</td>
      <td class="col-periodo" style="color:var(--text-secondary)">${v.periodo||'—'}</td>
      <td class="col-periodo">${fFecha(v.vencimiento)}</td>
      <td class="col-periodo">${v.importe ? $m(v.importe) : '—'}</td>
      <td><span class="badge badge-neutral">${tipos[v.tipo||'cuota']||'Cuota'}</span></td>
      <td><span class="badge ${est.clase}"><i class="ti ${est.icon}" style="font-size:10px"></i> ${est.texto}</span>${moraHTML}</td>
      <td style="white-space:nowrap">
        ${v.porDebito ? `<button class="btn btn-secondary btn-sm" title="El banco no debitó esta cuota" onclick="marcarDebitoNoCobrado('${v.id}')">No se cobró</button>` : ''}
        <button class="icon-btn" title="Editar" onclick="abrirModalEditarVencimiento('${v.id}')"><i class="ti ti-pencil"></i></button>
        <button class="icon-btn icon-btn-danger" title="Eliminar" onclick="eliminarVencimiento('${v.id}')"><i class="ti ti-trash"></i></button>
      </td>
    </tr>`;
  }).join('');
}

/* Detalle del saldo a favor: impuesto, período, de dónde salió (pago doble) y contra qué deuda se puede usar.
   Un crédito solo sirve para deuda del MISMO impuesto (impuesto integrado, jubilación, obra social o IIBB). */
function htmlSaldoAFavor(c) {
  const A = c.arcaCuenta?.aFavor || [];
  if (!A.length) return c.arcaCuenta?.acreedor > 0 && c.arcaCuenta?.deudor > 0 ? ' El saldo a favor se puede reimputar en ARCA para cancelar parte de la deuda del mismo impuesto.' : '';
  const impagas = (c.vencimientos || []).filter(v => !v.pagada && diasHasta(v.vencimiento) < 0);
  const usar = a => {
    const deuda = impagas.find(v => a.codigo === '5095' ? /ingresos brutos/i.test(v.obligacion || '') && !/anticipo/i.test(v.obligacion || '') : /monotributo|impuesto integrado/i.test(v.obligacion || ''));
    return deuda ? ` → se puede usar para <strong>${esc(deuda.obligacion)}${deuda.periodo ? ' de ' + esc(_mesNombre(deuda.periodo)) : ''}</strong> (debe ${$m(deuda.importe)})` : '';
  };
  /* contra qué deuda se usa lo decide "Para ponerse al día" (la más vieja del mismo impuesto); acá solo si no hay vencidas */
  const conPlan = impagas.length > 0;
  return `<ul style="margin:8px 0 0 16px;padding:0;display:grid;gap:4px">${A.map(a => `<li><strong>${$m(a.importe)}</strong> de ${esc(a.impuesto)} (${esc(a.periodo)}): ${esc(a.origen)}${conPlan ? '' : usar(a)}.</li>`).join('')}</ul>${conPlan ? '<div style="margin-top:6px;font-size:12px;color:var(--text-muted)">Contra qué deuda se usa: abajo, en «Para ponerse al día».</div>' : ''}
    <div style="margin-top:6px;font-size:12px;color:var(--text-muted)">Un saldo a favor no se usa solo: hay que reimputarlo en la cuenta corriente de ARCA (CCMA) a la deuda del mismo impuesto. Mientras no se haga, ARCA sigue cobrando intereses sobre la deuda.</div>`;
}
/* ── PONERSE AL DÍA: DEUDA VENCIDA MENOS SALDO A FAVOR ──
   Junta lo vencido impago por mes, le descuenta lo que el cliente tiene a favor (solo contra deuda del MISMO
   impuesto: impuesto integrado/jubilación/obra social van contra la cuota del Monotributo; IIBB contra IIBB) y
   arma un aviso claro para mandarle: qué debe, qué tiene a favor, cuánto le queda por pagar y cómo hacerlo.
   El saldo a favor no se descuenta solo: hay que pedir la reimputación en ARCA; por eso el neto es "aproximado". */
function _claseVenc(v) {
  if (v.auto === 'iibbAnt') return 'iibbAnt';
  if (v.auto === 'iibb' || /ingresos brutos/i.test(v.obligacion || '')) return 'iibb';
  if (v.auto === 'mono' || v.tipo === 'cuota' || /monotributo|impuesto integrado/i.test(v.obligacion || '')) return 'mono';
  return 'otro';
}
function planPonerseAlDia(c) {
  const vencidas = (c.vencimientos || []).filter(v => !v.pagada && v.vencimiento && (diasHasta(v.vencimiento) ?? 0) < 0 && (Number(v.importe) || 0) > 0)
    .sort((a, b) => a.vencimiento.localeCompare(b.vencimiento));
  const proximas = (c.vencimientos || []).filter(v => !v.pagada && v.vencimiento && (diasHasta(v.vencimiento) ?? -1) >= 0 && diasHasta(v.vencimiento) <= 35)
    .sort((a, b) => a.vencimiento.localeCompare(b.vencimiento));
  /* saldo a favor aplicado a la deuda vencida más vieja del mismo tipo */
  const pendiente = new Map(vencidas.map(v => [v.id, Number(v.importe) || 0]));
  const aplicaciones = [];
  (c.arcaCuenta?.aFavor || []).forEach(a => {
    const clase = a.codigo === '5095' || /^5\d{3}$/.test(a.codigo || '') ? 'iibb' : 'mono';
    let resto = Number(a.importe) || 0;
    for (const v of vencidas) {
      if (resto <= 0.5) break;
      if (_claseVenc(v) !== clase || pendiente.get(v.id) <= 0.5) continue;
      const usa = Math.min(resto, pendiente.get(v.id));
      pendiente.set(v.id, pendiente.get(v.id) - usa); resto -= usa;
      aplicaciones.push({ credito: a, venc: v, importe: Math.round(usa * 100) / 100 });
    }
    if (resto > 0.5) aplicaciones.push({ credito: a, venc: null, importe: Math.round(resto * 100) / 100 });   /* sobra: queda a favor para cuotas futuras */
  });
  const totalVencido = vencidas.reduce((s, v) => s + (Number(v.importe) || 0), 0);
  const aFavorUsado = aplicaciones.filter(x => x.venc).reduce((s, x) => s + x.importe, 0);
  const aFavorSobra = aplicaciones.filter(x => !x.venc).reduce((s, x) => s + x.importe, 0);
  /* por mes, para explicarlo fácil */
  const meses = [];
  vencidas.forEach(v => { let m = meses.find(x => x.periodo === v.periodo); if (!m) meses.push(m = { periodo: v.periodo, items: [], total: 0 }); m.items.push(v); m.total += Number(v.importe) || 0; });
  return { vencidas, proximas, meses, aplicaciones, totalVencido, aFavorUsado, aFavorSobra, neto: Math.max(0, totalVencido - aFavorUsado), fechaArca: c.arcaCuenta?.fecha || '' };
}
/* "Cuota del Monotributo" / "Ingresos Brutos ARBA" + si es la cuota entera o un resto de intereses por haber pagado tarde */
function _detalleDeuda(v) {
  const nombre = _claseVenc(v) === 'iibb' ? 'Ingresos Brutos ARBA' : _claseVenc(v) === 'mono' ? 'Cuota del Monotributo' : (v.obligacion || 'Obligación');
  const soloIntereses = v.arcaPagado > 0 && v.arcaOblig > 0 && v.arcaPagado >= v.arcaOblig - 1;
  const parcial = !soloIntereses && v.arcaPagado > 0;
  return { nombre, nota: soloIntereses ? 'la cuota se pagó tarde: quedan los intereses' : parcial ? `ya se cubrieron ${$m(v.arcaPagado)} con un pago anterior` : 'sin pagar, con intereses' };
}
function htmlPonerseAlDia(c) {
  const P = planPonerseAlDia(c);
  if (!P.vencidas.length) return '';
  const fila = (izq, sub, monto, color) => `<div class="pago-fila"><div class="txt"><strong>${izq}</strong>${sub ? `<small>${sub}</small>` : ''}</div><div class="monto"${color ? ` style="color:${color}"` : ''}>${monto}</div></div>`;
  const mesesHTML = P.meses.map(m => fila(esc(_mesNombre(m.periodo)).replace(/^./, x => x.toUpperCase()),
    m.items.map(v => { const d = _detalleDeuda(v); return `${esc(d.nombre)} ${$m(v.importe)} · ${esc(d.nota)}`; }).join('<br>'), $m(m.total))).join('');
  const favorHTML = P.aplicaciones.map(x => fila(`${$m(x.importe)} a favor de ${esc(x.credito.impuesto)}`,
    `${esc(x.credito.periodo)}: ${esc(x.credito.origen)}${x.venc ? ` → se usa para ${esc(_detalleDeuda(x.venc).nombre)} de ${esc(_mesNombre(x.venc.periodo))}` : ' → no hay deuda de ese impuesto: queda para cuotas futuras'}`,
    x.venc ? `− ${$m(x.importe)}` : '', 'var(--success-text)')).join('');
  return `<div class="card" id="ponerse-al-dia" style="margin:14px 0 0;padding:18px 20px">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><i class="ti ti-receipt-refund" style="font-size:20px;color:var(--accent-text)"></i><strong style="font-size:15px">Para ponerse al día</strong></div>
    <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:8px">Deuda vencida según ARCA${P.fechaArca ? ` al ${esc(P.fechaArca)}` : ''} (incluye intereses hasta esa fecha; siguen sumando hasta que se pague).</div>
    ${mesesHTML}
    <div class="pago-total"><span>Deuda vencida</span><strong>${$m(P.totalVencido)}</strong></div>
    ${favorHTML ? `<div style="margin-top:12px;font-size:12.5px;color:var(--text-muted)">Saldo a favor (pagos de más):</div>${favorHTML}
    <div class="pago-total"><span>Le queda por pagar (aprox.)</span><strong style="color:var(--accent-text)">${$m(P.neto)}</strong></div>
    <div style="font-size:12px;color:var(--text-muted);margin-top:4px">El saldo a favor no se descuenta solo: hay que pedir en ARCA que se reimpute a esa deuda. Hasta entonces, el VEP de ARCA sale por el total.</div>` : ''}
    ${P.proximas.length ? `<div style="font-size:12.5px;color:var(--text-secondary);margin-top:10px"><i class="ti ti-calendar-due"></i> Además vence ${P.proximas.map(v => `${esc(_conceptoPago(v))} el ${fFecha(v.vencimiento)} (${$m(v.importe)})`).join(' y ')}.</div>` : ''}
    <div class="pago-acciones">
      <button type="button" class="btn btn-primary btn-sm" onclick="enviarAvisoDeuda()"><i class="ti ti-mail-forward"></i> Mandarle el aviso de deuda</button>
      <button type="button" class="btn btn-secondary btn-sm" onclick="copiarAvisoDeudaWhatsApp()"><i class="ti ti-brand-whatsapp"></i> Copiar para WhatsApp</button>
      ${c.avisoDeuda ? `<span class="pago-auto"><i class="ti ti-check"></i> Último aviso de deuda: ${fFecha(c.avisoDeuda.fecha)}${c.avisoDeuda.via === 'whatsapp' ? ' (WhatsApp)' : ''}</span>` : ''}
    </div></div>`;
}
function armarAvisoDeuda(c) {
  const P = planPonerseAlDia(c), cfg = leerConfigNotif(), forma = formaPagoDe(c);
  const nombre = _titulo(String(c.ficha?.razonSocial || '').split(',').pop().trim().split(/\s+/)[0] || '');
  const mesesTxt = P.meses.map(m => _mesNombre(m.periodo));
  const listaMeses = mesesTxt.length > 1 ? `${mesesTxt.slice(0, -1).join(', ')} y ${mesesTxt.at(-1)}` : mesesTxt[0];
  const hayFavor = P.aFavorUsado > 0;
  const pasos = [];
  if (hayFavor) pasos.push(`Yo pido en ARCA que tu saldo a favor (${$m(P.aFavorUsado)}) se aplique a esta deuda.`);
  pasos.push(forma === 'qr' ? 'Lo podés pagar entrando a arca.gob.ar → Monotributo → "Pagar período vencido" y eligiendo pagar con QR (Mercado Pago u otra billetera).'
    : 'Lo podés pagar entrando a arca.gob.ar → Monotributo → "Pagar período vencido", generando un VEP y pagándolo desde tu home banking (Pagos → AFIP/ARCA → VEP).');
  if (hayFavor) pasos.push('Si preferís, esperá a que te avise que el saldo a favor ya está aplicado y te paso el importe exacto.');
  pasos.push('Si no te da para pagar todo junto, se puede pedir un plan de pagos en cuotas: avisame y lo vemos.');
  const itemsDeuda = P.vencidas.map(v => { const d = _detalleDeuda(v); return { principal: `${d.nombre} de ${_mesNombre(v.periodo)}`, detalle: d.nota.replace(/^./, x => x.toUpperCase()), monto: $m(v.importe), color: 'rojo' }; });
  const itemsFavor = P.aplicaciones.filter(x => x.venc).map(x => ({ principal: `A favor de ${x.credito.impuesto} (${x.credito.periodo})`, detalle: `${x.credito.origen.replace(/^./, s => s.toUpperCase())}. Se usa para ${_detalleDeuda(x.venc).nombre} de ${_mesNombre(x.venc.periodo)}.`, monto: `− ${$m(x.importe)}`, color: 'verde' }));
  const mail = armarMail({
    titulo: 'Tu deuda del Monotributo y cómo ponerte al día',
    parrafos: [`Hola ${nombre}:`, `Revisé tu cuenta corriente en ARCA${P.fechaArca ? ` (al ${P.fechaArca})` : ''} y tenés pendiente ${listaMeses}. La deuda es de ${$m(P.totalVencido)}, con los intereses calculados hasta esa fecha.${hayFavor ? ` Tenés ${$m(P.aFavorUsado)} a favor por pagos de más, así que te quedaría por pagar aproximadamente ${$m(P.neto)}.` : ''}`],
    secciones: [
      { titulo: 'Lo que debés', color: 'rojo', items: [...itemsDeuda, { principal: 'Total de la deuda', monto: $m(P.totalVencido), color: 'rojo' }] },
      hayFavor ? { titulo: 'Lo que tenés a favor', color: 'verde', items: [...itemsFavor, { principal: 'Te queda por pagar (aprox.)', monto: $m(P.neto), color: 'azul' }] } : null,
      { titulo: 'Cómo ponerte al día', color: 'azul', items: pasos.map((t, i) => ({ principal: `${i + 1}. ${t}` })) },
      P.proximas.length ? { titulo: 'Además', color: 'gris', items: P.proximas.map(v => ({ principal: _conceptoPago(v), detalle: `Vence ${fechaLargaMail(v.vencimiento).toLowerCase()}`, monto: $m(v.importe) })) } : null,
    ].filter(Boolean),
    boton: { texto: 'Ir a ARCA', url: 'https://www.arca.gob.ar/' },
    cierre: 'Los intereses siguen sumando cada día hasta que se pague, así que cuanto antes, mejor. Cualquier duda, respondeme este mail.',
    firma: cfg.firma ? `Saludos,\n${cfg.firma}` : 'Saludos.',
    pie: 'Aviso enviado desde MC Monocontrol.',
  });
  const whatsapp = [
    `Hola ${nombre}! Revisé tu cuenta en ARCA${P.fechaArca ? ` (al ${P.fechaArca})` : ''} y tenés pendiente ${listaMeses} del Monotributo:`,
    ...P.vencidas.map(v => { const d = _detalleDeuda(v); return `• ${d.nombre} ${_mesNombre(v.periodo)}: ${$m(v.importe)} (${d.nota})`; }),
    `Total: ${$m(P.totalVencido)}`,
    ...(hayFavor ? ['', `Tenés ${$m(P.aFavorUsado)} a favor por pagos de más:`, ...P.aplicaciones.filter(x => x.venc).map(x => `• ${$m(x.importe)} de ${x.credito.impuesto} (${x.credito.periodo}) → para ${_detalleDeuda(x.venc).nombre} de ${_mesNombre(x.venc.periodo)}`), `Te quedaría por pagar aprox. ${$m(P.neto)}.`] : []),
    '', 'Cómo ponerte al día:', ...pasos.map((t, i) => `${i + 1}. ${t}`),
    ...(P.proximas.length ? ['', `Además: ${P.proximas.map(v => `${_conceptoPago(v)} vence el ${fFecha(v.vencimiento)} (${$m(v.importe)})`).join('; ')}.`] : []),
    '', 'Los intereses siguen sumando hasta que se pague. Cualquier duda, escribime.',
  ].join('\n');
  return { mail, whatsapp, asunto: `Tu deuda del Monotributo: ${$m(hayFavor ? P.neto : P.totalVencido)} para ponerte al día`, P };
}
function enviarAvisoDeuda() {
  const c = getCliente(clienteActualId); if (!c) return;
  const email = c.ficha?.email;
  if (!email) { mostrarToast('Este cliente no tiene un email cargado en su ficha.', 'danger'); return; }
  const A = armarAvisoDeuda(c), cfg = leerConfigNotif();
  if (!A.P.vencidas.length) return;
  const enviar = async () => {
    if (await mandarMail(email, A.asunto, A.mail, { responderA: cfg.email, remitente: remitenteDeFirma(cfg.firma) }) || !envioAuto.configurado) {
      c.avisoDeuda = { fecha: fechaHoyISO(), via: 'mail', total: A.P.totalVencido }; guardarClientes(); renderClienteActual();
      if (envioAuto.configurado) mostrarToast(`Aviso de deuda enviado a ${email}.`, 'success');
    }
  };
  if (!envioAuto.configurado) { enviar(); return; }
  pedirConfirmacion(`Se le va a mandar a ${email} el aviso de deuda:\n\n${A.whatsapp}`, enviar, { texto: 'Sí, enviar', icono: 'ti-send' });
}
function copiarAvisoDeudaWhatsApp() {
  const c = getCliente(clienteActualId); if (!c) return;
  const A = armarAvisoDeuda(c); if (!A.P.vencidas.length) return;
  navigator.clipboard.writeText(A.whatsapp).then(() => {
    c.avisoDeuda = { fecha: fechaHoyISO(), via: 'whatsapp', total: A.P.totalVencido }; guardarClientes(); renderClienteActual();
    mostrarToast('Aviso de deuda copiado: pegalo en el chat de WhatsApp del cliente.', 'success');
  }, () => mostrarToast('No se pudo copiar el aviso.', 'danger'));
}
function renderResumenDeuda(c, kpis) {
  const cont = document.getElementById('resumen-deuda');
  const total = kpis.deuda;
  const pagadas = (c.vencimientos||[]).filter(v=>v.pagada).reduce((s,v)=>s+(Number(v.importe)||0),0);
  cont.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px">
      <div style="background:var(--danger-bg);border:1px solid rgba(239,68,68,.3);border-radius:8px;padding:14px">
        <div style="font-size:10px;color:var(--text-muted);text-transform:uppercase;font-weight:700;margin-bottom:4px">Deuda impaga</div>
        <div style="font-size:20px;font-weight:700;color:var(--danger)">${$m(total)}</div>
        <div style="font-size:11px;color:var(--text-secondary)">${kpis.impagosCount} obligación(es)</div>
      </div>
      <div style="background:var(--success-bg);border:1px solid rgba(34,197,94,.3);border-radius:8px;padding:14px">
        <div style="font-size:10px;color:var(--text-muted);text-transform:uppercase;font-weight:700;margin-bottom:4px">Total pagado</div>
        <div style="font-size:20px;font-weight:700;color:var(--success)">${$m(pagadas)}</div>
        <div style="font-size:11px;color:var(--text-secondary)">Obligaciones canceladas</div>
      </div>
    </div>${c.arcaCuenta ? `
    <div class="alert alert-neutral" style="margin:12px 0 0"><i class="ti ti-building-bank"></i><div>Según la cuenta corriente de ARCA al ${esc(c.arcaCuenta.fecha)}: saldo deudor <strong>${$m(c.arcaCuenta.deudor)}</strong> · saldo a favor <strong>${$m(c.arcaCuenta.acreedor)}</strong>.${htmlSaldoAFavor(c)}</div></div>` : ''}${c.arcaPlanes ? `
    <div class="alert alert-neutral" style="margin:10px 0 0"><i class="ti ti-file-invoice"></i><div>${(() => { const v = c.arcaPlanes.planes.filter(esPlanVigente); return v.length ? `Planes de pago vigentes según ARCA: ${v.map(textoPlan).join('; ')}.` : 'Según ARCA no tiene planes de pago vigentes.'; })()}</div></div>` : ''}${htmlPonerseAlDia(c)}`;
}

/* ── CHART MENSUAL ── */
function renderChartMensual(c) {
  const cont = document.getElementById('chart-mensual');
  const p12 = getUltimos12();
  const resultados = p12.map(p=>{ const d=getDatosMes(c,p.key); return (Number(d.ingresos)||0)-(Number(d.gastos)||0); });
  const maxV = Math.max(1,...resultados.map(r=>Math.abs(r)));
  /* "$6,36 M" / "$300 K"; un mes sin datos cargados muestra "—" en vez de "+0K" */
  const corto = v => { const a = Math.abs(v); return a >= 1e6 ? '$' + (a / 1e6).toLocaleString('es-AR', { maximumFractionDigits: 2 }) + ' M' : '$' + Math.round(a / 1000).toLocaleString('es-AR') + ' K'; };
  cont.innerHTML = p12.map((p,i)=>{
    const res=resultados[i], pos=res>=0;
    const d=getDatosMes(c,p.key), sinDatos=!(Number(d.ingresos)||0) && !(Number(d.gastos)||0);
    const pct=Math.round((Math.abs(res)/maxV)*100);
    return `<div class="bar-row">
      <span class="bar-month">${p.label}</span>
      <div class="bar-track"><div class="bar-fill ${pos?'bar-pos':'bar-neg'}" style="width:${pct}%"></div></div>
      ${sinDatos ? '<span class="bar-result" style="color:var(--text-muted)">—</span>'
        : `<span class="bar-result" style="color:${pos?'var(--success)':'var(--danger)'}">${pos?'+':'−'}${corto(res)}</span>`}
    </div>`;
  }).join('');
}

/* ── TABLA 12 MESES ── */
function renderTabla12Meses(c) {
  const tbody = document.getElementById('tabla-12m');
  const p12 = getUltimos12();
  let totI=0, totG=0;
  let html = p12.map(p=>{
    const d=getDatosMes(c,p.key);
    const ing=Number(d.ingresos)||0, gas=Number(d.gastos)||0;
    totI+=ing; totG+=gas;
    const res=ing-gas;
    const margen = ing>0 ? Math.round((res/ing)*100) : 0;
    const col = res>0?'var(--success)':res<0?'var(--danger)':'var(--text-muted)';
    return `<tr>
      <td>${p.label}${d.observacion ? `<br><span style="font-size:11px;color:var(--text-muted)">${d.observacion}</span>` : ''}</td>
      <td>${ing?$m(ing):'—'}</td>
      <td>${gas?$m(gas):'—'}</td>
      <td style="color:${col};font-weight:${(ing||gas)?'600':'400'}">${(ing||gas)?(res>0?'+':'')+$m(res):'—'}</td>
      <td>${ing?`<span style="color:${margen>=0?'var(--success)':'var(--danger)'}">` + margen + `%</span>`:'—'}</td>
      <td><button class="icon-btn" title="Editar ${p.label}" onclick="abrirModalMes('${p.key}','${p.label}')"><i class="ti ti-pencil"></i></button></td>
    </tr>`;
  }).join('');
  const totR=totI-totG, totM=totI>0?Math.round((totR/totI)*100):0;
  html+=`<tr class="tfoot-row"><td>Total 12 meses</td><td>${$m(totI)}</td><td>${$m(totG)}</td><td style="color:${totR>=0?'var(--success)':'var(--danger)'}">${totR>=0?'+':''}${$m(totR)}</td><td>${totM}%</td><td></td></tr>`;
  tbody.innerHTML = html;
}

/* ── TABLA ARCA ── */
/* ── CLASIFICACIÓN AUTOMÁTICA DE GASTOS ──
   Reglas por tipo de proveedor y por el rubro del cliente (según su actividad). Solo clasifica lo que es
   claro; lo dudoso queda "a confirmar". Nunca toca lo que el usuario clasificó a mano (g.clasifManual). */
const GASTO_PERSONAL = /\b(osde|swiss medical|galeno|medife|omint|sancor salud|accord salud|hospital italiano|hospital aleman|prepaga|axa assistance|assist card|universal assistance|liveticket|ticketek|tu entrada|fanz events|cinemark|hoyts|netflix|spotify|disney|hbo|amazon prime|megatlon|sportclub|gimnasio|colegio|universidad|jardin de infantes)\b/;
const GASTO_SERVICIO_PUBLICO = /\b(edelap|edenor|edesur|edea|edes|epec|epe|edemsa|absa|aguas bonaerenses|aysa|aguas cordobesas|camuzzi|metrogas|naturgy|litoral gas|ecogas)\b|servicios? p[uú]blicos?/;
const GASTO_NEGOCIO_GENERAL = /\b(insumos?|packaging|envases?|descartables?|bolsas|embalaje|imprenta|grafica|libreria comercial|papelera|contable|contador|estudio juridico|publicidad|meta platforms|google|hosting|software|sistemas|mercado pago|posnet|fiserv|prisma medios de pago|payway|alquiler)\b/;
const RUBRO_NEGOCIO = {
  alimentos: /\b(harinas?|molinos?|alimentos?|alimenticios?|mayorista|makro|vital|diarco|maxiconsumo|yaguar|campodonico|tio musa|huevos?|lacteos?|la serenisima|quesos?|frigorifico|carnes?|avicola|verduleria|frutas|dietetica|panificacion|reposteria|pasta|maqui pasta|franequip|gastronomic\w*|equipamiento|refrigeracion|heladeras?|balanzas?|hornos?)\b/,
  comercio: /\b(mayorista|distribuidora|proveeduria|importadora|makro|vital|diarco|maxiconsumo|yaguar|mercaderia)\b/,
  servicios: /\b(software|sistemas|computacion|informatica|papeleria|coworking)\b/,
};
function rubroCliente(c) {
  const act = sinAcentos(`${c.ficha?.actividadPrincipal || ''} ${c.ficha?.actividadesSecundarias || ''}`);
  const cods = (act.match(/\b\d{6}\b/g) || []);
  if (/aliment|pasta|panader|gastronom|comida|restaur|bebida/.test(act) || cods.some(k => /^1[01]\d{4}$|^56\d{4}$|^472\d{3}$/.test(k))) return 'alimentos';
  if (c.parametros?.tipoActividad === 'bienes' || /venta|comercio/.test(act)) return 'comercio';
  return 'servicios';
}
function sugerenciaGasto(c, g) {
  const t = sinAcentos(`${_proveedorDe(g)} ${g.concepto || ''}`);
  if (GASTO_PERSONAL.test(t)) return { negocio: false, motivo: 'gasto personal (salud, seguro de viaje, entretenimiento o educación)' };
  const tieneLocal = c.arcaInfo?.local ?? (Number(c.parametros?.superficieAfectada) > 0 || Number(c.parametros?.energiaConsumida) > 0);
  if (GASTO_SERVICIO_PUBLICO.test(t)) return tieneLocal ? { negocio: true, motivo: 'servicio público del local' } : null;
  const rubro = rubroCliente(c);
  if (RUBRO_NEGOCIO[rubro]?.test(t)) return { negocio: true, motivo: `proveedor típico del rubro (${rubro})` };
  if (GASTO_NEGOCIO_GENERAL.test(t)) return { negocio: true, motivo: 'insumo o servicio para el negocio' };
  return null;
}
function clasificarGastosAuto(c) {
  const antes = {};
  (c.gastosARCA || []).filter(g => g.imputar !== false).forEach(g => { antes[g.periodo] = (antes[g.periodo] || 0) + (Number(g.importePropio) || 0); });
  let n = 0;
  (c.gastosARCA || []).forEach(g => {
    /* candidatas: sin clasificar por nadie (las "a confirmar" y las que heredaron ese "a confirmar" de otra factura del mismo proveedor) */
    if (g.clasifManual || g.clasifAuto || g.imputar !== false || !/a confirmar|mismo criterio/i.test(g.observacion || '')) return;
    const s = sugerenciaGasto(c, g); if (!s) return;
    g.imputar = s.negocio; g.clasifAuto = true; n++;
    g.observacion = `Clasificado automáticamente como ${s.negocio ? 'gasto del negocio' : 'gasto personal'} (${s.motivo}). Si no corresponde, cambialo.`;
  });
  if (n) recalcularGastosArca(c, antes);
  return n;
}

/* ── CLASIFICAR POR PROVEEDOR ──
   Marca todas las facturas de un proveedor como del negocio (imputadas) o personales, de una vez.
   Las facturas futuras de ese proveedor heredan la misma clasificación al actualizar desde ARCA. */
const _proveedorDe = g => String(g.concepto || '').split(' — ')[0].trim() || 'Sin proveedor';
function proveedoresARCA(c) {
  const M = new Map();
  (c.gastosARCA || []).forEach(g => {
    const p = _proveedorDe(g); const x = M.get(p) || { nombre: p, n: 0, total: 0, imp: 0, conf: 0 };
    x.n++; x.total += Number(g.importePropio) || 0; if (g.imputar !== false) x.imp++; if (/a confirmar/i.test(g.observacion || '') && g.imputar === false) x.conf++;
    M.set(p, x);
  });
  return [...M.values()].sort((a, b) => (b.conf > 0) - (a.conf > 0) || b.total - a.total);
}
/* Recalcula el gasto mensual (Ingresos y Gastos) a partir de lo imputado en Control ARCA, sin tocar lo cargado a mano. */
function recalcularGastosArca(c, antesPorMes) {
  const despues = {};
  (c.gastosARCA || []).filter(g => g.imputar !== false).forEach(g => { despues[g.periodo] = (despues[g.periodo] || 0) + (Number(g.importePropio) || 0); });
  new Set([...Object.keys(antesPorMes), ...Object.keys(despues)]).forEach(k => {
    const v = c.ingresosGastos?.[k]; if (!v) return;
    const previo = v.gastosArca !== undefined ? v.gastosArca : (Math.abs((Number(v.gastos) || 0) - (antesPorMes[k] || 0)) < 1 ? (antesPorMes[k] || 0) : 0);
    const n = Math.round((despues[k] || 0) * 100) / 100;
    v.gastos = Math.max(0, Math.round(((Number(v.gastos) || 0) - previo + n) * 100) / 100); v.gastosArca = n;
  });
}
function clasificarProveedor(nombre, delNegocio) {
  const c = getCliente(clienteActualId); if (!c) return;
  if (bloqueadoPorPausa('clasificar gastos')) return;
  const antes = {};
  (c.gastosARCA || []).filter(g => g.imputar !== false).forEach(g => { antes[g.periodo] = (antes[g.periodo] || 0) + (Number(g.importePropio) || 0); });
  let n = 0;
  (c.gastosARCA || []).forEach(g => {
    if (_proveedorDe(g) !== nombre) return;
    g.imputar = !!delNegocio; g.clasifManual = true; delete g.clasifAuto; n++;
    g.observacion = delNegocio ? 'Gasto del negocio (clasificado por proveedor).' : 'Gasto personal o ajeno a la actividad: no se imputa (clasificado por proveedor).';
  });
  recalcularGastosArca(c, antes);
  guardarClientes(); renderTablaARCA(c);
  mostrarToast(`${nombre}: ${n} factura(s) marcadas como ${delNegocio ? 'del negocio' : 'personales'}.`, 'success');
}
function renderProveedoresARCA(c) {
  const cont = document.getElementById('arca-proveedores'); if (!cont) return;
  const P = proveedoresARCA(c);
  if (!P.length) { cont.innerHTML = ''; return; }
  const pend = P.filter(p => p.conf > 0).length;
  const abierto = renderProveedoresARCA.abierto ?? pend > 0;
  cont.innerHTML = `<details class="guia-tab" style="margin:4px 0 14px"${abierto ? ' open' : ''}>
    <summary><i class="ti ti-users-group"></i> Clasificar por proveedor <span class="badge badge-neutral" style="margin-left:6px">${pend ? `${pend} a confirmar` : P.length}</span><i class="ti ti-chevron-right guia-tab-chevron"></i></summary>
    <div class="guia-tab-cuerpo">
      <p style="font-size:12.5px;color:var(--text-secondary);margin:0 0 8px">Marcá cada proveedor como <strong>del negocio</strong> (sus facturas se imputan como gasto) o <strong>personal</strong> (quedan afuera). Se aplica a todas sus facturas y a las que lleguen después desde ARCA.</p>
      ${P.map(p => { const est = p.imp === p.n ? 'negocio' : p.imp === 0 ? (p.conf ? 'confirmar' : 'personal') : 'mixto';
        return `<div class="faltante"><div class="faltante-txt"><strong>${esc(p.nombre)}</strong><small>${p.n} factura(s) · ${$m(p.total)} · ${{ negocio: 'Del negocio', personal: 'Personal', confirmar: 'A confirmar', mixto: 'Mixto' }[est]}</small></div>
          <button type="button" class="btn btn-sm ${est === 'negocio' ? 'btn-primary' : 'btn-secondary'}" data-prov-negocio="${esc(p.nombre)}">Del negocio</button>
          <button type="button" class="btn btn-sm ${est === 'personal' ? 'btn-primary' : 'btn-secondary'}" data-prov-personal="${esc(p.nombre)}">Personal</button></div>`; }).join('')}
    </div></details>`;
  cont.querySelector('details').addEventListener('toggle', e => { renderProveedoresARCA.abierto = e.target.open; });
}
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-prov-negocio],[data-prov-personal]'); if (!b) return;
  clasificarProveedor(b.dataset.provNegocio ?? b.dataset.provPersonal, b.dataset.provNegocio !== undefined);
});
function renderTablaARCA(c) {
  renderProveedoresARCA(c);
  const tbody = document.getElementById('tabla-arca');
  const resumen = document.getElementById('resumen-deducibles-arca');
  const lista = c.gastosARCA || [];
  if(!lista.length){
    tbody.innerHTML=`<tr><td colspan="9" style="text-align:center;color:var(--text-muted);padding:22px">Sin registros ARCA. Agregá el primero con el botón de arriba.</td></tr>`;
    if(resumen) resumen.innerHTML='';
    return;
  }
  tbody.innerHTML = lista.map(g=>{
    const propio=Number(g.importePropio)||0, arca=Number(g.importeARCA)||0;
    const dif=propio-arca;
    const pct=arca>0 ? Math.round((Math.abs(dif)/arca)*100) : 0;
    let estado='', claseE='badge-success';
    if(pct>20){ estado='Diferencia significativa'; claseE='badge-danger'; }
    else if(pct>5){ estado='Diferencia menor'; claseE='badge-warning'; }
    else { estado='Conciliado'; }
    const aNombre = g.aNombre!==false; // por defecto (registros viejos sin el campo) se considera a nombre del contribuyente
    const imputa = g.imputar!==false; // por defecto se imputa/considera, salvo que se haya desmarcado explícitamente
    return `<tr>
      <td class="col-periodo">${esc(g.periodo||'—')}</td>
      <td>${esc(g.concepto||'—')}${g.observacion?`<br><span style="font-size:11px;color:var(--text-muted)">${esc(g.observacion)}</span>`:''}</td>
      <td>${$m(propio)}</td>
      <td>${$m(arca)}</td>
      ${Math.abs(dif) < 0.5 ? '<td style="color:var(--text-muted)">$0</td>'   /* sin diferencia: apagado (el color queda para cuando hay algo que mirar) */
        : `<td style="color:${dif>0?'var(--warning)':'var(--danger)'}"><strong>${dif>=0?'+':''}${$m(dif)}</strong></td>`}
      <td><span class="badge ${aNombre?'badge-success':'badge-neutral'}">${aNombre?'Contribuyente':'Tercero'}</span></td>
      <td><span class="badge ${imputa?'badge-accent':'badge-neutral'}">${imputa?'Imputado':'No imputado'}</span></td>
      <td><span class="badge ${claseE}">${estado}</span></td>
      <td style="white-space:nowrap">
        <button class="icon-btn" onclick="abrirModalEditarARCA('${g.id}')"><i class="ti ti-pencil"></i></button>
        <button class="icon-btn icon-btn-danger" onclick="eliminarARCA('${g.id}')"><i class="ti ti-trash"></i></button>
      </td>
    </tr>`;
  }).join('');
  if(resumen){
    const imputado = lista.filter(g=>g.imputar!==false).reduce((s,g)=>s+(Number(g.importePropio)||0),0);
    const noImputado = lista.filter(g=>g.imputar===false).reduce((s,g)=>s+(Number(g.importePropio)||0),0);
    const deTerceroImputado = lista.filter(g=>g.aNombre===false && g.imputar!==false).length;
    resumen.innerHTML = `
      <div class="alert alert-success" style="margin-bottom:8px"><i class="ti ti-circle-check"></i><div>Total <strong>imputado en la gestión</strong>: <strong>${$m(imputado)}</strong>${deTerceroImputado?` (incluye ${deTerceroImputado} factura(s) a nombre de terceros que igual se consideran)`:''}</div></div>
      <div class="alert alert-neutral"><i class="ti ti-ban"></i><div>Total <strong>no imputado</strong> (descartado de la gestión): <strong>${$m(noImputado)}</strong></div></div>`;
  }
}

/* ── IMPORTACIÓN DE FACTURAS DE GASTOS (dropzone) ──
   Flujo: soltar/elegir archivos → validar (tipo, tamaño, contenido) → leer con la codificación
   correcta → interpretar (separador, encabezado, fechas e importes argentinos) → VISTA PREVIA
   donde se ve todo lo importable, lo descartado (con el motivo) y los posibles duplicados →
   recién con "Agregar" se escribe en el cliente. Nada se pierde ni se importa en silencio. */
const IMPORT_MAX_BYTES    = 2 * 1024 * 1024;   // por archivo
const IMPORT_MAX_ARCHIVOS = 10;
const IMPORT_MAX_FILAS    = 1000;              // por importación
const IMPORT_EXT = ['csv', 'txt', 'tsv'];
let filasImportadasPendientes = [];
let importacionCtx = null;                     // { clienteId, archivos, omitidas, avisos, rechazados }
let importacionEnCurso = false;

class ErrorImportacion extends Error {}

function extensionDe(nombre) { const m = /\.([^.\\/]+)$/.exec(String(nombre || '')); return m ? m[1].toLowerCase() : ''; }
function tamanioLegible(b) { return b >= 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }

/* ── Validación del archivo (antes de leerlo) ── */
function validarArchivoImportacion(file) {
  if (!file || typeof file.size !== 'number') throw new ErrorImportacion('no se pudo acceder al archivo.');
  const ext = extensionDe(file.name);
  if (!IMPORT_EXT.includes(ext)) {
    if (['xlsx', 'xls', 'xlsm', 'ods'].includes(ext)) throw new ErrorImportacion('es una planilla de Excel. Abrila y usá "Guardar como → CSV" (delimitado por comas o por punto y coma).');
    if (ext === 'pdf') throw new ErrorImportacion('es un PDF: no se puede leer automáticamente. Exportá el listado como CSV o cargá el comprobante con "Agregar registro".');
    if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'heic'].includes(ext)) throw new ErrorImportacion('es una imagen: no se puede leer automáticamente. Cargá el comprobante con "Agregar registro".');
    throw new ErrorImportacion(`el formato ${ext ? '.' + ext : '(sin extensión)'} no está soportado; usá un archivo .csv o .txt.`);
  }
  if (file.size === 0) throw new ErrorImportacion('está vacío (o es una carpeta).');
  if (file.size > IMPORT_MAX_BYTES) throw new ErrorImportacion(`pesa ${tamanioLegible(file.size)} y el máximo es ${tamanioLegible(IMPORT_MAX_BYTES)}. Dividilo en partes más chicas.`);
}

/* ── Lectura: detecta binarios disfrazados y elige la codificación (UTF-8, UTF-16 o Windows-1252) ── */
async function leerArchivoComoTexto(file) {
  let buf;
  try {
    buf = file.arrayBuffer ? await file.arrayBuffer()
      : await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error || new Error('lectura')); r.readAsArrayBuffer(file); });
  } catch (e) { throw new ErrorImportacion('no se pudo leer (¿es una carpeta, o el archivo cambió mientras se cargaba?).'); }
  const u8 = new Uint8Array(buf);
  const firma = (...b) => u8.length >= b.length && b.every((x, i) => u8[i] === x);
  if (firma(0x50, 0x4B, 0x03, 0x04)) throw new ErrorImportacion('parece una planilla de Excel (.xlsx) con la extensión cambiada. Guardala como CSV desde Excel.');
  if (firma(0xD0, 0xCF, 0x11, 0xE0)) throw new ErrorImportacion('parece una planilla de Excel antigua (.xls) con la extensión cambiada. Guardala como CSV desde Excel.');
  if (firma(0x25, 0x50, 0x44, 0x46)) throw new ErrorImportacion('es un PDF con la extensión cambiada.');
  if (firma(0xFF, 0xD8, 0xFF) || firma(0x89, 0x50, 0x4E, 0x47)) throw new ErrorImportacion('es una imagen con la extensión cambiada.');
  const u16le = firma(0xFF, 0xFE), u16be = firma(0xFE, 0xFF);
  if (!u16le && !u16be) {
    const n = Math.min(u8.length, 4096);
    for (let i = 0; i < n; i++) if (u8[i] === 0) throw new ErrorImportacion('no es un archivo de texto (contiene datos binarios).');
  }
  let texto;
  try {
    if (u16le) texto = new TextDecoder('utf-16le').decode(u8);
    else if (u16be) texto = new TextDecoder('utf-16be').decode(u8);
    else { try { texto = new TextDecoder('utf-8', { fatal: true }).decode(u8); } catch (e) { texto = new TextDecoder('windows-1252').decode(u8); } }
  } catch (e) { throw new ErrorImportacion('no se pudo decodificar el texto.'); }
  return texto.replace(/^\uFEFF/, '');
}

/* ── Fechas (dd/mm/aaaa, aaaa-mm-dd, mm/aaaa, "sep/2026"…) → texto legible dd/mm/aaaa; null si no se reconoce ── */
const MESES_ABREV = { ene:1, feb:2, mar:3, abr:4, may:5, jun:6, jul:7, ago:8, sep:9, set:9, oct:10, nov:11, dic:12 };
const _p2 = n => String(n).padStart(2, '0');
function _fechaOk(y, m, dd) { const f = new Date(y, m - 1, dd); return y >= 2000 && y <= 2100 && f.getFullYear() === y && f.getMonth() === m - 1 && f.getDate() === dd; }
function parsearFechaImport(txt) {
  let s = String(txt ?? '').trim().replace(/^["']|["']$/g, '');
  if (!s) return null;
  s = s.replace(/[T\s]+\d{1,2}:\d{2}(:\d{2})?(\.\d+)?(Z|[+-]\d{2}:?\d{2})?\s*(hs?\.?)?$/i, '');   // descarta la hora
  let m;
  if ((m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/.exec(s))) return _fechaOk(+m[1], +m[2], +m[3]) ? `${_p2(m[3])}/${_p2(m[2])}/${m[1]}` : null;
  if ((m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/.exec(s))) return _fechaOk(+m[3], +m[2], +m[1]) ? `${_p2(m[1])}/${_p2(m[2])}/${m[3]}` : null;
  if ((m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2})$/.exec(s))) { const y = 2000 + +m[3]; return _fechaOk(y, +m[2], +m[1]) ? `${_p2(m[1])}/${_p2(m[2])}/${y}` : null; }
  if ((m = /^(\d{4})(\d{2})(\d{2})$/.exec(s))) return _fechaOk(+m[1], +m[2], +m[3]) ? `${m[3]}/${m[2]}/${m[1]}` : null;
  if ((m = /^(\d{4})[-\/](\d{1,2})$/.exec(s))) return (+m[2] >= 1 && +m[2] <= 12 && +m[1] >= 2000 && +m[1] <= 2100) ? `${_p2(m[2])}/${m[1]}` : null;
  if ((m = /^(\d{1,2})[-\/](\d{4})$/.exec(s))) return (+m[1] >= 1 && +m[1] <= 12 && +m[2] >= 2000 && +m[2] <= 2100) ? `${_p2(m[1])}/${m[2]}` : null;
  if ((m = /^([a-záéíóú]{3,10})[-\/. ]+(\d{2}|\d{4})$/i.exec(s))) {
    const mes = MESES_ABREV[sinAcentos(m[1]).slice(0, 3)], y = m[2].length === 2 ? 2000 + +m[2] : +m[2];
    return (mes && y >= 2000 && y <= 2100) ? `${_p2(mes)}/${y}` : null;
  }
  return null;
}

/* ── Importes con convención argentina y variantes: "1.234,56", "1234.56", "$ 1.500", "(500)", "-300" ──
   Devuelve un número (puede ser ≤ 0 para que el llamador lo informe) o null si no es un importe. */
function parsearImporteImport(txt) {
  let s = String(txt ?? '').trim();
  if (!s) return null;
  let neg = false;
  if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1); }
  s = s.replace(/\s+/g, '').replace(/^(ars|u\$s|usd|\$)+/i, '').replace(/(ars|\$)+$/i, '');
  if (s[0] === '-' || s[0] === '−') { neg = true; s = s.slice(1); } else if (s[0] === '+') s = s.slice(1);
  if (s.endsWith('-')) { neg = true; s = s.slice(0, -1); }
  s = s.replace(/^\$+/, '');
  if (!/^\d[\d.,]*$/.test(s) || /[.,]$/.test(s)) return null;
  const pt = s.lastIndexOf('.'), co = s.lastIndexOf(',');
  let limpio;
  if (pt > -1 && co > -1) {                       // el último separador es el decimal
    const dec = pt > co ? '.' : ',';
    limpio = s.split(dec === '.' ? ',' : '.').join('').replace(dec, '.');
    if ((limpio.match(/\./g) || []).length > 1) return null;
  } else if (pt > -1 || co > -1) {
    const sep = pt > -1 ? '.' : ',';
    const partes = s.split(sep), ultimo = partes[partes.length - 1];
    if (partes.length > 2) limpio = partes.join('');                                                       // 1.234.567 → miles
    else if (ultimo.length === 3 && partes[0].length <= 3 && partes[0] !== '0') limpio = partes.join('');  // 1.234 → 1234 (miles)
    else limpio = partes[0] + '.' + ultimo;                                                                // 1234.56 / 1234,5 → decimal
  } else limpio = s;
  const n = Number(limpio);
  if (!isFinite(n)) return null;
  const r = Math.round(n * 100) / 100;
  return neg ? -r : r;
}

const _SI = ['si', 's', '1', 'x', 'true', 'verdadero', 'yes', 'y', 'contribuyente', 'propio', 'titular'];
const _NO = ['no', 'n', '0', 'false', 'falso', 'tercero', 'tercera', 'terceros', 'ajeno'];
function parsearSiNoImport(t) {   // true / false / null (vacío) / undefined (texto que no se entiende)
  const s = sinAcentos(t).trim();
  if (!s) return null;
  if (_SI.includes(s)) return true;
  if (_NO.includes(s)) return false;
  return undefined;
}

/* ── CSV: separador autodetectado (; tab , |), comillas, saltos de línea dentro de comillas ── */
function _contarCampos(linea, sep) {
  let n = 1, q = false, ini = true;
  for (let i = 0; i < linea.length; i++) {
    const ch = linea[i];
    if (q) { if (ch === '"') q = false; }
    else if (ch === '"' && ini) q = true;
    else if (ch === sep) { n++; ini = true; continue; }
    if (ch !== ' ' && ch !== '\t') ini = false;
  }
  return n;
}
function detectarSeparador(texto) {
  const lineas = texto.split(/\r\n|\n|\r/).filter(l => l.trim()).slice(0, 25);
  let mejor = ',', mejorPuntaje = 0;
  [';', '\t', ',', '|'].forEach(sep => {
    const freq = new Map();
    lineas.forEach(l => { const k = _contarCampos(l, sep) - 1; if (k > 0) freq.set(k, (freq.get(k) || 0) + 1); });
    let score = 0; freq.forEach(v => { if (v > score) score = v; });
    if (score > mejorPuntaje) { mejorPuntaje = score; mejor = sep; }
  });
  return mejor;
}
function parsearRegistrosCSV(texto, sep) {
  const filas = [];
  let campos = [], cur = '', q = false, linea = 1, inicio = 1;
  const cerrarCampo = () => { campos.push(cur.trim()); cur = ''; };
  const cerrarFila = () => { cerrarCampo(); if (campos.some(c => c !== '')) filas.push({ campos, linea: inicio }); campos = []; };
  for (let i = 0; i < texto.length; i++) {
    const ch = texto[i];
    if (q) {
      if (ch === '"') { if (texto[i + 1] === '"') { cur += '"'; i++; } else q = false; }
      else { cur += ch; if (ch === '\n') linea++; }
    } else if (ch === '"' && cur.trim() === '') { q = true; cur = ''; }
    else if (ch === sep) cerrarCampo();
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && texto[i + 1] === '\n') i++; cerrarFila(); linea++; inicio = linea; }
    else cur += ch;
  }
  cerrarFila();
  return { filas, comillasSinCerrar: q };
}

function _esEncabezado(campos) {
  const conDato = campos.some(c => c !== '' && (parsearFechaImport(c) || parsearImporteImport(c) !== null));
  return !conDato && campos.some(c => /[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(c));
}
function _mapearEncabezado(campos) {
  const idx = { fecha: -1, proveedor: -1, importe: -1, aNombre: -1 };
  campos.forEach((c, i) => {
    const t = sinAcentos(c).replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!t) return;
    if (idx.aNombre < 0 && /(a nombre|titular|contribuyente|tercero|deducible)/.test(t)) idx.aNombre = i;
    else if (idx.fecha < 0 && /^(fecha|date|periodo|emision|dia)/.test(t)) idx.fecha = i;
    else if (idx.importe < 0 && /(importe|monto|total|valor|precio)/.test(t)) idx.importe = i;
    else if (idx.proveedor < 0 && /(proveedor|concepto|detalle|descripcion|razon|emisor|denominacion|comercio|nombre|cliente|comprobante)/.test(t)) idx.proveedor = i;
  });
  return idx;
}
function _posicional(n) {
  if (n >= 4) return { fecha: 0, proveedor: 1, importe: 2, aNombre: 3 };
  if (n === 3) return { fecha: 0, proveedor: 1, importe: 2, aNombre: -1 };
  return { fecha: 0, proveedor: -1, importe: 1, aNombre: -1 };
}

/* Interpreta el texto de un archivo. Devuelve { filas, omitidas:[{linea,motivo,texto}], avisos:[] } */
function parsearCSVFacturas(texto) {
  const res = { filas: [], omitidas: [], avisos: [] };
  const limpio = String(texto || '').replace(/^\uFEFF/, '');
  if (!limpio.trim()) { res.avisos.push('el archivo no tiene contenido.'); return res; }
  const sep = detectarSeparador(limpio);
  const { filas, comillasSinCerrar } = parsearRegistrosCSV(limpio, sep);
  if (comillasSinCerrar) res.avisos.push('hay comillas sin cerrar: revisá que las filas se hayan leído bien.');
  if (!filas.length) return res;

  let idx = null, desde = 0, largoEnc = 0;
  if (_esEncabezado(filas[0].campos)) {
    desde = 1; largoEnc = filas[0].campos.length;
    const m = _mapearEncabezado(filas[0].campos);
    if (m.importe >= 0) idx = m;
    else res.avisos.push(`se tomó la primera fila como encabezado («${filas[0].campos.join(' | ').slice(0, 60)}») pero no se identificó la columna de importe: se usó el orden fecha, proveedor, importe.`);
  }
  let sinFecha = 0, fechaRara = 0, siNoRaro = 0, coma = 0;
  const omitir = (linea, motivo, campos) => res.omitidas.push({ linea, motivo, texto: campos.join(sep === '\t' ? ' ⇥ ' : sep + ' ').slice(0, 90) });

  for (let i = desde; i < filas.length; i++) {
    let { campos, linea } = filas[i];
    // "1.234,56" en un archivo separado por comas y sin comillas: la coma decimal partió el importe en dos columnas
    if (sep === ',') {
      const k = idx ? idx.importe : 2;
      const esperado = idx ? largoEnc : 3;
      if (campos.length === esperado + 1 && /^-?\d[\d.]*$/.test(campos[k] || '') && (idx ? /^\d{1,2}$/.test(campos[k + 1] || '') : /^\d{2}$/.test(campos[3] || ''))) {
        campos = campos.slice(0, k).concat([campos[k] + ',' + campos[k + 1]], campos.slice(k + 2)); coma++;
      }
    }
    if (campos.some(c => /^(sub)?totales?\b/i.test(c))) { omitir(linea, 'parece una fila de totales', campos); continue; }
    if (campos.length < 2) { omitir(linea, 'faltan columnas (se necesita al menos fecha e importe)', campos); continue; }
    const map = idx || _posicional(campos.length);
    const g = k => (k >= 0 && k < campos.length ? campos[k] : '');
    const fTxt = g(map.fecha), pTxt = g(map.proveedor), iTxt = g(map.importe), aTxt = g(map.aNombre);
    const importe = parsearImporteImport(iTxt);
    if (importe === null) { omitir(linea, iTxt === '' ? 'falta el importe' : `importe no reconocido («${iTxt.slice(0, 30)}»)`, campos); continue; }
    if (importe === 0) { omitir(linea, 'importe en cero', campos); continue; }
    if (importe < 0) { omitir(linea, 'importe negativo (¿nota de crédito?): cargala a mano si corresponde', campos); continue; }
    let periodo = parsearFechaImport(fTxt);
    if (!periodo) { if (fTxt) { periodo = fTxt.slice(0, 40); fechaRara++; } else { periodo = ''; sinFecha++; } }
    const sn = parsearSiNoImport(aTxt);
    if (sn === undefined) siNoRaro++;
    res.filas.push({ periodo, proveedor: (pTxt || '').slice(0, 120) || 'Sin especificar', importe, aNombre: sn === undefined ? null : sn, linea });
  }
  if (coma) res.avisos.push(`en ${coma} fila(s) se interpretó la coma decimal de importes como "1.234,56". Verificá los montos en la vista previa.`);
  if (sinFecha) res.avisos.push(`${sinFecha} fila(s) sin fecha: quedan con el período vacío (después lo completás con el lápiz).`);
  if (fechaRara) res.avisos.push(`${fechaRara} fila(s) con una fecha que no se reconoció: se guardó el texto tal cual.`);
  if (siNoRaro) res.avisos.push(`${siNoRaro} fila(s) con un valor de "a nombre" que no se entiende: elegí cómo marcarlas abajo.`);
  return res;
}

function marcarDuplicadasImport(filas, cliente) {
  const clave = (p, con, imp) => `${sinAcentos(p)}|${sinAcentos(con)}|${imp.toFixed(2)}`;
  const existentes = new Set((cliente.gastosARCA || []).map(g => clave(g.periodo || '', g.concepto || '', Number(g.importePropio) || 0)));
  const vistas = new Set();
  filas.forEach(f => {
    const k = clave(f.periodo, f.proveedor, f.importe);
    f.dup = existentes.has(k) ? 'existente' : vistas.has(k) ? 'repetida' : '';
    vistas.add(k);
    f.incluir = !f.dup;
    f.sinDato = f.aNombre === null;
    f.manual = false;
    if (f.aNombre === null) f.aNombre = true;   // por defecto "Contribuyente" (se puede cambiar abajo)
  });
}

/* ── Punto de entrada: sirve tanto para arrastrar y soltar como para el selector de archivos ── */
async function importarArchivosFacturas(fileList) {
  const dz = document.getElementById('dropzone-facturas');
  try {
    if (!clienteActualId || !getCliente(clienteActualId)) { mostrarToast('Abrí un cliente antes de importar facturas.', 'danger'); return; }
    if (bloqueadoPorPausa('importar facturas')) return;
    if (importacionEnCurso) { mostrarToast('Todavía se está procesando el archivo anterior. Esperá un instante.', 'danger'); return; }
    const archivos = Array.from(fileList || []).filter(Boolean);
    if (!archivos.length) { mostrarToast('No se detectó ningún archivo. Soltá un .csv o .txt (no texto ni enlaces).', 'danger'); return; }
    importacionEnCurso = true;
    if (dz) { dz.classList.add('procesando'); dz.setAttribute('aria-busy', 'true'); }
    const ctx = { clienteId: clienteActualId, archivos: [], omitidas: [], avisos: [], rechazados: [] };
    if (archivos.length > IMPORT_MAX_ARCHIVOS) ctx.avisos.push(`Soltaste ${archivos.length} archivos: se procesaron solo los primeros ${IMPORT_MAX_ARCHIVOS}.`);
    let filas = [];
    for (const f of archivos.slice(0, IMPORT_MAX_ARCHIVOS)) {
      const nombre = String(f && f.name || 'archivo');
      try {
        validarArchivoImportacion(f);
        const r = parsearCSVFacturas(await leerArchivoComoTexto(f));
        r.omitidas.forEach(o => ctx.omitidas.push({ ...o, archivo: nombre }));
        r.avisos.forEach(a => ctx.avisos.push(`${nombre}: ${a}`));
        if (!r.filas.length) ctx.rechazados.push({ nombre, motivo: 'no se encontró ningún comprobante válido' + (r.omitidas.length ? ` (${r.omitidas.length} fila(s) descartadas: ver detalle abajo)` : ' (revisá que tenga columnas fecha, proveedor e importe)') + '.' });
        else { ctx.archivos.push({ nombre, cantidad: r.filas.length }); r.filas.forEach(x => { x.archivo = nombre; }); filas = filas.concat(r.filas); }
      } catch (e) {
        ctx.rechazados.push({ nombre, motivo: e instanceof ErrorImportacion ? e.message : 'ocurrió un error inesperado al leerlo.' });
        if (!(e instanceof ErrorImportacion)) console.error('Importación:', e);
      }
    }
    const c = getCliente(ctx.clienteId);
    if (!c || clienteActualId !== ctx.clienteId) return;   // el usuario cambió de cliente mientras se leía: se descarta
    if (filas.length > IMPORT_MAX_FILAS) { ctx.avisos.push(`Se encontraron ${filas.length} comprobantes; se importan los primeros ${IMPORT_MAX_FILAS}. Dividí el archivo para cargar el resto.`); filas = filas.slice(0, IMPORT_MAX_FILAS); }
    if (!filas.length) {
      filasImportadasPendientes = []; importacionCtx = ctx;
      mostrarErrorImportacion(ctx);
      mostrarToast(ctx.rechazados.length === 1 ? `No se pudo importar «${ctx.rechazados[0].nombre}»: ${ctx.rechazados[0].motivo}` : 'No se pudo importar ninguno de los archivos. Mirá el detalle debajo.', 'danger');
      return;
    }
    marcarDuplicadasImport(filas, c);
    filasImportadasPendientes = filas; importacionCtx = ctx;
    mostrarResumenImportacion();
  } catch (e) {
    console.error('Error inesperado en la importación:', e);
    cancelarImportacionFacturas();
    mostrarToast('No se pudo completar la importación. No se guardó nada.', 'danger');
  } finally {
    importacionEnCurso = false;
    if (dz) { dz.classList.remove('procesando'); dz.removeAttribute('aria-busy'); }
  }
}

/* ── Vista previa ── */
function _bloqueAvisos(ctx) {
  let h = '';
  if (ctx.rechazados.length) h += `<div class="import-aviso import-error"><strong>Archivos que no se pudieron leer:</strong><ul>${ctx.rechazados.map(r => `<li><strong>«${esc(r.nombre)}»</strong> — ${esc(r.motivo)}</li>`).join('')}</ul></div>`;
  if (ctx.omitidas.length) {
    const mostrar = ctx.omitidas.slice(0, 15);
    h += `<details class="import-aviso"><summary>${ctx.omitidas.length} fila(s) descartada(s) — ver por qué</summary><ul>${mostrar.map(o => `<li>Línea ${o.linea}${ctx.archivos.length + ctx.rechazados.length > 1 ? ' de «' + esc(o.archivo) + '»' : ''}: ${esc(o.motivo)}${o.texto ? ' — <span style="opacity:.8">' + esc(o.texto) + '</span>' : ''}</li>`).join('')}${ctx.omitidas.length > mostrar.length ? `<li>…y ${ctx.omitidas.length - mostrar.length} más.</li>` : ''}</ul></details>`;
  }
  if (ctx.avisos.length) h += `<div class="import-aviso"><ul>${ctx.avisos.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>`;
  return h;
}
function mostrarErrorImportacion(ctx) {
  const cont = document.getElementById('import-resumen-wrap');
  if (!cont) return;
  cont.innerHTML = `<div class="import-resumen"><div class="import-resumen-titulo"><i class="ti ti-alert-triangle" style="color:var(--warning)"></i> No se importó ningún comprobante</div>
    ${_bloqueAvisos(ctx)}
    <div class="import-ultima">Formato esperado: una fila por comprobante con fecha, proveedor/concepto e importe (y opcionalmente "a nombre"), en un CSV o TXT separado por coma, punto y coma o tabulación.</div></div>`;
}
function mostrarResumenImportacion() {
  const cont = document.getElementById('import-resumen-wrap');
  if (!cont) return;
  const filas = filasImportadasPendientes, ctx = importacionCtx;
  if (!filas.length || !ctx) { cont.innerHTML = ''; return; }
  const hayDatoFaltante = filas.some(f => f.sinDato);
  const dups = filas.filter(f => f.dup).length;
  const nombres = ctx.archivos.map(a => `«${esc(a.nombre)}»`).join(', ');
  cont.innerHTML = `
    <div class="import-resumen">
      <div class="import-resumen-titulo"><i class="ti ti-file-check" style="color:var(--success)"></i> ${filas.length} comprobante(s) detectado(s) en ${nombres}</div>
      ${_bloqueAvisos(ctx)}
      ${dups ? `<div class="import-aviso import-info"><i class="ti ti-copy"></i> ${dups} comprobante(s) parecen <strong>ya cargados o repetidos</strong> (misma fecha, proveedor e importe): quedaron sin tildar. Tildalos si realmente son distintos.</div>` : ''}
      ${hayDatoFaltante ? `<div class="form-group" style="max-width:360px;margin-top:12px">
        <label for="import-default-anombre">Para las filas sin dato explícito, marcarlas como<span class="info-tip" tabindex="0"><span class="tip-bubble">Podés indicarlo fila por fila con el selector de la columna "A nombre", o elegir acá el valor por defecto para el resto.</span></span></label>
        <select id="import-default-anombre">
          <option value="si">Contribuyente (deducible)</option>
          <option value="no">Tercero (no deducible)</option>
        </select>
      </div>` : ''}
      <div class="import-scroll"><table>
        <thead><tr><th style="width:36px"><input type="checkbox" class="import-chk" data-todos="1" aria-label="Incluir todos"></th><th>Fecha</th><th>Proveedor / Concepto</th><th style="text-align:right">Importe</th><th>A nombre</th></tr></thead>
        <tbody>${filas.map((f, i) => `<tr class="${f.dup ? 'import-fila-dup' : ''}">
          <td><input type="checkbox" class="import-chk" data-idx="${i}" ${f.incluir ? 'checked' : ''} aria-label="Incluir esta fila"></td>
          <td>${esc(f.periodo || '—')}</td>
          <td>${esc(f.proveedor)}${f.dup ? ` <span class="badge badge-warning" style="margin-left:4px">${f.dup === 'existente' ? 'Ya cargada' : 'Repetida en el archivo'}</span>` : ''}</td>
          <td style="text-align:right;white-space:nowrap">${$m(f.importe)}</td>
          <td><select data-idx="${i}" aria-label="A nombre de">
            <option value="si" ${f.aNombre !== false ? 'selected' : ''}>Contribuyente</option>
            <option value="no" ${f.aNombre === false ? 'selected' : ''}>Tercero</option>
          </select></td>
        </tr>`).join('')}</tbody>
      </table></div>
      <div class="import-acciones">
        <strong id="import-total"></strong>
        <div class="import-btns">
          <button type="button" class="btn btn-secondary btn-sm" onclick="cancelarImportacionFacturas()">Descartar</button>
          <button type="button" class="btn btn-primary btn-sm" id="import-confirmar" onclick="confirmarImportacionFacturas()"><i class="ti ti-check"></i> <span>Agregar a Gastos ARCA</span></button>
        </div>
      </div>
      <div class="import-ultima">Se agregan como "Importe propio declarado", pendientes de conciliar contra lo que detecte ARCA, y quedan imputadas en la gestión por defecto (podés cambiarlo después con el lápiz de cada fila, sin importar si están a nombre del contribuyente o de un tercero).</div>
    </div>`;
  actualizarTotalesImportacion();
}
function actualizarTotalesImportacion() {
  const inc = filasImportadasPendientes.filter(f => f.incluir);
  const total = inc.reduce((s, f) => s + f.importe, 0);
  const el = document.getElementById('import-total');
  if (el) el.textContent = `${inc.length} de ${filasImportadasPendientes.length} seleccionado(s) · Total: ${$m(total)}`;
  const btn = document.getElementById('import-confirmar');
  if (btn) { btn.disabled = !inc.length; btn.querySelector('span').textContent = inc.length ? `Agregar ${inc.length} a Gastos ARCA` : 'Agregar a Gastos ARCA'; }
  const todos = document.querySelector('#import-resumen-wrap [data-todos]');
  if (todos) { todos.checked = inc.length === filasImportadasPendientes.length; todos.indeterminate = inc.length > 0 && inc.length < filasImportadasPendientes.length; }
}
/* Un único listener delegado sobre el resumen (checkboxes, selectores y el valor por defecto) */
function onCambioResumenImportacion(e) {
  const t = e.target, filas = filasImportadasPendientes, cont = document.getElementById('import-resumen-wrap');
  if (!t || !filas.length || !cont) return;
  if (t.matches('[data-todos]')) {
    filas.forEach(f => { f.incluir = t.checked; });
    cont.querySelectorAll('input.import-chk[data-idx]').forEach(x => { x.checked = t.checked; });
  } else if (t.matches('input.import-chk[data-idx]')) {
    const f = filas[+t.dataset.idx]; if (f) f.incluir = t.checked;
  } else if (t.matches('select[data-idx]')) {
    const f = filas[+t.dataset.idx]; if (f) { f.aNombre = t.value !== 'no'; f.manual = true; }
  } else if (t.id === 'import-default-anombre') {
    const valor = t.value !== 'no';
    filas.forEach((f, i) => { if (f.sinDato && !f.manual) { f.aNombre = valor; const s = cont.querySelector(`select[data-idx="${i}"]`); if (s) s.value = valor ? 'si' : 'no'; } });
  } else return;
  actualizarTotalesImportacion();
}
function cancelarImportacionFacturas() {
  filasImportadasPendientes = [];
  importacionCtx = null;
  const cont = document.getElementById('import-resumen-wrap');
  if (cont) cont.innerHTML = '';
}
function confirmarImportacionFacturas() {
  const ctx = importacionCtx;
  const aAgregar = filasImportadasPendientes.filter(f => f.incluir);
  if (!ctx || !filasImportadasPendientes.length) return;
  if (ctx.clienteId !== clienteActualId) { cancelarImportacionFacturas(); mostrarToast('Esa importación era de otro cliente: se descartó para no mezclar datos.', 'danger'); return; }
  const c = getCliente(ctx.clienteId);
  if (!c) { cancelarImportacionFacturas(); mostrarToast('El cliente ya no existe.', 'danger'); return; }
  if (bloqueadoPorPausa('importar facturas')) return;
  if (!aAgregar.length) { mostrarToast('No hay comprobantes seleccionados para agregar.', 'danger'); return; }
  if (!Array.isArray(c.gastosARCA)) c.gastosARCA = [];
  const largoPrevio = c.gastosARCA.length;
  aAgregar.forEach(f => {
    c.gastosARCA.push({ id: generarId('a'), periodo: f.periodo || '', concepto: f.proveedor, importePropio: f.importe, importeARCA: 0, aNombre: f.aNombre !== false, imputar: true, observacion: 'Importado automáticamente desde archivo.' });
  });
  if (!guardarClientes()) { c.gastosARCA.length = largoPrevio; return; }   // no se pudo persistir: revertimos y el resumen queda para reintentar
  const total = aAgregar.reduce((s, f) => s + f.importe, 0);
  cancelarImportacionFacturas();
  renderClienteActual();
  mostrarToast(`Se agregaron ${aAgregar.length} comprobante(s) por ${$m(total)} a Gastos ARCA.`, 'success');
}

/* ── Dropzone: eventos registrados por JS ──
   Contador de dragenter/dragleave (no parpadea al pasar sobre los hijos), solo reacciona a
   archivos (no a texto arrastrado), muestra el cursor de "copiar" y avisa si se suelta algo
   que no es un archivo. También funciona con teclado (Enter / Espacio). */
(function initDropzoneFacturas() {
  const dz = document.getElementById('dropzone-facturas'), input = document.getElementById('input-facturas'), resumen = document.getElementById('import-resumen-wrap');
  if (!dz || !input) return;
  let prof = 0;
  const tieneArchivos = e => !!(e.dataTransfer && e.dataTransfer.types && Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') > -1);
  dz.addEventListener('dragenter', e => { if (!tieneArchivos(e)) return; e.preventDefault(); prof++; dz.classList.add('arrastrando'); });
  dz.addEventListener('dragover', e => { if (!tieneArchivos(e)) return; e.preventDefault(); try { e.dataTransfer.dropEffect = 'copy'; } catch (err) {} });
  dz.addEventListener('dragleave', e => { if (!tieneArchivos(e)) return; prof = Math.max(0, prof - 1); if (!prof) dz.classList.remove('arrastrando'); });
  dz.addEventListener('drop', e => {
    e.preventDefault(); prof = 0; dz.classList.remove('arrastrando');
    const files = e.dataTransfer && e.dataTransfer.files;
    if (!files || !files.length) { mostrarToast('No se detectó ningún archivo: soltaste texto o un enlace. Arrastrá un .csv o .txt desde tu computadora.', 'danger'); return; }
    importarArchivosFacturas(files);
  });
  dz.addEventListener('click', () => { if (!importacionEnCurso) input.click(); });
  dz.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!importacionEnCurso) input.click(); } });
  input.addEventListener('change', () => { const files = Array.from(input.files || []); input.value = ''; if (files.length) importarArchivosFacturas(files); });
  if (resumen) resumen.addEventListener('change', onCambioResumenImportacion);
})();

/* ── Archivo de la credencial de pago: solo se guarda el nombre, pero se valida al elegirlo ── */
(function initCredencialArchivo() {
  const inp = document.getElementById('cc-archivo');
  if (!inp) return;
  inp.addEventListener('change', () => {
    const f = inp.files && inp.files[0];
    if (!f) return;
    if (!['pdf', 'jpg', 'jpeg', 'png'].includes(extensionDe(f.name))) { mostrarToast(`«${f.name}» no sirve como credencial: elegí un PDF, JPG o PNG.`, 'danger'); inp.value = ''; return; }
    if (f.size > 15 * 1024 * 1024) { mostrarToast(`«${f.name}» pesa ${tamanioLegible(f.size)}: el máximo es 15 MB.`, 'danger'); inp.value = ''; }
  });
})();

/* ── TABLA GASTOS FIJOS ── */
function renderTablaGastosFijos(c) {
  const tbody = document.getElementById('tabla-gastos-fijos');
  const lista = c.gastosFijos || [];
  if(!lista.length){ tbody.innerHTML=`<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:22px">Sin gastos fijos cargados.</td></tr>`; }
  else {
    tbody.innerHTML = lista.map(g=>{
      return `<tr style="${g.activo?'':'opacity:.5'}">
        <td><strong>${g.concepto}</strong></td>
        <td><span class="badge badge-neutral">${CATS_GF[g.categoria]||g.categoria}</span></td>
        <td>${$m(g.importe)}</td>
        <td style="font-size:12px;color:var(--text-muted)">${g.observacion||'—'}</td>
        <td><span class="badge ${g.activo?'badge-success':'badge-neutral'}">${g.activo?'Activo':'Inactivo'}</span></td>
        <td style="white-space:nowrap">
          <button class="icon-btn" onclick="abrirModalEditarGastoFijo('${g.id}')"><i class="ti ti-pencil"></i></button>
          <button class="icon-btn icon-btn-danger" onclick="eliminarGastoFijo('${g.id}')"><i class="ti ti-trash"></i></button>
        </td>
      </tr>`;
    }).join('');
  }
  const total = lista.filter(g=>g.activo).reduce((s,g)=>s+(Number(g.importe)||0),0);
  document.getElementById('total-gastos-fijos').textContent = $m(total);
}

/* ── ESTADO DE RESULTADOS ── */
function renderEstadoResultados(c, kpis) {
  document.getElementById('er-ingresos').textContent = $m(kpis.ing12);
  document.getElementById('er-gastos').textContent = $m(kpis.gas12);
  document.getElementById('er-fijos').textContent = $m(kpis.gastosFijos);
  const neto = kpis.ing12 - kpis.gas12;
  document.getElementById('er-neto').textContent = (neto>=0?'+':'')+$m(neto);
  document.getElementById('er-neto').style.color = neto>=0?'var(--success)':'var(--danger)';
  const margen = kpis.ing12>0 ? (neto/kpis.ing12*100).toFixed(1)+'%' : '—';
  document.getElementById('er-margen').textContent = margen;
  const tbody = document.getElementById('tabla-er');
  const p12 = getUltimos12();
  const fijos = kpis.gastosFijos;
  let html = p12.map(p=>{
    const d=getDatosMes(c,p.key);
    const ing=Number(d.ingresos)||0, gas=Number(d.gastos)||0;
    const res=ing-gas-fijos;
    const margenM = ing>0 ? Math.round((res/ing)*100)+'%' : '—';
    const col=res>0?'var(--success)':res<0?'var(--danger)':'var(--text-muted)';
    return `<tr>
      <td>${p.label}</td>
      <td>${ing?$m(ing):'—'}</td>
      <td>${gas?$m(gas):'—'}</td>
      <td style="color:var(--text-secondary)">${$m(fijos)}</td>
      <td style="color:${col};font-weight:${ing?'600':'400'}">${ing?(res>0?'+':'')+$m(res):'—'}</td>
      <td>${ing?`<span style="color:${res>=0?'var(--success)':'var(--danger)'}">${margenM}</span>`:'—'}</td>
    </tr>`;
  }).join('');
  tbody.innerHTML = html;
}

/* ── TABLA TOPES ── */
function renderTablaTopes(c) {
  const tbody = document.getElementById('tabla-topes');
  tbody.innerHTML = TOPES_MONOTRIBUTO.map(t=>{
    const es = t[0]===c.parametros.categoria;
    return `<tr class="${es?'row-current':''}">
      <td><strong>${t[0]}</strong>${es?' <span class="badge badge-accent" style="font-size:10px">Actual</span>':''}</td>
      <td>${$m(t[1])}</td>
      <td>${t[2]} m²</td>
      <td>${t[3].toLocaleString('es-AR')} kWh</td>
      <td>${$m(t[4])}</td>
      <td>${$m(t[5])}</td>
      <td>${$m(t[6])}</td>
    </tr>`;
  }).join('');
}

/* ── TABLA IPC ── */
function renderTablaIPC() {
  const tbody = document.getElementById('tabla-ipc');
  if(!tbody) return;
  const ipcPct = parseFloat(document.getElementById('ipc-tabla-pct')?.value) || 4.5;
  const factor3  = Math.pow(1+ipcPct/100, 3);
  const factor6  = Math.pow(1+ipcPct/100, 6);
  const factor12 = Math.pow(1+ipcPct/100, 12);
  const c = getCliente(clienteActualId);
  tbody.innerHTML = TOPES_MONOTRIBUTO.map(t=>{
    const es = c && t[0]===c.parametros.categoria;
    return `<tr class="${es?'row-current':''}">
      <td><strong>${t[0]}</strong>${es?' <span class="badge badge-accent" style="font-size:10px">Actual</span>':''}</td>
      <td>${$m(t[1])}</td>
      <td style="color:var(--warning-text)">${$m(t[1]*factor3)}</td>
      <td style="color:var(--warning-text)">${$m(t[1]*factor6)}</td>
      <td style="color:var(--danger-text)">${$m(t[1]*factor12)}</td>
      <td>${$m(t[5])}</td>
      <td style="color:var(--warning-text)">${$m(t[5]*factor6)}</td>
    </tr>`;
  }).join('');
}

/* ── IPC EN VIVO (INDEC vía datos.gob.ar) ──
   API de series de tiempo del Gobierno: pública, gratuita, sin clave y con CORS
   abierto, así que funciona abriendo el HTML directo desde el disco. Se pide el
   índice IPC Nivel General Nacional (base dic-2016) y la variación mensual se
   calcula acá. El resultado se cachea en localStorage (clave aparte de la de
   clientes) para no pedirlo en cada apertura y para tener dato sin internet. */
const IPC_VIVO_KEY = 'monocontrol_ipc_indec';
const IPC_VIVO_URL = 'https://apis.datos.gob.ar/series/api/series/?ids=145.3_INGNACNAL_DICI_M_15&last=14&format=json&metadata=none';
const IPC_VIVO_VIGENCIA_MS = 12 * 3600 * 1000;
const MESES_ES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
let _ipcVivoCargando = false;

function leerIPCVivoCache() {
  try { return JSON.parse(localStorage.getItem(IPC_VIVO_KEY) || 'null'); } catch(e) { return null; }
}
function nombreMesIPC(key) {
  const [a, m] = key.split('-');
  return `${MESES_ES[Number(m)-1]} ${a}`;
}
function pctIPC(v) { return (v*100).toLocaleString('es-AR', {minimumFractionDigits:1, maximumFractionDigits:1}) + '%'; }

/* Vuelve a dibujar lo que depende de la inflación (proyección de recategorización e Inicio). */
function refrescarVistasInflacion() {
  _memoLimpiar();
  renderRecatInicio();
  const c = clienteActualId && getCliente(clienteActualId);
  if (!c) return;
  if (tabActivaId === 'tab-recateg') renderProyeccionRecat(c);
  if (tabActivaId === 'tab-dashboard') renderAlertas(c, calcularKPIs(c));
}
async function actualizarIPCVivo(forzar) {
  const cache = leerIPCVivoCache();
  if (!forzar && cache && Date.now() - cache.bajadoEn < IPC_VIVO_VIGENCIA_MS) { renderIPCVivo(); return; }
  if (_ipcVivoCargando) return;
  _ipcVivoCargando = true;
  const btn = document.getElementById('ipc-vivo-btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="ti ti-loader-2"></i> Bajando...'; }
  try {
    const res = await fetch(IPC_VIVO_URL);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    const serie = (json.data || []).filter(d => d[1] != null).sort((a, b) => a[0] < b[0] ? -1 : 1);
    if (serie.length < 2) throw new Error('sin datos');
    const variaciones = [];
    for (let i = 1; i < serie.length; i++) {
      variaciones.push({ mes: serie[i][0].slice(0, 7), valor: serie[i][1] / serie[i-1][1] - 1 });
    }
    try { localStorage.setItem(IPC_VIVO_KEY, JSON.stringify({ variaciones, bajadoEn: Date.now() })); } catch(e) {}
    /* ¿llegó un mes nuevo? → el estimado pasa a real: se recalculan las proyecciones en pantalla */
    const antes = cache?.variaciones?.[cache.variaciones.length - 1]?.mes;
    const ahora = variaciones[variaciones.length - 1];
    if (antes !== ahora.mes) {
      refrescarVistasInflacion();
      if (antes && !forzar) mostrarToast(`El INDEC publicó la inflación de ${nombreMesIPC(ahora.mes)}: ${pctIPC(ahora.valor)}. Se actualizaron las proyecciones.`, 'success');
    }
    if (forzar) mostrarToast('Inflación del INDEC actualizada.', 'success');
  } catch (e) {
    if (forzar) mostrarToast('No se pudo bajar el dato del INDEC. Revisá la conexión a internet.', 'danger');
  } finally {
    _ipcVivoCargando = false;
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="ti ti-refresh"></i> Actualizar'; }
    renderIPCVivo();
  }
}

function resumenIPCVivo() {
  const cache = leerIPCVivoCache();
  const v = cache?.variaciones;
  if (!v || !v.length) return null;
  const ultimo = v[v.length - 1];
  const ult3 = v.slice(-3);
  const prom3 = ult3.reduce((s, x) => s + x.valor, 0) / ult3.length;
  const ult12 = v.slice(-12);
  const acum12 = ult12.reduce((f, x) => f * (1 + x.valor), 1) - 1;
  return { ultimo, prom3, acum12, meses12: ult12.length, bajadoEn: cache.bajadoEn };
}

function renderIPCVivo() {
  const cuerpo = document.getElementById('ipc-vivo-cuerpo');
  if (!cuerpo) return;
  const r = resumenIPCVivo();
  const acciones = document.getElementById('ipc-vivo-acciones');
  const fuente = document.getElementById('ipc-vivo-fuente');
  if (!r) {
    cuerpo.innerHTML = 'Todavía no se bajó el dato. Tocá <strong>Actualizar</strong> (necesita conexión a internet).';
    acciones.style.display = 'none';
    fuente.textContent = '';
    return;
  }
  cuerpo.innerHTML = `<span class="ipc-auto-badge"><i class="ti ti-circle-check"></i> Último dato: ${nombreMesIPC(r.ultimo.mes)}</span>
    <div style="margin-top:10px">La inflación de <strong>${nombreMesIPC(r.ultimo.mes)}</strong> fue de <strong>${pctIPC(r.ultimo.valor)}</strong>.
    El promedio de los últimos 3 meses es <strong>${pctIPC(r.prom3)}</strong> mensual y en los últimos ${r.meses12} meses acumuló <strong>${pctIPC(r.acum12)}</strong>.</div>`;
  acciones.style.display = '';
  const cuando = new Date(r.bajadoEn).toLocaleString('es-AR', {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'});
  fuente.textContent = `Fuente: INDEC, IPC Nivel General Nacional (datos.gob.ar). Consultado el ${cuando}.`;
}

function usarIPCVivo(modo) {
  const r = resumenIPCVivo();
  if (!r) return;
  const pct = ((modo === 'prom3' ? r.prom3 : r.ultimo.valor) * 100).toFixed(2);
  document.getElementById('ipc-mensual').value = pct;
  document.getElementById('ipc-tabla-pct').value = pct;
  calcularIPC();
  renderTablaIPC();
  mostrarToast(`Se cargó ${pct.replace('.', ',')}% mensual en las calculadoras.`, 'success');
}

/* ── CALCULADORA IPC ── */
function calcularIPC() {
  const base = parseFloat(document.getElementById('ipc-base').value) || 0;
  const ipc = parseFloat(document.getElementById('ipc-mensual').value) || 0;
  const meses = parseInt(document.getElementById('ipc-meses').value) || 0;
  if(!base || !ipc || !meses) {
    document.getElementById('ipc-resultado').textContent = '—';
    document.getElementById('ipc-variacion').textContent = '';
    document.getElementById('ipc-acumulado').textContent = '—';
    return;
  }
  const factor = Math.pow(1+ipc/100, meses);
  const proyectado = base * factor;
  const variacion = proyectado - base;
  const acu = ((factor-1)*100).toFixed(1);
  document.getElementById('ipc-resultado').textContent = $m(proyectado);
  document.getElementById('ipc-variacion').textContent = `+${$m(variacion)} respecto al valor base`;
  document.getElementById('ipc-acumulado').textContent = acu + '%';
}

/* ── FICHA ── */
function renderFicha(c, kpis) {
  const f=c.ficha, p=c.parametros;
  const mora=estaEnMora(c);
  const ini=inicialesDe(f.razonSocial);
  const avFicha=document.getElementById('ficha-iniciales');
  avFicha.textContent=ini;
  avFicha.style.setProperty('--h', hueCliente(c.id||f.razonSocial));
  document.getElementById('ficha-nombre').innerHTML=(f.razonSocial||'Sin nombre')+(c.esEjemplo?' <span class="badge badge-accent"><i class="ti ti-flask" style="font-size:10px"></i> Demo</span>':'');
  document.getElementById('ficha-cuit-cat').textContent=`CUIT ${f.cuit||'—'} · Monotributista cat. ${p.categoria}`;
  const pausado=!!c.pausado?.activo;
  const badge=document.getElementById('ficha-badge-estado');
  if(pausado){
    badge.className='badge badge-pausado';
    badge.title=c.pausado.motivo||'';
    badge.innerHTML=`<i class="ti ti-player-pause" style="font-size:11px"></i> Pausado${c.pausado.fecha?' desde '+fFecha(c.pausado.fecha):''}`;
  } else {
    badge.className='badge '+(mora?'badge-danger':'badge-success');
    badge.title='';
    badge.innerHTML=`<span class="dot${mora?' dot-danger':''}"></span> ${mora?'En mora':'Al día'}`;
  }
  const btnPausa=document.getElementById('btn-pausa-ficha');
  if(btnPausa) btnPausa.innerHTML=pausado?'<i class="ti ti-player-play"></i> Reanudar':'<i class="ti ti-player-pause"></i> Pausar';
  /* Fila de la ficha con el valor escapado y, si corresponde, de dónde salió (ARCA con su fecha, o a mano) */
  const orig=c.fichaOrigen||{};
  const marca=campo=>{ const o=orig[campo]; if(!o) return '';
    return o.fuente==='arca' ? `<span class="dato-origen arca" title="Dato traído de ARCA"><i class="ti ti-cloud-check"></i> ARCA ${fFecha(o.fecha)}</span>`
      : `<span class="dato-origen manual" title="Lo cargaste a mano: una actualización desde ARCA no lo pisa sin preguntarte"><i class="ti ti-pencil"></i> a mano</span>`; };
  const fila=(label, valor, campo, html)=>`<div class="ficha-row"><span class="ficha-label">${label}</span><span>${html ? valor : (valor ? esc(valor) : '—')}${campo ? marca(campo) : ''}</span></div>`;
  document.getElementById('ficha-datos').innerHTML=
    fila('Razón social', f.razonSocial)+
    fila('CUIT', f.cuit)+
    fila('CUIL', f.cuil)+
    fila('DNI', f.dni, 'dni')+
    fila('Estado registral', ESTADOS_REGISTRALES[f.estadoRegistral]||'', 'estadoRegistral')+
    fila('Inicio de actividad', fFecha(f.inicioActividad), 'inicioActividad', true);
  document.getElementById('ficha-contacto').innerHTML=
    fila('Teléfono', f.telefono, 'telefono')+
    (f.telefonosOtros ? fila('Otros teléfonos', f.telefonosOtros) : '')+
    fila('Email', f.email, 'email')+
    (f.emailsOtros ? fila('Otros mails', f.emailsOtros) : '')+
    fila('Domicilio fiscal', f.domicilioFiscal, 'domicilioFiscal')+
    fila('Domicilio real', f.domicilioReal);
  renderEstadoArca(c); renderConflictosArca(c); renderHistorialArca(c);
  const cuota=getCuota(c);
  const tope=getTope(p.categoria);
  const pctSup=tope[2]>0?Math.round(((Number(p.superficieAfectada)||0)/tope[2])*100):0;
  const sSup=sem(pctSup);
  const dRecat=diasHasta(p.proximaRecategorizacion);
  const urg=dRecat!==null&&dRecat>=0&&dRecat<=30;
  const codArca=c.arcaActividades||[];
  const codPrincipal=codArca.find(a=>a.principal)||codArca[0];
  const resumenCodArca=codArca.length
    ? `${codArca.length} código${codArca.length>1?'s':''} cargado${codArca.length>1?'s':''}${codPrincipal?` — ppal. <strong>${codPrincipal.codigo}</strong>${codPrincipal.descripcion?' ('+codPrincipal.descripcion+')':''}`:''}`
    : 'Sin códigos cargados';
  document.getElementById('ficha-impositiva').innerHTML=`
    <div class="ficha-row"><span class="ficha-label">Régimen</span><span>Monotributo</span></div>
    <div class="ficha-row"><span class="ficha-label">Categoría</span><span><strong>${p.categoria}</strong> — ${p.tipoActividad==='bienes'?'Venta de bienes':'Servicios'}${marca('p.categoria')}</span></div>
    <div class="ficha-row"><span class="ficha-label">Cuota mensual</span><span>${$m(cuota)}</span></div>
    ${fila('Actividad principal', f.actividadPrincipal, 'actividadPrincipal')}
    ${fila('Actividades secundarias', f.actividadesSecundarias, 'actividadesSecundarias')}
    <div class="ficha-row"><span class="ficha-label">Códigos de actividad (ARCA)</span><span>${resumenCodArca} <button type="button" class="link-edit" style="margin-left:6px" onclick="abrirModalCodigosARCA()"><i class="ti ti-list-details"></i> Ver todos</button></span></div>
    <div class="ficha-row"><span class="ficha-label">Superficie afectada</span><span>${p.superficieAfectada||0} m² <span class="badge ${sSup.badge}" style="margin-left:6px">${pctSup}% del tope</span></span></div>
    <div class="ficha-row"><span class="ficha-label">Próxima recategorización</span><span style="${urg?'color:var(--warning-text);font-weight:700':''}">${fFecha(p.proximaRecategorizacion)}${urg?' <span class="badge badge-warning" style="margin-left:6px">¡Urgente!</span>':''}</span></div>
    ${fila('Obra social', f.obraSocial, 'obraSocial')}
    ${fila('CBU débito', f.cbu, 'cbu')}
    ${fila('Banco / Alias', f.banco, 'banco')}`;
  /* "Clave fiscal" es solo el nivel; si quedó otro texto de antes, no se muestra (podría ser una contraseña) */
  const claveTxt = !f.claveFiscal ? '' : /^Nivel [1-4]$/.test(f.claveFiscal) ? f.claveFiscal : 'Texto anterior oculto: abrí Editar y elegí el nivel';
  document.getElementById('ficha-claves').innerHTML=
    fila('Clave fiscal ARCA (nivel)', claveTxt)+
    fila('Usuario ARBA / Rentas Prov.', f.usuarioARBA)+
    fila('Rentas municipal', f.rentasMunicipal)+
    fila('Otros accesos', f.otrosAccesos);
  document.getElementById('ficha-notas-internas').textContent=f.notasInternas||'Sin notas internas.';
  document.getElementById('ficha-observaciones').textContent=f.observaciones||'Sin observaciones cargadas.';
}

const ESTADOS_REGISTRALES = { activo: 'Activo en el Monotributo', baja: 'Dado de baja', excluido: 'Excluido del Monotributo', otro: 'Otro régimen' };
/* Chip de la cabecera: hace cuánto se actualizó desde ARCA y cómo salió la última lectura */
function renderEstadoArca(c) {
  const cont = document.getElementById('ficha-arca-estado'); if (!cont) return;
  if (c.esEjemplo) { cont.innerHTML = ''; return; }
  /* el chip habla de la lectura completa (ventana de ARCA); la consulta oficial solo trae la constancia */
  const u = (c.arcaHistorial || []).find(h => h.fuente !== 'oficial');
  const fecha = u ? u.fecha.slice(0, 10) : c.arcaActualizado;
  if (!fecha) { cont.innerHTML = `<span class="arca-estado-chip nunca"><i class="ti ti-cloud-off"></i> Nunca se actualizó desde ARCA</span>`; return; }
  const d = -diasHasta(fecha);
  const hace = d <= 0 ? 'hoy' : d === 1 ? 'ayer' : `hace ${d} días`;
  const est = u ? u.estado : 'completo';
  const clase = est === 'error' ? 'error' : est === 'parcial' || d > 45 ? 'parcial' : 'ok';
  /* las actualizaciones de antes del historial no saben si fueron completas: solo se muestra la fecha */
  const detalle = !u ? '' : est === 'error' ? 'no se pudo aplicar' : est === 'parcial' ? `parcial${u.faltaron?.length ? ': faltó ' + u.faltaron.join(', ').toLowerCase() : ''}` : 'completa';
  cont.innerHTML = `<span class="arca-estado-chip ${clase}" title="Última actualización desde ARCA: ${fFecha(fecha)}${d > 45 ? ' (conviene actualizar)' : ''}"><i class="ti ${clase === 'ok' ? 'ti-cloud-check' : clase === 'error' ? 'ti-cloud-x' : 'ti-cloud-exclamation'}"></i> ARCA: ${hace}${detalle ? ' · ' + esc(detalle) : ''}</span>`;
}
function renderConflictosArca(c) {
  const cont = document.getElementById('ficha-arca-conflictos'); if (!cont) return;
  const L = c.arcaConflictos || [];
  const ver = (campo, v) => campo === 'estadoRegistral' ? (ESTADOS_REGISTRALES[v] || v) : /fecha|inicioActividad|proximaRecategorizacion/i.test(campo) && /^\d{4}-\d{2}-\d{2}$/.test(v) ? fFecha(v) : v;
  if (!L.length) { cont.innerHTML = ''; return; }
  cont.innerHTML = `<div class="alert alert-warning" style="margin:0 0 16px;display:block">
    <div style="display:flex;gap:8px;align-items:center;margin-bottom:4px"><i class="ti ti-git-compare"></i><strong>ARCA trae ${L.length === 1 ? 'un dato distinto' : L.length + ' datos distintos'} de lo que cargaste a mano</strong></div>
    <div style="font-size:12.5px;margin-bottom:6px">No se cambió nada: elegí cuál queda en cada caso.</div>
    ${L.map(x => `<div class="conflicto-arca"><div class="valores"><strong style="color:var(--text-primary)">${esc(x.etiqueta)}</strong>
        <span><i class="ti ti-pencil"></i> Tuyo: ${esc(ver(x.campo, x.manual))}</span><span><i class="ti ti-cloud"></i> ARCA (${fFecha(x.fecha)}): ${esc(ver(x.campo, x.arca))}</span></div>
      <div class="acciones"><button type="button" class="btn btn-secondary btn-sm" onclick="resolverConflictoArca('${esc(x.campo)}', false)">Dejar el mío</button>
        <button type="button" class="btn btn-primary btn-sm" onclick="resolverConflictoArca('${esc(x.campo)}', true)">Usar el de ARCA</button></div></div>`).join('')}
  </div>`;
}
function renderHistorialArca(c) {
  const cont = document.getElementById('ficha-historial-arca'); if (!cont) return;
  const H = c.arcaHistorial || [];
  if (!H.length) {
    cont.innerHTML = `<div style="font-size:13px;color:var(--text-secondary);padding:6px 0 10px">${c.arcaActualizado ? `La última actualización fue el ${fFecha(c.arcaActualizado)}, antes de que la app guardara el historial. ` : ''}Desde la próxima actualización desde ARCA, acá queda anotado qué se leyó y qué cambió cada vez.</div>`;
    return;
  }
  const insignia = { completo: '<span class="badge badge-success">Completa</span>', parcial: '<span class="badge badge-warning">Parcial</span>', error: '<span class="badge badge-danger">Con error</span>' };
  const ver = (campo, v) => campo === 'estadoRegistral' ? (ESTADOS_REGISTRALES[v] || v) : /^\d{4}-\d{2}-\d{2}$/.test(v) ? fFecha(v) : v;
  cont.innerHTML = `<div class="historial-arca">${H.map((h, i) => {
    const fh = new Date(h.fecha);
    const cuando = `${fFecha(h.fecha.slice(0, 10))} ${String(fh.getHours()).padStart(2, '0')}:${String(fh.getMinutes()).padStart(2, '0')}`;
    const n = (h.cambios || []).length;
    const resumen = h.estado === 'error' ? 'No se aplicó nada' : n ? `${n} dato${n > 1 ? 's' : ''} cambiado${n > 1 ? 's' : ''}` : 'Sin cambios en la ficha';
    return `<details class="historial-item"${i === 0 ? ' open' : ''}><summary><i class="ti ti-chevron-right"></i><strong>${cuando}</strong>${h.fuente === 'oficial' ? '<span class="badge badge-accent"><i class="ti ti-shield-check" style="font-size:10px"></i> Servicio oficial</span>' : (insignia[h.estado] || '')}<span class="resumen">${resumen}${h.conflictos?.length ? ` · ${h.conflictos.length} diferencia(s) con lo tuyo` : ''}</span></summary>
      <div class="historial-cuerpo">
        ${n ? `<div><strong>Qué cambió</strong><ul>${h.cambios.map(x => `<li>${esc(x.etiqueta)}: ${x.antes !== '' && x.antes != null ? `<span class="cambio-antes">${esc(ver(x.campo, x.antes))}</span> → ` : ''}<strong>${esc(ver(x.campo, x.despues))}</strong></li>`).join('')}</ul></div>` : ''}
        ${h.conflictos?.length ? `<div><strong>No se pisó (lo cargaste a mano)</strong>: ${esc(h.conflictos.join(', '))}.</div>` : ''}
        <div><strong>Se leyó</strong>: ${esc((h.leidos || []).join(', ') || 'nada')}.</div>
        ${h.faltaron?.length ? `<div style="color:var(--warning-text)"><strong>Faltó</strong>: ${esc(h.faltaron.join(', '))}.</div>` : ''}
        ${(h.avisos || []).map(a => `<div style="color:var(--warning-text)"><i class="ti ti-alert-triangle"></i> ${esc(a)}</div>`).join('')}
        ${h.error ? `<div style="color:var(--danger-text)"><i class="ti ti-alert-circle"></i> Error: ${esc(h.error)}. El cliente quedó como estaba.</div>` : ''}
      </div></details>`;
  }).join('')}</div>`;
}

/* ── MODALES ── */
function abrirModal(id){ document.getElementById(id).classList.add('modal-open'); }
function cerrarModal(id){ document.getElementById(id).classList.remove('modal-open'); }
document.addEventListener('keydown', e=>{ if(e.key==='Escape') document.querySelectorAll('.modal-overlay.modal-open').forEach(m=>m.classList.remove('modal-open')); });

/* ── TOOLTIPS DE AYUDA (globito flotante, ver #tip-float en el CSS) ──
   Antes cada .tip-bubble se posicionaba con position:absolute dentro de su
   propio contenedor, así que cualquier ancestro con overflow (las tarjetas
   .kpi o el .modal-body con scroll) lo recortaba. Ahora hay un único globito
   fijo (#tip-float) que se reposiciona con getBoundingClientRect(), por eso
   nunca queda tapado ni cortado, esté donde esté el ícono "?". */
(function initTooltips(){
  const floatEl = document.getElementById('tip-float');
  if(!floatEl) return;
  let iconActivo = null;

  function ubicarTip(icon){
    const bubble = icon.querySelector('.tip-bubble');
    if(!bubble) return;
    floatEl.textContent = bubble.textContent.trim();
    floatEl.classList.add('tip-float-show');
    const r = icon.getBoundingClientRect();
    const fw = floatEl.offsetWidth, fh = floatEl.offsetHeight;
    let left = r.left + r.width/2 - fw/2;
    left = Math.max(8, Math.min(left, window.innerWidth - fw - 8));
    let top = r.top - fh - 10;
    if(top < 8) top = r.bottom + 10;
    floatEl.style.left = left + 'px';
    floatEl.style.top = top + 'px';
  }
  function ocultarTip(){ floatEl.classList.remove('tip-float-show'); iconActivo = null; }

  document.addEventListener('mouseover', e=>{
    const icon = e.target.closest('.info-tip');
    if(icon && icon !== iconActivo){ iconActivo = icon; ubicarTip(icon); }
  });
  document.addEventListener('mouseout', e=>{
    const icon = e.target.closest('.info-tip');
    if(icon && !icon.contains(e.relatedTarget)) ocultarTip();
  });
  document.addEventListener('focusin', e=>{
    const icon = e.target.closest('.info-tip');
    if(icon){ iconActivo = icon; ubicarTip(icon); }
  });
  document.addEventListener('focusout', e=>{
    if(e.target.closest('.info-tip')) ocultarTip();
  });
  window.addEventListener('scroll', ()=>{ if(iconActivo) ubicarTip(iconActivo); }, true);
  window.addEventListener('resize', ()=>{ if(iconActivo) ubicarTip(iconActivo); });
})();

/* ── MODAL: CLIENTE ── */
function abrirModalNuevoCliente() {
  document.getElementById('form-cliente').reset();
  document.getElementById('form-cliente').dataset.modo='crear';
  document.getElementById('modal-cliente-titulo').textContent='Agregar nuevo cliente';
  _actGuardarSecundarias([]);
  resetValidacionCUIT();
  abrirModal('modal-cliente');
}
function abrirModalEditarFicha() {
  const c=getCliente(clienteActualId); if(!c) return;
  if(bloqueadoPorPausa('editar la ficha')) return;
  const form=document.getElementById('form-cliente');
  form.reset(); form.dataset.modo='editar';
  document.getElementById('act-secundarias-valor').value='';
  Object.keys(c.ficha).forEach(k=>{ if(form.elements[k]) form.elements[k].value=c.ficha[k]||''; });
  renderActSecundarias();
  if(form.elements['cuit']) validarCUITEnVivo(form.elements['cuit']);
  document.getElementById('modal-cliente-titulo').textContent='Editar ficha del cliente';
  abrirModal('modal-cliente');
}
/* ── VALIDACIÓN DE CUIT (dígito verificador, algoritmo módulo 11 de ARCA) ── */
function validarCUIT(cuit) {
  const limpio = String(cuit||'').replace(/\D/g,'');
  if (limpio.length !== 11) return false;
  const digitos = limpio.split('').map(Number);
  const mult = [5,4,3,2,7,6,5,4,3,2];
  const suma = digitos.slice(0,10).reduce((acc,d,i)=>acc+d*mult[i], 0);
  const resto = suma % 11;
  if (resto === 1) return false; // combinación matemáticamente inválida para cualquier CUIT real
  const verificador = resto === 0 ? 0 : 11 - resto;
  return verificador === digitos[10];
}
function resetValidacionCUIT() {
  const msg = document.getElementById('cuit-validacion-msg');
  const input = document.querySelector('#form-cliente [name="cuit"]');
  if (msg) { msg.textContent=''; msg.className='campo-validacion'; }
  if (input) input.classList.remove('input-invalid');
}
function validarCUITEnVivo(input) {
  const msg = document.getElementById('cuit-validacion-msg');
  if (!msg) return;
  const valor = input.value.trim();
  if (!valor) { msg.textContent=''; msg.className='campo-validacion'; input.classList.remove('input-invalid'); return; }
  if (validarCUIT(valor)) {
    msg.textContent = '✓ CUIT válido'; msg.className = 'campo-validacion ok';
    input.classList.remove('input-invalid');
  } else {
    msg.textContent = '✗ El dígito verificador no coincide — revisá el número.'; msg.className = 'campo-validacion error';
    input.classList.add('input-invalid');
  }
}
/* Al crear un cliente, las actividades elegidas en la ficha se cargan también en Control ARCA. */
function actividadesDesdeFicha(f) {
  const res = [];
  [[f.actividadPrincipal, true], ...String(f.actividadesSecundarias||'').split(';').map(a => [a, false])].forEach(([txt, principal]) => {
    const m = String(txt||'').trim().match(/^(\d{6})\s*[—-]\s*(.*)$/);
    if (m && !res.some(a => a.codigo === m[1])) res.push({ id: generarId('act'), codigo: m[1], descripcion: m[2].trim(), principal });
  });
  return res;
}
function guardarFicha(e) {
  e.preventDefault();
  const form=document.getElementById('form-cliente');
  const data={};
  ['razonSocial','cuit','cuil','dni','estadoRegistral','domicilioFiscal','domicilioReal','telefono','email','telefonosOtros','emailsOtros','inicioActividad','actividadPrincipal','actividadesSecundarias','obraSocial','cbu','banco','claveFiscal','usuarioARBA','rentasMunicipal','otrosAccesos','notasInternas','observaciones'].forEach(k=>{ data[k]=(form.elements[k]?.value||'').trim(); });
  if(data.dni) data.dni=data.dni.replace(/\D/g,'');
  if(!data.razonSocial){ alert('La razón social es obligatoria.'); return false; }
  if(data.cuit && !validarCUIT(data.cuit)){ mostrarToast('El CUIT ingresado no es válido: revisá el dígito verificador antes de guardar.', 'danger'); return false; }
  if(form.dataset.modo==='crear'){
    const nuevo={ id:generarId('c'), ficha:data,
      parametros:{ categoria:'A', tipoActividad:'servicios', superficieAfectada:0, energiaConsumida:0, alquileresDevengados:0, proximaRecategorizacion:'' },
      ingresosGastos:{}, vencimientos:[], gastosARCA:[], gastosFijos:[],
      arcaActividades:actividadesDesdeFicha(data), iibbCalculos:[], cuentaCorrienteMono:null,
      pausado:{activo:false, motivo:'', fecha:''} };
    clientes.push(nuevo);
    cuotaAutoConfig(nuevo);   /* las cuotas automáticas quedan configuradas desde el alta */
    if(!guardarClientes()){ clientes.pop(); return false; } /* si falla el guardado, no navegamos a un dashboard fantasma */
    cerrarModal('modal-cliente');
    mostrarToast('Cliente agregado correctamente.', 'success');
    abrirDashboard(nuevo.id);
  } else {
    const c=getCliente(clienteActualId); if(!c) return false;
    const fichaAnterior=c.ficha, origenAnterior={...(c.fichaOrigen||{})}, conflictosAnteriores=c.arcaConflictos;
    /* se mezcla con lo que ya había: los datos que no están en el formulario no se pierden */
    c.ficha={...fichaAnterior, ...data};
    /* lo que cambiaste a mano queda marcado: la próxima actualización desde ARCA no lo pisa sin preguntarte */
    marcarEditadoAMano(c, fichaAnterior, c.ficha, '');
    if(!guardarClientes()){ c.ficha=fichaAnterior; c.fichaOrigen=origenAnterior; c.arcaConflictos=conflictosAnteriores; return false; } /* revertimos el cambio en memoria si no se pudo persistir */
    cerrarModal('modal-cliente');
    mostrarToast('Cambios guardados.', 'success');
    renderClienteActual();
  }
  return false;
}

/* Marca como "cargado a mano" cada dato que ARCA puede traer y que el usuario cambió en un formulario.
   Si había una diferencia pendiente con ARCA para ese dato, editarlo a mano la resuelve. */
function marcarEditadoAMano(c, antes, despues, prefijo) {
  const origen = c.fichaOrigen || (c.fichaOrigen = {});
  Object.keys(CAMPOS_ARCA).filter(k => prefijo ? k.startsWith(prefijo) : !k.startsWith('p.')).forEach(campo => {
    const k = prefijo ? campo.slice(prefijo.length) : campo;
    if (String(antes?.[k] ?? '') === String(despues?.[k] ?? '')) return;
    origen[campo] = { fuente: 'manual', fecha: fechaHoyISO() };
    c.arcaConflictos = (c.arcaConflictos || []).filter(x => x.campo !== campo);
  });
}

/* ── MODAL: PARÁMETROS ── */
function abrirModalParametros() {
  const c=getCliente(clienteActualId); if(!c) return;
  if(bloqueadoPorPausa('editar los parámetros')) return;
  const p=c.parametros, form=document.getElementById('form-parametros');
  form.categoria.value=p.categoria; form.tipoActividad.value=p.tipoActividad;
  form.superficieAfectada.value=p.superficieAfectada; form.energiaConsumida.value=p.energiaConsumida;
  form.alquileresDevengados.value=p.alquileresDevengados; form.proximaRecategorizacion.value=p.proximaRecategorizacion||'';
  abrirModal('modal-parametros');
}
function guardarParametros(e) {
  e.preventDefault();
  const c=getCliente(clienteActualId); if(!c) return false;
  const form=document.getElementById('form-parametros');
  const paramAnteriores=c.parametros;
  c.parametros={ ...paramAnteriores, categoria:form.categoria.value, tipoActividad:form.tipoActividad.value,
    superficieAfectada:Number(form.superficieAfectada.value)||0, energiaConsumida:Number(form.energiaConsumida.value)||0,
    alquileresDevengados:Number(form.alquileresDevengados.value)||0, proximaRecategorizacion:form.proximaRecategorizacion.value };
  marcarEditadoAMano(c, paramAnteriores, c.parametros, 'p.');
  guardarClientes(); cerrarModal('modal-parametros'); renderClienteActual();
  return false;
}

/* ── MODAL: MES ── */
function abrirModalMes(key, label) {
  const c=getCliente(clienteActualId); if(!c) return;
  if(bloqueadoPorPausa('cargar ingresos y gastos')) return;
  const form=document.getElementById('form-mes');
  if(key){
    form.dataset.periodo=key;
    document.getElementById('modal-mes-titulo').textContent=`Editar ${label}`;
    document.getElementById('mes-periodo').value=key;
    const d=getDatosMes(c,key);
    document.getElementById('mes-ingresos').value=d.ingresos||0;
    document.getElementById('mes-gastos').value=d.gastos||0;
    document.getElementById('mes-comprobantes').value=d.comprobantes||0;
    document.getElementById('mes-obs').value=d.observacion||'';
  } else {
    form.dataset.periodo='';
    document.getElementById('modal-mes-titulo').textContent='Cargar mes manual';
    form.reset();
  }
  abrirModal('modal-mes');
}
function guardarMes(e) {
  e.preventDefault();
  const c=getCliente(clienteActualId); if(!c) return false;
  const form=document.getElementById('form-mes');
  const key=document.getElementById('mes-periodo').value;
  if(!key){ alert('Seleccioná el período.'); return false; }
  if(!c.ingresosGastos) c.ingresosGastos={};
  c.ingresosGastos[key]={
    ingresos:Number(document.getElementById('mes-ingresos').value)||0,
    gastos:Number(document.getElementById('mes-gastos').value)||0,
    comprobantes:Number(document.getElementById('mes-comprobantes').value)||0,
    observacion:document.getElementById('mes-obs').value.trim()
  };
  guardarClientes(); cerrarModal('modal-mes'); renderClienteActual();
  return false;
}

/* ── MODAL: VENCIMIENTO ── */
function abrirModalNuevoVencimiento() {
  if(bloqueadoPorPausa('agregar vencimientos')) return;
  const form=document.getElementById('form-vencimiento');
  form.reset(); form.dataset.modo='crear'; delete form.dataset.id;
  document.getElementById('grupo-fecha-pago-venc').style.display='none';
  document.getElementById('modal-vencimiento-titulo').textContent='Agregar vencimiento';
  abrirModal('modal-vencimiento');
}
function abrirModalEditarVencimiento(id) {
  const c=getCliente(clienteActualId); if(!c) return;
  if(bloqueadoPorPausa('editar vencimientos')) return;
  const v=(c.vencimientos||[]).find(x=>x.id===id); if(!v) return;
  const form=document.getElementById('form-vencimiento');
  form.reset(); form.dataset.modo='editar'; form.dataset.id=id;
  form.obligacion.value=v.obligacion||''; form.periodo.value=v.periodo||'';
  form.vencimiento.value=v.vencimiento||''; form.importe.value=v.importe||0;
  form.tipo.value=v.tipo||'cuota'; form.observacion.value=v.observacion||'';
  form.pagada.checked=!!v.pagada; form.fechaPago.value=v.fechaPago||'';
  document.getElementById('grupo-fecha-pago-venc').style.display = v.pagada ? 'block' : 'none';
  document.getElementById('modal-vencimiento-titulo').textContent='Editar vencimiento';
  abrirModal('modal-vencimiento');
}
function guardarVencimiento(e) {
  e.preventDefault();
  const c=getCliente(clienteActualId); if(!c) return false;
  const form=document.getElementById('form-vencimiento');
  const data={ obligacion:form.obligacion.value.trim(), periodo:form.periodo.value.trim(),
    vencimiento:form.vencimiento.value, importe:Number(form.importe.value)||0,
    tipo:form.tipo.value, observacion:form.observacion.value.trim(), pagada:form.pagada.checked,
    fechaPago: form.pagada.checked ? (form.fechaPago.value||'') : '' };
  if(!data.obligacion||!data.vencimiento){ alert('Completá al menos la obligación y la fecha de vencimiento.'); return false; }
  if(!c.vencimientos) c.vencimientos=[];
  if(form.dataset.modo==='crear'){ data.id=generarId('v'); c.vencimientos.push(data); }
  else { const idx=c.vencimientos.findIndex(x=>x.id===form.dataset.id); if(idx>=0) c.vencimientos[idx]={...data,id:form.dataset.id}; }
  guardarClientes(); cerrarModal('modal-vencimiento'); renderClienteActual();
  return false;
}
function eliminarVencimiento(id) {
  pedirConfirmacion('¿Eliminar este vencimiento?', ()=>{
    const c=getCliente(clienteActualId); if(!c) return;
    c.vencimientos=(c.vencimientos||[]).filter(v=>v.id!==id);
    guardarClientes(); renderClienteActual();
  });
}

/* ── MODAL: GASTO ARCA ── */
function abrirModalGastoARCA() {
  if(bloqueadoPorPausa('agregar registros ARCA')) return;
  document.getElementById('form-arca').reset();
  document.getElementById('form-arca').dataset.modo='crear';
  document.getElementById('modal-arca-titulo').textContent='Agregar registro ARCA';
  abrirModal('modal-arca');
}
function abrirModalEditarARCA(id) {
  const c=getCliente(clienteActualId); if(!c) return;
  if(bloqueadoPorPausa('editar registros ARCA')) return;
  const g=(c.gastosARCA||[]).find(x=>x.id===id); if(!g) return;
  const form=document.getElementById('form-arca');
  form.reset(); form.dataset.modo='editar'; form.dataset.id=id;
  form.periodo.value=g.periodo||''; form.concepto.value=g.concepto||'';
  form.importePropio.value=g.importePropio||0; form.importeARCA.value=g.importeARCA||0;
  form.aNombre.value = g.aNombre===false ? 'no' : 'si';
  form.imputar.checked = g.imputar!==false;
  form.observacion.value=g.observacion||'';
  document.getElementById('modal-arca-titulo').textContent='Editar registro ARCA';
  abrirModal('modal-arca');
}
function guardarGastoARCA(e) {
  e.preventDefault();
  const c=getCliente(clienteActualId); if(!c) return false;
  const form=document.getElementById('form-arca');
  const data={ periodo:form.periodo.value.trim(), concepto:form.concepto.value.trim(),
    importePropio:Number(form.importePropio.value)||0, importeARCA:Number(form.importeARCA.value)||0,
    aNombre: form.aNombre.value!=='no',
    imputar: form.imputar.checked,
    observacion:form.observacion.value.trim() };
  if(!c.gastosARCA) c.gastosARCA=[];
  const antes={};
  c.gastosARCA.filter(g=>g.imputar!==false).forEach(g=>{ antes[g.periodo]=(antes[g.periodo]||0)+(Number(g.importePropio)||0); });
  data.clasifManual=true;   /* lo que se toca a mano, la clasificación automática no lo vuelve a cambiar */
  if(form.dataset.modo==='crear'){ data.id=generarId('a'); c.gastosARCA.push(data); }
  else {
    const idx=c.gastosARCA.findIndex(x=>x.id===form.dataset.id);
    /* se conservan los datos internos (p. ej. la clave de la factura de ARCA, para no duplicarla al actualizar) */
    if(idx>=0){ const previo=c.gastosARCA[idx]; c.gastosARCA[idx]={...previo,...data,id:form.dataset.id}; delete c.gastosARCA[idx].clasifAuto; }
  }
  recalcularGastosArca(c, antes);   /* el gasto del mes acompaña lo imputado */
  guardarClientes(); cerrarModal('modal-arca'); renderClienteActual();
  return false;
}
function eliminarARCA(id) {
  pedirConfirmacion('¿Eliminar este registro ARCA?', ()=>{
    const c=getCliente(clienteActualId); if(!c) return;
    c.gastosARCA=(c.gastosARCA||[]).filter(g=>g.id!==id);
    guardarClientes(); renderClienteActual();
  });
}

/* ── CÓDIGOS DE ACTIVIDAD ARCA (múltiples, punto 6) ── */
function abrirModalCodigosARCA() {
  const c=getCliente(clienteActualId); if(!c) return;
  if(bloqueadoPorPausa('gestionar códigos de actividad')) return;
  document.getElementById('form-codigo-arca').reset();
  document.getElementById('buscador-codigo-arca').value='';
  cerrarResultadosCodigoARCA();
  renderListaCodigosARCA();
  abrirModal('modal-codigos-arca');
}
function filtrarCodigosARCA() {
  const q=_sinAcentos(document.getElementById('buscador-codigo-arca').value.trim());
  const cont=document.getElementById('resultados-codigo-arca');
  if(!q){ cont.classList.remove('abierta'); cont.innerHTML=''; return; }
  const coincidencias=CODIGOS_ARCA_OFICIALES.filter(([cod,desc])=>
    cod.includes(q) || _sinAcentos(desc).includes(q)
  ).slice(0,60);
  cont.innerHTML = coincidencias.length
    ? coincidencias.map(([cod,desc])=>`<div class="autocomplete-item" onclick="elegirCodigoARCA('${cod}')"><strong>${cod}</strong> — ${desc}</div>`).join('')
    : `<div class="autocomplete-vacio">Sin coincidencias. Cargá el código y la descripción a mano abajo.</div>`;
  cont.classList.add('abierta');
}
function elegirCodigoARCA(codigo) {
  const match=CODIGOS_ARCA_OFICIALES.find(([cod])=>cod===codigo);
  if(!match) return;
  document.getElementById('codigo-arca-input').value=match[0];
  document.getElementById('descripcion-arca-input').value=match[1];
  document.getElementById('buscador-codigo-arca').value=`${match[0]} — ${match[1]}`;
  cerrarResultadosCodigoARCA();
}
function cerrarResultadosCodigoARCA() {
  const cont=document.getElementById('resultados-codigo-arca');
  if(cont){ cont.classList.remove('abierta'); cont.innerHTML=''; }
}
/* Buscador de actividades en la ficha del cliente (alta y edición). En "sumar" se
   busca solo lo escrito después del último ";" y la elección se agrega a la lista. */
function _sinAcentos(t) { return String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function _actSecundarias() {
  return (document.getElementById('act-secundarias-valor').value || '').split(';').map(s => s.trim()).filter(Boolean);
}
function _actGuardarSecundarias(lista) {
  document.getElementById('act-secundarias-valor').value = lista.join('; ');
  renderActSecundarias();
}
function renderActSecundarias() {
  const cont = document.getElementById('act-secundarias-chips');
  cont.innerHTML = _actSecundarias().map((a, i) => {
    const m = a.match(/^(\d{6})\s*[—-]\s*(.*)$/);
    return `<div class="act-chip"><span>${m ? `<strong>${m[1]}</strong> — ${esc(m[2])}` : esc(a)}</span><button type="button" title="Quitar" data-act-quitar="${i}"><i class="ti ti-x"></i></button></div>`;
  }).join('');
}
function filtrarActividadFicha(input) {
  const cont = input.nextElementSibling;
  const q = _sinAcentos(input.value.trim());
  if (!q) { cont.classList.remove('abierta'); cont.innerHTML = ''; return; }
  const coincidencias = CODIGOS_ARCA_OFICIALES.filter(([cod, desc]) => cod.includes(q) || _sinAcentos(desc).includes(q)).slice(0, 60);
  cont.innerHTML = coincidencias.length
    ? coincidencias.map(([cod, desc]) => `<div class="autocomplete-item" data-act-cod="${cod}"><strong>${cod}</strong> — ${desc}</div>`).join('')
    : `<div class="autocomplete-vacio">Sin coincidencias. Podés escribir el código y la descripción a mano.</div>`;
  cont.classList.add('abierta');
}
function elegirActividadFicha(input, codigo) {
  const match = CODIGOS_ARCA_OFICIALES.find(([cod]) => cod === codigo);
  if (!match) return;
  const texto = `${match[0]} — ${match[1]}`;
  if (input.dataset.actBuscar === 'sumar') {
    const lista = _actSecundarias();
    if (!lista.some(a => a.startsWith(match[0]))) lista.push(texto);
    _actGuardarSecundarias(lista);
    input.value = '';
  } else input.value = texto;
  input.nextElementSibling.classList.remove('abierta');
  input.focus();
}
/* Enter en el buscador de secundarias: agrega lo escrito a mano (sin enviar el formulario). */
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.target.id !== 'act-secundaria-buscar') return;
  e.preventDefault();
  const v = e.target.value.trim(); if (!v) return;
  const primera = e.target.nextElementSibling.querySelector('[data-act-cod]');
  if (primera) { elegirActividadFicha(e.target, primera.dataset.actCod); return; }
  _actGuardarSecundarias([..._actSecundarias(), v]); e.target.value = ''; e.target.nextElementSibling.classList.remove('abierta');
});
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-act-quitar]'); if (!b) return;
  const lista = _actSecundarias(); lista.splice(Number(b.dataset.actQuitar), 1); _actGuardarSecundarias(lista);
});
document.addEventListener('input', e => { if (e.target.matches?.('[data-act-buscar]')) filtrarActividadFicha(e.target); });
document.addEventListener('mousedown', e => {
  const item = e.target.closest?.('[data-act-cod]');
  if (item) { e.preventDefault(); elegirActividadFicha(item.parentElement.previousElementSibling, item.dataset.actCod); return; }
  document.querySelectorAll('[data-act-buscar] + .autocomplete-lista.abierta').forEach(l => {
    if (!l.contains(e.target) && e.target !== l.previousElementSibling) l.classList.remove('abierta');
  });
});
function renderListaCodigosARCA() {
  const c=getCliente(clienteActualId); if(!c) return;
  const cont=document.getElementById('lista-codigos-arca');
  const lista=c.arcaActividades||[];
  if(!lista.length){
    cont.innerHTML=`<div class="estado-vacio" style="padding:20px 10px"><i class="ti ti-list-details"></i><p>Todavía no cargaste ningún código de actividad.</p></div>`;
    return;
  }
  cont.innerHTML=lista.map(a=>`
    <div class="ficha-row" style="align-items:center">
      <span class="ficha-label" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <strong>${a.codigo}</strong>${a.principal?' <span class="badge badge-purple">Principal</span>':''}
      </span>
      <span style="display:flex;align-items:center;gap:10px">
        <span style="color:var(--text-secondary)">${a.descripcion||'—'}</span>
        <button type="button" class="icon-btn icon-btn-danger" title="Eliminar código" onclick="eliminarCodigoARCA('${a.id}')"><i class="ti ti-trash"></i></button>
      </span>
    </div>`).join('');
}
function guardarCodigoARCA(e) {
  e.preventDefault();
  const c=getCliente(clienteActualId); if(!c) return false;
  const form=document.getElementById('form-codigo-arca');
  const codigo=form.codigo.value.trim();
  if(!codigo) return false;
  if(!c.arcaActividades) c.arcaActividades=[];
  const marcarPrincipal=form.principal.checked || c.arcaActividades.length===0;
  if(marcarPrincipal) c.arcaActividades.forEach(a=>a.principal=false);
  c.arcaActividades.push({ id:generarId('act'), codigo, descripcion:form.descripcion.value.trim(), principal:marcarPrincipal });
  if(!guardarClientes()) return false;
  form.reset();
  cerrarResultadosCodigoARCA();
  renderListaCodigosARCA();
  renderFicha(c, calcularKPIs(c));
  mostrarToast('Código de actividad agregado. Podés seguir buscando el próximo.', 'success');
  return false;
}
function eliminarCodigoARCA(id) {
  const c=getCliente(clienteActualId); if(!c) return;
  pedirConfirmacion('¿Eliminar este código de actividad?', ()=>{
    c.arcaActividades=(c.arcaActividades||[]).filter(a=>a.id!==id);
    guardarClientes();
    renderListaCodigosARCA();
    renderFicha(c, calcularKPIs(c));
  });
}

/* ── INGRESOS BRUTOS (punto 3) ── */
const REGIMEN_IIBB_LABEL = { local:'Local', multilateral:'Convenio Multilateral', simplificado:'Simplificado' };
function mesActualISO() { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); }
function abrirModalIIBB() {
  if(bloqueadoPorPausa('cargar cálculos de Ingresos Brutos')) return;
  const form=document.getElementById('form-iibb');
  form.reset();
  document.getElementById('iibb-periodo').value = mesActualISO();
  onCambioProvinciaIIBB();
  abrirModal('modal-iibb');
}
function onCambioProvinciaIIBB() {
  const sel=document.getElementById('iibb-provincia');
  const opt=sel.options[sel.selectedIndex];
  const alicuota=opt?.dataset?.alicuota || '0';
  document.getElementById('iibb-alicuota').value = alicuota;
  calcularPreviewIIBB();
}
function traerFacturacionIIBB() {
  const c=getCliente(clienteActualId); if(!c) return;
  const periodo=document.getElementById('iibb-periodo').value;
  if(!periodo){ mostrarToast('Elegí primero un período.', 'danger'); return; }
  const datos=getDatosMes(c, periodo);
  document.getElementById('iibb-facturacion').value = Number(datos.ingresos)||0;
  if(!datos.ingresos) mostrarToast('No hay facturación cargada para ese período en "Ingresos y Gastos".', 'danger');
  calcularPreviewIIBB();
}
function calcularPreviewIIBB() {
  const facturacion=Number(document.getElementById('iibb-facturacion').value)||0;
  const alicuota=Number(document.getElementById('iibb-alicuota').value)||0;
  const cuotaFija=Number(document.getElementById('iibb-cuotafija').value)||0;
  const monto = cuotaFija>0 ? cuotaFija : facturacion*alicuota/100;
  document.getElementById('iibb-preview-monto').textContent = $m(monto);
  return monto;
}
function guardarIIBB(e) {
  e.preventDefault();
  const c=getCliente(clienteActualId); if(!c) return false;
  const form=document.getElementById('form-iibb');
  const facturacion=Number(form.facturacion.value)||0;
  const alicuota=Number(form.alicuota.value)||0;
  const cuotaFija=Number(form.cuotaFija.value)||0;
  const monto = cuotaFija>0 ? cuotaFija : facturacion*alicuota/100;
  const data={
    id: generarId('iibb'), periodo: form.periodo.value, regimen: form.regimen.value,
    provincia: form.provincia.value, facturacion, alicuota, cuotaFija, monto,
    fecha: new Date().toISOString().slice(0,10)
  };
  if(!c.iibbCalculos) c.iibbCalculos=[];
  c.iibbCalculos.push(data);
  if(!guardarClientes()) return false;
  cerrarModal('modal-iibb');
  renderTablaIIBB(c);
  mostrarToast('Cálculo de Ingresos Brutos guardado.', 'success');
  return false;
}
function renderTablaIIBB(c) {
  const tbody=document.getElementById('tabla-iibb'); if(!tbody) return;
  const lista=(c.iibbCalculos||[]).slice().sort((a,b)=>(b.periodo||'').localeCompare(a.periodo||''));
  if(!lista.length){ tbody.innerHTML=`<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:22px">Sin cálculos de Ingresos Brutos todavía. Agregá el primero con el botón de arriba.</td></tr>`; return; }
  tbody.innerHTML=lista.map(i=>`
    <tr>
      <td>${i.periodo||'—'}</td>
      <td><span class="badge badge-neutral">${REGIMEN_IIBB_LABEL[i.regimen]||i.regimen}</span></td>
      <td style="font-size:12px;color:var(--text-secondary)">${i.provincia||'—'}</td>
      <td>${$m(i.facturacion)}</td>
      <td>${i.cuotaFija>0 ? 'Cuota fija' : (Number(i.alicuota)||0)+'%'}</td>
      <td><strong>${$m(i.monto)}</strong></td>
      <td><button class="icon-btn icon-btn-danger" title="Eliminar" onclick="eliminarIIBB('${i.id}')"><i class="ti ti-trash"></i></button></td>
    </tr>`).join('');
}
function eliminarIIBB(id) {
  pedirConfirmacion('¿Eliminar este cálculo de Ingresos Brutos?', ()=>{
    const c=getCliente(clienteActualId); if(!c) return;
    c.iibbCalculos=(c.iibbCalculos||[]).filter(i=>i.id!==id);
    guardarClientes();
    renderTablaIIBB(c);
  });
}

/* ── CUENTA CORRIENTE DE PAGO DEL MONOTRIBUTO (punto 4) ── */
function estadoCuotaMono(cuota) {
  if(!cuota || !cuota.vencimiento) return {texto:'Sin datos', clase:'badge-neutral', icon:'ti-help-circle'};
  if(cuota.pagada) return {texto:cuota.fechaPago?`Pagada el ${fFecha(cuota.fechaPago)}`:'Pagada', clase:'badge-success', icon:'ti-check'};
  const d=diasHasta(cuota.vencimiento);
  if(d===null) return {texto:'Pendiente', clase:'badge-neutral', icon:'ti-clock'};
  if(d<0) return {texto:`Vencida hace ${Math.abs(d)} día(s)`, clase:'badge-danger', icon:'ti-alert-triangle'};
  if(d<=15) return {texto:`Vence en ${d} día(s)`, clase:'badge-warning', icon:'ti-clock'};
  return {texto:'Pendiente', clase:'badge-neutral', icon:'ti-clock'};
}
function abrirModalCredencialMono() {
  const c=getCliente(clienteActualId); if(!c) return;
  if(bloqueadoPorPausa('cargar la credencial de pago')) return;
  const form=document.getElementById('form-credencial-mono');
  form.reset();
  const cc=c.cuentaCorrienteMono;
  if(cc){
    document.getElementById('cc-periodo').value=cc.periodo||'';
    document.getElementById('cc-monto').value=cc.monto||'';
    form.cuota1Vencimiento.value=cc.cuota1?.vencimiento||'';
    form.cuota1Importe.value=cc.cuota1?.importe||'';
    form.cuota1FechaPago.value=cc.cuota1?.fechaPago||'';
    form.cuota1Pagada.checked=!!cc.cuota1?.pagada;
    form.cuota2Vencimiento.value=cc.cuota2?.vencimiento||'';
    form.cuota2Importe.value=cc.cuota2?.importe||'';
    form.cuota2FechaPago.value=cc.cuota2?.fechaPago||'';
    form.cuota2Pagada.checked=!!cc.cuota2?.pagada;
  } else {
    document.getElementById('cc-periodo').value=mesActualISO();
  }
  abrirModal('modal-credencial-mono');
}
function guardarCredencialMono(e) {
  e.preventDefault();
  const c=getCliente(clienteActualId); if(!c) return false;
  const form=document.getElementById('form-credencial-mono');
  const archivo=form.archivoCredencial.files[0];
  const archivoNombre = archivo ? archivo.name : (c.cuentaCorrienteMono?.archivoNombre||'');
  const archivoFecha = archivo ? new Date().toISOString().slice(0,10) : (c.cuentaCorrienteMono?.archivoFecha||'');
  c.cuentaCorrienteMono = {
    periodo: form.periodo.value,
    monto: Number(form.monto.value)||0,
    archivoNombre, archivoFecha,
    cuota1: { vencimiento:form.cuota1Vencimiento.value, importe:Number(form.cuota1Importe.value)||0, fechaPago:form.cuota1FechaPago.value, pagada:form.cuota1Pagada.checked },
    cuota2: { vencimiento:form.cuota2Vencimiento.value, importe:Number(form.cuota2Importe.value)||0, fechaPago:form.cuota2FechaPago.value, pagada:form.cuota2Pagada.checked },
  };
  if(!guardarClientes()) return false;
  cerrarModal('modal-credencial-mono');
  renderCuentaCorrienteMono(c);
  mostrarToast('Credencial y cuenta corriente actualizadas.', 'success');
  return false;
}
function renderCuentaCorrienteMono(c) {
  const contCred=document.getElementById('cc-mono-credencial');
  const contCuotas=document.getElementById('cc-mono-cuotas');
  if(!contCred || !contCuotas) return;
  const cc=c.cuentaCorrienteMono;
  if(!cc || (!cc.monto && !cc.archivoNombre)){
    contCred.innerHTML=`<div class="estado-vacio" style="padding:24px 10px"><i class="ti ti-credit-card-pay"></i><p>Todavía no cargaste la credencial de pago de este cliente.<br>Usá el botón "Cargar credencial" de arriba.</p></div>`;
    contCuotas.innerHTML='';
    return;
  }
  contCred.innerHTML=`
    <div class="ficha-row"><span class="ficha-label">Período</span><span>${cc.periodo||'—'}</span></div>
    <div class="ficha-row"><span class="ficha-label">Monto total a pagar</span><span><strong>${$m(cc.monto)}</strong></span></div>
    <div class="ficha-row"><span class="ficha-label">Credencial cargada</span><span>${cc.archivoNombre?`<i class="ti ti-file-check" style="color:var(--success)"></i> ${esc(cc.archivoNombre)}${cc.archivoFecha?' ('+fFecha(cc.archivoFecha)+')':''}`:'—'}</span></div>`;
  const e1=estadoCuotaMono(cc.cuota1), e2=estadoCuotaMono(cc.cuota2);
  const cardCuota=(titulo, cuota, estado)=>`
    <div class="card" style="margin:0">
      <div class="card-title" style="font-size:13px"><i class="ti ti-receipt-2"></i> ${titulo}</div>
      <div class="ficha-row"><span class="ficha-label">Vencimiento</span><span>${fFecha(cuota?.vencimiento)}</span></div>
      <div class="ficha-row"><span class="ficha-label">Importe</span><span>${$m(cuota?.importe)}</span></div>
      <div class="ficha-row"><span class="ficha-label">Estado</span><span><span class="badge ${estado.clase}"><i class="ti ${estado.icon}" style="font-size:10px"></i> ${estado.texto}</span></span></div>
    </div>`;
  contCuotas.innerHTML = cardCuota('1ª cuota', cc.cuota1, e1) + cardCuota('2ª cuota', cc.cuota2, e2);
}

/* ── CUOTAS AUTOMÁTICAS (Monotributo + IIBB Simplificado ARBA) ──
   Cada mes se agregan solas en Deudas. Importes: tabla oficial ARCA / ARBA vigente desde
   agosto 2026; en cada febrero y agosto posteriores se ajustan por el IPC del semestre anterior
   (mismo mecanismo que aplican ARCA y ARBA), con la inflación real del INDEC. */
const ESCALA_BASE = '2026-08';
// [impuesto integrado servicios, impuesto integrado venta, aporte SIPA, obra social] — ARCA, vigencia 01/08/2026
const COMPONENTES_MONO = {
  A: [5585.77, 5585.77, 18246.86, 25694.55],     B: [10612.98, 10612.98, 20071.55, 25694.55],
  C: [18246.86, 16757.32, 22078.71, 25694.55],   D: [29790.79, 27742.67, 24286.58, 30535.56],
  E: [55857.73, 44313.79, 26715.24, 37238.48],   F: [78573.20, 57719.64, 29386.76, 42824.25],
  G: [142995.76, 71497.87, 41141.46, 46175.72],  H: [409623.31, 204811.64, 57598.04, 55485.33],
  I: [814591.79, 325836.71, 80637.26, 68518.81], J: [977510.14, 391004.07, 112892.16, 76897.46],
  K: [1368514.20, 456171.40, 158049.02, 87882.82],
};
// Ingresos Brutos Simplificado ARBA (Monotributo Unificado) — [servicios, venta], vigencia agosto 2026
const IIBB_ARBA_SIMPLIFICADO = {
  A: [11505, 10010], B: [18720, 16275], C: [29260, 25450], D: [40685, 35380], E: [53850, 46820], F: [76250, 66300],
  G: [103490, 90000], H: [179010, 155660], I: [229420, 199505], J: [302140, 262730], K: [420750, 365870],
};
/* Vencimientos oficiales 2026 de los anticipos mensuales de IIBB (anticipo de enero = índice 0).
   Régimen Local ARBA (RN ARBA 6/2026), por terminación de CUIT: 0-1, 2-3, 4-5, 6-7, 8-9.
   Convenio Multilateral CM03 (RG COMARB 20/2025), por dígito verificador: 0-2, 3-5, 6-7, 8-9. */
const IIBB_VENC_2026 = {
  local: [['02-23','02-24','02-25','02-26','02-27'], ['03-25','03-26','03-27','03-30','03-31'], ['04-20','04-21','04-22','04-23','04-24'],
    ['05-18','05-19','05-20','05-21','05-22'], ['06-22','06-23','06-24','06-25','06-26'], ['07-20','07-21','07-22','07-23','07-24'],
    ['08-24','08-25','08-26','08-27','08-28'], ['09-21','09-22','09-23','09-24','09-25'], ['10-19','10-20','10-21','10-22','10-23'],
    ['11-24','11-25','11-26','11-27','11-30'], ['12-21','12-22','12-23','12-28','12-29'], ['+01-18','+01-19','+01-20','+01-21','+01-22']],
  cm: [['02-13','02-18','02-19','02-20'], ['03-13','03-16','03-17','03-18'], ['04-15','04-16','04-17','04-20'], ['05-15','05-18','05-19','05-20'],
    ['06-16','06-17','06-18','06-19'], ['07-15','07-16','07-17','07-20'], ['08-14','08-18','08-19','08-20'], ['09-15','09-16','09-17','09-18'],
    ['10-15','10-16','10-19','10-20'], ['11-13','11-16','11-17','11-18'], ['12-15','12-16','12-17','12-18'], ['+01-15','+01-18','+01-19','+01-20']],
};
/* Vencimiento del anticipo de IIBB de un período. Para años sin calendario cargado se usa la misma
   fecha del calendario 2026 corrida al año que corresponde (y al día hábil siguiente): queda marcada como estimada. */
function vencimientoAnticipoIIBB(regimen, periodo, cuit, diaOtraProvincia) {
  const [a, m] = periodo.split('-').map(Number);
  const dv = Number(String(cuit || '').replace(/\D/g, '').slice(-1));
  if (regimen === 'local' && diaOtraProvincia) {
    const d = new Date(a, m, Number(diaOtraProvincia));
    while (d.getDay() === 0 || d.getDay() === 6 || FERIADOS_FIJOS.includes(isoFecha(d).slice(5))) d.setDate(d.getDate() + 1);
    return { fecha: isoFecha(d), estimada: false };
  }
  const tabla = IIBB_VENC_2026[regimen === 'cm' ? 'cm' : 'local'];
  if (!tabla || isNaN(dv)) return null;
  const grupo = regimen === 'cm' ? (dv <= 2 ? 0 : dv <= 5 ? 1 : dv <= 7 ? 2 : 3) : Math.floor(dv / 2);
  const celda = tabla[m - 1][grupo];
  const sigAnio = celda.startsWith('+');
  const [mm, dd] = celda.replace('+', '').split('-').map(Number);
  const d = new Date(a + (sigAnio ? 1 : 0), mm - 1, dd);
  const estimada = a !== 2026;
  if (estimada) while (d.getDay() === 0 || d.getDay() === 6 || FERIADOS_FIJOS.includes(isoFecha(d).slice(5))) d.setDate(d.getDate() + 1);
  return { fecha: isoFecha(d), estimada };
}
const FERIADOS_FIJOS = ['01-01', '03-24', '04-02', '05-01', '05-25', '06-20', '07-09', '12-08', '12-25'];
function vencimientoMensual(periodo) {
  const [a, m] = periodo.split('-').map(Number);
  const d = new Date(a, m - 1, 20);
  const habil = () => d.getDay() !== 0 && d.getDay() !== 6 && !FERIADOS_FIJOS.includes(isoFecha(d).slice(5));
  while (!habil()) d.setDate(d.getDate() + 1);
  return isoFecha(d);
}
/* Factor de actualización de la escala para un período: 1 hasta julio 2027 (sin ajustes nuevos
   desde la base), y en cada febrero/agosto posterior se multiplica por el IPC del semestre anterior. */
function factorEscala(periodo) {
  let factor = 1, estimado = false;
  const [ab, mb] = ESCALA_BASE.split('-').map(Number);
  let d = new Date(ab, mb - 1 + 6, 1);   /* primer ajuste posterior a la base */
  const [a, m] = periodo.split('-').map(Number);
  const hasta = new Date(a, m - 1, 1);
  while (d <= hasta) {
    const inf = recatInflacion(_rangoMeses(new Date(d.getFullYear(), d.getMonth() - 7, 1), 6));   /* feb ← jul a dic · ago ← ene a jun */
    factor *= inf.factor; if (inf.estimados) estimado = true;
    d = new Date(d.getFullYear(), d.getMonth() + 6, 1);
  }
  return { factor, estimado };
}
/* Primer período cuya cuota todavía no venció: no se generan deudas "viejas" al activar. */
function primerPeriodoPendiente() {
  const p = mesActualISO();
  if (diasHasta(vencimientoMensual(p)) >= 0) return p;
  const [a, m] = p.split('-').map(Number);
  return _mesKey(new Date(a, m, 1));
}
function cuotaAutoConfig(c) {
  if (!c.cuotaAuto || typeof c.cuotaAuto !== 'object') {
    const arba = /simplificado/i.test(c.ficha?.usuarioARBA || '');
    const debito = /d[eé]bito autom[aá]tico/i.test(c.ficha?.observaciones || '');
    c.cuotaAuto = { activo: true, debito, debitoDesde: fechaHoyISO(), iibb: arba ? 'arba' : 'no', impuesto: true, sipa: true, obraSocial: true, desde: primerPeriodoPendiente() };
  }
  return c.cuotaAuto;
}
function importesCuotaAuto(c, periodo) {
  const cfg = cuotaAutoConfig(c);
  const cat = c.parametros.categoria, bienes = c.parametros.tipoActividad === 'bienes';
  const comp = COMPONENTES_MONO[cat] || COMPONENTES_MONO.A;
  const { factor, estimado } = factorEscala(periodo);
  const r2 = x => Math.round(x * factor * 100) / 100;
  const partes = { impuesto: cfg.impuesto !== false ? r2(bienes ? comp[1] : comp[0]) : 0, sipa: cfg.sipa !== false ? r2(comp[2]) : 0, obraSocial: cfg.obraSocial !== false ? r2(comp[3]) : 0 };
  const mono = Math.round((partes.impuesto + partes.sipa + partes.obraSocial) * 100) / 100;
  const iibb = cfg.iibb === 'arba' ? Math.round((IIBB_ARBA_SIMPLIFICADO[cat] || IIBB_ARBA_SIMPLIFICADO.A)[bienes ? 1 : 0] * factor) : 0;
  return { mono, iibb, partes, estimado, factor, cat };
}
function _obsCuotaAuto(imp) {
  const p = imp.partes, txt = [];
  if (p.impuesto) txt.push(`impuesto integrado ${$m(p.impuesto)}`);
  if (p.sipa) txt.push(`jubilación ${$m(p.sipa)}`);
  if (p.obraSocial) txt.push(`obra social ${$m(p.obraSocial)}`);
  return `Generada automáticamente (categoría ${imp.cat}): ${txt.join(' + ')}.` + (imp.estimado ? ' Importe estimado con la inflación del INDEC hasta que ARCA publique la escala.' : '');
}
/* Crea las cuotas que falten (sin duplicar), actualiza las pendientes si cambió la categoría y,
   con débito automático, da por cobradas las vencidas. Devuelve true si cambió algo. */
function generarCuotasAutomaticas() {
  const hoy = hoyMedianoche(), mesAct = _mesKey(hoy);
  let cambio = false;
  clientes.forEach(c => {
    if (c.pausado?.activo) return;
    const hadCfg = !!c.cuotaAuto;
    const cfg = cuotaAutoConfig(c);
    if (!hadCfg) cambio = true;
    if (!cfg.activo) return;
    const [ad, md] = (cfg.desde || mesActualISO()).split('-').map(Number);
    const periodos = [];
    for (let d = new Date(ad, md - 1, 1); _mesKey(d) <= mesAct && periodos.length < 24; d.setMonth(d.getMonth() + 1)) periodos.push(_mesKey(d));
    const lista = c.vencimientos || (c.vencimientos = []);
    periodos.forEach(p => {
      const imp = importesCuotaAuto(c, p);
      const venc = vencimientoMensual(p);
      const hayMono = lista.some(v => v.periodo === p && (v.auto === 'mono' || (v.tipo === 'cuota' && /cuota monotributo/i.test(v.obligacion || ''))));
      if (!hayMono) { lista.push({ id: generarId('v'), obligacion: 'Cuota Monotributo', periodo: p, vencimiento: venc, importe: imp.mono, tipo: 'cuota', observacion: _obsCuotaAuto(imp), pagada: false, fechaPago: '', auto: 'mono' }); cambio = true; }
      if (cfg.iibb === 'arba') {
        const hayIIBB = lista.some(v => v.periodo === p && (v.auto === 'iibb' || /ingresos brutos/i.test(v.obligacion || '')));
        if (!hayIIBB) { lista.push({ id: generarId('v'), obligacion: 'Ingresos Brutos ARBA — Régimen Simplificado', periodo: p, vencimiento: venc, importe: imp.iibb, tipo: 'otro', observacion: `Generada automáticamente (categoría ${imp.cat}). Se paga junto con la cuota del Monotributo (Monotributo Unificado).`, pagada: false, fechaPago: '', auto: 'iibb' }); cambio = true; }
        if (!(c.iibbCalculos || []).some(i => i.periodo === p && i.regimen === 'simplificado') && syncIIBBSimplificado(c, p, imp.iibb)) cambio = true;
      }
    });
    lista.forEach(v => {
      if (v.pagada) return;
      const d = diasHasta(v.vencimiento);
      /* débito automático: cuotas del Monotributo e IIBB que vencen desde que se activó, vencidas y sin
         rechazo marcado → se dan por cobradas (lo anterior a la activación no se toca: puede ser deuda real) */
      const esCuotaMensual = (v.auto === 'mono' || v.auto === 'iibb' || v.tipo === 'cuota' || (v.tipo === 'otro' && /ingresos brutos/i.test(v.obligacion || ''))) && !/anticipo/i.test(v.obligacion || '');
      if (cfg.debito && esCuotaMensual && !v.debitoRechazado && d !== null && d < 0 && v.vencimiento >= (cfg.debitoDesde || '')) { v.pagada = true; v.fechaPago = v.vencimiento; v.porDebito = true; cambio = true; return; }
      if (v.auto !== 'mono' && v.auto !== 'iibb') return;
      /* pendiente y todavía no vencida: si cambió la categoría o la configuración, se recalcula */
      if (d !== null && d >= 0) {
        const imp = importesCuotaAuto(c, v.periodo);
        const nuevo = v.auto === 'mono' ? imp.mono : imp.iibb;
        if (nuevo && nuevo !== v.importe) { v.importe = nuevo; if (v.auto === 'mono') v.observacion = _obsCuotaAuto(imp); cambio = true; }
      }
    });
    /* Régimen Local o Convenio Multilateral: anticipo de cada mes cerrado con facturación cargada
       (facturación real × alícuota). Sin facturación del mes no se genera nada: no se inventa. */
    if (cfg.iibb === 'local' || cfg.iibb === 'cm') {
      const alic = Number(cfg.iibbAlicuota) || 0;
      const [ai, mi] = (cfg.iibbDesde || cfg.desde || mesActualISO()).split('-').map(Number);
      for (let d = new Date(ai, mi - 1, 1); _mesKey(d) < mesAct; d.setMonth(d.getMonth() + 1)) {
        const p = _mesKey(d);
        const dm = c.ingresosGastos?.[p];
        if (!dm || !alic) continue;
        const fact = Number(dm.ingresos) || 0;
        const importe = Math.round(fact * alic) / 100;
        const venc = vencimientoAnticipoIIBB(cfg.iibb, p, c.ficha?.cuit, cfg.iibb === 'local' && cfg.iibbProvincia !== 'Buenos Aires' ? cfg.iibbDiaVenc : null);
        if (!venc) continue;
        const nombre = cfg.iibb === 'cm' ? 'Anticipo IIBB — Convenio Multilateral (CM03)' : `Anticipo IIBB — Régimen Local (${cfg.iibbProvincia || 'Buenos Aires'})`;
        const obs = `Estimado: facturación ${$m(fact)} × ${String(alic).replace('.', ',')}%. Hay que descontar retenciones y percepciones sufridas; el importe final sale de la declaración jurada${cfg.iibb === 'cm' ? ' CM03, con los coeficientes de cada jurisdicción' : ''}.${venc.estimada ? ' Fecha estimada con el calendario 2026 hasta que se publique el del año.' : ''}`;
        const previo = lista.find(v => v.periodo === p && (v.auto === 'iibbAnt' || /anticipo iibb/i.test(v.obligacion || '')));
        if (!previo) { lista.push({ id: generarId('v'), obligacion: nombre, periodo: p, vencimiento: venc.fecha, importe, tipo: 'otro', observacion: obs, pagada: false, fechaPago: '', auto: 'iibbAnt' }); cambio = true; }
        else if (previo.auto === 'iibbAnt' && !previo.pagada && (previo.importe !== importe || previo.vencimiento !== venc.fecha)) { Object.assign(previo, { importe, vencimiento: venc.fecha, observacion: obs, obligacion: nombre }); cambio = true; }
        /* pestaña Ingresos Brutos */
        const calcs = c.iibbCalculos || (c.iibbCalculos = []);
        const regimen = cfg.iibb === 'cm' ? 'multilateral' : 'local';
        const x = calcs.find(i => i.periodo === p && i.regimen === regimen);
        if (!x) { calcs.push({ id: generarId('iibb'), periodo: p, regimen, provincia: cfg.iibb === 'cm' ? 'Convenio Multilateral' : (cfg.iibbProvincia || 'Buenos Aires'), facturacion: fact, alicuota: alic, cuotaFija: 0, monto: importe, fecha: fechaHoyISO(), auto: true }); cambio = true; }
        else if (x.auto && (x.facturacion !== fact || x.alicuota !== alic)) { Object.assign(x, { facturacion: fact, alicuota: alic, monto: importe }); cambio = true; }
      }
    }
    /* Si el cliente ya NO está en Local / Convenio (se cambió el régimen, por ejemplo al Simplificado de ARBA),
       los anticipos que generó la app y siguen impagos no corresponden: se sacan. Lo pagado queda como historia,
       y lo cargado a mano no se toca. También si se cambió de Local a Convenio (o al revés), el nombre no coincide. */
    {
      const regimenOk = { local: /régimen local/i, cm: /convenio multilateral/i }[cfg.iibb];
      const sobra = v => v.auto === 'iibbAnt' && !v.pagada && (!regimenOk || !regimenOk.test(v.obligacion || ''));
      for (let i = lista.length - 1; i >= 0; i--) if (sobra(lista[i])) { lista.splice(i, 1); cambio = true; }
      const regCalc = { local: 'local', cm: 'multilateral' }[cfg.iibb];
      const calcs = c.iibbCalculos || [];
      if (calcs.some(i => i.auto && i.regimen !== 'simplificado' && i.regimen !== regCalc)) { c.iibbCalculos = calcs.filter(i => !(i.auto && i.regimen !== 'simplificado' && i.regimen !== regCalc)); cambio = true; }
    }
    /* la credencial del período se mantiene al día sola */
    const cuotasMes = lista.filter(v => v.periodo === mesAct && (v.auto === 'mono' || v.auto === 'iibb'));
    if (cuotasMes.length) {
      const monto = Math.round(cuotasMes.reduce((s, v) => s + (Number(v.importe) || 0), 0) * 100) / 100;
      const cc = c.cuentaCorrienteMono || {};
      const pagada = cuotasMes.every(v => v.pagada);
      if (cc.periodo !== mesAct || cc.monto !== monto || !!cc.cuota1?.pagada !== pagada) {
        c.cuentaCorrienteMono = { periodo: mesAct, monto, archivoNombre: cc.periodo === mesAct ? (cc.archivoNombre || '') : '', archivoFecha: cc.periodo === mesAct ? (cc.archivoFecha || '') : '',
          cuota1: { vencimiento: cuotasMes[0].vencimiento, importe: monto, fechaPago: pagada ? cuotasMes[0].fechaPago : '', pagada },
          cuota2: { vencimiento: '', importe: 0, fechaPago: '', pagada: false } };
        cambio = true;
      }
    }
  });
  if (cambio) guardarClientes();
  return cambio;
}
/* Pestaña Ingresos Brutos: para el Simplificado de ARBA, un renglón por período con la cuota fija
   (se crea o actualiza solo; no toca los cálculos de Régimen Local o Convenio Multilateral). */
function syncIIBBSimplificado(c, periodo, monto) {
  if (!monto || !periodo) return false;
  const lista = c.iibbCalculos || (c.iibbCalculos = []);
  const fact = Math.round((Number(getDatosMes(c, periodo).ingresos) || 0) * 100) / 100;
  const x = lista.find(i => i.periodo === periodo && i.regimen === 'simplificado');
  if (x) {
    if (x.monto === monto && x.cuotaFija === monto && x.facturacion === fact) return false;
    Object.assign(x, { monto, cuotaFija: monto, facturacion: fact, alicuota: 0 }); return true;
  }
  lista.push({ id: generarId('iibb'), periodo, regimen: 'simplificado', provincia: 'Buenos Aires', facturacion: fact, alicuota: 0, cuotaFija: monto, monto, fecha: fechaHoyISO(), auto: true });
  return true;
}
/* ── DESPLAZAMIENTO SUAVE ──
   La ruedita suma a un destino y la página lo sigue con una curva basada en el tiempo real de cada
   cuadro: mismo recorrido y mismo ritmo siempre, sin importar si la ruedita se mueve rápido o despacio.
   "Rápida" = desplazamiento del sistema, sin intervenir. Medido con ruedita real: ver estado.md. */
const VELOCIDAD_SCROLL = { lenta: 0.5, normal: 0.7, rapida: 1 };
/* se relee la configuración como mucho una vez por segundo: no se lee el almacenamiento en cada clic de la ruedita */
let _factorScroll = null, _factorScrollEn = 0;
function factorScroll() {
  const ahora = performance.now();
  if (_factorScroll === null || ahora - _factorScrollEn > 1000) {
    _factorScroll = VELOCIDAD_SCROLL[leerConfigNotif().velocidadScroll || (window.monoArca ? 'lenta' : 'rapida')] ?? 1;
    _factorScrollEn = ahora;
  }
  return _factorScroll;
}
function _contenedorScroll(el) {
  for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
    if (n.scrollHeight > n.clientHeight + 1) { const oy = getComputedStyle(n).overflowY; if (oy === 'auto' || oy === 'scroll') return n; }
  }
  return document.scrollingElement || document.documentElement;
}
(function () {
  const estados = new WeakMap();
  const TAU = 45;   /* ms: cuánto tarda en acercarse al destino (más chico = más ágil). 45 = elegido por Matias (2026-09-26) entre 95 / 45 / inmediato */
  document.addEventListener('wheel', e => {
    if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const f = factorScroll(); if (f >= 1) return;
    const el = _contenedorScroll(e.target);
    const max = el.scrollHeight - el.clientHeight;
    const delta = (e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * el.clientHeight : e.deltaY) * f;
    let s = estados.get(el);
    if (!s) { s = { destino: 0, actual: 0, escrito: -1, raf: 0, t: 0 }; estados.set(el, s); }
    if (!s.raf || Math.abs(el.scrollTop - s.escrito) > 2) { s.actual = s.destino = el.scrollTop; }   /* arranque o movido por otro lado */
    /* cambio de dirección: se descarta lo que faltaba recorrer para el otro lado y gira en el acto
       (antes terminaba de bajar lo pendiente antes de subir: se sentía que no respondía) */
    else if (Math.sign(delta) !== Math.sign(s.destino - s.actual) && Math.abs(s.destino - s.actual) > 1) s.destino = s.actual;
    const nuevo = Math.max(0, Math.min(max, s.destino + delta));
    if (nuevo === s.destino && !s.raf) return;          /* en el borde: deja que se mueva el contenedor de afuera */
    e.preventDefault();
    s.destino = nuevo;
    if (s.raf) return;
    s.t = performance.now();
    /* "instant": mueve sin la animación CSS de la página y sin tocar estilos (cambiar estilos recalcula todo) */
    const paso = t => {
      if (Math.abs(el.scrollTop - s.escrito) > 2 && s.escrito >= 0) { s.raf = 0; s.escrito = -1; return; }   /* lo movieron con la barra o el teclado */
      const dt = Math.min(64, t - s.t); s.t = t;
      s.actual += (s.destino - s.actual) * (1 - Math.exp(-dt / TAU));
      if (Math.abs(s.destino - s.actual) < 0.5) s.actual = s.destino;
      el.scrollTo({ top: s.actual, behavior: 'instant' }); s.escrito = s.actual;   /* sin volver a leer la posición: evita recalcular la página */
      if (s.actual === s.destino) { s.raf = 0; s.escrito = -1; return; }
      s.raf = requestAnimationFrame(paso);
    };
    s.escrito = s.actual;
    s.raf = requestAnimationFrame(paso);
  }, { passive: false });
})();

/* ── CUÁNDO ACTUALIZAR DESDE ARCA ──
   Fechas en que conviene actualizar cada cliente y para qué: 3 días hábiles después del vencimiento del
   Monotributo (ya se ve si se debitó, el mes anterior está cerrado y llegaron sus facturas y gastos),
   después de cada anticipo de IIBB, y a principios de enero y julio para la recategorización. */
function sumarHabiles(iso, n) {
  const d = new Date(iso + 'T00:00:00');
  const habil = () => d.getDay() !== 0 && d.getDay() !== 6 && !FERIADOS_FIJOS.includes(isoFecha(d).slice(5));
  while (!habil()) d.setDate(d.getDate() + 1);
  while (n > 0) { d.setDate(d.getDate() + 1); if (habil()) n--; }
  return isoFecha(d);
}
/* ¿Toca actualizar este cliente desde ARCA? Lo mismo que avisa la campanita: un control del calendario pendiente
   (cuota, facturación, recategorización) o más de N días sin actualizar (Configurar avisos). */
function estadoActualizacionArca(c) {
  const dias = c.arcaActualizado ? -diasHasta(c.arcaActualizado) : null;
  if (c.esEjemplo || c.pausado?.activo || !validarCUIT(c.ficha?.cuit || '')) return { toca: false, dias, plan: { pendiente: null } };
  const plan = planActualizacionArca(c);
  const limite = Number(leerConfigNotif().diasArca) || 30;
  const toca = !!plan.pendiente || dias === null || dias >= limite;
  const texto = dias === null ? 'Nunca actualizado' : dias === 0 ? 'Actualizar hoy' : `Hace ${dias} ${dias === 1 ? 'día' : 'días'}`;
  return { toca, dias, plan, texto, motivo: plan.pendiente ? plan.pendiente.motivos[0] : '' };
}
function clientesDesactualizados() { return window.monoArca ? clientes.filter(c => estadoActualizacionArca(c).toca) : []; }
function renderBotonDesactualizados() {
  const b = document.getElementById('btn-desactualizados'); if (!b) return;
  const n = clientesDesactualizados().length;
  b.style.display = n ? '' : 'none';
  b.innerHTML = `<i class="ti ti-clock-exclamation"></i> Actualizar los desactualizados (${n})`;
  b.title = 'Actualiza desde ARCA solo a los clientes que tienen un control pendiente o llevan mucho sin actualizar';
}
function planActualizacionArca(c) {
  const cfg = cuotaAutoConfig(c);
  const hoy = fechaHoyISO(), ult = c.arcaActualizado || '';
  const mesDe = (p, n) => { const [a, m] = p.split('-').map(Number); return _mesKey(new Date(a, m - 1 + n, 1)); };
  const M = {};   /* fecha → motivos */
  const add = (fecha, motivo) => { (M[fecha] = M[fecha] || []).push(motivo); };
  const act = mesActualISO();
  [mesDe(act, -1), act, mesDe(act, 1)].forEach(p => {
    const venc = vencimientoMensual(p), f = sumarHabiles(venc, 3);
    add(f, `ver si se debitó la cuota de ${_mesNombre(p)}${cfg.iibb === 'arba' ? ' y el Ingresos Brutos' : ''} (vence el ${fFecha(venc)})`);
    add(f, `cargar la facturación y los gastos de ${_mesNombre(mesDe(p, -1))}, y controlar las facturas recibidas y los gastos contra lo facturado`);
  });
  (c.vencimientos || []).filter(v => v.auto === 'iibbAnt' && !v.pagada).forEach(v => add(sumarHabiles(v.vencimiento, 3), `ver si se pagó el anticipo de Ingresos Brutos de ${_mesNombre(v.periodo)}`));
  const R = recatProxima();
  add(sumarHabiles(`${R.anio}-${R.feb ? '01' : '07'}-07`, 0), `tener cerrado el período que evalúa ARCA para la recategorización de ${R.nombre} (se hace hasta el ${R.limite})`);
  const fechas = Object.keys(M).sort();
  const pendientes = fechas.filter(f => f <= hoy && ult < f);
  const proxima = fechas.find(f => f > hoy);
  const unir = f => [...new Set(M[f])];
  return { ultima: ult, pendiente: pendientes.length ? { fecha: pendientes[pendientes.length - 1], motivos: [...new Set(pendientes.slice().reverse().flatMap(unir))] } : null,
    proxima: proxima ? { fecha: proxima, motivos: unir(proxima) } : null };
}
function renderPlanArca(c) {
  const cont = document.getElementById('ficha-arca-plan'); if (!cont) return;
  if (!window.monoArca || !c.ficha?.cuit || c.esEjemplo) { cont.innerHTML = ''; return; }
  const P = planActualizacionArca(c);
  const lista = m => `<ul style="margin:6px 0 0 16px;padding:0;display:grid;gap:3px">${m.map(x => `<li>${esc(x.charAt(0).toUpperCase() + x.slice(1))}.</li>`).join('')}</ul>`;
  cont.innerHTML = P.pendiente
    ? `<div class="alert alert-accent" style="margin:0 0 16px"><i class="ti ti-cloud-download"></i><div><strong>Toca actualizar desde ARCA</strong> (recomendado desde el ${fFecha(P.pendiente.fecha)}${P.ultima ? `; la última fue el ${fFecha(P.ultima)}` : ''}) para:${lista(P.pendiente.motivos)}
        <button type="button" class="btn btn-primary btn-sm" style="margin-top:8px" onclick="abrirActualizacionArca(clienteActualId)"><i class="ti ti-cloud-download"></i> Actualizar ahora</button></div></div>`
    : `<div style="font-size:12.5px;color:var(--text-secondary);margin:0 0 14px;display:flex;gap:8px;align-items:flex-start"><i class="ti ti-calendar-event" style="margin-top:2px"></i><div>
        ${P.ultima ? `Actualizado desde ARCA el ${fFecha(P.ultima)}. ` : ''}${P.proxima ? `<strong>Próxima actualización recomendada: ${fFecha(P.proxima.fecha)}</strong>, para ${esc(P.proxima.motivos.join('; '))}.` : ''}</div></div>`;
}
function marcarDebitoNoCobrado(id) {
  const c = getCliente(clienteActualId); if (!c) return;
  const v = (c.vencimientos || []).find(x => x.id === id); if (!v) return;
  v.pagada = false; v.fechaPago = ''; v.porDebito = false; v.debitoRechazado = true;
  v.observacion = (v.observacion ? v.observacion + ' ' : '') + 'El débito automático no se cobró.';
  generarCuotasAutomaticas(); guardarClientes();
  renderVencimientosDeudas(c); renderResumenDeuda(c, calcularKPIs(c)); renderNotificaciones();
  mostrarToast('Marcada como no cobrada: queda como deuda vencida.', 'success');
}
function renderCuotaAuto(c) {
  const cont = document.getElementById('cuota-auto'); if (!cont) return;
  const cfg = cuotaAutoConfig(c);
  const p = _mesKey(new Date(hoyMedianoche().getFullYear(), hoyMedianoche().getMonth() + (diasHasta(vencimientoMensual(mesActualISO())) < 0 ? 1 : 0), 1));
  const imp = importesCuotaAuto(c, p);
  const chk = (k, txt, extra = '') => `<label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer"><input type="checkbox" style="width:auto" data-cuota-auto="${k}" ${cfg[k] !== false && cfg[k] !== 'no' ? 'checked' : ''}> ${txt}${extra}</label>`;
  cont.innerHTML = `
    <div style="display:grid;gap:10px;margin-bottom:14px">
      ${chk('activo', 'Generar las cuotas automáticamente todos los meses')}
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;flex-wrap:wrap">Ingresos Brutos:
        <select data-cuota-auto="iibb" style="width:auto;min-width:260px">
          ${[['no', 'Sin definir'], ['arba', 'Simplificado ARBA (incluido en la cuota)'], ['local', 'Régimen Local (anticipo mensual)'], ['cm', 'Convenio Multilateral (CM03)'], ['ninguno', 'No está inscripto']]
            .map(([v, t]) => `<option value="${v}" ${(cfg.iibb || 'no') === v ? 'selected' : ''}>${t}</option>`).join('')}
        </select></label>
      ${cfg.iibb === 'local' || cfg.iibb === 'cm' ? `<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;padding-left:4px">
        ${cfg.iibb === 'local' ? `<label style="font-size:12px;display:grid;gap:4px">Provincia<select data-cuota-auto="iibbProvincia" style="width:auto">${[...document.querySelectorAll('#iibb-provincia option')].map(o => `<option value="${esc(o.value)}" data-alicuota="${o.dataset.alicuota}" ${(cfg.iibbProvincia || 'Buenos Aires') === o.value ? 'selected' : ''}>${esc(o.textContent)}</option>`).join('')}</select></label>` : ''}
        <label style="font-size:12px;display:grid;gap:4px">Alícuota (%)<input type="number" step="0.01" min="0" max="20" data-cuota-auto="iibbAlicuota" value="${cfg.iibbAlicuota ?? ''}" style="width:110px"></label>
        ${cfg.iibb === 'local' && (cfg.iibbProvincia || 'Buenos Aires') !== 'Buenos Aires' ? `<label style="font-size:12px;display:grid;gap:4px">Día de vencimiento<input type="number" min="1" max="28" data-cuota-auto="iibbDiaVenc" value="${cfg.iibbDiaVenc ?? ''}" style="width:110px"></label>` : ''}
        <span class="info-tip" tabindex="0"><span class="tip-bubble">Cada mes cerrado se genera el anticipo con la facturación real del mes por la alícuota, con el vencimiento oficial según la terminación del CUIT (ARBA o Convenio Multilateral). Es una estimación: hay que descontar retenciones y percepciones, y en Convenio el importe final sale del CM03 con los coeficientes. Para otras provincias en Régimen Local indicá el día de vencimiento de su calendario.</span></span>
      </div>` : ''}
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;flex-wrap:wrap">Cómo paga:
        <select data-cuota-auto="formaPago" style="width:auto;min-width:260px">
          ${Object.entries(FORMAS_PAGO).map(([v, t]) => `<option value="${v}" ${formaPagoDe(c) === v ? 'selected' : ''}>${t}</option>`).join('')}
        </select><span class="info-tip" tabindex="0"><span class="tip-bubble">Con débito automático, al pasar el vencimiento la cuota se da por cobrada sola (si el banco no la debitó, tocá "No se cobró" en Deudas). Con VEP o QR, el cliente paga y la app le puede mandar el aviso de pago sola. Si lo pagás vos, no se le avisa al cliente.</span></span></label>
      ${formaPagoDe(c) === 'vep' || formaPagoDe(c) === 'qr' ? `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding-left:4px;font-size:13px">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" style="width:auto" data-cuota-auto="avisoAuto" ${cfg.avisoAuto !== false ? 'checked' : ''}> Mandarle el aviso de pago solo</label>
        <label style="display:flex;align-items:center;gap:6px">(<input type="number" min="1" max="20" data-cuota-auto="avisoDias" value="${avisoDiasDe(c)}" style="width:62px"> días antes del vencimiento)</label>
        ${c.ficha?.email ? '' : '<span style="color:var(--warning-text);font-size:12px">Falta el mail del cliente en la ficha.</span>'}</div>` : ''}
      <div style="font-size:12px;color:var(--text-muted);margin-top:2px">La cuota incluye:</div>
      <div style="display:flex;gap:16px;flex-wrap:wrap">${chk('impuesto', 'Impuesto integrado')}${chk('sipa', 'Jubilación (SIPA)')}${chk('obraSocial', 'Obra social')}</div>
    </div>
    ${cfg.activo ? `<div class="alert alert-accent" style="margin:0"><i class="ti ti-calendar-event"></i><div>Próxima cuota: <strong>${_mesNombre(p)}</strong>, vence el <strong>${fFecha(vencimientoMensual(p))}</strong> · Monotributo <strong>${$m(imp.mono)}</strong>${cfg.iibb === 'arba' ? ` + IIBB ARBA <strong>${$m(imp.iibb)}</strong> = <strong>${$m(imp.mono + imp.iibb)}</strong>` : ''} (categoría ${imp.cat}${c.parametros.tipoActividad === 'bienes' ? ', venta de bienes' : ', servicios'}).${imp.estimado ? ' Importe estimado con la inflación del INDEC.' : ''}</div></div>` : ''}`;
}
document.addEventListener('change', e => {
  const k = e.target.dataset?.cuotaAuto; if (!k) return;
  const c = getCliente(clienteActualId); if (!c) return;
  const cfg = cuotaAutoConfig(c);
  if (k === 'iibb') {
    cfg.iibb = e.target.value;
    if ((cfg.iibb === 'local' || cfg.iibb === 'cm') && !cfg.iibbDesde) {
      const [a, m] = mesActualISO().split('-').map(Number); cfg.iibbDesde = _mesKey(new Date(a, m - 2, 1));   /* desde el anticipo del mes pasado, que vence este mes */
    }
    if (cfg.iibb === 'local' && cfg.iibbAlicuota == null) cfg.iibbAlicuota = Number(document.querySelector(`#iibb-provincia option[value="${cfg.iibbProvincia || 'Buenos Aires'}"]`)?.dataset.alicuota) || null;
  } else if (k === 'iibbProvincia') {
    cfg.iibbProvincia = e.target.value;
    cfg.iibbAlicuota = Number(e.target.selectedOptions[0]?.dataset.alicuota) || cfg.iibbAlicuota;
  } else if (k === 'iibbAlicuota' || k === 'iibbDiaVenc') {
    const v = Number(e.target.value); cfg[k] = e.target.value === '' || isNaN(v) ? null : v;
  } else if (k === 'formaPago') {
    const antes = cfg.debito;
    cfg.formaPago = e.target.value; cfg.debito = cfg.formaPago === 'debito';   /* "debito" lo siguen usando las cuotas automáticas */
    if (cfg.debito && !antes) cfg.debitoDesde = fechaHoyISO();
  } else if (k === 'avisoDias') {
    const v = Math.round(Number(e.target.value)); cfg.avisoDias = v >= 1 && v <= 20 ? v : 5;
  } else cfg[k] = e.target.checked;
  if (k === 'debito' && e.target.checked) cfg.debitoDesde = fechaHoyISO();
  if (k === 'activo' && e.target.checked) cfg.desde = primerPeriodoPendiente();
  generarCuotasAutomaticas(); guardarClientes();
  renderCuotaAuto(c); renderPagoMes(c); renderCuentaCorrienteMono(c);
  mostrarToast('Configuración de cuotas automáticas guardada.', 'success');
});

/* ── PAGO DEL MES Y AVISO DE PAGO AL CLIENTE ──
   Para quien no tiene débito automático: qué tiene que pagar en los próximos días (cuota del Monotributo,
   IIBB Simplificado de ARBA y anticipos de Régimen Local / Convenio), el total y cómo pagarlo. El aviso se
   manda por mail (o se copia para WhatsApp) y, si paga con VEP o QR, la app lo manda sola unos días antes
   del vencimiento, una sola vez por obligación. La app nunca paga: prepara, avisa y después verifica
   (al actualizar desde ARCA, la cuenta corriente marca lo pagado). */
const FORMAS_PAGO = { debito: 'Débito automático', vep: 'VEP por home banking', qr: 'QR / billetera (Mercado Pago, etc.)', estudio: 'Lo paga el estudio' };
function formaPagoDe(c) {
  const cfg = cuotaAutoConfig(c);
  if (cfg.debito) return 'debito';
  return cfg.formaPago && cfg.formaPago !== 'debito' && FORMAS_PAGO[cfg.formaPago] ? cfg.formaPago : 'vep';
}
function avisoDiasDe(c) { const d = Number(cuotaAutoConfig(c).avisoDias); return d >= 1 && d <= 20 ? d : 5; }
/* Obligaciones impagas que vencen en los próximos `dias` días (o ya vencidas), agrupadas por vencimiento */
/* Cuota que cobra el débito automático: la del Monotributo y el IIBB Simplificado de ARBA (generadas por la app
   o traídas de ARCA, que no tienen la marca "auto"). Los anticipos de Local / Convenio nunca se debitan. */
function _esDebitable(v) {
  if (v.auto === 'mono' || v.auto === 'iibb') return true;
  if (v.auto === 'iibbAnt') return false;
  return v.tipo === 'cuota' || /monotributo|simplificado/i.test(v.obligacion || '');
}
function pagoDelMes(c, dias = 35) {
  const debito = formaPagoDe(c) === 'debito';
  const items = (c.vencimientos || []).filter(v => !v.pagada && v.vencimiento && (diasHasta(v.vencimiento) ?? 999) <= dias)
    /* con débito, lo que todavía no venció se cobra solo; lo vencido impago queda (el débito no se cobró) */
    .filter(v => !(debito && _esDebitable(v) && (diasHasta(v.vencimiento) ?? -1) >= 0))
    .sort((a, b) => a.vencimiento.localeCompare(b.vencimiento) || (Number(b.importe) || 0) - (Number(a.importe) || 0));
  return { items, total: items.reduce((s, v) => s + (Number(v.importe) || 0), 0) };
}
function _conceptoPago(v) {
  const mes = /^\d{4}-\d{2}$/.test(v.periodo || '') ? _mesNombre(v.periodo) : (v.periodo || '');
  if (v.auto === 'iibbAnt') return `Anticipo de Ingresos Brutos de ${mes}`;
  if (v.auto === 'mono' || /^cuota monotributo$/i.test(v.obligacion || '')) return `Cuota del Monotributo ${mes}`.trim();
  if (v.auto === 'iibb' || /arba.*simplificado/i.test(v.obligacion || '')) return `Ingresos Brutos ARBA ${mes} (va junto con la cuota)`.replace('  ', ' ');
  /* si el nombre ya dice el período ("… sep/2026"), no se repite */
  return v.obligacion + (mes && !/\d{4}/.test(v.obligacion || '') ? ` (${mes})` : '');
}
/* Pasos para pagar según la forma de pago (para el mail y WhatsApp) */
function pasosPago(forma, hayAnticipo) {
  const P = [];
  if (forma === 'vep') P.push('Entrá a arca.gob.ar con tu CUIT y clave fiscal y abrí el Monotributo.', 'En la opción de pago elegí VEP (Volante Electrónico de Pago) y la red de tu banco (Link, Banelco o Interbanking).', 'Después, en tu home banking, entrá a Pagos → AFIP/ARCA → VEP, poné tu CUIT y pagalo antes del vencimiento.');
  else if (forma === 'qr') P.push('Entrá a arca.gob.ar con tu CUIT y clave fiscal y abrí el Monotributo.', 'En la opción de pago elegí pagar con código QR.', 'Escanealo con Mercado Pago u otra billetera y confirmá el pago antes del vencimiento.');
  if (hayAnticipo) P.push('El anticipo de Ingresos Brutos lo liquido yo y te paso el comprobante para que lo pagues.');
  return P;
}
function armarAvisoPago(c, items) {
  const cfg = leerConfigNotif(), forma = formaPagoDe(c);
  const nombre = (c.ficha?.razonSocial || '').split(',').pop().trim() || c.ficha?.razonSocial || '';
  const total = items.reduce((s, v) => s + (Number(v.importe) || 0), 0);
  const primero = items.reduce((m, v) => !m || v.vencimiento < m ? v.vencimiento : m, '');
  const hayAnticipo = items.some(v => v.auto === 'iibbAnt');
  const pasos = pasosPago(forma, hayAnticipo);
  const mail = armarMail({
    titulo: 'Tu pago del Monotributo',
    parrafos: [`Hola ${nombre}:`, `Te paso lo que tenés que pagar${primero ? `; el primer vencimiento es ${fechaLargaMail(primero).toLowerCase()}` : ''}. Total: ${$m(total)}.`],
    secciones: [
      { titulo: 'A pagar', color: 'azul', items: items.map(v => ({ principal: _conceptoPago(v), detalle: `Vence ${fechaLargaMail(v.vencimiento).toLowerCase()}${diasHasta(v.vencimiento) < 0 ? ' (ya vencido: suma intereses)' : ''}`, monto: $m(v.importe), color: diasHasta(v.vencimiento) < 0 ? 'rojo' : 'azul' })) },
      { titulo: 'Cómo pagarlo', color: 'gris', items: pasos.map((t, i) => ({ principal: `${i + 1}. ${t}` })) },
    ],
    boton: forma === 'vep' || forma === 'qr' ? { texto: 'Ir a ARCA', url: 'https://www.arca.gob.ar/' } : null,
    cierre: 'Si ya lo pagaste, ignorá este mensaje. Cualquier duda, respondeme este mail.',
    firma: cfg.firma ? `Saludos,\n${cfg.firma}` : 'Saludos.',
    pie: 'Aviso enviado desde MC Monocontrol.',
  });
  const whatsapp = [`Hola ${nombre}! Te paso lo que tenés que pagar del Monotributo:`, ...items.map(v => `• ${_conceptoPago(v)}: ${$m(v.importe)} (vence ${fFecha(v.vencimiento)})`), `Total: ${$m(total)}`, '', pasos.length ? 'Cómo pagarlo:' : '', ...pasos.map((t, i) => `${i + 1}. ${t}`), '', 'Si ya lo pagaste, ignorá este mensaje.'].filter((l, i, a) => l || a[i - 1]).join('\n').trim();
  return { mail, whatsapp, asunto: `Tu pago del Monotributo${primero ? ` · vence el ${fFecha(primero)}` : ''}`, total };
}
function _marcarAvisado(items, via) { const hoy = fechaHoyISO(); items.forEach(v => { v.avisoPago = { fecha: hoy, via }; }); }
function renderPagoMes(c) {
  const cont = document.getElementById('pago-mes'); if (!cont) return;
  const forma = formaPagoDe(c), { items, total } = pagoDelMes(c);
  const encabezado = { debito: 'Paga con <strong>débito automático</strong>: la cuota se cobra sola.', vep: 'Paga con <strong>VEP</strong> desde su home banking.', qr: 'Paga con <strong>QR</strong> desde una billetera.', estudio: '<strong>Lo pagás vos</strong>: no se le manda aviso al cliente.' }[forma];
  if (!items.length) { cont.innerHTML = `<div style="font-size:13px;color:var(--text-secondary)">${encabezado} No hay nada para pagar en los próximos días.</div>`; return; }
  const fila = v => { const d = diasHasta(v.vencimiento);
    return `<div class="pago-fila"><div class="txt"><strong>${esc(_conceptoPago(v))}</strong><small>${d < 0 ? `<span style="color:var(--danger)">Vencido hace ${plural(-d, 'día', 'días')}</span>` : `<span>${d === 0 ? 'Vence hoy' : `Vence el ${fFecha(v.vencimiento)} (en ${plural(d, 'día', 'días')})`}</span>`}${v.avisoPago ? `<span> · Aviso enviado el ${fFecha(v.avisoPago.fecha)}${v.avisoPago.via === 'whatsapp' ? ' (WhatsApp)' : ''}</span>` : ''}</small></div><div class="monto">${$m(v.importe)}</div></div>`; };
  const puedeAvisar = forma !== 'estudio';
  cont.innerHTML = `<div style="font-size:13px;color:var(--text-secondary);margin-bottom:10px">${encabezado}${forma === 'debito' && items.length ? ' Los anticipos de Ingresos Brutos no se debitan: se liquidan y se pagan aparte.' : ''}</div>
    ${items.map(fila).join('')}
    <div class="pago-total"><span>Total</span><strong>${$m(total)}</strong></div>
    ${puedeAvisar ? `<div class="pago-acciones">
      <button type="button" class="btn btn-primary btn-sm" onclick="enviarAvisoPago()"><i class="ti ti-mail-forward"></i> Mandarle el aviso por mail</button>
      <button type="button" class="btn btn-secondary btn-sm" onclick="copiarAvisoPagoWhatsApp()"><i class="ti ti-brand-whatsapp"></i> Copiar para WhatsApp</button>
      ${(forma === 'vep' || forma === 'qr') && cuotaAutoConfig(c).avisoAuto !== false ? `<span class="pago-auto"><i class="ti ti-clock"></i> Se le manda solo ${plural(avisoDiasDe(c), 'día', 'días')} antes de cada vencimiento.</span>` : ''}</div>` : ''}`;
}
function enviarAvisoPago() {
  const c = getCliente(clienteActualId); if (!c) return;
  const email = c.ficha?.email;
  if (!email) { mostrarToast('Este cliente no tiene un email cargado en su ficha.', 'danger'); return; }
  const { items } = pagoDelMes(c); if (!items.length) return;
  const A = armarAvisoPago(c, items), cfg = leerConfigNotif();
  const enviar = async () => {
    if (await mandarMail(email, A.asunto, A.mail, { responderA: cfg.email, remitente: remitenteDeFirma(cfg.firma) }) || !envioAuto.configurado) {
      _marcarAvisado(items, 'mail'); guardarClientes(); renderPagoMes(c);
      if (envioAuto.configurado) mostrarToast(`Aviso de pago enviado a ${email}.`, 'success');
    }
  };
  if (!envioAuto.configurado) { enviar(); return; }
  pedirConfirmacion(`Se le va a mandar a ${email} el aviso de pago por ${$m(A.total)}:\n\n${A.whatsapp}`, enviar, { texto: 'Sí, enviar', icono: 'ti-send' });
}
function copiarAvisoPagoWhatsApp() {
  const c = getCliente(clienteActualId); if (!c) return;
  const { items } = pagoDelMes(c); if (!items.length) return;
  navigator.clipboard.writeText(armarAvisoPago(c, items).whatsapp).then(() => {
    _marcarAvisado(items, 'whatsapp'); guardarClientes(); renderPagoMes(c);
    mostrarToast('Aviso copiado: pegalo en el chat de WhatsApp del cliente.', 'success');
  }, () => mostrarToast('No se pudo copiar el aviso.', 'danger'));
}
/* Envío automático (VEP / QR): una sola vez por obligación, cuando faltan `avisoDias` días o menos */
let _enviandoAvisosPago = false;
async function enviarAvisosPagoAutomaticos() {
  if (!envioAuto.configurado || _enviandoAvisosPago) return;
  _enviandoAvisosPago = true;
  const enviados = [];
  try {
    for (const c of clientes) {
      if (c.pausado?.activo || c.esEjemplo || !c.ficha?.email) continue;
      const forma = formaPagoDe(c); if ((forma !== 'vep' && forma !== 'qr') || cuotaAutoConfig(c).avisoAuto === false) continue;
      const dias = avisoDiasDe(c);
      const items = pagoDelMes(c, dias).items.filter(v => !v.avisoPago && (diasHasta(v.vencimiento) ?? -1) >= 0);
      if (!items.length) continue;
      const A = armarAvisoPago(c, pagoDelMes(c, dias).items.filter(v => (diasHasta(v.vencimiento) ?? -1) >= 0));
      const cfg = leerConfigNotif();
      if (await mandarMail(c.ficha.email, A.asunto, A.mail, { responderA: cfg.email, remitente: remitenteDeFirma(cfg.firma) })) {
        _marcarAvisado(items, 'mail-auto'); enviados.push((c.ficha.razonSocial || '').split('(')[0].trim());
        guardarClientes();
      }
    }
  } finally { _enviandoAvisosPago = false; }
  if (enviados.length) {
    mostrarToast(`Aviso de pago enviado solo a: ${enviados.join(', ')}.`, 'success');
    const c = clienteActualId && getCliente(clienteActualId); if (c) renderPagoMes(c);
  }
}
setInterval(enviarAvisosPagoAutomaticos, 30 * 60 * 1000);

/* ── ACTUALIZAR DESDE ARCA (solo en el programa de escritorio) ──
   El programa abre ARCA en otra ventana y va mandando lo que lee de cada pantalla
   (ver arca.js / arca-lector.js). Acá se junta todo y, al aplicar, se actualiza el cliente
   con las mismas reglas que una carga manual: ARCA es la fuente de verdad para la ficha,
   la categoría, las cuotas pagas/impagas y la facturación; los gastos recibidos se suman
   a Control ARCA respetando lo que ya se clasificó. */
const ARCA_PASOS = [
  ['inicio', 'Monotributo: categoría, cuota, débito automático e IIBB'],
  ['datosMono', 'Datos del monotributo: actividades, obra social y energía'],
  ['datosPers', 'Datos personales: domicilio, mails y teléfonos'],
  ['constancias', 'Fecha de alta en el Monotributo'],
  ['debito', 'Débito automático: banco y CBU o tarjeta (si tiene)'],
  ['planes', 'Planes de pago (si tiene)'],
  ['sifere', 'Convenio Multilateral: alícuotas y coeficientes (solo si está en Convenio)'],
  ['ccma', 'Cuenta corriente: cuotas pagadas, deudas y saldo a favor'],
  ['emitidos', 'Facturas emitidas (ingresos)'],
  ['recibidos', 'Facturas recibidas (gastos)'],
];
let arcaSesion = null;
if (window.monoArca) {
  document.body.classList.add('es-escritorio');
  window.monoArca.alRecibir((tipo, d) => {
    if (!arcaSesion) return;
    if (tipo === 'datos') {
      const dig = s => String(s || '').replace(/\D/g, '');
      /* un número que no es un CUIT válido no cuenta como "otro CUIT" (antes descartaba lecturas buenas) */
      if (d.cuit && !validarCUIT(d.cuit)) d.cuit = '';
      if (arcaSesion.cuit && d.cuit && dig(d.cuit) !== dig(arcaSesion.cuit)) {
        /* Entró con la clave de otra persona: nunca se pisa al cliente abierto. Lo leído se carga en el
           cliente de ese CUIT (si ya existe) o como cliente nuevo. */
        if (Object.keys(arcaSesion.datos).length && !arcaSesion.cambioCuit) { arcaLog(`Se ignoró una pantalla de otro CUIT (${d.cuit}).`, 'error'); return; }
        const existente = clientes.find(x => dig(x.ficha?.cuit) === dig(d.cuit));
        arcaLog(`La clave es de otro CUIT (${d.cuit}), no de ${arcaSesion.nombre || 'este cliente'}. ${existente ? `Se va a actualizar a ${existente.ficha.razonSocial}.` : 'Se va a cargar como cliente nuevo.'}`, 'error');
        arcaSesion.clienteId = existente ? existente.id : null; arcaSesion.cuit = d.cuit; arcaSesion.nombre = existente?.ficha?.razonSocial || ''; arcaSesion.cambioCuit = true;
        document.getElementById('arca-titulo').textContent = existente ? `Actualizar desde ARCA — ${existente.ficha.razonSocial}` : 'Traer cliente desde ARCA';
      }
      if (!arcaSesion.cuit && d.cuit) arcaSesion.cuit = d.cuit;
      const control = revisarPantallaArca(d.tipo, d.datos);
      if (control.aviso) {
        const texto = `${ARCA_PASO_CORTO[d.tipo] || d.tipo}: ${control.aviso}. Puede que ARCA haya cambiado esa pantalla${control.usar ? '' : '; ese paso no se aplicó'}.`;
        if (!(arcaSesion.avisos ||= []).includes(texto)) { arcaSesion.avisos.push(texto); arcaLog(texto, 'error'); }
      }
      if (!control.usar) { renderArca(); return; }
      arcaSesion.datos[d.tipo] = d.datos;
      arcaSesion.pendiente = true;
    } else if (tipo === 'estado') arcaLog(d.texto, d.tipo);
    else if (tipo === 'fin') {
      /* terminó de leer (o se cerró ARCA): lo leído se aplica solo, sin tener que tocar nada */
      if (arcaSesion.pendiente) aplicarActualizacionArca();
      /* "Actualizar todos": si este cliente no se pudo aplicar, no se pasa al próximo como si estuviera listo */
      if (arcaCola && d.completo && arcaSesion.pendiente) d = { ...d, completo: false };
      else if (d.cerrada && !Object.keys(arcaSesion.datos).length) arcaLog('Se cerró la ventana de ARCA.', 'info');
      /* "Actualizar todos": terminado uno, se cierra ARCA y se abre el siguiente solo */
      if (arcaCola) {
        if (d.completo) { arcaCola.listos++; arcaCola.cerrandoAuto = true; window.monoArca.cerrar(); setTimeout(siguienteClienteCola, 1500); }
        else if (d.cerrada) { if (arcaCola.cerrandoAuto) arcaCola.cerrandoAuto = false; else arcaCola.pausada = true; }
      }
    }
    renderArca();
  });
}
function arcaLog(texto, tipo) {
  if (!arcaSesion || !texto) return;
  arcaSesion.log.push({ texto, tipo: tipo || 'info' });
  if (arcaSesion.log.length > 6) arcaSesion.log.shift();
  renderArca();
}
/* Cola de "Actualizar todos": un cliente por vez; cada uno entra con su clave. */
let arcaCola = null;
function abrirActualizacionTodos(soloDesactualizados) {
  if (!window.monoArca) { mostrarToast('La actualización desde ARCA está disponible en el programa de escritorio de MC Monocontrol.', 'danger'); return; }
  const ids = (soloDesactualizados === true ? clientesDesactualizados() : clientes.filter(c => !c.esEjemplo && !c.pausado?.activo && c.ficha?.cuit)).map(c => c.id);
  if (!ids.length) { mostrarToast(soloDesactualizados === true ? 'Todos los clientes están al día con ARCA.' : 'No hay clientes con CUIT para actualizar.', soloDesactualizados === true ? 'success' : 'danger'); return; }
  arcaCola = { ids, i: 0, listos: 0, pausada: false, cerrandoAuto: false };
  abrirActualizacionArca(ids[0], true);
  abrirVentanaArca();
}
function siguienteClienteCola() {
  if (!arcaCola) return;
  arcaCola.i++; arcaCola.pausada = false;
  if (arcaCola.i >= arcaCola.ids.length) {
    const n = arcaCola.listos; arcaCola = null;
    arcaLog(`Listo: se actualizaron ${n} cliente(s) desde ARCA.`, 'ok'); renderArca();
    mostrarToast(`Actualización completa: ${n} cliente(s).`, 'success');
    return;
  }
  abrirActualizacionArca(arcaCola.ids[arcaCola.i], true);
  abrirVentanaArca();
}
function terminarCola() { arcaCola = null; renderArca(); }
function abrirActualizacionArca(clienteId, desdeCola) {
  if (!window.monoArca) { mostrarToast('La actualización desde ARCA está disponible en el programa de escritorio de MC Monocontrol.', 'danger'); return; }
  if (!desdeCola) arcaCola = null;
  const c = clienteId ? getCliente(clienteId) : null;
  arcaSesion = { clienteId: c ? c.id : null, cuit: c?.ficha?.cuit || '', nombre: c?.ficha?.razonSocial || '', datos: {}, log: [], avisos: [], resumen: null };
  document.getElementById('arca-titulo').textContent = c ? `Actualizar desde ARCA — ${c.ficha.razonSocial}` : 'Traer cliente desde ARCA';
  renderArca();
  abrirModal('modal-arca-sync');
}
function abrirVentanaArca() {
  if (!arcaSesion) return;
  window.monoArca.abrir({ cuit: arcaSesion.cuit });
}
function cerrarModalArca() {
  cerrarModal('modal-arca-sync');
  if (window.monoArca) window.monoArca.cerrar();
}
function renderArca() {
  if (!arcaSesion) return;
  const D = arcaSesion.datos;
  const detalle = {
    inicio: d => d.categoria ? `Categoría ${d.categoria}${d.debito ? ' · débito automático' : ''}` : '',
    datosMono: d => `${(d.actividades || []).length} actividad(es)`,
    datosPers: d => d.localidad || '',
    constancias: d => d.fechaAlta || 'no figura',
    debito: d => [d.banco, d.cbu || d.tarjeta].filter(Boolean).join(' · '),
    planes: d => (d.planes || []).length ? `${d.planes.length} plan(es)` : 'Sin planes',
    sifere: d => `${(d.jurisdicciones || []).length} jurisdicción(es)`,
    ccma: d => `Deuda ${$m(d.deudor)} · a favor ${$m(d.acreedor)}`,
    emitidos: d => `${(d.filas || []).length} comprobante(s)`,
    recibidos: d => `${(d.filas || []).length} comprobante(s)`,
  };
  const cola = arcaCola ? `<div class="alert alert-accent" style="margin:0 0 12px"><i class="ti ti-refresh"></i><div>
      <strong>Actualizando todos: cliente ${arcaCola.i + 1} de ${arcaCola.ids.length}</strong> — ${esc(arcaSesion.nombre)}${arcaSesion.cuit ? ` (CUIT ${esc(arcaSesion.cuit)})` : ''}.
      Ingresá con <strong>su</strong> clave fiscal. Cuando termina, sigue sola con el próximo.
      ${arcaCola.pausada ? `<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-primary btn-sm" onclick="siguienteClienteCola()">Seguir con el próximo</button><button type="button" class="btn btn-secondary btn-sm" onclick="abrirVentanaArca()">Reintentar este</button><button type="button" class="btn btn-secondary btn-sm" onclick="terminarCola()">Terminar</button></div>` : ''}
    </div></div>` : '';
  document.getElementById('arca-pasos').innerHTML = cola + ARCA_PASOS.map(([k, txt]) => `
    <div class="arca-paso ${D[k] ? 'ok' : ''}"><i class="ti ${D[k] ? 'ti-circle-check' : 'ti-circle-dashed'}"></i><span>${txt}</span>${D[k] ? `<small>${esc(detalle[k](D[k]))}</small>` : ''}</div>`).join('');
  document.getElementById('arca-log').innerHTML = arcaSesion.log.map(l => `<div class="${l.tipo === 'error' ? 'error' : l.tipo === 'ok' ? 'ok' : ''}">• ${esc(l.texto)}</div>`).join('');
  document.getElementById('arca-btn-aplicar').disabled = !Object.keys(D).length;
  const res = arcaSesion.resumen;
  document.getElementById('arca-resumen').innerHTML = res ? `<div class="alert alert-success arca-resumen" style="margin:0"><i class="ti ti-circle-check"></i><div><strong>Cambios aplicados a ${esc(res.nombre)}</strong>${res.lineas.length ? `<ul>${res.lineas.map(l => `<li>${l}</li>`).join('')}</ul>` : '<br>No había nada nuevo: estaba al día.'}</div></div>${res.faltantes ? `<div class="alert alert-accent" style="margin:10px 0 0"><i class="ti ti-list-check"></i><div>Quedan <strong>${res.faltantes} dato(s) que ARCA no tiene</strong> (los sabe solo el cliente). Los ves en la <strong>Carátula</strong>, en "Datos para completar", con un botón para pedírselos por mail.</div></div>` : ''}` : '';
}
const _MES_NUM = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };
const _isoDeDMA = s => { const m = String(s || '').match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : ''; };
const _titulo = s => String(s || '').toLowerCase().replace(/(^|[\s(.-])\S/g, x => x.toUpperCase());
function _descActividad(codigo, desc) {
  const of = CODIGOS_ARCA_OFICIALES.find(([c]) => c === codigo);
  if (of) return of[1];
  const t = String(desc || '').toLowerCase().replace(/\.$/, '');
  return t.charAt(0).toUpperCase() + t.slice(1).replace(/\bn\.c\.p(?!\.)/g, 'n.c.p.');
}
function aplicarActualizacionArca() {
  if (!arcaSesion) return;
  const D = arcaSesion.datos;
  const dig = s => String(s || '').replace(/\D/g, '');
  let c = arcaSesion.clienteId ? getCliente(arcaSesion.clienteId) : clientes.find(x => arcaSesion.cuit && dig(x.ficha?.cuit) === dig(arcaSesion.cuit));
  let nuevo = false;
  if (!c) {
    if (!arcaSesion.cuit) { mostrarToast('Todavía no se leyó ningún dato con CUIT de ARCA.', 'danger'); return; }
    c = normalizarCliente({ id: generarId('c'), ficha: { razonSocial: _titulo(D.datosPers?.nombre || D.inicio?.nombre || 'Cliente ARCA'), cuit: arcaSesion.cuit, cuil: arcaSesion.cuit },
      parametros: {}, ingresosGastos: {}, vencimientos: [], gastosARCA: [], gastosFijos: [], arcaActividades: [], iibbCalculos: [], cuentaCorrienteMono: null });
    clientes.push(c); nuevo = true;
  }
  /* Todo o nada: si algo de lo leído viene con un formato inesperado y el cálculo falla a mitad de camino,
     o no se puede guardar, el cliente vuelve a quedar exactamente como estaba (antes quedaba aplicado a
     medias y sin aviso). Lo leído sigue en pantalla para reintentar con "Aplicar". */
  const idx = clientes.indexOf(c), copia = nuevo ? null : JSON.stringify(c);
  const deshacer = () => {
    if (nuevo) { const i = clientes.indexOf(c); if (i >= 0) clientes.splice(i, 1); }
    else clientes[idx] = normalizarCliente(JSON.parse(copia));
    _memoLimpiar();
  };
  let lineas;
  const reg = { cambios: [], conflictos: [] };
  try {
    lineas = aplicarDatosArca(c, D, reg);
    if (nuevo) lineas.unshift('Cliente nuevo creado con los datos de ARCA.');
    /* diferencias pendientes: las nuevas reemplazan a las anteriores del mismo dato */
    c.arcaConflictos = [...(c.arcaConflictos || []).filter(x => !reg.conflictos.some(n => n.campo === x.campo)), ...reg.conflictos];
    registrarHistorialArca(c, D, 'ok', reg);
    generarCuotasAutomaticas();
  } catch (err) {
    console.error('Error al aplicar los datos de ARCA:', err);
    deshacer();
    try { generarCuotasAutomaticas(); } catch (e2) {}
    const pasos = Object.keys(D).join(', ');
    const motivo = err && err.message ? err.message : String(err);
    arcaLog(`No se pudo aplicar lo leído de ARCA (${motivo}). El cliente quedó como estaba. Pantallas leídas: ${pasos}.`, 'error');
    mostrarToast('No se pudo aplicar lo leído de ARCA: el cliente quedó como estaba. Podés reintentar con "Aplicar".', 'danger');
    /* el intento fallido igual queda en el historial del cliente (sin tocar ningún otro dato) */
    const cli = !nuevo && getCliente(c.id);
    if (cli) { registrarHistorialArca(cli, D, 'error', { cambios: [], conflictos: [] }, motivo); guardarClientes(); }
    return;
  }
  if (!guardarClientes()) { deshacer(); arcaLog('No se pudo guardar lo leído de ARCA (almacenamiento lleno o bloqueado). El cliente quedó como estaba.', 'error'); return; }
  arcaSesion.pendiente = false;
  arcaSesion.clienteId = c.id; arcaSesion.resumen = { nombre: c.ficha.razonSocial, lineas, faltantes: datosFaltantes(c).length };
  renderArca();
  _memoLimpiar(); renderNotificaciones(); renderBienvenidaKPIs?.();
  if (typeof renderDirectorio === 'function') renderDirectorio();
  if (clienteActualId === c.id) abrirDashboard(c.id);
  mostrarToast(`${c.ficha.razonSocial}: actualizado desde ARCA.`, 'success');
}
/* ── HISTORIAL DE ACTUALIZACIONES DESDE ARCA ──
   Cada actualización queda anotada en el cliente: cuándo, si se leyó todo, qué cambió campo por campo,
   qué quedó como diferencia con lo cargado a mano y si alguna pantalla vino con un formato raro. */
const ARCA_PASO_CORTO = { inicio: 'Monotributo', datosMono: 'Datos del monotributo', datosPers: 'Datos personales', constancias: 'Fecha de alta',
  debito: 'Débito automático', planes: 'Planes de pago', sifere: 'SIFERE', ccma: 'Cuenta corriente', emitidos: 'Facturas emitidas', recibidos: 'Facturas recibidas' };
const ARCA_HISTORIAL_MAX = 30;
function registrarHistorialArca(c, D, resultado, reg, error, opciones = {}) {
  const oficial = opciones.fuente === 'oficial';
  const necesarios = ['inicio', 'datosMono', 'datosPers', 'ccma', 'emitidos', 'recibidos', ...(D.inicio?.convenio ? ['sifere'] : [])];
  /* la consulta oficial solo trae la constancia: no "le falta" nada, no es una lectura completa de ARCA */
  const faltaron = oficial ? [] : necesarios.filter(k => !D[k]).map(k => ARCA_PASO_CORTO[k]);
  const avisos = oficial ? [...(opciones.avisos || [])] : [...(arcaSesion?.avisos || [])];
  const estado = resultado === 'error' ? 'error' : (!oficial && (faltaron.length || avisos.length) ? 'parcial' : 'completo');
  const lista = c.arcaHistorial || (c.arcaHistorial = []);
  lista.unshift({ id: generarId('h'), fecha: new Date().toISOString(), estado, fuente: oficial ? 'oficial' : 'ventana',
    leidos: oficial ? ['Constancia de inscripción (servicio oficial)'] : Object.keys(D).map(k => ARCA_PASO_CORTO[k] || k), faltaron,
    cambios: reg.cambios, conflictos: reg.conflictos.map(x => x.etiqueta), avisos, error: error || '' });
  if (lista.length > ARCA_HISTORIAL_MAX) lista.length = ARCA_HISTORIAL_MAX;
  return estado;
}
/* Control de cada pantalla leída: si ARCA cambió su formato y faltan los datos clave, se avisa
   (y lo que tenga una forma imposible de usar no se aplica) en vez de cargar cualquier cosa. */
function revisarPantallaArca(tipo, d) {
  if (!d || typeof d !== 'object') return { usar: false, aviso: 'llegó vacía' };
  const sinFilas = !Array.isArray(d.filas);
  switch (tipo) {
    case 'inicio': return d.categoria && /^[A-K]$/.test(d.categoria) ? { usar: true } : { usar: true, aviso: 'no se encontró la categoría' };
    case 'datosMono': return d.categoria || d.actividades?.length ? { usar: true } : { usar: true, aviso: 'no se encontraron la categoría ni las actividades' };
    case 'datosPers': return d.nombre || d.calle ? { usar: true } : { usar: true, aviso: 'no se encontraron el nombre ni el domicilio' };
    case 'ccma': return sinFilas ? { usar: false, aviso: 'no tiene la tabla de movimientos' } : { usar: true };
    case 'emitidos': case 'recibidos': return sinFilas ? { usar: false, aviso: 'no tiene la tabla de comprobantes' } : { usar: true };
    case 'sifere': return Array.isArray(d.jurisdicciones) ? { usar: true } : { usar: false, aviso: 'no tiene la tabla de jurisdicciones' };
    case 'planes': return Array.isArray(d.planes) ? { usar: true } : { usar: false, aviso: 'no tiene la lista de planes' };
    default: return { usar: true };
  }
}
/* Diferencias entre ARCA y lo cargado a mano: el usuario elige cuál queda */
function resolverConflictoArca(campo, usarArca) {
  const c = getCliente(clienteActualId); if (!c) return;
  const x = (c.arcaConflictos || []).find(k => k.campo === campo); if (!x) return;
  const [obj, k] = campo.startsWith('p.') ? [c.parametros, campo.slice(2)] : [c.ficha, campo];
  const antes = obj[k];
  if (usarArca) { obj[k] = x.arca; c.fichaOrigen[campo] = { fuente: 'arca', fecha: fechaHoyISO() }; }
  else c.fichaOrigen[campo] = { fuente: 'manual', fecha: fechaHoyISO(), arcaDescartado: x.arca };
  c.arcaConflictos = c.arcaConflictos.filter(k2 => k2.campo !== campo);
  if (!guardarClientes()) { obj[k] = antes; return; }
  if (usarArca && campo.startsWith('p.')) { generarCuotasAutomaticas(); guardarClientes(); }
  renderClienteActual();
  mostrarToast(usarArca ? `${x.etiqueta}: quedó lo de ARCA.` : `${x.etiqueta}: quedó lo tuyo.`, 'success');
}

/* ── SERVICIO OFICIAL DE ARCA (constancia de inscripción, con el certificado del estudio) ──
   Consulta categoría, actividad, domicilio y estado de TODOS los clientes sin pedirles la clave fiscal.
   Lo usa "Revisar estado en ARCA" en el directorio. Los datos se aplican con las mismas reglas que la
   lectura por la ventana de ARCA (no pisa lo cargado a mano) y cada consulta queda en el historial. */
let arcaOficial = { estado: null, revisando: false, progreso: '', resultados: null, mensaje: null, generando: false };
async function abrirArcaOficial() {
  if (!window.monoArcaOficial) { mostrarToast('El servicio oficial de ARCA está disponible en el programa de escritorio de MC Monocontrol.', 'danger'); return; }
  arcaOficial.mensaje = null;
  abrirModal('modal-arca-oficial');
  await refrescarArcaOficial();
}
async function refrescarArcaOficial() {
  arcaOficial.estado = await window.monoArcaOficial.estado();
  renderArcaOficial();
}
function _avisoOficial(texto, tipo) { arcaOficial.mensaje = { texto, tipo }; renderArcaOficial(); }
function renderArcaOficial() {
  const cuerpo = document.getElementById('arca-oficial-cuerpo'), pie = document.getElementById('arca-oficial-pie');
  if (!cuerpo) return;
  const E = arcaOficial.estado || {};
  const msg = arcaOficial.mensaje ? `<div class="alert alert-${arcaOficial.mensaje.tipo === 'error' ? 'danger' : arcaOficial.mensaje.tipo === 'ok' ? 'success' : 'accent'}" style="margin:0 0 14px"><i class="ti ti-${arcaOficial.mensaje.tipo === 'error' ? 'alert-circle' : 'info-circle'}"></i><div>${esc(arcaOficial.mensaje.texto)}</div></div>` : '';
  if (E.listo && !arcaOficial.configurando) {
    const R = arcaOficial.resultados;
    cuerpo.innerHTML = `${msg}
      <div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px">Consulta el padrón oficial de ARCA con el certificado del estudio (CUIT ${esc(cuitFmtApp(E.cuit))}${E.ambiente === 'homologacion' ? ', <strong>ambiente de prueba</strong>' : ''}; vence el ${fFecha(E.certificado?.vence)}).
        Trae <strong>categoría, actividad, domicilio fiscal y si sigue en el Monotributo</strong> de cada cliente, sin pedir claves. Las facturas y la cuenta corriente se siguen leyendo con "Actualizar desde ARCA".</div>
      ${arcaOficial.revisando ? `<div class="alert alert-accent" style="margin:0"><i class="ti ti-loader-2"></i><div>${esc(arcaOficial.progreso)}</div></div>` : ''}
      ${R ? renderResultadosOficial(R) : ''}`;
    pie.innerHTML = `<button type="button" class="btn btn-secondary" onclick="arcaOficial.configurando=true;renderArcaOficial()"><i class="ti ti-settings"></i> Certificado</button>
      <button type="button" class="btn btn-secondary" onclick="cerrarModal('modal-arca-oficial')">Cerrar</button>
      <button type="button" class="btn btn-primary" onclick="revisarTodosOficial()" ${arcaOficial.revisando ? 'disabled' : ''}><i class="ti ti-shield-check"></i> ${R ? 'Revisar de nuevo' : 'Revisar todos los clientes'}</button>`;
    return;
  }
  /* Configuración: los pasos del trámite */
  const paso = (n, hecho, titulo, contenido) => `<div style="display:grid;grid-template-columns:30px 1fr;gap:10px;padding:12px 0;border-top:1px solid var(--hairline)">
      <div class="avatar" style="width:28px;height:28px;font-size:13px;${hecho ? 'background:var(--success-bg);color:var(--success-text)' : ''}">${hecho ? '<i class="ti ti-check"></i>' : n}</div>
      <div><strong>${titulo}</strong><div style="font-size:13px;color:var(--text-secondary);margin-top:4px;display:grid;gap:8px">${contenido}</div></div></div>`;
  const cfgN = leerConfigNotif();
  cuerpo.innerHTML = `${msg}
    <div style="font-size:13px;color:var(--text-secondary);margin-bottom:6px">Para consultar el padrón oficial hace falta un <strong>certificado digital a nombre de tu CUIT</strong> (se hace una sola vez y dura 2 años).
      La clave del certificado se genera y queda <strong>cifrada en esta compu</strong>: no se manda a ningún lado. El servicio solo <strong>lee</strong> datos del padrón.</div>
    ${!E.cifradoDisponible ? '<div class="alert alert-danger" style="margin:8px 0"><i class="ti ti-lock-off"></i><div>Windows no permite cifrar datos en esta cuenta de usuario, así que no se puede guardar el certificado de forma segura.</div></div>' : ''}
    ${paso(1, E.hayClave, 'Generar el pedido de certificado', E.hayClave
      ? `<span>Pedido generado para el CUIT <strong>${esc(cuitFmtApp(E.cuit))}</strong> con el alias <strong>${esc(E.alias)}</strong>. El archivo quedó en <em>Documentos\\MC Monocontrol</em>.</span>
         <span><button type="button" class="link-edit" onclick="arcaOficial.regenerar=true;renderArcaOficial()"><i class="ti ti-refresh"></i> Generar otro pedido</button></span>${arcaOficial.regenerar ? formPedidoOficial(E, cfgN) : ''}`
      : formPedidoOficial(E, cfgN))}
    ${paso(2, !!E.certificado && !E.certificado.error, 'En ARCA: pedir el certificado y habilitar el servicio', `
      <ol style="margin:0 0 0 18px;padding:0;display:grid;gap:4px">
        <li>Entrá a ARCA con <strong>tu</strong> clave fiscal y abrí <strong>"Administración de Certificados Digitales"</strong> (si no lo ves, sumalo desde "Administrador de Relaciones" → Adherir servicio → ARCA → Servicios interactivos).</li>
        <li><strong>Agregar alias</strong>: poné <strong>${esc(E.alias || 'el mismo alias')}</strong>, subí el archivo <em>.csr</em> que generó la app y descargá el certificado (<em>.crt</em>).</li>
        <li>En <strong>"Administrador de Relaciones de Clave Fiscal"</strong> → Nueva relación → Buscar → ARCA → WebServices → <strong>"Constancia de Inscripción"</strong> (ws_sr_constancia_inscripcion). Como representante elegí el certificado (<strong>${esc(E.alias || 'tu alias')}</strong>) y confirmá.</li>
      </ol>
      <a class="arca-quick" target="_blank" rel="noopener" href="https://www.arca.gob.ar/ws/documentacion/certificados.asp"><i class="ti ti-external-link"></i> Guía oficial de ARCA sobre certificados</a>`)}
    ${paso(3, !!E.certificado && !E.certificado.error, 'Cargar el certificado en la app', E.certificado && !E.certificado.error
      ? `<span>Certificado cargado (alias ${esc(E.certificado.alias)}), vence el <strong>${fFecha(E.certificado.vence)}</strong>${E.vencido ? ' — <strong style="color:var(--danger-text)">está vencido</strong>: generá un pedido nuevo' : ''}.</span>
         <span><button type="button" class="link-edit" onclick="cargarCertificadoOficial()"><i class="ti ti-upload"></i> Cargar otro</button></span>`
      : `<span>Elegí el archivo <em>.crt</em> que descargaste de ARCA.</span><span><button type="button" class="btn btn-primary btn-sm" onclick="cargarCertificadoOficial()" ${E.hayClave ? '' : 'disabled'}><i class="ti ti-upload"></i> Cargar certificado</button></span>`)}
    ${paso(4, false, 'Probar la conexión', `<span>Verifica que ARCA acepte el certificado y que el servicio esté habilitado.</span>
      <span><button type="button" class="btn btn-secondary btn-sm" onclick="probarArcaOficial()" ${E.certificado && !E.certificado.error ? '' : 'disabled'}><i class="ti ti-plug-connected"></i> Probar conexión</button></span>`)}`;
  pie.innerHTML = `${E.hayClave ? '<button type="button" class="btn btn-secondary" onclick="borrarArcaOficial()" style="margin-right:auto"><i class="ti ti-trash"></i> Borrar certificado</button>' : ''}
    <button type="button" class="btn btn-secondary" onclick="cerrarModal('modal-arca-oficial')">Cerrar</button>
    ${E.listo ? '<button type="button" class="btn btn-primary" onclick="arcaOficial.configurando=false;renderArcaOficial()"><i class="ti ti-arrow-right"></i> Ir a revisar</button>' : ''}`;
}
function cuitFmtApp(s) { const d = String(s || '').replace(/\D/g, ''); return d.length === 11 ? `${d.slice(0, 2)}-${d.slice(2, 10)}-${d.slice(10)}` : (s || ''); }
function formPedidoOficial(E, cfgN) {
  return `<div style="display:grid;gap:10px">
    <div class="form-row" style="margin:0">
      <div class="form-group" style="margin:0"><label>Tu CUIT (el del estudio)</label><input type="text" id="ao-cuit" placeholder="20-12345678-9" value="${esc(cuitFmtApp(E.cuit))}"></div>
      <div class="form-group" style="margin:0"><label>Tu nombre o razón social</label><input type="text" id="ao-nombre" value="${esc((cfgN.firma || '').split('\n')[0] || '')}"></div>
    </div>
    <div class="form-row" style="margin:0">
      <div class="form-group" style="margin:0"><label>Alias del certificado<span class="info-tip" tabindex="0"><span class="tip-bubble">Un nombre corto, sin espacios ni acentos. Es el que vas a escribir en ARCA al pedir el certificado.</span></span></label><input type="text" id="ao-alias" value="${esc(E.alias || 'monocontrol')}"></div>
      <div class="form-group" style="margin:0"><label>Ambiente</label><select id="ao-ambiente"><option value="produccion" ${E.ambiente !== 'homologacion' ? 'selected' : ''}>Producción (datos reales)</option><option value="homologacion" ${E.ambiente === 'homologacion' ? 'selected' : ''}>Homologación (prueba)</option></select></div>
    </div>
    <span><button type="button" class="btn btn-primary btn-sm" onclick="generarPedidoOficial()" ${arcaOficial.generando ? 'disabled' : ''}><i class="ti ti-file-certificate"></i> ${arcaOficial.generando ? 'Generando…' : 'Generar pedido de certificado'}</button></span>
  </div>`;
}
async function generarPedidoOficial() {
  const cuit = document.getElementById('ao-cuit')?.value, nombre = document.getElementById('ao-nombre')?.value;
  const alias = document.getElementById('ao-alias')?.value, ambiente = document.getElementById('ao-ambiente')?.value;
  if (!validarCUIT(cuit)) { _avisoOficial('El CUIT no es válido: revisá el dígito verificador.', 'error'); return; }
  const generar = async () => {
    arcaOficial.generando = true; renderArcaOficial();
    const r = await window.monoArcaOficial.generarPedido({ cuit, nombre, alias, ambiente });
    arcaOficial.generando = false; arcaOficial.regenerar = false;
    await refrescarArcaOficial();
    _avisoOficial(r.ok ? `Listo: el pedido quedó en ${r.archivo} (se abrió la carpeta). Ahora seguí con el paso 2 en ARCA.` : r.error, r.ok ? 'ok' : 'error');
  };
  if (arcaOficial.estado?.certificado && !arcaOficial.estado.certificado.error) pedirConfirmacion('Generar un pedido nuevo invalida el certificado que ya está cargado: vas a tener que pedir y cargar uno nuevo en ARCA. ¿Seguimos?', generar, { texto: 'Sí, generar otro', icono: 'ti-refresh' });
  else generar();
}
async function cargarCertificadoOficial() {
  const r = await window.monoArcaOficial.cargarCertificado();
  if (r.cancelado) return;
  await refrescarArcaOficial();
  _avisoOficial(r.ok ? `Certificado cargado: vence el ${fFecha(r.vence)}. Probá la conexión (paso 4).` : r.error, r.ok ? 'ok' : 'error');
}
async function probarArcaOficial() {
  _avisoOficial('Conectando con ARCA…', 'info');
  const r = await window.monoArcaOficial.probar();
  await refrescarArcaOficial();
  if (r.ok) { arcaOficial.configurando = false; _avisoOficial('Conexión correcta: ARCA aceptó el certificado. Ya podés revisar a todos los clientes.', 'ok'); }
  else _avisoOficial(r.error, 'error');
}
function borrarArcaOficial() {
  pedirConfirmacion('Se borran de esta compu la clave del certificado, el certificado y el pedido. Para volver a usar el servicio oficial vas a tener que hacer el trámite de nuevo. ¿Borrar?', async () => {
    await window.monoArcaOficial.borrar(); arcaOficial.resultados = null; await refrescarArcaOficial(); _avisoOficial('Certificado borrado de esta compu.', 'info');
  }, { texto: 'Sí, borrar', icono: 'ti-trash' });
}
/* Revisa todos los clientes con CUIT, uno por uno, y arma el resumen con lo importante primero */
async function revisarTodosOficial() {
  if (arcaOficial.revisando) return;
  const lista = clientes.filter(c => !c.esEjemplo && validarCUIT(c.ficha?.cuit || ''));
  if (!lista.length) { _avisoOficial('No hay clientes con un CUIT válido para revisar.', 'error'); return; }
  arcaOficial.revisando = true; arcaOficial.resultados = []; arcaOficial.mensaje = null;
  try {
    for (let i = 0; i < lista.length; i++) {
      const c = lista[i];
      arcaOficial.progreso = `Consultando ${i + 1} de ${lista.length}: ${c.ficha.razonSocial || c.ficha.cuit}…`; renderArcaOficial();
      const r = await window.monoArcaOficial.consultar(c.ficha.cuit);
      /* problema de certificado o de conexión: no tiene sentido seguir con los demás */
      if (!r.ok && !r.cuit) { _avisoOficial(r.error || 'No se pudo consultar ARCA.', 'error'); break; }
      arcaOficial.resultados.push(r.ok ? { id: c.id, ...aplicarConstanciaOficial(c, r) } : { id: c.id, nombre: c.ficha.razonSocial, error: r.error, alertas: [] });
      await new Promise(ok => setTimeout(ok, 250));
    }
  } finally {
    arcaOficial.revisando = false;
    guardarClientes(); _memoLimpiar(); renderNotificaciones();
    if (typeof renderDirectorio === 'function') renderDirectorio();
    if (clienteActualId) renderClienteActual();
    renderArcaOficial();
  }
}
function aplicarConstanciaOficial(c, r) {
  const f = c.ficha, p = c.parametros, L = [], reg = { cambios: [], conflictos: [] };
  const cambiar = crearCambiadorArca(c, reg, L);
  const alertas = [];
  const catAntes = p.categoria;
  if (r.estado === 'otro') alertas.push({ nivel: 'danger', texto: `Ya no figura en el Monotributo: ARCA lo tiene en el régimen general${r.impuestosRG.length ? ` (${r.impuestosRG.slice(0, 3).join(', ')})` : ''}.` });
  else if (r.estado === 'baja') alertas.push({ nivel: 'danger', texto: `El CUIT figura como ${r.estadoClave ? `"${r.estadoClave.toLowerCase()}"` : 'inactivo'} en ARCA.` });
  else if (!r.estado) alertas.push({ nivel: 'warning', texto: 'ARCA no informa datos del Monotributo para este CUIT.' });
  if (r.estado === 'activo' && r.categoria && r.categoria !== catAntes) alertas.push({ nivel: 'warning', texto: `Categoría: en la app tenía ${catAntes}, ARCA dice ${r.categoria}.` });
  r.errores.forEach(e => alertas.push({ nivel: 'info', texto: `ARCA: ${e}` }));
  if (!f.razonSocial && r.nombre) f.razonSocial = _titulo(r.nombre);
  if (r.estado) cambiar(f, 'estadoRegistral', r.estado, 'Estado registral');
  if (r.estado === 'activo' && r.categoria) { cambiar(p, 'categoria', r.categoria, 'Categoría'); cambiar(p, 'tipoActividad', r.bienes ? 'bienes' : 'servicios'); }
  if (r.domicilio) {
    const d = r.domicilio, dom = `${_titulo(d.direccion)}, ${_titulo(d.localidad)}${d.cp ? ` (CP ${d.cp})` : ''}, ${_titulo(d.provincia)}`;
    /* mismo criterio que la lectura por la ventana: si los números de la calle ya están, no se reescribe con otro formato */
    const num = String(d.direccion).replace(/\D/g, '');
    if (!f.domicilioFiscal || (num && !String(f.domicilioFiscal).replace(/\D/g, '').includes(num))) cambiar(f, 'domicilioFiscal', dom, 'Domicilio fiscal');
  }
  if (r.actividad?.codigo && !String(f.actividadPrincipal || '').startsWith(r.actividad.codigo))
    cambiar(f, 'actividadPrincipal', `${r.actividad.codigo} — ${_descActividad(r.actividad.codigo, r.actividad.descripcion)}`, 'Actividad principal');
  const dCuit = String(f.cuit || '').replace(/\D/g, '');
  if (!f.dni && /^(20|23|24|27)\d{9}$/.test(dCuit)) cambiar(f, 'dni', String(Number(dCuit.slice(2, 10))), 'DNI');
  c.arcaConflictos = [...(c.arcaConflictos || []).filter(x => !reg.conflictos.some(n => n.campo === x.campo)), ...reg.conflictos];
  reg.conflictos.forEach(x => alertas.push({ nivel: 'warning', texto: `${x.etiqueta}: ARCA dice "${x.arca}", vos cargaste otra cosa a mano. Elegí en la Carátula.` }));
  c.arcaOficial = { fecha: r.fecha, estado: r.estado, categoria: r.categoria, estadoClave: r.estadoClave };
  registrarHistorialArca(c, {}, 'ok', reg, '', { fuente: 'oficial', avisos: alertas.filter(a => a.nivel !== 'info').map(a => a.texto) });
  if (reg.cambios.some(x => x.campo === 'p.categoria')) generarCuotasAutomaticas();
  return { nombre: c.ficha.razonSocial, estado: r.estado, categoria: r.categoria, alertas, cambios: reg.cambios };
}
function renderResultadosOficial(R) {
  if (!R.length) return '';
  const peso = x => x.error ? 1 : x.alertas.some(a => a.nivel === 'danger') ? 0 : x.alertas.some(a => a.nivel === 'warning') ? 2 : 3;
  const orden = [...R].sort((a, b) => peso(a) - peso(b));
  const graves = R.filter(x => peso(x) === 0).length, avisos = R.filter(x => peso(x) === 2).length, errores = R.filter(x => x.error).length;
  const estadoTxt = x => x.error ? '<span class="badge badge-danger">No se pudo consultar</span>'
    : x.estado === 'activo' ? `<span class="badge badge-success">Monotributo · cat. ${esc(x.categoria || '?')}</span>`
    : x.estado === 'otro' ? '<span class="badge badge-danger">Fuera del Monotributo</span>' : x.estado === 'baja' ? '<span class="badge badge-danger">Inactivo</span>' : '<span class="badge badge-warning">Sin datos</span>';
  return `<div class="alert ${graves ? 'alert-danger' : avisos ? 'alert-warning' : 'alert-success'}" style="margin:0 0 12px"><i class="ti ti-${graves ? 'alert-triangle' : avisos ? 'info-circle' : 'circle-check'}"></i><div>
      <strong>${arcaOficial.revisando ? 'Revisando…' : 'Revisión terminada'}: ${R.length} cliente(s).</strong> ${graves ? `<strong>${graves} con un problema grave</strong> (fuera del Monotributo o inactivos). ` : ''}${avisos ? `${avisos} con cambios para mirar. ` : ''}${errores ? `${errores} no se pudieron consultar. ` : ''}${!graves && !avisos && !errores ? 'Todos siguen igual en ARCA.' : ''}</div></div>
    <div style="display:grid;gap:8px">${orden.map(x => `<div style="border:1px solid var(--border);border-radius:10px;padding:10px 14px;display:grid;gap:6px">
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><strong style="flex:1;min-width:160px">${esc(x.nombre || '')}</strong>${estadoTxt(x)}
        <button type="button" class="link-edit" onclick="cerrarModal('modal-arca-oficial');abrirDashboard('${esc(x.id)}')"><i class="ti ti-arrow-right"></i> Abrir</button></div>
      ${x.error ? `<div style="font-size:12.5px;color:var(--danger-text)">${esc(x.error)}</div>` : ''}
      ${x.alertas.map(a => `<div style="font-size:12.5px;color:var(--${a.nivel === 'danger' ? 'danger' : a.nivel === 'warning' ? 'warning' : 'text-secondary'}${a.nivel === 'info' ? '' : '-text'})"><i class="ti ti-${a.nivel === 'info' ? 'info-circle' : 'alert-triangle'}"></i> ${esc(a.texto)}</div>`).join('')}
      ${x.cambios?.length ? `<div style="font-size:12.5px;color:var(--text-secondary)">Actualizado: ${esc(x.cambios.map(k => k.etiqueta).join(', '))}.</div>` : ''}
    </div>`).join('')}</div>`;
}

const esPlanVigente = x => /vigente|en curso|activo/i.test(`${x.estado} ${x.situacion || ''}`) && !/caduc|cancel|anulad|finaliz/i.test(`${x.estado} ${x.situacion || ''}`);
const textoPlan = x => `<strong>N.º ${esc(x.numero)}</strong>${x.cuotas ? ` · ${esc(x.cuotas)} cuotas` : ''}${x.consolidado ? ` · ${$m(x.consolidado)}` : ''}${x.estado ? ` · ${esc(x.estado)}` : ''}`;
/* Nombre legible de cada dato que puede venir de ARCA (para el historial y las diferencias) */
const CAMPOS_ARCA = {
  domicilioFiscal: 'Domicilio fiscal', email: 'Mail', telefono: 'Teléfono', inicioActividad: 'Fecha de alta en el Monotributo',
  banco: 'Banco del débito', cbu: 'CBU del débito', obraSocial: 'Obra social', actividadPrincipal: 'Actividad principal',
  actividadesSecundarias: 'Actividades secundarias', estadoRegistral: 'Estado registral', dni: 'DNI',
  'p.categoria': 'Categoría', 'p.tipoActividad': 'Tipo de actividad', 'p.energiaConsumida': 'Energía declarada (kWh)', 'p.proximaRecategorizacion': 'Próxima recategorización',
};
/* Cambia un dato con lo de ARCA y lo deja anotado en `reg`. Si ese dato lo corregiste a mano después de la
   última lectura, NO se pisa: queda como diferencia para que elijas en la Carátula. Lo usan la lectura por
   la ventana de ARCA y el servicio oficial. */
function crearCambiadorArca(c, reg, L) {
  const p = c.parametros;
  const origen = c.fichaOrigen || (c.fichaOrigen = {});
  const hoyArca = fechaHoyISO();
  return (obj, k, v, etiqueta) => {
    if (v === undefined || v === null || v === '' || obj[k] === v) return false;
    const campo = (obj === p ? 'p.' : '') + k, nombre = etiqueta || CAMPOS_ARCA[campo] || k, antes = obj[k];
    if (origen[campo]?.fuente === 'manual' && antes !== undefined && antes !== null && antes !== '') {
      if (!reg.conflictos.some(x => x.campo === campo)) {
        reg.conflictos.push({ campo, etiqueta: nombre, manual: antes, arca: v, fecha: hoyArca });
        L.push(`${nombre}: ARCA dice <strong>${esc(v)}</strong>, pero vos cargaste ${esc(antes)} a mano. Quedó lo tuyo: elegí cuál va en la Carátula.`);
      }
      return false;
    }
    obj[k] = v;
    origen[campo] = { fuente: 'arca', fecha: hoyArca };
    reg.cambios = reg.cambios.filter(x => x.campo !== campo);
    reg.cambios.push({ campo, etiqueta: nombre, antes: antes ?? '', despues: v });
    if (etiqueta) L.push(antes ? `${etiqueta}: ${esc(antes)} → <strong>${esc(v)}</strong>` : `${etiqueta}: <strong>${esc(v)}</strong>`);
    return true;
  };
}
function aplicarDatosArca(c, D, reg = { cambios: [], conflictos: [] }) {
  const L = [];
  const f = c.ficha, p = c.parametros;
  const cfg = cuotaAutoConfig(c);
  const cambiar = crearCambiadorArca(c, reg, L);
  /* Varios valores (mails, teléfonos): el primero va como principal y el resto en "otros", sin repetir */
  const sumarOtros = (kPrincipal, kOtros, lista, etiqueta) => {
    const limpia = [...new Set((lista || []).map(x => String(x).trim()).filter(Boolean))];
    if (!limpia.length) return;
    if (!f[kPrincipal]) cambiar(f, kPrincipal, limpia[0], etiqueta);
    const norm = s => String(s).toLowerCase().replace(/[^\da-z@.]/g, '');
    const ya = new Set([f[kPrincipal], ...String(f[kOtros] || '').split(/\s*[,;/]\s*/)].filter(Boolean).map(norm));
    const nuevos = limpia.filter(x => !ya.has(norm(x)));
    if (nuevos.length) {
      const antesOtros = f[kOtros] || '';
      f[kOtros] = [f[kOtros], ...nuevos].filter(Boolean).join(', ');
      reg.cambios.push({ campo: kOtros, etiqueta: `Otros ${etiqueta.toLowerCase()}s`, antes: antesOtros, despues: f[kOtros] });
      L.push(`Otros ${etiqueta.toLowerCase()}s de ARCA: <strong>${esc(nuevos.join(', '))}</strong>`); }
  };

  /* Datos personales */
  const dp = D.datosPers;
  if (dp) {
    if (!f.razonSocial && dp.nombre) f.razonSocial = _titulo(dp.nombre);
    if (dp.calle) {
      const dom = `Calle ${dp.calle}, ${_titulo(dp.localidad)}${dp.cp ? ` (CP ${dp.cp})` : ''}, ${dp.provincia}`;
      if (!f.domicilioFiscal || !String(f.domicilioFiscal).replace(/\D/g, '').includes(String(dp.calle).replace(/\D/g, ''))) cambiar(f, 'domicilioFiscal', dom, 'Domicilio fiscal');
      if (!f.domicilioReal) f.domicilioReal = dom;
    }
    sumarOtros('email', 'emailsOtros', dp.emails, 'Mail');
    sumarOtros('telefono', 'telefonosOtros', dp.telefonos, 'Teléfono');
  }
  if (arcaSesion?.cuit && !f.cuit) f.cuit = arcaSesion.cuit;
  if (arcaSesion?.cuit && !f.cuil) f.cuil = arcaSesion.cuit;
  /* DNI: en las personas humanas son los 8 dígitos del medio del CUIT (20, 23, 24 o 27) */
  const dCuit = String(f.cuit || '').replace(/\D/g, '');
  if (!f.dni && /^(20|23|24|27)\d{9}$/.test(dCuit)) cambiar(f, 'dni', String(Number(dCuit.slice(2, 10))), 'DNI');
  /* Si ARCA mostró la pantalla del Monotributo con su categoría, está activo en el régimen */
  if ((D.inicio?.categoria || D.datosMono?.categoria) && f.estadoRegistral !== 'activo') cambiar(f, 'estadoRegistral', 'activo', 'Estado registral');

  /* Fecha de alta, débito automático y planes de pago */
  if (D.constancias?.fechaAlta) cambiar(f, 'inicioActividad', _isoDeDMA(D.constancias.fechaAlta), 'Fecha de alta en el Monotributo');
  if (D.debito) {
    if (D.debito.banco) cambiar(f, 'banco', D.debito.banco, 'Banco del débito');
    if (D.debito.cbu) cambiar(f, 'cbu', D.debito.cbu, 'CBU del débito');
    else if (D.debito.tarjeta && !f.cbu) cambiar(f, 'cbu', `Tarjeta ${D.debito.tarjeta}`, 'Débito con tarjeta');
    if (!cfg.debito) { cfg.debito = true; cfg.debitoDesde = fechaHoyISO(); }
  }
  if (D.planes) {
    c.arcaPlanes = { fecha: fechaHoyISO(), planes: D.planes.planes || [] };
    const vig = c.arcaPlanes.planes.filter(esPlanVigente);
    L.push(vig.length ? `Planes de pago: <strong>${vig.length} vigente(s)</strong> (${vig.map(textoPlan).join('; ')}).` : 'Planes de pago: no tiene planes vigentes.');
  }

  /* Datos del monotributo */
  const dm = D.datosMono;
  if (dm) {
    if (dm.categoria) cambiar(p, 'categoria', dm.categoria, 'Categoría');
    cambiar(p, 'tipoActividad', dm.bienes ? 'bienes' : 'servicios');
    if (dm.energia) cambiar(p, 'energiaConsumida', dm.energia, 'Energía declarada (kWh)');
    if (dm.local) c.arcaInfo = { ...(c.arcaInfo || {}), local: /^s[ií]/i.test(dm.local) };
    if (dm.obraSocial && !String(f.obraSocial || '').includes(dm.obraSocial.codigo))
      cambiar(f, 'obraSocial', `${_titulo(dm.obraSocial.nombre).replace(/,(?=\S)/g, ', ').replace(/\bY\b/g, 'y')} (${dm.obraSocial.codigo})`, 'Obra social');
    if (dm.actividades?.length) {
      const acts = dm.actividades.map((a, i) => ({ codigo: a.codigo, descripcion: _descActividad(a.codigo, a.descripcion), principal: i === 0 }));
      const txt = a => `${a.codigo} — ${a.descripcion}`;
      cambiar(f, 'actividadPrincipal', txt(acts[0]), 'Actividad principal');
      cambiar(f, 'actividadesSecundarias', acts.slice(1).map(txt).join('; '), acts.length > 1 ? 'Actividades secundarias' : '');
      const previas = c.arcaActividades || [];
      c.arcaActividades = acts.map(a => ({ id: previas.find(x => x.codigo === a.codigo)?.id || generarId('act'), ...a }));
    }
  }

  /* Pantalla de inicio del Monotributo */
  const di = D.inicio;
  if (di) {
    if (di.categoria) cambiar(p, 'categoria', di.categoria, dm ? '' : 'Categoría');
    if (/cosas muebles/i.test(di.cabecera || '')) p.tipoActividad = 'bienes';
    const m = String(di.proxRecat || '').toLowerCase().match(/([a-zé]+)\s+(\d{4})/);
    if (m && _MES_NUM[m[1]]) cambiar(p, 'proximaRecategorizacion', `${m[2]}-${String(_MES_NUM[m[1]]).padStart(2, '0')}-01`);
    if (di.debito && !cfg.debito) { cfg.debito = true; cfg.debitoDesde = fechaHoyISO(); L.push('Pago de la cuota: <strong>débito automático</strong> (según ARCA).'); }
    const iibb = String(di.iibb || '');
    if (/arba/i.test(iibb) && /alcanzado/i.test(iibb) && !/no alcanzado/i.test(iibb)) {
      if (cfg.iibb !== 'arba') { cfg.iibb = 'arba'; L.push('Ingresos Brutos: <strong>Régimen Simplificado ARBA</strong>, incluido en la cuota.'); }
      f.usuarioARBA = `IIBB ARBA: Régimen Simplificado, incluido en la cuota (Monotributo Unificado)${/presentaci/i.test(iibb) ? ' — ' + iibb.split(/:\s*/).pop() : ''}`;
    }
    if (di.municipal) f.rentasMunicipal = di.municipal.replace(/:\s*/, ': ');
    if (di.convenio && cfg.iibb !== 'cm') {
      cfg.iibb = 'cm'; if (!cfg.iibbDesde) { const [a, mm] = mesActualISO().split('-').map(Number); cfg.iibbDesde = _mesKey(new Date(a, mm - 2, 1)); }
      L.push('Ingresos Brutos: <strong>Convenio Multilateral</strong> (según ARCA).');
    }
  }

  /* SIFERE (Convenio Multilateral): alícuota efectiva = suma de coeficiente × alícuota de cada jurisdicción */
  const ds = D.sifere;
  if (ds?.jurisdicciones?.length) {
    const J = ds.jurisdicciones;
    const sumaCoef = J.reduce((s, j) => s + (Number(j.coeficiente) || 0), 0);
    const coef = j => sumaCoef > 1.5 ? (Number(j.coeficiente) || 0) / 100 : (Number(j.coeficiente) || 0);
    const efectiva = sumaCoef > 0 ? J.reduce((s, j) => s + coef(j) * (Number(j.alicuota) || 0), 0) : J.reduce((s, j) => s + (Number(j.alicuota) || 0), 0) / J.length;
    cfg.iibb = 'cm'; cfg.iibbAlicuota = Math.round(efectiva * 10000) / 10000; cfg.iibbJurisdicciones = J;
    if (!cfg.iibbDesde) { const [a, mm] = mesActualISO().split('-').map(Number); cfg.iibbDesde = _mesKey(new Date(a, mm - 2, 1)); }
    L.push(`Convenio Multilateral (SIFERE${ds.periodo ? ', ' + esc(ds.periodo) : ''}): ${J.map(j => `${esc(j.jurisdiccion)} ${String(j.alicuota).replace('.', ',')}%${j.coeficiente ? ` × coef. ${String(j.coeficiente).replace('.', ',')}` : ''}`).join(' · ')} → alícuota efectiva <strong>${String(cfg.iibbAlicuota).replace('.', ',')}%</strong>.`);
  }

  /* Facturas emitidas → ingresos por mes (solo meses cerrados) */
  const de = D.emitidos;
  const mesAct = mesActualISO();
  if (de && (de.filas || de.rango)) {
    const porMes = {};
    (de.filas || []).forEach(x => {
      const k = _isoDeDMA(x.fecha).slice(0, 7); if (!k) return;
      const s = /cr[eé]dito/i.test(x.tipo) ? -1 : 1;
      (porMes[k] = porMes[k] || { ing: 0, n: 0 }); porMes[k].ing += s * x.importe; porMes[k].n++;
    });
    const fechas = (de.filas || []).map(x => _isoDeDMA(x.fecha)).filter(Boolean).sort();
    const desde = (_isoDeDMA(de.rango?.desde) || fechas[0] || '').slice(0, 7), hasta = (_isoDeDMA(de.rango?.hasta) || fechas.at(-1) || '').slice(0, 7);
    let meses = 0, actual = null;
    if (desde) for (let d = new Date(+desde.slice(0, 4), +desde.slice(5) - 1, 1); _mesKey(d) <= hasta; d.setMonth(d.getMonth() + 1)) {
      const k = _mesKey(d), v = porMes[k] || { ing: 0, n: 0 };
      if (k >= mesAct) { if (k === mesAct) actual = v; continue; }
      if (!v.n && !c.ingresosGastos[k]) continue;   /* meses sin facturas antes de empezar: no se crean */
      const previo = c.ingresosGastos[k] || { ingresos: 0, gastos: 0, comprobantes: 0, observacion: '' };
      const ing = Math.round(v.ing * 100) / 100;
      if (previo.ingresos !== ing || previo.comprobantes !== v.n) meses++;
      const obsAuto = !previo.observacion || /según ARCA|sin comprobantes emitidos|facturas c emitidas/i.test(previo.observacion);
      c.ingresosGastos[k] = { ...previo, ingresos: ing, comprobantes: v.n, observacion: obsAuto ? (v.n ? `Según ARCA: ${v.n} comprobante(s) emitido(s).` : 'Sin comprobantes emitidos en ARCA.') : previo.observacion };
    }
    if (meses) L.push(`Facturación: <strong>${meses} mes(es)</strong> actualizados con las facturas emitidas.`);
    if (actual && actual.n) L.push(`En ${_mesNombre(mesAct)} lleva ${$m(actual.ing)} facturado (${actual.n} comprobante[s]); se carga cuando cierre el mes.`);
    const anio = String(new Date().getFullYear());
    if (di?.montoFacturado && desde && desde <= `${anio}-01`) {
      const suma = Object.entries(porMes).filter(([k]) => k.startsWith(anio)).reduce((s, [, v]) => s + v.ing, 0);
      const dif = Math.abs(suma - di.montoFacturado);
      if (dif > 1) L.push(`Control: ARCA informa ${$m(di.montoFacturado)} facturado en ${anio} y las facturas leídas suman ${$m(suma)} (diferencia ${$m(dif)}, suele ser por notas de crédito).`);
    }
  }

  /* Facturas recibidas → Control ARCA (sin duplicar) y gasto mensual del negocio */
  const dr = D.recibidos;
  if (dr && dr.filas) {
    c.arcaLecturas = { ...(c.arcaLecturas || {}), recibidos: fechaHoyISO() };   /* el informe usa esto para saber si Mis Comprobantes está activo */
    const lista = c.gastosARCA || (c.gastosARCA = []);
    const antesPorMes = {};
    lista.filter(g => g.imputar !== false).forEach(g => { antesPorMes[g.periodo] = (antesPorMes[g.periodo] || 0) + (Number(g.importePropio) || 0); });
    let nuevos = 0;
    dr.filas.forEach(x => {
      const pv = String(x.puntoVenta || '').replace(/^0+/, ''), nro = String(x.numero || '').replace(/^0+/, '');
      const clave = `${x.cuitEmisor}|${x.tipo}|${pv}|${nro}`;
      if (lista.some(g => g.arcaKey === clave || (pv && nro && String(g.concepto || '').includes(`${pv}-${nro} `)))) return;
      const periodoX = _isoDeDMA(x.fecha).slice(0, 7);
      const servicio = /EDELAP|EDENOR|EDESUR|EDEA|EDES\b/i.test(x.emisor) ? 'Luz' : /AGUAS|ABSA|AYSA/i.test(x.emisor) ? 'Agua' : /CAMUZZI|METROGAS|NATURGY|LITORAL GAS/i.test(x.emisor) ? 'Gas' : '';
      if (servicio && lista.some(g => g.periodo === periodoX && String(g.concepto || '').startsWith(servicio + ' (') && /liquidaci/i.test(g.concepto))) return;   /* ya cargado agrupado por mes */
      const nombreEmisor = _titulo(x.emisor).replace(/\b(S\.?a\.?|S\.?r\.?l\.?|Srl|Sa)\b\.?/gi, m => m.toUpperCase());
      const clave2 = s => sinAcentos(s).replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 2).join(' ');
      /* solo se hereda una decisión tomada (a mano, automática o ya imputada), nunca un "a confirmar" */
      const previo = lista.find(g => (clave2(g.concepto) === clave2(x.emisor) || (servicio && String(g.concepto || '').startsWith(servicio + ' ('))) && (g.clasifManual || g.clasifAuto || g.imputar !== false));
      const neg = /cr[eé]dito/i.test(x.tipo) ? -1 : 1;
      const imp = neg * x.importe;
      const tipo = String(x.tipo).replace(/^\d+\s*-\s*/, '');
      lista.push({ id: generarId('a'), periodo: _isoDeDMA(x.fecha).slice(0, 7), concepto: `${nombreEmisor} — ${tipo} ${pv}-${nro} (${x.fecha})`,
        importePropio: imp, importeARCA: imp, aNombre: true, imputar: previo ? previo.imputar !== false : false, arcaKey: clave,
        observacion: previo ? `Mismo criterio que las facturas anteriores de este proveedor (${previo.imputar !== false ? 'del negocio' : 'no imputado'}).` : 'Nuevo proveedor: a confirmar si es del negocio. Mientras tanto no se imputa.' });
      nuevos++;
    });
    const despuesPorMes = {};
    lista.filter(g => g.imputar !== false).forEach(g => { despuesPorMes[g.periodo] = (despuesPorMes[g.periodo] || 0) + (Number(g.importePropio) || 0); });
    Object.keys(despuesPorMes).forEach(k => {
      const v = c.ingresosGastos[k]; if (!v) return;
      const previoArca = v.gastosArca !== undefined ? v.gastosArca : (Math.abs((Number(v.gastos) || 0) - (antesPorMes[k] || 0)) < 1 ? (antesPorMes[k] || 0) : 0);
      const n = Math.round(despuesPorMes[k] * 100) / 100;
      v.gastos = Math.round(((Number(v.gastos) || 0) - previoArca + n) * 100) / 100; v.gastosArca = n;
    });
    const auto = clasificarGastosAuto(c);
    if (nuevos) L.push(`Gastos: <strong>${nuevos} factura(s) recibida(s) nueva(s)</strong> en Control ARCA${auto ? `, ${auto} clasificada(s) automáticamente` : ''}${lista.some(g => /a confirmar/i.test(g.observacion || '') && g.imputar === false) ? ' (las dudosas quedan "a confirmar")' : ''}.`);
  }

  /* Cuenta corriente → cuotas pagadas / impagas por período */
  const dc = D.ccma;
  if (dc && dc.filas) {
    const grupos = {};
    let ultimo = null;
    dc.filas.forEach(r => {
      if (/^saldo$/i.test(r.descripcion)) { if (ultimo) ultimo.saldo = r.saldo; return; }
      const k = `${r.periodo}|${r.impuesto}`;
      const g = grupos[k] || (grupos[k] = { periodo: r.periodo, impuesto: r.impuesto, oblig: 0, pagos: 0, fechaPago: '', saldo: 0, nPagos: 0, fechasPago: [], creditos: [] });
      if (/^obligaci/i.test(r.descripcion)) g.oblig += r.debe;
      if (/pago|cr[eé]dito/i.test(r.descripcion) && r.haber) g.pagos += r.haber;
      /* fecha de pago = el primer pago de la cuota en sí (no el de intereses, que puede ser meses después, ni un segundo pago doble) */
      if (/^(pago obligaci|cr[eé]dito reimput)/i.test(r.descripcion) && r.haber) { const fi = _isoDeDMA(r.fecha); if (!g.fechaPago || fi < g.fechaPago) g.fechaPago = fi; }
      if (/^pago obligaci/i.test(r.descripcion) && r.haber) { g.nPagos++; g.fechasPago.push(r.fecha); }
      if (/cr[eé]dito reimput/i.test(r.descripcion) && r.haber) g.creditos.push({ fecha: r.fecha, importe: r.haber });
      ultimo = g;
    });
    const porPeriodo = {};
    Object.values(grupos).forEach(g => {
      const clase = ['020', '021', '024'].includes(g.impuesto) ? 'mono' : /^5\d{3}$/.test(g.impuesto) ? 'iibb' : null;
      if (!clase) return;
      const [mm, aa] = g.periodo.split('/'); const k = `${aa}-${mm}`;
      const t = ((porPeriodo[k] = porPeriodo[k] || {})[clase] = porPeriodo[k]?.[clase] || { oblig: 0, pagos: 0, saldo: 0, fechaPago: '' });
      t.oblig += g.oblig; t.pagos += g.pagos; t.saldo += g.saldo || 0; if (g.fechaPago > t.fechaPago) t.fechaPago = g.fechaPago;
    });
    const r2 = x => Math.round(x * 100) / 100;
    const fechaCalc = dc.fechaCalculo || fFecha(fechaHoyISO());
    let pagas = 0, impagas = 0;
    Object.entries(porPeriodo).forEach(([k, clases]) => {
      Object.entries(clases).forEach(([clase, t]) => {
        if (t.oblig <= 0) return;
        const esClase = v => clase === 'mono'
          ? (v.auto === 'mono' || v.tipo === 'cuota' || (v.tipo === 'deuda' && /monotributo|impuesto integrado/i.test(v.obligacion || '')))
          : (v.auto === 'iibb' || /ingresos brutos/i.test(v.obligacion || ''));
        c.vencimientos = (c.vencimientos || []).filter(v => !(v.periodo === k && esClase(v)));
        const nombre = clase === 'mono' ? 'Cuota Monotributo' : 'Ingresos Brutos ARBA — Régimen Simplificado';
        const venc = vencimientoMensual(k);
        if (clase === 'iibb') syncIIBBSimplificado(c, k, r2(t.oblig));
        if (t.saldo < -1) {
          impagas++;
          c.vencimientos.push({ id: generarId('v'), obligacion: nombre, periodo: k, vencimiento: venc, importe: r2(-t.saldo), tipo: clase === 'mono' ? 'cuota' : 'otro', auto: clase, arca: true,
            arcaOblig: r2(t.oblig), arcaPagado: r2(t.pagos),   /* para explicarle al cliente si es la cuota entera o solo intereses */
            observacion: `Según ARCA (${fechaCalc}): obligación ${$m(t.oblig)}, pagado ${$m(t.pagos)}, queda impago ${$m(-t.saldo)} (con intereses).`, pagada: false, fechaPago: '', debitoRechazado: !!cfg.debito });
        } else {
          pagas++;
          c.vencimientos.push({ id: generarId('v'), obligacion: nombre, periodo: k, vencimiento: venc, importe: r2(t.oblig), tipo: clase === 'mono' ? 'cuota' : 'otro', auto: clase, arca: true,
            observacion: `Pagada según ARCA${t.saldo > 1 ? `; quedó ${$m(t.saldo)} a favor` : ''}.`, pagada: true, fechaPago: t.fechaPago || venc });
        }
      });
    });
    /* Saldos a favor y pagos dobles: de dónde sale cada peso a favor y en qué impuesto quedó */
    const IMPUESTO_NOMBRE = { '020': 'Impuesto integrado', '021': 'Jubilación (SIPA)', '024': 'Obra social', '5095': 'Ingresos Brutos ARBA' };
    const nomImp = cod => IMPUESTO_NOMBRE[cod] || `Impuesto ${cod}`;
    const perTxt = p => { const [mm, aa] = p.split('/'); return _mesNombre(`${aa}-${mm}`); };
    const aFavor = Object.values(grupos).filter(g => (g.saldo || 0) > 1).map(g => ({
      impuesto: nomImp(g.impuesto), codigo: g.impuesto, periodo: perTxt(g.periodo), importe: r2(g.saldo),
      origen: g.creditos.length ? `crédito por un pago de más del ${[...new Set(g.creditos.map(x => x.fecha))].join(', ')}` : g.nPagos > 1 ? `se pagó ${g.nPagos} veces (${[...new Set(g.fechasPago)].join(', ')})` : 'pago mayor a la obligación' }));
    const ordenFecha = f => f.split('/').reverse().join('');
    /* reimputado: ARCA ya pasó lo pagado de más a otro período (queda un "Débito Reimput" y el saldo en cero) */
    const pagosDobles = Object.values(grupos).filter(g => g.nPagos > 1).map(g => ({ impuesto: nomImp(g.impuesto), periodo: perTxt(g.periodo), reimputado: (g.saldo || 0) <= 1, fechas: [...new Set(g.fechasPago)].sort((a, b) => ordenFecha(a).localeCompare(ordenFecha(b))) }));
    c.arcaCuenta = { fecha: fechaCalc, deudor: dc.deudor || 0, acreedor: dc.acreedor || 0, aFavor, pagosDobles };
    L.push(`Cuenta corriente: ${pagas} cuota(s) confirmada(s) como pagadas${impagas ? `, <strong>${impagas} impaga(s)</strong>` : ''}. Saldo deudor ${$m(dc.deudor)} · a favor ${$m(dc.acreedor)}.`);
    if (pagosDobles.length) {
      const queda = pagosDobles.filter(p => !p.reimputado), ya = pagosDobles.filter(p => p.reimputado);
      L.push(`<strong>Pago doble detectado</strong>: ${pagosDobles.map(p => `${esc(p.impuesto)} de ${esc(p.periodo)} (${esc(p.fechas.join(' y '))})`).join('; ')}.`
        + (queda.length ? ` Quedó a favor: ${queda.map(p => esc(p.impuesto)).join(', ')}${aFavor.length ? ` (${$m(aFavor.reduce((s, a) => s + a.importe, 0))})` : ''}.` : '')
        + (ya.length ? ` Lo de ${ya.map(p => esc(p.impuesto)).join(' y ')} ARCA ya lo aplicó a otros períodos.` : ''));
    }
  }

  const nota = `Actualizado desde ARCA el ${fFecha(fechaHoyISO())}.`;
  f.observaciones = (String(f.observaciones || '').replace(/\s*Actualizado desde ARCA el [\d/]+\./g, '') + ' ' + nota).trim();
  c.arcaActualizado = fechaHoyISO();
  return L;
}

/* ── DATOS PARA COMPLETAR ──
   Lo que ARCA no tiene y solo sabe el cliente. Nunca se inventa: cada punto queda pendiente
   hasta que se carga el dato o se marca "No aplica". Las preguntas son las mismas que van
   en el mail "Pedirle los datos al cliente". */
function datosFaltantes(c) {
  const f = c.ficha || {}, p = c.parametros || {}, ok = c.faltantesOk || {};
  const cfg = cuotaAutoConfig(c);
  const L = [];
  const add = (key, texto, detalle, accion, pregunta) => { if (!ok[key]) L.push({ key, texto, detalle, accion, pregunta }); };
  if (!f.email) add('email', 'Mail del cliente', 'Hace falta para mandarle avisos y pedirle datos.', 'ficha', '');
  if (!f.inicioActividad) add('inicio', 'Fecha de alta en el Monotributo', 'Se completa sola al actualizar desde ARCA; si no aparece, pedísela al cliente.', 'ficha', '¿En qué fecha te diste de alta en el Monotributo?');
  if (!f.domicilioReal || (f.domicilioReal === f.domicilioFiscal && !ok.domRealIgual)) add('domReal', 'Domicilio real', f.domicilioFiscal ? `Hoy figura igual al fiscal (${f.domicilioFiscal}).` : '', 'ficha', `¿Tu domicilio real es el mismo que el fiscal${f.domicilioFiscal ? ` (${f.domicilioFiscal})` : ''}? Si no, ¿cuál es?`);
  if (!f.cbu || !f.banco) add('cbu', 'Banco y CBU', cfg.debito ? 'Paga con débito automático: conviene saber de qué cuenta.' : '', 'ficha', cfg.debito ? '¿De qué banco y cuenta (CBU) se debita la cuota del Monotributo?' : '¿Con qué banco trabajás y cuál es tu CBU?');
  if (!Number(p.superficieAfectada)) add('superficie', 'Superficie del local (m²)', 'Es un parámetro de la categoría. ARCA solo dice si hay local registrado.', 'parametros', '¿Cuántos m² tiene el local o espacio donde trabajás? (Si trabajás desde tu casa sin un espacio exclusivo, respondé 0.)');
  if (!Number(p.alquileresDevengados)) add('alquiler', 'Alquiler del local', 'También es un parámetro de la categoría.', 'parametros', '¿Pagás alquiler por el local? Si es así, ¿cuánto por mes?');
  const aConfirmar = (c.gastosARCA || []).filter(g => g.imputar === false && /a confirmar/i.test(g.observacion || ''));
  if (aConfirmar.length) add('gastosConfirmar', `${aConfirmar.length} factura(s) recibida(s) a confirmar`, `Suman ${$m(aConfirmar.reduce((s, g) => s + (Number(g.importePropio) || 0), 0))}. Hay que saber si son del negocio.`, 'tab-gastos-arca', '¿Cuáles de estas compras son del negocio? (Te paso el detalle abajo.)');
  add('sinFactura', 'Compras del negocio sin su CUIT', 'Compras con ticket o factura a consumidor final: no aparecen en Mis Comprobantes de ARCA. Sirve para calcular bien el margen del negocio.', 'tab-gastos-fijos', '¿Hacés compras para el negocio con ticket o factura a consumidor final (sin tu CUIT)? Si es así, ¿cuánto suman aproximadamente por mes? Te recomendamos pedir siempre la factura a tu nombre.');
  if (!(c.gastosFijos || []).length) add('fijos', 'Gastos fijos del negocio', 'Alquiler, sueldos, servicios, seguros, sistemas.', 'tab-gastos-fijos', '¿Qué gastos fijos tiene el negocio por mes y de cuánto es cada uno (alquiler, sueldos, servicios, seguros, etc.)?');
  if (!c.asesor) add('asesor', 'Datos del Asesor', 'Cobros digitales y comisiones, gastos personales y acreditaciones bancarias.', 'asesor',
    '¿Qué parte de tus ventas cobrás con tarjeta, Mercado Pago o transferencia, y qué comisión te cobran? ¿Cuánto retirás por mes para tus gastos personales? ¿Cuánto te ingresó en total en tus cuentas bancarias y billeteras virtuales en los últimos 12 meses?');
  if ((cfg.iibb === 'local' || cfg.iibb === 'cm') && !Number(cfg.iibbAlicuota)) add('iibbAlic', 'Alícuota de Ingresos Brutos', 'Sin alícuota no se pueden calcular los anticipos. Se carga en Cuota Monotributo → Cuotas automáticas.', 'tab-cc-mono', '¿Qué alícuota de Ingresos Brutos te corresponde por tu actividad?');
  if ((!cfg.iibb || cfg.iibb === 'no') && !(c.iibbCalculos || []).length) add('iibb', 'Régimen de Ingresos Brutos', 'No figura el Simplificado de ARBA: puede estar en Régimen Local o Convenio Multilateral.', 'tab-iibb', '¿Estás inscripto en Ingresos Brutos? ¿En qué régimen y provincia?');
  return L;
}
function completarFaltante(key) {
  const it = datosFaltantes(getCliente(clienteActualId)).find(x => x.key === key); if (!it) return;
  if (it.accion === 'ficha') abrirModalEditarFicha();
  else if (it.accion === 'parametros') abrirModalParametros();
  else if (it.accion === 'asesor') abrirModalAsesor();
  else activarTab(it.accion);
}
function faltanteNoAplica(key) {
  const c = getCliente(clienteActualId); if (!c) return;
  c.faltantesOk = { ...(c.faltantesOk || {}), [key]: true };
  if (key === 'domReal') c.faltantesOk.domRealIgual = true;
  guardarClientes(); renderFaltantes(c);
}
function renderFaltantes(c) {
  const cont = document.getElementById('ficha-faltantes'); if (!cont) return;
  const L = datosFaltantes(c);
  const panel = htmlPedidoDatos(c);
  if (!L.length) { cont.innerHTML = panel; enlazarPanelPedido(cont, c); return; }
  const pedido = c.pedidoDatos && !c.pedidoDatos.token ? `Datos pedidos por mail el ${fFecha(c.pedidoDatos.fecha)}.` : '';
  const abierto = renderFaltantes.abierto === c.id;
  cont.innerHTML = panel + `<details class="guia-tab faltantes-det"${abierto ? ' open' : ''}>
    <summary><i class="ti ti-list-check"></i> Datos para completar <span class="badge badge-neutral faltantes-num">${L.length}</span><i class="ti ti-chevron-right guia-tab-chevron"></i></summary>
    <div class="guia-tab-cuerpo">
      <div class="faltantes-cab">Son datos que ARCA no tiene y solo sabe el cliente. La app no los inventa: quedan acá hasta que se cargan o se marcan como "No aplica".
        <button type="button" class="btn btn-primary btn-sm" onclick="pedirDatosCliente()"><i class="ti ti-mail-forward"></i> Pedirle los datos al cliente</button></div>
      ${L.map(x => `<div class="faltante"><div class="faltante-txt"><strong>${esc(x.texto)}</strong>${x.detalle ? `<small>${esc(x.detalle)}</small>` : ''}</div>
        <button type="button" class="btn btn-secondary btn-sm" onclick="completarFaltante('${x.key}')">Completar</button>
        <button type="button" class="btn btn-secondary btn-sm" onclick="faltanteNoAplica('${x.key}')">${x.key === 'domReal' ? 'Es el mismo' : 'No aplica'}</button></div>`).join('')}
      ${pedido ? `<div class="faltantes-nota"><i class="ti ti-mail-check"></i> ${pedido}</div>` : ''}
    </div>
  </details>`;
  cont.querySelector('details.faltantes-det').addEventListener('toggle', e => { renderFaltantes.abierto = e.target.open ? c.id : null; });
  enlazarPanelPedido(cont, c);
}

/* ── PEDIDO DE DATOS AL CLIENTE (formulario) ──
   En el programa de escritorio el pedido sale como un mail con un link a un formulario (lo publica el
   servicio central de la app, ver google/Codigo.gs) armado solo con lo que le falta a ESE cliente.
   Cuando lo completa, la app baja las respuestas (al abrirse y cada 10 minutos mientras haya pedidos
   abiertos), las carga donde se cargarían a mano, las concilia con lo que ya había y pide borrarlas del
   servicio. Nada se pisa en silencio: si el cliente contesta algo distinto de lo que ya estaba (por
   ejemplo, un dato de ARCA), queda "para revisar" con los dos valores. Todo se puede deshacer. */
const CATEGORIAS_GASTO_FIJO = ['alquiler', 'sueldo', 'servicio', 'seguro', 'publicidad', 'impuesto', 'otro'];
/* cómo se nombra cada punto en el mail al cliente (en la app se usan los títulos de "Datos para completar") */
const ETIQUETA_MAIL_PEDIDO = { gastosConfirmar: 'Compras a tu nombre: ¿del negocio o personales?', sinFactura: 'Compras del negocio sin tu CUIT', fijos: 'Gastos fijos del negocio', asesor: 'Cobros y movimientos de dinero', iibb: 'Inscripción en Ingresos Brutos' };
function _tokenPedido() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  const a = new Uint32Array(32); crypto.getRandomValues(a);
  return [...a].map(x => abc[x % abc.length]).join('');
}
function _idProveedorPedido(nombre) {
  let h = 0; for (const ch of String(nombre)) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return 'v' + h.toString(36);
}
/* CBU: 22 números con dos dígitos verificadores (banco+sucursal y cuenta) */
function _cbuValido(s) {
  if (!/^\d{22}$/.test(s)) return false;
  const d = s.split('').map(Number);
  const v1 = (10 - [7, 1, 3, 9, 7, 1, 3].reduce((a, w, i) => a + w * d[i], 0) % 10) % 10;
  const v2 = (10 - [3, 9, 7, 1, 3, 9, 7, 1, 3, 9, 7, 1, 3].reduce((a, w, i) => a + w * d[8 + i], 0) % 10) % 10;
  return v1 === d[7] && v2 === d[21];
}
/* Campos del formulario según lo que le falta al cliente. proveedores: id corto → nombre (queda en la app). */
function camposPedido(c, L) {
  const f = c.ficha || {}, cfg = cuotaAutoConfig(c);
  const campos = [], proveedores = {};
  const cats = [...document.querySelectorAll('#form-gasto-fijo select[name="categoria"] option')].filter(o => CATEGORIAS_GASTO_FIJO.includes(o.value)).map(o => [o.value, o.textContent.trim()]);
  L.forEach(x => {
    if (x.key === 'inicio') campos.push({ k: 'inicio', tipo: 'fecha', titulo: '¿En qué fecha te diste de alta en el Monotributo?', ayuda: 'Figura en tu constancia de inscripción de ARCA.' });
    else if (x.key === 'domReal') campos.push({ k: 'domReal', tipo: 'domicilio', titulo: '¿Tu domicilio real es el mismo que el fiscal?', ayuda: f.domicilioFiscal ? `Domicilio fiscal: ${f.domicilioFiscal}.` : '' });
    else if (x.key === 'cbu') campos.push({ k: 'cbu', tipo: 'banco', titulo: cfg.debito ? '¿De qué cuenta se debita la cuota del Monotributo?' : '¿Con qué banco trabajás?', ayuda: 'El CBU lo encontrás en el home banking o en la app del banco.' });
    else if (x.key === 'superficie') campos.push({ k: 'superficie', tipo: 'numero', unidad: 'm²', titulo: '¿Cuántos m² tiene el local o espacio donde trabajás?', ayuda: 'Si trabajás desde tu casa sin un espacio exclusivo, poné 0.' });
    else if (x.key === 'alquiler') campos.push({ k: 'alquiler', tipo: 'siNoMonto', titulo: '¿Pagás alquiler por el local?', montoLabel: '¿Cuánto pagás por mes?' });
    else if (x.key === 'gastosConfirmar') {
      const items = proveedoresARCA(c).filter(p => p.conf > 0).slice(0, 30).map((p, i) => {
        const id = _idProveedorPedido(p.nombre); proveedores[id] = p.nombre;   /* fijo por nombre: un reenvío no cambia los códigos */
        const conf = (c.gastosARCA || []).filter(g => _proveedorDe(g) === p.nombre && g.imputar === false && /a confirmar/i.test(g.observacion || ''));
        return { id, nombre: p.nombre, detalle: `${plural(conf.length, 'factura', 'facturas')} · ${$m(conf.reduce((s, g) => s + (Number(g.importePropio) || 0), 0))}` };
      });
      if (items.length) campos.push({ k: 'gastosConfirmar', tipo: 'proveedores', titulo: 'Compras a tu nombre: ¿son del negocio o personales?', ayuda: 'Son facturas que ARCA tiene registradas a tu nombre. Las del negocio se suman a tus gastos; las personales no.', items });
    }
    else if (x.key === 'sinFactura') campos.push({ k: 'sinFactura', tipo: 'siNoMonto', titulo: '¿Hacés compras para el negocio con ticket o factura a consumidor final (sin tu CUIT)?', ayuda: 'Por ejemplo, insumos en un supermercado o mayorista. Te recomendamos pedir siempre la factura a tu nombre.', montoLabel: '¿Cuánto suman, aproximadamente, por mes?' });
    else if (x.key === 'fijos') campos.push({ k: 'fijos', tipo: 'lista', titulo: '¿Qué gastos fijos tiene el negocio por mes?', ayuda: 'Alquiler, sueldos, servicios, seguros, sistemas… Un renglón por gasto, con lo que pagás por mes.', categorias: cats });
    else if (x.key === 'asesor') campos.push({ k: 'asesor', tipo: 'asesor', titulo: 'Cobros y movimientos de dinero', ayuda: 'Sirve para calcular cuánto te queda realmente y anticiparnos a los controles cruzados de ARCA. Alcanza con números aproximados.' });
    else if (x.key === 'iibbAlic') campos.push({ k: 'iibbAlic', tipo: 'porcentaje', titulo: '¿Qué alícuota de Ingresos Brutos te corresponde?', ayuda: 'Figura en tu constancia de Ingresos Brutos. Si no la sabés, dejalo en blanco.' });
    else if (x.key === 'iibb') campos.push({ k: 'iibb', tipo: 'iibb', titulo: '¿Estás inscripto en Ingresos Brutos?', ayuda: 'Si no sabés, elegí "No sé" y lo vemos juntos.' });
  });
  return { campos, proveedores };
}
function pedirDatosCliente() {
  const c = getCliente(clienteActualId); if (!c) return;
  const email = c.ficha?.email;
  if (!email) { mostrarToast('Este cliente no tiene un email cargado en su ficha.', 'danger'); return; }
  const L = datosFaltantes(c).filter(x => x.pregunta);
  if (!L.length) { mostrarToast('No hay datos pendientes para pedirle.', 'success'); return; }
  const cfg = leerConfigNotif();
  const nombre = (c.ficha.razonSocial || '').split(',').pop().trim() || c.ficha.razonSocial || '';
  const asunto = 'Datos para completar tu seguimiento del Monotributo';
  const firma = cfg.firma ? `Saludos,\n${cfg.firma}` : 'Saludos.';

  /* versión web (sin el servicio de la app): mail con las preguntas, como antes */
  if (!envioAuto.configurado || typeof window.monoMail?.crearPedido !== 'function') {
    const secciones = [{ titulo: 'Lo que necesito saber', color: 'azul', items: L.map((x, i) => ({ principal: `${i + 1}. ${x.texto}`, detalle: x.pregunta })) }];
    const aConfirmar = (c.gastosARCA || []).filter(g => g.imputar === false && /a confirmar/i.test(g.observacion || ''))
      .sort((a, b) => (Number(b.importePropio) || 0) - (Number(a.importePropio) || 0)).slice(0, 20);
    if (aConfirmar.length && L.some(x => x.key === 'gastosConfirmar'))
      secciones.push({ titulo: 'Compras a tu nombre: ¿son del negocio?', color: 'ambar', items: aConfirmar.map(g => ({ principal: String(g.concepto || '').split(' — ')[0], detalle: (String(g.concepto || '').match(/\((\d{2}\/\d{2}\/\d{4})\)/) || [])[1] || g.periodo, monto: $m(g.importePropio) })) });
    const mail = armarMail({ titulo: 'Datos para completar tu seguimiento', parrafos: [`Hola ${nombre}:`, 'Para tener tu seguimiento del Monotributo completo y poder asesorarte mejor, necesito algunos datos que no figuran en ARCA. ¿Me los podés responder a este mail? Alcanza con una respuesta corta para cada punto.'], secciones, cierre: 'Si algún punto no aplica en tu caso, avisame y lo descarto. ¡Gracias!', firma, pie: 'Pedido enviado desde MC Monocontrol.' });
    abrirMail(email, asunto, mail.texto);
    c.pedidoDatos = { fecha: fechaHoyISO(), puntos: L.map(x => x.key) }; guardarClientes(); renderFaltantes(c);
    return;
  }

  const { campos, proveedores } = camposPedido(c, L);
  const pedido = { cliente: nombre, clienteCompleto: c.ficha.razonSocial || '', estudio: remitenteDeFirma(cfg.firma), avisarA: cfg.email || '', campos };
  /* si ya hay un formulario sin responder, se reenvía EL MISMO link (actualizado): el mail anterior sigue funcionando */
  const previo = c.pedidoDatos?.estado === 'enviado' && c.pedidoDatos.token ? c.pedidoDatos : null;
  pedirConfirmacion(`${previo ? `Ya hay un formulario enviado el ${fFecha(previo.fecha)} sin responder. Se le va a mandar el mismo link a ${email} (el mail anterior sigue funcionando; se carga el primero que lo complete)` : `Se le va a mandar a ${email} un mail con un link a un formulario`} para completar ${plural(L.length, 'dato', 'datos')}:\n\n${L.map((x, i) => `${i + 1}. ${x.texto}`).join('\n')}\n\nCuando lo complete, los datos se cargan solos en la app y te aviso.`, async () => {
    let token = previo ? previo.token : _tokenPedido();
    if (previo) {
      /* antes de reenviar: si ya lo completó, se cargan sus respuestas (no se le vuelve a pedir ni se pierde nada) */
      const q = await window.monoMail.respuestasPedidos([token]);
      if (q?.ok && q.respuestas?.[token]) { await revisarPedidosDatos(false); mostrarToast('El cliente ya había completado el formulario: se cargaron sus respuestas (Carátula) en vez de volver a pedírselas.', 'success'); return; }
      if (q?.ok && q.vigentes?.[token] === false) token = _tokenPedido();   /* el link anterior ya no existe en el servicio: uno nuevo */
    }
    const r = await window.monoMail.crearPedido(token, pedido);
    if (!r?.ok) { mostrarToast(`No se pudo crear el formulario: ${r?.error || 'error desconocido'}`, 'danger'); return; }
    const mail = armarMail({
      titulo: 'Datos para completar tu seguimiento',
      parrafos: [`Hola ${nombre}:`, 'Para tener tu seguimiento del Monotributo completo y poder asesorarte mejor, necesito algunos datos que no figuran en ARCA. Los podés completar en un formulario corto: lleva unos minutos y no hace falta responder este mail.'],
      boton: { texto: 'Completar mis datos', url: r.link },
      secciones: [{ titulo: 'Lo que te voy a preguntar', color: 'azul', items: L.map((x, i) => ({ principal: `${i + 1}. ${ETIQUETA_MAIL_PEDIDO[x.key] || x.texto}` })) }],
      cierre: 'Si algo no aplica en tu caso o no lo sabés, dejalo en blanco. ¡Gracias!',
      firma, pie: 'Pedido enviado desde MC Monocontrol.',
    });
    const mismo = previo && previo.token === token;
    if (await mandarMail(email, asunto, mail, { responderA: cfg.email, remitente: remitenteDeFirma(cfg.firma) })) {
      /* con el mismo link se conservan los códigos de proveedores anteriores (alguien pudo abrir la versión vieja) */
      c.pedidoDatos = { fecha: mismo ? previo.fecha : fechaHoyISO(), puntos: L.map(x => x.key), token, link: r.link, estado: 'enviado',
        proveedores: { ...(mismo ? previo.proveedores : {}), ...proveedores }, envios: [...(mismo ? previo.envios || [] : []), { fecha: fechaHoyISO(), email }] };
      guardarClientes(); renderFaltantes(c); _memoLimpiar(); renderNotificaciones();
      if (previo && !mismo) window.monoMail.borrarPedidos([previo.token]).catch(() => {});
      mostrarToast(`Formulario enviado a ${email}. Cuando lo complete, los datos se cargan solos.`, 'success');
    } else if (!mismo) window.monoMail.borrarPedidos([token]).catch(() => {});
  }, { texto: 'Sí, enviar', icono: 'ti-send' });
}
function copiarLinkPedido() {
  const P = getCliente(clienteActualId)?.pedidoDatos; if (!P?.link) return;
  navigator.clipboard.writeText(P.link).then(() => mostrarToast('Link del formulario copiado: lo podés mandar por WhatsApp.', 'success'), () => mostrarToast('No se pudo copiar el link.', 'danger'));
}

/* Busca respuestas de los pedidos abiertos (todos los clientes). manual: avisa también si no hay nada. */
let _revisandoPedidos = false;
async function revisarPedidosDatos(manual) {
  if (typeof window.monoMail?.respuestasPedidos !== 'function' || !envioAuto.configurado || _revisandoPedidos) return;
  const abiertos = clientes.filter(c => c.pedidoDatos?.token && c.pedidoDatos.estado === 'enviado');
  if (!abiertos.length) { if (manual) mostrarToast('No hay formularios esperando respuesta.', 'success'); return; }
  _revisandoPedidos = true;
  try {
    const r = await window.monoMail.respuestasPedidos(abiertos.map(c => c.pedidoDatos.token));
    if (!r?.ok) { if (manual) mostrarToast(r?.error || 'No se pudieron revisar las respuestas.', 'danger'); return; }
    const cargados = []; let cambio = false;
    abiertos.forEach(c => {
      const t = c.pedidoDatos.token, resp = r.respuestas?.[t];
      if (resp) { aplicarRespuestasCliente(c, resp); cargados.push(c); cambio = true; }
      else if (r.vigentes && r.vigentes[t] === false) { c.pedidoDatos.estado = 'vencido'; cambio = true; }
    });
    if (!cambio) { if (manual) mostrarToast('Todavía no completó el formulario.', 'success'); return; }
    if (!guardarClientes()) return;   /* si no se pudo guardar, las respuestas siguen en el servicio y se reintenta */
    if (cargados.length) {
      window.monoMail.borrarPedidos(cargados.map(c => c.pedidoDatos.token)).catch(() => {});
      const txt = cargados.map(c => (c.ficha?.razonSocial || 'Un cliente').split('(')[0].trim()).join(', ');
      mostrarToast(`${txt}: ${cargados.length === 1 ? 'completó' : 'completaron'} el formulario. Los datos ya están cargados (Carátula).`, 'success');
    }
    _memoLimpiar(); renderNotificaciones();
    if (clienteActualId && cargados.some(c => c.id === clienteActualId)) renderClienteActual();
    if (document.getElementById('vista-inicio')?.classList.contains('activa')) renderDirectorio();
  } finally { _revisandoPedidos = false; }
}
setInterval(() => { if (clientes.some(c => c.pedidoDatos?.estado === 'enviado')) revisarPedidosDatos(false); }, 10 * 60 * 1000);

/* Carga las respuestas del formulario en el cliente y deja el detalle de qué pasó con cada una. */
function aplicarRespuestasCliente(c, resp) {
  const D = (resp && resp.datos) || {}, P = c.pedidoDatos;
  const f = c.ficha || (c.ficha = {}), p = c.parametros, hoy = fechaHoyISO();
  const cambios = [];
  const R = { ficha: {}, parametros: {}, asesor: c.asesor ? { ...c.asesor } : null, cuotaAuto: c.cuotaAuto ? JSON.parse(JSON.stringify(c.cuotaAuto)) : null,
    faltantesOk: { ...(c.faltantesOk || {}) }, gastosFijos: [], gastosFijosPrev: {}, gastos: [], gastosPorMes: null };
  const reg = (campo, antes, ahora, estado, nota, aplicar) => cambios.push({ campo, antes: antes ?? '', ahora: ahora ?? '', estado, nota: nota || '', aplicar: aplicar || null });
  const ok = k => { c.faltantesOk = { ...(c.faltantesOk || {}), [k]: true }; };
  const norm = s => _sinAcentos(String(s || '')).replace(/[^a-z0-9]/g, '');
  const num = v => (typeof v === 'number' && isFinite(v) && v >= 0) ? v : null;
  const nro = v => Number(v).toLocaleString('es-AR');
  const pct = v => `${String(v).replace('.', ',')}%`;
  const DISTINTO = 'Es distinto de lo que ya estaba cargado: no se reemplazó.';
  /* dato de la ficha: se carga si estaba vacío (o si justamente era lo que se preguntó); si no, se compara */
  const campoFicha = (k, campo, v, fmt = x => x, pisar = false) => {
    const prev = f[k] || '';
    if (!prev || pisar) { R.ficha[k] = prev; f[k] = v; reg(campo, pisar && prev ? fmt(prev) : '', fmt(v), 'cargado'); }
    else if (norm(prev) === norm(v)) reg(campo, fmt(prev), fmt(v), 'coincide');
    else reg(campo, fmt(prev), fmt(v), 'revisar', DISTINTO, { tipo: 'ficha', k, valor: v });
  };
  const campoParam = (k, campo, v, fmt, tolerancia = 0) => {
    const prev = Number(p[k]) || 0;
    if (!prev) { R.parametros[k] = prev; p[k] = v; reg(campo, '', fmt(v), 'cargado'); }
    else if (Math.abs(prev - v) <= tolerancia) reg(campo, fmt(prev), fmt(v), 'coincide');
    else reg(campo, fmt(prev), fmt(v), 'revisar', DISTINTO, { tipo: 'param', k, valor: v });
  };
  const gastoFijo = (concepto, categoria, monto) => {
    c.gastosFijos = c.gastosFijos || [];
    const igual = c.gastosFijos.find(g => (categoria === 'alquiler' && g.categoria === 'alquiler') || norm(g.concepto) === norm(concepto));
    if (!igual) {
      const id = generarId('gf');
      c.gastosFijos.push({ id, concepto, categoria, importe: monto, observacion: `Informado por el cliente el ${fFecha(hoy)}.`, activo: true });
      R.gastosFijos.push(id); reg(`Gasto fijo: ${concepto}`, '', `${$m(monto)} por mes`, 'cargado');
    } else if (Math.abs((Number(igual.importe) || 0) - monto) < 1) reg(`Gasto fijo: ${igual.concepto}`, `${$m(igual.importe)} por mes`, `${$m(monto)} por mes`, 'coincide');
    else reg(`Gasto fijo: ${igual.concepto}`, `${$m(igual.importe)} por mes`, `${$m(monto)} por mes`, 'revisar', DISTINTO, { tipo: 'gastoFijo', id: igual.id, valor: monto });
  };

  if (typeof D.inicio === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(D.inicio)) campoFicha('inicioActividad', 'Fecha de alta en el Monotributo', D.inicio, fFecha);
  if (D.domReal) {
    const sinConfirmar = !f.domicilioReal || (f.domicilioReal === f.domicilioFiscal && !(c.faltantesOk || {}).domRealIgual);
    if (D.domReal.igual) { if (!f.domicilioReal) { R.ficha.domicilioReal = ''; f.domicilioReal = f.domicilioFiscal || ''; } ok('domRealIgual'); reg('Domicilio real', '', 'Igual al fiscal', 'cargado'); }
    else if (D.domReal.texto) campoFicha('domicilioReal', 'Domicilio real', String(D.domReal.texto).slice(0, 200), x => x, sinConfirmar);
  }
  if (D.cbu) {
    if (D.cbu.banco) campoFicha('banco', 'Banco', String(D.cbu.banco).slice(0, 80));
    const cb = String(D.cbu.cbu || '').replace(/\D/g, '');
    if (cb && !_cbuValido(cb)) reg('CBU', f.cbu || '', cb, 'revisar', 'El CBU no pasa la verificación de sus dígitos: puede tener un número mal. Confirmalo con el cliente.', { tipo: 'ficha', k: 'cbu', valor: cb });
    else if (cb) campoFicha('cbu', 'CBU', cb);
  }
  if (num(D.superficie) !== null && D.superficie < 100000) {
    if (D.superficie === 0 && !(Number(p.superficieAfectada) || 0)) { ok('superficie'); reg('Superficie del local', '', 'No tiene local (0 m²)', 'cargado'); }
    else campoParam('superficieAfectada', 'Superficie del local', D.superficie, v => `${nro(v)} m²`);
  }
  if (D.alquiler) {
    if (D.alquiler.si === false) { ok('alquiler'); reg('Alquiler del local', '', 'No paga alquiler', 'cargado'); }
    else if (num(D.alquiler.monto) > 0) {
      const m = D.alquiler.monto, anual = Math.round(m * 12);
      campoParam('alquileresDevengados', 'Alquiler del local (12 meses)', anual, v => `${$m(v)}${v === anual ? ` (${$m(m)} por mes × 12)` : ''}`, anual * 0.05);
      gastoFijo('Alquiler del local', 'alquiler', m);
    } else reg('Alquiler del local', '', 'Paga alquiler, sin decir cuánto', 'revisar', 'Dijo que paga alquiler pero no puso el monto.');
  }
  if (D.gastosConfirmar && P?.proveedores) {
    const porMes = () => { const o = {}; (c.gastosARCA || []).filter(g => g.imputar !== false).forEach(g => { o[g.periodo] = (o[g.periodo] || 0) + (Number(g.importePropio) || 0); }); return o; };
    const antes = porMes(), t0 = Object.values(antes).reduce((s, v) => s + v, 0);
    R.gastosPorMes = Object.fromEntries(Object.entries(c.ingresosGastos || {}).map(([k, v]) => [k, { gastos: v.gastos, gastosArca: v.gastosArca }]));
    const grupos = { negocio: [], personal: [] };   /* un renglón por grupo, no uno por proveedor */
    Object.entries(D.gastosConfirmar).forEach(([id, v]) => {
      const nombre = P.proveedores[id]; if (!nombre || (v !== 'negocio' && v !== 'personal')) return;
      const del = v === 'negocio'; let n = 0;
      (c.gastosARCA || []).forEach(g => {
        if (_proveedorDe(g) !== nombre || g.imputar !== false || !/a confirmar/i.test(g.observacion || '')) return;
        R.gastos.push({ id: g.id, imputar: g.imputar, observacion: g.observacion, clasifManual: g.clasifManual, clasifAuto: g.clasifAuto });
        g.imputar = del; g.clasifManual = true; delete g.clasifAuto;   /* las facturas futuras de ese proveedor heredan la decisión */
        g.observacion = del ? `Gasto del negocio (lo confirmó el cliente el ${fFecha(hoy)}).` : `Gasto personal: no se imputa (lo confirmó el cliente el ${fFecha(hoy)}).`;
        n++;
      });
      if (n) grupos[v].push({ nombre, n });
    });
    [['negocio', 'Compras confirmadas como del negocio'], ['personal', 'Compras confirmadas como personales']].forEach(([k, campo]) => {
      const G = grupos[k]; if (!G.length) return;
      const nf = G.reduce((s, g) => s + g.n, 0);
      reg(campo, '', `${plural(nf, 'factura', 'facturas')} de ${plural(G.length, 'proveedor', 'proveedores')}`, 'cargado', G.map(g => g.nombre).join(', ') + '.');
    });
    recalcularGastosArca(c, antes);
    const t1 = Object.values(porMes()).reduce((s, v) => s + v, 0);
    if (Math.abs(t1 - t0) >= 1) reg('Gastos del negocio en Control ARCA', $m(t0), $m(t1), 'cargado', 'Los gastos de cada mes en Ingresos y Gastos se actualizaron solos.');
  }
  if (D.sinFactura) {
    if (D.sinFactura.si === false) { ok('sinFactura'); reg('Compras del negocio sin su CUIT', '', 'No hace', 'cargado'); }
    else if (num(D.sinFactura.monto) > 0) { ok('sinFactura'); gastoFijo('Compras del negocio sin CUIT (estimado)', 'otro', D.sinFactura.monto); }
    else reg('Compras del negocio sin su CUIT', '', 'Hace, sin decir cuánto', 'revisar', 'Dijo que sí pero no puso el monto.');
  }
  if (D.fijos) {
    if (D.fijos.ninguno) { ok('fijos'); reg('Gastos fijos', '', 'No tiene', 'cargado'); }
    else (D.fijos.filas || []).slice(0, 15).forEach(x => {
      const monto = num(x.monto);
      if (x.concepto && monto > 0) gastoFijo(String(x.concepto).slice(0, 80), CATEGORIAS_GASTO_FIJO.includes(x.categoria) ? x.categoria : 'otro', monto);
    });
  }
  if (D.asesor && typeof D.asesor === 'object') {
    const nuevos = {};
    Object.entries(D.asesor).forEach(([k, v]) => {
      if (!(k in ASESOR_BASE) || k === 'retenciones' || num(v) === null) return;
      nuevos[k] = (k === 'pctDigital' || k === 'comisionPct') ? Math.min(v, 100) : v;
    });
    if (Object.keys(nuevos).length) {
      c.asesor = { ...asesorDatos(c), ...nuevos };
      const NOM = { pctDigital: 'Ventas cobradas por medios digitales', comisionPct: 'Comisión por esos cobros', gastosPersonales: 'Retiros para gastos personales', acreditaciones12m: 'Acreditaciones en cuentas (12 meses)' };
      Object.entries(nuevos).forEach(([k, v]) => reg(NOM[k] || k, '', k === 'pctDigital' || k === 'comisionPct' ? pct(v) : k === 'gastosPersonales' ? `${$m(v)} por mes` : $m(v), 'cargado'));
      if (nuevos.acreditaciones12m > 0) {
        const ing12 = calcularKPIs(c).ing12;
        if (ing12 > 0 && nuevos.acreditaciones12m > ing12 * 1.1)
          reg('Acreditaciones contra facturación', `${$m(ing12)} facturados`, `${$m(nuevos.acreditaciones12m)} acreditados`, 'alerta', `Le ingresó ${_asPct1((nuevos.acreditaciones12m / ing12 - 1) * 100)} más de lo que facturó en 12 meses. Conviene aclarar de dónde viene antes de que ARCA lo cruce.`);
      }
    }
  }
  if (num(D.iibbAlic) > 0 && D.iibbAlic <= 20) {
    const cfg = cuotaAutoConfig(c), prev = Number(cfg.iibbAlicuota) || 0;
    if (!prev) { cfg.iibbAlicuota = D.iibbAlic; reg('Alícuota de Ingresos Brutos', '', pct(D.iibbAlic), 'cargado'); }
    else if (Math.abs(prev - D.iibbAlic) < 0.001) reg('Alícuota de Ingresos Brutos', pct(prev), pct(D.iibbAlic), 'coincide');
    else reg('Alícuota de Ingresos Brutos', pct(prev), pct(D.iibbAlic), 'revisar', DISTINTO, { tipo: 'alicuota', valor: D.iibbAlic });
  }
  if (D.iibb && D.iibb.regimen) {
    const cfg = cuotaAutoConfig(c);
    const NOM = { arba: 'Simplificado de ARBA', local: 'Régimen Local', cm: 'Convenio Multilateral', ninguno: 'No inscripto' };
    if (D.iibb.regimen === 'nose') reg('Régimen de Ingresos Brutos', '', 'No sabe', 'revisar', 'Conviene verificarlo en ARBA o en su constancia de Ingresos Brutos.');
    else if (NOM[D.iibb.regimen]) {
      cfg.iibb = D.iibb.regimen;
      let prov = '';
      if (D.iibb.regimen === 'local' && D.iibb.provincia) {
        const o = [...document.querySelectorAll('#iibb-provincia option')].find(o => norm(o.value) === norm(D.iibb.provincia));
        if (o) { prov = o.value; cfg.iibbProvincia = o.value; if (!Number(cfg.iibbAlicuota)) cfg.iibbAlicuota = Number(o.dataset.alicuota) || cfg.iibbAlicuota; }
        else prov = String(D.iibb.provincia).slice(0, 40);
      }
      reg('Régimen de Ingresos Brutos', '', NOM[D.iibb.regimen] + (prov ? ` (${prov})` : ''), 'cargado',
        (D.iibb.regimen === 'local' || D.iibb.regimen === 'cm') && !Number(cfg.iibbAlicuota) ? 'Falta la alícuota para calcular los anticipos: se carga en Cuota Monotributo → Cuotas automáticas.' : '');
    }
  }
  /* superficie y alquiler son parámetros de la categoría: se controla que la actual siga alcanzando */
  if ('superficieAfectada' in R.parametros || 'alquileresDevengados' in R.parametros) {
    const fis = asesorCategoriaPara(c, 0), orden = TOPES_MONOTRIBUTO.map(t => t[0]);
    if (!fis.cat) reg('Categoría según superficie y alquiler', `Categoría ${p.categoria}`, 'Supera los topes del Monotributo', 'alerta', 'Con estos datos, la superficie o el alquiler superan los topes de todas las categorías. Revisalo en Recategorización.');
    else if (orden.indexOf(fis.cat) > orden.indexOf(p.categoria)) reg('Categoría según superficie y alquiler', `Categoría ${p.categoria}`, `Como mínimo, categoría ${fis.cat}`, 'alerta', 'Con estos datos, la superficie o el alquiler superan el tope de su categoría actual. Revisalo en Recategorización.');
  }
  if (D.comentario) reg('Comentario del cliente', '', String(D.comentario).slice(0, 1500), 'nota');
  if (!cambios.length) reg('Formulario', '', 'Lo envió sin completar ningún dato', 'nota');

  P.estado = 'respondido';
  P.respuesta = { fecha: String(resp.fecha || '').slice(0, 10) || hoy, cargado: hoy, cambios, respaldo: R };
  return cambios;
}

/* Cambios que quedan a decisión del contador */
const _pendientePedido = x => x.estado === 'revisar' || (x.estado === 'alerta' && !x.visto);
function elegirCambioPedido(i, usar) {
  const c = getCliente(clienteActualId); const R = c?.pedidoDatos?.respuesta; const x = R?.cambios?.[i];
  if (!x || !_pendientePedido(x)) return;
  if (x.estado === 'alerta') x.visto = true;
  else if (usar && x.aplicar) {
    const a = x.aplicar, B = R.respaldo;
    if (a.tipo === 'ficha') { if (!(a.k in B.ficha)) B.ficha[a.k] = c.ficha[a.k] ?? ''; c.ficha[a.k] = a.valor; }
    else if (a.tipo === 'param') { if (!(a.k in B.parametros)) B.parametros[a.k] = c.parametros[a.k]; c.parametros[a.k] = a.valor; }
    else if (a.tipo === 'alicuota') { cuotaAutoConfig(c).iibbAlicuota = a.valor; }
    else if (a.tipo === 'gastoFijo') { const g = (c.gastosFijos || []).find(y => y.id === a.id); if (g) { if (!(a.id in B.gastosFijosPrev)) B.gastosFijosPrev[a.id] = g.importe; g.importe = a.valor; } }
    x.estado = 'elegido';
  } else x.estado = 'descartado';
  guardarClientes(); _memoLimpiar(); renderNotificaciones(); renderClienteActual();
}
function deshacerRespuestasCliente() {
  const c = getCliente(clienteActualId); const P = c?.pedidoDatos; const R = P?.respuesta?.respaldo; if (!R) return;
  pedirConfirmacion('¿Deshacer todo lo que cargó el formulario? Los datos vuelven a como estaban antes de la respuesta.', () => {
    Object.entries(R.ficha).forEach(([k, v]) => { c.ficha[k] = v; });
    Object.entries(R.parametros).forEach(([k, v]) => { c.parametros[k] = v; });
    if (R.asesor) c.asesor = R.asesor; else delete c.asesor;
    if (R.cuotaAuto) c.cuotaAuto = R.cuotaAuto; else delete c.cuotaAuto;
    c.faltantesOk = R.faltantesOk;
    c.gastosFijos = (c.gastosFijos || []).filter(g => !R.gastosFijos.includes(g.id));
    Object.entries(R.gastosFijosPrev || {}).forEach(([id, imp]) => { const g = c.gastosFijos.find(x => x.id === id); if (g) g.importe = imp; });
    R.gastos.forEach(x => {
      const g = (c.gastosARCA || []).find(y => y.id === x.id); if (!g) return;
      g.imputar = x.imputar; g.observacion = x.observacion;
      if (x.clasifManual) g.clasifManual = x.clasifManual; else delete g.clasifManual;
      if (x.clasifAuto) g.clasifAuto = x.clasifAuto; else delete g.clasifAuto;
    });
    if (R.gastosPorMes) Object.entries(R.gastosPorMes).forEach(([k, v]) => { const m = c.ingresosGastos?.[k]; if (!m) return; m.gastos = v.gastos; if (v.gastosArca === undefined) delete m.gastosArca; else m.gastosArca = v.gastosArca; });
    P.estado = 'deshecho';
    guardarClientes(); _memoLimpiar(); renderNotificaciones(); renderClienteActual();
    mostrarToast('Se deshizo lo que había cargado el formulario.', 'success');
  }, { texto: 'Sí, deshacer', icono: 'ti-arrow-back-up' });
}

/* Estado del pedido en la Carátula: esperando, vencido o el resultado de la respuesta */
function htmlPedidoDatos(c) {
  const P = c.pedidoDatos; if (!P || !P.token) return '';
  if (P.estado === 'enviado') return `<div class="pedido-estado"><i class="ti ti-mail-forward"></i><div><strong>Formulario de datos enviado el ${fFecha(P.fecha)}.</strong> Cuando lo complete, los datos se cargan solos y te aviso.</div>
      <button type="button" class="btn btn-secondary btn-sm" onclick="revisarPedidosDatos(true)"><i class="ti ti-refresh"></i> Revisar ahora</button>
      <button type="button" class="btn btn-secondary btn-sm" onclick="copiarLinkPedido()" title="Para mandárselo por WhatsApp"><i class="ti ti-link"></i> Copiar link</button></div>`;
  if (P.estado === 'vencido') return `<div class="pedido-estado"><i class="ti ti-clock-off"></i><div>El formulario que se envió el ${fFecha(P.fecha)} venció sin respuesta. Se puede volver a pedir desde "Datos para completar".</div></div>`;
  if (P.estado === 'deshecho') return `<div class="pedido-estado"><i class="ti ti-arrow-back-up"></i><div>Se deshizo lo que había cargado el formulario del ${fFecha(P.respuesta?.fecha || P.fecha)}.</div></div>`;
  if (P.estado !== 'respondido' || !P.respuesta) return '';
  const cam = P.respuesta.cambios || [];
  const cargados = cam.filter(x => x.estado === 'cargado' || x.estado === 'elegido').length;
  const pend = cam.filter(_pendientePedido).length;
  const ICONO = { cargado: ['ti-circle-check', 'var(--success)'], elegido: ['ti-circle-check', 'var(--success)'], coincide: ['ti-equal', 'var(--text-muted)'],
    revisar: ['ti-alert-triangle', 'var(--warning)'], alerta: ['ti-alert-circle', 'var(--danger)'], nota: ['ti-message-2', 'var(--accent-text)'], descartado: ['ti-x', 'var(--text-muted)'] };
  const ETIQ = { coincide: 'Coincide con lo que ya estaba', elegido: 'Se usó el dato del cliente', descartado: 'Se dejó el dato que ya estaba' };
  const abierto = pend > 0 || htmlPedidoDatos.abierto === c.id;
  return `<details class="guia-tab pedido-det"${abierto ? ' open' : ''}>
    <summary><i class="ti ti-forms"></i> Respuesta del formulario · ${fFecha(P.respuesta.fecha)}
      <span class="badge badge-success">${cargados} ${cargados === 1 ? 'dato cargado' : 'datos cargados'}</span>${pend ? ` <span class="badge badge-warning">${pend} para revisar</span>` : ''}<i class="ti ti-chevron-right guia-tab-chevron"></i></summary>
    <div class="guia-tab-cuerpo">
      ${cam.map((x, i) => ({ x, i })).sort((a, b) => _pendientePedido(b.x) - _pendientePedido(a.x) || a.i - b.i).map(({ x, i }) => { const [ic, col] = ICONO[x.estado] || ICONO.nota; const hecho = x.estado === 'alerta' && x.visto;   /* lo que hay que revisar, primero */
        return `<div class="pedido-cambio"><i class="ti ${ic}" style="color:${col}"></i><div class="txt"><strong>${esc(x.campo)}</strong>
          <div>${x.antes && x.estado !== 'coincide' ? `<span class="antes">${esc(x.antes)}</span> → ` : ''}<span>${esc(x.ahora)}</span></div>
          ${x.nota ? `<small>${esc(x.nota)}</small>` : ''}${ETIQ[x.estado] ? `<small>${ETIQ[x.estado]}</small>` : ''}</div>
          ${_pendientePedido(x) ? `<div class="btns">${x.estado === 'revisar' && x.aplicar
            ? `<button type="button" class="btn btn-primary btn-sm" onclick="elegirCambioPedido(${i}, true)">Usar el del cliente</button><button type="button" class="btn btn-secondary btn-sm" onclick="elegirCambioPedido(${i}, false)">Dejar el que estaba</button>`
            : `<button type="button" class="btn btn-secondary btn-sm" onclick="elegirCambioPedido(${i}, false)">Entendido</button>`}</div>` : hecho ? '<small class="pedido-visto">Visto</small>' : ''}</div>`; }).join('')}
      <div class="pedido-pie"><span>Cargado el ${fFecha(P.respuesta.cargado)} desde el formulario del cliente.</span>
        <button type="button" class="btn btn-secondary btn-sm" onclick="deshacerRespuestasCliente()"><i class="ti ti-arrow-back-up"></i> Deshacer lo cargado</button></div>
    </div>
  </details>`;
}
function enlazarPanelPedido(cont, c) {
  cont.querySelector('details.pedido-det')?.addEventListener('toggle', e => { htmlPedidoDatos.abierto = e.target.open ? c.id : null; });
}

/* ── INFORME PARA EL CLIENTE (PDF) ──
   Una página prolija para mandarle o imprimirle al cliente, con los mismos cálculos que la app:
   situación actual, próxima recategorización, facturación, obligaciones y recomendaciones. */
function construirInformeCliente(c) {
  const e = esc, plano = t => pluralizarTexto(String(t || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()).replace(/(\d+) obligaci(?:ón\(es\)|ones|ón) vencida\(s\)/g, (m, n) => n === '1' ? '1 obligación vencida' : `${n} obligaciones vencidas`)
    .replace(/\b(20\d\d)-(0[1-9]|1[0-2])\b(?!-)/g, '$2/$1');   /* períodos 2026-07 → 07/2026 */
  const cfg = leerConfigNotif();
  const kpis = calcularKPIs(c);
  const tope = getTope(c.parametros.categoria);
  const esBienes = c.parametros.tipoActividad === 'bienes';
  const cuota = esBienes ? tope[6] : tope[5];
  const pct = tope[1] ? Math.round(kpis.ing12 / tope[1] * 100) : 0;
  const P = recatProyectar(c);
  const A = asesorAnalizar(c, kpis);
  const cfgC = cuotaAutoConfig(c);
  const iibbMes = cfgC.iibb === 'arba' ? importesCuotaAuto(c, mesActualISO()).iibb : 0;
  const hoy = fechaHoyISO();
  const impagas = (c.vencimientos || []).filter(v => !v.pagada && diasHasta(v.vencimiento) < 0).sort((a, b) => a.vencimiento.localeCompare(b.vencimiento));
  const proximas = (c.vencimientos || []).filter(v => !v.pagada && diasHasta(v.vencimiento) >= 0 && diasHasta(v.vencimiento) <= 45).sort((a, b) => a.vencimiento.localeCompare(b.vencimiento));
  const meses = getUltimos12().filter(p => c.ingresosGastos?.[p.key]);
  const estadoTxt = { sube: `le correspondería pasar a la categoría ${P.catTip.cat}`, baja: `podría bajar a la categoría ${P.catTip.cat}`, justo: `seguiría en la ${P.cat}, pero muy cerca del límite`, sigue: `seguiría en la categoría ${P.cat}`, excluye: 'superaría el tope máximo del Monotributo' }[P.estado];
  /* el cliente no usa la app: se dejan afuera los consejos que hablan de cargar datos en ella */
  const paraCliente = x => !/\bla app\b|sem[aá]foro|separar el dinero/i.test(plano(x.titulo) + ' ' + plano(x.detalle));
  const recomendaciones = A.hall.filter(h => (h.nivel === 'critico' || h.nivel === 'alerta') && paraCliente(h)).slice(0, 5).map(h => ({ t: plano(h.titulo), d: plano(h.detalle) }))
    .concat(A.acciones.filter(paraCliente).slice(0, 3).map(a => ({ t: plano(a.titulo), d: plano(a.detalle) })));
  const firma = cfg.firma ? e(cfg.firma).replace(/\n/g, '<br>') : '';
  /* Primer informe: se presenta el servicio. Cuenta como primero hasta el día en que se generó (se puede rehacer ese día). */
  const esPrimero = !c.informePrimero || c.informePrimero === hoy;
  const forma = formaPagoDe(c);
  const servicio = [
    'Controlo todos los meses lo que facturás contra el tope de tu categoría y te aviso con tiempo si en la recategorización (enero y julio) tenés que subir, o si te conviene bajar.',
    'Sigo tus vencimientos y tu cuenta corriente en ARCA: cuotas pagadas, deudas, intereses y saldos a favor.',
    forma === 'debito' ? 'Controlo que el débito automático de tu cuota se haga bien cada mes.'
      : forma === 'estudio' ? 'Me ocupo de pagar tu cuota en término cada mes.'
      : cfgC.avisoAuto ? `Antes de cada vencimiento te mando un aviso por mail con el importe y cómo pagarlo (${avisoDiasDe(c)} días antes).` : 'Te recuerdo los vencimientos para que pagues a tiempo y sin intereses.',
    cfgC.iibb && cfgC.iibb !== 'no' ? 'Controlo también tus Ingresos Brutos según el régimen en el que estás inscripto.' : '',
    'Te mando periódicamente un informe como este, con tu situación y recomendaciones concretas.',
  ].filter(Boolean);
  /* Lo que no tiene activado: el cliente no usa la app, así que se le explica acá (sin cuestionarios: los datos se piden aparte) */
  const pendientes = [];
  if (!c.arcaLecturas?.recibidos && !(c.gastosARCA || []).length) pendientes.push({ t: 'Tus facturas de compras (Mis Comprobantes)',
    d: 'Hoy veo todo lo que facturás, pero no lo que comprás o gastás para trabajar. Con este servicio habilitado en ARCA puedo decirte cuánto te queda realmente de lo que ganás. Se activa en pocos minutos con tu clave fiscal, y si querés lo hacemos juntos.' });
  /* sin débito: en vez de sugerir adherirse, se ofrece el aviso por mail antes de cada vencimiento */
  if (forma === 'vep' || forma === 'qr') {
    const dias = avisoDiasDe(c), medio = forma === 'qr' ? 'con QR o billetera virtual' : 'con VEP';
    const mail = c.ficha.email ? ` a tu mail (${c.ficha.email})` : ' por mail';
    pendientes.push({ t: 'Te aviso antes de cada vencimiento', d: cfgC.avisoAuto
      ? `Como pagás ${medio}, no tenés que estar pendiente de las fechas: ${dias} días antes de cada vencimiento te llega${mail} un aviso mío con el importe exacto y cómo pagarlo. Así evitás atrasos e intereses.`
      : `Como pagás ${medio}, si querés te mando${mail} un aviso unos días antes de cada vencimiento, con el importe exacto y cómo pagarlo. Así evitás atrasos e intereses.` });
  }
  const nombreCorto = (() => { const n = String(c.ficha.razonSocial || '').trim().split(/\s+/)[0] || ''; return n ? n[0].toUpperCase() + n.slice(1).toLowerCase() : ''; })();
  const actividad = String(c.ficha.actividadPrincipal || '').replace(/^\d+\s*[—-]\s*/, '').replace(/\s*\(.*$/, '').trim();
  const deuda = impagas.reduce((s, v) => s + (Number(v.importe) || 0), 0);
  const topeP = Math.min(100, Math.max(0, pct));
  const maxMes = Math.max(1, ...meses.map(p => getDatosMes(c, p.key).ingresos || 0));
  const tonoRecat = { sube: 'alerta', excluye: 'alerta', justo: 'ojo', baja: 'bien', sigue: 'bien' }[P.estado] || 'ojo';
  const recatTxt = { sube: `Te correspondería pasar a la categoría ${P.catTip.cat}`, baja: `Podrías bajar a la categoría ${P.catTip.cat}`, justo: `Seguirías en la ${P.cat}, pero muy cerca del límite`, sigue: `Seguirías en la categoría ${P.cat}`, excluye: 'Superarías el tope máximo del Monotributo' }[P.estado] || '';
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Informe ${e(c.ficha.razonSocial)}</title><style>
    @page { size: A4; margin: 14mm 14mm 16mm; }
    :root { color-scheme: light; --tinta: #2b2a33; --suave: #6f6a73; --crema: #fbf6ef; --arena: #f1e6d6; --azul: #3f5fd0; --azul2: #6a86ea; --coral: #d9624f; --salvia: #3d8a67; --ambar: #c98a1b; }
    html { background: #ffffff; } * { box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: var(--tinta); background: #ffffff; font-size: 11.5px; line-height: 1.55; margin: 0; }
    .serif { font-family: Georgia, 'Times New Roman', serif; }
    .banda { background: linear-gradient(120deg, #3f5fd0 0%, #6a86ea 100%); border-radius: 16px; padding: 18px 22px; color: #fff; display: flex; justify-content: space-between; align-items: flex-end; }
    .banda * { color: #fff; } .banda .marca { font-size: 9.5px; letter-spacing: .16em; font-weight: 700; opacity: .85; }
    .banda h1 { font-family: Georgia, serif; font-weight: 400; font-size: 24px; margin: 4px 0 2px; } .banda .sub { font-size: 10.5px; opacity: .9; }
    .banda .fecha { text-align: right; font-size: 10.5px; opacity: .9; white-space: nowrap; padding-left: 16px; }
    .saludo { margin: 18px 4px 14px; font-size: 12.5px; } .saludo .hola { font-family: Georgia, serif; font-size: 17px; margin-bottom: 4px; }
    .caja { background: var(--crema); border: 1px solid var(--arena); border-radius: 14px; padding: 14px 16px; }
    .sec { break-inside: avoid; }
    .servicio ul { list-style: none; margin: 8px 0 6px; padding: 0; } .servicio li { position: relative; padding-left: 24px; margin-bottom: 5px; }
    .servicio li::before { content: '✓'; position: absolute; left: 0; top: 1px; width: 16px; height: 16px; border-radius: 50%; background: var(--azul); color: #fff; font-size: 9.5px; text-align: center; line-height: 16px; font-weight: 700; }
    h2 { font-family: Georgia, serif; font-weight: 400; font-size: 16px; color: var(--tinta); margin: 22px 0 10px; display: flex; align-items: center; gap: 8px; }
    h2::before { content: ''; width: 18px; height: 3px; border-radius: 3px; background: var(--coral); display: inline-block; }
    .kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .kpi { background: #fff; border: 1px solid #ece6dd; border-radius: 14px; padding: 12px 14px; border-top: 4px solid var(--azul); }
    .kpi.ok { border-top-color: var(--salvia); } .kpi.mal { border-top-color: var(--coral); }
    .kpi .l { color: var(--suave); font-size: 10.5px; } .kpi b { display: block; font-size: 19px; margin: 2px 0; font-weight: 650; } .kpi .d { color: var(--suave); font-size: 10px; }
    .barra { height: 8px; background: var(--arena); border-radius: 8px; overflow: hidden; margin: 8px 0 4px; } .barra i { display: block; height: 100%; border-radius: 8px; background: linear-gradient(90deg, var(--salvia), var(--ambar)); }
    .chip { display: inline-block; padding: 2px 10px; border-radius: 20px; font-size: 10.5px; font-weight: 600; margin-bottom: 6px; }
    .chip.bien { background: #e3f1ea; color: var(--salvia); } .chip.ojo { background: #fbefd9; color: #9a6a10; } .chip.alerta { background: #fbe4df; color: var(--coral); }
    .dos { display: grid; grid-template-columns: 1.15fr 1fr; gap: 18px; break-inside: avoid; } .kpis, .caja { break-inside: avoid; }
    .mes { display: grid; grid-template-columns: 44px 1fr 78px; align-items: center; gap: 8px; margin-bottom: 4px; font-size: 10.5px; }
    .mes .l { color: var(--suave); } .mes .v { text-align: right; white-space: nowrap; } .mes .b { height: 9px; background: #f4efe8; border-radius: 6px; overflow: hidden; } .mes .b i { display: block; height: 100%; background: var(--azul2); border-radius: 6px; }
    .total { display: flex; justify-content: space-between; border-top: 1px solid #ece6dd; margin-top: 8px; padding-top: 6px; font-weight: 650; }
    .pago { display: flex; justify-content: space-between; gap: 10px; padding: 8px 12px; border-radius: 10px; background: #fff; border: 1px solid #ece6dd; margin-bottom: 6px; }
    .pago.mal { background: #fdf3f1; border-color: #f3d3cc; } .pago .f { color: var(--suave); font-size: 10px; } .pago .v { white-space: nowrap; font-weight: 600; }
    .nota-sub { color: var(--suave); font-size: 10.5px; margin-top: 8px; }
    .recos { counter-reset: r; } .reco { position: relative; padding: 0 0 0 34px; margin-bottom: 10px; break-inside: avoid; }
    .reco::before { counter-increment: r; content: counter(r); position: absolute; left: 0; top: 0; width: 22px; height: 22px; border-radius: 50%; background: var(--arena); color: var(--tinta); font-weight: 700; font-size: 11px; text-align: center; line-height: 22px; }
    .reco strong { display: block; }
    .activar { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; } .act { background: var(--crema); border: 1px dashed #dccbb2; border-radius: 14px; padding: 12px 14px; break-inside: avoid; }
    .act strong { display: block; margin-bottom: 3px; }
    .cierre { margin-top: 22px; font-size: 12px; } .firma { margin-top: 6px; font-size: 11px; color: var(--suave); }
    .nota { color: #9a949c; font-size: 9px; margin-top: 18px; border-top: 1px solid #efe9e1; padding-top: 8px; }
  </style></head><body>
  <div class="banda"><div><div class="marca">MC MONOCONTROL · ${esPrimero ? 'TU PRIMER INFORME' : 'INFORME DE TU MONOTRIBUTO'}</div><h1>${e(c.ficha.razonSocial)}</h1>
    <div class="sub">CUIT ${e(c.ficha.cuit || '—')} · Categoría ${e(c.parametros.categoria)} · ${esBienes ? 'Venta de bienes' : 'Servicios'}${actividad ? ` · ${e(actividad)}` : ''}</div></div>
    <div class="fecha">${fechaLargaMail(hoy)}${c.arcaActualizado ? `<br>Datos de ARCA al ${fFecha(c.arcaActualizado)}` : ''}</div></div>

  <div class="saludo"><div class="hola">Hola${nombreCorto ? ` ${e(nombreCorto)}` : ''}:</div>
    ${esPrimero ? 'Te comparto tu primer informe. Acá vas a ver en qué situación estás hoy con el Monotributo, cómo venís de cara a la próxima recategorización y lo que te recomiendo.' : 'Te comparto cómo venís con el Monotributo: tu situación de hoy, la próxima recategorización y mis recomendaciones.'}</div>

  ${esPrimero ? `<div class="caja servicio"><strong>Cómo te acompaño a partir de ahora</strong>
    <ul>${servicio.map(s => `<li>${e(s)}</li>`).join('')}</ul>
    <span style="color:var(--suave)">Toda la información la tomo directamente de ARCA, así que no tenés que mandarme nada para esto.</span></div>` : ''}

  <section class="sec"><h2>Cómo venís hoy</h2>
  <div class="kpis">
    <div class="kpi"><div class="l">Facturaste en los últimos 12 meses</div><b>${$m(kpis.ing12)}</b>
      <div class="barra"><i style="width:${topeP}%"></i></div><div class="d">${pct}% del tope de la categoría ${e(c.parametros.categoria)} (${$m(tope[1])})</div></div>
    <div class="kpi"><div class="l">Tu cuota mensual</div><b>${$m(cuota + iibbMes)}</b><div class="d">Monotributo ${$m(cuota)}${iibbMes ? `<br>Ingresos Brutos ${$m(iibbMes)}` : ''}</div></div>
    <div class="kpi ${impagas.length ? 'mal' : 'ok'}"><div class="l">Pagos atrasados</div><b style="color:${impagas.length ? 'var(--coral)' : 'var(--salvia)'}">${impagas.length ? $m(deuda) : 'Al día'}</b><div class="d">${impagas.length ? (impagas.length === 1 ? '1 pago pendiente' : `${impagas.length} pagos pendientes`) : 'No tenés deudas vencidas'}</div></div>
  </div>
  </section>

  <section class="sec"><h2>Tu próxima recategorización · ${e(P.R.nombre)}</h2>
  <div class="caja"><span class="chip ${tonoRecat}">${e(recatTxt)}</span><br>
    ARCA va a mirar lo que facturaste de ${e(P.R.periodoTxt)}. Hasta ahora llevás ${$m(P.real)} y, si seguís al ritmo de siempre, cerrarías en unos ${$m(P.totalTip)}.
    El tope de la categoría ${e(P.cat)} para ese momento lo estimo en ${$m(P.topeActProy)}.
    ${P.puedeMes != null && P.puedeMes > 0 ? `Para quedarte en la ${e(P.cat)} podés facturar hasta unos <strong>${$m(P.puedeMes)} por mes</strong> hasta el cierre.` : ''}
    ${P.catTip.cat && P.catTip.cat !== P.cat ? `En la categoría ${e(P.catTip.cat)} la cuota sería de unos ${$m(P.cuotaProy(P.catTip.cat))} por mes.` : ''}</div></section>

  <div class="dos">
    <div><h2>Lo que facturaste</h2>
      ${meses.map(p => { const v = getDatosMes(c, p.key).ingresos || 0; return `<div class="mes"><span class="l">${e(p.label)}</span><span class="b"><i style="width:${Math.round(v / maxMes * 100)}%"></i></span><span class="v">${$m(v)}</span></div>`; }).join('') || '<p class="nota-sub">Todavía no hay facturación registrada.</p>'}
      <div class="total"><span>Total 12 meses</span><span>${$m(kpis.ing12)}</span></div></div>
    <div><h2>Tus pagos</h2>
      ${impagas.map(v => `<div class="pago mal"><div>${e(plano(v.obligacion))}<div class="f">Venció el ${fFecha(v.vencimiento)}</div></div><div class="v" style="color:var(--coral)">${$m(v.importe)}</div></div>`).join('')}
      ${proximas.map(v => `<div class="pago"><div>${e(plano(v.obligacion))}<div class="f">Vence el ${fFecha(v.vencimiento)}</div></div><div class="v">${$m(v.importe)}</div></div>`).join('')}
      ${!impagas.length && !proximas.length ? '<div class="pago"><div>No tenés pagos vencidos ni próximos a vencer.</div></div>' : ''}
      ${c.arcaCuenta && c.arcaCuenta.acreedor > 0 ? `<p class="nota-sub">Tenés ${$m(c.arcaCuenta.acreedor)} a favor en ARCA${c.arcaCuenta.deudor > 0 ? ', que se pueden usar para cancelar parte de lo pendiente' : ''}.</p>` : ''}
    </div>
  </div>

  <section class="sec"><h2>Mis recomendaciones</h2>
  <div class="recos">${recomendaciones.map(r => `<div class="reco"><strong>${e(r.t)}</strong>${e(r.d)}</div>`).join('')}</div></section>

  ${pendientes.length ? `<section class="sec"><h2>Para sacarle más provecho al seguimiento</h2>
  <div class="activar">${pendientes.map(r => `<div class="act"><strong>${e(r.t)}</strong>${e(r.d)}</div>`).join('')}</div></section>` : ''}

  <div class="cierre sec">Cualquier duda que tengas, escribime y lo vemos.${firma ? `<div class="firma">${firma}</div>` : ''}</div>
  <div class="nota">Informe elaborado a partir de los datos de ARCA y la inflación publicada por el INDEC. Las proyecciones de recategorización son estimaciones: los topes y cuotas definitivos los publica ARCA en cada semestre.</div>
  </body></html>`;
}
async function generarInformeCliente() {
  const c = getCliente(clienteActualId); if (!c) return;
  const html = construirInformeCliente(c);
  if (!c.informePrimero) { c.informePrimero = fechaHoyISO(); guardarClientes(); }   /* desde mañana, los informes ya no llevan la presentación */
  const nombre = `Informe ${String(c.ficha.razonSocial || 'cliente').replace(/[\\/:*?"<>|]/g, '').trim()} ${fechaHoyISO()}`;
  if (window.monoApp?.guardarPDF) {
    const r = await window.monoApp.guardarPDF(html, nombre);
    if (r?.ok) { c.informeUltimo = fechaHoyISO(); guardarClientes(); renderBotonInformesMes(); }
    if (r?.ok) mostrarToast(`Informe guardado en Documentos › MC Monocontrol › Informes (${nombre}.pdf).`, 'success');
    else mostrarToast('No se pudo generar el PDF: ' + (r?.error || 'error desconocido'), 'danger');
    return;
  }
  /* versión web: se abre para imprimir o guardar como PDF */
  const w = window.open('', '_blank');
  if (!w) { mostrarToast('El navegador bloqueó la ventana del informe. Permití las ventanas emergentes para esta página.', 'danger'); return; }
  w.document.write(html); w.document.close(); setTimeout(() => w.print(), 400);
}

/* ── INFORMES DEL MES ──
   Genera el informe PDF (el mismo de "Informe PDF" en cada cliente) de todos los clientes elegidos, en
   Documentos\MC Monocontrol\Informes\AAAA-MM. Se marca qué clientes ya tienen el informe de este mes. */
let informesMes = { elegidos: null, generando: false, progreso: '', resultado: null };
const informeHechoEsteMes = c => String(c.informeUltimo || '').slice(0, 7) === mesActualISO();
const clientesParaInforme = () => clientes.filter(c => !c.esEjemplo && !c.pausado?.activo);
function renderBotonInformesMes() {
  const b = document.getElementById('btn-informes-mes'); if (!b) return;
  const faltan = window.monoApp?.guardarPDF ? clientesParaInforme().filter(c => !informeHechoEsteMes(c)).length : 0;
  setHTML(b, `<i class="ti ti-files"></i><span><strong>Informes del mes${faltan ? ` <span class="menu-cuenta">${faltan} ${faltan === 1 ? 'pendiente' : 'pendientes'}</span>` : ''}</strong><small>El PDF de todos los clientes, en una carpeta</small></span>`);
  const punto = document.getElementById('menu-mas-punto'); if (punto) punto.hidden = !faltan;
}
function abrirInformesMes() {
  if (!window.monoApp?.guardarPDF) { mostrarToast('Los informes de todos los clientes juntos están disponibles en el programa de escritorio. Acá podés generar el de cada cliente desde su panel.', 'danger'); return; }
  const lista = clientesParaInforme();
  if (!lista.length) { mostrarToast('No hay clientes activos para generar informes.', 'danger'); return; }
  informesMes = { elegidos: new Set(lista.filter(c => !informeHechoEsteMes(c)).map(c => c.id)), generando: false, progreso: '', resultado: null };
  if (!informesMes.elegidos.size) lista.forEach(c => informesMes.elegidos.add(c.id));   /* todos hechos: se ofrece rehacerlos */
  renderInformesMes();
  abrirModal('modal-informes-mes');
}
function renderInformesMes() {
  const cuerpo = document.getElementById('informes-mes-cuerpo'), pie = document.getElementById('informes-mes-pie'); if (!cuerpo) return;
  const lista = clientesParaInforme(), S = informesMes.elegidos, R = informesMes.resultado;
  document.getElementById('informes-mes-titulo').textContent = `Informes de ${_mesNombre(mesActualISO())}`;
  const todos = lista.length && lista.every(c => S.has(c.id));
  cuerpo.innerHTML = `
    <div style="font-size:13px;color:var(--text-secondary);margin-bottom:12px">Se genera el informe PDF de cada cliente elegido (situación, recategorización, pagos y recomendaciones) y se guardan todos juntos en <em>Documentos › MC Monocontrol › Informes › ${esc(mesActualISO())}</em>, listos para mandar.</div>
    ${informesMes.generando ? `<div class="alert alert-accent" style="margin:0 0 12px"><i class="ti ti-loader-2"></i><div>${esc(informesMes.progreso)}</div></div>` : ''}
    ${R ? `<div class="alert ${R.errores.length ? 'alert-warning' : 'alert-success'}" style="margin:0 0 12px"><i class="ti ti-${R.errores.length ? 'alert-triangle' : 'circle-check'}"></i><div><strong>${R.ok} ${R.ok === 1 ? 'informe generado' : 'informes generados'}.</strong>${R.errores.length ? ` No se pudieron generar: ${esc(R.errores.join(', '))}.` : ' Se abrió la carpeta.'}</div></div>` : ''}
    <label style="display:flex;gap:8px;align-items:center;font-size:13px;padding:6px 2px;border-bottom:1px solid var(--hairline);margin-bottom:4px;cursor:pointer">
      <input type="checkbox" ${todos ? 'checked' : ''} ${informesMes.generando ? 'disabled' : ''} onchange="informesMesTodos(this.checked)"> <strong>Todos (${lista.length})</strong></label>
    <div style="display:grid;gap:2px;max-height:46vh;overflow:auto">${lista.map(c => `
      <label style="display:flex;gap:10px;align-items:center;font-size:13px;padding:6px 2px;cursor:pointer">
        <input type="checkbox" ${S.has(c.id) ? 'checked' : ''} ${informesMes.generando ? 'disabled' : ''} onchange="informesMesUno('${esc(c.id)}', this.checked)">
        <span style="flex:1">${esc(c.ficha?.razonSocial || 'Sin nombre')}</span>
        ${informeHechoEsteMes(c) ? `<span class="badge badge-success"><i class="ti ti-check" style="font-size:10px"></i> Hecho el ${fFecha(c.informeUltimo)}</span>` : '<span class="badge badge-warning">Pendiente</span>'}
      </label>`).join('')}</div>`;
  pie.innerHTML = `<button type="button" class="btn btn-secondary" onclick="window.monoApp.abrirInformes('${mesActualISO()}')" style="margin-right:auto"><i class="ti ti-folder-open"></i> Abrir carpeta</button>
    <button type="button" class="btn btn-secondary" onclick="cerrarModal('modal-informes-mes')">Cerrar</button>
    <button type="button" class="btn btn-primary" onclick="generarInformesMes()" ${informesMes.generando || !S.size ? 'disabled' : ''}><i class="ti ti-file-type-pdf"></i> Generar ${S.size} ${S.size === 1 ? 'informe' : 'informes'}</button>`;
}
function informesMesTodos(si) { clientesParaInforme().forEach(c => si ? informesMes.elegidos.add(c.id) : informesMes.elegidos.delete(c.id)); renderInformesMes(); }
function informesMesUno(id, si) { si ? informesMes.elegidos.add(id) : informesMes.elegidos.delete(id); renderInformesMes(); }
async function generarInformesMes() {
  if (informesMes.generando) return;
  const lista = clientesParaInforme().filter(c => informesMes.elegidos.has(c.id));
  const mes = mesActualISO(), hoy = fechaHoyISO();
  informesMes.generando = true; informesMes.resultado = null;
  const R = { ok: 0, errores: [] };
  try {
    for (let i = 0; i < lista.length; i++) {
      const c = lista[i];
      informesMes.progreso = `Generando ${i + 1} de ${lista.length}: ${c.ficha?.razonSocial || ''}…`; renderInformesMes();
      try {
        const html = construirInformeCliente(c);
        const nombre = `Informe ${String(c.ficha.razonSocial || 'cliente').replace(/[\\/:*?"<>|]/g, '').trim()} ${hoy}`;
        const r = await window.monoApp.guardarPDF(html, nombre, { subcarpeta: mes, abrir: false });
        if (!r?.ok) throw new Error(r?.error || 'error desconocido');
        if (!c.informePrimero) c.informePrimero = hoy;
        c.informeUltimo = hoy; R.ok++;
      } catch (e) { console.error('Informe de', c.ficha?.razonSocial, e); R.errores.push(c.ficha?.razonSocial || 'Sin nombre'); }
    }
  } finally {
    informesMes.generando = false; informesMes.resultado = R;
    guardarClientes(); renderBotonInformesMes(); renderInformesMes();
    if (R.ok) window.monoApp.abrirInformes(mes);
  }
}

/* ── MODAL: GASTO FIJO ── */
function abrirModalGastoFijo() {
  if(bloqueadoPorPausa('agregar gastos fijos')) return;
  document.getElementById('form-gasto-fijo').reset();
  document.getElementById('form-gasto-fijo').dataset.modo='crear';
  document.getElementById('gf-activo').checked=true;
  document.getElementById('modal-gasto-fijo-titulo').textContent='Agregar gasto fijo';
  abrirModal('modal-gasto-fijo');
}
function abrirModalEditarGastoFijo(id) {
  const c=getCliente(clienteActualId); if(!c) return;
  if(bloqueadoPorPausa('editar gastos fijos')) return;
  const g=(c.gastosFijos||[]).find(x=>x.id===id); if(!g) return;
  const form=document.getElementById('form-gasto-fijo');
  form.reset(); form.dataset.modo='editar'; form.dataset.id=id;
  form.concepto.value=g.concepto||''; form.categoria.value=g.categoria||'otro';
  form.importe.value=g.importe||0; form.observacion.value=g.observacion||'';
  document.getElementById('gf-activo').checked=!!g.activo;
  document.getElementById('modal-gasto-fijo-titulo').textContent='Editar gasto fijo';
  abrirModal('modal-gasto-fijo');
}
function guardarGastoFijo(e) {
  e.preventDefault();
  const c=getCliente(clienteActualId); if(!c) return false;
  const form=document.getElementById('form-gasto-fijo');
  const data={ concepto:form.concepto.value.trim(), categoria:form.categoria.value,
    importe:Number(form.importe.value)||0, observacion:form.observacion.value.trim(),
    activo:document.getElementById('gf-activo').checked };
  if(!data.concepto){ alert('El concepto es obligatorio.'); return false; }
  if(!c.gastosFijos) c.gastosFijos=[];
  if(form.dataset.modo==='crear'){ data.id=generarId('gf'); c.gastosFijos.push(data); }
  else { const idx=c.gastosFijos.findIndex(x=>x.id===form.dataset.id); if(idx>=0) c.gastosFijos[idx]={...data,id:form.dataset.id}; }
  guardarClientes(); cerrarModal('modal-gasto-fijo'); renderClienteActual();
  return false;
}
function eliminarGastoFijo(id) {
  pedirConfirmacion('¿Eliminar este gasto fijo?', ()=>{
    const c=getCliente(clienteActualId); if(!c) return;
    c.gastosFijos=(c.gastosFijos||[]).filter(g=>g.id!==id);
    guardarClientes(); renderClienteActual();
  });
}

/* ═══════════════════════════════════════════════════════════════════════
   ASESOR FISCAL Y FINANCIERO — pestaña "Asesor" de cada cliente
   Diagnóstico automático con reglas locales (sin IA externa ni backend: todo
   se calcula en el navegador con los datos que ya están cargados).
   Cuatro bloques:
     1) estado y proyección de categoría   3) obligaciones fiscales y coherencia
     2) flujo de caja y rentabilidad       4) optimización y previsión de impuestos
   Referencias normativas usadas (verificar vigencia en arca.gob.ar):
   · Exclusión si la facturación de 12 meses supera el tope de la categoría K
     (servicios y bienes comparten el mismo máximo).
   · Exclusión si compras + gastos de 12 meses llegan al 40% (servicios) u 80%
     (venta de bienes) del tope de la categoría K.
   · Depósitos bancarios incompatibles con lo declarado: causal de exclusión /
     recategorización de oficio.
   · Recategorización semestral (enero y julio, con efecto desde febrero y
     agosto) sobre los últimos 12 meses.
   Es una guía orientativa: no reemplaza la liquidación oficial ni al contador.
   ═══════════════════════════════════════════════════════════════════════ */
const ASESOR_BASE = { pctDigital:0, comisionPct:0, gastosPersonales:0, ahorroMensual:0, fondoEmergencia:0, acreditaciones12m:0, retenciones:false };
const ASESOR_NIVEL = {
  critico: { orden:0, alerta:'alert-danger',  badge:'badge-danger',  icono:'ti-alert-triangle', etiqueta:'Crítico',   dot:'dot-danger' },
  alerta:  { orden:1, alerta:'alert-warning', badge:'badge-warning', icono:'ti-alert-circle',   etiqueta:'Atención',  dot:'dot-warn' },
  info:    { orden:2, alerta:'alert-accent',  badge:'badge-accent',  icono:'ti-info-circle',    etiqueta:'Info',      dot:'' },
  ok:      { orden:3, alerta:'alert-success', badge:'badge-success', icono:'ti-circle-check',   etiqueta:'En orden',  dot:'' },
};
const ASESOR_SECCIONES = {
  1: { id:'asesor-s1', num:'01', corto:'Categoría',    titulo:'Estado y proyección de categoría',       icono:'ti-target-arrow' },
  2: { id:'asesor-s2', num:'02', corto:'Rentabilidad', titulo:'Flujo de caja y rentabilidad',           icono:'ti-cash' },
  3: { id:'asesor-s3', num:'03', corto:'Obligaciones', titulo:'Obligaciones fiscales y coherencia',     icono:'ti-calendar-due' },
  4: { id:'asesor-s4', num:'04', corto:'Previsión',    titulo:'Optimización y previsión de impuestos',  icono:'ti-pig-money' },
};
const ASESOR_UMBRAL = {
  margenBajo: 0.15,        // margen neto por debajo del cual se avisa
  comisionAlta: 3,         // % de la facturación que se va en comisiones de cobro
  costosAltos: 0.70,       // (gastos + fijos) / facturación
  irregular: 0.35,         // coeficiente de variación mensual que marca facturación irregular
  colchonBase: 5,          // % de la facturación a apartar como colchón de contingencias
  colchonExtra: 5,         // puntos extra si hay irregularidad o cambio de categoría cerca
};

/* ── utilidades ── */
function asesorDatos(c) {
  return Object.assign({}, ASESOR_BASE, (c.asesor && typeof c.asesor === 'object') ? c.asesor : {});
}
function _asDiv(a, b) { return b > 0 ? a / b : 0; }
function _asPct(a, b) { return Math.round(_asDiv(a, b) * 100); }
function _asPct1(x) { return (Math.round((Number(x) || 0) * 10) / 10).toLocaleString('es-AR') + '%'; }
function _asPromedio(arr) { return arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 0; }
function _asMediana(arr) {
  if (!arr.length) return 0;
  const s = arr.slice().sort((a, b) => a - b), m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
function _asCV(arr) {   // coeficiente de variación: cuánto oscila la facturación mes a mes
  if (arr.length < 3) return 0;
  const m = _asPromedio(arr);
  if (m <= 0) return 0;
  return Math.sqrt(_asPromedio(arr.map(v => (v - m) * (v - m)))) / m;
}
const _AS_MESES = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function _asPeriodoLabel(k) { const m = /^(\d{4})-(\d{2})$/.exec(String(k || '')); return m ? _AS_MESES[Number(m[2]) - 1] + '/' + m[1].slice(-2) : String(k || ''); }
function _asMesLabel(d) { return _AS_MESES[d.getMonth()] + '/' + String(d.getFullYear()).slice(-2); }
function _asISO(d) { const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
function _asFirmado(v) { return v < 0 ? '−' + $m(-v) : $m(v); }
function _asLista(items, max) {   // "a, b y c" con tope de elementos
  const l = items.slice(0, max || 3);
  const resto = items.length - l.length;
  const txt = l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1] : (l[0] || '');
  return resto > 0 ? txt + ` (y ${resto} más)` : txt;
}

/* Categoría que corresponde a un nivel de ingresos, mirando también los parámetros físicos y los
   alquileres. Devuelve { cat, tope } o { cat:null, causa } si ninguna categoría los admite. */
function asesorCategoriaPara(c, ingresos, factor = 1) {   /* factor: topes proyectados por inflación (ingresos y alquileres) */
  const p = c.parametros;
  const sup = Number(p.superficieAfectada) || 0, ene = Number(p.energiaConsumida) || 0, alq = Number(p.alquileresDevengados) || 0;
  const t = TOPES_MONOTRIBUTO.find(t => ingresos <= t[1] * factor && sup <= t[2] && ene <= t[3] && alq <= t[4] * factor);
  if (t) return { cat: t[0], tope: t };
  const K = TOPES_MONOTRIBUTO[TOPES_MONOTRIBUTO.length - 1];
  return { cat: null, tope: K, causa: ingresos > K[1] ? 'ingresos' : 'parametros' };
}

/* Próximo corte de recategorización. ARCA compara los últimos 12 meses al cierre del semestre
   (diciembre o junio) y los cambios rigen desde febrero / agosto. Si el cliente no cargó fecha (o ya
   pasó), se estima el 5/feb o 5/ago siguiente. `jc` = meses desde hoy hasta el cierre evaluado. */
function asesorCorte(c) {
  const hoy = hoyMedianoche();
  const raw = c.parametros.proximaRecategorizacion;
  let fecha = raw ? new Date(raw + 'T00:00:00') : null;
  const valida = !!fecha && !isNaN(fecha);
  const vencida = valida && fecha < hoy;
  if (!valida || vencida) {
    const y = hoy.getFullYear();
    fecha = [new Date(y, 1, 5), new Date(y, 7, 5), new Date(y + 1, 1, 5)].find(d => d > hoy);
  }
  const m = fecha.getMonth(), y = fecha.getFullYear();
  let evalY = y, evalM = m - 1;
  if (m <= 1) { evalY = y - 1; evalM = 11; }          // ene/feb → se evalúa hasta diciembre
  else if (m === 6 || m === 7) { evalM = 5; }         // jul/ago → se evalúa hasta junio
  const jc = Math.max(0, Math.min(12, (evalY - hoy.getFullYear()) * 12 + (evalM - hoy.getMonth())));
  return { fecha, iso: _asISO(fecha), estimada: !valida || vencida, sinFecha: !valida, vencida, jc, evalLabel: _asMesLabel(new Date(evalY, evalM, 1)) };
}

/* ══════════════════════════ MOTOR DE ANÁLISIS ══════════════════════════ */
function asesorAnalizar(c, kpis) {
  const hoy = hoyMedianoche();
  const p12 = getUltimos12();
  const datos = asesorDatos(c);
  const cargoDatos = !!(c.asesor && typeof c.asesor === 'object');
  const par = c.parametros;
  const cat = par.categoria;
  const topeAct = getTope(cat);
  const idxCat = TOPES_MONOTRIBUTO.findIndex(t => t[0] === cat);
  const K = TOPES_MONOTRIBUTO[TOPES_MONOTRIBUTO.length - 1];
  const esBienes = par.tipoActividad === 'bienes';
  const cuotaDe = letra => { const t = getTope(letra); return esBienes ? t[6] : t[5]; };
  const idxDe = r => (r && r.cat) ? TOPES_MONOTRIBUTO.findIndex(t => t[0] === r.cat) : -1;
  const hall = [];
  const add = (seccion, nivel, titulo, detalle, extra) => hall.push(Object.assign({ seccion, nivel, titulo, detalle: detalle || '' }, extra || {}));
  const irA = (txt, tab) => ({ txt, js: `activarTab('${tab}')` });
  const abrirDatos = { txt: 'Completar datos complementarios', js: 'abrirModalAsesor()' };

  /* ── serie de 12 meses y meses efectivamente considerados ── */
  const ings = p12.map(p => Number(getDatosMes(c, p.key).ingresos) || 0);
  const gass = p12.map(p => Number(getDatosMes(c, p.key).gastos) || 0);
  const cargado = p12.map(p => !!(c.ingresosGastos && c.ingresosGastos[p.key]));
  let primero = -1, inicioValido = false;
  const ini = String(c.ficha?.inicioActividad || '').slice(0, 7);
  if (/^\d{4}-\d{2}$/.test(ini)) { primero = p12.findIndex(p => p.key >= ini); inicioValido = primero >= 0; }
  if (primero < 0) { primero = p12.findIndex((p, i) => ings[i] > 0 || gass[i] > 0 || cargado[i]); if (primero < 0) primero = 11; }
  const n = 12 - primero;                                   // meses considerados (1..12)
  const jovenPorFecha = inicioValido && primero > 0;        // actividad iniciada hace menos de 12 meses
  const idxCompl = []; for (let i = primero; i <= 10; i++) idxCompl.push(i);   // meses cerrados (sin el mes en curso)
  if (!idxCompl.length) idxCompl.push(11);
  const ultimos = k => idxCompl.slice(-k).map(i => ings[i]);
  const ing12 = kpis.ing12, gas12 = kpis.gas12;
  const promedio = _asDiv(ing12, n);
  const rit6 = _asMediana(ultimos(6));                      // "ritmo típico": mediana de los últimos 6 meses cerrados
  const rit3 = _asPromedio(ultimos(3));                     // "ritmo reciente": promedio de los últimos 3
  const cv = _asCV(idxCompl.map(i => ings[i]));
  const irregular = cv > ASESOR_UMBRAL.irregular;

  /* ── costos fijos y cuota ── */
  const fijosAct = (c.gastosFijos || []).filter(g => g.activo);
  const fijosCuota = fijosAct.filter(g => g.categoria === 'cuota').reduce((s, g) => s + (Number(g.importe) || 0), 0);
  const fijosMes = fijosAct.filter(g => g.categoria !== 'cuota').reduce((s, g) => s + (Number(g.importe) || 0), 0);
  const cuotaVig = getCuota(c);
  const cuotaMes = fijosCuota > 0 ? fijosCuota : cuotaVig;   // si la cuota ya está cargada como gasto fijo no se cuenta dos veces
  const fijos12 = fijosMes * n, cuota12 = cuotaMes * n;

  /* ── Ingresos Brutos: alícuota efectiva de los cálculos cargados ── */
  const calcs = c.iibbCalculos || [];
  const calcsOrd = calcs.slice().sort((a, b) => (b.periodo || '').localeCompare(a.periodo || ''));
  const sumaFact = calcs.reduce((s, x) => s + (Number(x.facturacion) || 0), 0);
  const sumaMonto = calcs.reduce((s, x) => s + (Number(x.monto) || 0), 0);
  let iibb12 = 0, iibbBase = 'sin', iibbTasa = 0;
  if (calcsOrd.length) {
    if (Number(calcsOrd[0].cuotaFija) > 0) { iibb12 = Number(calcsOrd[0].cuotaFija) * n; iibbBase = 'fija'; }
    else if (sumaFact > 0) { iibbTasa = sumaMonto / sumaFact * 100; iibb12 = ing12 * iibbTasa / 100; iibbBase = 'tasa'; }
  }

  /* ── comisiones de cobro y resultado neto real ── */
  const comisEfectiva = datos.pctDigital / 100 * datos.comisionPct;     // % de la facturación total
  const comis12 = ing12 * comisEfectiva / 100;
  const neto12 = ing12 - gas12 - fijos12 - cuota12 - iibb12 - comis12;
  const netoMes = neto12 / n;
  const margen = _asDiv(neto12, ing12) * (ing12 > 0 ? 1 : 0);
  const cargaTrib12 = cuota12 + iibb12;
  const gp = Number(datos.gastosPersonales) || 0;

  /* ── proyección de la ventana móvil ── */
  const corte = asesorCorte(c);
  const jc = corte.jc;
  /* el mes en curso (índice 11) todavía no cerró: en la proyección cuenta lo facturado o el ritmo, lo que sea mayor
     (antes contaba como $0 y el acumulado al corte quedaba corto, distinto de la tarjeta "Próxima recategorización") */
  const proy = (ritmo, j) => j === 0 ? ings.reduce((a, b) => a + b, 0)
    : ings.slice(j, 11).reduce((a, b) => a + b, 0) + Math.max(ings[11] || 0, ritmo) + ritmo * j;
  const N = Math.max(6, jc);
  const filas = [];
  for (let j = 0; j <= N; j++) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() + j, 1);
    filas.push({ j, label: j === 0 ? 'Hoy' : 'Cierre ' + _asMesLabel(d), base: proy(rit6, j), reciente: proy(rit3, j), esCorte: j === jc });
  }
  const ingCorte = filas[jc].base, ingCorteRec = filas[jc].reciente;
  const sRestante = ings.slice(jc).reduce((a, b) => a + b, 0);        // meses reales que siguen dentro de la ventana en el corte
  /* en el corte, ARCA compara contra los topes ya actualizados por inflación (misma proyección que la
     tarjeta "Próxima recategorización"); si el corte no es la próxima recategorización, se usan los de hoy */
  const RP = recatProxima();
  const factorCorte = corte.evalLabel === _asMesLabel(new Date(RP.mesesFact[11] + '-01T00:00:00')) ? recatInflacion(RP.mesesInfl).factor : 1;
  /* promedio mensual máximo hasta el corte sin pasar el tope: si el corte es la próxima recategorización,
     se usa exactamente el mismo cálculo que la tarjeta (período de ARCA y topes proyectados) */
  const permitidoMes = factorCorte !== 1 ? recatProyectar(c).puedeMes : (jc > 0 ? (topeAct[1] - sRestante) / jc : null);

  const pctAct = _asPct(ing12, topeAct[1]);
  const pctK = _asPct(ing12, K[1]);
  const corr = asesorCategoriaPara(c, ing12);
  const catCorte = asesorCategoriaPara(c, ingCorte, factorCorte);
  const catCorteRec = asesorCategoriaPara(c, ingCorteRec, factorCorte);
  const catPorIngresos = TOPES_MONOTRIBUTO.find(t => ing12 <= t[1]);
  const limiteCG = K[1] * (esBienes ? 0.8 : 0.4);
  const costosCG = gas12 + fijos12;
  const pctCG = _asPct(costosCG, limiteCG);
  /* Pasarse del tope de facturación a mitad de semestre no obliga a nada: eso se define en la próxima
     recategorización (seVaASaltar). "Ya corresponde" solo por superficie, energía o alquileres. */
  const corrFisico = asesorCategoriaPara(c, 0);
  const yaCorresponde = !!(corrFisico.cat && idxDe(corrFisico) > idxCat);
  const seVaASaltar = !!(catCorte.cat && idxDe(catCorte) > idxCat);

  /* ════════ 1) ESTADO Y PROYECCIÓN DE CATEGORÍA ════════ */
  if (ing12 <= 0) {
    add(1, 'info', 'Sin facturación cargada en los últimos 12 meses',
      'Cargá los ingresos mensuales en "Ingresos y Gastos" para activar la proyección de categoría y el análisis de rentabilidad.', { accion: irA('Ir a Ingresos y Gastos', 'tab-ingresos') });
  } else {
    if (ing12 > K[1]) {
      add(1, 'critico', 'Facturación por encima del tope máximo del régimen',
        `Los últimos 12 meses suman ${$m(ing12)}: ${$m(ing12 - K[1])} más que el límite de la categoría K (${$m(K[1])}). Corresponde evaluar la exclusión del Monotributo y el pase al Régimen General (IVA y Ganancias); la exclusión rige desde el momento en que se supera el límite. Consultá de inmediato con el contador.`);
    } else if (pctK >= 85) {
      add(1, 'critico', `Muy cerca del tope máximo del régimen (${pctK}% de la categoría K)`,
        `Margen antes de la exclusión: ${$m(K[1] - ing12)}. Superar ese límite implica salir del Monotributo hacia el Régimen General.`);
    } else if (ingCorte > K[1]) {
      add(1, 'critico', 'Riesgo de exclusión antes del próximo corte',
        `Con el ritmo típico (${$m(rit6)} por mes) el acumulado llegaría a ${$m(ingCorte)} al cierre de ${corte.evalLabel}, por encima del tope de la categoría K (${$m(K[1])}).`);
    } else if (ingCorteRec > K[1]) {
      add(1, 'alerta', 'Riesgo de exclusión si se mantiene el ritmo de los últimos 3 meses',
        `Sostener ${$m(rit3)} por mes llevaría el acumulado a ${$m(ingCorteRec)} al cierre de ${corte.evalLabel}, por encima del tope de la categoría K (${$m(K[1])}).`);
    }

    if (corr.cat === null && ing12 <= K[1]) {
      add(1, 'critico', 'Superficie, energía o alquileres superan el máximo del régimen',
        'Alguno de los parámetros físicos o de alquileres supera el límite de la categoría K, lo que es causal de exclusión. Revisalo en la pestaña Recategorización.', { accion: irA('Ir a Recategorización', 'tab-recateg') });
    } else if (yaCorresponde) {
      const dif = cuotaDe(corrFisico.cat) - cuotaVig;
      add(1, 'critico', `Por superficie, energía o alquileres corresponde la categoría ${corrFisico.cat} (figura en ${cat})`,
        `Los parámetros físicos o los alquileres superan el tope de la categoría actual. Recategorizarse implica pagar ${$m(Math.abs(dif))} ${dif >= 0 ? 'más' : 'menos'} por mes (${$m(cuotaDe(corrFisico.cat))} vs. ${$m(cuotaVig)}). Si no se hace en la ventana de recategorización, ARCA puede hacerlo de oficio.`,
        { accion: irA('Ir a Recategorización', 'tab-recateg') });
    } else if (ing12 <= K[1]) {
      const margenAbs = topeAct[1] - ing12;
      if (pctAct > 100) add(1, seVaASaltar ? 'critico' : 'alerta', `Los últimos 12 meses superan el tope vigente de la categoría ${cat} (${pctAct}%)`,
        `A mitad de semestre no obliga a nada: la categoría se define en la próxima recategorización, con lo facturado en el período que evalúa ARCA y los topes actualizados por inflación.${seVaASaltar ? ` Según la proyección, al cierre de ${corte.evalLabel} le correspondería la categoría ${catCorte.cat}.` : ''}`, { accion: irA('Ver la proyección', 'tab-recateg') });
      else if (pctAct >= 85) add(1, 'critico', `${pctAct}% del tope de la categoría ${cat}`,
        `Quedan ${$m(margenAbs)} de margen. Un mes fuerte alcanza para pasar de categoría.`, { accion: irA('Simular en Recategorización', 'tab-recateg') });
      else if (pctAct >= 60) add(1, 'alerta', `${pctAct}% del tope de la categoría ${cat}`,
        `Quedan ${$m(margenAbs)} de margen. Conviene monitorear mes a mes de cara al próximo corte.`);
      else add(1, 'ok', `Dentro de la categoría ${cat} (${pctAct}% del tope)`, `Margen restante: ${$m(margenAbs)}.`);

      if (seVaASaltar) {
        const dif = cuotaDe(catCorte.cat) - cuotaVig;
        const cruce = filas.find(f => f.j >= 1 && f.base > topeAct[1]);
        add(1, 'alerta', `Se perfila un salto a la categoría ${catCorte.cat} en el corte de ${corte.evalLabel}`,
          `Con el ritmo típico (${$m(rit6)} por mes) el acumulado llegaría a ${$m(ingCorte)}${cruce ? ` y superaría el tope de ${cat} hacia ${cruce.label.replace('Cierre ', '')}` : ''}. El cambio costaría ${$m(Math.abs(dif))} ${dif >= 0 ? 'más' : 'menos'} por mes (${$m(cuotaDe(catCorte.cat))} vs. ${$m(cuotaVig)}). Es mejor prever ese gasto desde ahora.`);
      } else if (catCorteRec.cat && idxDe(catCorteRec) > idxCat) {
        /* se nombran los meses del promedio y cuántos faltan (incluye el mes en curso), para que no se confundan */
        const mesesRit = idxCompl.slice(-3).map(i => _MESES_LARGOS[+p12[i].key.slice(5) - 1]);
        const listaRit = mesesRit.length > 1 ? mesesRit.slice(0, -1).join(', ') + ' y ' + mesesRit[mesesRit.length - 1] : mesesRit[0];
        add(1, 'alerta', 'Si se sostiene el ritmo reciente, cambiaría de categoría', jc > 0
          ? `Promedio de ${listaRit}: ${$m(rit3)} por mes. Si se mantiene en los ${jc + 1} meses que faltan hasta el cierre de ${corte.evalLabel}, el acumulado sería ${$m(ingCorteRec)}, que corresponde a la categoría ${catCorteRec.cat}.`
          : `Con ${$m(rit3)} por mes, el acumulado al cierre de ${corte.evalLabel} sería ${$m(ingCorteRec)}, que corresponde a la categoría ${catCorteRec.cat}.`);
      } else if (catCorte.cat && idxDe(catCorte) < idxCat && corr.cat && idxDe(corr) <= idxCat) {
        const ahorro = cuotaVig - cuotaDe(catCorte.cat);
        add(1, 'info', `Podría bajar a la categoría ${catCorte.cat} en la próxima recategorización`,
          `Con el ritmo típico el acumulado al corte sería ${$m(ingCorte)}, dentro del tope de ${catCorte.cat}. La cuota bajaría ${$m(ahorro)} por mes. Confirmalo con los parámetros físicos y alquileres antes de decidir.`);
      }
    }

    /* parámetros no monetarios cercanos al tope (los que ya lo superan salen en el bloque de arriba) */
    construirMetricas(c, kpis).slice(1).forEach(m => {
      const p = _asPct(m.valor, m.tope);
      if (p >= 85 && p < 100) add(1, 'alerta', `${m.label} al ${p}% del tope de la categoría ${cat}`,
        `Valor cargado: ${m.formato(m.valor)} de ${m.formato(m.tope)}. Superarlo obliga a recategorizar aunque la facturación esté controlada.`, { accion: { txt: 'Editar parámetros', js: 'abrirModalParametros()' } });
    });

    /* compras + gastos: causal de exclusión (40% servicios / 80% bienes del tope de la categoría K) */
    if (pctCG >= 100) add(1, 'critico', 'Compras y gastos en el límite que habilita la exclusión',
      `Las compras y gastos de 12 meses suman ${$m(costosCG)}, contra un límite de ${$m(limiteCG)} (${esBienes ? '80% en venta de bienes' : '40% en servicios'} del tope de la categoría K). Llegar a ese valor es causal de exclusión: revisá con el contador qué gastos corresponden a la actividad.`);
    else if (pctCG >= 70) add(1, 'alerta', `Compras y gastos al ${pctCG}% del límite de exclusión`,
      `Acumulan ${$m(costosCG)} de un límite de ${$m(limiteCG)} (${esBienes ? '80% en venta de bienes' : '40% en servicios'} del tope de la categoría K). Si se supera, el régimen simplificado deja de ser aplicable.`);

    /* pico atípico: un mes muy por encima de la mediana empuja el acumulado y luego sale de la ventana */
    const med = _asMediana(ings.slice(primero).filter(v => v > 0));
    let iPico = -1;
    ings.forEach((v, i) => { if (i >= primero && med > 0 && v > med * 2 && (iPico < 0 || v > ings[iPico])) iPico = i; });
    if (iPico >= 0) {
      const salida = new Date(hoy.getFullYear(), hoy.getMonth() + (iPico + 1), 1);
      add(1, 'info', `Pico atípico de facturación en ${p12[iPico].label}`,
        `${$m(ings[iPico])}, unas ${(Math.round(ings[iPico] / med * 10) / 10).toLocaleString('es-AR')} veces la mediana mensual (${$m(med)}). Mientras esté dentro de la ventana empuja el acumulado hacia el tope; sale de los 12 meses en ${_asMesLabel(salida)}. Si fue un proyecto único, no lo tomes como ritmo normal.`);
    }
    if (jovenPorFecha) add(1, 'info', `Actividad con menos de 12 meses (${n} considerados)`,
      `El acumulado y el promedio se calculan sobre ${n} mes(es). Para actividades recientes ARCA aplica reglas de anualización al recategorizar: revisalas en la ayuda oficial de recategorización.`);
  }

  /* ════════ 2) FLUJO DE CAJA Y RENTABILIDAD ════════ */
  if (ing12 > 0) {
    if (neto12 < 0) add(2, 'critico', 'La actividad no cubre sus costos y cargas',
      `En ${n} mes(es) los costos, la cuota y los impuestos (${$m(ing12 - neto12)}) superan la facturación (${$m(ing12)}): resultado neto real ${_asFirmado(neto12)}.`);
    else if (margen < ASESOR_UMBRAL.margenBajo) add(2, 'alerta', `Margen neto bajo: ${_asPct1(margen * 100)}`,
      `Del total facturado quedan ${$m(neto12)} (${$m(netoMes)} por mes) después de costos, cuota e Ingresos Brutos. Un margen menor al 15% deja poco espacio ante un mes flojo o un aumento de cuota.`);
    else add(2, 'ok', `Margen neto saludable: ${_asPct1(margen * 100)}`,
      `Quedan ${$m(netoMes)} por mes en promedio después de costos, cuota e Ingresos Brutos.`);

    const ratioCostos = _asDiv(gas12 + fijos12, ing12);
    if (ratioCostos >= ASESOR_UMBRAL.costosAltos) add(2, 'alerta', `Los gastos consumen el ${_asPct1(ratioCostos * 100)} de la facturación`,
      `Gastos declarados (${$m(gas12)}) más gastos fijos (${$m(fijos12)}). Revisá cuáles son los rubros más pesados: cada punto que se recorta mejora directamente el ingreso neto.`, { accion: irA('Ir a Gastos Fijos', 'tab-gastos-fijos') });

    if (datos.pctDigital > 0 && datos.comisionPct > 0) {
      if (comisEfectiva >= ASESOR_UMBRAL.comisionAlta) add(2, 'alerta', `Fuga en comisiones de cobro: ${_asPct1(comisEfectiva)} de la facturación`,
        `Se van ${$m(comis12)} por año en comisiones (${_asPct1(datos.comisionPct)} sobre el ${_asPct1(datos.pctDigital)} de los cobros que pasa por pasarelas). Cada $100 facturados dejan $${(100 - comisEfectiva).toLocaleString('es-AR', { maximumFractionDigits: 1 })} netos solo por este concepto.`,
        { accion: abrirDatos });
      else add(2, 'ok', `Comisiones de cobro controladas: ${_asPct1(comisEfectiva)} de la facturación`, `Equivalen a ${$m(comis12)} por año.`);
    }

    const mesesNeg = ings.filter((v, i) => i >= primero && v > 0 && (v - gass[i] - fijosMes) < 0).length;
    if (mesesNeg >= 2) add(2, 'alerta', `${mesesNeg} meses con resultado negativo`,
      'En esos meses los gastos y costos fijos superaron los ingresos (mismo criterio que la pestaña Resultados). Si se repite, hace falta un colchón para los meses flojos.', { accion: irA('Ir a Resultados', 'tab-resultados') });
    else if (mesesNeg === 1) add(2, 'info', '1 mes con resultado negativo', 'Un mes aislado en rojo no preocupa, pero conviene entender qué pasó (gasto único, factura pendiente de cobro).');

    if (iibbBase === 'sin') add(2, 'info', 'Ingreso neto sin descontar Ingresos Brutos',
      'No hay cálculos de Ingresos Brutos cargados, así que el ingreso neto real está sobrestimado si el cliente tributa ese impuesto.', { accion: irA('Ir a Ingresos Brutos', 'tab-iibb') });
    else add(2, 'info', 'Cómo se estimaron cuota e Ingresos Brutos',
      `Cuota: ${$m(cuotaMes)} por mes con el valor vigente de la categoría ${cat}. Ingresos Brutos: ${iibbBase === 'fija' ? 'cuota fija mensual del último cálculo cargado' : `alícuota efectiva de ${_asPct1(iibbTasa)} según los ${calcs.length} cálculo(s) cargado(s)`}. Son estimaciones: no reemplazan la liquidación oficial.`);
  }

  /* ════════ 3) OBLIGACIONES FISCALES Y COHERENCIA ════════ */
  const vencs = c.vencimientos || [];
  const pendientes = vencs.filter(v => !v.pagada && v.vencimiento);
  const dh = v => diasHasta(v.vencimiento);
  const vencidas = pendientes.filter(v => { const d = dh(v); return d !== null && d < 0; });
  const proximas = pendientes.filter(v => { const d = dh(v); return d !== null && d >= 0 && d <= 15; });
  const nombreV = v => `${esc(v.obligacion || 'Obligación')} ${esc(v.periodo || '')}`.trim();
  if (vencidas.length) {
    const total = vencidas.reduce((s, v) => s + (Number(v.importe) || 0), 0);
    const interes = vencidas.reduce((s, v) => s + (moraVencimiento(v)?.interes || 0), 0);
    const maxDias = vencidas.reduce((m, v) => Math.max(m, -dh(v)), 0);
    add(3, 'critico', `${vencidas.length} obligación(es) vencida(s) sin pagar: ${$m(total)}`,
      `${_asLista(vencidas.map(nombreV), 3)}. La más atrasada lleva ${maxDias} día(s); el interés resarcitorio estimado a hoy ronda ${$m(interes)} (tasa mensual ${TASA_RESARCITORIA_MENSUAL}%, orientativo). Regularizar cuanto antes evita que se acumule: la deuda sostenida puede derivar en la baja del régimen y afectar la cobertura de la obra social.`,
      { accion: irA('Ir a Deudas', 'tab-deudas') });
  }
  if (proximas.length) {
    const total = proximas.reduce((s, v) => s + (Number(v.importe) || 0), 0);
    add(3, 'alerta', `${proximas.length} vencimiento(s) en los próximos 15 días: ${$m(total)}`,
      `${_asLista(proximas.map(v => `${nombreV(v)} (${fFecha(v.vencimiento)})`), 3)}. Dejá el dinero reservado para no pagar intereses.`, { accion: irA('Ir a Deudas', 'tab-deudas') });
  }
  if (!vencs.length) add(3, 'info', 'No hay obligaciones cargadas en Deudas',
    'Cargá las cuotas del Monotributo y demás vencimientos para que el asesor pueda controlar atrasos.', { accion: irA('Ir a Deudas', 'tab-deudas') });
  else if (!vencidas.length && !proximas.length) add(3, 'ok', 'Sin obligaciones atrasadas ni próximas a vencer', 'Todo lo cargado en Deudas está pagado o vence en más de 15 días.');
  const tardias = vencs.filter(v => v.pagada && moraVencimiento(v));
  if (tardias.length) {
    const interes = tardias.reduce((s, v) => s + (moraVencimiento(v)?.interes || 0), 0);
    add(3, 'info', `${tardias.length} pago(s) fuera de término en el historial`, `Los intereses resarcitorios estimados por esos atrasos suman ${$m(interes)}. Un calendario de pago fijo evita repetirlos.`);
  }
  const cuotasDesact = pendientes.filter(v => v.tipo === 'cuota' && Number(v.importe) > 0 && cuotaVig > 0 && Math.abs(Number(v.importe) - cuotaVig) / cuotaVig > 0.02);
  if (cuotasDesact.length) add(3, 'info', `Cuota cargada distinta de la vigente en la categoría ${cat}`,
    `Hay ${cuotasDesact.length} cuota(s) pendiente(s) con un importe distinto de ${$m(cuotaVig)} (el valor de la escala cargada en la app para ${esBienes ? 'venta de bienes' : 'servicios'}). Si el importe es de una escala anterior, actualizalo antes de pagar.`, { accion: irA('Ir a Deudas', 'tab-deudas') });

  const cc = c.cuentaCorrienteMono;
  if (cc && (cc.cuota1?.vencimiento || cc.cuota2?.vencimiento)) {
    const qs = [['1ª', cc.cuota1], ['2ª', cc.cuota2]].filter(([, q]) => q && q.vencimiento && !q.pagada);
    const qVenc = qs.filter(([, q]) => { const d = dh(q); return d !== null && d < 0; });
    const qProx = qs.filter(([, q]) => { const d = dh(q); return d !== null && d >= 0 && d <= 15; });
    if (qVenc.length) add(3, 'critico', `Credencial de pago: ${qVenc.length} cuota(s) vencida(s)`,
      `${qVenc.map(([l, q]) => `La ${l} cuota (${$m(q.importe)}) venció el ${fFecha(q.vencimiento)}`).join('; ')}.`, { accion: irA('Ir a Cuota Monotributo', 'tab-cc-mono') });
    else if (qProx.length) add(3, 'alerta', `Credencial de pago: ${qProx.length} cuota(s) por vencer`,
      `${qProx.map(([l, q]) => `La ${l} cuota (${$m(q.importe)}) vence el ${fFecha(q.vencimiento)}`).join('; ')}.`, { accion: irA('Ir a Cuota Monotributo', 'tab-cc-mono') });
    else add(3, 'ok', 'Credencial de pago del Monotributo al día', 'Las cuotas de la credencial cargada están pagadas o vencen en más de 15 días.');
  }

  /* Ingresos Brutos: cálculos, coherencia con lo facturado y vencimientos asociados */
  const cerrados = [8, 9, 10].filter(i => i >= primero);   // últimos 3 meses cerrados
  const faltanIIBB = cerrados.filter(i => ings[i] > 0 && !calcs.some(x => x.periodo === p12[i].key));
  if (ing12 > 0) {
    if (!calcs.length) add(3, 'info', 'Sin cálculos de Ingresos Brutos cargados',
      'Si el cliente tributa Ingresos Brutos (Local, Convenio Multilateral o Simplificado), cargá los cálculos mensuales para controlar el impuesto provincial. Si está exento o no inscripto, verificalo en su constancia.', { accion: irA('Ir a Ingresos Brutos', 'tab-iibb') });
    else if (faltanIIBB.length) add(3, 'alerta', `Ingresos Brutos sin calcular: ${_asLista(faltanIIBB.map(i => p12[i].label), 3)}`,
      'Hay facturación cargada en esos meses pero ningún cálculo de IIBB. Calculalo para no perder de vista el vencimiento provincial.', { accion: irA('Ir a Ingresos Brutos', 'tab-iibb') });
    else add(3, 'ok', 'Ingresos Brutos calculados en los últimos meses cerrados', 'Hay un cálculo cargado por cada mes con facturación.');
  }
  const calcsVentana = calcs.filter(x => p12.some(p => p.key === x.periodo));
  const incoh = calcsVentana.filter(x => {
    const real = Number(getDatosMes(c, x.periodo).ingresos) || 0, usada = Number(x.facturacion) || 0;
    return (real || usada) && Math.abs(real - usada) > Math.max(1000, real * 0.05);
  });
  if (incoh.length) add(3, 'alerta', `Ingresos Brutos y facturación no coinciden en ${incoh.length} período(s)`,
    `${_asLista(incoh.map(x => `${esc(_asPeriodoLabel(x.periodo))}: el cálculo usó ${$m(x.facturacion)} y en Ingresos y Gastos figura ${$m(getDatosMes(c, x.periodo).ingresos)}`), 3)}. Unificá los montos: la base imponible tiene que ser coherente con lo facturado.`, { accion: irA('Ir a Ingresos Brutos', 'tab-iibb') });
  else if (calcsVentana.length) add(3, 'ok', 'Los cálculos de Ingresos Brutos coinciden con la facturación cargada', 'No hay diferencias mayores al 5% entre ambos.');
  const esIIBB = v => /ingresos\s*brutos|iibb|arba|agip/.test(sinAcentos(v.obligacion));
  const sinVencIIBB = calcs.filter(x => cerrados.some(i => p12[i].key === x.periodo) && Number(x.monto) > 0 && !vencs.some(v => esIIBB(v) && v.periodo === x.periodo));
  if (sinVencIIBB.length) add(3, 'info', `${sinVencIIBB.length} cálculo(s) de Ingresos Brutos sin vencimiento cargado`,
    `${_asLista(sinVencIIBB.map(x => `${esc(_asPeriodoLabel(x.periodo))} (${$m(x.monto)})`), 3)}. Agregá el vencimiento en Deudas para que el asesor y la campana lo controlen.`, { accion: irA('Ir a Deudas', 'tab-deudas') });

  /* Conciliación con lo que detecta ARCA */
  const arca = c.gastosARCA || [];
  if (arca.length) {
    let sig = 0, menor = 0, sinContraste = 0, difAbs = 0, terceros = 0;
    arca.forEach(g => {
      const propio = Number(g.importePropio) || 0, ar = Number(g.importeARCA) || 0;
      if (ar > 0) { const pct = Math.abs(propio - ar) / ar * 100; if (pct > 20) { sig++; difAbs += Math.abs(propio - ar); } else if (pct > 5) menor++; }
      else if (propio > 0) sinContraste++;
      if (g.aNombre === false && g.imputar !== false) terceros++;
    });
    if (sig) add(3, 'alerta', `Diferencias significativas con ARCA en ${sig} registro(s)`,
      `La diferencia acumulada entre lo propio y lo detectado por ARCA es ${$m(difAbs)}. Puede indicar comprobantes sin cargar o datos mal imputados: conciliá contra ARCA antes de recategorizar.`, { accion: irA('Ir a ARCA', 'tab-gastos-arca') });
    else if (menor || sinContraste) add(3, 'info', 'Diferencias menores en la conciliación con ARCA',
      `${menor ? `${menor} registro(s) con diferencias de entre 5% y 20%. ` : ''}${sinContraste ? `${sinContraste} registro(s) sin importe de ARCA para contrastar.` : ''}`.trim(), { accion: irA('Ir a ARCA', 'tab-gastos-arca') });
    else add(3, 'ok', 'Gastos propios conciliados con lo que detecta ARCA', 'Las diferencias están dentro del 5%.');
    if (terceros) add(3, 'info', `${terceros} comprobante(s) a nombre de terceros imputado(s) a la actividad`,
      'Verificá que correspondan realmente a la actividad del cliente: ARCA cruza los comprobantes con el CUIT del titular.', { accion: irA('Ir a ARCA', 'tab-gastos-arca') });
  }

  /* Fecha de recategorización */
  const dRec = diasHasta(par.proximaRecategorizacion);
  if (corte.sinFecha) add(3, 'info', 'Sin fecha de próxima recategorización cargada',
    `Se estimó el ${fFecha(corte.iso)} (ARCA revisa en enero y julio, con efecto desde febrero y agosto). Cargala en los parámetros para que la app avise a tiempo.`, { accion: { txt: 'Editar parámetros', js: 'abrirModalParametros()' } });
  else if (corte.vencida) add(3, 'alerta', `La fecha de recategorización cargada ya pasó (${fFecha(par.proximaRecategorizacion)})`,
    `Actualizala para que las proyecciones usen el próximo corte (estimado: ${fFecha(corte.iso)}). Si ya se recategorizó, guardá también la nueva categoría.`, { accion: { txt: 'Editar parámetros', js: 'abrirModalParametros()' } });
  else if (dRec !== null && dRec <= 30) add(3, 'alerta', `Recategorización en ${dRec} día(s) (${fFecha(par.proximaRecategorizacion)})`,
    'Revisá facturación, superficie, energía y alquileres de los últimos 12 meses antes de que cierre la ventana.', { accion: irA('Ir a Recategorización', 'tab-recateg') });
  else if (dRec !== null) add(3, 'ok', `Próxima recategorización: ${fFecha(par.proximaRecategorizacion)} (en ${dRec} días)`, 'Todavía hay tiempo para ordenar los datos.');

  /* Datos al día */
  const faltantes = [8, 9, 10].filter(i => i >= primero && !cargado[i]);
  if (faltantes.length) add(3, 'alerta', `Faltan cargar ingresos y gastos de ${_asLista(faltantes.map(i => p12[i].label), 3)}`,
    'Sin esos meses el acumulado de 12 meses y la proyección quedan subestimados y el semáforo puede mostrar más margen del real.', { accion: irA('Ir a Ingresos y Gastos', 'tab-ingresos') });
  else if (primero <= 10) add(3, 'ok', 'Ingresos y gastos cargados al día', 'Están cargados los últimos meses cerrados.');

  /* Cruce con acreditaciones bancarias (dato complementario) */
  const acred = Number(datos.acreditaciones12m) || 0;
  if (acred > 0) {
    if (acred > K[1]) add(3, 'critico', 'Acreditaciones por encima del tope máximo del régimen',
      `Los movimientos informados (${$m(acred)}) superan el límite de la categoría K. Los depósitos incompatibles con lo declarado son causal de exclusión. Verificá que no incluyan transferencias entre cuentas propias u otros conceptos ajenos a la actividad.`, { accion: abrirDatos });
    else if (acred > topeAct[1]) add(3, 'alerta', `Acreditaciones por encima del tope de la categoría ${cat}`,
      `${$m(acred)} acreditados contra un tope de ${$m(topeAct[1])}. ARCA puede recategorizar de oficio si detecta movimientos que superan el tope declarado: separá los ingresos ajenos a la actividad y documentalos.`, { accion: abrirDatos });
    else if (ing12 > 0 && acred > ing12 * 1.15) add(3, 'alerta', 'Las acreditaciones superan lo facturado',
      `${$m(acred)} acreditados contra ${$m(ing12)} facturados (${_asPct1((acred / ing12 - 1) * 100)} más). Puede haber ventas sin facturar o ingresos de otro origen: aclaralo antes de que ARCA lo cruce.`, { accion: abrirDatos });
    else add(3, 'ok', 'Acreditaciones coherentes con la facturación', `${$m(acred)} acreditados frente a ${$m(ing12)} facturados.`);
  } else if (cargoDatos) add(3, 'info', 'Sin dato de acreditaciones bancarias',
    'ARCA cruza los depósitos con lo facturado. Cargá el total acreditado en 12 meses para controlar esa coherencia.', { accion: abrirDatos });
  if (datos.retenciones) add(3, 'info', 'Retenciones o percepciones en cuentas de cobro',
    'Pedí el detalle de lo retenido y consultá con el contador cómo computarlo como pago a cuenta. Si no se aprovecha, se está pagando de más.');

  /* ════════ 4) OPTIMIZACIÓN Y PREVISIÓN ════════ */
  const cercaCambio = pctAct >= 85 || yaCorresponde || seVaASaltar;
  const colchonPct = ASESOR_UMBRAL.colchonBase + ((irregular || cercaCambio) ? ASESOR_UMBRAL.colchonExtra : 0);
  const iibbMes = _asDiv(iibb12, n);
  const colchonMes = promedio * colchonPct / 100;
  const apartarMes = cuotaMes + iibbMes + colchonMes;
  const apartarPct = _asDiv(apartarMes, promedio) * 100;
  const gastoBase = fijosMes + cuotaMes + gp;                       // egreso mensual que no se puede evitar
  const mesesObj = irregular ? 6 : 3;
  const objetivoFondo = gastoBase * mesesObj;
  const fondo = Number(datos.fondoEmergencia) || 0;
  const cobertura = _asDiv(fondo, gastoBase);
  const capacidad = netoMes - gp;
  const catSalto = seVaASaltar ? catCorte.cat : (yaCorresponde ? corr.cat : null);
  const extraSalto = catSalto ? Math.max(0, cuotaDe(catSalto) - cuotaVig) : 0;

  if (ing12 > 0) {
    if (cargoDatos && gastoBase > 0) {
      if (fondo <= 0) add(4, 'alerta', 'Sin fondo de emergencia declarado',
        `El objetivo razonable es ${$m(objetivoFondo)}: ${mesesObj} meses de gastos que no se pueden evitar (${$m(gastoBase)} por mes, entre gastos fijos, cuota${gp > 0 ? ' y gastos personales' : ''}). ${irregular ? 'Se toman 6 meses porque la facturación es irregular.' : ''}`.trim(), { accion: abrirDatos });
      else if (cobertura < 1) add(4, 'alerta', 'El fondo de emergencia cubre menos de un mes',
        `${$m(fondo)} alcanzan para ${(Math.round(cobertura * 10) / 10).toLocaleString('es-AR')} mes(es) de gastos que no se pueden evitar. El objetivo es ${$m(objetivoFondo)} (${mesesObj} meses).`, { accion: abrirDatos });
      else if (cobertura < mesesObj) add(4, 'info', `Fondo de emergencia: cubre ${(Math.round(cobertura * 10) / 10).toLocaleString('es-AR')} de ${mesesObj} meses`,
        `Faltan ${$m(objetivoFondo - fondo)} para llegar al objetivo. ${irregular ? 'Se toman 6 meses porque la facturación es irregular.' : ''}`.trim());
      else add(4, 'ok', `Fondo de emergencia completo: cubre ${(Math.round(cobertura * 10) / 10).toLocaleString('es-AR')} meses`, `Supera el objetivo de ${mesesObj} meses (${$m(objetivoFondo)}).`);
    }
    if (cargoDatos) {
      if (gp > 0 && capacidad < 0) add(4, 'critico', 'Los gastos personales superan lo que deja la actividad',
        `El ingreso neto real ronda ${$m(netoMes)} por mes contra ${$m(gp)} de gastos personales: faltan ${$m(-capacidad)} por mes, que se financian con ahorros o deuda. Conviene ajustar gastos o ingresos.`, { accion: abrirDatos });
      else if (gp > 0) {
        if (datos.ahorroMensual > capacidad * 1.05 + 1000) add(4, 'info', 'El ahorro declarado supera la capacidad calculada',
          `Declaró ahorrar ${$m(datos.ahorroMensual)} por mes, pero la actividad deja ${$m(capacidad)} después de gastos personales. Puede haber otros ingresos o gastos sin cargar.`, { accion: abrirDatos });
        else add(4, 'ok', `Capacidad de ahorro estimada: ${$m(capacidad)} por mes`, `Es el ${_asPct1(_asDiv(capacidad, netoMes) * 100)} del ingreso neto real después de gastos personales.`);
      } else add(4, 'info', 'Sin gastos personales cargados',
        'Sin ese dato no se puede calcular cuánto queda realmente para ahorrar ni dimensionar bien el fondo de emergencia.', { accion: abrirDatos });
    }
    if (extraSalto > 0) add(4, 'info', `Prever ${$m(extraSalto)} más por mes por el cambio a la categoría ${catSalto}`,
      `Son ${$m(extraSalto * 12)} por año. Si empezás a apartar esa diferencia ahora, el cambio de categoría no golpea la caja.`);
  }

  /* acciones prácticas (reglas simples, ordenadas por prioridad) */
  const acciones = [];
  const acc = (icono, titulo, detalle) => acciones.push({ icono, titulo, detalle });
  if (ing12 > K[1] || pctK >= 85 || ingCorte > K[1]) acc('ti-building-bank', 'Planificar el pase al Régimen General',
    'Con la facturación tan cerca del tope máximo, conviene proyectar con el contador el costo de estar en IVA y Ganancias (más autónomos y contabilidad) para decidir el momento, en vez de que el cambio llegue por exclusión.');
  else if (yaCorresponde || seVaASaltar || pctAct >= 85) acc('ti-refresh-alert', 'Anticipar la recategorización',
    `Antes del corte (${fFecha(corte.iso)}) simulá el cambio en Recategorización${extraSalto > 0 ? `: la cuota subiría ${$m(extraSalto)} por mes` : ''}. Compará con el contador si conviene la categoría siguiente. No dejes de emitir comprobantes ni cambies fechas de factura para "entrar" en una categoría: las operaciones sin facturar y los depósitos incompatibles son causales de exclusión.`);
  if (ing12 > 0 && comisEfectiva >= ASESOR_UMBRAL.comisionAlta) acc('ti-credit-card-off', 'Reducir el costo de cobro',
    `Se pierden ${$m(comis12)} por año en comisiones. Priorizá transferencias o QR con menor costo, negociá la tarifa de la pasarela y evaluá cobrar las cuotas con recargo en vez de absorberlas.`);
  if (ing12 > 0 && (margen < ASESOR_UMBRAL.margenBajo || _asDiv(gas12 + fijos12, ing12) >= ASESOR_UMBRAL.costosAltos)) acc('ti-scissors', 'Revisar costos y precios',
    'Los gastos se comen buena parte de lo facturado. Identificá los tres rubros más pesados y actualizá los precios con la inflación: los topes del Monotributo se ajustan dos veces por año, y los precios también deberían acompañar.');
  if (ing12 > 0 && promedio > 0) acc('ti-pig-money', 'Separar el dinero de impuestos',
    `Transferí a una cuenta aparte ${_asPct1(apartarPct)} de lo que se factura (≈ ${$m(apartarMes)} por mes) apenas cobrás. Así la cuota, Ingresos Brutos y los imprevistos no compiten con el gasto diario.`);
  if (faltantes.length || vencidas.length) acc('ti-calendar-check', 'Cerrar cada mes en la app',
    'Cargá ingresos, gastos y pagos dentro de los primeros días del mes siguiente. Con datos al día, el semáforo, la proyección y este diagnóstico son confiables.');
  acc('ti-receipt-2', 'Ordenar la facturación',
    'Emití la factura electrónica en el momento del cobro o la entrega. Al facturar a consumidores finales, ARCA exige identificar al comprador por encima de un importe (verificá el umbral vigente en arca.gob.ar). Con clientes empresas, pedí siempre constancia de cualquier retención o percepción para computarla.');
  if (cargoDatos && gastoBase > 0 && fondo < objetivoFondo) {
    const brecha = objetivoFondo - fondo;
    acc('ti-shield-plus', 'Armar el fondo de emergencia', `Faltan ${$m(brecha)}. Apartando ${$m(brecha / 12)} por mes se completa en un año.`);
  }

  hall.sort((a, b) => ASESOR_NIVEL[a.nivel].orden - ASESOR_NIVEL[b.nivel].orden);
  const estado = hall.some(h => h.nivel === 'critico') ? 'critico' : hall.some(h => h.nivel === 'alerta') ? 'alerta' : 'ok';

  return {
    hall, estado, sinDatos: ing12 <= 0, acciones, cargoDatos, datos, corte, filas, jc,
    cat, topeAct, K, esBienes, idxCat, corr, corrFisico, catCorte, cuotaDe, cuotaVig, idxDe, vencidas, proximas,
    n, primero, ing12, gas12, promedio, rit6, rit3, cv, irregular, permitidoMes, ingCorte,
    pctAct, pctK, pctCG, costosCG, limiteCG,
    fijosMes, fijos12, cuotaMes, cuota12, iibb12, iibbBase, iibbTasa, comis12, comisEfectiva,
    neto12, netoMes, margen, cargaTrib12, gp,
    colchonPct, colchonMes, iibbMes, apartarMes, apartarPct, gastoBase, mesesObj, objetivoFondo, fondo, cobertura, capacidad,
  };
}

/* ══════════════════════════ RENDER ══════════════════════════ */
function asesorIr(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function asesorToggleInforme() {
  const el = document.getElementById('asesor-informe');
  const btn = document.getElementById('asesor-informe-btn');
  if (!el) return;
  el.classList.toggle('asesor-informe-oculto');
  const oculto = el.classList.contains('asesor-informe-oculto');
  if (btn) btn.innerHTML = `<i class="ti ti-report-analytics"></i> ${oculto ? 'Ver' : 'Ocultar'} el informe técnico completo`;
  if (!oculto) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function _asPill(nivel) {
  const N = ASESOR_NIVEL[nivel];
  return `<span class="badge ${N.badge}"><span class="dot ${N.dot}"></span> ${N.etiqueta}</span>`;
}
function _asNivelSeccion(A, s) {
  const l = A.hall.filter(h => h.seccion === s);
  return l.some(h => h.nivel === 'critico') ? 'critico' : l.some(h => h.nivel === 'alerta') ? 'alerta' : 'ok';
}
function _asHallazgoHTML(h) {
  const N = ASESOR_NIVEL[h.nivel];
  const accion = h.accion ? `<button type="button" class="link-edit" onclick="${h.accion.js}">${h.accion.txt} →</button>` : '';
  return `<div class="alert ${N.alerta}"><i class="ti ${N.icono}"></i><div><strong>${h.titulo}</strong>${h.detalle ? `<span class="asesor-detalle">${h.detalle}</span>` : ''}${accion}</div></div>`;
}
function _asSeccionHead(A, s, extra) {
  const S = ASESOR_SECCIONES[s];
  const pill = A.sinDatos && s !== 3 ? '<span class="badge badge-neutral">Sin datos</span>' : _asPill(_asNivelSeccion(A, s));
  return `<div class="card-title"><i class="ti ${S.icono}"></i><span class="asesor-num">${S.num}</span> ${S.titulo}${extra || ''}<span class="asesor-sec-estado">${pill}</span></div>`;
}
function _asHallazgosSeccion(A, s, sinMargen) {
  const l = A.hall.filter(h => h.seccion === s);
  return l.length ? `<div class="asesor-hallazgos"${sinMargen ? ' style="margin-top:0"' : ''}>${l.map(_asHallazgoHTML).join('')}</div>` : '';
}
function _asProgreso(label, valorTxt, topeTxt, pct, tip) {
  const s = sem(pct);
  return `<div class="progress-group">
    <div class="progress-meta"><span class="progress-label">${label}${tip ? `<span class="info-tip" tabindex="0"><span class="tip-bubble">${tip}</span></span>` : ''}</span><span class="progress-pct" style="color:${s.color}">${pct}%</span></div>
    <div class="progress-track"><div class="progress-fill ${s.fill}" style="width:${Math.min(pct, 100)}%"></div></div>
    <div class="progress-detail">${valorTxt} de ${topeTxt} — ${semTag(s)}</div>
  </div>`;
}
function _asKpi(color, icono, label, valor, sub) {
  return `<div class="kpi"><div class="kpi-icon ${color}"><i class="ti ${icono}"></i></div><div class="kpi-label">${label}</div><div class="kpi-value">${valor}</div><div class="kpi-sub">${sub}</div></div>`;
}

function asesorResumenHTML(c, A) {
  const nombre = esc(c.ficha?.razonSocial || 'el cliente');
  if (A.sinDatos) {
    return `<div class="card asesor-wsp">
      <div class="asesor-wsp-bloque"><div class="asesor-wsp-titulo"><i class="ti ti-message-circle"></i> Todavía no tengo con qué armar el resumen</div>
      <div class="asesor-wsp-linea">No hay facturación cargada de ${nombre} en los últimos 12 meses. Cargá los ingresos del mes en "Ingresos y Gastos" y esto se arma solo.</div></div>
      <div class="asesor-wsp-acciones"><button type="button" class="btn btn-secondary btn-sm" onclick="activarTab('tab-ingresos')"><i class="ti ti-cash"></i> Ir a Ingresos y Gastos</button></div>
    </div>`;
  }
  const yaCorresponde = !!(A.corrFisico.cat && A.idxDe(A.corrFisico) > A.idxCat);
  const seVaASaltar = !!(A.catCorte.cat && A.idxDe(A.catCorte) > A.idxCat);
  const margenAbs = A.topeAct[1] - A.ing12;
  const cercaLimite = A.pctAct >= 85 || A.pctK >= 85 || yaCorresponde || seVaASaltar;

  /* 1) Semáforo / estado actual */
  const emoji = `<span class="aw-punto aw-${A.estado}" aria-hidden="true"></span>`;
  const frase = A.estado === 'critico' ? 'Ojo, hay algo urgente' : A.estado === 'alerta' ? 'Vas bien, pero hay un par de cosas para mirar' : 'Todo en orden';
  const totalVencidas = A.vencidas.reduce((s, v) => s + (Number(v.importe) || 0), 0);
  let cuotaTxt;
  if (A.vencidas.length) cuotaTxt = `Tenés ${A.vencidas.length === 1 ? 'un pago vencido' : A.vencidas.length + ' pagos vencidos'} sin regularizar por ${$m(totalVencidas)}.`;
  else if (A.proximas.length) cuotaTxt = `Con los pagos venís bien, pero se te acerca ${A.proximas.length === 1 ? 'un vencimiento' : 'más de un vencimiento'} en los próximos 15 días — dejá la plata separada.`;
  else cuotaTxt = 'Con la cuota estás al día, sin atrasos.';
  const semaforo = `<div class="asesor-wsp-bloque">
    <div class="asesor-wsp-titulo">${emoji} ${frase}</div>
    <div class="asesor-wsp-linea">Categoría ${A.cat} · facturaste ${$m(A.ing12)} en los últimos 12 meses → <strong>${A.pctAct}% del tope vigente</strong> (${$m(A.topeAct[1])}). ${cuotaTxt}</div>
  </div>`;

  /* 2) Diagnóstico financiero y fiscal */
  const difRitmo = A.promedio > 0 ? Math.round((A.rit3 - A.promedio) / A.promedio * 100) : 0;
  let tendenciaTxt;
  if (Math.abs(difRitmo) < 15) tendenciaTxt = `Venís facturando parejo, en línea con tu promedio de ${$m(A.promedio)} por mes.`;
  else if (difRitmo > 0) tendenciaTxt = `Este último tiempo facturaste ${difRitmo >= 40 ? 'bastante más' : 'algo más'} que tu promedio: unos ${$m(A.rit3)} por mes (tu promedio es ${$m(A.promedio)}).`;
  else tendenciaTxt = `Este último tiempo facturaste ${difRitmo <= -40 ? 'bastante menos' : 'algo menos'} que tu promedio: unos ${$m(A.rit3)} por mes (tu promedio es ${$m(A.promedio)}).`;
  const margenTxt = ` Después de gastos, costos fijos, cuota${A.iibbBase !== 'sin' ? ' e Ingresos Brutos' : ''}, te queda un margen de ${_asPct1(A.margen * 100)} (${$m(A.netoMes)} por mes).`;
  const diagnostico = `<div class="asesor-wsp-bloque">
    <div class="asesor-wsp-titulo"><i class="ti ti-chart-line"></i> Cómo venís</div>
    <div class="asesor-wsp-linea">${tendenciaTxt}${margenTxt}</div>
  </div>`;

  /* 3) Plan de acción concreto */
  const acciones = [];
  if (yaCorresponde) {
    const dif = A.cuotaDe(A.corrFisico.cat) - A.cuotaVig;
    acciones.push(`Por superficie, energía o alquileres ya te corresponde la categoría <strong>${A.corrFisico.cat}</strong> (hoy figurás en ${A.cat}). Vas a pagar ${$m(Math.abs(dif))} ${dif >= 0 ? 'más' : 'menos'} por mes (${$m(A.cuotaDe(A.corrFisico.cat))} en vez de ${$m(A.cuotaVig)}). Hacelo en la próxima ventana de recategorización para que no te la cambien de oficio.`);
  } else if (seVaASaltar) {
    const dif = A.cuotaDe(A.catCorte.cat) - A.cuotaVig;
    acciones.push(`Si seguís a este ritmo, en el corte de ${A.corte.evalLabel} pasarías a la categoría <strong>${A.catCorte.cat}</strong> (pagarías ${$m(Math.abs(dif))} ${dif >= 0 ? 'más' : 'menos'} por mes). Todavía no hace falta hacer nada, pero cuando se abra la recategorización, hacela vos apenas puedas.`);
  } else if (A.pctAct >= 85) {
    acciones.push(`Todavía podés facturar hasta <strong>${$m(margenAbs)}</strong> más sin pisar el techo de la categoría ${A.cat}.`);
  }
  if (cercaLimite) acciones.push('Ojo: nunca dejes de emitir factura ni cambies fechas para "no pasarte" de categoría — eso sí te puede traer un problema serio con ARCA. Facturá todo como corresponde.');
  if (!acciones.length && A.acciones.length) acciones.push(`${A.acciones[0].titulo}: ${A.acciones[0].detalle}`);
  if (!acciones.length) acciones.push('Seguí cargando los datos al día y te aviso apenas aparezca algo para resolver.');
  const plan = `<div class="asesor-wsp-bloque">
    <div class="asesor-wsp-titulo"><i class="ti ti-list-check"></i> Qué hacer ahora</div>
    <ul class="asesor-wsp-lista">${acciones.map(t => `<li>${t}</li>`).join('')}</ul>
  </div>`;

  const cta = !A.cargoDatos ? `<div class="asesor-wsp-acciones"><button type="button" class="btn btn-secondary btn-sm" onclick="abrirModalAsesor()"><i class="ti ti-adjustments"></i> Sumar más datos para afinar el diagnóstico</button></div>` : '';

  return `<div class="card asesor-wsp asesor-wsp-${A.estado}">
    <span class="eyebrow">Resumen rápido</span>
    ${semaforo}${diagnostico}${plan}${cta}
  </div>`;
}

function asesorHTML(c, A) {
  let html = asesorResumenHTML(c, A);
  html += `<div class="asesor-wsp-toggle-wrap"><button type="button" class="btn btn-secondary btn-sm" id="asesor-informe-btn" onclick="asesorToggleInforme()"><i class="ti ti-report-analytics"></i> Ver el informe técnico completo</button></div><div id="asesor-informe" class="asesor-informe-oculto">`;
  const N = ASESOR_NIVEL;
  const nCrit = A.hall.filter(h => h.nivel === 'critico').length;
  const nAl = A.hall.filter(h => h.nivel === 'alerta').length;
  const nOk = A.hall.filter(h => h.nivel === 'ok').length;
  const titulos = { critico: 'Requiere atención inmediata', alerta: 'Hay puntos para vigilar', ok: 'Todo en orden', info: 'Faltan datos para diagnosticar' };
  const estadoHero = A.sinDatos ? 'info' : A.estado;
  const nombre = esc(c.ficha?.razonSocial || 'el cliente');
  const prio = A.hall.filter(h => h.nivel === 'critico' || h.nivel === 'alerta');

  /* ── cabecera + alertas prioritarias ── */
  html += `<div class="card asesor-hero asesor-${estadoHero}">
    <div class="asesor-hero-top">
      <div>
        <span class="eyebrow">Diagnóstico automático</span>
        <h2>Asesor fiscal y financiero</h2>
        <p class="asesor-hero-sub">Análisis de ${nombre} con los datos cargados hasta hoy (${fFecha(_asISO(hoyMedianoche()))}). Categoría ${A.cat} · ${A.esBienes ? 'venta de bienes' : 'servicios'}.</p>
      </div>
      <span class="badge ${N[estadoHero].badge} asesor-estado"><span class="dot ${N[estadoHero].dot}"></span> ${titulos[estadoHero]}</span>
    </div>
    ${A.sinDatos ? '' : `<div class="asesor-conteo">
      <span class="badge ${nCrit ? 'badge-danger' : 'badge-neutral'}">${nCrit} crítica(s)</span>
      <span class="badge ${nAl ? 'badge-warning' : 'badge-neutral'}">${nAl} para vigilar</span>
      <span class="badge ${nOk ? 'badge-success' : 'badge-neutral'}">${nOk} en orden</span>
    </div>`}
    ${A.sinDatos ? `<div class="asesor-prioridad"><div class="alert alert-accent"><i class="ti ti-database-off"></i><div><strong>Todavía no hay facturación cargada en los últimos 12 meses.</strong><span class="asesor-detalle">Cargá los ingresos y gastos mensuales para que el asesor pueda proyectar la categoría, calcular la rentabilidad y armar el diagnóstico.</span><button type="button" class="link-edit" onclick="activarTab('tab-ingresos')">Ir a Ingresos y Gastos →</button></div></div></div>`
      : prio.length ? `<div class="asesor-prioridad">${prio.slice(0, 6).map(h => {
      const S = ASESOR_SECCIONES[h.seccion];
      return `<div class="alert ${N[h.nivel].alerta}" role="button" tabindex="0" onclick="asesorIr('${S.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();asesorIr('${S.id}')}"><i class="ti ${N[h.nivel].icono}"></i><div><strong>${h.titulo}</strong><span class="asesor-tag">${S.num} · ${S.corto}</span></div></div>`;
    }).join('')}</div>${prio.length > 6 ? `<div class="asesor-mas">y ${prio.length - 6} aviso(s) más en los bloques de abajo.</div>` : ''}`
      : `<div class="asesor-prioridad"><div class="alert alert-success"><i class="ti ti-circle-check"></i><div><strong>Sin alertas críticas ni avisos pendientes.</strong><span class="asesor-detalle">Igual conviene mirar las recomendaciones del bloque 04.</span></div></div></div>`}
    ${A.cargoDatos ? '' : `<div class="asesor-prioridad"><div class="alert alert-accent"><i class="ti ti-adjustments"></i><div><strong>Faltan datos complementarios.</strong><span class="asesor-detalle">Con los medios de cobro, gastos personales, fondo de emergencia y acreditaciones el asesor mide comisiones, capacidad de ahorro y coherencia con ARCA.</span></div></div></div>`}
    <div class="asesor-hero-acciones">
      <button type="button" class="btn btn-primary btn-sm" onclick="abrirModalAsesor()"><i class="ti ti-adjustments"></i> Datos complementarios</button>
    </div>
  </div>`;

  /* ═══ 01 · CATEGORÍA Y PROYECCIÓN ═══ */
  html += `<div class="card" id="asesor-s1">${_asSeccionHead(A, 1)}`;
  if (A.ing12 > 0) {
    const catCorteTxt = A.catCorte.cat ? `Categoría ${A.catCorte.cat}` : 'Fuera del régimen';
    const margenAbs = A.topeAct[1] - A.ing12;
    html += `<div class="kpi-grid">
      ${_asKpi('blue', 'ti-cash', 'Facturación 12 meses', $m(A.ing12), `${A.pctAct}% del tope de la categoría ${A.cat}`)}
      ${_asKpi('teal', 'ti-calendar-stats', 'Promedio mensual', $m(A.promedio), `Sobre ${A.n} mes(es) · ritmo típico ${$m(A.rit6)}`)}
      ${_asKpi(margenAbs >= 0 ? 'green' : 'red', 'ti-ruler-measure', margenAbs >= 0 ? 'Margen antes del tope' : 'Excedido sobre el tope', $m(Math.abs(margenAbs)), A.permitidoMes !== null && A.permitidoMes >= 0 ? `Hasta el corte: ≈ ${$m(A.permitidoMes)} por mes` : (A.permitidoMes !== null ? 'Ya no hay margen hasta el corte' : `Tope de ${A.cat}: ${$m(A.topeAct[1])}`))}
      ${_asKpi('purple', 'ti-timeline', `Proyección al corte`, $m(A.ingCorte), `${catCorteTxt} · cierre ${A.corte.evalLabel}`)}
    </div>`;
    html += _asProgreso(`Facturación vs. tope de la categoría ${A.cat}`, $m(A.ing12), $m(A.topeAct[1]), A.pctAct, 'Lo que ARCA compara para decidir si corresponde cambiar de categoría: la facturación de los últimos 12 meses.');
    html += _asProgreso('Facturación vs. tope máximo del régimen (categoría K)', $m(A.ing12), $m(A.K[1]), A.pctK, 'Si la facturación de 12 meses supera el tope de la categoría K, corresponde la exclusión del Monotributo. Rige tanto para servicios como para venta de bienes.');
    html += _asProgreso('Compras y gastos vs. límite de exclusión', $m(A.costosCG), $m(A.limiteCG), A.pctCG, `Se excluye del régimen si las compras y gastos de 12 meses llegan al ${A.esBienes ? '80% (venta de bienes)' : '40% (servicios)'} del tope de la categoría K. Se cuentan los gastos declarados más los gastos fijos activos.`);

    html += `<div class="asesor-subtitulo">Proyección de la ventana móvil de 12 meses</div>
      <div class="table-wrap"><table class="asesor-tabla">
        <thead><tr><th>Momento</th><th class="num">Ritmo típico</th><th class="num">% del tope ${A.cat}</th><th class="num">Si sigue el ritmo 3m</th><th>Estado</th></tr></thead>
        <tbody>${A.filas.map(f => {
          const pct = _asPct(f.base, A.topeAct[1]);
          let chip;
          if (f.base > A.K[1]) chip = '<span class="badge badge-danger">Fuera del régimen</span>';
          else if (f.base > A.topeAct[1]) chip = '<span class="badge badge-danger">Supera el tope</span>';
          else { const s = sem(pct); chip = `<span class="badge ${s.badge}">${semTag(s)}</span>`; }
          return `<tr class="${f.esCorte ? 'row-current' : ''}"><td>${f.label}${f.esCorte ? ' <span class="badge badge-accent" style="font-size:10px">Corte</span>' : ''}</td><td class="num">${$m(f.base)}</td><td class="num">${pct}%</td><td class="num">${$m(f.reciente)}</td><td>${chip}</td></tr>`;
        }).join('')}</tbody>
      </table></div>
      <div class="asesor-nota"><i class="ti ti-info-circle"></i>Cada fila muestra el acumulado de 12 meses al cierre de ese mes: se van descartando los meses más viejos y se suman meses proyectados. <strong>Ritmo típico</strong> = mediana de los últimos 6 meses cerrados (${$m(A.rit6)}), que no se distorsiona por un mes atípico. <strong>Ritmo 3m</strong> = promedio de los últimos 3 (${$m(A.rit3)}). ${A.corte.estimada ? `Corte estimado al ${fFecha(A.corte.iso)} (sin fecha cargada o vencida). ` : `Corte según la fecha cargada (${fFecha(A.corte.iso)}). `}El mes en curso cuenta con lo cargado hasta hoy.</div>`;
  }
  html += _asHallazgosSeccion(A, 1) + '</div>';

  /* ═══ 02 · FLUJO DE CAJA Y RENTABILIDAD ═══ */
  html += `<div class="card" id="asesor-s2">${_asSeccionHead(A, 2)}`;
  if (A.ing12 > 0) {
    const filas2 = [
      { l: 'Facturación', v: A.ing12, tipo: 'ing' },
      { l: 'Gastos declarados', v: -A.gas12 },
      { l: 'Gastos fijos activos', v: -A.fijos12 },
      { l: `Cuota de Monotributo (cat. ${A.cat})`, v: -A.cuota12 },
      { l: A.iibbBase === 'sin' ? 'Ingresos Brutos (sin cálculos cargados)' : 'Ingresos Brutos (estimado)', v: -A.iibb12 },
      { l: 'Comisiones de cobro', v: -A.comis12 },
    ];
    html += `<div class="kpi-grid">
      ${_asKpi(A.neto12 >= 0 ? 'green' : 'red', 'ti-wallet', 'Ingreso neto real (12 m)', _asFirmado(A.neto12), `${$m(A.netoMes)} por mes en promedio`)}
      ${_asKpi('teal', 'ti-percentage', 'Margen neto real', _asPct1(A.margen * 100), 'Después de costos, cuota e IIBB')}
      ${_asKpi('amber', 'ti-receipt-tax', 'Carga tributaria', $m(A.cargaTrib12), `Cuota + IIBB: ${_asPct1(_asDiv(A.cargaTrib12, A.ing12) * 100)} de la facturación`)}
    </div>
    <div class="table-wrap"><table class="asesor-tabla">
      <thead><tr><th>Concepto</th><th class="num">${A.n} mes(es)</th><th class="num">Por mes</th><th class="num">% de la facturación</th><th></th></tr></thead>
      <tbody>${filas2.map(f => {
        const pct = _asDiv(Math.abs(f.v), A.ing12) * 100;
        return `<tr><td>${f.l}</td><td class="num ${f.v < 0 ? 'neg' : ''}">${_asFirmado(f.v)}</td><td class="num">${_asFirmado(f.v / A.n)}</td><td class="num">${f.tipo === 'ing' ? '100%' : _asPct1(pct)}</td><td><div class="asesor-bar"><span class="${f.v < 0 ? 'neg' : 'pos'}" style="width:${Math.min(100, pct)}%"></span></div></td></tr>`;
      }).join('')}
        <tr class="asesor-total"><td>Ingreso neto real</td><td class="num ${A.neto12 < 0 ? 'neg' : 'pos'}">${_asFirmado(A.neto12)}</td><td class="num ${A.neto12 < 0 ? 'neg' : 'pos'}">${_asFirmado(A.netoMes)}</td><td class="num">${_asPct1(A.margen * 100)}</td><td><div class="asesor-bar"><span class="${A.neto12 < 0 ? 'neg' : 'pos'}" style="width:${Math.min(100, Math.abs(A.margen * 100))}%"></span></div></td></tr>
      </tbody>
    </table></div>
    <div class="asesor-nota"><i class="ti ti-info-circle"></i>Se toman los ${A.n} mes(es) de actividad dentro de la ventana. Igual que en Resultados, los "gastos declarados" y los "gastos fijos" se tratan como conceptos distintos. Si la cuota del Monotributo ya está cargada como gasto fijo, no se cuenta dos veces. Los gastos personales no se descuentan acá: se usan en el bloque 04.</div>`;
  }
  else html += '<div class="asesor-nota" style="margin-top:0"><i class="ti ti-info-circle"></i>El ingreso neto real y el margen se calculan apenas haya facturación cargada en los últimos 12 meses.</div>';
  html += _asHallazgosSeccion(A, 2) + '</div>';

  /* ═══ 03 · OBLIGACIONES ═══ */
  html += `<div class="card" id="asesor-s3">${_asSeccionHead(A, 3)}${_asHallazgosSeccion(A, 3, true)}</div>`;

  /* ═══ 04 · OPTIMIZACIÓN Y PREVISIÓN ═══ */
  html += `<div class="card" id="asesor-s4">${_asSeccionHead(A, 4)}`;
  if (A.ing12 > 0 && A.promedio > 0) {
    const fila = (t, sub, monto) => `<div class="asesor-reserva-fila"><span>${t}${sub ? `<small>${sub}</small>` : ''}</span><strong>${monto}</strong></div>`;
    const cobPct = A.gastoBase > 0 && A.objetivoFondo > 0 ? Math.min(100, Math.round(A.fondo / A.objetivoFondo * 100)) : 0;
    const cobFill = cobPct >= 100 ? 'fill-green' : cobPct >= 33 ? 'fill-amber' : 'fill-red';
    html += `<div class="asesor-dos-col">
      <div>
        <div class="asesor-subtitulo" style="margin-top:0">Cuánto apartar por mes para impuestos y contingencias</div>
        <div class="asesor-reserva">
          ${fila('Cuota de Monotributo', `${_asPct1(_asDiv(A.cuotaMes, A.promedio) * 100)} de la facturación media`, $m(A.cuotaMes))}
          ${fila('Ingresos Brutos', A.iibbBase === 'sin' ? 'sin cálculos cargados' : `${_asPct1(_asDiv(A.iibbMes, A.promedio) * 100)} de la facturación media`, $m(A.iibbMes))}
          ${fila(`Colchón de contingencias (${A.colchonPct}%)`, A.colchonPct > ASESOR_UMBRAL.colchonBase ? 'sube por facturación irregular o cambio de categoría cercano' : 'ajustes de cuota, atrasos, un mes flojo', $m(A.colchonMes))}
          <div class="asesor-reserva-fila asesor-reserva-total"><span>Apartar por mes<small>≈ $${(Math.round(A.apartarPct * 10) / 10).toLocaleString('es-AR')} de cada $100 facturados</small></span><strong>${$m(A.apartarMes)}</strong></div>
        </div>
        <div class="asesor-nota"><i class="ti ti-info-circle"></i>Las comisiones de las pasarelas no se suman: ya se descuentan antes de acreditar. La cuota es un monto fijo, por eso el porcentaje baja cuando se factura más.</div>
      </div>
      <div>
        <div class="asesor-subtitulo" style="margin-top:0">Fondo de emergencia</div>
        ${A.cargoDatos && A.gastoBase > 0 ? `<div class="progress-group"><div class="progress-meta"><span class="progress-label">Cobertura de gastos que no se pueden evitar</span><span class="progress-pct">${cobPct}%</span></div>
          <div class="progress-track"><div class="progress-fill ${cobFill}" style="width:${cobPct}%"></div></div>
          <div class="progress-detail">${$m(A.fondo)} de ${$m(A.objetivoFondo)} · objetivo de ${A.mesesObj} meses de ${$m(A.gastoBase)}</div></div>`
          : `<div class="asesor-nota" style="margin-top:0"><i class="ti ti-info-circle"></i>Completá los datos complementarios para medir la cobertura del fondo de emergencia.</div>`}
        ${A.cargoDatos && A.gp > 0 ? `<div class="asesor-reserva" style="margin-top:14px">
          ${fila('Ingreso neto real por mes', 'después de costos, cuota e IIBB', $m(A.netoMes))}
          ${fila('Gastos personales por mes', '', $m(A.gp))}
          <div class="asesor-reserva-fila asesor-reserva-total"><span>Capacidad de ahorro</span><strong style="color:${A.capacidad >= 0 ? 'var(--success-text)' : 'var(--danger-text)'}">${_asFirmado(A.capacidad)}</strong></div></div>` : ''}
      </div>
    </div>`;
  }
  html += _asHallazgosSeccion(A, 4);
  if (A.acciones.length) {
    html += `<div class="asesor-subtitulo">Acciones prácticas recomendadas</div>
      <ul class="asesor-acciones">${A.acciones.slice(0, 6).map(a => `<li class="asesor-accion"><i class="ti ${a.icono}"></i><div><strong>${a.titulo}</strong><span>${a.detalle}</span></div></li>`).join('')}</ul>`;
  }
  html += `<div class="asesor-nota"><i class="ti ti-alert-triangle"></i>Diagnóstico orientativo calculado con los datos cargados y con reglas simples; no constituye asesoramiento profesional ni una liquidación oficial. Topes, cuotas y causales de exclusión se verifican siempre en <a href="https://www.arca.gob.ar/monotributo/" target="_blank" rel="noopener" style="color:var(--accent-text)">arca.gob.ar</a> y con el contador.</div></div>`;
  html += '</div>';
  return html;
}

function renderAsesor(c, kpis) {
  const cont = document.getElementById('asesor-contenido');
  if (!cont) return;
  let html;
  try {
    html = asesorHTML(c, asesorAnalizar(c, kpis));
  } catch (err) {
    console.error('Asesor: no se pudo armar el diagnóstico', err);
    html = `<div class="alert alert-danger"><i class="ti ti-alert-triangle"></i><div><strong>No se pudo armar el diagnóstico.</strong><span class="asesor-detalle">Revisá que los datos del cliente estén completos. El resto de la app sigue funcionando con normalidad.</span></div></div>`;
  }
  setHTML(cont, html);
}

/* ── MODAL: DATOS COMPLEMENTARIOS ── */
function abrirModalAsesor() {
  const c = getCliente(clienteActualId); if (!c) return;
  if (bloqueadoPorPausa('cargar datos complementarios')) return;
  const f = document.getElementById('form-asesor');
  const d = asesorDatos(c);
  f.reset();
  ['pctDigital', 'comisionPct', 'gastosPersonales', 'ahorroMensual', 'fondoEmergencia', 'acreditaciones12m'].forEach(k => { f.elements[k].value = d[k] ? d[k] : ''; });
  f.elements.retenciones.checked = !!d.retenciones;
  abrirModal('modal-asesor');
}
function guardarAsesorDatos(e) {
  e.preventDefault();
  const c = getCliente(clienteActualId); if (!c) return false;
  const f = document.getElementById('form-asesor');
  const num = (k, max) => { let v = Number(f.elements[k].value); if (!isFinite(v) || v < 0) v = 0; if (max !== undefined && v > max) v = max; return v; };
  const previo = c.asesor;
  c.asesor = {
    pctDigital: num('pctDigital', 100), comisionPct: num('comisionPct', 100),
    gastosPersonales: num('gastosPersonales'), ahorroMensual: num('ahorroMensual'),
    fondoEmergencia: num('fondoEmergencia'), acreditaciones12m: num('acreditaciones12m'),
    retenciones: f.elements.retenciones.checked,
  };
  if (!guardarClientes()) { c.asesor = previo; return false; }   /* si no se pudo guardar, no queda un dato a medias */
  cerrarModal('modal-asesor');
  renderClienteActual();
  mostrarToast('Datos complementarios guardados.', 'success');
  return false;
}

/* ── PANTALLA DE BIENVENIDA ── */
function ingresarSistema() {
  const splash = document.getElementById('pantalla-bienvenida');
  if (!splash) return;
  if (_atrasDormido()) {   /* si se tocó Ingresar antes de que terminara de entrar */
    document.documentElement.classList.remove('arrancando', 'atras-dormido');
    requestAnimationFrame(() => { try { moverIndicadorFiltro(false); posicionarIndicadorTabs(false); } catch (e) {} });
  } else document.documentElement.classList.remove('arrancando');
  splash.classList.add('oculta');
  setTimeout(() => { splash.style.display = 'none'; }, 400);
  /* al entrar, la cartera aparece en cascada y los números del resumen cuentan hasta su valor */
  if (document.getElementById('vista-inicio')?.classList.contains('activa')) setTimeout(() => {
    animarFilasDirectorio();
    const st = document.getElementById('stats-inicio'); if (st && !_menosMovimiento()) { st.querySelectorAll('.stat-valor').forEach(el => { delete el.dataset.contado; }); contarNumeros(st); st.classList.remove('entra'); void st.offsetWidth; st.classList.add('entra'); }
  }, 180);
}


/* ═══ PULIDO VISUAL · ETAPA 1 ═══
   Transición con dirección entre secciones, tarjetas en cascada, luz que sigue al mouse,
   onda al hacer clic y montos que cuentan hasta su valor. Se apaga con "reducir movimiento". */
const _menosMovimiento = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function _ordenTabs() { return [...document.querySelectorAll('.tab[data-tab], .mas-item[data-tab]')].map(t => t.dataset.tab); }
/* Entrada de una sección: un fundido cortito de toda la sección junta. Antes entraba deslizándose, con las
   tarjetas, renglones y barras en cascada: quedaba lindo pero la pestaña tardaba ~0,7 s en quedar completa
   y se sentía lenta. La sección recién pasa de oculta a visible, así que la animación arranca sola
   (sin forzar al navegador a recalcular el diseño para reiniciarla). */
/* Ojo: no agregar ni sacar clases de animación acá. Al sacar una, la animación propia de la sección
   (.page.active / #vista-inicio.activa) volvía a arrancar y la sección parpadeaba. */
function animarEntrada(contenedor, direccion) {
  if (!contenedor || _menosMovimiento()) return;
  contarNumeros(contenedor);
}
/* Montos que suben de 0 a su valor ("$21.574.142", "123%", "B" queda igual) */
function contarNumeros(raiz) {
  if (_menosMovimiento()) return;
  raiz.querySelectorAll('.kpi-value, .stat-valor').forEach(el => {
    const txt = el.textContent.trim();
    const m = txt.match(/^([^\d-]*)(-?[\d.]+(?:,\d+)?)(.*)$/);
    /* se cuenta si el valor cambió, o si pasó más de un minuto desde la última vez (al volver después de un rato) */
    if (!m || (el.dataset.contado === txt && Date.now() - Number(el.dataset.contadoEn || 0) < 60000)) return;
    el.dataset.contadoEn = Date.now();
    const destino = Number(m[2].replace(/\./g, '').replace(',', '.'));
    if (!isFinite(destino) || Math.abs(destino) < 2) return;
    const decimales = (m[2].split(',')[1] || '').length;
    const nf = new Intl.NumberFormat('es-AR', { minimumFractionDigits: decimales, maximumFractionDigits: decimales });   /* uno solo por número, no uno por cuadro */
    const fmt = n => nf.format(n);
    const t0 = performance.now(), dur = 320;   /* rápido: el número queda firme enseguida */
    el.dataset.contado = txt;
    const paso = t => {
      if (el.textContent.trim() !== el.dataset.contadoActual && el.dataset.contadoActual && el.textContent.trim() !== txt) return;   /* cambió por otra razón: se deja */
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      const v = k < 1 ? m[1] + fmt(destino * e) + m[3] : txt;
      el.textContent = v; el.dataset.contadoActual = v;
      if (k < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  });
}
(function () {
  const originalActivarTab = activarTab;
  activarTab = function (id, sinRender) {
    const previo = tabActivaId, orden = _ordenTabs();
    const a = orden.indexOf(previo), b = orden.indexOf(id);
    /* de qué lado entra: desde la derecha si la pestaña está más adelante, desde la izquierda si está antes */
    const pagina = document.getElementById(id);
    if (pagina) pagina.style.setProperty('--entra-x', (a >= 0 && b >= 0 && a !== b ? Math.sign(b - a) * 12 : 0) + 'px');
    originalActivarTab(id, sinRender);
    animarEntrada(document.getElementById(id), a >= 0 && b >= 0 && a !== b ? Math.sign(b - a) : 0);
  };
  const originalMostrarInicio = typeof mostrarInicio === 'function' ? mostrarInicio : null;
  if (originalMostrarInicio) mostrarInicio = function () { const r = originalMostrarInicio.apply(this, arguments); animarEntrada(document.getElementById('vista-inicio'), 0); return r; };
})();


/* ═══ PULIDO VISUAL · ETAPA 2 ═══ */
(function () {
  /* ventanas: el contenido entra en cascada cada vez que se abren */
  const originalAbrirModal = abrirModal;
  abrirModal = function (id) {
    const r = originalAbrirModal.apply(this, arguments);
    const body = document.getElementById(id)?.querySelector('.modal-body');
    if (body && !_menosMovimiento()) {
      body.classList.remove('cascada', 'cascada-fin'); void body.offsetWidth;
      const hijos = body.querySelector(':scope > form') ? [...body.querySelector(':scope > form').children] : [...body.children];
      hijos.forEach((el, i) => el.style.setProperty('--i', Math.min(i, 8)));
      body.classList.add('cascada');
      clearTimeout(body._finCascada); body._finCascada = setTimeout(() => body.classList.replace('cascada', 'cascada-fin'), 550);
    }
    return r;
  };
})();


/* ═══ PULIDO VISUAL · ETAPA 3 ═══ */
(function () {
  /* 1. índice de cada barra para la cascada */
  const originalAnimarEntrada = animarEntrada;
  animarEntrada = function (contenedor, direccion) {
    if (contenedor && !_menosMovimiento()) contenedor.querySelectorAll('#chart-mensual .bar-fill').forEach((b, i) => b.style.setProperty('--b', i));
    return originalAnimarEntrada(contenedor, direccion);
  };
  /* 3. entrada y salida del cliente con el nombre que viaja (si el navegador lo soporta) */
  const puede = () => typeof document.startViewTransition === 'function' && !_menosMovimiento() && !document.hidden && !document.documentElement.classList.contains('vt-en-curso');
  /* si la transición no se puede hacer (ventana oculta, dos clics seguidos), el cambio se hace igual, sin error */
  const sinErrores = vt => { document.documentElement.classList.add('vt-en-curso'); [vt.ready, vt.updateCallbackDone, vt.finished].forEach(p => p.catch(() => {})); vt.finished.catch(() => {}).then(() => document.documentElement.classList.remove('vt-en-curso')); return vt; };
  const nombreEnDirectorio = id => document.querySelector(`#tabla-directorio tr[data-cid="${CSS.escape(id)}"] .cliente-cell strong`);
  const nombreEnHeader = () => document.getElementById('header-cliente-nombre');
  const originalAbrirDashboard = abrirDashboard;
  abrirDashboard = function (id) {
    /* solo con un clic en la lista de clientes: si otro código abre al cliente y enseguida cambia de pestaña
       (por ejemplo, un aviso de la campana que lleva a Deudas), el cambio tiene que ser inmediato */
    const clicEnLista = window.event?.type === 'click' && !!window.event.target?.closest?.('#tabla-directorio');
    const desde = clicEnLista && document.getElementById('vista-inicio')?.classList.contains('activa') ? nombreEnDirectorio(id) : null;
    if (!puede() || !desde) return originalAbrirDashboard.apply(this, arguments);
    desde.style.viewTransitionName = 'cliente-nombre';
    const vt = sinErrores(document.startViewTransition(() => {
      desde.style.viewTransitionName = '';
      originalAbrirDashboard(id);
      nombreEnHeader().style.viewTransitionName = 'cliente-nombre';
    }));
    vt.finished.catch(() => {}).then(() => { const n = nombreEnHeader(); if (n) n.style.viewTransitionName = ''; });
  };
  const originalMostrarInicio = mostrarInicio;
  mostrarInicio = function () {
    const id = clienteActualId, desde = nombreEnHeader();
    const clicEnInicio = window.event?.type === 'click' && !!window.event.target?.closest?.('#header-cliente-zone');   /* solo el botón "Inicio" */
    if (!puede() || !clicEnInicio || !id || !document.getElementById('vista-dashboard')?.classList.contains('activa')) return originalMostrarInicio.apply(this, arguments);
    desde.style.viewTransitionName = 'cliente-nombre';
    let hasta = null;
    const vt = sinErrores(document.startViewTransition(() => {
      desde.style.viewTransitionName = '';
      originalMostrarInicio();
      hasta = nombreEnDirectorio(id); if (hasta) hasta.style.viewTransitionName = 'cliente-nombre';
    }));
    vt.finished.catch(() => {}).then(() => { if (hasta) hasta.style.viewTransitionName = ''; });
  };
})();

/* ── SINCRONIZACIÓN PC ↔ CELULAR ──
   Los clientes se guardan cifrados en el servicio de Google de la app, así la PC y el celular ven lo mismo.
   - Se cifra TODO en el dispositivo (AES-256-GCM). La clave sale del código de vinculación de 20 letras
     (PBKDF2): el código nunca viaja; Google solo guarda un bloque ilegible.
   - En la PC el código queda cifrado con Windows (safeStorage); en el celular queda solo la clave ya
     derivada, como clave NO exportable del navegador (IndexedDB): no se puede leer ni copiar.
   - Cada cliente lleva la hora de su último cambio (_mod) y los borrados dejan una marca: si se cambian
     clientes distintos en cada lado se juntan los dos cambios; si es el mismo cliente, gana el último.
   - El servicio solo acepta escribir sobre la última versión (rev): si otro escribió en el medio, primero
     se baja lo nuevo, se junta y se vuelve a intentar. Nunca se pisa a ciegas. */
const SYNC_URL = 'https://script.google.com/macros/s/AKfycbwUl_0krg4asJSEea4qcXTUWUQVprGCchNeaIfkC-z3iShqowc5ZfD2a_YxNO49x-KN/exec';
const APP_WEB_URL = 'https://mcmonocontrol.github.io/';   /* dirección de la versión para el celular (se completa al publicarla) */
const SYNC_ESTADO_KEY = 'monocontrol_sync';
const SYNC_ALFABETO = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';   /* sin 0/O ni 1/I: no se confunden al copiarlo */
const SYNC_DIAS_BORRADOS = 400;
let syncCred = null;              /* { id, clave } mientras la sincronización está activa */
let _syncHuellas = null;          /* id → texto del cliente la última vez que se guardó (para saber qué cambió) */
let _syncGen = 0;                 /* sube con cada cambio local */
let _syncTimer = null, _syncEnCurso = null, _syncOtraVez = false, _syncPintarTimer = null;
let syncEstado = (() => { try { return Object.assign({ rev: 0, sucio: false, borrados: {}, ultima: 0, error: '' }, JSON.parse(localStorage.getItem(SYNC_ESTADO_KEY) || '{}')); } catch (e) { return { rev: 0, sucio: false, borrados: {}, ultima: 0, error: '' }; } })();
function syncGuardarEstado() { try { localStorage.setItem(SYNC_ESTADO_KEY, JSON.stringify(syncEstado)); } catch (e) {} }

/* Texto de cada cliente sin la marca de hora (para comparar) y el JSON completo para guardar. */
function _syncTexto(c) { const m = c._mod; c._mod = undefined; const s = JSON.stringify(c); c._mod = m; return s; }
function _syncConMarca(s, c) { return c._mod ? s.slice(0, -1) + (s.length > 2 ? ',' : '') + '"_mod":' + Number(c._mod) + '}' : s; }
function syncTomarHuellas() { _syncHuellas = new Map(clientes.map(c => [c.id, _syncTexto(c)])); }

/* Lo usa guardarClientes(): arma el JSON y anota qué clientes cambiaron o se borraron.
   desdeSync = los cambios vienen de la nube: se guardan sin marcarlos como cambios propios. */
function syncSerializar(desdeSync) {
  const ahora = Date.now(), nuevas = new Map(); let cambio = false;
  const partes = clientes.map(c => {
    const s = _syncTexto(c);
    nuevas.set(c.id, s);
    if (!desdeSync && _syncHuellas && _syncHuellas.get(c.id) !== s) { c._mod = Math.max(ahora, (c._mod || 0) + 1); cambio = true; }
    return _syncConMarca(s, c);
  });
  if (!desdeSync && _syncHuellas) for (const id of _syncHuellas.keys()) if (!nuevas.has(id)) { syncEstado.borrados[id] = ahora; cambio = true; }
  if (_syncHuellas || desdeSync) _syncHuellas = nuevas;   /* antes de syncTomarHuellas() (arranque) no se marca nada */
  if (cambio) { _syncGen++; if (syncCred) { syncEstado.sucio = true; syncGuardarEstado(); } }
  return '[' + partes.join(',') + ']';
}

/* ── cifrado ── */
function syncNormalizarCodigo(t) { return String(t || '').toUpperCase().replace(/[^0-9A-Z]/g, ''); }
/* 20 letras: sincronización propia (PC ↔ celular). 8 letras: código de un cliente (solo lectura de su ficha;
   32^8 combinaciones y cada prueba cuesta 150.000 vueltas de PBKDF2 más un pedido al servicio). */
function syncCodigoValido(c) { return (c.length === 20 || c.length === 8) && [...c].every(ch => SYNC_ALFABETO.includes(ch)); }
function syncFormatearCodigo(c) { return c.length === 8 ? c.slice(0, 4) + '-' + c.slice(4) : c.match(/.{1,5}/g).join('-'); }
function syncNuevoCodigo(largo = 20) { const b = crypto.getRandomValues(new Uint8Array(largo)); return [...b].map(x => SYNC_ALFABETO[x & 31]).join(''); }
function compLinkCliente(codigo) { return `${APP_WEB_URL}#c=${codigo}`; }
/* prefijo: 'mcsync1:' para la sincronización propia, 'mcshare1:' para lo compartido con un cliente
   (con el mismo código salen otra clave y otro identificador: nunca se cruzan) */
async function syncDerivar(codigo, prefijo = 'mcsync1:') {
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(prefijo + codigo), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('MC Monocontrol sincronizacion v1'), iterations: 150000 }, base, 512));
  const clave = await crypto.subtle.importKey('raw', bits.slice(0, 32), { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  const id = [...bits.slice(32)].map(b => b.toString(16).padStart(2, '0')).join('');
  return { id, clave };
}
async function _syncPasar(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }
function _syncB64(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
function _syncDesdeB64(t) { const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
/* formato: "MC1." + base64( [1 byte: 1=gzip, 0=sin comprimir] + IV(12) + cifrado ) */
async function syncCifrar(obj, clave) {
  let datos = new TextEncoder().encode(JSON.stringify(obj)), tipo = 0;
  if (typeof CompressionStream === 'function') { datos = await _syncPasar(datos, new CompressionStream('gzip')); tipo = 1; }
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cif = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, clave, datos));
  const todo = new Uint8Array(13 + cif.length); todo[0] = tipo; todo.set(iv, 1); todo.set(cif, 13);
  return 'MC1.' + _syncB64(todo);
}
async function syncDescifrar(texto, clave) {
  if (!/^MC1\./.test(texto || '')) throw new Error('formato');
  const todo = _syncDesdeB64(texto.slice(4));
  let datos;
  try { datos = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: todo.subarray(1, 13) }, clave, todo.subarray(13))); }
  catch (e) { throw new Error('clave'); }
  if (todo[0] === 1) datos = await _syncPasar(datos, new DecompressionStream('gzip'));
  return JSON.parse(new TextDecoder().decode(datos));
}

/* ── dónde queda la credencial ── */
const _syncIDB = () => new Promise((ok, mal) => { const r = indexedDB.open('monocontrol-sync', 1); r.onupgradeneeded = () => r.result.createObjectStore('cred'); r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); });
async function _syncIDBHacer(modo, fn) { const db = await _syncIDB(); try { return await new Promise((ok, mal) => { const tx = db.transaction('cred', modo), st = tx.objectStore('cred'); const r = fn(st); tx.oncomplete = () => ok(r && r.result); tx.onerror = () => mal(tx.error); }); } finally { db.close(); } }
async function syncCargarCredencial() {
  if (window.monoSync) {
    const r = await window.monoSync.leerCodigo();
    return r && r.codigo ? await syncDerivar(r.codigo) : null;
  }
  try { const c = await _syncIDBHacer('readonly', st => st.get('actual')); return c && c.id && c.clave ? c : null; } catch (e) { return null; }
}
async function syncGuardarCredencial(codigo, cred) {
  if (window.monoSync) { const r = await window.monoSync.guardarCodigo(codigo); if (!r || !r.ok) throw new Error((r && r.error) || 'No se pudo guardar el código.'); return; }
  await _syncIDBHacer('readwrite', st => codigo ? st.put({ id: cred.id, clave: cred.clave }, 'actual') : st.delete('actual'));
}

/* ── red ── */
async function syncLlamar(d) {
  if (window.monoSync) return window.monoSync.llamar(d);
  let ultimo = { ok: false, error: 'No hay conexión. Se reintenta solo.' };
  for (let intento = 0; intento < 3; intento++) {
    if (intento) await new Promise(r => setTimeout(r, 1500 * intento));
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 45000);
      const res = await fetch(SYNC_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), redirect: 'follow', signal: ctl.signal });
      clearTimeout(t);
      const r = JSON.parse(await res.text());
      return r && (r.ok || r.conflicto) ? r : { ok: false, error: (r && r.error) || 'El servicio no pudo sincronizar.' };
    } catch (e) { ultimo = { ok: false, error: navigator.onLine === false ? 'Sin internet: se sincroniza cuando vuelva la conexión.' : 'No se pudo conectar con el servicio. Se reintenta solo.' }; }
  }
  return ultimo;
}

/* ── juntar lo de la nube con lo local ── */
function syncFusionar(remoto) {
  const limite = Date.now() - SYNC_DIAS_BORRADOS * 864e5;
  const B = {};
  for (const fuente of [syncEstado.borrados || {}, remoto.borrados || {}]) for (const [id, t] of Object.entries(fuente)) if (t > limite && !(B[id] >= t)) B[id] = t;
  const rLista = (Array.isArray(remoto.clientes) ? remoto.clientes : []).map(c => normalizarCliente(c)).filter(Boolean);
  const locales = new Map(clientes.map(c => [c.id, c])), remotos = new Map(rLista.map(c => [c.id, c]));
  let cambioLocal = false, faltaSubir = Object.keys(B).some(id => !(remoto.borrados || {})[id] || remoto.borrados[id] < B[id]);
  const resultado = [];
  const ids = [...clientes.map(c => c.id), ...rLista.map(c => c.id).filter(id => !locales.has(id))];
  for (const id of ids) {
    const l = locales.get(id), r = remotos.get(id);
    let elegido;
    if (l && r) {
      if ((r._mod || 0) > (l._mod || 0)) { elegido = r; cambioLocal = true; }
      else { elegido = l; if ((l._mod || 0) > (r._mod || 0)) faltaSubir = true; }
    } else if (r) { elegido = r; cambioLocal = true; }
    else { elegido = l; faltaSubir = true; }
    if (B[id] && B[id] >= (elegido._mod || 0)) { if (l) cambioLocal = true; if (r) faltaSubir = true; continue; }
    resultado.push(elegido);
  }
  return { resultado, borrados: B, cambioLocal, faltaSubir };
}

/* Mientras se edita algo (una ventana abierta o un campo con el cursor) no se cambia la pantalla: se espera. */
function syncHayEdicion() {
  if (document.querySelector('.modal-overlay.modal-open')) return true;
  const a = document.activeElement;
  return !!(a && a.matches && a.matches('input:not(#buscador-clientes), textarea, select, [contenteditable="true"]'));
}
function syncRefrescarVista() {
  try {
    if (clienteActualId && !getCliente(clienteActualId)) { mostrarInicio(); return; }
    if (document.getElementById('vista-dashboard')?.classList.contains('activa')) renderClienteActual();
    else renderDirectorio();
    renderNotificaciones?.();
  } catch (e) { console.error(e); }
}

/* Una vuelta de sincronización: baja lo nuevo, lo junta y sube lo propio. */
function sincronizar(deFondo) {
  if (!syncCred) return Promise.resolve();
  if (_syncEnCurso) { _syncOtraVez = true; return _syncEnCurso; }
  clearTimeout(_syncTimer); _syncTimer = null;
  if (deFondo !== true) syncPintarEstado('sincronizando');   /* la revisión periódica no hace girar el ícono */
  _syncUltimaVuelta = Date.now();
  _syncEnCurso = (async () => {
    const cred = syncCred;
    try {
      for (let intento = 0; intento < 5; intento++) {
        const r = await syncLlamar({ accion: 'syncLeer', id: cred.id, desde: syncEstado.rev });
        if (!r.ok) throw new Error(r.error);
        if (syncCred !== cred) return;   /* se desvinculó en el medio */
        let base = r.rev, subir = syncEstado.sucio || (!r.igual && !r.datos);
        if (!r.igual && r.datos) {
          if (syncHayEdicion()) { syncProgramar(15000); return; }
          let remoto;
          try { remoto = await syncDescifrar(r.datos, cred.clave); }
          catch (e) { throw new Error(e.message === 'clave' ? 'El código de vinculación no coincide con los datos de la nube.' : 'Los datos de la nube están dañados.'); }
          if (syncHayEdicion()) { syncProgramar(15000); return; }
          const f = syncFusionar(remoto);
          syncEstado.borrados = f.borrados;
          if (f.cambioLocal) {
            clientes = f.resultado;
            _memoLimpiar();
            localStorage.setItem(STORAGE_KEY, syncSerializar(true));
            programarCopiaAuto?.();
            compProgramar();   /* lo que llegó del celular también les llega a los clientes que lo ven */
            syncRefrescarVista();
          }
          syncEstado.rev = base;
          subir = subir || f.faltaSubir;
        }
        if (!subir) { syncEstado.sucio = false; break; }
        const gen = _syncGen;
        const cifrado = await syncCifrar({ v: 1, app: 'MC Monocontrol', fecha: new Date().toISOString(), clientes, borrados: syncEstado.borrados }, cred.clave);
        const w = await syncLlamar({ accion: 'syncEscribir', id: cred.id, base, datos: cifrado });
        if (w.conflicto) { syncEstado.rev = -1; continue; }   /* alguien escribió en el medio: bajar y juntar otra vez */
        if (!w.ok) throw new Error(w.error);
        syncEstado.rev = w.rev;
        if (_syncGen === gen) { syncEstado.sucio = false; break; }
      }
      syncEstado.ultima = Date.now(); syncEstado.error = '';
    } catch (e) {
      syncEstado.error = e.message || 'No se pudo sincronizar.';
    } finally {
      syncGuardarEstado();
      _syncEnCurso = null;
      syncPintarEstado();
      if (_syncOtraVez) { _syncOtraVez = false; syncProgramar(800); }
      else if (syncEstado.error) syncProgramar(60000);
    }
  })();
  return _syncEnCurso;
}
let _syncUltimaVuelta = 0;
function syncProgramar(ms = 1500) {
  if (!syncCred) return;
  clearTimeout(_syncTimer);
  _syncTimer = setTimeout(sincronizar, ms);
  if (!_syncEnCurso) syncPintarEstado();
}

/* ── estado en pantalla ── */
function syncHaceCuanto(t) {
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return 'recién';
  if (s < 3600) return 'hace ' + Math.round(s / 60) + ' min';
  if (s < 86400) return 'hace ' + Math.round(s / 3600) + ' h';
  return fFecha(new Date(t).toISOString().slice(0, 10));
}
function syncPintarEstado(fase) {
  const el = document.getElementById('sync-estado');
  if (!el) return;
  try { renderAvisoCopia(); } catch (e) {}
  const aviso = document.getElementById('sync-aviso-celu');
  if (aviso) aviso.hidden = !!(syncCred || window.monoSync || modoCliente);
  if (!syncCred) { el.hidden = true; return; }
  el.hidden = false;
  let ic = 'ti-cloud-check', txt = syncEstado.ultima ? 'Sincronizado ' + syncHaceCuanto(syncEstado.ultima) : 'Sincronizando…', cls = 'ok';
  if (fase === 'sincronizando') { ic = 'ti-refresh'; txt = 'Sincronizando…'; cls = 'gira'; }
  else if (syncEstado.error) { ic = 'ti-cloud-off'; txt = 'Sin sincronizar'; cls = 'mal'; }
  else if (syncEstado.sucio) { ic = 'ti-cloud-upload'; txt = 'Cambios por subir'; cls = ''; }
  setHTML(el, `<i class="ti ${ic}"></i><span>${esc(txt)}</span>`);
  el.className = 'sync-estado ' + cls;
  el.title = syncEstado.error || 'Tus clientes están sincronizados entre la PC y el celular, cifrados.';
  clearTimeout(_syncPintarTimer);
  _syncPintarTimer = setTimeout(() => syncPintarEstado(), 60000);   /* "hace X min" al día, sin redibujar de más */
  if (document.getElementById('modal-sync')?.classList.contains('modal-open')) renderModalSync();
}

/* ── ventana "Usar en el celular" ── */
let _syncCodigoVisible = null;   /* el código se muestra solo mientras la ventana está abierta */
async function abrirModalSync() {
  cerrarMenus?.();
  _syncCodigoVisible = null;
  renderModalSync();
  abrirModal('modal-sync');
}
function cerrarModalSync() { _syncCodigoVisible = null; cerrarModal('modal-sync'); }
function renderModalSync() {
  const cuerpo = document.getElementById('modal-sync-cuerpo');
  if (!cuerpo) return;
  const esPC = !!window.monoSync;
  const dir = APP_WEB_URL ? `<a href="${esc(APP_WEB_URL)}" target="_blank" rel="noopener">${esc(APP_WEB_URL.replace(/^https?:\/\//, ''))}</a>` : 'la versión para el celular';
  let h;
  if (!syncCred) {
    h = esPC
      ? `<p class="sync-texto">Tus clientes quedan iguales en la PC y en el celular: lo que cambies en uno aparece en el otro.</p>
         <ul class="sync-lista">
           <li><i class="ti ti-lock"></i><span>Todo viaja y se guarda <strong>cifrado</strong> con un código que solo vos tenés. Ni Google puede leerlo.</span></li>
           <li><i class="ti ti-device-mobile"></i><span>En el celular abrís ${dir}, tocás <strong>Vincular con la PC</strong> y escribís el código.</span></li>
           <li><i class="ti ti-wifi"></i><span>Funciona sin internet y se pone al día solo cuando vuelve la conexión.</span></li>
         </ul>
         <div class="sync-acciones"><button type="button" class="btn btn-primary" id="btn-sync-activar" onclick="syncActivar()"><i class="ti ti-cloud-lock"></i> Activar sincronización</button></div>`
      : accRenderPedido();
  } else {
    const est = syncEstado.error ? `<span class="sync-pill mal"><i class="ti ti-cloud-off"></i> ${esc(syncEstado.error)}</span>`
      : `<span class="sync-pill ok"><i class="ti ti-cloud-check"></i> ${syncEstado.ultima ? 'Sincronizado ' + esc(syncHaceCuanto(syncEstado.ultima)) : 'Sincronizando…'}</span>`;
    h = `<div class="sync-estado-fila">${est}<button type="button" class="btn btn-secondary btn-sm" onclick="sincronizar()"><i class="ti ti-refresh"></i> Sincronizar ahora</button></div>`;
    if (esPC) h += _syncCodigoVisible
      ? `<p class="sync-texto">En el celular abrí ${dir}, tocá <strong>Vincular con la PC</strong> y escribí:</p>
         <div class="sync-codigo" aria-label="Código de vinculación">${esc(syncFormatearCodigo(_syncCodigoVisible))}</div>
         <p class="sync-nota"><i class="ti ti-shield-lock"></i> Es la llave de tus datos: no lo mandes por mail ni lo compartas. Se puede usar en varios celulares.</p>`
      : `<p class="sync-texto">Para sumar otro celular, mostrá el código de vinculación.</p>
         <div class="sync-acciones izq"><button type="button" class="btn btn-secondary" onclick="syncMostrarCodigo()"><i class="ti ti-eye"></i> Mostrar código</button></div>`;
    h += `<div class="sync-peligro">
            <button type="button" class="btn-link" onclick="syncDesvincular(false)">Dejar de sincronizar ${esPC ? 'esta PC' : 'este celular'}</button>
            ${esPC ? '<button type="button" class="btn-link peligro" onclick="syncDesvincular(true)">Borrar la copia de la nube</button>' : ''}
          </div>`;
  }
  setHTML(cuerpo, h);
  const inp = document.getElementById('sync-codigo-input');
  if (inp && !inp._ok) { inp._ok = true; inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); syncVincular(); } }); }
}
async function syncMostrarCodigo() {
  const r = await window.monoSync?.leerCodigo?.();
  if (!r?.codigo) { mostrarToast('No se encontró el código en esta PC.', 'danger'); return; }
  _syncCodigoVisible = r.codigo; renderModalSync();
}

/* PC: crea el código, sube los datos y lo muestra. */
async function syncActivar() {
  const b = document.getElementById('btn-sync-activar');
  if (b) { b.disabled = true; setHTML(b, '<i class="ti ti-loader-2 gira"></i> Activando…'); }
  try {
    const codigo = syncNuevoCodigo(), cred = await syncDerivar(codigo);
    const prueba = await syncLlamar({ accion: 'syncLeer', id: cred.id, desde: -1 });
    if (!prueba.ok) throw new Error(/inválid|desconocida|no autorizado/i.test(prueba.error || '') ? 'El servicio de Google de la app todavía no tiene la sincronización. Hay que actualizarlo (versión 5).' : prueba.error);
    await syncGuardarCredencial(codigo, cred);
    syncCred = cred;
    syncEstado = { rev: prueba.rev || 0, sucio: true, borrados: {}, ultima: 0, error: '' };
    syncGuardarEstado();
    await sincronizar();
    if (syncEstado.error) throw new Error(syncEstado.error);
    _syncCodigoVisible = codigo;
    renderModalSync();
    mostrarToast('Sincronización activada. Ahora vinculá el celular con el código.', 'success');
  } catch (e) {
    syncCred = null; await syncGuardarCredencial(null).catch(() => {});
    syncPintarEstado(); renderModalSync();
    mostrarToast(e.message || 'No se pudo activar la sincronización.', 'danger');
  }
}

/* Celular: con el código baja los clientes de la PC y los deja en este celular. */
/* ¿es el código de un cliente (lo que le compartió su contador)? Si lo es, este celular queda en modo cliente
   y se recarga (devuelve true). Si no hay nada compartido con ese código, devuelve false. */
async function compVincularCodigo(codigo) {
  const credC = await syncDerivar(codigo, 'mcshare1:');
  const rc = await syncLlamar({ accion: 'compLeer', id: credC.id, desde: -1 });
  if (!rc.ok) { if (codigo.length === 8) throw new Error(rc.error || 'No se pudo conectar. Probá de nuevo.'); return false; }   /* con 20 letras se sigue probando como sincronización propia */
  if (!rc.datos) return false;
  let p;
  try { p = await syncDescifrar(rc.datos, credC.clave); } catch (e) { throw new Error('No se pudieron abrir los datos con ese código.'); }
  if (!p || !p.cliente) throw new Error('Los datos de ese código están incompletos.');
  await compGuardarCredencial(credC);
  await accBorrarPedido().catch(() => {});
  localStorage.setItem(COMP_CLI_KEY, JSON.stringify({ rev: rc.rev, datos: { estudio: p.estudio || '', whatsapp: p.whatsapp || '', cliente: p.cliente, fecha: p.fecha || '' }, ultima: Date.now(), error: '' }));
  navigator.storage?.persist?.().catch(() => {});
  location.reload();
  return true;
}
async function syncVincular(codigoDado) {
  const inp = document.getElementById('sync-codigo-input'), err = document.getElementById('sync-vincular-error'), b = document.getElementById('btn-sync-vincular');
  const codigo = syncNormalizarCodigo(codigoDado || inp?.value);
  const error = (t) => { if (err) { err.textContent = t; err.hidden = false; } else mostrarToast(t, 'danger'); };
  if (!syncCodigoValido(codigo)) { error('El código tiene 8 o 20 letras y números (sin 0, 1, I ni O). Revisalo y probá de nuevo.'); return; }
  if (err) err.hidden = true;
  if (b) { b.disabled = true; setHTML(b, '<i class="ti ti-loader-2 gira"></i> Vinculando…'); }
  try {
    /* con 20 letras puede ser la sincronización propia: se consulta a la vez que lo compartido (cada pedido a
       Google tarda más de un segundo; en fila eran el doble) */
    const propia = codigo.length === 20 ? (async () => { const cred = await syncDerivar(codigo); return { cred, r: await syncLlamar({ accion: 'syncLeer', id: cred.id, desde: -1 }) }; })() : null;
    propia?.catch(() => {});
    /* ¿es el código que el contador le pasó a un cliente? entonces este celular queda en modo cliente */
    if (await compVincularCodigo(codigo)) return;
    if (!propia) throw new Error('Ese código no tiene ningún seguimiento compartido. Revisalo o pedile uno nuevo a tu contador.');
    const { cred, r } = await propia;
    if (!r.ok) throw new Error(r.error);
    if (!r.datos) throw new Error('No hay datos para ese código. Revisalo y probá de nuevo.');
    let remoto;
    try { remoto = await syncDescifrar(r.datos, cred.clave); } catch (e) { throw new Error('No se pudieron abrir los datos con ese código.'); }
    /* lo que hubiera en este celular queda guardado aparte, por las dudas */
    try { localStorage.setItem(STORAGE_KEY + '_antes_de_vincular', localStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) {}
    clientes = (remoto.clientes || []).map(c => normalizarCliente(c)).filter(Boolean);
    syncEstado = { rev: r.rev, sucio: false, borrados: remoto.borrados || {}, ultima: Date.now(), error: '' };
    _memoLimpiar();
    localStorage.setItem(STORAGE_KEY, syncSerializar(true));
    try { localStorage.setItem('monocontrol_seed_v1', '1'); } catch (e) {}
    await syncGuardarCredencial(codigo, cred);
    syncCred = cred;
    syncGuardarEstado();
    navigator.storage?.persist?.().catch(() => {});
    cerrarModalSync();
    mostrarInicio();
    syncPintarEstado();
    mostrarToast(`Listo: ${clientes.length} cliente${clientes.length === 1 ? '' : 's'} de la PC en este celular.`, 'success');
  } catch (e) {
    error(e.message || 'No se pudo vincular.');
    if (b) { b.disabled = false; setHTML(b, '<i class="ti ti-link"></i> Vincular'); }
  }
}

function syncDesvincular(borrarNube) {
  cerrarModalSync();
  if (borrarNube) pedirConfirmacion('Se borra la copia cifrada de la nube y se deja de sincronizar. Tus clientes siguen en esta PC, pero los celulares vinculados dejan de recibir cambios.', () => _syncDesvincular(true));
  else pedirConfirmacion('Se deja de sincronizar en este dispositivo. Los clientes que ya tiene se quedan acá.', () => _syncDesvincular(false), { texto: 'Dejar de sincronizar', icono: 'ti-link-off' });
}
async function _syncDesvincular(borrarNube) {
  const cred = syncCred;
  if (borrarNube && cred) {
    const r = await syncLlamar({ accion: 'syncBorrar', id: cred.id });
    if (!r.ok) { mostrarToast(r.error || 'No se pudo borrar la copia de la nube.', 'danger'); return; }
  }
  syncCred = null; clearTimeout(_syncTimer);
  await syncGuardarCredencial(null).catch(() => {});
  syncEstado = { rev: 0, sucio: false, borrados: {}, ultima: 0, error: '' };
  syncGuardarEstado();
  _syncCodigoVisible = null;
  syncPintarEstado();
  mostrarToast(borrarNube ? 'Se borró la copia de la nube.' : 'Se dejó de sincronizar.', 'success');
}

/* Arranque: si ya estaba vinculado, sincroniza al abrir, cada 2 minutos, al volver a la app y al recuperar internet. */
async function syncIniciar() {
  try { syncCred = await syncCargarCredencial(); } catch (e) { syncCred = null; }
  if (!syncCred) { syncPintarEstado(); return; }
  syncPintarEstado();
  sincronizar();
  /* con la app a la vista se revisa seguido (cada consulta sin cambios es corta: el servicio solo compara la
     versión); escondida, cada 2 minutos en la PC y nada en el celular (se pone al día al volver) */
  setInterval(() => {
    const visible = document.visibilityState === 'visible';
    const cada = visible ? (window.monoSync ? 20000 : 12000) : (window.monoSync ? 120000 : 0);
    if (cada && !_syncEnCurso && !_syncTimer && Date.now() - (_syncUltimaVuelta || 0) >= cada) sincronizar(true);
  }, 4000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncProgramar(300); });
  window.addEventListener('online', () => syncProgramar(500));
  window.addEventListener('pagehide', () => { if (syncEstado.sucio) sincronizar(); });
}

/* ── COMPARTIR CON EL CLIENTE ──
   La PC es la que manda: a cada cliente compartido le arma una copia aparte SOLO con su ficha (sin la clave
   fiscal, accesos, notas internas ni observaciones), cifrada con un código propio de ese cliente, y la sube al
   servicio de la app. El cliente abre la versión del celular, pone su código y ve su seguimiento: no puede
   cambiar nada (modoCliente). Escribir y borrar esas copias solo lo puede hacer el programa de la PC (el
   servicio pide la clave de la app); el celular del cliente solo puede leer la suya.
   Cortar el acceso borra la copia de la nube: el código deja de servir y su celular vuelve a la app vacía. */
const COMP_ESTADO_KEY = 'monocontrol_compartir';
const COMP_OCULTAR_FICHA = ['claveFiscal', 'otrosAccesos', 'notasInternas', 'observaciones', 'usuarioARBA', 'rentasMunicipal'];
let compEstado = (() => { try { const v = JSON.parse(localStorage.getItem(COMP_ESTADO_KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } })();   /* clienteId → { sid, h, t, error } */
function compGuardarEstado() { try { localStorage.setItem(COMP_ESTADO_KEY, JSON.stringify(compEstado)); } catch (e) {} }
const _compCreds = new Map();
async function compDerivar(codigo) { if (!_compCreds.has(codigo)) _compCreds.set(codigo, await syncDerivar(codigo, 'mcshare1:')); return _compCreds.get(codigo); }
function compNombreEstudio() { try { const cfg = leerConfigNotif(); return String(cfg.nombreParaClientes || '').trim().slice(0, 60) || remitenteDeFirma(cfg.firma); } catch (e) { return ''; } }
function compGuardarNombre(v) {
  const cfg = leerConfigNotif(); cfg.nombreParaClientes = String(v || '').replace(/\s+/g, ' ').trim().slice(0, 60); escribirConfigNotif(cfg);
  compProgramar(800); programarCopiaAuto?.(3000);
  renderModalCompartir();
  mostrarToast('Listo: así te ven tus clientes.', 'success');
}
/* WhatsApp del estudio para el botón "Consultar" del cliente (se configura en la ventana de compartir) */
function compWhatsApp() { try { return String(leerConfigNotif().whatsapp || '').trim(); } catch (e) { return ''; } }
function compGuardarWhatsApp(v) {
  const limpio = String(v || '').replace(/[^\d +()-]/g, '').trim().slice(0, 25);
  const cfg = leerConfigNotif(); cfg.whatsapp = limpio; escribirConfigNotif(cfg);
  compProgramar(800);   /* les llega a todos los clientes compartidos */
  programarCopiaAuto?.(3000);
  mostrarToast(limpio ? 'Listo: tus clientes van a poder consultarte por WhatsApp.' : 'Se quitó el WhatsApp de consultas.', 'success');
}

/* Lo que ve el cliente: su ficha, sin lo interno del estudio. */
function compartirRegistro(c) {
  const r = JSON.parse(JSON.stringify(c));
  delete r.compartir; delete r._mod; delete r.arcaConflictos; delete r.arcaHistorial; delete r.fichaOrigen; delete r.faltantesOk;
  r.pausado = { activo: false, motivo: '', fecha: '' };
  for (const k of COMP_OCULTAR_FICHA) delete r.ficha[k];
  return r;
}
async function compHuella(txt) { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt)); return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join(''); }

/* ── PC: sube lo que cambió (solo si cambió) y borra lo que ya no se comparte ── */
let _compTimer = null, _compEnCurso = null, _compOtraVez = false;
function compProgramar(ms = 5000) {
  if (!window.monoSync || modoCliente) return;
  clearTimeout(_compTimer);
  _compTimer = setTimeout(compSubir, ms);
}
function compSubir() {
  if (!window.monoSync || modoCliente) return Promise.resolve();
  if (_compEnCurso) { _compOtraVez = true; return _compEnCurso; }
  clearTimeout(_compTimer); _compTimer = null;
  _compEnCurso = (async () => {
    await null;   /* que _compEnCurso quede asignado antes de terminar, aunque no haya nada para subir */
    let hayError = false;
    try { do {   /* si piden otra vuelta mientras sube, se repite acá mismo (quien espera, espera las dos) */
      _compOtraVez = false; hayError = false;
      const estudio = compNombreEstudio(), whatsapp = compWhatsApp(), vivos = new Set();
      for (const c of [...clientes]) {
        const codigo = c.compartir?.codigo;
        if (!codigo) continue;
        vivos.add(c.id);
        const e = compEstado[c.id] || {}, cred = await compDerivar(codigo);
        if (e.sid && e.sid !== cred.id) {   /* tenía otro código: el viejo deja de servir */
          const b = await syncLlamar({ accion: 'compBorrar', id: e.sid });
          if (!b.ok) { hayError = true; continue; }
        }
        const datos = { estudio, whatsapp, cliente: compartirRegistro(c) };
        const h = await compHuella(JSON.stringify(datos));
        if (e.sid === cred.id && e.h === h && !e.error) continue;
        const cifrado = await syncCifrar({ v: 1, tipo: 'cliente', fecha: new Date().toISOString(), ...datos }, cred.clave);
        const w = await syncLlamar({ accion: 'compEscribir', id: cred.id, datos: cifrado });
        compEstado[c.id] = w.ok ? { sid: cred.id, h, t: Date.now(), error: '' } : { sid: cred.id, h: '', t: e.t || 0, error: w.error || 'No se pudo subir.' };
        if (!w.ok) hayError = true;
        compGuardarEstado();
      }
      for (const [cid, e] of Object.entries(compEstado)) {   /* clientes borrados o que se dejaron de compartir */
        if (vivos.has(cid)) continue;
        if (e && e.sid) { const b = await syncLlamar({ accion: 'compBorrar', id: e.sid }); if (!b.ok) { hayError = true; continue; } }
        delete compEstado[cid]; compGuardarEstado();
      }
    } while (_compOtraVez); } catch (e) { console.error(e); hayError = true; }
    finally {
      _compEnCurso = null; _compOtraVez = false;
      if (document.getElementById('modal-compartir')?.classList.contains('modal-open')) renderModalCompartir();
      if (hayError) compProgramar(60000);
    }
  })();
  return _compEnCurso;
}

/* ── PC: ventana "Compartir con el cliente" ── */
let _compClienteId = null;
function abrirModalCompartir() {
  cerrarMenus?.();
  _compClienteId = clienteActualId;
  if (!getCliente(_compClienteId)) return;
  renderModalCompartir();
  abrirModal('modal-compartir');
}
function cerrarModalCompartir() { cerrarModal('modal-compartir'); }
function compInstrucciones(c) {
  const est = compNombreEstudio();
  return `Hola${c.ficha?.razonSocial ? ' ' + String(c.ficha.razonSocial).split(/\s+/)[0] : ''}! Para ver tu seguimiento del Monotributo en el celular, tocá este link (en iPhone, abrilo con Safari):\n` +
    `${compLinkCliente(c.compartir.codigo)}\n` +
    `Para tenerla como app: menú del navegador → "Instalar app" o "Agregar a la pantalla principal".\n` +
    `Es solo para que lo veas; los cambios los cargo yo.${est ? '\n' + est : ''}`;
}
function renderModalCompartir() {
  const cuerpo = document.getElementById('modal-compartir-cuerpo'), c = getCliente(_compClienteId);
  if (!cuerpo || !c) return;
  const nombre = esc(c.ficha?.razonSocial || 'este cliente');
  let h;
  if (!c.compartir?.codigo) {
    h = `<p class="sync-texto"><strong>${nombre}</strong> puede ver en su celular su propio seguimiento: la categoría, el semáforo del tope, deudas, vencimientos y cuotas. El Asesor, la recategorización y las recomendaciones quedan para vos.</p>
      <ul class="sync-lista">
        <li><i class="ti ti-eye"></i><span><strong>Solo puede mirar.</strong> Los cambios los seguís cargando vos y le llegan solos.</span></li>
        <li><i class="ti ti-lock"></i><span>Ve <strong>solo su ficha</strong>, cifrada con un código propio. No ve a otros clientes, tus notas internas ni la clave fiscal.</span></li>
        <li><i class="ti ti-plug-connected-x"></i><span>Le podés <strong>cortar el acceso</strong> cuando quieras.</span></li>
      </ul>
      <div class="sync-acciones"><button type="button" class="btn btn-primary" id="btn-comp-generar" onclick="compGenerar()"><i class="ti ti-share"></i> Generar su link</button></div>
      <p class="sync-nota"><i class="ti ti-device-mobile-message"></i><span>O que te lo pida él: abre ${esc(APP_WEB_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''))}, pone su CUIT y toca <strong>Pedir acceso</strong>. Te aparece acá en la PC para permitirlo o rechazarlo.</span></p>`;
  } else {
    const e = compEstado[c.id] || {};
    const est = e.error ? `<div class="comp-estado mal"><i class="ti ti-cloud-off"></i> ${esc(e.error)} Se reintenta solo.</div>`
      : (e.h && e.t) ? `<div class="comp-estado"><i class="ti ti-cloud-check"></i> Al día en su celular · subido ${esc(syncHaceCuanto(e.t))}</div>`
      : `<div class="comp-estado espera"><i class="ti ti-loader-2 gira"></i> Subiendo su seguimiento…</div>`;
    h = `${est}
      <p class="sync-texto">Mandale el mensaje con su link: lo toca en el celular y ya ve su seguimiento. Si prefiere escribirlo, su código es:</p>
      <div class="sync-codigo" aria-label="Código del cliente">${esc(syncFormatearCodigo(c.compartir.codigo))}</div>
      <div class="comp-copiar">
        <button type="button" class="btn btn-primary btn-sm" onclick="compCopiar(true)"><i class="ti ti-message"></i> Copiar mensaje con el link</button>
        <button type="button" class="btn btn-secondary btn-sm" onclick="compCopiar(false)"><i class="ti ti-copy"></i> Copiar código</button>
      </div>
      <p class="sync-nota"><i class="ti ti-shield-lock"></i> Con este link o código se ve solo la ficha de ${nombre}. Mandáselo solo a él.</p>
      <div class="sync-peligro"><span></span><button type="button" class="btn-link peligro" onclick="compCortar()">Cortarle el acceso</button></div>`;
  }
  h += `<div class="comp-ajuste">
      <label for="comp-nombre">Tu nombre para los clientes (aparece en su app: "Lo lleva …")</label>
      <input type="text" id="comp-nombre" class="form-control" placeholder="${esc(remitenteDeFirma(leerConfigNotif().firma) || 'Ej: Contador Juan Pérez')}" value="${esc(String(leerConfigNotif().nombreParaClientes || ''))}" maxlength="60" onchange="compGuardarNombre(this.value)">
      <label for="comp-whatsapp" style="margin-top:12px">Tu WhatsApp para que te consulten (lo ven todos tus clientes compartidos)</label>
      <input type="tel" id="comp-whatsapp" class="form-control" placeholder="Ej: 221 123-4567" value="${esc(compWhatsApp())}" maxlength="25" onchange="compGuardarWhatsApp(this.value)">
    </div>`;
  setHTML(cuerpo, h);
}
async function compCopiar(conInstrucciones) {
  const c = getCliente(_compClienteId);
  if (!c?.compartir?.codigo) return;
  const txt = conInstrucciones ? compInstrucciones(c) : syncFormatearCodigo(c.compartir.codigo);
  try { await navigator.clipboard.writeText(txt); mostrarToast(conInstrucciones ? 'Mensaje copiado: pegalo en el chat con tu cliente.' : 'Código copiado.', 'success'); }
  catch (e) { mostrarToast('No se pudo copiar. Seleccioná el código y copialo a mano.', 'danger'); }
}
async function compGenerar() {
  const c = getCliente(_compClienteId);
  if (!c) return;
  if (bloqueadoPorPausa('compartirlo')) return;
  const b = document.getElementById('btn-comp-generar');
  if (b) { b.disabled = true; setHTML(b, '<i class="ti ti-loader-2 gira"></i> Generando…'); }
  c.compartir = { codigo: syncNuevoCodigo(8), desde: fechaHoyISO() };   /* si quedó una copia vieja, compSubir la borra */
  guardarClientes();
  renderModalCompartir();
  renderCabeceraCliente(c);
  await compSubir();
}
function compCortar() {
  const c = getCliente(_compClienteId);
  if (!c) return;
  cerrarModalCompartir();
  pedirConfirmacion(`${c.ficha?.razonSocial || 'El cliente'} deja de ver su seguimiento: su código deja de funcionar y se borra su copia de la nube. Si después querés volver a compartirlo, se genera un código nuevo.`,
    () => _compCortar(c.id), { texto: 'Cortar acceso', icono: 'ti-plug-connected-x' });
}
async function _compCortar(cid) {
  const c = getCliente(cid);
  if (!c?.compartir?.codigo) return;
  const ids = new Set([(await compDerivar(c.compartir.codigo)).id]);
  if (compEstado[cid]?.sid) ids.add(compEstado[cid].sid);
  for (const id of ids) {
    const r = await syncLlamar({ accion: 'compBorrar', id });
    if (!r.ok) { mostrarToast((r.error || 'No se pudo cortar el acceso.') + ' Probá de nuevo con internet.', 'danger'); return; }
  }
  delete c.compartir; delete compEstado[cid]; compGuardarEstado();
  guardarClientes();
  if (clienteActualId === cid) renderCabeceraCliente(c);
  mostrarToast(`Listo: ${c.ficha?.razonSocial || 'el cliente'} ya no puede ver su seguimiento.`, 'success');
}

/* ── celular del cliente ── */
async function compCargarCredencial() { try { const c = await _syncIDBHacer('readonly', st => st.get('compartido')); return c && c.id && c.clave ? c : null; } catch (e) { return null; } }
async function compGuardarCredencial(cred) { await _syncIDBHacer('readwrite', st => cred ? st.put({ id: cred.id, clave: cred.clave }, 'compartido') : st.delete('compartido')); }
let _compSaliendo = false;   /* al salir no se vuelve a guardar nada (si no, al recargar seguiría en modo cliente) */
function compGuardarVista() { if (_compSaliendo) return; try { localStorage.setItem(COMP_CLI_KEY, JSON.stringify(compVista)); } catch (e) {} }
function compPintarBarra(fase) {
  const el = document.getElementById('cliente-barra');
  if (!el || !modoCliente) return;
  el.hidden = false;
  const est = compVista.datos?.estudio;
  const estado = fase === 'actualizando' ? '<span>Actualizando…</span>'
    : compVista.error ? `<span class="mal">${esc(compVista.error)}</span>`
    : `<span>${est ? 'Lo lleva ' + esc(est) + ' · ' : ''}Actualizado ${esc(syncHaceCuanto(compVista.ultima || Date.now()))}</span>`;
  setHTML(el, `<i class="ti ti-eye"></i>
    <div><strong>Tu seguimiento del Monotributo</strong>${estado}</div>
    <div class="cliente-barra-acc">
      <button type="button" class="btn btn-secondary btn-sm btn-solo-icono" onclick="compRefrescar()" title="Actualizar" aria-label="Actualizar"><i class="ti ti-refresh${fase === 'actualizando' ? ' gira' : ''}"></i></button>
      <button type="button" class="btn-link" onclick="compSalir()">Salir</button>
    </div>`);
}
let _compRefrescando = null;
function compRefrescar() {
  if (!modoCliente) return Promise.resolve();
  if (_compRefrescando) return _compRefrescando;
  compPintarBarra('actualizando');
  _compRefrescando = (async () => {
    await null;
    try {
      const cred = await compCargarCredencial();
      if (!cred) { await _compSalir('Este celular ya no tiene el código guardado. Volvé a vincularlo con el código que te pasó tu contador.'); return; }
      const r = await syncLlamar({ accion: 'compLeer', id: cred.id, desde: compVista.rev });
      if (!r.ok) { compVista.error = r.error || 'No se pudo actualizar.'; return; }
      compVista.error = '';
      if (r.igual) { compVista.ultima = Date.now(); return; }
      if (!r.datos) { await _compSalir(`${compVista?.datos?.estudio || 'Tu contador'} dejó de compartir este seguimiento.`); return; }
      const p = await syncDescifrar(r.datos, cred.clave);
      if (!p || !p.cliente) throw new Error('datos');
      compVista = { rev: r.rev, datos: { estudio: p.estudio || '', whatsapp: p.whatsapp || '', cliente: p.cliente, fecha: p.fecha || '' }, ultima: Date.now(), error: '' };
      clientes = [normalizarCliente(p.cliente)].filter(Boolean);
      _memoLimpiar();
      if (clientes[0]) {
        if (clienteActualId !== clientes[0].id) abrirDashboard(clientes[0].id); else renderClienteActual();
        renderNotificaciones?.();
      }
    } catch (e) { compVista.error = 'No se pudo actualizar. Se reintenta solo.'; }
    finally { compGuardarVista(); _compRefrescando = null; compPintarBarra(); }
  })();
  return _compRefrescando;
}
function compSalir() {
  pedirConfirmacion('Se quita tu seguimiento de este celular. Para volver a verlo vas a necesitar el código que te pasó tu contador.', () => _compSalir(''), { texto: 'Quitar de este celular', icono: 'ti-logout' });
}
async function _compSalir(aviso) {
  _compSaliendo = true;
  try { await compGuardarCredencial(null); } catch (e) {}
  try { localStorage.removeItem(COMP_CLI_KEY); if (aviso) sessionStorage.setItem('monocontrol_comp_aviso', aviso); } catch (e) {}
  location.reload();
}
function compIniciar() {
  if (!modoCliente) {
    const aviso = sessionStorage.getItem('monocontrol_comp_aviso');
    if (aviso) { sessionStorage.removeItem('monocontrol_comp_aviso'); setTimeout(() => mostrarToast(aviso, 'info'), 600); }
    compProgramar(6000);   /* PC: pone al día lo compartido al abrir */
    return;
  }
  document.body.classList.add('modo-cliente');
  compPintarBarra();
  compRefrescar();
  /* se pone al día al abrir, al volver a la app, al recuperar internet y cada 10 minutos con la app a la vista */
  setInterval(() => { if (document.visibilityState === 'visible') compRefrescar(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Date.now() - (compVista.ultima || 0) > 60000) compRefrescar(); });
  window.addEventListener('online', () => compRefrescar());
  setInterval(() => { if (!_compRefrescando) compPintarBarra(); }, 60000);
}

/* ── PEDIDOS DE ACCESO ──
   Otra forma de compartir, sin pasar códigos: el cliente abre la app en su celular, pone su CUIT y toca
   "Pedir acceso". En la PC del contador aparece el pedido con [Permitir] [Rechazar].
   - El celular arma un par de claves (ECDH P-256; la privada no se puede exportar) y manda solo la pública.
   - Al permitir, la PC genera (si hace falta) el código de 8 letras del cliente, sube su seguimiento y le
     manda ese código cifrado para la clave pública del celular: el servicio guarda un sobre que no puede abrir.
   - Las dos pantallas muestran el mismo número de 4 cifras (sale de la clave pública): si el contador duda,
     le pregunta al cliente qué número ve antes de permitir.
   - Si el contador rechaza, o pasan 48 horas, el pedido se borra. */
const ACC_ALG = { name: 'ECDH', namedCurve: 'P-256' };
async function accPubB64(par) { return _syncB64(new Uint8Array(await crypto.subtle.exportKey('raw', par.publicKey))); }
async function accClaveComun(privada, pubB64) {
  const pub = await crypto.subtle.importKey('raw', _syncDesdeB64(pubB64), ACC_ALG, false, []);
  return crypto.subtle.deriveKey({ name: 'ECDH', public: pub }, privada, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function accVerificacion(pubB64) { const h = new Uint8Array(await crypto.subtle.digest('SHA-256', _syncDesdeB64(pubB64))); return String(((h[0] << 8) | h[1]) % 10000).padStart(4, '0'); }
function accCuitLimpio(t) { return String(t || '').replace(/\D/g, ''); }
function accCuitFormato(d) { d = accCuitLimpio(d); return d.length === 11 ? `${d.slice(0, 2)}-${d.slice(2, 10)}-${d.slice(10)}` : d; }

/* ── celular: pedir y esperar ── */
let _accPedido = null, _accTimer = null, _accMensaje = '';
async function accCargarPedido() { try { const p = await _syncIDBHacer('readonly', st => st.get('pedido')); return p && p.pid && p.privada ? p : null; } catch (e) { return null; } }
async function accBorrarPedido() { _accPedido = null; clearInterval(_accTimer); _accTimer = null; await _syncIDBHacer('readwrite', st => st.delete('pedido')); }
function accRenderPedido() {
  if (_accPedido) return `<div class="acc-espera">
      <i class="ti ti-loader-2 gira"></i>
      <div><strong>Pedido enviado a tu contador</strong><span>Cuando lo permita, tu seguimiento aparece acá solo. Podés cerrar la app y volver más tarde.</span></div>
    </div>
    <p class="sync-texto">Si te lo pregunta, tu número de verificación es:</p>
    <div class="sync-codigo acc-verif" aria-label="Número de verificación">${esc(_accPedido.verif)}</div>
    <p class="sync-nota">CUIT ${esc(accCuitFormato(_accPedido.cuit))} · <button type="button" class="btn-link" onclick="accCancelar()">Cancelar el pedido</button></p>`;
  return `${_accMensaje ? `<p class="sync-nota acc-mensaje">${esc(_accMensaje)}</p>` : ''}
    <p class="sync-texto"><strong>¿Sos cliente?</strong> Pedile acceso a tu contador: poné tu CUIT y él lo permite desde su programa.</p>
    <div class="form-group"><label for="acc-cuit-input">Tu CUIT</label>
      <input type="text" id="acc-cuit-input" class="sync-codigo-input" placeholder="20-12345678-9" autocomplete="off" inputmode="numeric" maxlength="13"></div>
    <p class="sync-nota" id="acc-error" hidden></p>
    <div class="sync-acciones"><button type="button" class="btn btn-primary" id="btn-acc-pedir" onclick="accPedir()"><i class="ti ti-send"></i> Pedir acceso</button></div>
    <details class="acc-codigo">
      <summary>Tengo un código</summary>
      <p class="sync-texto">El que te pasó tu contador, o el de <strong>⋯ → PC y celular</strong> del programa de la PC.</p>
      <div class="form-group"><label for="sync-codigo-input">Código de vinculación</label>
        <input type="text" id="sync-codigo-input" class="sync-codigo-input" placeholder="XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" maxlength="29"></div>
      <p class="sync-nota" id="sync-vincular-error" hidden></p>
      <div class="sync-acciones"><button type="button" class="btn btn-secondary" id="btn-sync-vincular" onclick="syncVincular()"><i class="ti ti-link"></i> Vincular</button></div>
    </details>`;
}
async function accPedir() {
  const inp = document.getElementById('acc-cuit-input'), err = document.getElementById('acc-error'), b = document.getElementById('btn-acc-pedir');
  const cuit = accCuitLimpio(inp?.value);
  const error = (t) => { if (err) { err.textContent = t; err.hidden = false; } };
  if (cuit.length !== 11) { error('El CUIT tiene 11 números. Revisalo y probá de nuevo.'); return; }
  if (err) err.hidden = true;
  if (b) { b.disabled = true; setHTML(b, '<i class="ti ti-loader-2 gira"></i> Enviando…'); }
  try {
    const par = await crypto.subtle.generateKey(ACC_ALG, false, ['deriveKey']);
    const pub = await accPubB64(par);
    const pid = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');
    const r = await syncLlamar({ accion: 'accesoPedir', pid, cuit, pub });
    if (!r.ok) throw new Error(/inválid|desconocida|no autorizado/i.test(r.error || '') ? 'Tu contador todavía no tiene activados los pedidos de acceso. Pedile el link.' : r.error);
    const pedido = { pid, cuit, privada: par.privateKey, verif: await accVerificacion(pub), t: Date.now() };
    await _syncIDBHacer('readwrite', st => st.put(pedido, 'pedido'));
    _accPedido = pedido; _accMensaje = '';
    accEsperar();
    renderModalSync();
  } catch (e) {
    error(e.message || 'No se pudo enviar el pedido.');
    if (b) { b.disabled = false; setHTML(b, '<i class="ti ti-send"></i> Pedir acceso'); }
  }
}
function accCancelar() { accBorrarPedido().catch(() => {}).finally(() => { _accMensaje = ''; renderModalSync(); }); }
function accEsperar() {
  clearInterval(_accTimer);
  _accTimer = setInterval(() => { if (document.visibilityState === 'visible') accConsultar(); }, 3000);
}
let _accConsultando = false;
async function accConsultar() {
  if (!_accPedido || _accConsultando) return;
  _accConsultando = true;
  try {
    const p = _accPedido;
    const r = await syncLlamar({ accion: 'accesoEstado', pid: p.pid });
    if (!r.ok || r.estado === 'pendiente' || _accPedido !== p) return;
    if (r.estado === 'permitido' && r.sobre && r.pub) {
      const clave = await accClaveComun(p.privada, r.pub);
      const todo = _syncDesdeB64(r.sobre);
      const codigo = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: todo.subarray(0, 12) }, clave, todo.subarray(12)));
      if (await compVincularCodigo(syncNormalizarCodigo(codigo))) return;
      _accMensaje = 'Tu contador te dio acceso, pero tu seguimiento todavía no terminó de subirse. Pedíselo de nuevo en un rato.';
    } else _accMensaje = r.estado === 'rechazado' ? 'Tu contador no permitió el acceso. Si fue un error, escribile y volvé a pedirlo.' : 'El pedido venció sin respuesta. Podés volver a pedirlo.';
    await accBorrarPedido();
    if (!document.getElementById('modal-sync')?.classList.contains('modal-open')) abrirModalSync(); else renderModalSync();
  } catch (e) { console.error('Pedido de acceso:', e); }
  finally { _accConsultando = false; }
}

/* ── PC: pedidos que llegan ── */
let accPedidos = [], _accVistos = new Set(), _accRevisando = false;
async function accRevisar() {
  if (!window.monoSync || modoCliente || _accRevisando) return;
  _accRevisando = true;
  try {
    const r = await syncLlamar({ accion: 'accesoListar' });
    if (!r.ok || !Array.isArray(r.pedidos)) return;
    const lista = [];
    for (const p of r.pedidos) {
      if (!/^[a-f0-9]{32}$/.test(p.pid || '') || !p.pub) continue;
      lista.push({ ...p, verif: await accVerificacion(p.pub), cliente: clientes.find(c => accCuitLimpio(c.ficha?.cuit) === p.cuit) || null });
    }
    const nuevos = lista.filter(p => !_accVistos.has(p.pid));
    nuevos.forEach(p => _accVistos.add(p.pid));
    accPedidos = lista;
    accPintar();
    if (nuevos.length) mostrarToast(nuevos.length === 1 ? `${nuevos[0].cliente?.ficha?.razonSocial || 'Alguien'} pide ver su seguimiento en el celular.` : `${nuevos.length} pedidos de acceso nuevos.`, 'info');
  } catch (e) { console.error('Pedidos de acceso:', e); }
  finally { _accRevisando = false; }
}
function accPintar() {
  let el = document.getElementById('acc-pedidos');
  if (!el) { el = document.createElement('div'); el.id = 'acc-pedidos'; el.className = 'acc-pedidos'; el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
  if (!accPedidos.length) { el.hidden = true; setHTML(el, ''); return; }
  el.hidden = false;
  setHTML(el, accPedidos.map(p => {
    const quien = p.cliente ? `<strong>${esc(p.cliente.ficha?.razonSocial || 'Cliente')}</strong> pide ver su seguimiento en el celular`
      : `<strong>CUIT ${esc(accCuitFormato(p.cuit))}</strong> pidió acceso, pero <strong>no está en tu cartera</strong>`;
    return `<div class="acc-card" data-pid="${esc(p.pid)}">
      <div class="acc-card-tit"><i class="ti ti-device-mobile-message"></i><span>${quien}</span></div>
      <div class="acc-card-det">CUIT ${esc(accCuitFormato(p.cuit))} · ${esc(syncHaceCuanto(p.t))} · número en su pantalla: <strong>${esc(p.verif)}</strong></div>
      <div class="acc-card-acc">
        <button type="button" class="btn btn-secondary btn-sm" onclick="accResponder('${esc(p.pid)}', false)">Rechazar</button>
        ${p.cliente ? `<button type="button" class="btn btn-primary btn-sm" onclick="accResponder('${esc(p.pid)}', true)"><i class="ti ti-check"></i> Permitir</button>` : ''}
      </div>
    </div>`;
  }).join(''));
}
async function accResponder(pid, permitir) {
  const p = accPedidos.find(x => x.pid === pid);
  if (!p) return;
  const card = document.querySelector(`.acc-card[data-pid="${pid}"]`);
  card?.querySelectorAll('button').forEach(b => { b.disabled = true; });
  try {
    let extra = {};
    if (permitir) {
      const c = getCliente(p.cliente?.id);
      if (!c) throw new Error('Ese cliente ya no está en tu cartera.');
      if (c.pausado?.activo) throw new Error(`${c.ficha?.razonSocial || 'El cliente'} está pausado: reactivalo para compartirle su seguimiento.`);
      if (!c.compartir?.codigo) { c.compartir = { codigo: syncNuevoCodigo(8), desde: fechaHoyISO() }; guardarClientes(); }
      await compSubir();
      if (compEstado[c.id]?.error || !compEstado[c.id]?.h) throw new Error('No se pudo subir su seguimiento: ' + (compEstado[c.id]?.error || 'probá de nuevo.'));
      const par = await crypto.subtle.generateKey(ACC_ALG, false, ['deriveKey']);
      const clave = await accClaveComun(par.privateKey, p.pub);
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const cif = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, clave, new TextEncoder().encode(c.compartir.codigo)));
      const sobre = new Uint8Array(12 + cif.length); sobre.set(iv); sobre.set(cif, 12);
      extra = { sobre: _syncB64(sobre), pub: await accPubB64(par) };
      if (clienteActualId === c.id) renderCabeceraCliente(c);
    }
    const r = await syncLlamar({ accion: 'accesoResponder', pid, permitir, ...extra });
    if (!r.ok) throw new Error(r.error);
    accPedidos = accPedidos.filter(x => x.pid !== pid); accPintar();
    mostrarToast(permitir ? `Listo: ${p.cliente.ficha?.razonSocial || 'tu cliente'} ya puede ver su seguimiento.` : 'Pedido rechazado.', 'success');
  } catch (e) {
    card?.querySelectorAll('button').forEach(b => { b.disabled = false; });
    mostrarToast(e.message || 'No se pudo responder el pedido.', 'danger');
  }
}

function accIniciar() {
  if (modoCliente) return;
  if (window.monoSync) {   /* PC: revisa los pedidos al abrir, cada minuto y al volver a la ventana */
    setTimeout(accRevisar, 8000);
    let _accUltima = 0;   /* con la ventana a la vista cada 15 segundos; escondida (junto al reloj), cada minuto */
    setInterval(() => { const cada = document.visibilityState === 'visible' ? 15000 : 60000; if (Date.now() - _accUltima >= cada) { _accUltima = Date.now(); accRevisar(); } }, 5000);
    window.addEventListener('focus', () => setTimeout(accRevisar, 500));
    return;
  }
  /* celular: link con el código (lo manda el contador: lo toca y listo) */
  const m = String(location.hash || '').match(/[#&]c=([0-9A-Za-z-]{8,29})/);
  if (m) {
    history.replaceState(null, '', location.pathname + location.search);
    const codigo = syncNormalizarCodigo(m[1]);
    if (syncCodigoValido(codigo)) {
      mostrarToast('Abriendo tu seguimiento…', 'info');
      compVincularCodigo(codigo).then(ok => { if (!ok) mostrarToast('Ese link ya no sirve: pedile uno nuevo a tu contador.', 'danger'); })
        .catch(e => mostrarToast(e.message || 'No se pudo abrir el link.', 'danger'));
      return;
    }
  }
  /* un pedido que quedó esperando: se sigue consultando */
  accCargarPedido().then(p => {
    if (!p || syncCred) return;
    _accPedido = p; accEsperar(); accConsultar();
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && _accPedido) accConsultar(); });
}

/* ── TABLAS EN EL CELULAR ──
   En pantallas angostas las tablas de más de 3 columnas se muestran como tarjetas (ver CSS "tabla-tarjetas"):
   acá se le pone a cada celda el título de su columna. Se repite solo cuando cambia la pantalla. */
const _celuAngosto = window.matchMedia('(max-width: 720px)');
function etiquetarTablasCelu() {
  if (!_celuAngosto.matches) return;
  document.querySelectorAll('.vista table:not(#tabla-directorio):not(.dir-tabla)').forEach(t => {
    const filaTit = t.tHead?.rows[t.tHead.rows.length - 1];
    if (!filaTit) return;
    const titulos = [];
    for (const th of filaTit.cells) for (let k = 0; k < (th.colSpan || 1); k++) titulos.push(th.textContent.replace(/\s+/g, ' ').trim());
    if (titulos.length <= 3) return;
    t.classList.add('tabla-tarjetas');
    for (const sec of [...t.tBodies, ...(t.tFoot ? [t.tFoot] : [])]) for (const tr of sec.rows) {
      let col = 0;
      for (const td of tr.cells) {
        const et = td.colSpan > 1 ? '' : (titulos[col] || '');
        if (td.getAttribute('data-label') !== et) td.setAttribute('data-label', et);
        col += td.colSpan || 1;
      }
    }
  });
}
let _celuTablasTimer = null;
const _celuProgramar = () => { if (_celuAngosto.matches && !_celuTablasTimer) _celuTablasTimer = setTimeout(() => { _celuTablasTimer = null; etiquetarTablasCelu(); }, 30); };
new MutationObserver(_celuProgramar).observe(document.getElementById('vista-dashboard'), { childList: true, subtree: true });
_celuAngosto.addEventListener?.('change', _celuProgramar);

/* ── INIT ── */
document.getElementById('logo-bienvenida').src = LOGO_MC_DATAURI;
document.getElementById('logo-header-mc').src = LOGO_MC_DATAURI;
document.getElementById('header-anio').textContent = 'Ejercicio ' + new Date().getFullYear();
renderTablaIPC();
cargarClientes();
/* Programa de la PC con el almacenamiento vacío (ni clientes ni la marca de primer uso): antes de sembrar el
   ejemplo se busca la copia automática más nueva. Si tiene clientes reales, se recuperan (Chromium a veces
   arranca con el almacenamiento en blanco si se cierra y se abre muy rápido). */
const _almacenVacio = !modoCliente && !!window.monoApp?.ultimaCopia && (() => { try { return localStorage.getItem(STORAGE_KEY) === null && localStorage.getItem('monocontrol_seed_v1') === null; } catch (e) { return false; } })();
async function recuperarDeCopiaAuto() {
  let recuperados = 0, info = null;
  try {
    const r = await window.monoApp.ultimaCopia();
    if (r?.ok && r.json) {
      const d = JSON.parse(String(r.json).replace(/^﻿/, ''));
      const lista = (Array.isArray(d?.clientes) ? d.clientes : []).map(normalizarCliente).filter(c => c && !c.esEjemplo && !/CLIENTE DE EJEMPLO/i.test(c.ficha?.razonSocial || ''));
      const ya = new Set(clientes.map(c => c.id));
      const nuevos = lista.filter(c => !ya.has(c.id));
      if (nuevos.length) { clientes = clientes.concat(nuevos); recuperados = nuevos.length; info = r; }
    }
  } catch (e) { console.error('Recuperar de la copia automática:', e); }
  if (recuperados) {
    try { localStorage.setItem('monocontrol_seed_v1', '1'); } catch (e) {}
    guardarClientes();
    generarCuotasAutomaticas();
    renderBienvenidaKPIs(); mostrarInicio();
    const cuando = info.fecha ? new Date(info.fecha).toLocaleString('es-AR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
    mostrarToast(`Se recuperaron ${recuperados} cliente${recuperados === 1 ? '' : 's'} de la copia automática${cuando ? ' del ' + cuando : ''}.`, 'success');
  } else if (!clientes.length) {
    sembrarClienteEjemplo(); generarCuotasAutomaticas(); renderBienvenidaKPIs(); mostrarInicio();
  }
}
/* Tu nombre y tu WhatsApp para los clientes: si faltan acá pero están en la copia automática, se recuperan. */
async function recuperarAjustesDeCopia() {
  try {
    const cfg = leerConfigNotif();
    if (cfg.nombreParaClientes && cfg.whatsapp) return;
    const r = await window.monoApp.ultimaCopia();
    const a = r?.ok && r.json ? JSON.parse(String(r.json).replace(/^﻿/, '')).ajustes : null;
    if (!a) return;
    let cambio = false;
    if (!cfg.nombreParaClientes && a.nombreParaClientes) { cfg.nombreParaClientes = String(a.nombreParaClientes).slice(0, 60); cambio = true; }
    if (!cfg.whatsapp && a.whatsapp) { cfg.whatsapp = String(a.whatsapp).replace(/[^\d +()-]/g, '').slice(0, 25); cambio = true; }
    if (cambio) { escribirConfigNotif(cfg); compProgramar(2000); }
  } catch (e) { console.error('Recuperar ajustes de la copia:', e); }
}
if (!modoCliente && window.monoApp?.ultimaCopia) setTimeout(recuperarAjustesDeCopia, 0);
if (!modoCliente) {   /* en el celular de un cliente no se siembra, no se completa nada ni se hacen copias */
  if (_almacenVacio) setTimeout(recuperarDeCopiaAuto, 0); else sembrarClienteEjemplo();
  generarCuotasAutomaticas();
  if (clientes.reduce((n, c) => n + clasificarGastosAuto(c), 0)) guardarClientes();   /* gastos "a confirmar" que ya se pueden clasificar solos */
  if (leerCopiaAuto()?.fecha !== fechaHoyISO()) programarCopiaAuto(8000);   /* la copia del día, aunque hoy no se cambie nada */
  /* si la app queda abierta de un día para otro (junto al reloj), la copia del día nuevo se hace igual */
  setInterval(() => { if (leerCopiaAuto()?.fecha !== fechaHoyISO() && !_copiaAutoTimer) programarCopiaAuto(1000); }, 60 * 60 * 1000);
}
syncTomarHuellas();   /* desde acá, cada cambio queda anotado para sincronizar */
renderBienvenidaKPIs();
if (modoCliente) document.body.classList.add('modo-cliente');
mostrarInicio();
actualizarIPCVivo(false);
if (!modoCliente) syncIniciar();
compIniciar();
accIniciar();   /* en segundo plano: deja el dato del INDEC listo para la pestaña IPC y el resumen por mail */

/* ── AUTOGUARDADO ROBUSTO ──
   Casi todas las acciones ya llaman a guardarClientes() al confirmar cada
   modal, pero estas dos redes de seguridad evitan perder cambios si algún
   flujo se saltea ese guardado o si el usuario cierra la pestaña de golpe:
   1) un guardado periódico de respaldo cada 15s (barato: solo escribe si
      hay algo en memoria), y 2) un último intento de guardado al cerrar. */
let _hayActividad = false;
['pointerdown', 'keydown', 'input', 'change'].forEach(ev => document.addEventListener(ev, ()=>{ _hayActividad = true; }, { capture: true, passive: true }));
function _guardarSiHuboActividad() {
  if (!_hayActividad || !clientes.length) return;  _hayActividad = false;
  if (!guardarClientes()) _hayActividad = true;   /* si falló, se reintenta en el próximo ciclo */
}
setInterval(()=>{ if (!document.hidden) _guardarSiHuboActividad(); }, 15000);
document.addEventListener('visibilitychange', ()=>{ if (document.hidden) _guardarSiHuboActividad(); });
window.addEventListener('pagehide', _guardarSiHuboActividad);
window.addEventListener('beforeunload', _guardarSiHuboActividad);

/* ── LISTENERS DELEGADOS (uno solo por lista, en vez de un onclick por fila) ── */
document.getElementById('tabla-directorio').addEventListener('click', e=>{
  const b = e.target.closest('[data-act]');
  if (!b) {
    /* un clic en cualquier parte de la fila abre al cliente (no hace falta apuntarle al botón "Ver"),
       salvo que se esté seleccionando texto (por ejemplo, para copiar el CUIT) */
    const fila = e.target.closest('tr[data-cid]');
    if (fila && !String(window.getSelection?.() || '')) abrirDashboard(fila.dataset.cid);
    return;
  }
  const id = b.dataset.id;
  if (b.dataset.act === 'ver') abrirDashboard(id);
  else if (b.dataset.act === 'pausar') togglePausaCliente(id);
  else if (b.dataset.act === 'eliminar') confirmarEliminar(id, getCliente(id)?.ficha?.razonSocial || 'este cliente');
});
document.getElementById('recat-inicio').addEventListener('click', e=>{
  const b = e.target.closest('[data-recat-cliente]');
  if (b) { abrirDashboard(b.dataset.recatCliente); activarTab('tab-recateg'); }
});
document.getElementById('notif-panel').addEventListener('click', e=>{
  /* los botones internos re-dibujan el panel: se frena el clic para que no lo cierre el "clic afuera" */
  const desc = e.target.closest('[data-descartar]');
  if (desc) { e.stopPropagation(); descartarAviso(desc.dataset.descartar); return; }
  if (e.target.closest('[data-descartar-todos]')) { e.stopPropagation(); descartarTodosLosAvisos(); return; }
  if (e.target.closest('[data-ver-descartados]')) { e.stopPropagation(); _verDescartados = !_verDescartados; renderNotificaciones(); return; }
  if (e.target.closest('[data-restaurar]')) { e.stopPropagation(); restaurarAvisos(); return; }
  const mail = e.target.closest('[data-mail]');
  if (mail) { enviarMailCliente(mail.dataset.mail); return; }
  if (e.target.closest('[data-resumen]')) { enviarResumenMail(); return; }
  const it = e.target.closest('.notif-item');
  if (it) irANotificacion(it.dataset.cid, it.dataset.tab);
});

/* Diccionario ES → EN (generado). Exactos: texto completo. Plantillas: {n} = parte variable. */
const I18N_EN_EXACTO = {"MC Monocontrol — Seguimiento de Monotributo":"MC Monocontrol — Monotributo Tracking","Asistente MC Monocontrol":"MC Monocontrol Assistant","Respuestas automáticas · tus datos siguen 100% en tu navegador":"Automatic answers · your data stays 100% in your browser","Para trámites oficiales, usá siempre":"For official procedures, always use",". Si tu duda es más específica, consultala con tu contador/a de confianza.":". If your question is more specific, check with your trusted accountant.","SEGUIMIENTO DE MONOTRIBUTO":"MONOTRIBUTO TRACKING","Control integral y profesional de tu cartera de monotributistas: categorías, facturación, vencimientos y proyecciones fiscales, gestionados con precisión desde un único panel.":"Comprehensive, professional control of your monotributo client portfolio: categories, billing, due dates and tax projections, managed with precision from a single dashboard.","Ingresar":"Enter","Clientes":"Clients","Alertas activas":"Active alerts","Al día":"Up to date","Seguimiento de Monotributo":"Monotributo Tracking","Inicio":"Home","PANEL DE SEGUIMIENTO":"TRACKING PANEL","Directorio de clientes":"Client directory","Plataforma profesional de seguimiento y control de monotributistas: topes, vencimientos, resultados y proyecciones, todo en un mismo lugar.":"Professional platform for tracking and controlling monotributo taxpayers: caps, due dates, results and projections, all in one place.","Agregar cliente":"Add client","Copia de seguridad":"Backup","Importar cliente":"Import client","Todavía no cargaste ningún cliente.":"You haven't added any clients yet.","Hacé clic en \"Agregar cliente\" para comenzar, o en \"Importar cliente\" si te pasaron un archivo con tus datos.":"Click \"Add client\" to get started, or \"Import client\" if you were given a file with your data.","Razón social / Nombre":"Business name / Name","Categoría":"Category","Actividad":"Activity","Estado":"Status","Acciones":"Actions","Carátula":"Client File","Ingresos y Gastos":"Income & Expenses","Recategorización":"Recategorization","Cuota Monotributo":"Monotributo Payment","Deudas":"Debts","Control ARCA":"ARCA Check","Ingresos Brutos":"Gross Income Tax","Herramientas de análisis":"Analysis tools","Asesor":"Advisor","Gastos Fijos":"Fixed Expenses","Resultados":"Results","Proyección IPC":"CPI Projection","Facturación 12 meses":"12-month billing","Suma de todo lo que facturaste en los últimos 12 meses. Es el número que ARCA compara contra el tope de tu categoría (no confundir con Ingresos Brutos, el impuesto provincial).":"Sum of everything you billed in the last 12 months. It's the figure ARCA compares against your category cap (not to be confused with Gross Income Tax, the provincial tax).","Categoría actual":"Current category","La letra (A a K) que define cuánto pagás por mes. Cuanto más facturás, más alta es tu categoría.":"The letter (A to K) that defines how much you pay per month. The more you bill, the higher your category.","Deuda pendiente":"Outstanding debt","Total de cuotas y obligaciones que figuran como no pagadas en la pestaña \"Deudas\".":"Total installments and obligations listed as unpaid in the \"Debts\" tab.","Resultado del mes":"Result for the month","Lo que ganaste este mes: tus ingresos menos tus gastos declarados para el mismo período.":"What you earned this month: your income minus your declared expenses for the same period.","Facturado año en curso":"Billed year to date","Total facturado desde el 1° de enero de este año. Sirve para anticipar si vas a cambiar de categoría.":"Total billed since January 1st of this year. Useful to anticipate whether you'll change category.","Obra social":"Health insurance","Según ficha del cliente":"Per client file","Accesos rápidos a ARCA":"ARCA quick links","Los trámites más consultados, con el link oficial para resolverlos en el momento.":"The most frequently consulted procedures, with the official link to resolve them right away.","¿Cómo saco mi Clave Fiscal?":"How do I get my Clave Fiscal (tax password)?","¿Qué categoría me corresponde?":"Which category applies to me?","¿Cómo me recategorizo?":"How do I recategorize?","¿Cómo emito una factura?":"How do I issue an invoice?","Ingresar al portal de ARCA":"Go to the ARCA portal","Semáforo de topes — cat.":"Cap traffic light — cat.","Verde: estás tranquilo. Amarillo: te acercás al tope de tu categoría, prestá atención. Rojo: superaste el 85% del tope; hablá con tu contador porque puede que tengas que recategorizarte.":"Green: you're fine. Yellow: you're approaching your category cap, pay attention. Red: you've exceeded 85% of the cap; talk to your accountant because you may need to recategorize.","Próximos vencimientos":"Upcoming due dates","Agregar":"Add","Obligación":"Obligation","Período":"Period","Vencimiento":"Due date","Importe":"Amount","¿Cómo se usa esta sección?":"How is this section used?","El asesor lee los datos que ya cargaste de este cliente (ingresos y gastos, deudas, Ingresos Brutos, cuenta corriente, gastos fijos y parámetros) y presenta primero un":"The advisor reads the data you've already entered for this client (income and expenses, debts, Gross Income Tax, current account, fixed expenses and parameters) and first presents an","resumen ejecutivo":"executive summary",": situación frente a la categoría, evolución de la facturación y acciones recomendadas. Si querés el detalle técnico completo en cuatro bloques (":": position relative to the category, billing trend and recommended actions. If you want the full technical detail in four blocks (","categoría y proyección":"category and projection","flujo de caja y rentabilidad":"cash flow and profitability","obligaciones fiscales":"tax obligations","previsión de impuestos":"tax forecast","), tocá \"Ver el informe técnico completo\".":"), tap \"View full technical report\".","Cuanto más al día estén los datos, más confiable es el diagnóstico. Para medir comisiones de cobro, gastos personales, ahorro y control cruzado con ARCA, completá":"The more up to date the data, the more reliable the diagnosis. To measure collection fees, personal expenses, savings and cross-checks with ARCA, complete","\"Datos complementarios\"":"\"Supplementary data\"",": son opcionales y quedan guardados solo en este navegador, igual que el resto.":": they're optional and are stored only in this browser, like everything else.","Importante:":"Important:","es una guía orientativa calculada con reglas simples, no una liquidación oficial ni un dictamen. Las proyecciones asumen que se mantiene el ritmo de facturación reciente, y las decisiones de recategorización, exclusión o cambio de régimen se confirman siempre con el contador y en":"this is an indicative guide calculated with simple rules, not an official assessment or opinion. Projections assume the recent billing pace continues, and recategorization, exclusion or regime-change decisions must always be confirmed with the accountant and on","Pausar":"Pause","Editar":"Edit","Exportar cliente":"Export client","Datos del cliente":"Client details","Situación impositiva":"Tax status","Claves y accesos":"Credentials and access","Observaciones generales":"General notes","Cuota monotributo":"Monotributo payment","es el pago mensual normal.":"is the regular monthly payment.","Deuda":"Debt","Plan de pagos":"Payment plan","son para períodos atrasados o cuotas de una moratoria.":"are for overdue periods or installments of a payment moratorium.","Si una obligación queda vencida (la fecha ya pasó y no está marcada como pagada), aparece en rojo acá y también como alerta en el Dashboard, para que no se te escape.":"If an obligation becomes overdue (the date has passed and it isn't marked as paid), it shows up in red here and also as an alert on the Dashboard, so you don't miss it.","Deudas impositivas y vencimientos":"Tax debts and due dates","Obligación / Impuesto":"Obligation / Tax","Tipo":"Type","Resumen de deuda":"Debt summary","Cargá todos los meses los ingresos y gastos reales del cliente con el botón":"Enter the client's actual income and expenses every month with the button","\"Cargar mes manual\"":"\"Enter month manually\"","o el lápiz de cada fila.":"or the pencil on each row.","¿Por qué importa?":"Why does it matter?","Los ingresos de los últimos 12 meses son justamente los que ARCA usa para decidir si el cliente tiene que cambiar de categoría. Si dejás meses sin cargar, el semáforo y las alertas del Dashboard no van a ser precisos.":"Income from the last 12 months is exactly what ARCA uses to decide whether the client has to change category. If you leave months blank, the traffic light and the Dashboard alerts won't be accurate.","Resultado mensual — últimos 12 meses":"Monthly result — last 12 months","Detalle mensual — ingresos y gastos":"Monthly detail — income and expenses","Cargar mes manual":"Enter month manually","Mes":"Month","Ingresos":"Income","Gastos":"Expenses","Resultado":"Result","Margen":"Margin","Hacé clic en el lápiz de cada fila para cargar o modificar ingresos y gastos.":"Click the pencil on each row to enter or edit income and expenses.","Panel de conciliación entre los":"Reconciliation panel between","gastos propios declarados":"self-declared expenses","y los":"and","gastos que ARCA detecta de forma sistémica":"expenses ARCA detects systemically",". Las diferencias significativas pueden generar controles automáticos.":". Significant differences may trigger automatic audits.","\"Importe propio\"":"\"Own amount\"","es lo que el cliente te dice que gastó o facturó.":"is what the client tells you they spent or billed.","\"Importe ARCA\"":"\"ARCA amount\"","es lo que el organismo detecta por sus propios cruces (bancos, tarjetas, proveedores).":"is what the agency detects through its own cross-checks (banks, cards, suppliers).","Si la diferencia marcada es grande (te la resalta en amarillo o rojo), conviene revisarla con el cliente antes de que ARCA haga un control de oficio.":"If the flagged difference is large (highlighted in yellow or red), it's best to review it with the client before ARCA runs an ex officio audit.","Importar facturas de gastos":"Import expense invoices","Arrastrá tus facturas acá o hacé clic para elegir uno o más archivos":"Drag your invoices here or click to choose one or more files","Admite CSV/TXT (hasta 2 MB) con columnas fecha, proveedor/concepto e importe, separadas por coma, punto y coma o tabulación. Si tenés un Excel (.xlsx), guardalo antes como CSV.":"Accepts CSV/TXT (up to 2 MB) with date, supplier/description and amount columns, separated by comma, semicolon or tab. If you have an Excel file (.xlsx), save it as CSV first.","Conciliación ARCA — gastos informados vs. detectados":"ARCA reconciliation — reported vs. detected expenses","\"Importe propio\" es lo que el cliente dice haber gastado. \"Importe ARCA\" es lo que el organismo detecta por sus propios cruces (bancos, tarjetas). Si la diferencia es grande, conviene revisarlo antes de que ARCA haga un control de oficio.":"\"Own amount\" is what the client says they spent. \"ARCA amount\" is what the agency detects through its own cross-checks (banks, cards). If the difference is large, it's best to review it before ARCA runs an ex officio audit.","Agregar registro":"Add record","Concepto":"Description","Importe propio ($)":"Own amount ($)","Importe ARCA ($)":"ARCA amount ($)","Diferencia ($)":"Difference ($)","Titularidad":"Holder","Imputación":"Allocation","Constatar un comprobante en ARCA":"Verify an invoice with ARCA","Estimación del impuesto provincial sobre los":"Estimate of the provincial tax on","— distinto de la facturación que se usa para el monotributo. Elegí el régimen (":"— different from the billing used for the monotributo. Choose the regime (","Convenio Multilateral, Local o Simplificado":"Multilateral Agreement, Local or Simplified",") y la jurisdicción para traer una alícuota de referencia.":") and the jurisdiction to get a reference rate.","el cliente factura en una sola provincia (o CABA).":"the client bills in a single province (or CABA).","Convenio Multilateral:":"Multilateral Agreement:","factura en más de una jurisdicción y su contador distribuye la base imponible por coeficientes; acá podés calcular la porción de una jurisdicción a la vez.":"bills in more than one jurisdiction and the accountant allocates the tax base by coefficients; here you can calculate one jurisdiction's share at a time.","Simplificado:":"Simplified:","algunas provincias ofrecen un régimen de cuota fija según categoría, en vez de aplicar un %.":"some provinces offer a fixed-fee regime by category instead of applying a %.","Tocá":"Tap","\"Traer facturación del período\"":"\"Pull billing for the period\"","para completar automáticamente el monto facturado de ese mes, tal cual está cargado en la pestaña \"Ingresos y Gastos\".":"to automatically fill in the amount billed that month, exactly as entered in the \"Income & Expenses\" tab.","las alícuotas que sugiere la app son valores generales orientativos — siempre pueden variar según la actividad puntual del cliente. Esto es una plantilla enunciativa: la liquidación real se hace por fuera, en ARCA (Convenio Multilateral) o en la Agencia de Recaudación de cada provincia.":"the rates suggested by the app are general indicative values — they may always vary depending on the client's specific activity. This is an illustrative template: the actual assessment is done separately, on ARCA (Multilateral Agreement) or with each province's Revenue Agency.","Cálculos de Ingresos Brutos por período":"Gross Income Tax calculations by period","Nuevo cálculo":"New calculation","Régimen":"Regime","Jurisdicción":"Jurisdiction","Facturación":"Billing","Alícuota / Cuota":"Rate / Fee","Monto estimado":"Estimated amount","Valores enunciativos, no constituyen una liquidación oficial. Verificalos siempre en":"Illustrative values, not an official assessment. Always verify them on","(Convenio Multilateral) o en la agencia de rentas provincial correspondiente.":"(Multilateral Agreement) or with the corresponding provincial revenue agency.","Cuenta corriente de pago del":"Payment current account for the",": monto a pagar, vencimientos de cada cuota y la credencial de pago del período.":": amount due, due dates for each installment and the payment credential for the period.","Cargá la credencial de pago del período (el comprobante que emite ARCA con el código de pago electrónico) y completá el monto y los vencimientos de 1ª y 2ª cuota si tu cliente paga en dos partes.":"Upload the payment credential for the period (the document ARCA issues with the electronic payment code) and fill in the amount and the due dates of the 1st and 2nd installments if your client pays in two parts.","¿Qué pasa si se paga tarde?":"What happens if it's paid late?","ARCA aplica intereses resarcitorios por mora sobre el monto adeudado desde el día siguiente al vencimiento hasta la fecha de pago efectivo. Cuanto más tiempo pase, más interés se acumula — por eso conviene marcar la fecha de pago real apenas se hace.":"ARCA charges late-payment interest on the amount owed from the day after the due date until the actual payment date. The more time passes, the more interest accrues — so it's best to record the actual payment date as soon as it's made.","Credencial y monto del período":"Credential and amount for the period","Cargar credencial":"Upload credential","Vencimientos de cuotas":"Installment due dates","Los importes e intereses por mora que muestra esta sección son":"The amounts and late-payment interest shown in this section are","orientativos":"indicative",". El monto exacto de intereses resarcitorios lo calcula ARCA al momento del pago — este panel es solo para que no se te pase la fecha.":". The exact late-payment interest is calculated by ARCA at the time of payment — this panel is just so you don't miss the date.","Gastos fijos mensuales":"Monthly fixed expenses","Importe mensual":"Monthly amount","Observación":"Note","Activo":"Active","Total gastos fijos activos":"Total active fixed expenses","Total ingresos":"Total income","Últimos 12 meses":"Last 12 months","Total gastos":"Total expenses","Gastos fijos / mes":"Fixed expenses / month","Según tabla gastos fijos":"Per fixed expenses table","Resultado neto":"Net result","Ingresos − Gastos (12 m)":"Income − Expenses (12 m)","Margen neto":"Net margin","Sobre ingresos totales":"On total income","Estado de resultados mensual":"Monthly income statement","Gastos Variables":"Variable Expenses","El semáforo compara cada parámetro del cliente (facturación acumulada, superficie, alquileres, energía) contra el tope de su categoría actual. La facturación es la que ARCA usa para el monotributo — no confundir con Ingresos Brutos, que es el impuesto provincial de la pestaña \"Ingresos Brutos\".":"The traffic light compares each client parameter (cumulative billing, floor area, rent, energy) against the cap of their current category. Billing is what ARCA uses for the monotributo — not to be confused with Gross Income Tax, the provincial tax in the \"Gross Income Tax\" tab.","todo bien, no hace falta actuar.":"all good, no action needed.","🟡 Alerta (60–84%):":"🟡 Warning (60–84%):","empezá a monitorear de cerca, puede necesitar recategorizarse pronto.":"start monitoring closely, may need to recategorize soon.","🔴 Crítico (85%+):":"🔴 Critical (85%+):","actuá ya — hablá con el cliente y evaluá la recategorización antes de la próxima fecha límite (febrero/agosto).":"act now — talk to the client and evaluate recategorization before the next deadline (February/August).","Semáforo de parámetros — cat.":"Parameter traffic light — cat.","Simulador: \"¿Qué pasa si facturo $X este mes?\"":"Simulator: \"What if I bill $X this month?\"","Reemplaza, solo en esta simulación, la facturación ya cargada del mes en curso por el monto que pongas abajo, y recalcula al instante el acumulado móvil de 12 meses y la categoría que correspondería. No modifica ningún dato guardado del cliente.":"Replaces, in this simulation only, the billing already entered for the current month with the amount you enter below, and instantly recalculates the rolling 12-month total and the category that would apply. It doesn't change any saved client data.","Facturación hipotética del mes en curso ($)":"Hypothetical billing for the current month ($)","Tabla de topes por categoría (ARCA)":"Caps by category (ARCA)","Facturación anual":"Annual billing","Superficie (m²)":"Floor area (m²)","Energía (kWh)":"Energy (kWh)","Alquileres anuales":"Annual rent","Cuota Servicios":"Services fee","Cuota Bienes":"Goods fee","Valores de referencia ARCA. Actualizables editando la constante":"ARCA reference values. Can be updated by editing the constant","en el código.":"in the code.","Herramienta de proyección del impacto de la inflación (IPC) sobre topes de ingresos y cuotas de monotributo a futuro.":"Tool to project the impact of inflation (CPI) on income caps and monotributo payments going forward.","IPC mensual estimado:":"Estimated monthly CPI:","el % de inflación mensual que esperás para los próximos meses. Podés usar el último dato publicado por el INDEC, o una estimación propia si manejás otra previsión.":"the monthly inflation % you expect for the coming months. You can use the latest figure published by INDEC, or your own estimate if you use another forecast.","Cantidad de meses a proyectar:":"Number of months to project:","elegí el horizonte según lo que necesites anticipar — 3 meses para el corto plazo, 6 para pensar en la próxima recategorización (febrero/agosto), 12 para todo el año.":"choose the horizon based on what you need to anticipate — 3 months for the short term, 6 to plan for the next recategorization (February/August), 12 for the whole year.","Para qué sirve el resultado:":"What the result is for:","te muestra cuánto va a valer ese tope o esa cuota dentro de esos meses si la inflación sigue ese ritmo. Sirve para anticiparte: si ves que los ingresos reales de tu cliente se van a acercar al tope proyectado, es momento de empezar a preparar la recategorización antes de que sea obligatoria.":"it shows how much that cap or payment will be worth in those months if inflation keeps that pace. It helps you plan ahead: if you see your client's actual income approaching the projected cap, it's time to start preparing the recategorization before it becomes mandatory.","La tabla de abajo hace lo mismo pero para":"The table below does the same but for","todas las categorías a la vez":"all categories at once",", para comparar de un vistazo.":", to compare at a glance.","Ejemplo práctico:":"Practical example:","si el valor base es":"if the base value is","y el IPC mensual estimado es":"and the estimated monthly CPI is",", a los 3 meses el cálculo es $100.000 × (1,04)³ = $100.000 × 1,124864 ≈":", after 3 months the calculation is $100,000 × (1.04)³ = $100,000 × 1.124864 ≈",". Es decir, se aplica el coeficiente mensual de forma compuesta (mes sobre mes), no una simple suma de porcentajes.":". In other words, the monthly coefficient is compounded (month over month), not a simple sum of percentages.","¿De dónde saco el dato real del IPC?":"Where do I get the actual CPI figure?","La tarjeta":"The card","\"Inflación oficial del INDEC\"":"\"Official INDEC inflation\"","lo baja sola del portal de datos abiertos del Gobierno (datos.gob.ar, con datos del INDEC). Con los botones":"downloads it automatically from the Government's open data portal (datos.gob.ar, with INDEC data). With the buttons","\"Usar el último mes\"":"\"Use last month\"","\"Usar el promedio de 3 meses\"":"\"Use 3-month average\"","se completan las dos calculadoras. Si no tenés internet, se usa el último dato que se bajó, o podés cargarlo a mano.":"both calculators are filled in. If you have no internet, the last downloaded figure is used, or you can enter it manually.","Índice de Precios al Consumidor — INDEC":"Consumer Price Index — INDEC","Inflación oficial del INDEC (en vivo)":"Official INDEC inflation (live)","Actualizar":"Refresh","Todavía no se bajó el dato. Tocá":"The figure hasn't been downloaded yet. Tap","(necesita conexión a internet).":"(requires an internet connection).","Usar el último mes":"Use last month","Usar el promedio de 3 meses":"Use 3-month average","Calculadora de actualización por IPC":"CPI adjustment calculator","Valor base a actualizar ($)":"Base value to adjust ($)","IPC mensual estimado (%)":"Estimated monthly CPI (%)","Cantidad de meses a proyectar":"Number of months to project","Valor proyectado":"Projected value","Inflación acumulada":"Cumulative inflation","Proyección de topes por categoría":"Cap projection by category","IPC mensual para la tabla (%)":"Monthly CPI for the table (%)","Tope actual":"Current cap","+3 meses":"+3 months","+6 meses":"+6 months","+12 meses":"+12 months","Cuota actual":"Current payment","Cuota +6 meses":"Payment +6 months","Agregar nuevo cliente":"Add new client","Razón social / Nombre completo *":"Business name / Full name *","Tu número de identificación tributaria, de 11 dígitos. Lo encontrás en tu constancia de inscripción de ARCA o en cualquier factura que hayas emitido.":"Your 11-digit tax identification number. You'll find it on your ARCA registration certificate or on any invoice you've issued.","Inicio de actividad":"Start of activity","La fecha en la que te diste de alta como monotributista y empezaste a poder facturar.":"The date you registered as a monotributo taxpayer and could start invoicing.","Domicilio fiscal":"Tax address","Domicilio real":"Actual address","Teléfono":"Phone","Actividad principal (código ARCA)":"Main activity (ARCA code)","El código de 6 dígitos que describe a qué te dedicás, tal como figura en tu constancia de inscripción de ARCA.":"The 6-digit code describing what you do, as shown on your ARCA registration certificate.","Actividades secundarias":"Secondary activities","Obra social y accesos bancarios":"Health insurance and bank access","Obra social asignada":"Assigned health insurance","Parte de tu cuota mensual del monotributo se destina automáticamente a esta obra social.":"Part of your monthly monotributo payment is automatically allocated to this health insurance provider.","CUIL (para obra social)":"CUIL (for health insurance)","CBU para débito automático":"CBU for automatic debit","La cuenta bancaria desde la que ARCA te debita la cuota del monotributo todos los meses.":"The bank account from which ARCA debits your monotributo payment every month.","Banco / Alias CBU":"Bank / CBU alias","Claves y accesos fiscales":"Tax credentials and access","Clave fiscal ARCA (nivel)":"ARCA Clave Fiscal (level)","Tu contraseña personal para entrar a arca.gob.ar. Es intransferible: nunca se comparte por teléfono, email o WhatsApp, solo se usa dentro del sitio oficial de ARCA.":"Your personal password to log in to arca.gob.ar. It's non-transferable: never share it by phone, email or WhatsApp; only use it on the official ARCA website.","Usuario ARBA / Rentas Prov.":"ARBA user / Provincial Revenue","¿Cómo saco o recupero mi Clave Fiscal?":"How do I get or recover my Clave Fiscal?","Rentas municipal":"Municipal revenue","Otros accesos":"Other access","Observaciones":"Notes","Cancelar":"Cancel","Guardar":"Save","Parámetros del monotributo":"Monotributo parameters","La letra (A a K) que te asignó ARCA según tu facturación. Cuanta más letra, más alto el tope de ingresos y más alta la cuota mensual.":"The letter (A to K) ARCA assigned you based on your billing. The higher the letter, the higher the income cap and the monthly payment.","Tipo de actividad":"Type of activity","Elegí \"Venta de bienes\" si vendés productos/mercadería, o \"Servicios\" si facturás por tu trabajo, asesoramiento o prestaciones.":"Choose \"Sale of goods\" if you sell products/merchandise, or \"Services\" if you bill for your work, advice or services rendered.","Servicios":"Services","Venta de bienes":"Sale of goods","Superficie afectada (m²)":"Floor area used (m²)","Metros cuadrados del local u oficina que usás para tu actividad. Si trabajás desde tu casa sin un espacio exclusivo, dejalo en 0.":"Square meters of the premises or office you use for your activity. If you work from home without a dedicated space, leave it at 0.","Energía eléctrica consumida (kWh — últimos 12 meses)":"Electricity consumed (kWh — last 12 months)","Sumá el consumo de los últimos 12 meses que figura en las facturas de luz de tu local. Si no tenés local propio, dejalo en 0.":"Add up the consumption for the last 12 months shown on your premises' electricity bills. If you don't have your own premises, leave it at 0.","Alquileres devengados ($ — últimos 12 meses)":"Accrued rent ($ — last 12 months)","Lo que pagaste (o te correspondía pagar) de alquiler por tu local en los últimos 12 meses. Si no alquilás, dejalo en 0.":"What you paid (or were due to pay) in rent for your premises over the last 12 months. If you don't rent, leave it at 0.","Próxima recategorización":"Next recategorization","ARCA revisa todas las categorías dos veces al año: en febrero y en agosto. Esta fecha es solo para que no se te pase el recordatorio.":"ARCA reviews all categories twice a year: in February and August. This date is just so you don't miss the reminder.","Editar mes":"Edit month","Período (YYYY-MM)":"Period (YYYY-MM)","Ingresos del mes ($)":"Income for the month ($)","Gastos del mes ($)":"Expenses for the month ($)","Comprobantes emitidos (#)":"Invoices issued (#)","Observación del mes":"Note for the month","Agregar vencimiento":"Add due date","Obligación / Impuesto *":"Obligation / Tax *","Fecha de vencimiento *":"Due date *","Importe ($)":"Amount ($)","\"Cuota monotributo\" es el pago mensual habitual. \"Deuda\" y \"Plan de pagos\" son para períodos atrasados o cuotas de una moratoria.":"\"Monotributo payment\" is the regular monthly payment. \"Debt\" and \"Payment plan\" are for overdue periods or installments of a payment moratorium.","Otro":"Other","Ya está pagada":"Already paid","Fecha de pago real":"Actual payment date","Si la pagaste después del vencimiento, cargá la fecha real en que se hizo el pago para que la app calcule el interés resarcitorio orientativo de ARCA sobre los días de mora.":"If you paid after the due date, enter the actual payment date so the app can calculate ARCA's indicative late-payment interest for the days overdue.","Agregar registro ARCA":"Add ARCA record","Concepto / Proveedor":"Description / Supplier","Importe propio declarado ($)":"Declared own amount ($)","Lo que el cliente dice haber gastado o cobrado en ese concepto.":"What the client says they spent or collected for that item.","Importe detectado por ARCA ($)":"Amount detected by ARCA ($)","Lo que ARCA \"ve\" por sus propios cruces de información (bancos, tarjetas, proveedores). Si difiere mucho del importe propio, puede generar un control automático.":"What ARCA \"sees\" through its own information cross-checks (banks, cards, suppliers). If it differs a lot from the own amount, it may trigger an automatic audit.","Factura emitida a nombre de":"Invoice issued to","Dato informativo sobre quién figura como titular en el comprobante. No decide por sí solo si el gasto se considera o no — eso lo definís abajo, con \"Imputar en la gestión\".":"Informational: who appears as the holder on the invoice. It doesn't decide on its own whether the expense counts — you define that below, with \"Allocate in the records\".","El contribuyente":"The taxpayer","Un tercero":"A third party","Imputar este gasto en la gestión (considerarlo en el total)":"Allocate this expense in the records (include it in the total)","Activado por defecto. Dejalo marcado si el gasto se debe considerar/imputar igual aunque la factura esté a nombre de un tercero (por ejemplo, un gasto compartido o reintegrado). Desmarcalo solo si no corresponde tenerlo en cuenta.":"On by default. Leave it checked if the expense should be counted/allocated even though the invoice is in a third party's name (for example, a shared or reimbursed expense). Uncheck it only if it shouldn't be taken into account.","Observación / Justificación":"Note / Justification","Códigos de actividad (ARCA)":"Activity codes (ARCA)","Un mismo monotributista puede tener más de un código de actividad dado de alta en ARCA (una principal y varias secundarias). Buscá por código o palabra clave: el listado cubre las actividades más utilizadas del nomenclador (no las 1500+ oficiales completas). Si no encontrás la tuya, cargala a mano y verificá el código exacto en tu constancia de inscripción o en arca.gob.ar.":"A single monotributo taxpayer can have more than one activity code registered with ARCA (one main and several secondary). Search by code or keyword: the list covers the most commonly used activities in the classification (not all 1500+ official ones). If you can't find yours, enter it manually and verify the exact code on your registration certificate or at arca.gob.ar.","Buscador de actividades (ARCA)":"Activity search (ARCA)","Escribí el código de 6 dígitos o una palabra clave (por ejemplo \"consultoría\", \"comercio\", \"gastronomía\", \"construcción\") y elegí una opción de la lista — podés scrollear para ver todas las coincidencias. Si no encontrás la tuya exacta, cargá el código y la descripción a mano abajo y verificalo en tu constancia de inscripción o en arca.gob.ar.":"Type the 6-digit code or a keyword (for example \"consulting\", \"retail\", \"food service\", \"construction\") and choose an option from the list — you can scroll to see all matches. If you can't find your exact one, enter the code and description manually below and verify it on your registration certificate or at arca.gob.ar.","Código (6 dígitos)":"Code (6 digits)","Descripción":"Description","Marcar como actividad principal":"Mark as main activity","Agregar código":"Add code","Códigos cargados":"Codes entered","Cerrar":"Close","Nuevo cálculo de Ingresos Brutos":"New Gross Income Tax calculation","Local (jurisdicción única)":"Local (single jurisdiction)","Convenio Multilateral":"Multilateral Agreement","Simplificado (cuota fija)":"Simplified (fixed fee)","Provincia / Jurisdicción":"Province / Jurisdiction","Al elegirla se sugiere una alícuota general orientativa — siempre editable según la actividad puntual del cliente.":"When selected, a general indicative rate is suggested — always editable according to the client's specific activity.","Ciudad Autónoma de Buenos Aires":"Autonomous City of Buenos Aires","Traer facturación del período":"Pull billing for the period","Facturación del período ($)":"Billing for the period ($)","Alícuota aplicable (%)":"Applicable rate (%)","Cuota fija mensual ($)":"Fixed monthly fee ($)","Completá esto solo si la jurisdicción elegida usa un monto fijo por categoría (régimen Simplificado) en vez de aplicar un porcentaje. Si tiene un valor mayor a 0, se usa este monto en lugar del cálculo por alícuota.":"Fill this in only if the selected jurisdiction uses a fixed amount per category (Simplified regime) instead of applying a percentage. If it's greater than 0, this amount is used instead of the rate calculation.","Monto estimado a pagar:":"Estimated amount to pay:","Valor":"Value","enunciativo":"illustrative",". La liquidación real de Ingresos Brutos se hace por fuera de esta app, en ARCA (Convenio Multilateral) o en la Agencia de Recaudación provincial. Esta plantilla es solo informativa.":". The actual Gross Income Tax assessment is done outside this app, on ARCA (Multilateral Agreement) or with the provincial Revenue Agency. This template is for information only.","Guardar cálculo":"Save calculation","Datos complementarios del asesor":"Advisor supplementary data","Son datos que la app no pide en otras pestañas. Todos son opcionales: cuantos más completes, más preciso es el diagnóstico.":"This is data the app doesn't ask for in other tabs. All fields are optional: the more you fill in, the more accurate the diagnosis.","Medios de cobro":"Payment methods","Cobros por pasarela o billetera (% de la facturación)":"Payments via gateway or wallet (% of billing)","Qué parte de lo que facturás cobrás por Mercado Pago, tarjetas, links de pago u otras pasarelas. Si todo entra por transferencia o efectivo, dejalo en 0.":"What share of your billing you collect through Mercado Pago, cards, payment links or other gateways. If everything comes in by transfer or cash, leave it at 0.","Comisión promedio descontada (%)":"Average fee deducted (%)","Porcentaje total que te descuentan por esos cobros. Sumá la comisión, el IVA sobre la comisión y el costo de ofrecer cuotas sin interés, si los absorbés.":"Total percentage deducted from those payments. Add the fee, the VAT on the fee and the cost of offering interest-free installments, if you absorb it.","Finanzas personales y reservas":"Personal finances and reserves","Gastos personales por mes ($)":"Personal expenses per month ($)","Lo que se retira de la actividad para vivir cada mes. Sirve para calcular cuánto queda realmente para ahorrar y qué fondo de emergencia hace falta.":"What is withdrawn from the business to live on each month. Used to calculate how much is really left to save and what emergency fund is needed.","Ahorro mensual actual ($)":"Current monthly savings ($)","Fondo de emergencia o reservas disponibles hoy ($)":"Emergency fund or reserves available today ($)","Dinero apartado para imprevistos fiscales u operativos (un mes sin facturar, una recategorización, un ajuste de cuota).":"Money set aside for unexpected tax or operating events (a month without billing, a recategorization, a payment adjustment).","Control cruzado con ARCA":"Cross-check with ARCA","Acreditaciones de los últimos 12 meses ($)":"Deposits over the last 12 months ($)","Total que ingresó en cuentas bancarias y billeteras virtuales en los últimos 12 meses. ARCA cruza esos movimientos con lo facturado: si son incompatibles puede recategorizar de oficio o excluir del régimen. No cuentes transferencias entre cuentas propias.":"Total that came into bank accounts and digital wallets over the last 12 months. ARCA cross-checks those movements against billing: if they don't match it may recategorize ex officio or exclude from the regime. Don't count transfers between your own accounts.","Le retienen o perciben impuestos en cuentas o billeteras de cobro":"Taxes are withheld or collected on their payment accounts or wallets","Guardar datos":"Save data","Credencial de pago — Monotributo":"Payment credential — Monotributo","Monto total a pagar ($)":"Total amount to pay ($)","Archivo de la credencial (VEP / talón de pago)":"Credential file (VEP / payment slip)","El archivo no se sube a ningún servidor: solo se guarda el nombre como referencia junto con el resto de los datos del cliente.":"The file isn't uploaded to any server: only its name is saved as a reference along with the rest of the client's data.","1ª cuota":"1st installment","Pagada":"Paid","2ª cuota":"2nd installment","Pagar después del vencimiento genera intereses resarcitorios que ARCA calcula día por día hasta la fecha de pago efectivo. Marcá la fecha de pago real apenas se haga para llevar el control.":"Paying after the due date generates late-payment interest that ARCA calculates day by day until the actual payment date. Record the actual payment date as soon as it's made to keep track.","Notificaciones por email":"Email notifications","Email para recibir avisos":"Email to receive alerts","Avisarme sobre vencimientos próximos o vencidos":"Notify me about upcoming or overdue due dates","Avisarme sobre alertas de recategorización":"Notify me about recategorization alerts","Frecuencia de envío":"Sending frequency","Resumen diario":"Daily summary","Resumen semanal":"Weekly summary","Mostrar avisos de escritorio (de Windows) cuando aparezca algo nuevo":"Show desktop (Windows) notifications when something new comes up","El resumen se arma con los avisos reales y se abre listo en tu programa de mail (Gmail, Outlook, etc.): solo tenés que tocar":"The summary is built from the actual alerts and opens ready in your email program (Gmail, Outlook, etc.): you just have to tap","Enviar":"Send",". Cuando te toque según la frecuencia elegida, la campanita te lo recuerda. Desde cada aviso también podés mandarle un recordatorio al cliente, si tiene el email cargado en su ficha.":". When it's due according to the chosen frequency, the bell reminds you. From each alert you can also send the client a reminder, if their email is in their file.","Enviar resumen ahora":"Send summary now","Confirmar":"Confirm","Sí, eliminar":"Yes, delete","Eliminar cliente":"Delete client","Pausar cliente":"Pause client","Motivo u observación (opcional)":"Reason or note (optional)","Agregar gasto fijo":"Add fixed expense","Concepto *":"Description *","Alquiler":"Rent","Sueldo / Honorario":"Salary / Fees","Servicios (luz, gas, agua)":"Utilities (electricity, gas, water)","Seguros":"Insurance","Publicidad / Marketing":"Advertising / Marketing","Impuestos y tasas":"Taxes and fees","Importe mensual ($)":"Monthly amount ($)","Gasto activo (se incluye en los totales)":"Active expense (included in totals)","Destildá esto si dejaste de pagar este gasto (por ejemplo, rescindiste un alquiler), sin necesidad de borrarlo del historial.":"Uncheck this if you stopped paying this expense (for example, you ended a lease), without having to delete it from the history.","Abrir asistente virtual":"Open virtual assistant","Asistente virtual MC Monocontrol":"MC Monocontrol virtual assistant","Logo del estudio":"Firm logo","Avisos y vencimientos":"Alerts and due dates","Buscar por nombre o CUIT...":"Search by name or CUIT...","Buscar clientes por nombre o CUIT":"Search clients by name or CUIT","Descarga un archivo con TODA tu cartera de clientes, como copia de seguridad":"Downloads a file with your ENTIRE client portfolio, as a backup","Carga clientes desde un archivo: el que te pasaron de un cliente, o una copia de seguridad":"Loads clients from a file: one a client sent you, or a backup","Herramientas de análisis e información":"Analysis and information tools","Diagnóstico integral del cliente con recomendaciones de acción.":"Comprehensive client diagnosis with recommended actions.","Registro de erogaciones mensuales recurrentes.":"Record of recurring monthly outlays.","Estado de resultados y margen neto mensual.":"Income statement and monthly net margin.","Inflación oficial del INDEC y proyección de topes y cuotas.":"Official INDEC inflation and projection of caps and payments.","Editar parámetros":"Edit parameters","Descarga un archivo solo con este cliente, para pasárselo a él (lo abre con Importar cliente)":"Downloads a file with only this client, to send to them (they open it with Import client)","Importar facturas: arrastrá archivos CSV o TXT acá, o presioná Enter para elegirlos":"Import invoices: drag CSV or TXT files here, or press Enter to choose them","Ej: 5800000":"E.g.: 5800000","Ej: 12009410":"E.g.: 12009410","Ej: 4.5":"E.g.: 4.5","Ej: 6":"E.g.: 6","Apellido, Nombre":"Last name, First name","Ej: 741001 — Asesoramiento empresarial":"E.g.: 741001 — Business consulting","22 dígitos":"22 digits","Nivel 3":"Level 3","Notas, recordatorios, particularidades del cliente...":"Notes, reminders, client particulars...","Cantidad de facturas emitidas":"Number of invoices issued","Notas sobre este período...":"Notes about this period...","Ej: Monotributo — cuota mensual":"E.g.: Monotributo — monthly payment","Ej: sep/2026":"E.g.: sep/2026","Detalle adicional...":"Additional detail...","Ej: Alquiler local":"E.g.: Shop rent","Explica la diferencia si la hubiera...":"Explain the difference, if any...","Ej: 620100 o \"consultoría informática\"":"E.g.: 620100 or \"IT consulting\"","Ej: 620100":"E.g.: 620100","Ej: Servicios de programación":"E.g.: Programming services","Ej: 60":"E.g.: 60","Ej: 6,5":"E.g.: 6.5","tu@estudio.com":"you@firm.com","Ej: dos cuotas impagas desde julio...":"E.g.: two unpaid installments since July...","Impuesto/Tasa":"Tax/Fee","Cuota mono":"Mono payment","Cultivo de cereales (excepto arroz), oleaginosas y forrajeras":"Growing of cereals (except rice), oilseeds and forage crops","Cultivo de hortalizas y legumbres":"Growing of vegetables and legumes","Cultivo de frutas y nueces":"Growing of fruits and nuts","Cría de ganado bovino":"Raising of cattle","Cría de ganado porcino":"Raising of pigs","Cría de aves de corral":"Raising of poultry","Servicios de apoyo agrícola":"Support services for agriculture","Pesca marítima":"Marine fishing","Elaboración de productos de panadería":"Manufacture of bakery products","Elaboración de comidas y platos preparados":"Manufacture of prepared meals and dishes","Elaboración de bebidas alcohólicas":"Manufacture of alcoholic beverages","Fabricación de otros productos textiles n.c.p.":"Manufacture of other textile products n.e.c.","Confección de prendas de vestir de tela":"Manufacture of fabric garments","Curtido y terminación de cueros":"Tanning and finishing of leather","Aserrado y cepillado de madera":"Sawmilling and planing of wood","Servicios relacionados con la impresión":"Printing-related services","Fabricación de envases plásticos":"Manufacture of plastic packaging","Fabricación de productos metálicos para uso estructural":"Manufacture of structural metal products","Fabricación de muebles":"Manufacture of furniture","Fabricación de joyas y artículos conexos":"Manufacture of jewelry and related articles","Otras industrias manufactureras n.c.p.":"Other manufacturing n.e.c.","Construcción de edificios residenciales y no residenciales":"Construction of residential and non-residential buildings","Obras de ingeniería civil — redes":"Civil engineering works — networks","Instalaciones eléctricas":"Electrical installation","Instalaciones de gas, agua sanitaria y climatización":"Gas, plumbing and HVAC installation","Terminación y acabado de edificios":"Building completion and finishing","Otras obras de ingeniería y construcción especializada n.c.p.":"Other specialized engineering and construction works n.e.c.","Venta de vehículos automotores":"Sale of motor vehicles","Mantenimiento y reparación de vehículos automotores":"Maintenance and repair of motor vehicles","Venta al por mayor de alimentos, bebidas y tabaco":"Wholesale of food, beverages and tobacco","Venta al por mayor de equipos informáticos":"Wholesale of computer equipment","Venta al por menor en comercios de artículos generales":"Retail sale in general merchandise stores","Venta al por menor en comercios no especializados n.c.p.":"Retail sale in non-specialized stores n.e.c.","Venta al por menor de productos alimenticios":"Retail sale of food products","Venta al por menor de prendas de vestir":"Retail sale of clothing","Venta al por menor de calzado y artículos de marroquinería":"Retail sale of footwear and leather goods","Venta al por menor de productos farmacéuticos":"Retail sale of pharmaceutical products","Venta al por menor de artículos de librería y papelería":"Retail sale of books and stationery","Venta al por menor por internet (comercio electrónico)":"Retail sale via internet (e-commerce)","Venta al por menor por otros medios n.c.p. (ferias, puestos)":"Retail sale via other channels n.e.c. (fairs, stalls)","Transporte automotor de cargas":"Freight transport by road","Transporte urbano y suburbano de pasajeros":"Urban and suburban passenger transport","Servicios de transporte automotor de pasajeros (remises, apps)":"Passenger road transport services (car services, apps)","Transporte de mudanzas":"Removal services","Servicios de almacenamiento y depósito":"Storage and warehousing services","Actividades postales":"Postal activities","Actividades de mensajería y courier":"Messenger and courier activities","Servicios de alojamiento en hoteles":"Hotel accommodation services","Servicios de alojamiento tipo cabañas, cabinas":"Cabin-type accommodation services","Servicios de restaurantes y cantinas":"Restaurant and canteen services","Servicios de catering para eventos":"Event catering services","Servicios de bares, cafés y confiterías":"Bar, café and tearoom services","Otros servicios de expendio de comidas y bebidas n.c.p.":"Other food and beverage service activities n.e.c.","Edición de programas informáticos (software)":"Software publishing","Producción de películas, videos y programas de TV":"Film, video and TV program production","Programación y transmisión de radio y televisión":"Radio and television programming and broadcasting","Servicios de consultoría en informática":"IT consulting services","Programación informática (desarrollo de software a medida)":"Computer programming (custom software development)","Procesamiento de datos, hospedaje web y actividades conexas":"Data processing, web hosting and related activities","Portales web":"Web portals","Otros servicios de información n.c.p.":"Other information services n.e.c.","Actividades de banca central":"Central banking","Otras actividades de servicios financieros n.c.p.":"Other financial service activities n.e.c.","Actividades de préstamo de dinero (fuera del sistema bancario)":"Money lending activities (outside the banking system)","Actividades de agentes y corredores de seguros":"Insurance agents and brokers","Actividades auxiliares de los servicios financieros":"Activities auxiliary to financial services","Servicios inmobiliarios realizados por cuenta propia":"Real estate services on own account","Alquiler de inmuebles residenciales":"Rental of residential property","Alquiler de inmuebles no residenciales":"Rental of non-residential property","Servicios de las agencias inmobiliarias (comisiones)":"Real estate agency services (commissions)","Servicios jurídicos":"Legal services","Servicios de contabilidad, auditoría y asesoramiento impositivo":"Accounting, auditing and tax advisory services","Servicios de dirección y gestión empresarial":"Business management and administration services","Servicios de consultoría en gestión empresarial":"Business management consulting services","Servicios de arquitectura":"Architectural services","Servicios de ingeniería y asesoramiento técnico":"Engineering and technical consulting services","Ensayos y análisis técnicos":"Technical testing and analysis","Investigación y desarrollo experimental en ciencias naturales":"Experimental research and development in natural sciences","Servicios de publicidad":"Advertising services","Estudios de mercado y encuestas de opinión pública":"Market research and public opinion polling","Actividades de diseño especializado":"Specialized design activities","Actividades de fotografía":"Photographic activities","Otras actividades profesionales, científicas y técnicas n.c.p.":"Other professional, scientific and technical activities n.e.c.","Servicios veterinarios":"Veterinary services","Alquiler de vehículos automotores":"Rental of motor vehicles","Actividades de agencias de empleo":"Employment agency activities","Actividades de agencias de empleo temporal":"Temporary employment agency activities","Actividades de seguridad privada":"Private security activities","Servicios de apoyo a edificios (limpieza integral)":"Building support services (comprehensive cleaning)","Servicios de limpieza en general":"General cleaning services","Actividades combinadas de apoyo a oficinas (secretariales)":"Combined office administrative support activities (secretarial)","Organización de convenciones y eventos":"Convention and event organization","Actividades de envasado y empaque":"Packaging activities","Otras actividades de servicios de apoyo a empresas n.c.p.":"Other business support service activities n.e.c.","Enseñanza secundaria":"Secondary education","Enseñanza terciaria":"Tertiary education","Enseñanza deportiva y recreativa":"Sports and recreation education","Enseñanza de idiomas":"Language teaching","Enseñanza cultural (música, arte, danza)":"Cultural education (music, art, dance)","Servicios de apoyo escolar (clases particulares)":"Tutoring services (private lessons)","Servicios de consultorios médicos y odontológicos":"Medical and dental practice services","Actividades de otros profesionales de la salud (kinesiología, nutrición)":"Activities of other health professionals (physiotherapy, nutrition)","Servicios de laboratorios de análisis clínicos":"Clinical laboratory services","Otras actividades relacionadas con la salud humana n.c.p.":"Other human health activities n.e.c.","Servicios sociales con alojamiento n.c.p.":"Residential social care n.e.c.","Creación artística y actividades teatrales":"Artistic creation and theater activities","Actividades de músicos y otros artistas independientes":"Activities of musicians and other independent artists","Actividades de clubes deportivos":"Sports club activities","Otras actividades deportivas n.c.p. (entrenadores, gimnasios)":"Other sports activities n.e.c. (trainers, gyms)","Otras actividades recreativas y de esparcimiento n.c.p.":"Other amusement and recreation activities n.e.c.","Reparación de computadoras y equipos periféricos":"Repair of computers and peripheral equipment","Reparación de efectos personales y enseres domésticos":"Repair of personal and household goods","Servicios de peluquería y tratamientos de belleza":"Hairdressing and beauty treatment services","Servicios de cuidado y paseo de mascotas":"Pet care and dog walking services","Otras actividades de servicios personales n.c.p.":"Other personal service activities n.e.c.","Al abrir la app se omitieron datos dañados. Quedó una copia de respaldo en este navegador.":"Damaged data was skipped when opening the app. A backup copy was kept in this browser.","No se pudo guardar. Revisá que no estés en una pestaña de incógnito o que el almacenamiento del navegador no esté lleno.":"Couldn't save. Make sure you're not in an incognito tab and that the browser storage isn't full.","No se pudo generar la copia de seguridad.":"Couldn't generate the backup.","este cliente":"this client","No se pudo generar el archivo del cliente.":"Couldn't generate the client file.","Todavía no hiciste ninguna copia de seguridad de tu cartera.":"You haven't made any backup of your portfolio yet.","El archivo está vacío.":"The file is empty.","El archivo no es un JSON válido (¿se cortó la descarga o se editó a mano?).":"The file isn't valid JSON (was the download cut off or edited by hand?).","El archivo no tiene el formato esperado (backup de MC Monocontrol).":"The file doesn't have the expected format (MC Monocontrol backup).","El archivo no tenía clientes para importar.":"The file had no clients to import.","Sí, importar":"Yes, import","No se pudo procesar el backup.":"Couldn't process the backup.","No se pudo leer el archivo.":"Couldn't read the file.","los últimos 12 meses hasta el mes en curso":"the last 12 months up to the current month","Pico atípico: rediseño integral de marca para un cliente corporativo (proyecto único, no recurrente).":"Atypical peak: complete brand redesign for a corporate client (one-off, non-recurring project).","Pagada con atraso: ejemplo de interés resarcitorio ya cerrado.":"Paid late: example of late-payment interest already settled.","Primera cuota con el valor de la escala ajustada en agosto/2026.":"First installment at the scale value adjusted in August 2026.","Aguilar, Martina Sofía (CLIENTE DE EJEMPLO — no es una persona real)":"Aguilar, Martina Sofía (SAMPLE CLIENT — not a real person)","741000 — Actividades de diseño especializado":"741000 — Specialized design activities","731000 — Servicios de publicidad":"731000 — Advertising services","Régimen Local — CIT propia":"Local Regime — own CIT","Cliente de ejemplo precargado con un caso de prueba fiscal completo: facturación al borde del tope de categoría D (con un pico puntual), una cuota de monotributo vencida para probar el cálculo de intereses, y cálculos de Ingresos Brutos por Régimen Local (Buenos Aires). Podés editarlo, pausarlo o eliminarlo cuando quieras.":"Preloaded sample client with a complete tax test case: billing at the edge of the category D cap (with a one-off peak), an overdue monotributo payment to test the interest calculation, and Gross Income Tax calculations under the Local Regime (Buenos Aires). You can edit, pause or delete it whenever you want.","Alquiler estudio":"Studio rent","Software de diseño (licencias)":"Design software (licenses)","¿Qué significa el semáforo de colores?":"What does the color traffic light mean?","🟢 Verde:":"🟢 Green:","todo dentro de los límites, no hace falta actuar.":"everything within limits, no action needed.","🟡 Amarillo:":"🟡 Yellow:","te acercás al tope de la categoría, prestá atención.":"you're approaching the category cap, pay attention.","🔴 Rojo:":"🔴 Red:","superaste el 85% del tope; hablá con el cliente porque puede que tenga que recategorizarse.":"you've exceeded 85% of the cap; talk to the client because they may need to recategorize.","¿Cuándo hay que recategorizarse?":"When do you have to recategorize?","ARCA revisa todas las categorías dos veces al año: en enero (con efecto desde febrero) y en julio (con efecto desde agosto). Cargá la fecha en la pestaña \"Recategorización\" para que la app te avise con anticipación.":"ARCA reviews all categories twice a year: in January (effective February) and in July (effective August). Enter the date in the \"Recategorization\" tab so the app reminds you in advance.","¿Cómo consigo mi Clave Fiscal?":"How do I get my Clave Fiscal?","Entrá a":"Go to","y seguí los pasos oficiales. Nunca la compartas por teléfono, email o WhatsApp: solo se usa dentro del sitio oficial de ARCA.":"and follow the official steps. Never share it by phone, email or WhatsApp: it's only used on the official ARCA website.","¿Cómo cargo un cliente nuevo?":"How do I add a new client?","Desde el directorio, tocá \"Agregar cliente\", completá al menos la razón social y guardá. Después vas a poder cargar el resto de sus datos (parámetros, ingresos, vencimientos) desde su ficha.":"From the directory, tap \"Add client\", fill in at least the business name and save. Then you can enter the rest of their data (parameters, income, due dates) from their file.","¿Mis datos quedan guardados en algún servidor?":"Is my data stored on a server?","No. Toda la información se guarda únicamente en el navegador donde estás usando la app. Nadie más tiene acceso a estos datos, y si cambiás de computadora vas a tener que volver a cargarlos ahí.":"No. All information is stored only on the device where you use the app. No one else has access to this data. To move it to another computer, use \"Backup\" and then \"Import client\".","¿Servicios o Venta de bienes, cuál elijo?":"Services or Sale of goods — which one do I choose?","\"Venta de bienes\" si el cliente vende productos o mercadería. \"Servicios\" si factura por su trabajo, asesoramiento o prestaciones. Cada una tiene topes y cuotas distintas.":"\"Sale of goods\" if the client sells products or merchandise. \"Services\" if they bill for their work, advice or services rendered. Each has different caps and payments.","¿Qué pasa si una cuota queda vencida?":"What happens if a payment becomes overdue?","Queda marcada en rojo en la pestaña \"Deudas\" y también aparece como alerta en el Dashboard del cliente, para que puedas actuar antes de que se acumule.":"It's marked in red in the \"Debts\" tab and also shows up as an alert on the client's Dashboard, so you can act before it builds up.","¿Qué hace la pestaña Asesor?":"What does the Advisor tab do?","Analiza los datos cargados del cliente y arma un diagnóstico: cuánto le falta para el tope de su categoría, si se perfila una recategorización, cuánto le queda realmente después de costos e impuestos, qué obligaciones tiene atrasadas y cuánto conviene apartar cada mes. Es orientativo: no reemplaza al contador ni a la liquidación oficial de ARCA.":"It analyzes the client's data and builds a diagnosis: how far they are from their category cap, whether a recategorization is looming, how much is really left after costs and taxes, which obligations are overdue and how much to set aside each month. It's indicative: it doesn't replace the accountant or ARCA's official assessment.","🔴 Crítico":"🔴 Critical","Crítico":"Critical","🟡 Alerta":"🟡 Warning","Facturación acumulada (12 meses)":"Cumulative billing (12 months)","Superficie afectada":"Floor area used","Alquileres devengados":"Accrued rent","Energía eléctrica":"Electricity","Cliente sin nombre":"Unnamed client","Mandarle un recordatorio por mail al cliente":"Send the client a reminder by email","Para importar facturas, soltá el archivo dentro del recuadro punteado de \"Importar facturas de gastos\" (pestaña Control ARCA).":"To import invoices, drop the file inside the dotted box of \"Import expense invoices\" (ARCA Check tab).","Preferencias de avisos guardadas.":"Alert preferences saved.","Windows no dio permiso para mostrar avisos de escritorio. Lo podés habilitar desde el candadito de la barra de direcciones.":"Windows didn't grant permission to show desktop notifications. You can enable it from the padlock in the address bar.","El navegador tiene bloqueados los avisos para esta página. Habilitalos desde el candadito de la barra de direcciones.":"The browser is blocking notifications for this page. Enable them from the padlock in the address bar.","Este cliente no tiene un email cargado en su ficha.":"This client has no email in their file.","No hay avisos pendientes. Todo en orden.":"No pending alerts. Everything is in order.","Cargá primero tu email en \"Configurar avisos\".":"Enter your email first in \"Alert settings\".","Sin nombre":"Unnamed","En mora":"Overdue","Cliente eliminado.":"Client deleted.","Cliente reanudado.":"Client resumed.","Cliente pausado.":"Client paused.","modificar sus datos":"edit their data","desde el":"since","Motivo: \"":"Reason: \"","Sin deuda registrada":"No debt recorded","Recategorización obligatoria.":"Mandatory recategorization.","¿Qué pasa si facturo $X este mes?":"What if I bill $X this month?","Diferencia significativa":"Significant difference","Diferencia menor":"Minor difference","No imputado":"Not allocated","no se pudo acceder al archivo.":"the file couldn't be accessed.","es una planilla de Excel. Abrila y usá \"Guardar como → CSV\" (delimitado por comas o por punto y coma).":"is an Excel spreadsheet. Open it and use \"Save as → CSV\" (comma- or semicolon-delimited).","es un PDF: no se puede leer automáticamente. Exportá el listado como CSV o cargá el comprobante con \"Agregar registro\".":"is a PDF: it can't be read automatically. Export the list as CSV or enter the invoice with \"Add record\".","es una imagen: no se puede leer automáticamente. Cargá el comprobante con \"Agregar registro\".":"is an image: it can't be read automatically. Enter the invoice with \"Add record\".","(sin extensión)":"(no extension)","está vacío (o es una carpeta).":"is empty (or is a folder).","no se pudo leer (¿es una carpeta, o el archivo cambió mientras se cargaba?).":"couldn't be read (is it a folder, or did the file change while loading?).","parece una planilla de Excel (.xlsx) con la extensión cambiada. Guardala como CSV desde Excel.":"looks like an Excel spreadsheet (.xlsx) with the extension changed. Save it as CSV from Excel.","parece una planilla de Excel antigua (.xls) con la extensión cambiada. Guardala como CSV desde Excel.":"looks like an old Excel spreadsheet (.xls) with the extension changed. Save it as CSV from Excel.","es un PDF con la extensión cambiada.":"is a PDF with the extension changed.","es una imagen con la extensión cambiada.":"is an image with the extension changed.","no es un archivo de texto (contiene datos binarios).":"isn't a text file (it contains binary data).","no se pudo decodificar el texto.":"the text couldn't be decoded.","el archivo no tiene contenido.":"the file has no content.","hay comillas sin cerrar: revisá que las filas se hayan leído bien.":"there are unclosed quotes: check that the rows were read correctly.","parece una fila de totales":"looks like a totals row","faltan columnas (se necesita al menos fecha e importe)":"columns are missing (at least date and amount are needed)","falta el importe":"amount missing","importe en cero":"amount is zero","importe negativo (¿nota de crédito?): cargala a mano si corresponde":"negative amount (credit note?): enter it manually if applicable","Sin especificar":"Not specified","a nombre":"in name","Abrí un cliente antes de importar facturas.":"Open a client before importing invoices.","importar facturas":"import invoices","Todavía se está procesando el archivo anterior. Esperá un instante.":"The previous file is still being processed. Wait a moment.","No se detectó ningún archivo. Soltá un .csv o .txt (no texto ni enlaces).":"No file detected. Drop a .csv or .txt (not text or links).","no se encontró ningún comprobante válido":"no valid invoice was found","(revisá que tenga columnas fecha, proveedor e importe)":"(check that it has date, supplier and amount columns)","ocurrió un error inesperado al leerlo.":"an unexpected error occurred while reading it.","Importación:":"Import:","No se pudo importar ninguno de los archivos. Mirá el detalle debajo.":"None of the files could be imported. See the details below.","No se pudo completar la importación. No se guardó nada.":"The import couldn't be completed. Nothing was saved.","de «":"from «","A nombre":"In name","Incluir todos":"Include all","Incluir esta fila":"Include this row","Ya cargada":"Already entered","Repetida en el archivo":"Repeated in the file","A nombre de":"In the name of","Importe propio declarado":"Declared own amount","Agregar a Gastos ARCA":"Add to ARCA expenses","Esa importación era de otro cliente: se descartó para no mezclar datos.":"That import belonged to another client: it was discarded to avoid mixing data.","El cliente ya no existe.":"The client no longer exists.","No hay comprobantes seleccionados para agregar.":"No invoices selected to add.","Importado automáticamente desde archivo.":"Automatically imported from file.","No se detectó ningún archivo: soltaste texto o un enlace. Arrastrá un .csv o .txt desde tu computadora.":"No file detected: you dropped text or a link. Drag a .csv or .txt from your computer.","Actual":"Current","Bajando...":"Downloading...","sin datos":"no data","Inflación del INDEC actualizada.":"INDEC inflation updated.","No se pudo bajar el dato del INDEC. Revisá la conexión a internet.":"Couldn't download the INDEC figure. Check your internet connection.","Reanudar":"Resume","Sin códigos cargados":"No codes entered","¡Urgente!":"Urgent!","Sin observaciones cargadas.":"No notes entered.","editar la ficha":"edit the file","Editar ficha del cliente":"Edit client file","✓ CUIT válido":"✓ Valid CUIT","✗ El dígito verificador no coincide — revisá el número.":"✗ The check digit doesn't match — check the number.","La razón social es obligatoria.":"Business name is required.","El CUIT ingresado no es válido: revisá el dígito verificador antes de guardar.":"The CUIT entered isn't valid: check the check digit before saving.","Cliente agregado correctamente.":"Client added successfully.","Cambios guardados.":"Changes saved.","editar los parámetros":"edit the parameters","cargar ingresos y gastos":"enter income and expenses","Seleccioná el período.":"Select the period.","agregar vencimientos":"add due dates","editar vencimientos":"edit due dates","Editar vencimiento":"Edit due date","Completá al menos la obligación y la fecha de vencimiento.":"Fill in at least the obligation and the due date.","¿Eliminar este vencimiento?":"Delete this due date?","agregar registros ARCA":"add ARCA records","editar registros ARCA":"edit ARCA records","Editar registro ARCA":"Edit ARCA record","¿Eliminar este registro ARCA?":"Delete this ARCA record?","gestionar códigos de actividad":"manage activity codes","Principal":"Main","Eliminar código":"Delete code","Código de actividad agregado. Podés seguir buscando el próximo.":"Activity code added. You can keep searching for the next one.","¿Eliminar este código de actividad?":"Delete this activity code?","cargar cálculos de Ingresos Brutos":"enter Gross Income Tax calculations","Elegí primero un período.":"Choose a period first.","No hay facturación cargada para ese período en \"Ingresos y Gastos\".":"There's no billing entered for that period in \"Income & Expenses\".","Cálculo de Ingresos Brutos guardado.":"Gross Income Tax calculation saved.","Cuota fija":"Fixed fee","¿Eliminar este cálculo de Ingresos Brutos?":"Delete this Gross Income Tax calculation?","Sin datos":"No data","cargar la credencial de pago":"upload the payment credential","Credencial y cuenta corriente actualizadas.":"Credential and current account updated.","agregar gastos fijos":"add fixed expenses","editar gastos fijos":"edit fixed expenses","Editar gasto fijo":"Edit fixed expense","El concepto es obligatorio.":"The description is required.","¿Eliminar este gasto fijo?":"Delete this fixed expense?","Atención":"Attention","En orden":"In order","Estado y proyección de categoría":"Category status and projection","Flujo de caja y rentabilidad":"Cash flow and profitability","Obligaciones fiscales y coherencia":"Tax obligations and consistency","Previsión":"Forecast","Optimización y previsión de impuestos":"Tax optimization and forecast","Completar datos complementarios":"Complete supplementary data","ritmo típico":"typical pace","ritmo reciente":"recent pace","Sin facturación cargada en los últimos 12 meses":"No billing entered in the last 12 months","Cargá los ingresos mensuales en \"Ingresos y Gastos\" para activar la proyección de categoría y el análisis de rentabilidad.":"Enter monthly income in \"Income & Expenses\" to enable the category projection and profitability analysis.","Ir a Ingresos y Gastos":"Go to Income & Expenses","Facturación por encima del tope máximo del régimen":"Billing above the regime's maximum cap","Riesgo de exclusión antes del próximo corte":"Risk of exclusion before the next cutoff","Riesgo de exclusión si se mantiene el ritmo de los últimos 3 meses":"Risk of exclusion if the pace of the last 3 months continues","Superficie, energía o alquileres superan el máximo del régimen":"Floor area, energy or rent exceed the regime's maximum","Alguno de los parámetros físicos o de alquileres supera el límite de la categoría K, lo que es causal de exclusión. Revisalo en la pestaña Recategorización.":"One of the physical or rent parameters exceeds the category K limit, which is grounds for exclusion. Review it in the Recategorization tab.","Ir a Recategorización":"Go to Recategorization","los parámetros físicos o los alquileres superan el tope de la categoría actual":"the physical parameters or rent exceed the current category cap","más":"more","Simular en Recategorización":"Simulate in Recategorization","Si se sostiene el ritmo de los últimos 3 meses, cambiaría de categoría":"If the pace of the last 3 months holds, the category would change","Compras y gastos en el límite que habilita la exclusión":"Purchases and expenses at the limit that triggers exclusion","80% en venta de bienes":"80% for sale of goods","40% en servicios":"40% for services","La actividad no cubre sus costos y cargas":"The business doesn't cover its costs and charges","Ir a Gastos Fijos":"Go to Fixed Expenses","En esos meses los gastos y costos fijos superaron los ingresos (mismo criterio que la pestaña Resultados). Si se repite, hace falta un colchón para los meses flojos.":"In those months expenses and fixed costs exceeded income (same criterion as the Results tab). If it repeats, a cushion is needed for slow months.","Ir a Resultados":"Go to Results","1 mes con resultado negativo":"1 month with a negative result","Un mes aislado en rojo no preocupa, pero conviene entender qué pasó (gasto único, factura pendiente de cobro).":"A single month in the red isn't a concern, but it's worth understanding what happened (one-off expense, invoice pending collection).","Ingreso neto sin descontar Ingresos Brutos":"Net income without deducting Gross Income Tax","No hay cálculos de Ingresos Brutos cargados, así que el ingreso neto real está sobrestimado si el cliente tributa ese impuesto.":"There are no Gross Income Tax calculations entered, so the real net income is overstated if the client pays that tax.","Ir a Ingresos Brutos":"Go to Gross Income Tax","Cómo se estimaron cuota e Ingresos Brutos":"How the payment and Gross Income Tax were estimated","cuota fija mensual del último cálculo cargado":"fixed monthly fee from the last calculation entered","Ir a Deudas":"Go to Debts","No hay obligaciones cargadas en Deudas":"No obligations entered in Debts","Cargá las cuotas del Monotributo y demás vencimientos para que el asesor pueda controlar atrasos.":"Enter the Monotributo payments and other due dates so the advisor can check for arrears.","Sin obligaciones atrasadas ni próximas a vencer":"No overdue or upcoming obligations","Todo lo cargado en Deudas está pagado o vence en más de 15 días.":"Everything entered in Debts is paid or due in more than 15 days.","venta de bienes":"sale of goods","Ir a Cuota Monotributo":"Go to Monotributo Payment","Credencial de pago del Monotributo al día":"Monotributo payment credential up to date","Las cuotas de la credencial cargada están pagadas o vencen en más de 15 días.":"The installments on the uploaded credential are paid or due in more than 15 days.","Sin cálculos de Ingresos Brutos cargados":"No Gross Income Tax calculations entered","Si el cliente tributa Ingresos Brutos (Local, Convenio Multilateral o Simplificado), cargá los cálculos mensuales para controlar el impuesto provincial. Si está exento o no inscripto, verificalo en su constancia.":"If the client pays Gross Income Tax (Local, Multilateral Agreement or Simplified), enter the monthly calculations to keep track of the provincial tax. If they're exempt or not registered, check their certificate.","Hay facturación cargada en esos meses pero ningún cálculo de IIBB. Calculalo para no perder de vista el vencimiento provincial.":"There's billing entered for those months but no Gross Income Tax calculation. Calculate it so you don't lose sight of the provincial due date.","Ingresos Brutos calculados en los últimos meses cerrados":"Gross Income Tax calculated for the last closed months","Hay un cálculo cargado por cada mes con facturación.":"There's a calculation entered for every month with billing.","Los cálculos de Ingresos Brutos coinciden con la facturación cargada":"Gross Income Tax calculations match the billing entered","No hay diferencias mayores al 5% entre ambos.":"There are no differences greater than 5% between them.","Ir a ARCA":"Go to ARCA","Diferencias menores en la conciliación con ARCA":"Minor differences in the ARCA reconciliation","Gastos propios conciliados con lo que detecta ARCA":"Own expenses reconciled with what ARCA detects","Las diferencias están dentro del 5%.":"Differences are within 5%.","Verificá que correspondan realmente a la actividad del cliente: ARCA cruza los comprobantes con el CUIT del titular.":"Check that they really relate to the client's activity: ARCA cross-checks invoices against the holder's CUIT.","Sin fecha de próxima recategorización cargada":"No next recategorization date entered","Revisá facturación, superficie, energía y alquileres de los últimos 12 meses antes de que cierre la ventana.":"Review billing, floor area, energy and rent for the last 12 months before the window closes.","Todavía hay tiempo para ordenar los datos.":"There's still time to get the data in order.","Sin esos meses el acumulado de 12 meses y la proyección quedan subestimados y el semáforo puede mostrar más margen del real.":"Without those months, the 12-month total and the projection are understated and the traffic light may show more headroom than there really is.","Ingresos y gastos cargados al día":"Income and expenses up to date","Están cargados los últimos meses cerrados.":"The last closed months are entered.","Acreditaciones por encima del tope máximo del régimen":"Deposits above the regime's maximum cap","Las acreditaciones superan lo facturado":"Deposits exceed billing","Acreditaciones coherentes con la facturación":"Deposits consistent with billing","Sin dato de acreditaciones bancarias":"No bank deposit data","ARCA cruza los depósitos con lo facturado. Cargá el total acreditado en 12 meses para controlar esa coherencia.":"ARCA cross-checks deposits against billing. Enter the total deposited over 12 months to check that consistency.","Retenciones o percepciones en cuentas de cobro":"Withholdings or collections on payment accounts","Pedí el detalle de lo retenido y consultá con el contador cómo computarlo como pago a cuenta. Si no se aprovecha, se está pagando de más.":"Ask for the detail of what was withheld and check with the accountant how to credit it as a payment on account. If it isn't used, you're overpaying.","Sin fondo de emergencia declarado":"No emergency fund declared","y gastos personales":"and personal expenses","Se toman 6 meses porque la facturación es irregular.":"6 months are used because billing is irregular.","El fondo de emergencia cubre menos de un mes":"The emergency fund covers less than a month","Los gastos personales superan lo que deja la actividad":"Personal expenses exceed what the business generates","El ahorro declarado supera la capacidad calculada":"Declared savings exceed the calculated capacity","Sin gastos personales cargados":"No personal expenses entered","Sin ese dato no se puede calcular cuánto queda realmente para ahorrar ni dimensionar bien el fondo de emergencia.":"Without that figure it's not possible to calculate how much is really left to save or properly size the emergency fund.","Planificar el pase al Régimen General":"Plan the move to the General Regime","Con la facturación tan cerca del tope máximo, conviene proyectar con el contador el costo de estar en IVA y Ganancias (más autónomos y contabilidad) para decidir el momento, en vez de que el cambio llegue por exclusión.":"With billing so close to the maximum cap, it's best to project with the accountant the cost of being under VAT and Income Tax (plus self-employed contributions and bookkeeping) to decide the timing, instead of having the change come through exclusion.","Anticipar la recategorización":"Anticipate the recategorization","Reducir el costo de cobro":"Reduce collection costs","Revisar costos y precios":"Review costs and prices","Los gastos se comen buena parte de lo facturado. Identificá los tres rubros más pesados y actualizá los precios con la inflación: los topes del Monotributo se ajustan dos veces por año, y los precios también deberían acompañar.":"Expenses eat up a good part of billing. Identify the three heaviest items and update prices for inflation: Monotributo caps are adjusted twice a year, and prices should keep up too.","Separar el dinero de impuestos":"Set aside the tax money","Cerrar cada mes en la app":"Close each month in the app","Cargá ingresos, gastos y pagos dentro de los primeros días del mes siguiente. Con datos al día, el semáforo, la proyección y este diagnóstico son confiables.":"Enter income, expenses and payments within the first days of the following month. With up-to-date data, the traffic light, the projection and this diagnosis are reliable.","Ordenar la facturación":"Keep invoicing in order","Emití la factura electrónica en el momento del cobro o la entrega. Al facturar a consumidores finales, ARCA exige identificar al comprador por encima de un importe (verificá el umbral vigente en arca.gob.ar). Con clientes empresas, pedí siempre constancia de cualquier retención o percepción para computarla.":"Issue the electronic invoice at the time of collection or delivery. When invoicing end consumers, ARCA requires identifying the buyer above a certain amount (check the current threshold at arca.gob.ar). With business clients, always ask for proof of any withholding or collection so you can credit it.","Armar el fondo de emergencia":"Build the emergency fund","el cliente":"the client","Ojo, hay algo urgente":"Heads up, something is urgent","Vas bien, pero hay un par de cosas para mirar":"You're doing well, but there are a couple of things to look at","Todo en orden":"All in order","un pago vencido":"an overdue payment","pagos vencidos":"overdue payments","un vencimiento":"a due date","más de un vencimiento":"more than one due date","Con la cuota estás al día, sin atrasos. 👍":"Your payments are up to date, no arrears. 👍","bastante más":"quite a bit more","algo más":"somewhat more","bastante menos":"quite a bit less","algo menos":"somewhat less","e Ingresos Brutos":"and Gross Income Tax","Ojo: nunca dejes de emitir factura ni cambies fechas para \"no pasarte\" de categoría — eso sí te puede traer un problema serio con ARCA. Facturá todo como corresponde.":"Note: never stop issuing invoices or change dates to \"stay under\" a category — that can get you into serious trouble with ARCA. Invoice everything properly.","Seguí cargando los datos al día y te aviso apenas aparezca algo para resolver.":"Keep the data up to date and I'll let you know as soon as something comes up that needs attention.","Requiere atención inmediata":"Requires immediate attention","Hay puntos para vigilar":"There are points to watch","Faltan datos para diagnosticar":"Data missing for a diagnosis","Fuera del régimen":"Outside the regime","Promedio mensual":"Monthly average","Margen antes del tope":"Headroom before the cap","Excedido sobre el tope":"Exceeded over the cap","Ya no hay margen hasta el corte":"No headroom left before the cutoff","Lo que ARCA compara para decidir si corresponde cambiar de categoría: la facturación de los últimos 12 meses.":"What ARCA compares to decide whether a category change applies: billing for the last 12 months.","Facturación vs. tope máximo del régimen (categoría K)":"Billing vs. the regime's maximum cap (category K)","Si la facturación de 12 meses supera el tope de la categoría K, corresponde la exclusión del Monotributo. Rige tanto para servicios como para venta de bienes.":"If 12-month billing exceeds the category K cap, exclusion from the Monotributo applies. This holds for both services and sale of goods.","Compras y gastos vs. límite de exclusión":"Purchases and expenses vs. exclusion limit","80% (venta de bienes)":"80% (sale of goods)","40% (servicios)":"40% (services)","Supera el tope":"Exceeds the cap","Corte":"Cutoff","Gastos declarados":"Declared expenses","Gastos fijos activos":"Active fixed expenses","Ingresos Brutos (sin cálculos cargados)":"Gross Income Tax (no calculations entered)","Ingresos Brutos (estimado)":"Gross Income Tax (estimated)","Comisiones de cobro":"Collection fees","Ingreso neto real (12 m)":"Real net income (12 m)","Margen neto real":"Real net margin","Después de costos, cuota e IIBB":"After costs, payment and Gross Income Tax","Carga tributaria":"Tax burden","gastos declarados":"declared expenses","gastos fijos":"fixed expenses","El ingreso neto real y el margen se calculan apenas haya facturación cargada en los últimos 12 meses.":"Real net income and margin are calculated as soon as there's billing entered for the last 12 months.","Cuota de Monotributo":"Monotributo payment","sin cálculos cargados":"no calculations entered","sube por facturación irregular o cambio de categoría cercano":"rises with irregular billing or an upcoming category change","ajustes de cuota, atrasos, un mes flojo":"payment adjustments, arrears, a slow month","Ingreso neto real por mes":"Real net income per month","después de costos, cuota e IIBB":"after costs, payment and Gross Income Tax","Gastos personales por mes":"Personal expenses per month","Asesor: no se pudo armar el diagnóstico":"Advisor: the diagnosis couldn't be built","cargar datos complementarios":"enter supplementary data","Datos complementarios guardados.":"Supplementary data saved.","Más tarde":"Later","Hacer copia":"Make backup","Hola 👋 Soy el asistente de MC Monocontrol. Elegí una de las preguntas frecuentes de abajo.":"Hi 👋 I'm the MC Monocontrol assistant. Choose one of the frequently asked questions below.","Clientes en seguimiento":"Clients being tracked","En mora ahora mismo":"Overdue right now","Vencimientos en 30 días":"Due in 30 days","No tenés avisos pendientes por ahora.":"You have no pending alerts right now.","Mandarme el resumen por mail":"Email me the summary","Configurar avisos":"Alert settings","Pausado":"Paused","Ver":"View","¿Eliminar a":"Delete","? Esta acción no se puede deshacer.":"? This action can't be undone.","Vas a pausar a":"You're about to pause","por falta de pago. Mientras esté pausado no se van a poder editar sus datos.":"for non-payment. While paused, their data can't be edited.","Cliente pausado":"Client paused","Reanudar ahora":"Resume now","Este es un cliente de ejemplo/demostración":"This is a sample/demo client","precargado para que veas cómo funciona la aplicación. Podés editarlo, pausarlo o eliminarlo cuando quieras — no representa a una persona real.":"preloaded so you can see how the app works. You can edit, pause or delete it whenever you want — it doesn't represent a real person.",". Monitorear de cara a la próxima recategorización.":". Monitor ahead of the next recategorization.","Todos los parámetros dentro de límites normales. Sin vencimientos impagos.":"All parameters within normal limits. No unpaid due dates.","Categoría que correspondería:":"Category that would apply:","Seguiría dentro de la categoría":"Would stay within category","Sin vencimientos cargados.":"No due dates entered.","Sin deudas/vencimientos cargados.":"No debts/due dates entered.","Deuda impaga":"Unpaid debt","Total pagado":"Total paid","Obligaciones canceladas":"Settled obligations","Total 12 meses":"12-month total","Sin registros ARCA. Agregá el primero con el botón de arriba.":"No ARCA records. Add the first one with the button above.","imputado en la gestión":"allocated in the records","no imputado":"not allocated","(descartado de la gestión):":"(excluded from the records):","Archivos que no se pudieron leer:":"Files that couldn't be read:","No se importó ningún comprobante":"No invoices were imported","Formato esperado: una fila por comprobante con fecha, proveedor/concepto e importe (y opcionalmente \"a nombre\"), en un CSV o TXT separado por coma, punto y coma o tabulación.":"Expected format: one row per invoice with date, supplier/description and amount (and optionally \"in name\"), in a CSV or TXT separated by comma, semicolon or tab.","Fecha":"Date","Proveedor / Concepto":"Supplier / Description","Descartar":"Discard","Se agregan como \"Importe propio declarado\", pendientes de conciliar contra lo que detecte ARCA, y quedan imputadas en la gestión por defecto (podés cambiarlo después con el lápiz de cada fila, sin importar si están a nombre del contribuyente o de un tercero).":"They're added as \"Declared own amount\", pending reconciliation against what ARCA detects, and are allocated in the records by default (you can change it later with the pencil on each row, regardless of whether they're in the taxpayer's or a third party's name).","Sin gastos fijos cargados.":"No fixed expenses entered.","La inflación de":"Inflation in","fue de":"was",". El promedio de los últimos 3 meses es":". The average for the last 3 months is","Razón social":"Business name","Cuota mensual":"Monthly payment","Actividad principal":"Main activity","Ver todos":"View all","CBU débito":"Debit CBU","Banco / Alias":"Bank / Alias","Clave fiscal ARCA":"ARCA Clave Fiscal","Sin coincidencias. Cargá el código y la descripción a mano abajo.":"No matches. Enter the code and description manually below.","Todavía no cargaste ningún código de actividad.":"You haven't entered any activity codes yet.","Sin cálculos de Ingresos Brutos todavía. Agregá el primero con el botón de arriba.":"No Gross Income Tax calculations yet. Add the first one with the button above.","Todavía no cargaste la credencial de pago de este cliente.":"You haven't uploaded this client's payment credential yet.","Usá el botón \"Cargar credencial\" de arriba.":"Use the \"Upload credential\" button above.","Monto total a pagar":"Total amount to pay","Credencial cargada":"Credential uploaded","💬 Todavía no tengo con qué armar el resumen":"💬 I don't have enough yet to build the summary","📊 Cómo venís":"📊 How you're doing","Ya te corresponde pasar a la categoría":"You should already move up to category","Todavía podés facturar hasta":"You can still bill up to","✅ Qué hacer ahora":"✅ What to do now","Sumar más datos para afinar el diagnóstico":"Add more data to refine the diagnosis","Resumen rápido":"Quick summary","Ver el informe técnico completo":"View full technical report","Diagnóstico automático":"Automatic diagnosis","Asesor fiscal y financiero":"Tax and financial advisor","Datos complementarios":"Supplementary data","Proyección de la ventana móvil de 12 meses":"Rolling 12-month window projection","Momento":"Point in time","Ritmo típico":"Typical pace","Si sigue el ritmo 3m":"If the 3m pace continues","Cada fila muestra el acumulado de 12 meses al cierre de ese mes: se van descartando los meses más viejos y se suman meses proyectados.":"Each row shows the 12-month total at the end of that month: the oldest months drop off and projected months are added.","Ritmo 3m":"3m pace","Por mes":"Per month","% de la facturación":"% of billing","Ingreso neto real":"Real net income","Cuánto apartar por mes para impuestos y contingencias":"How much to set aside per month for taxes and contingencies","Apartar por mes":"Set aside per month","Las comisiones de las pasarelas no se suman: ya se descuentan antes de acreditar. La cuota es un monto fijo, por eso el porcentaje baja cuando se factura más.":"Gateway fees aren't added: they're already deducted before being deposited. The payment is a fixed amount, so the percentage drops as billing increases.","Fondo de emergencia":"Emergency fund","Acciones prácticas recomendadas":"Recommended practical actions","Diagnóstico orientativo calculado con los datos cargados y con reglas simples; no constituye asesoramiento profesional ni una liquidación oficial. Topes, cuotas y causales de exclusión se verifican siempre en":"Indicative diagnosis calculated with the data entered and simple rules; it isn't professional advice or an official assessment. Caps, payments and grounds for exclusion must always be verified on","y con el contador.":"and with the accountant.","No se pudo armar el diagnóstico.":"The diagnosis couldn't be built.","Revisá que los datos del cliente estén completos. El resto de la app sigue funcionando con normalidad.":"Check that the client's data is complete. The rest of the app keeps working normally.","Cuota":"Payment","Sueldo":"Salary","Servicio":"Service","Seguro":"Insurance","Publicidad":"Advertising","Impuesto":"Tax","servicios":"services","bienes":"goods","Rentabilidad":"Profitability","Obligaciones":"Obligations","Proyección al corte":"Projection at cutoff","El mes en curso cuenta con lo cargado hasta hoy.":"The current month counts what's been entered up to today.","Completá los datos complementarios para medir la cobertura del fondo de emergencia.":"Complete the supplementary data to measure emergency fund coverage.","Faltan datos complementarios.":"Supplementary data missing.","Con los medios de cobro, gastos personales, fondo de emergencia y acreditaciones el asesor mide comisiones, capacidad de ahorro y coherencia con ARCA.":"With payment methods, personal expenses, emergency fund and deposits, the advisor measures fees, savings capacity and consistency with ARCA.","Todavía no hay facturación cargada en los últimos 12 meses.":"There's no billing entered in the last 12 months yet.","Cargá los ingresos y gastos mensuales para que el asesor pueda proyectar la categoría, calcular la rentabilidad y armar el diagnóstico.":"Enter monthly income and expenses so the advisor can project the category, calculate profitability and build the diagnosis.","Cliente de ejemplo precargado, no es una persona real":"Preloaded sample client, not a real person","Pausar por falta de pago":"Pause for non-payment","Reanudar cliente":"Resume client","Mandarme también un mail apenas aparezca un aviso nuevo":"Also email me as soon as a new alert comes up","Cuenta que envía los mails":"Account that sends the emails","Gmail que envía":"Sending Gmail","Contraseña de aplicación de Google":"Google app password","16 letras":"16 letters","¿Cómo saco la contraseña de aplicación?":"How do I get the app password?","1.":"1.","con ese Gmail. Si te dice que no está disponible, primero activá la":"with that Gmail. If it says it's not available, first turn on","verificación en dos pasos":"2-Step Verification","Poné un nombre (por ejemplo \"MC Monocontrol\") y tocá":"Enter a name (for example \"MC Monocontrol\") and tap","Crear":"Create","Google te muestra una clave de 16 letras: copiala y pegala acá arriba. No es tu contraseña normal, y la podés borrar desde Google cuando quieras.":"Google shows you a 16-letter key: copy it and paste it above. It isn't your regular password, and you can delete it from Google whenever you want.","La clave queda guardada cifrada solo en esta computadora.":"The key is stored encrypted on this computer only.","Guardar cuenta y probar":"Save account and test","Los avisos te llegan":"Alerts reach you","solos":"automatically","al email de arriba: el resumen según la frecuencia elegida y, si lo marcaste, un mail apenas aparece un aviso nuevo. La app tiene que estar abierta (o abrirse ese día) para mandarlos. Desde cada aviso también podés mandarle un recordatorio al cliente con un clic.":"at the email above: the summary at the chosen frequency and, if you checked it, an email as soon as a new alert comes up. The app has to be open (or opened that day) to send them. From each alert you can also send the client a reminder with one click.","Para que los mails salgan":"For emails to go out",", configurá abajo, una única vez, el Gmail que los envía. Mientras tanto, el resumen se abre en tu programa de mail para que toques Enviar.":", set up below, just once, the Gmail that sends them. Meanwhile, the summary opens in your email program so you can tap Send.","El resumen se arma con los avisos reales y se abre listo en tu programa de mail: solo tenés que tocar":"The summary is built from the actual alerts and opens ready in your email program: you just have to tap",". En la app de escritorio (el programa instalado) los mails pueden salir solos.":". In the desktop app (the installed program) emails can go out automatically.","Configurada:":"Set up:","Cambiar":"Change","Quitar":"Remove","Todavía no configuraste la cuenta que envía.":"You haven't set up the sending account yet.","Mandando un mail de prueba…":"Sending a test email…","Mail de prueba enviado a":"Test email sent to",". Revisá la bandeja de entrada (o Spam, la primera vez).":". Check your inbox (or Spam, the first time).","Cuenta guardada: los mails ya salen solos.":"Account saved: emails now go out automatically.","La cuenta se guardó, pero el mail de prueba falló. Mirá el detalle.":"The account was saved, but the test email failed. See the details.","Cuenta de envío quitada.":"Sending account removed.","No se pudo guardar la cuenta.":"Couldn't save the account.","Sí, enviar":"Yes, send","Gmail rechazó el usuario o la contraseña de aplicación. Revisá que sea la contraseña de aplicación de 16 letras (no tu contraseña normal) y que corresponda a ese Gmail.":"Gmail rejected the username or app password. Check that it's the 16-letter app password (not your regular password) and that it belongs to that Gmail.","No hay conexión con Gmail. Revisá la conexión a internet.":"Can't connect to Gmail. Check your internet connection.","Falta configurar la cuenta que envía los mails.":"The account that sends the emails hasn't been set up.","El email de destino no es válido.":"The destination email isn't valid.","El email que envía no es válido.":"The sending email isn't valid.","Falta la contraseña de aplicación (16 letras).":"The app password (16 letters) is missing.","Recordatorios de vencimientos":"Due date reminders","Mandarme un recordatorio antes de cada vencimiento cargado (cuotas, deudas, planes de pago, Ingresos Brutos)":"Send me a reminder before each due date entered (payments, debts, payment plans, Gross Income Tax)","Avisarme:":"Remind me:","7 días antes":"7 days before","3 días antes":"3 days before","1 día antes":"1 day before","el mismo día":"on the day","Recordarme el vencimiento mensual del Monotributo (día 20, o el siguiente día hábil), con el estado de cada cliente":"Remind me of the monthly Monotributo due date (the 20th, or the next business day), with each client's status","Firma de los mails a tus clientes":"Signature for emails to your clients","Ej: Juan Pérez · Estudio contable · 11 1234-5678":"E.g.: Juan Pérez · Accounting firm · 11 1234-5678","Borrar todos":"Delete all","Borrar todos los avisos de la campanita":"Delete all alerts from the bell","Borrar este aviso":"Delete this alert","Volver a mostrarlos":"Show them again","Avisos borrados de la campanita. Si algo cambia, vuelven a aparecer.":"Alerts deleted from the bell. If something changes, they'll show up again.","(estimación con la inflación real del INDEC)":"(estimate using actual INDEC inflation)","Sube de categoría:":"Moves up a category:","Suben de categoría:":"Move up a category:","Queda justo:":"Right at the limit:","Quedan justo:":"Right at the limit:","Puede bajar y pagar menos:":"Can move down and pay less:","Pueden bajar y pagar menos:":"Can move down and pay less:","12 meses reales":"12 actual months","No necesita hacer nada: mantiene margen aun con la facturación estimada hasta el cierre.":"No action needed: there's headroom even with the estimated billing through the cutoff.","Tiene poco margen: un mes más fuerte de lo habitual lo puede llevar a la categoría siguiente.":"Little headroom: a stronger-than-usual month could push it into the next category.","1 · Lo que tiene que saber el cliente":"1 · What the client needs to know","Puede facturar hasta":"Can bill up to","Sin margen":"No headroom","el período ya cerró":"the period has already closed","2 · Cómo viene facturando":"2 · Billing trend","por mes, sin contar meses atípicos":"per month, excluding atypical months","estable · últimos 3 meses":"steady · last 3 months","Crecimiento contra la inflación":"Growth vs. inflation","hace falta la facturación de los últimos 24 meses":"requires billing for the last 24 months","3 · ¿Y si entra un trabajo grande?":"3 · What if a big job comes in?","Monto del trabajo ($)":"Job amount ($)","Se realiza y factura en":"Performed and invoiced in","Ingresá un monto para ver cómo impacta en la recategorización.":"Enter an amount to see how it affects the recategorization.","Cuenta en el mes en que el trabajo efectivamente se realiza y se factura. Postergar la emisión de una factura para no cambiar de categoría no está permitido.":"It counts in the month the job is actually performed and invoiced. Postponing an invoice to avoid changing category is not allowed.","Ver cómo se calcula":"See how it's calculated","Total estimado del período que evalúa ARCA":"Estimated total for the period ARCA evaluates","Dato":"Source","estimado":"estimated","Sin conexión con el INDEC: la inflación se estima en 2% mensual hasta que se pueda bajar el dato real.":"No connection to INDEC: inflation is estimated at 2% per month until the actual figure can be downloaded.","Para proyectar la recategorización hace falta la facturación de al menos los últimos 2 meses. Cargala en":"To project the recategorization, billing for at least the last 2 months is needed. Enter it in","El promedio de los últimos 3 meses cerrados. Si es mayor que el ritmo típico, el cliente viene facturando más que de costumbre; si es menor, viene bajando.":"The average of the last 3 closed months. If it's higher than the typical pace, the client is billing more than usual; if lower, billing is falling.","Se calcula comparando los últimos 12 meses con los 12 anteriores, descontando la inflación. Hace falta tener cargada la facturación de 24 meses.":"It's calculated by comparing the last 12 months with the previous 12, discounting inflation. Billing for 24 months must be entered.","Supera el tope máximo del Monotributo.":"Exceeds the Monotributo's maximum cap.",", según lo que viene facturando y los topes actualizados por inflación.":", based on current billing and the caps updated for inflation.","y pagar menos.":"and pay less.","Ver detalle":"View details","A mitad de semestre no obliga a nada: lo que define la categoría es la proyección de arriba.":"Mid-semester this doesn't require any action: the projection above is what defines the category.","Hoy":"Today","Inflación":"Inflation","Ritmo reciente":"Recent pace","Período que evalúa ARCA":"Period ARCA evaluates","Ya facturó":"Already billed","Suma de lo facturado en los últimos 12 meses, contando el mes en curso. Se corre todos los meses. Ojo: no es el número que usa ARCA para recategorizar (ARCA mira enero a diciembre o julio a junio); ese está en la pestaña Recategorización.":"Total billed over the last 12 months, including the current month. It rolls forward every month. Note: it isn't the figure ARCA uses to recategorize (ARCA looks at January to December or July to June); that one is in the Recategorization tab.","Eliminar":"Delete","Vencida":"Overdue","Alerta":"Warning","Bienes":"Goods","Monitorear.":"Monitor.","— Servicios":"— Services","— Venta de bienes":"— Sale of goods","Editar parámetros →":"Edit parameters →","El código de 6 dígitos que describe a qué te dedicás, tal como figura en tu constancia de inscripción de ARCA. Escribí el código o una palabra clave y elegí una opción de la lista.":"The 6-digit code that describes what you do, as shown on your ARCA registration certificate. Type the code or a keyword and pick an option from the list.","Escribí el código o una palabra clave y elegí una opción de la lista.":"Type the code or a keyword and pick an option from the list.","Si tiene más de una actividad dada de alta, buscalas y elegilas de la lista: se van sumando separadas por punto y coma.":"If they have more than one registered activity, search and pick them from the list: they are added separated by semicolons.","Escribí el código o una palabra (ej: 620100 o diseño)":"Type the code or a word (e.g. 620100 or design)","Escribí el código o una palabra (ej: publicidad)":"Type the code or a word (e.g. advertising)","Sin coincidencias. Podés escribir el código y la descripción a mano.":"No matches. You can type the code and description manually.","Podés escribir el código y la descripción a mano.":"You can type the code and description manually.","Puede cargar todas las que tenga dadas de alta: busque cada una y elíjala de la lista. Se agregan abajo y se quitan con la ✕.":"You can add every registered activity: search for each one and pick it from the list. They appear below and can be removed with the ✕.","Se agregan abajo y se quitan con la ✕.":"They appear below and can be removed with the ✕.","Buscar y agregar otra actividad (ej: publicidad)":"Search and add another activity (e.g. advertising)","Los parámetros físicos o los alquileres superan el tope de la categoría actual.":"The physical parameters or rent exceed the cap of the current category.","A mitad de semestre no obliga a nada: la categoría se define en la próxima recategorización, con lo facturado en el período que evalúa ARCA y los topes actualizados por inflación.":"Mid-semester this doesn't require any action: the category is set at the next recategorization, based on billing in the period ARCA evaluates and the inflation-adjusted caps.","Ver la proyección":"See the projection","Por superficie, energía o alquileres ya te corresponde la categoría":"Based on floor area, energy or rent, you already qualify for category","Cuotas automáticas":"Automatic payments","Todos los meses la app agrega sola en Deudas la cuota del Monotributo y, si corresponde, la de Ingresos Brutos Simplificado de ARBA, con el importe de la tabla oficial según la categoría. En febrero y agosto los importes se actualizan por la inflación del INDEC.":"Every month the app automatically adds to Debts the Monotributo payment and, when applicable, the ARBA Simplified Gross Income Tax payment, using the official table amount for the category. In February and August the amounts are updated by INDEC inflation.","Generar las cuotas automáticamente todos los meses":"Generate the payments automatically every month","Ingresos Brutos Simplificado ARBA incluido (Monotributo Unificado)":"ARBA Simplified Gross Income Tax included (Unified Monotributo)","Paga con débito automático":"Pays by automatic debit","Al pasar el vencimiento, la cuota se da por cobrada sola. Si el banco no la debitó, tocá \"No se cobró\" en Deudas y queda como deuda.":"Once the due date passes, the payment is automatically considered collected. If the bank didn't debit it, tap \"Not collected\" in Debts and it stays as a debt.","La cuota incluye:":"The payment includes:","Impuesto integrado":"Integrated tax","Jubilación (SIPA)":"Pension (SIPA)","Próxima cuota:":"Next payment:",", vence el":", due on","· Monotributo":"· Monotributo","+ IIBB ARBA":"+ ARBA gross income tax","Importe estimado con la inflación del INDEC.":"Amount estimated with INDEC inflation.","Débito automático":"Automatic debit","No se cobró":"Not collected","El banco no debitó esta cuota":"The bank didn't debit this payment","Marcada como no cobrada: queda como deuda vencida.":"Marked as not collected: it stays as an overdue debt.","Configuración de cuotas automáticas guardada.":"Automatic payment settings saved.","Importe estimado con la inflación del INDEC hasta que ARCA publique la escala.":"Amount estimated with INDEC inflation until ARCA publishes the scale.","El débito automático no se cobró.":"The automatic debit was not collected.","Ingresos Brutos ARBA — Régimen Simplificado":"ARBA Gross Income Tax — Simplified Regime","Se paga junto con la cuota del Monotributo (Monotributo Unificado).":"Paid together with the Monotributo payment (Unified Monotributo).","Traer desde ARCA":"Import from ARCA","Actualizar desde ARCA":"Update from ARCA","Traer cliente desde ARCA":"Import client from ARCA","Entrá a ARCA con la clave fiscal del cliente y la app lo carga completo":"Log in to ARCA with the client's tax password and the app loads everything","Entrá a ARCA y la app actualiza todo este cliente":"Log in to ARCA and the app updates this entire client","Se abre ARCA en una ventana aparte.":"ARCA opens in a separate window.","Ingresá con la clave fiscal":"Log in with the tax password","(del cliente, o la tuya si te delegó sus servicios) y la app recorre todo sola.":"(the client's, or yours if they delegated their services to you) and the app goes through everything on its own.","Solo lee":"It only reads",": no paga, no presenta ni modifica nada en ARCA. La clave no se guarda y la sesión se borra al cerrar la ventana.":": it doesn't pay, file or change anything in ARCA. The password isn't stored and the session is deleted when the window closes.","Qué se va a leer":"What will be read","Abrir ARCA":"Open ARCA","Aplicar cambios":"Apply changes","Monotributo: categoría, cuota, débito automático e IIBB":"Monotributo: category, payment, automatic debit and gross income tax","Datos del monotributo: actividades, obra social y energía":"Monotributo details: activities, health insurance and energy","Datos personales: domicilio, mails y teléfonos":"Personal details: address, emails and phones","Cuenta corriente: cuotas pagadas, deudas y saldo a favor":"Current account: paid installments, debts and credit balance","Facturas emitidas (ingresos)":"Issued invoices (income)","Facturas recibidas (gastos)":"Received invoices (expenses)","No había nada nuevo: estaba al día.":"There was nothing new: it was up to date.","Se abrió ARCA. Ingresá con la clave fiscal; el resto lo hace la app.":"ARCA opened. Log in with the tax password; the app does the rest.","La ventana de ARCA ya está abierta.":"The ARCA window is already open.","Abriendo el servicio Monotributo…":"Opening the Monotributo service…","Abriendo Mis Comprobantes…":"Opening Mis Comprobantes…","Abriendo la cuenta corriente (CCMA)…":"Opening the current account (CCMA)…","Abriendo las facturas emitidas…":"Opening issued invoices…","Calculando el saldo de la cuenta corriente…":"Calculating the current account balance…","Buscando las facturas emitidas…":"Searching issued invoices…","Buscando las facturas recibidas…":"Searching received invoices…","Listo: se leyó todo lo de ARCA. Ya podés aplicar los cambios.":"Done: everything was read from ARCA. You can now apply the changes.","ARCA cerró la sesión por inactividad. Volvé a ingresar desde la ventana principal de ARCA.":"ARCA closed the session due to inactivity. Log in again from the main ARCA window.","En Comprobantes en línea elegí la empresa (el cliente) para seguir.":"In Comprobantes en línea, choose the company (the client) to continue.","Se cerró la ventana de ARCA.":"The ARCA window was closed.","La actualización desde ARCA está disponible en el programa de escritorio de MC Monocontrol.":"Updating from ARCA is available in the MC Monocontrol desktop program.","Todavía no se leyó ningún dato con CUIT de ARCA.":"No data with a CUIT has been read from ARCA yet.","Cliente nuevo creado con los datos de ARCA.":"New client created with ARCA data.","Facturación:":"Billing:","actualizados con las facturas emitidas.":"updated with the issued invoices.","Gastos:":"Expenses:","en Control ARCA":"in Control ARCA","(las de proveedores nuevos quedan \"a confirmar\").":"(those from new suppliers stay \"to be confirmed\").","Pago de la cuota:":"Payment method:","débito automático":"automatic debit","(según ARCA).":"(according to ARCA).","Ingresos Brutos:":"Gross Income Tax:","Régimen Simplificado ARBA":"ARBA Simplified Regime",", incluido en la cuota.":", included in the payment.","Nuevo proveedor: a confirmar si es del negocio. Mientras tanto no se imputa.":"New supplier: confirm whether it's a business expense. Meanwhile it isn't allocated.","· saldo a favor":"· credit balance","El saldo a favor se puede reimputar en ARCA para cancelar parte de la deuda del mismo impuesto.":"The credit balance can be reallocated in ARCA to pay part of the debt for the same tax.","Pagada según ARCA.":"Paid according to ARCA.","Sin comprobantes emitidos en ARCA.":"No documents issued in ARCA.","Fecha de alta en el Monotributo":"Monotributo registration date","Débito automático: banco y CBU o tarjeta (si tiene)":"Automatic debit: bank and CBU or card (if any)","Planes de pago (si tiene)":"Payment plans (if any)","no figura":"not shown","Sin planes":"No plans","Son datos que ARCA no tiene y solo sabe el cliente. La app no los inventa: quedan acá hasta que se cargan o se marcan como \"No aplica\".":"This is data ARCA doesn't have and only the client knows. The app doesn't make it up: it stays here until it's entered or marked as \"Not applicable\".","Pedirle los datos al cliente":"Ask the client for the data","Completar":"Complete","No aplica":"Not applicable","Es el mismo":"It's the same","Mail del cliente":"Client email","Hace falta para mandarle avisos y pedirle datos.":"Needed to send notices and request data.","Se completa sola al actualizar desde ARCA; si no aparece, pedísela al cliente.":"Filled in automatically when updating from ARCA; if it doesn't appear, ask the client.","Banco y CBU":"Bank and CBU","Paga con débito automático: conviene saber de qué cuenta.":"Pays by automatic debit: it's worth knowing from which account.","Superficie del local (m²)":"Premises area (m²)","Es un parámetro de la categoría. ARCA solo dice si hay local registrado.":"It's a category parameter. ARCA only says whether premises are registered.","Alquiler del local":"Premises rent","También es un parámetro de la categoría.":"It's also a category parameter.","Gastos sin factura a su nombre":"Expenses without invoices in their name","Compras del negocio como consumidor final o en efectivo: ARCA no las ve.":"Business purchases as a final consumer or in cash: ARCA can't see them.","Gastos fijos del negocio":"Business fixed expenses","Alquiler, sueldos, servicios, seguros, sistemas.":"Rent, salaries, utilities, insurance, software.","Datos del Asesor":"Advisor data","Cobros digitales y comisiones, gastos personales y acreditaciones bancarias.":"Digital collections and fees, personal expenses and bank deposits.","Régimen de Ingresos Brutos":"Gross Income Tax regime","No figura el Simplificado de ARBA: puede estar en Régimen Local o Convenio Multilateral.":"The ARBA Simplified regime isn't shown: it may be under the Local Regime or Multilateral Agreement.","No hay datos pendientes para pedirle.":"There's no pending data to request.","Quedan":"There are","(los sabe solo el cliente). Los ves en la":"(only the client knows them). You'll find them in the",", en \"Datos para completar\", con un botón para pedírselos por mail.":", under \"Data to complete\", with a button to request them by email.","Planes de pago:":"Payment plans:","Planes de pago: no tiene planes vigentes.":"Payment plans: no active plans.","Planes de pago vigentes según ARCA:":"Active payment plans according to ARCA:","Según ARCA no tiene planes de pago vigentes.":"According to ARCA there are no active payment plans.","Leyendo la adhesión al débito automático…":"Reading the automatic debit enrollment…","Buscando planes de pago…":"Searching payment plans…","No encontré el acceso a las facturas emitidas: abrí \"Comprobantes en línea\" desde ARCA y la app las lee.":"I couldn't find the access to issued invoices: open \"Comprobantes en línea\" from ARCA and the app reads them.","Datos para completar":"Data to complete","Cuando termina,":"When it finishes,","los cambios se aplican solos":"the changes are applied automatically","y acá ves el resumen; si cerrás ARCA antes, se aplica lo que alcanzó a leer.":"and you see the summary here; if you close ARCA earlier, whatever was read is applied.","Listo: se leyó todo lo de ARCA y se aplicó al cliente. Ya podés cerrar la ventana de ARCA.":"Done: everything was read from ARCA and applied to the client. You can now close the ARCA window.","Buscando las facturas recibidas de los últimos 12 meses…":"Searching received invoices from the last 12 months…","En Mis Comprobantes elegí a quién representar (el cliente). Después la app sigue sola.":"In Mis Comprobantes choose whom to represent (the client). Then the app continues on its own.","Sin definir":"Not set","Simplificado ARBA (incluido en la cuota)":"ARBA Simplified (included in the payment)","Régimen Local (anticipo mensual)":"Local Regime (monthly advance)","Convenio Multilateral (CM03)":"Multilateral Agreement (CM03)","No está inscripto":"Not registered","Provincia":"Province","Alícuota (%)":"Rate (%)","Día de vencimiento":"Due day","Cada mes cerrado se genera el anticipo con la facturación real del mes por la alícuota, con el vencimiento oficial según la terminación del CUIT (ARBA o Convenio Multilateral). Es una estimación: hay que descontar retenciones y percepciones, y en Convenio el importe final sale del CM03 con los coeficientes. Para otras provincias en Régimen Local indicá el día de vencimiento de su calendario.":"For each closed month the advance is generated with the month's actual billing times the rate, with the official due date by CUIT ending (ARBA or Multilateral Agreement). It's an estimate: withholdings and perceptions must be deducted, and under the Multilateral Agreement the final amount comes from the CM03 with each jurisdiction's coefficients. For other provinces under the Local Regime, enter the due day from their calendar.","Alícuota de Ingresos Brutos":"Gross Income Tax rate","Sin alícuota no se pueden calcular los anticipos. Se carga en Cuota Monotributo → Cuotas automáticas.":"Without a rate the advances can't be calculated. Set it in Monotributo Payment → Automatic payments.","Anticipo IIBB — Convenio Multilateral (CM03)":"Gross income tax advance — Multilateral Agreement (CM03)","Fecha estimada con el calendario 2026 hasta que se publique el del año.":"Date estimated with the 2026 calendar until the year's calendar is published.","todavía no se actualizó desde ARCA.":"not yet updated from ARCA.","Avisarme si un cliente no se actualiza desde ARCA hace más de":"Notify me if a client hasn't been updated from ARCA for more than","15 días":"15 days","30 días":"30 days","60 días":"60 days","Abrir MC Monocontrol con Windows (en segundo plano)":"Open MC Monocontrol with Windows (in the background)","El programa arranca solo al prender la compu, minimizado junto al reloj. Así los avisos, los mails, las cuotas automáticas y la inflación del INDEC se actualizan todos los días aunque no lo abras. Al cerrar la ventana sigue funcionando ahí; para salir del todo, clic derecho en el ícono → Salir.":"The program starts on its own when the computer turns on, minimized next to the clock. That way notices, emails, automatic payments and INDEC inflation update every day even if you don't open it. Closing the window keeps it running there; to quit completely, right-click the icon → Exit.","Actualizar todos":"Update all","Actualiza desde ARCA a todos los clientes, uno por uno":"Updates all clients from ARCA, one by one","No hay clientes con CUIT para actualizar.":"There are no clients with a CUIT to update.","Ingresá con":"Log in with","su":"their","clave fiscal. Cuando termina, sigue sola con el próximo.":"tax password. When it finishes, it moves on to the next one by itself.","Seguir con el próximo":"Continue with the next one","Reintentar este":"Retry this one","Terminar":"Finish","Informe PDF":"PDF report","Un PDF prolijo con su situación, la proyección de recategorización, las deudas y recomendaciones, para mandárselo o imprimirlo":"A clean PDF with their situation, recategorization projection, debts and recommendations, to send or print","El navegador bloqueó la ventana del informe. Permití las ventanas emergentes para esta página.":"The browser blocked the report window. Allow pop-ups for this page.","Convenio Multilateral: alícuotas y coeficientes (solo si está en Convenio)":"Multilateral Agreement: rates and coefficients (only if under the Agreement)","Está en Convenio Multilateral: abriendo SIFERE para leer alícuotas y coeficientes…":"Under the Multilateral Agreement: opening SIFERE to read rates and coefficients…","SIFERE: abrí la última declaración jurada presentada (CM03) y la app lee las alícuotas y coeficientes.":"SIFERE: open the last filed return (CM03) and the app reads the rates and coefficients.","Clasificar por proveedor":"Classify by supplier","Marcá cada proveedor como":"Mark each supplier as","del negocio":"business","(sus facturas se imputan como gasto) o":"(their invoices are allocated as expenses) or","personal":"personal","(quedan afuera). Se aplica a todas sus facturas y a las que lleguen después desde ARCA.":"(left out). It applies to all their invoices and to those arriving later from ARCA.","Del negocio":"Business","Personal":"Personal","A confirmar":"To confirm","Mixto":"Mixed","Gasto del negocio (clasificado por proveedor).":"Business expense (classified by supplier).","Gasto personal o ajeno a la actividad: no se imputa (clasificado por proveedor).":"Personal or non-business expense: not allocated (classified by supplier).","servicio público del local":"utility for the premises","gasto personal (salud, seguro de viaje, entretenimiento o educación)":"personal expense (health, travel insurance, entertainment or education)","insumo o servicio para el negocio":"supply or service for the business","Pago doble detectado":"Double payment detected","Lo pagado de más quedó como saldo a favor.":"The overpayment was left as a credit balance.","Un saldo a favor no se usa solo: hay que reimputarlo en la cuenta corriente de ARCA (CCMA) a la deuda del mismo impuesto. Mientras no se haga, ARCA sigue cobrando intereses sobre la deuda.":"A credit balance isn't applied automatically: it must be reallocated in the ARCA current account (CCMA) to the debt of the same tax. Until then, ARCA keeps charging interest on the debt.","Ingresos Brutos ARBA":"ARBA Gross Income Tax","Toca actualizar desde ARCA":"It's time to update from ARCA","Actualizar ahora":"Update now","Velocidad de desplazamiento (ruedita del mouse o touchpad)":"Scroll speed (mouse wheel or touchpad)","Lenta":"Slow","Normal":"Normal","Rápida (la del sistema)":"Fast (system default)","Pendiente":"Pending","Conciliado":"Reconciled","Imputado":"Allocated","Contribuyente":"Taxpayer","Tercero":"Third party","Simplificado":"Simplified","Ej: 2000000":"E.g.: 2000000","Impago: el débito automático no lo cobró.":"Unpaid: the automatic debit didn't collect it.","Se pagó dos veces; ARCA reimputó el pago doble a febrero.":"It was paid twice; ARCA reallocated the double payment to February.","Desde mayo se suman jubilación y obra social. El impuesto se pagó dos veces: el excedente quedó a favor.":"From May on, pension and health insurance are added. The tax was paid twice: the surplus was left as a credit.","Cuota Monotributo — aportes (jubilación y obra social)":"Monotributo payment — contributions (pension and health insurance)","Gasto del negocio (insumos, equipamiento o servicios).":"Business expense (supplies, equipment or services).","Gasto del negocio (insumos, equipamiento o servicios). Es Factura A: a un monotributista le corresponde B; conviene pedirle al proveedor que la corrija.":"Business expense (supplies, equipment or services). It's an A invoice: a Monotributo taxpayer should receive a B invoice; it's best to ask the supplier to correct it.","Gasto personal: no se imputa a la actividad.":"Personal expense: not allocated to the business.","Servicio público del local. Si alguna liquidación es de la casa, desmarcarla.":"Utility for the business premises. If any bill is for the home, uncheck it.","A confirmar con la clienta si es del negocio. Mientras tanto no se imputa.":"To be confirmed with the client whether it's for the business. Until then it isn't allocated.","Agua (ABSA)":"Water (ABSA)","Luz (EDELAP)":"Electricity (EDELAP)","IIBB ARBA: Régimen Simplificado, incluido en la cuota (Monotributo Unificado)":"ARBA gross income tax: Simplified Regime, included in the payment (Unified Monotributo)","Banco":"Bank","Superficie del local":"Premises area","Alquiler del local (12 meses)":"Premises rent (12 months)","Compras confirmadas como del negocio":"Purchases confirmed as business","Compras confirmadas como personales":"Purchases confirmed as personal","Gastos del negocio en Control ARCA":"Business expenses in ARCA Check","Ventas cobradas por medios digitales":"Sales collected through digital means","Comisión por esos cobros":"Fee on those collections","Retiros para gastos personales":"Withdrawals for personal expenses","Acreditaciones en cuentas (12 meses)":"Deposits into accounts (12 months)","Acreditaciones contra facturación":"Deposits vs. billing","Categoría según superficie y alquiler":"Category based on area and rent","Comentario del cliente":"Client's comment","Compras del negocio sin su CUIT":"Business purchases without their CUIT","Compras con ticket o factura a consumidor final: no aparecen en Mis Comprobantes de ARCA. Sirve para calcular bien el margen del negocio.":"Purchases with a final-consumer receipt or invoice: they don't appear in ARCA's Mis Comprobantes. It helps calculate the business margin correctly.","Gastos fijos":"Fixed expenses","Formulario":"Form","Igual al fiscal":"Same as the tax address","No tiene local (0 m²)":"No premises (0 m²)","No paga alquiler":"Doesn't pay rent","Paga alquiler, sin decir cuánto":"Pays rent, without saying how much","No hace":"Doesn't make any","Hace, sin decir cuánto":"Makes some, without saying how much","No tiene":"None","Supera los topes del Monotributo":"Exceeds the Monotributo caps","No sabe":"Doesn't know","No inscripto":"Not registered","Simplificado de ARBA":"ARBA Simplified","Régimen Local":"Local Regime","Lo envió sin completar ningún dato":"Submitted it without filling in any data","Personales":"Personal","Es distinto de lo que ya estaba cargado: no se reemplazó.":"It differs from what was already loaded: it wasn't replaced.","El CBU no pasa la verificación de sus dígitos: puede tener un número mal. Confirmalo con el cliente.":"The CBU fails its check-digit verification: a digit may be wrong. Confirm it with the client.","Los gastos de cada mes en Ingresos y Gastos se actualizaron solos.":"Each month's expenses in Income & Expenses were updated automatically.","Dijo que paga alquiler pero no puso el monto.":"They said they pay rent but didn't enter the amount.","Dijo que sí pero no puso el monto.":"They said yes but didn't enter the amount.","Con estos datos, la superficie o el alquiler superan el tope de su categoría actual. Revisalo en Recategorización.":"With this data, the area or the rent exceeds the cap of their current category. Review it in Recategorization.","Con estos datos, la superficie o el alquiler superan los topes de todas las categorías. Revisalo en Recategorización.":"With this data, the area or the rent exceeds the caps of every category. Review it in Recategorization.","Conviene verificarlo en ARBA o en su constancia de Ingresos Brutos.":"It's best to check it with ARBA or on their gross income tax certificate.","Falta la alícuota para calcular los anticipos: se carga en Cuota Monotributo → Cuotas automáticas.":"The rate is missing to calculate the advances: it's entered in Monotributo Payment → Automatic payments.","Coincide con lo que ya estaba":"Matches what was already there","Se usó el dato del cliente":"The client's data was used","Se dejó el dato que ya estaba":"The existing data was kept","Visto":"Seen","Usar el del cliente":"Use the client's","Dejar el que estaba":"Keep the existing one","Entendido":"Got it","Deshacer lo cargado":"Undo what was loaded","Revisar ahora":"Check now","Copiar link":"Copy link","Para mandárselo por WhatsApp":"To send it via WhatsApp","Cuando lo complete, los datos se cargan solos y te aviso.":"When they fill it in, the data loads automatically and you'll be notified.","No hay formularios esperando respuesta.":"No forms are awaiting a response.","Todavía no completó el formulario.":"They haven't filled in the form yet.","Link del formulario copiado: lo podés mandar por WhatsApp.":"Form link copied: you can send it via WhatsApp.","No se pudo copiar el link.":"The link couldn't be copied.","Se deshizo lo que había cargado el formulario.":"What the form had loaded was undone.","No se pudieron revisar las respuestas.":"The responses couldn't be checked.","¿Deshacer todo lo que cargó el formulario? Los datos vuelven a como estaban antes de la respuesta.":"Undo everything the form loaded? The data goes back to how it was before the response.","Sí, deshacer":"Yes, undo","El cliente ya había completado el formulario: se cargaron sus respuestas (Carátula) en vez de volver a pedírselas.":"The client had already filled in the form: their answers were loaded (Client File) instead of requesting them again.","Pago del mes":"Monthly payment","Lo que el cliente tiene que pagar en los próximos días (cuota del Monotributo, Ingresos Brutos y anticipos), con el total y cómo pagarlo. Desde acá le mandás el aviso por mail o lo copiás para WhatsApp; si paga con VEP o QR, la app se lo puede mandar sola unos días antes del vencimiento.":"What the client has to pay in the coming days (Monotributo payment, gross income tax and advances), with the total and how to pay it. From here you send the notice by email or copy it for WhatsApp; if they pay with VEP or QR, the app can send it automatically a few days before the due date.","Cómo paga:":"How they pay:","VEP por home banking":"VEP via home banking","QR / billetera (Mercado Pago, etc.)":"QR / wallet (Mercado Pago, etc.)","Lo paga el estudio":"The firm pays it","Con débito automático, al pasar el vencimiento la cuota se da por cobrada sola (si el banco no la debitó, tocá \"No se cobró\" en Deudas). Con VEP o QR, el cliente paga y la app le puede mandar el aviso de pago sola. Si lo pagás vos, no se le avisa al cliente.":"With automatic debit, once the due date passes the payment is marked as collected (if the bank didn't debit it, tap \"Not collected\" in Debts). With VEP or QR, the client pays and the app can send them the payment notice automatically. If you pay it, the client isn't notified.","Mandarle el aviso de pago solo":"Send them the payment notice automatically","días antes del vencimiento)":"days before the due date)","Falta el mail del cliente en la ficha.":"The client's email is missing from their file.","Paga con":"Pays with",": la cuota se cobra sola.":": the payment is collected automatically.","Los anticipos de Ingresos Brutos no se debitan: se liquidan y se pagan aparte.":"Gross income tax advances aren't debited: they're calculated and paid separately.","No hay nada para pagar en los próximos días.":"There's nothing to pay in the coming days.","desde su home banking.":"from their home banking.","desde una billetera.":"from a wallet.","Lo pagás vos":"You pay it",": no se le manda aviso al cliente.":": no notice is sent to the client.","Vence hoy":"Due today","Mandarle el aviso por mail":"Send them the notice by email","Copiar para WhatsApp":"Copy for WhatsApp","Aviso copiado: pegalo en el chat de WhatsApp del cliente.":"Notice copied: paste it into the client's WhatsApp chat.","No se pudo copiar el aviso.":"The notice couldn't be copied.","Volver al directorio de clientes":"Back to the client directory","Si se sostiene el ritmo reciente, cambiaría de categoría":"If the recent pace holds, the category would change"};
const I18N_EN_PLANTILLAS = [["Se toman los {12} mes(es) de actividad dentro de la ventana. Igual que en Resultados, los \"gastos declarados\" y los \"gastos fijos\" se tratan como conceptos distintos. Si la cuota del Monotributo ya está cargada como gasto fijo, no se cuenta dos veces. Los gastos personales no se descuentan acá: se usan en el bloque 04.","The {12} month(s) of activity within the window are used. As in Results, \"declared expenses\" and \"fixed expenses\" are treated as separate items. If the Monotributo payment is already entered as a fixed expense, it isn't counted twice. Personal expenses aren't deducted here: they're used in block 04.",0],["Antes del corte ({0}) simulá el cambio en Recategorización{1}. Compará con el contador si conviene la categoría siguiente. No dejes de emitir comprobantes ni cambies fechas de factura para \"entrar\" en una categoría: las operaciones sin facturar y los depósitos incompatibles son causales de exclusión.","Before the cutoff ({0}) simulate the change in Recategorization{1}. Check with the accountant whether the next category makes sense. Don't stop issuing invoices or change invoice dates to \"fit\" a category: unbilled transactions and inconsistent deposits are grounds for exclusion.",0],["Los últimos 12 meses suman {0}: {1} más que el límite de la categoría K ({2}). Corresponde evaluar la exclusión del Monotributo y el pase al Régimen General (IVA y Ganancias); la exclusión rige desde el momento en que se supera el límite. Consultá de inmediato con el contador.","The last 12 months add up to {0}: {1} more than the category K limit ({2}). Exclusion from the Monotributo and a move to the General Regime (VAT and Income Tax) must be evaluated; exclusion applies from the moment the limit is exceeded. Consult the accountant immediately.",0],["Para la recategorización de {0} (se presenta hasta el {1} de {2} de {3}), ARCA compara lo facturado de {4} a {5} con los topes actualizados por la inflación de {6} a {7} de {8}. Cada mes que cargás la facturación y que el INDEC publica un dato nuevo, la estimación se vuelve más exacta.","For the {0} recategorization (filed by {2} {1}, {3}), ARCA compares billing from {4} to {5} against caps updated by inflation from {6} to {7} {8}. Each month you enter billing and INDEC publishes new data, the estimate becomes more accurate.",1],["{0}. La más atrasada lleva {1} día(s); el interés resarcitorio estimado a hoy ronda {2} (tasa mensual {3}%, orientativo). Regularizar cuanto antes evita que se acumule: la deuda sostenida puede derivar en la baja del régimen y afectar la cobertura de la obra social.","{0}. The most overdue is {1} day(s) late; estimated late-payment interest to date is around {2} (monthly rate {3}%, indicative). Settling as soon as possible keeps it from building up: sustained debt can lead to removal from the regime and affect health insurance coverage.",0],["Los movimientos informados ({0}) superan el límite de la categoría K. Los depósitos incompatibles con lo declarado son causal de exclusión. Verificá que no incluyan transferencias entre cuentas propias u otros conceptos ajenos a la actividad.","The reported movements ({0}) exceed the category K limit. Deposits inconsistent with what was declared are grounds for exclusion. Check that they don't include transfers between own accounts or other items unrelated to the business.",0],["Compara lo facturado en los últimos 12 meses con los 12 anteriores ({0}) y le descuenta la inflación del INDEC del mismo período ({1}). Su actividad creció de verdad: si sigue así, se acerca cada vez más al tope aunque ARCA lo actualice.","Compares billing over the last 12 months with the previous 12 ({0}) and discounts INDEC inflation for the same period ({1}). The business really grew: if it continues, it keeps getting closer to the cap even though ARCA updates it.",1],["El período llegaría a {0} ({1}% del tope nuevo de la {2}). La cuota subiría unos {3} por mes durante 6 meses (≈ {4} en total). Un trabajo de hasta {5} no cambia su categoría. Si el trabajo se realiza en {6} o después, no afecta a esta recategorización.","The period would reach {0} ({1}% of the new {2} cap). The payment would rise about {3} per month for 6 months (≈ {4} in total). A job of up to {5} doesn't change the category. If the job is performed in {6} or later, it doesn't affect this recategorization.",1],["Compara lo facturado en los últimos 12 meses con los 12 anteriores ({0}) y le descuenta la inflación del INDEC del mismo período ({1}). En términos reales factura menos que hace un año: la actualización por inflación le da más margen.","Compares billing over the last 12 months with the previous 12 ({0}) and discounts INDEC inflation for the same period ({1}). In real terms it bills less than a year ago: the inflation update gives it more headroom.",1],["Suma de lo facturado de {0} a {1} (últimos 12 meses, contando el mes en curso). Se corre todos los meses. No es el número que usa ARCA: para la recategorización de {2} cuenta lo facturado de {3} a {4}. Eso está en la pestaña Recategorización.","Total billed from {0} to {1} (last 12 months, including the current month). It rolls forward every month. It isn't the figure ARCA uses: for the {2} recategorization, billing from {3} to {4} counts. That's in the Recategorization tab.",1],["Los parámetros físicos o los alquileres superan el tope de la categoría actual. Recategorizarse implica pagar {0} {1} por mes ({2} vs. {3}). Si no se hace en la ventana de recategorización, ARCA puede hacerlo de oficio.","The physical parameters or rent exceed the cap of the current category. Recategorizing means paying {0} {1} per month ({2} vs. {3}). If it isn't done during the recategorization window, ARCA can do it ex officio.",1],["Lo que factura {0} en un mes normal: la mediana de los últimos 6 meses cerrados. No se deja llevar por un mes excepcional (un trabajo grande o un mes flojo). Es la base de la estimación hasta el cierre.","What {0} bills in a normal month: the median of the last 6 closed months. It isn't skewed by an exceptional month (a big job or a slow month). It's the basis of the estimate through the cutoff.",1],["Las compras y gastos de 12 meses suman {0}, contra un límite de {1} ({2} del tope de la categoría K). Llegar a ese valor es causal de exclusión: revisá con el contador qué gastos corresponden a la actividad.","Purchases and expenses over 12 months add up to {0}, against a limit of {1} ({2} of the category K cap). Reaching that value is grounds for exclusion: review with the accountant which expenses relate to the business.",0],["Si el trabajo se realiza en {0} o después, queda fuera del período que evalúa ARCA ({1} a {2}). Para {3} sigue la proyección actual (categoría {4}). Ese ingreso se va a considerar en la recategorización siguiente.","If the job is performed in {0} or later, it falls outside the period ARCA evaluates ({1} to {2}). For {3} the current projection holds (category {4}). That income will count in the following recategorization.",1],["{0}, unas {1} veces la mediana mensual ({2}). Mientras esté dentro de la ventana empuja el acumulado hacia el tope; sale de los 12 meses en {3}. Si fue un proyecto único, no lo tomes como ritmo normal.","{0}, about {1} times the monthly median ({2}). While it's within the window it pushes the total toward the cap; it leaves the 12 months in {3}. If it was a one-off project, don't treat it as the normal pace.",0],["El período llegaría a {0} ({1}% del tope nuevo de la {2}). La cuota subiría unos {3} por mes durante 6 meses (≈ {4} en total). Si el trabajo se realiza en {5} o después, no afecta a esta recategorización.","The period would reach {0} ({1}% of the new {2} cap). The payment would rise about {3} per month for 6 months (≈ {4} in total). If the job is performed in {5} or later, it doesn't affect this recategorization.",1],["El acumulado y el promedio se calculan sobre {0} mes(es). Para actividades recientes ARCA aplica reglas de anualización al recategorizar: revisalas en la ayuda oficial de recategorización.","The total and the average are calculated over {0} month(s). For recent businesses ARCA applies annualization rules when recategorizing: check them in the official recategorization help.",0],["Es el promedio mensual máximo que {0} puede facturar en {1} meses (hasta {2}) sin superar el tope estimado de la categoría {3} para {4}: {5}. Ya lleva facturados {6} en el período que evalúa ARCA ({7} a {8}).","It's the maximum monthly average {0} can bill over {1} months (through {2}) without exceeding the estimated category {3} cap for {4}: {5}. {6} has already been billed in the period ARCA evaluates ({7} to {8}).",1],["Es el promedio mensual máximo que {0} puede facturar en 1 mes (hasta {1}) sin superar el tope estimado de la categoría {2} para {3}: {4}. Ya lleva facturados {5} en el período que evalúa ARCA ({6} a {7}).","It's the maximum {0} can bill in 1 month (through {1}) without exceeding the estimated category {2} cap for {3}: {4}. {5} has already been billed in the period ARCA evaluates ({6} to {7}).",1],["{0} acreditados contra un tope de {1}. ARCA puede recategorizar de oficio si detecta movimientos que superan el tope declarado: separá los ingresos ajenos a la actividad y documentalos.","{0} deposited against a cap of {1}. ARCA may recategorize ex officio if it detects movements above the declared cap: separate income unrelated to the business and document it.",0],["Estimado: facturación {0} × {1}%. Hay que descontar retenciones y percepciones sufridas; el importe final sale de la declaración jurada CM03, con los coeficientes de cada jurisdicción.","Estimate: billing {0} × {1}%. Withholdings and perceptions must be deducted; the final amount comes from the CM03 return, with each jurisdiction's coefficients.",1],["Se pierden {0} por año en comisiones. Priorizá transferencias o QR con menor costo, negociá la tarifa de la pasarela y evaluá cobrar las cuotas con recargo en vez de absorberlas.","{0} per year is lost in fees. Prioritize lower-cost transfers or QR payments, negotiate the gateway rate and consider charging a surcharge for installments instead of absorbing it.",0],["La diferencia acumulada entre lo propio y lo detectado por ARCA es {0}. Puede indicar comprobantes sin cargar o datos mal imputados: conciliá contra ARCA antes de recategorizar.","The cumulative difference between own amounts and what ARCA detected is {0}. It may indicate missing invoices or misallocated data: reconcile against ARCA before recategorizing.",0],["Hay {0} cuota(s) pendiente(s) con un importe distinto de {1} (el valor de la escala cargada en la app para {2}). Si el importe es de una escala anterior, actualizalo antes de pagar.","There are {0} pending installment(s) with an amount different from {1} (the scale value loaded in the app for {2}). If the amount is from a previous scale, update it before paying.",0],["{0}% del tope vigente. Margen disponible: {1}. La próxima recategorización se define con lo facturado en el período que evalúa ARCA, contra los topes actualizados por inflación.","{0}% of the current cap. Headroom available: {1}. The next recategorization is decided by billing in the period ARCA evaluates, against the caps updated for inflation.",1],["Con el ritmo típico el acumulado al corte sería {0}, dentro del tope de {1}. La cuota bajaría {2} por mes. Confirmalo con los parámetros físicos y alquileres antes de decidir.","At the typical pace the total at the cutoff would be {0}, within the {1} cap. The payment would drop by {2} per month. Confirm it with the physical parameters and rent before deciding.",0],["Del total facturado quedan {0} ({1} por mes) después de costos, cuota e Ingresos Brutos. Un margen menor al 15% deja poco espacio ante un mes flojo o un aumento de cuota.","Of the total billed, {0} ({1} per month) remains after costs, payment and Gross Income Tax. A margin below 15% leaves little room for a slow month or a payment increase.",0],["Transferí a una cuenta aparte {0} de lo que se factura (≈ {1} por mes) apenas cobrás. Así la cuota, Ingresos Brutos y los imprevistos no compiten con el gasto diario.","Transfer {0} of what you bill (≈ {1} per month) to a separate account as soon as you get paid. That way the payment, Gross Income Tax and unexpected costs don't compete with daily spending.",0],["Se excluye del régimen si las compras y gastos de 12 meses llegan al {0} del tope de la categoría K. Se cuentan los gastos declarados más los gastos fijos activos.","The client is excluded from the regime if purchases and expenses over 12 months reach {0} of the category K cap. Declared expenses plus active fixed expenses are counted.",0],["Hoy está {0} por encima del tope vigente. A mitad de semestre no obliga a nada: se define en la próxima recategorización, con los topes actualizados por inflación.","Today it's {0} above the current cap. Mid-semester this doesn't require any action: it's decided at the next recategorization, with the caps updated for inflation.",1],["El ingreso neto real ronda {0} por mes contra {1} de gastos personales: faltan {2} por mes, que se financian con ahorros o deuda. Conviene ajustar gastos o ingresos.","Real net income is around {0} per month against {1} in personal expenses: {2} per month short, financed with savings or debt. It's best to adjust expenses or income.",0],["Hoy el tope de la {0} es {1}. ARCA lo actualiza con la inflación de {2} a {3} de {4}: {5} ({6} meses publicados por el INDEC + {7} estimados al {8} mensual). Tope estimado: {9}.","Today the {0} cap is {1}. ARCA updates it with inflation from {2} to {3} {4}: {5} ({6} months published by INDEC + {7} estimated at {8} per month). Estimated cap: {9}.",1],["Gastos declarados ({0}) más gastos fijos ({1}). Revisá cuáles son los rubros más pesados: cada punto que se recorta mejora directamente el ingreso neto.","Declared expenses ({0}) plus fixed expenses ({1}). Check which items weigh the most: every point you cut directly improves net income.",0],["Hoy el tope de la {0} es {1}. ARCA lo actualiza con la inflación de {2} a {3} de {4}: {5} ({6} mes publicado por el INDEC + {7} estimados al {8} mensual). Tope estimado: {9}.","Today the {0} cap is {1}. ARCA updates it with inflation from {2} to {3} {4}: {5} ({6} month published by INDEC + {7} estimated at {8} per month). Estimated cap: {9}.",1],["Superarías el tope máximo del monotributo (categoría K: {0}). Correspondería evaluar la exclusión del régimen y el pase a Responsable Inscripto.","You would exceed the monotributo's maximum cap (category K: {0}). Exclusion from the regime and a move to Registered Taxpayer (Responsable Inscripto) would need to be evaluated.",0],["(hoy figurás en {0}). Vas a pagar {1} {2} por mes ({3} en vez de {4}). Hacelo en la próxima ventana de recategorización para que no te la cambien de oficio.","(you're currently in {0}). You'll pay {1} {2} per month ({3} instead of {4}). Do it in the next recategorization window so it isn't changed ex officio.",1],["Se van {0} por año en comisiones ({1} sobre el {2} de los cobros que pasa por pasarelas). Cada $100 facturados dejan ${3} netos solo por este concepto.","{0} per year goes to fees ({1} on the {2} of payments that go through gateways). Every $100 billed leaves ${3} net for this item alone.",0],["Se estimó el {0} (ARCA revisa en enero y julio, con efecto desde febrero y agosto). Cargala en los parámetros para que la app avise a tiempo.","{0} was estimated (ARCA reviews in January and July, effective February and August). Enter it in the parameters so the app alerts you in time.",0],["Si Mis Comprobantes no busca solo: en \"Fecha de los comprobantes\" elegí desde el {0} hasta el {1} y tocá \"Buscar\". La app lee el resultado sola.","If Mis Comprobantes doesn't search on its own: under \"Fecha de los comprobantes\" choose from {0} to {1} and tap \"Buscar\". The app reads the result on its own.",1],["Promedio de {0}: {1} por mes. Si se mantiene en los {2} meses que faltan hasta el cierre de {3}, el acumulado sería {4}, que corresponde a la categoría {5}.","Average for {0}: {1} per month. If it holds over the {2} months left until the {3} close, the total would be {4}, which falls in category {5}.",1],["Porque {0}. Recategorizarse implica pagar {1} {2} por mes ({3} vs. {4}). Si no se hace en la ventana de recategorización, ARCA puede hacerlo de oficio.","Because {0}. Recategorizing means paying {1} {2} per month ({3} vs. {4}). If it isn't done during the recategorization window, ARCA may do it ex officio.",0],["{0} acreditados contra {1} facturados ({2} más). Puede haber ventas sin facturar o ingresos de otro origen: aclaralo antes de que ARCA lo cruce.","{0} deposited against {1} billed ({2} more). There may be unbilled sales or income from another source: clarify it before ARCA cross-checks it.",0],["Con el ritmo típico ({0} por mes) el acumulado llegaría a {1}{2}. El cambio costaría {3} {4} por mes ({5} vs. {6}). Es mejor prever ese gasto desde ahora.","At the typical pace ({0} per month) the total would reach {1}{2}. The change would cost {3} {4} per month ({5} vs. {6}). It's better to plan for that expense now.",0],["se tomó la primera fila como encabezado («{0}») pero no se identificó la columna de importe: se usó el orden fecha, proveedor, importe.","the first row was taken as the header («{0}») but the amount column wasn't identified: the order date, supplier, amount was used.",0],["El débito automático no cobró el impuesto integrado. Según ARCA hay {0} de saldo a favor (pagos dobles de mayo) que podría compensarse.","The automatic debit didn't collect the integrated tax. According to ARCA there is a {0} credit balance (double payments in May) that could be offset.",1],["Actualizala para que las proyecciones usen el próximo corte (estimado: {0}). Si ya se recategorizó, guardá también la nueva categoría.","Update it so the projections use the next cutoff (estimated: {0}). If the client has already recategorized, also save the new category.",0],["Estimado: facturación {0} × {1}%. Hay que descontar retenciones y percepciones sufridas; el importe final sale de la declaración jurada.","Estimate: billing {0} × {1}%. Withholdings and perceptions must be deducted; the final amount comes from the tax return.",1],["Cuota: {0} por mes con el valor vigente de la categoría {1}. Ingresos Brutos: {2}. Son estimaciones: no reemplazan la liquidación oficial.","Payment: {0} per month at the current value for category {1}. Gross Income Tax: {2}. These are estimates: they don't replace the official assessment.",0],["Declaró ahorrar {0} por mes, pero la actividad deja {1} después de gastos personales. Puede haber otros ingresos o gastos sin cargar.","Declared savings of {0} per month, but the business leaves {1} after personal expenses. There may be other income or expenses not entered.",0],["El total estimado ({0}) supera el tope proyectado de la categoría K ({1}). Corresponde evaluar con tiempo el pase al Régimen General.","The estimated total ({0}) exceeds the projected category K cap ({1}). The move to the General Regime should be evaluated ahead of time.",1],["No hay facturación cargada de {0} en los últimos 12 meses. Cargá los ingresos del mes en \"Ingresos y Gastos\" y esto se arma solo.","There's no billing entered for {0} in the last 12 months. Enter the month's income in \"Income & Expenses\" and this builds itself.",0],["Gastos: {0} factura(s) recibida(s) nueva(s) en Control ARCA, {1} clasificada(s) automáticamente (las dudosas quedan \"a confirmar\").","Expenses: {0} new received invoice(s) in Control ARCA, {1} classified automatically (unclear ones stay \"to confirm\").",1],["(pagarías {2} {3} por mes). Todavía no hace falta hacer nada, pero cuando se abra la recategorización, hacela vos apenas puedas.","(you'd pay {2} {3} per month). Nothing needs to be done yet, but when recategorization opens, do it yourself as soon as you can.",0],["Hoy el tope de la {0} es {1}. ARCA lo actualiza con la inflación de {2} a {3} de {4}: {5} ({6} meses publicados por el INDEC). Tope estimado: {7}.","Today the {0} cap is {1}. ARCA updates it with inflation from {2} to {3} {4}: {5} ({6} months published by INDEC). Estimated cap: {7}.",1],["La cuota de la {0} hoy es {1}. ARCA también la actualiza por inflación, así que se estima en {2}. Si pasa a la {3}, sería de unos {4}.","The {0} payment today is {1}. ARCA also updates it for inflation, so it's estimated at {2}. If it moves to {3}, it would be about {4}.",1],["Acumulan {0} de un límite de {1} ({2} del tope de la categoría K). Si se supera, el régimen simplificado deja de ser aplicable.","They add up to {0} out of a limit of {1} ({2} of the category K cap). If exceeded, the simplified regime no longer applies.",0],["«{0}» no es un archivo de MC Monocontrol: hace falta el .json que genera \"Exportar cliente\" o \"Copia de seguridad\".","«{0}» isn't an MC Monocontrol file: you need the .json generated by \"Export client\" or \"Backup\".",0],["Con el ritmo típico ({0} por mes) el acumulado llegaría a {1} al cierre de {2}, por encima del tope de la categoría K ({3}).","At the typical pace ({0} per month) the total would reach {1} by the end of {2}, above the category K cap ({3}).",0],["en {0} fila(s) se interpretó la coma decimal de importes como \"1.234,56\". Verificá los montos en la vista previa.","in {0} row(s) the decimal comma of amounts was interpreted as \"1.234,56\". Check the amounts in the preview.",0],["Si sigue facturando como en los últimos 3 meses ({0} por mes), llega al {1}% y pasa a la {2}. Conviene avisarle ahora.","If billing continues like the last 3 months ({0} per month), it reaches {1}% and moves to {2}. Best to let the client know now.",1],["Los intereses resarcitorios estimados por esos atrasos suman {0}. Un calendario de pago fijo evita repetirlos.","Estimated late-payment interest for those delays adds up to {0}. A fixed payment schedule avoids repeating them.",0],["El objetivo razonable es {0}: {1} meses de gastos que no se pueden evitar ({2} por mes, entre gastos fijos, cuota{3}). {4}","The reasonable target is {0}: {1} months of unavoidable expenses ({2} per month, between fixed expenses, payment{3}). {4}",0],["El total del período llegaría a {0}, por encima de la categoría K ({1}). Correspondería la exclusión del régimen.","The period total would reach {0}, above category K ({1}). Exclusion from the regime would apply.",1],["cargar la facturación y los gastos de {0}, y controlar las facturas recibidas y los gastos contra lo facturado","load the billing and expenses for {0}, and check received invoices and expenses against billing",1],["Margen antes de la exclusión: {0}. Superar ese límite implica salir del Monotributo hacia el Régimen General.","Headroom before exclusion: {0}. Exceeding that limit means leaving the Monotributo for the General Regime.",0],["Generada automáticamente (categoría {0}). Se paga junto con la cuota del Monotributo (Monotributo Unificado).","Generated automatically (category {0}). Paid together with the Monotributo payment (Unified Monotributo).",1],["Le ingresó {0} más de lo que facturó en 12 meses. Conviene aclarar de dónde viene antes de que ARCA lo cruce.","They received {0} more than they billed in 12 months. It's best to clarify where it comes from before ARCA cross-checks it.",1],["El formulario que se envió el {0} venció sin respuesta. Se puede volver a pedir desde \"Datos para completar\".","The form sent on {0} expired without a response. You can request it again from \"Data to complete\".",1],["(hoy figurás en {1}). Vas a pagar {2} {3} por mes ({4} en vez de {5}). Hacelo vos antes de que te la cambien de oficio.","(you're currently in {1}). You'll pay {2} {3} per month ({4} instead of {5}). Do it yourself before it's changed ex officio.",0],["{0} Tus datos se guardan en este navegador: si se borra o cambiás de compu, la copia es lo que te salva.","{0} Your data is stored in this browser: if it's cleared or you change computers, the backup is what saves you.",0],["En {0} mes(es) los costos, la cuota y los impuestos ({1}) superan la facturación ({2}): resultado neto real {3}.","In {0} month(s) costs, the payment and taxes ({1}) exceed billing ({2}): real net result {3}.",0],["Su facturación estimada ({0}) supera el tope nuevo de la {1}. La cuota pasaría de unos {2} a {3} por mes ({4} más).","The estimated billing ({0}) exceeds the new {1} cap. The payment would go from about {2} to {3} per month ({4} more).",1],["Sostener {0} por mes llevaría el acumulado a {1} al cierre de {2}, por encima del tope de la categoría K ({3}).","Keeping {0} per month would bring the total to {1} by the end of {2}, above the category K cap ({3}).",0],["Son {0} por año. Si empezás a apartar esa diferencia ahora, el cambio de categoría no golpea la caja.","That's {0} per year. If you start setting that difference aside now, the category change won't hit your cash flow.",0],["de la categoría {0}. Lo que define la próxima recategorización es la proyección con los topes nuevos.","of category {0}. What defines the next recategorization is the projection with the new caps.",1],["Copia de seguridad descargada: {0} cliente(s). Guardala en un lugar seguro (pendrive, Drive, etc.).","Backup downloaded: {0} client(s). Keep it in a safe place (USB drive, Drive, etc.).",0],["Se encontraron {0} comprobantes; se importan los primeros {1}. Dividí el archivo para cargar el resto.","{0} invoices were found; the first {1} are imported. Split the file to load the rest.",0],["(hoy está en {1}) — {2}% del tope de esa categoría. Esto dispararía una recategorización obligatoria.","(currently in {1}) — {2}% of that category's cap. This would trigger a mandatory recategorization.",0],["Con los pagos venís bien, pero se te acerca {0} en los próximos 15 días — dejá la plata separada.","You're doing well with payments, but {0} is coming up in the next 15 days — keep the money set aside.",0],["Con los pagos venís bien, pero se te acerca {0} en los próximos 15 días — dejá la plata separada.","You're doing well with payments, but {0} is coming up in the next 15 days — keep the money set aside.",1],[": tiene {0} a favor en ARCA por un pago de más. Se puede reimputar a la deuda del mismo impuesto.",": has {0} in credit at ARCA from an overpayment. It can be reallocated to the debt of the same tax.",1],["Valor cargado: {0} de {1}. Superarlo obliga a recategorizar aunque la facturación esté controlada.","Value entered: {0} of {1}. Exceeding it requires recategorizing even if billing is under control.",0],["Si factura menos de {0} por mes hasta el cierre, puede bajar a la {1} y pagar unos {2} menos por mes.","If billing stays below {0} per month until the cutoff, it can move down to {1} and pay about {2} less per month.",1],["tener cerrado el período que evalúa ARCA para la recategorización de {0} (se hace hasta el {1})","have the period ARCA evaluates closed for the {0} recategorization (due by {1})",1],["La cuota de la {0} hoy es {1}. ARCA también la actualiza por inflación, así que se estima en {2}.","The {0} payment today is {1}. ARCA also updates it for inflation, so it's estimated at {2}.",1],["= mediana de los últimos 6 meses cerrados ({2}), que no se distorsiona por un mes atípico.","= median of the last 6 closed months ({2}), which isn't distorted by an atypical month.",0],["{0}% del tope. Margen disponible: {1}. Recategorización obligatoria inminente si lo superás.","{0}% of the cap. Headroom available: {1}. Mandatory recategorization imminent if you exceed it.",0],["No se pudo crear el formulario: {0} (¿se actualizó el servicio de Google a la versión 4?)","The form couldn't be created: {0} (was the Google service updated to version 4?)",1],["{0} fila(s) sin fecha: quedan con el período vacío (después lo completás con el lápiz).","{0} row(s) without a date: the period is left empty (fill it in later with the pencil).",0],["{0} alcanzan para {1} mes(es) de gastos que no se pueden evitar. El objetivo es {2} ({3} meses).","{0} covers {1} month(s) of unavoidable expenses. The target is {2} ({3} months).",0],["{0} fila(s) con un valor de \"a nombre\" que no se entiende: elegí cómo marcarlas abajo.","{0} row(s) with an unclear \"in name\" value: choose how to mark them below.",0],["Clasificado automáticamente como gasto del negocio ({0}). Si no corresponde, cambialo.","Automatically classified as a business expense ({0}). If it's wrong, change it.",1],["Su facturación estimada ({0}) entra en el tope nuevo de la {1}. Ahorraría unos {2} por mes.","The estimated billing ({0}) fits within the new {1} cap. It would save about {2} per month.",1],["Con {0} por mes, el acumulado al cierre de {1} sería {2}, que corresponde a la categoría {3}.","At {0} per month, the total at the end of {1} would be {2}, which corresponds to category {3}.",0],["{0}. Unificá los montos: la base imponible tiene que ser coherente con lo facturado.","{0}. Align the amounts: the tax base has to be consistent with billing.",0],["Tasa resarcitoria orientativa ARCA: {0}% mensual (RG 823/2025), prorrateada por día.","ARCA indicative late-payment rate: {0}% monthly (RG 823/2025), prorated daily.",1],["Mail de prueba enviado a {0}. Revisá la bandeja de entrada (o Spam, la primera vez).","Test email sent to {0}. Check your inbox (or Spam, the first time).",1],["Este último tiempo facturaste {0} que tu promedio: unos {1} por mes (tu promedio es {2}).","Lately you've billed {0} than your average: about {1} per month (your average is {2}).",0],["= promedio de los últimos 3 ({3}). {4}El mes en curso cuenta con lo cargado hasta hoy.","= average of the last 3 ({3}). {4}The current month counts what's been entered up to today.",0],["Este último tiempo facturaste {0} que tu promedio: unos {1} por mes (tu promedio es {2}).","Lately you've billed {0} than your average: about {1} per month (your average is {2}).",1],["Clasificado automáticamente como gasto personal ({0}). Si no corresponde, cambialo.","Automatically classified as a personal expense ({0}). If it's wrong, change it.",1],["{0}. Agregá el vencimiento en Deudas para que el asesor y la campana lo controlen.","{0}. Add the due date in Debts so the advisor and the bell can track it.",0],["Faltan cargar {0} meses ({1}): se toman como $0 y la estimación puede quedar corta.","{0} months are missing ({1}): they count as $0 and the estimate may fall short.",1],["por mes de acá al cierre, sin pasar de la {0} · hoy factura unos {1} (por encima)","per month until the cutoff, without exceeding {0} · currently bills about {1} (above)",1],["Faltan cargar 1 mes ({0}): se toma como $0 y la estimación puede quedar corta.","1 month is missing ({0}): it counts as $0 and the estimate may fall short.",1],["Por superficie, energía o alquileres corresponde la categoría {0} (figura en {1})","Based on floor area, energy or rent, category {0} applies (registered in {1})",1],["Quedan {0} de margen. Conviene monitorear mes a mes de cara al próximo corte.","{0} of headroom left. It's best to monitor month by month ahead of the next cutoff.",0],["Después de gastos, costos fijos, cuota{0}, te queda un margen de {1} ({2} por mes).","After expenses, fixed costs, payment{0}, you have a margin of {1} ({2} per month).",0],["Después de gastos, costos fijos, cuota{0}, te queda un margen de {1} ({2} por mes).","After expenses, fixed costs, payment{0}, you have a margin of {1} ({2} per month).",1],["Adherida a débito automático. Importe total informado por ARCA con IIBB: {0}.","Enrolled in automatic debit. Total amount reported by ARCA including gross income tax: {0}.",1],["Fuente: INDEC, IPC Nivel General Nacional (datos.gob.ar). Consultado el {0}.","Source: INDEC, National General CPI (datos.gob.ar). Retrieved on {0}.",0],["Se descargó el archivo de {0} (solo sus datos). Mandáselo junto con la app.","The file for {0} was downloaded (their data only). Send it to them along with the app.",0],["{0}% del tope. Margen disponible: {1}. Conviene empezar a monitorear de cerca.","{0}% of the cap. Headroom available: {1}. It's best to start monitoring closely.",0],["{0} fila(s) con una fecha que no se reconoció: se guardó el texto tal cual.","{0} row(s) with an unrecognized date: the text was saved as is.",0],["Quedan {0} por mes en promedio después de costos, cuota e Ingresos Brutos.","On average {0} per month remains after costs, payment and Gross Income Tax.",0],["Con lo que viene facturando, en {0} supera el tope máximo del Monotributo.","At the current billing pace, in {0} it exceeds the Monotributo's maximum cap.",1],["La clave es de otro CUIT ({0}), no de {1}. Se va a cargar como cliente nuevo.","The password belongs to another CUIT ({0}), not {1}. It will be loaded as a new client.",1],[": completó el formulario de datos ({0} dato(s) cargado(s), {1} para revisar).",": filled in the data form ({0} item(s) loaded, {1} to review).",1],["El INDEC publicó la inflación de {0}: {1}. Se actualizaron las proyecciones.","INDEC published inflation for {0}: {1}. Projections were updated.",1],["En {0} lleva {1} facturado ({2} comprobante[s]); se carga cuando cierre el mes.","In {0} they have billed {1} so far ({2} document[s]); it's loaded when the month closes.",1],["Formulario enviado a {0}. Cuando lo complete, los datos se cargan solos.","Form sent to {0}. When they fill it in, the data loads automatically.",1],["{0}: completaron el formulario. Los datos ya están cargados (Carátula).","{0}: filled in the form. The data is already loaded (Client File).",1],["Este cliente está pausado por falta de pago. Reanudalo para poder {0}.","This client is paused for non-payment. Resume them to {0}.",0],["Todos los parámetros dentro de límites normales para la categoría {0}.","All parameters within normal limits for category {0}.",0],["El período llegaría a {0} ({1}% del tope nuevo). Le quedarían {2} de margen.","The period would reach {0} ({1}% of the new cap). {2} of headroom would remain.",1],["Según la proyección, al cierre de {0} le correspondería la categoría {1}.","According to the projection, category {1} would apply at the {0} close.",1],["Según ARCA ({0}): obligación {1}, pagado {2}, queda impago {3} (con intereses).","According to ARCA ({0}): obligation {1}, paid {2}, unpaid {3} (with interest).",1],["por falta de pago{0}.{1} No se pueden editar sus datos hasta reanudarlo.","for non-payment{0}.{1} Their data can't be edited until resumed.",0],["Informe guardado en Documentos › MC Monocontrol › Informes ({0}.pdf).","Report saved in Documents › MC Monocontrol › Informes ({0}.pdf).",1],["Quedan {0} de margen. Un mes fuerte alcanza para pasar de categoría.","{0} of headroom left. One strong month is enough to move up a category.",0],["Los últimos 12 meses superan el tope vigente de la categoría {0} ({1}%)","The last 12 months exceed the current cap of category {0} ({1}%)",1],["{0}: completó el formulario. Los datos ya están cargados (Carátula).","{0}: filled in the form. The data is already loaded (Client File).",1],["El archivo tiene {0} registro(s) pero ninguno es un cliente válido.","The file has {0} record(s) but none is a valid client.",0],["Análisis de {1} con los datos cargados hasta hoy ({2}). Categoría {3} · {4}.","Analysis of {1} with the data entered up to today ({2}). Category {3} · {4}.",0],["En {0} sigue en la categoría {1}, pero queda justo ({2}% del tope nuevo).","In {0} it stays in category {1}, but right at the limit ({2}% of the new cap).",1],["Ya superaste el tope: {0} por encima del límite de esta categoría.","You've already exceeded the cap: {0} above this category's limit.",0],["{0} comprobante(s) a nombre de terceros imputado(s) a la actividad","{0} invoice(s) in third parties' names allocated to the business",0],["Si seguís a este ritmo, en el corte de {0} pasarías a la categoría","If you keep this pace, at the {0} cutoff you'd move to category",0],["Se ignoró una pantalla de otro CUIT ({0}). Entrá con la clave de {1}.","A screen from another CUIT ({0}) was ignored. Log in with {1}'s password.",1],["Venís facturando parejo, en línea con tu promedio de {0} por mes.","You've been billing steadily, in line with your average of {0} per month.",0],["por mes de acá al cierre, sin pasar de la {0} · hoy factura unos {1}","per month until the cutoff, without exceeding {0} · currently bills about {1}",1],[": {0} al {1}% del tope vigente. Revisar la próxima recategorización.",": {0} at {1}% of the current cap. Review the next recategorization.",1],["ver si se debitó la cuota de {0} y el Ingresos Brutos (vence el {1})","check whether the {0} payment and the gross income tax were debited (due {1})",1],["En la recategorización de {0} supera el tope máximo del régimen","In the {0} recategorization it exceeds the regime's maximum cap",1],["Muy cerca del tope máximo del régimen ({0}% de la categoría K)","Very close to the regime's maximum cap ({0}% of category K)",0],["Podría bajar a la categoría {0} en la próxima recategorización","Could move down to category {0} at the next recategorization",0],["Ya facturado ({0} a {1}): {2} + estimado hasta {3}: {4} + este trabajo: {5} =","Already billed ({0} to {1}): {2} + estimated through {3}: {4} + this job: {5} =",1],["La clave es de otro CUIT ({0}), no de {1}. Se va a actualizar a {2}.","The password belongs to another CUIT ({0}), not {1}. {2} will be updated.",1],["Cobrado por débito automático ({0} jubilación + {1} obra social).","Collected by automatic debit ({0} pension + {1} health insurance).",1],["El archivo pesa demasiado para ser un backup (máximo {0} MB).","The file is too large to be a backup (maximum {0} MB).",0],["el formato {0} no está soportado; usá un archivo .csv o .txt.","the {0} format isn't supported; use a .csv or .txt file.",0],["Es el {0} del ingreso neto real después de gastos personales.","It's {0} of real net income after personal expenses.",0],["de la categoría {2}. Recategorización obligatoria inminente.","of category {2}. Mandatory recategorization imminent.",0],["Ingresos Brutos y facturación no coinciden en {0} período(s)","Gross Income Tax and billing don't match in {0} period(s)",0],["Cubierta con el crédito de enero + ajuste de {0} pagado el {1}.","Covered by the January credit + an adjustment of {0} paid on {1}.",1],[": toca actualizar desde ARCA para {0} (y {1} control(es) más).",": it's time to update from ARCA to {0} (and {1} more check(s)).",1],[": completó el formulario de datos ({0} dato(s) cargado(s)).",": filled in the data form ({0} item(s) loaded).",1],["{0} cálculo(s) de Ingresos Brutos sin vencimiento cargado","{0} Gross Income Tax calculation(s) without a due date entered",0],["alícuota efectiva de {0} según los {1} cálculo(s) cargado(s)","effective rate of {0} based on the {1} calculation(s) entered",1],["Cuenta corriente: {0} cuota(s) confirmada(s) como pagadas","Current account: {0} installment(s) confirmed as paid",1],["Se van a importar {0} cliente(s){1}: {2} nuevo(s){3}.{4} ¿Confirmás?","{0} client(s){1} will be imported: {2} new{3}.{4} Confirm?",0],["pesa {0} y el máximo es {1}. Dividilo en partes más chicas.","it's {0} and the maximum is {1}. Split it into smaller parts.",0],["Soltaste {0} archivos: se procesaron solo los primeros {1}.","You dropped {0} files: only the first {1} were processed.",0],["«{0}» no sirve como credencial: elegí un PDF, JPG o PNG.","«{0}» can't be used as a credential: choose a PDF, JPG or PNG.",0],["Cuota cargada distinta de la vigente en la categoría {0}","Payment entered differs from the current one for category {0}",0],["Se reemplaza {3} (real: {4}) por el monto hipotético de {5}.","{3} (actual: {4}) is replaced by the hypothetical amount of {5}.",0],["la facturación de 12 meses ({0}) supera el tope de {1} ({2})","12-month billing ({0}) exceeds the {1} cap ({2})",0],["Se perfila un salto a la categoría {0} en el corte de {1}","A jump to category {0} is looming at the {1} cutoff",0],["Comisiones de cobro controladas: {0} de la facturación","Collection fees under control: {0} of billing",0],["{0}. Dejá el dinero reservado para no pagar intereses.","{0}. Keep the money set aside to avoid paying interest.",0],["Diferencias significativas con ARCA en {0} registro(s)","Significant differences with ARCA in {0} record(s)",0],["Acreditaciones por encima del tope de la categoría {0}","Deposits above the category {0} cap",0],["Según la cuenta corriente de ARCA al {0}: saldo deudor","According to the ARCA current account as of {0}: debit balance",1],["Se deshizo lo que había cargado el formulario del {0}.","What the form of {0} had loaded was undone.",1],["Faltan {0}. Apartando {1} por mes se completa en un año.","{0} short. Setting aside {1} per month completes it in a year.",0],["Categoría {2} · facturaste {3} en los últimos 12 meses →","Category {2} · you billed {3} in the last 12 months →",0],["Categoría {0} · facturaste {1} en los últimos 12 meses →","Category {0} · you billed {1} in the last 12 months →",1],["Prever {0} más por mes por el cambio a la categoría {1}","Plan for {0} more per month for the move to category {1}",0],["Corte estimado al {0} (sin fecha cargada o vencida).","Estimated cutoff on {0} (no date entered or date already passed).",1],["ver si se pagó el anticipo de Ingresos Brutos de {0}","check whether the {0} gross income tax advance was paid",1],["Se le manda solo {0} días antes de cada vencimiento.","It's sent automatically {0} days before each due date.",1],["Se agregaron {0} comprobante(s) por {1} a Gastos ARCA.","{0} invoice(s) totaling {1} were added to ARCA expenses.",0],["impuesto integrado {0} + jubilación {1} + obra social {2}","integrated tax {0} + pension {1} + health insurance {2}",1],["(recomendado desde el {0}; la última fue el {1}) para:","(recommended since {0}; the last one was on {1}) for:",1],["Se le manda solo {0} día antes de cada vencimiento.","It's sent automatically {0} day before each due date.",1],[": {1} al {2}% del tope. Recategorización obligatoria.",": {1} at {2}% of the cap. Mandatory recategorization.",0],["Actividad con menos de 12 meses ({0} considerados)","Business less than 12 months old ({0} considered)",0],["Fuga en comisiones de cobro: {0} de la facturación","Leak in collection fees: {0} of billing",0],["La fecha de recategorización cargada ya pasó ({0})","The recategorization date entered has already passed ({0})",0],["con lo ya facturado supera el tope nuevo de la {0}","what's already billed exceeds the new {0} cap",1],["En la recategorización de {0} pasa a la categoría {1}","In the {0} recategorization it moves to category {1}",1],["Facturas C emitidas según ARCA ({0} comprobantes).","Type C invoices issued according to ARCA ({0} documents).",1],[": {1} cuota del monotributo vencida hace {2} día(s).",": {1} monotributo installment overdue for {2} day(s).",0],[", por un total de {1}. Revisá la solapa \"Deudas\".",", for a total of {1}. Check the \"Debts\" tab.",0],["En {0} sigue en la categoría {1} ({2}% del tope nuevo).","In {0} it stays in category {1} ({2}% of the new cap).",1],["En {0} puede bajar a la categoría {1} y pagar menos.","In {0} it can move down to category {1} and pay less.",1],["Listo: se actualizaron {0} cliente(s) desde ARCA.","Done: {0} client(s) updated from ARCA.",1],["Compras y gastos al {0}% del límite de exclusión","Purchases and expenses at {0}% of the exclusion limit",0],["Ingresos Brutos ARBA {0} (va junto con la cuota)","ARBA gross income tax {0} (paid together with the Monotributo)",1],[": hace {0} días que no se actualiza desde ARCA.",": not updated from ARCA for {0} days.",1],["Cargado el {0} desde el formulario del cliente.","Loaded on {0} from the client's form.",1],[": {1} cuota del monotributo vence en {2} día(s).",": {1} monotributo installment due in {2} day(s).",0],["Hoy corresponde la categoría {0} (figura en {1})","Category {0} applies today (registered in {1})",0],["Fondo de emergencia completo: cubre {0} meses","Emergency fund complete: covers {0} months",0],["{0} día(s) de mora — interés estimado a hoy: {1}","{0} day(s) late — estimated interest to date: {1}",1],["por mes de acá al cierre, sin pasar de la {0}","per month until the cutoff, without exceeding {0}",1],["Con este trabajo pasa a la categoría {0} en {1}.","With this job it moves to category {0} in {1}.",1],["Pagada con atraso (intereses {0} ya pagados).","Paid late (interest of {0} already paid).",1],[": recategorización programada en {1} día(s).",": recategorization scheduled in {1} day(s).",0],["{0} obligación(es) vencida(s) o pendiente(s)","{0} overdue or pending obligation(s)",0],["({0} fila(s) descartadas: ver detalle abajo)","({0} row(s) discarded: see details below)",0],["Los gastos consumen el {0} de la facturación","Expenses consume {0} of billing",0],["{0} vencimiento(s) en los próximos 15 días: {1}","{0} due date(s) in the next 15 days: {1}",0],["{0} pago(s) fuera de término en el historial","{0} late payment(s) in the history",0],["Suman {0}. Hay que saber si son del negocio.","They total {0}. We need to know whether they're business expenses.",1],["ver si se debitó la cuota de {0} (vence el {1})","check whether the {0} payment was debited (due {1})",1],["{0} — {1} liquidación(es) de servicios públicos","{0} — {1} utility bill(s)",1],["{0}: no alcanzada (jurisdicción no adherida)","{0}: not covered (non-adhering jurisdiction)",1],["Credencial de pago: {0} cuota(s) vencida(s)","Payment credential: {0} installment(s) overdue",0],["Credencial de pago: {0} cuota(s) por vencer","Payment credential: {0} installment(s) coming due",0],["más sin pisar el techo de la categoría {1}.","more without hitting the ceiling of category {1}.",0],["Generada automáticamente (categoría {0}): {1}.","Generated automatically (category {0}): {1}.",1],["{0}: {1} factura(s) marcadas como del negocio.","{0}: {1} invoice(s) marked as business.",1],["{0} de {1} ({2}): {3} → se puede usar para {4} (debe {5}).","{0} of {1} ({2}): {3} → can be used for {4} (owes {5}).",1],["Neto de una nota de crédito C por {0} del {1}.","Net of a type C credit note for {0} dated {1}.",1],["Impuesto integrado impago — Monotributo {0}","Unpaid integrated tax — Monotributo {0}",1],["mensual y en los últimos {4} meses acumuló","monthly, and over the last {4} months it accumulated",0],["Se cargó {0}% mensual en las calculadoras.","{0}% monthly was loaded into the calculators.",0],["Según ARCA: {0} comprobante(s) emitido(s).","According to ARCA: {0} document(s) issued.",1],["Se ignoró una pantalla de otro CUIT ({0}).","A screen from another CUIT ({0}) was ignored.",1],["{0}: {1} factura(s) marcadas como personales.","{0}: {1} invoice(s) marked as personal.",1],["{0} obligación(es) vencida(s) sin pagar: {1}","{0} overdue unpaid obligation(s): {1}",0],["Capacidad de ahorro estimada: {0} por mes","Estimated savings capacity: {0} per month",0],["Pagada con {0} día(s) de mora — interés: {1}","Paid {0} day(s) late — interest: {1}",1],["No hay clientes que coincidan con \"{0}\".","No clients match \"{0}\".",0],["Próxima recategorización: {0} (en {1} días)","Next recategorization: {0} (in {1} days)",0],["Fondo de emergencia: cubre {0} de {1} meses","Emergency fund: covers {0} of {1} months",0],["Facturación vs. tope de la categoría {0}","Billing vs. category {0} cap",0],["Se va a mandar este recordatorio a {0}: {1}","This reminder will be sent to {0}: {1}",1],["Actualización por inflación ({0} a {1} de {2})","Inflation adjustment ({0} to {1} {2})",1],["{0}: todavía no se actualizó desde ARCA.","{0}: not yet updated from ARCA.",1],["{0} fila(s) descartada(s) — ver por qué","{0} row(s) discarded — see why",0],["Dentro de la categoría {0} ({1}% del tope)","Within category {0} ({1}% of the cap)",0],["En {0} tiene que pasar a la categoría {1}.","In {0} it must move up to category {1}.",1],["viene subiendo (+{0}) · últimos 3 meses","rising (+{0}) · last 3 months",1],["estimado hasta {0}: {1} + este trabajo: {2} =","estimated through {0}: {1} + this job: {2} =",1],["Actualización completa: {0} cliente(s).","Update complete: {0} client(s).",1],["Faltan cargar ingresos y gastos de {0}","Income and expenses missing for {0}",0],["viene bajando (−{0}) · últimos 3 meses","falling (−{0}) · last 3 months",1],["{0} factura(s) recibida(s) a confirmar","{0} received invoice(s) to confirm",1],["Próxima actualización recomendada: {0}","Next recommended update: {0}",1],[": toca actualizar desde ARCA para {0}.",": it's time to update from ARCA to {0}.",1],["Nuevo acumulado móvil (12 meses): {2}","New rolling total (12 months): {2}",0],["{0} acreditados frente a {1} facturados.","{0} deposited against {1} billed.",0],["En {0} sigue en la {1}, pero queda justo","In {0} it stays in {1}, but right at the limit",1],["Pagada según ARCA; quedó {0} a favor.","Paid according to ARCA; {0} left as credit.",1],["Faltan {0} para llegar al objetivo. {1}","{0} short of the target. {1}",0],["Fecha de alta en el Monotributo: {0}","Monotributo registration date: {0}",1],["Listo: {0} cliente(s) importado(s).","Done: {0} client(s) imported.",0],["{0}% del tope. Margen disponible: {1}.","{0}% of the cap. Headroom available: {1}.",0],["{0} comprobante(s) detectado(s) en {1}","{0} invoice(s) detected in {1}",0],["Supera el objetivo de {0} meses ({1}).","Exceeds the {0}-month target ({1}).",0],["Corte según la fecha cargada ({0}).","Cutoff per the date entered ({0}).",1],["Cuota + IIBB: {0} de la facturación","Payment + Gross Income Tax: {0} of billing",1],["Le queda hasta {0} sin pasar de la {1}","Remaining through {0} without exceeding {1}",1],["{0} factura(s) recibida(s) nueva(s)","{0} new received invoice(s)",1],["Anticipo IIBB — Régimen Local ({0})","Gross income tax advance — Local Regime ({0})",1],["Actualizando todos: cliente {0} de {1}","Updating all: client {0} of {1}",1],["Primera cuota con la escala de {0}.","First payment under the {0} scale.",1],["Formulario de datos enviado el {0}.","Data form sent on {0}.",1],["No se pudo crear el formulario: {0}","The form couldn't be created: {0}",1],["{0} al {1}% del tope de la categoría {2}","{0} at {1}% of the category {2} cap",0],["Pico atípico de facturación en {0}","Atypical billing peak in {0}",0],["En {0} puede bajar a la categoría {1}","In {0} it can move down to category {1}",1],["crédito por un pago de más del {0}","credit from an overpayment on {0}",1],["Anticipo de Ingresos Brutos de {0}","Gross income tax advance for {0}",1],["Aviso de pago enviado solo a: {0}.","Payment notice sent automatically to: {0}.",1],["{0} de {1} seleccionado(s) · Total: {2}","{0} of {1} selected · Total: {2}",0],["Ingresos Brutos sin calcular: {0}","Gross Income Tax not calculated: {0}",0],["Recategorización en {0} día(s) ({1})","Recategorization in {0} day(s) ({1})",0],["Sobre {0} mes(es) · ritmo típico {1}","Over {0} month(s) · typical pace {1}",1],["facturó {0} en un año; inflación {1}","billed {0} in a year; inflation {1}",1],["Estimado {0} a {1} ({2} × ritmo típico)","Estimated {0} to {1} ({2} × typical pace)",1],["(categoría {0}, venta de bienes).","(category {0}, sale of goods).",1],["Categoría {0} · débito automático","Category {0} · automatic debit",1],["Hoy figura igual al fiscal ({0}).","It currently matches the tax address ({0}).",1],["· Aviso enviado el {0} (WhatsApp)","· Notice sent on {0} (WhatsApp)",1],[": {1} al {2}% del tope. Monitorear.",": {1} at {2}% of the cap. Monitor.",0],["Te toca el resumen {0} por mail.","Your {0} summary by email is due.",0],["«{0}» pesa {1}: el máximo es 15 MB.","«{0}» is {1}: the maximum is 15 MB.",0],["{0} meses con resultado negativo","{0} months with a negative result",0],["Facturado {0} a {1} (real, cargado)","Billed {0} to {1} (actual, entered)",1],["proveedor típico del rubro ({0})","typical supplier for the line of business ({0})",1],["(recomendado desde el {0}) para:","(recommended since {0}) for:",1],["CUIT {0} · Monotributista cat. {1}","CUIT {0} · Monotributo taxpayer cat. {1}",0],["{0} el informe técnico completo","{0} the full technical report",0],["Tenés {0} sin regularizar por {1}.","You have {0} outstanding for {1}.",0],["Cuota de Monotributo (cat. {0})","Monotributo payment (cat. {0})",0],["Colchón de contingencias ({0}%)","Contingency cushion ({0}%)",1],["Tenés {0} sin regularizar por {1}.","You have {0} outstanding for {1}.",1],["Hoy: {0} al {1}% del tope vigente.","Today: {0} at {1}% of the current cap.",1],["Recategorización en {0} día(s)","Recategorization in {0} day(s)",0],["{0}% del tope de la categoría {1}","{0}% of the category {1} cap",0],["≈ ${3} de cada $100 facturados","≈ ${3} of every $100 billed",0],["No se pudo enviar el mail: {0}","Couldn't send the email: {0}",1],["Próxima recategorización · {0}","Next recategorization · {0}",1],["Sigue en la categoría {0} en {1}.","Stays in category {0} in {1}.",1],[": la cuota subiría {0} por mes",": the payment would rise {0} per month",1],[". Saldo deudor {0} · a favor {1}.",". Debit balance {0} · credit {1}.",1],["Datos pedidos por mail el {0}.","Data requested by email on {0}.",1],["Pedido de datos enviado a {0}.","Data request sent to {0}.",1],["No se pudo generar el PDF: {0}","The PDF couldn't be generated: {0}",1],["Actualizado desde ARCA el {0}.","Updated from ARCA on {0}.",1],["Respuesta del formulario · {0}","Form response · {0}",1],[": \"{1}\" vencida hace {2} día(s).",": \"{1}\" overdue for {2} day(s).",0],["({1}). Revisá los parámetros.","({1}). Review the parameters.",0],["importe no reconocido («{0}»)","unrecognized amount («{0}»)",0],["Hasta el corte: ≈ {0} por mes","Until the cutoff: ≈ {0} per month",1],["Ocultar avisos borrados ({0})","Hide deleted alerts ({0})",1],["{0} meses reales + {1} estimados","{0} actual months + {1} estimated",1],["{0} dato(s) que ARCA no tiene","{0} data item(s) ARCA doesn't have",1],["{0} obligación(es) impaga(s)","{0} unpaid obligation(s)",0],["{0} meses reales + {1} estimado","{0} actual months + {1} estimated",1],["{0}: actualizado desde ARCA.","{0}: updated from ARCA.",1],[": tiene {0} a favor en ARCA.",": has {0} in credit at ARCA.",1],["{0} facturas de {1} proveedores","{0} invoices from {1} suppliers",1],["Aviso de pago enviado a {0}.","Payment notice sent to {0}.",1],["Avisos y vencimientos ({0})","Alerts and due dates ({0})",0],["No se pudo importar «{0}»: {1}","«{0}» couldn't be imported: {1}",0],["+{0} respecto al valor base","+{0} over the base value",0],["{0} de la facturación media","{0} of average billing",1],["Recordatorio enviado a {0}.","Reminder sent to {0}.",1],["Tope estimado de la {0} en {1}","Estimated {0} cap in {1}",1],["(categoría {0}, servicios).","(category {0}, services).",1],["Actualizar desde ARCA — {0}","Update from ARCA — {0}",1],["Margen neto saludable: {0}","Healthy net margin: {0}",0],["Datos para completar ({0})","Data to complete ({0})",1],["{0} facturas de {1} proveedor","{0} invoices from {1} supplier",1],["Como mínimo, categoría {0}","At least category {0}",1],[": \"{1}\" vence en {2} día(s).",": \"{1}\" due in {2} day(s).",0],["Agregar {0} a Gastos ARCA","Add {0} to ARCA expenses",0],["Ver avisos borrados ({0})","View deleted alerts ({0})",1],["{0} mes real + {1} estimados","{0} actual month + {1} estimated",1],["hoy {0} · +{1} por inflación","today {0} · +{1} from inflation",1],["categoría {0} · hoy paga {1}","category {0} · pays {1} today",1],["{0} al {1}% del tope vigente","{0} at {1}% of the current cap",1],["{0} — Nota de Crédito {1} ({2})","{0} — Credit Note {1} ({2})",1],["{0} factura de {1} proveedor","{0} invoice from {1} supplier",1],["Cuota del Monotributo {0}","Monotributo payment {0}",1],["Equivalen a {0} por año.","Equivalent to {0} per year.",0],["· tope nuevo de la {0}: {1}","· new {0} cap: {1}",1],["{0} — Nota de Débito {1} ({2})","{0} — Debit Note {1} ({2})",1],["Vencida hace {0} día(s)","Overdue for {0} day(s)",0],["{0} por mes en promedio","{0} per month on average",1],["Recategorización de {0}","{0} recategorization",1],["Cambios aplicados a {0}","Changes applied to {0}",1],["Vence el {0} (en {1} días)","Due {0} (in {1} days)",1],["Resumen enviado a {0}.","Summary sent to {0}.",1],["({0}% del tope nuevo).","({0}% of the new cap).",1],["Vence el {0} (en {1} día)","Due {0} (in {1} day)",1],["· Aviso enviado el {0}","· Notice sent on {0}",1],["Margen restante: {0}.","Remaining headroom: {0}.",0],["Margen neto bajo: {0}","Low net margin: {0}",0],["Cuota estimada en {0}","Estimated payment in {0}",1],["{0} a {1} · tope cat. {2}: {3}","{0} to {1} · cat. {2} cap: {3}",1],["{0}% del tope vigente","{0}% of the current cap",1],["Vencido hace {0} días","Overdue for {0} days",1],["categoría {0} · hoy {1}","category {0} · today {1}",1],["Deuda {0} · a favor {1}","Debt {0} · credit {1}",1],["{0} jurisdicción(es)","{0} jurisdiction(s)",1],["{0} factura(s) · {1} · {2}","{0} invoice(s) · {1} · {2}",1],["Vencido hace {0} día","Overdue for {0} day",1],["Vence en {0} día(s)","Due in {0} day(s)",0],["No cuenta para {0}.","It doesn't count for {0}.",1],["Ya facturó ({0} a {1})","Already billed ({0} to {1})",1],["{0} ({1} por mes × 12)","{0} ({1} per month × 12)",1],["Cuota mensual: {0}","Monthly payment: {0}",0],["{1} al {2}% del tope.","{1} at {2}% of the cap.",0],["— {1}% de su tope.","— {1}% of its cap.",0],["{1} obligación(es)","{1} obligation(s)",0],["{0} código{1} cargado{2}{3}","{0} code{1} entered{2}{3}",0],["Tope de la {0} en {1}","{0} cap in {1}",1],["Tope de la {0} hoy","{0} cap today",1],["{0} comprobante(s)","{0} document(s)",1],["{0} datos cargados","{0} items loaded",1],["{0} al {1}% del tope","{0} at {1}% of the cap",0],["{0} kWh de {1} kWh —","{0} kWh of {1} kWh —",1],["{0} actividad(es)","{0} activity(ies)",1],["{0} — Factura {1} ({2})","{0} — Invoice {1} ({2})",1],["Resultado de {0}","Result for {0}",0],["Último dato: {0}","Latest figure: {0}",0],["{0} para vigilar","{0} to watch",1],["{0} siguen igual","{0} stay the same",1],["{0} — Recibo {1} ({2})","{0} — Receipt {1} ({2})",1],["{0} dato cargado","{0} item loaded",1],["{0} para revisar","{0} to review",1],["Tope cat. {0}: {1}","Cat. {0} cap: {1}",0],["{0} m² de {1} m² —","{0} m² of {1} m² —",1],["{0} sigue igual","{0} stays the same",1],["{0} a confirmar","{0} to confirm",1],["Gasto fijo: {0}","Fixed expense: {0}",1],["{0} acreditados","{0} deposited",1],["Próxima ({0}d)","Upcoming ({0}d)",0],["% del tope {0}","% of the {0} cap",0],["{0} crítica(s)","{0} critical",1],["Crítico ({0}%)","Critical ({0}%)",1],["{0} vigente(s)","{0} active",1],["{0} facturados","{0} billed",1],["{8}% del tope","{8}% of the cap",0],["Pagada el {0}","Paid on {0}",0],["{4}% del tope","{4}% of the cap",0],["Categoría {0}","Category {0}",0],["Tope de {0}: {1}","{0} cap: {1}",1],["{0} · cierre {1}","{0} · close {1}",1],["Alerta ({0}%)","Warning ({0}%)",1],["Normal ({0}%)","Normal ({0}%)",1],["{0} o después","{0} or later",1],["({0} por mes)","({0} per month)",1],["{0} impaga(s)","{0} unpaid",1],["{0} en orden","{0} in order",1],["{0} plan(es)","{0} plan(s)",1],["${0} por mes","${0} per month",1],["(y {0} más)","(and {0} more)",0],["{3} mes(es)","{3} month(s)",0],["{0} mes(es)","{0} month(s)",1],["{6} de {7} — {8}","{6} of {7} — {8}",0],["Pausado{0}","Paused{0}",0],["Editar {0}","Edit {0}",0],["Cierre {0}","End of {0}",1],["Tope: {7}","Cap: {7}",0],["{0} de {1} —","{0} of {1} —",1],["{0} real","{0} in real terms",1],["por {0}","for {0}",0],["Año {0}","Year {0}",0]];

/* Agregados a mano (1.0.59): historial y diferencias con ARCA, servicio oficial, copia automática,
   clientes desactualizados, informes del mes y textos sueltos que habían quedado sin traducir.
   Las plantillas más específicas van primero (gana la primera que coincide). */
Object.assign(I18N_EN_EXACTO, {
  'Identificación': 'Identification', 'Teléfono principal': 'Main phone', 'Otros teléfonos': 'Other phones', 'Otros mails': 'Other emails',
  'Activo en el Monotributo': 'Active in the Monotributo', 'Dado de baja': 'Deregistered', 'Excluido del Monotributo': 'Excluded from the Monotributo', 'Otro régimen': 'Other tax regime',
  'Si lo dejás vacío, al actualizar desde ARCA se completa solo con los 8 dígitos del medio del CUIT.': 'If you leave it blank, it is filled in automatically with the 8 middle digits of the CUIT when updating from ARCA.',
  'A este mail le llegan los avisos de pago y los pedidos de datos.': 'Payment reminders and data requests are sent to this email.',
  'Solo el nivel de seguridad de la clave fiscal. La contraseña no se guarda nunca en la app: se escribe directamente en la ventana de ARCA cada vez que se actualiza.': 'Only the security level of the tax key. The password is never stored in the app: it is typed directly into the ARCA window each time you update.',
  'Solo para vos: no aparecen en el informe PDF ni en los mails al cliente.': 'Only for you: they do not appear in the PDF report or in emails to the client.',
  'Separados por coma': 'Comma-separated', 'ANSES, AFIP DGI, etc. (sin contraseñas)': 'ANSES, AFIP DGI, etc. (no passwords)',
  'Acuerdos, pendientes, cómo prefiere que lo contacten...': 'Agreements, pending items, how they prefer to be contacted...',
  'Sin notas internas.': 'No internal notes.', 'Notas internas': 'Internal notes', 'Claves y accesos': 'Keys and access', 'Seguimiento': 'Follow-up', 'Historial ARCA': 'ARCA history', 'Contacto': 'Contact',
  'Texto anterior oculto: abrí Editar y elegí el nivel': 'Previous text hidden: open Edit and choose the level', 'Clave fiscal ARCA (nivel)': 'ARCA tax key (level)',
  /* historial y diferencias con ARCA */
  'Dato traído de ARCA': 'Data brought from ARCA', 'a mano': 'manual', 'Lo cargaste a mano: una actualización desde ARCA no lo pisa sin preguntarte': 'You entered it manually: an update from ARCA will not overwrite it without asking you',
  'Nunca se actualizó desde ARCA': 'Never updated from ARCA', 'hoy': 'today', 'ayer': 'yesterday', 'completa': 'complete', 'parcial': 'partial', 'no se pudo aplicar': 'could not be applied',
  'Completa': 'Complete', 'Parcial': 'Partial', 'Con error': 'With errors', 'Servicio oficial': 'Official service',
  'No se cambió nada: elegí cuál queda en cada caso.': 'Nothing was changed: choose which value stays in each case.', 'Dejar el mío': 'Keep mine', 'Usar el de ARCA': "Use ARCA's",
  'Qué cambió': 'What changed', 'No se pisó (lo cargaste a mano)': 'Not overwritten (you entered it manually)', 'Se leyó': 'Read', 'Faltó': 'Missing', 'nada': 'nothing',
  'No se aplicó nada': 'Nothing was applied', 'Sin cambios en la ficha': 'No changes to the record', 'datos cambiados': 'fields changed', 'dato cambiado': 'field changed',
  'Desde la próxima actualización desde ARCA, acá queda anotado qué se leyó y qué cambió cada vez.': 'From the next update from ARCA on, this keeps a record of what was read and what changed each time.',
  'Monotributo': 'Monotributo', 'Datos del monotributo': 'Monotributo details', 'Datos personales': 'Personal details', 'Fecha de alta': 'Registration date', 'Débito automático': 'Direct debit',
  'Planes de pago': 'Payment plans', 'Cuenta corriente': 'Current account', 'Facturas emitidas': 'Issued invoices', 'Facturas recibidas': 'Received invoices',
  'Constancia de inscripción (servicio oficial)': 'Registration certificate (official service)', 'Mail': 'Email', 'Teléfono': 'Phone', 'Banco del débito': 'Direct debit bank', 'CBU del débito': 'Direct debit CBU',
  'Fecha de alta en el Monotributo': 'Monotributo registration date', 'Estado registral': 'Registration status',
  /* cuenta corriente */
  'Para ponerse al día': 'To get up to date', 'Contra qué deuda se usa: abajo, en «Para ponerse al día».': 'Which debt it is applied to: below, under «To get up to date».',
  'Saldo a favor (pagos de más):': 'Credit balance (overpayments):', 'Le queda por pagar (aprox.)': 'Remaining to pay (approx.)', 'Mandarle el aviso de deuda': 'Send the debt notice',
  'El saldo a favor no se descuenta solo: hay que pedir en ARCA que se reimpute a esa deuda. Hasta entonces, el VEP de ARCA sale por el total.': 'The credit balance is not deducted automatically: you have to ask ARCA to reallocate it to that debt. Until then, the ARCA VEP is issued for the full amount.',
  'Aviso de deuda copiado: pegalo en el chat de WhatsApp del cliente.': "Debt notice copied: paste it into the client's WhatsApp chat.",
  /* copia automática */
  'Copia automática activa': 'Automatic backup on', 'Falló la copia automática': 'Automatic backup failed', 'La copia automática se hace sola después de cada cambio.': 'The automatic backup runs by itself after every change.',
  /* clientes desactualizados */
  'Nunca actualizado': 'Never updated', 'Actualizar hoy': 'Update today', 'Todavía no se actualizó desde ARCA': 'Not updated from ARCA yet', 'Todos los clientes están al día con ARCA.': 'All clients are up to date with ARCA.',
  'Actualiza desde ARCA solo a los clientes que tienen un control pendiente o llevan mucho sin actualizar': 'Updates from ARCA only the clients with a pending check or that have gone a long time without an update',
  /* informes del mes */
  'Informes del mes': 'Monthly reports', 'pendiente': 'pending', 'pendientes': 'pending', 'Pendiente': 'Pending', 'Abrir carpeta': 'Open folder', 'Generar 1 informe': 'Generate 1 report', 'informe generado.': 'report generated.', 'informes generados.': 'reports generated.', ' Se abrió la carpeta.': ' The folder was opened.', 'Se abrió la carpeta.': 'The folder was opened.',
  'Genera el informe PDF de todos los clientes de una vez, en una carpeta del mes': 'Generates the PDF report for every client at once, in a folder for the month',
  'Se genera el informe PDF de cada cliente elegido (situación, recategorización, pagos y recomendaciones) y se guardan todos juntos en': 'The PDF report for each selected client (status, recategorization, payments and recommendations) is generated and they are all saved together in',
  ', listos para mandar.': ', ready to send.', 'No hay clientes activos para generar informes.': 'There are no active clients to generate reports for.',
  'Los informes de todos los clientes juntos están disponibles en el programa de escritorio. Acá podés generar el de cada cliente desde su panel.': "Reports for all clients at once are available in the desktop program. Here you can generate each client's report from their panel.",
  /* servicio oficial de ARCA */
  'Revisar estado en ARCA': 'Check status in ARCA', 'Revisar estado en ARCA (servicio oficial)': 'Check status in ARCA (official service)',
  'Revisa en el padrón oficial de ARCA la categoría y el estado de todos los clientes, sin pedir claves': "Checks every client's category and status in ARCA's official registry, without asking for passwords",
  'Para consultar el padrón oficial hace falta un': 'To query the official registry you need a', 'certificado digital a nombre de tu CUIT': 'digital certificate under your CUIT',
  '(se hace una sola vez y dura 2 años). La clave del certificado se genera y queda': '(done only once, valid for 2 years). The certificate key is generated and stays', 'cifrada en esta compu': 'encrypted on this computer',
  ': no se manda a ningún lado. El servicio solo': ': it is never sent anywhere. The service only', 'lee': 'reads', 'datos del padrón.': 'registry data.',
  'Generar el pedido de certificado': 'Generate the certificate request', 'Tu CUIT (el del estudio)': 'Your CUIT (the firm’s)', 'Tu nombre o razón social': 'Your name or company name', 'Alias del certificado': 'Certificate alias',
  'Un nombre corto, sin espacios ni acentos. Es el que vas a escribir en ARCA al pedir el certificado.': 'A short name, with no spaces or accents. It is the one you will type in ARCA when requesting the certificate.',
  'Ambiente': 'Environment', 'Producción (datos reales)': 'Production (real data)', 'Homologación (prueba)': 'Testing (sandbox)', 'Generar pedido de certificado': 'Generate certificate request', 'Generando…': 'Generating…',
  'Generar otro pedido': 'Generate another request', 'En ARCA: pedir el certificado y habilitar el servicio': 'In ARCA: request the certificate and enable the service',
  'Entrá a ARCA con': 'Log in to ARCA with', 'tu': 'your', 'clave fiscal y abrí': 'tax key and open', '"Administración de Certificados Digitales"': '"Digital Certificate Management"',
  '(si no lo ves, sumalo desde "Administrador de Relaciones" → Adherir servicio → ARCA → Servicios interactivos).': '(if you do not see it, add it from "Relationship Manager" → Join service → ARCA → Interactive services).',
  'Agregar alias': 'Add alias', ': poné': ': enter', 'el mismo alias': 'the same alias', ', subí el archivo': ', upload the', 'que generó la app y descargá el certificado (': 'file generated by the app and download the certificate (',
  '"Administrador de Relaciones de Clave Fiscal"': '"Tax Key Relationship Manager"', '→ Nueva relación → Buscar → ARCA → WebServices →': '→ New relationship → Search → ARCA → WebServices →', '"Constancia de Inscripción"': '"Registration Certificate"',
  '(ws_sr_constancia_inscripcion). Como representante elegí el certificado (': '(ws_sr_constancia_inscripcion). As the representative choose the certificate (', 'tu alias': 'your alias', ') y confirmá.': ') and confirm.',
  'Guía oficial de ARCA sobre certificados': 'Official ARCA guide on certificates', 'Cargar el certificado en la app': 'Load the certificate into the app', 'Elegí el archivo': 'Choose the', 'que descargaste de ARCA.': 'file you downloaded from ARCA.',
  'Cargar certificado': 'Load certificate', 'Cargar otro': 'Load another', 'Probar la conexión': 'Test the connection', 'Probar conexión': 'Test connection', 'Verifica que ARCA acepte el certificado y que el servicio esté habilitado.': 'Checks that ARCA accepts the certificate and that the service is enabled.',
  'Borrar certificado': 'Delete certificate', 'Ir a revisar': 'Go to check', 'Certificado': 'Certificate', 'Revisar todos los clientes': 'Check all clients', 'Revisar de nuevo': 'Check again',
  'Fuera del Monotributo': 'Outside the Monotributo', 'Inactivo': 'Inactive', 'Sin datos': 'No data', 'No se pudo consultar': 'Could not be checked', 'Abrir': 'Open', 'está vencido': 'it has expired',
  'ARCA no informa datos del Monotributo para este CUIT.': 'ARCA reports no Monotributo data for this CUIT.', 'ARCA no tiene a nadie con ese CUIT.': 'ARCA has no one with that CUIT.',
  'El servicio oficial de ARCA está disponible en el programa de escritorio de MC Monocontrol.': 'The official ARCA service is available in the MC Monocontrol desktop program.',
  'El CUIT no es válido: revisá el dígito verificador.': 'The CUIT is not valid: check the verification digit.', 'Conectando con ARCA…': 'Connecting to ARCA…',
  'Conexión correcta: ARCA aceptó el certificado. Ya podés revisar a todos los clientes.': 'Connection OK: ARCA accepted the certificate. You can now check all clients.',
  'Generar un pedido nuevo invalida el certificado que ya está cargado: vas a tener que pedir y cargar uno nuevo en ARCA. ¿Seguimos?': 'Generating a new request invalidates the certificate already loaded: you will have to request and load a new one in ARCA. Continue?',
  'Se borran de esta compu la clave del certificado, el certificado y el pedido. Para volver a usar el servicio oficial vas a tener que hacer el trámite de nuevo. ¿Borrar?': 'The certificate key, the certificate and the request will be deleted from this computer. To use the official service again you will have to repeat the procedure. Delete?',
  'Certificado borrado de esta compu.': 'Certificate deleted from this computer.', 'Sí, generar otro': 'Yes, generate another', 'Sí, borrar': 'Yes, delete',
  'Windows no permite cifrar datos en esta cuenta de usuario, así que no se puede guardar el certificado de forma segura.': 'Windows does not allow encrypting data on this user account, so the certificate cannot be stored securely.',
  'monotributo': 'Monotributo', 'datos del monotributo': 'Monotributo details', 'datos personales': 'personal details', 'fecha de alta': 'registration date', 'débito automático': 'direct debit',
  'planes de pago': 'payment plans', 'cuenta corriente': 'current account', 'facturas emitidas': 'issued invoices', 'facturas recibidas': 'received invoices', 'sifere': 'SIFERE',
  'Constancia de inscripción (servicio oficial).':'Registration certificate (official service).', 'ambiente de prueba': 'test environment',
  'categoría, actividad, domicilio fiscal y si sigue en el Monotributo': 'category, activity, tax address and whether they are still in the Monotributo',
  'de cada cliente, sin pedir claves. Las facturas y la cuenta corriente se siguen leyendo con "Actualizar desde ARCA".': 'for every client, without asking for passwords. Invoices and the current account are still read with "Update from ARCA".',
  '(fuera del Monotributo o inactivos).': '(outside the Monotributo or inactive).', 'Pedido generado para el CUIT': 'Request generated for CUIT', 'con el alias': 'with the alias', '. El archivo quedó en': '. The file is in',
  'No se pudo aplicar lo leído de ARCA: el cliente quedó como estaba. Podés reintentar con "Aplicar".':'What was read from ARCA could not be applied: the client was left unchanged. You can retry with "Apply".',
});
I18N_EN_PLANTILLAS.push(   /* al final: las plantillas que ya existían tienen prioridad */
  ['Copia automática: hoy {0}', 'Automatic backup: today {0}'], ['Copia automática: {0}', 'Automatic backup: {0}'],
  ['Copia automática diaria en {0}. Se guardan los últimos 30 días. Clic para abrir la carpeta.', 'Daily automatic backup in {0}. The last 30 days are kept. Click to open the folder.'],
  ['La última copia automática falló: {0}', 'The last automatic backup failed: {0}'], ['La copia automática no se pudo guardar ({0}).', 'The automatic backup could not be saved ({0}).'],
  ['No se pudo abrir la carpeta de copias: {0}', 'Could not open the backups folder: {0}'],
  ['Actualizar los desactualizados ({0})', 'Update outdated clients ({0})'], ['Hace {0} días', '{0} days ago'], ['Hace 1 día', '1 day ago'], ['hace {0} días', '{0} days ago'],
  ['Toca actualizar desde ARCA para {0}', 'Time to update from ARCA to {0}'], ['Última actualización desde ARCA: {0} (conviene actualizar)', 'Last update from ARCA: {0} (an update is recommended)'], ['Última actualización desde ARCA: {0}', 'Last update from ARCA: {0}'],
  ['ARCA: {0} · parcial: faltó {1}', 'ARCA: {0} · partial: missing {1}'], ['ARCA: {0} · {1}', 'ARCA: {0} · {1}'], ['ARCA: {0}', 'ARCA: {0}'], ['ARCA {0}', 'ARCA {0}'],
  ['ARCA trae un dato distinto de lo que cargaste a mano', 'ARCA has a value that differs from what you entered manually', true], ['ARCA trae {0} datos distintos de lo que cargaste a mano', 'ARCA has {0} values that differ from what you entered manually'],
  ['Tuyo: {0}', 'Yours: {0}'], ['ARCA ({0}): {1}', 'ARCA ({0}): {1}'], ['{0}: quedó lo de ARCA.', "{0}: ARCA's value was kept."], ['{0}: quedó lo tuyo.', '{0}: your value was kept.'],
  ['{0} · {1} diferencia(s) con lo tuyo', '{0} · {1} difference(s) with yours'], ['Error: {0}. El cliente quedó como estaba.', 'Error: {0}. The client was left unchanged.'],
  ['La última actualización fue el {0}, antes de que la app guardara el historial.', 'The last update was on {0}, before the app kept a history.'],
  [': tiene {0} a favor en ARCA por un pago de más.', ': has {0} in credit at ARCA from an overpayment.'],
  ['de {0} ({1}): pago mayor a la obligación.', 'for {0} ({1}): payment exceeded the amount due.'], ['de {0} ({1}): crédito por un pago de más del {2}.', 'for {0} ({1}): credit from an overpayment on {2}.'],
  ['{0}: pago mayor a la obligación → se usa para {1}', '{0}: overpayment → applied to {1}'], ['{0} a favor de {1}', '{0} in credit for {1}'],
  ['Deuda vencida según ARCA al {0} (incluye intereses hasta esa fecha; siguen sumando hasta que se pague).', 'Overdue debt according to ARCA as of {0} (includes interest up to that date; it keeps accruing until paid).'],
  ['{0} · sin pagar, con intereses', '{0} · unpaid, with interest'],
  ['Además vence {0} el {1} ({2}) y {3} el {4} ({5}).', 'Also due: {0} on {1} ({2}) and {3} on {4} ({5}).'], ['Además vence {0} el {1} ({2}).', 'Also due: {0} on {1} ({2}).'],
  ['La 1ª cuota ({0}) vence el {1}.', 'The 1st installment ({0}) is due on {1}.'],
  ['Separar el dinero de impuestos: Transferí a una cuenta aparte {0} de lo que se factura (≈ {1} por mes) apenas cobrás. Así la cuota, Ingresos Brutos y los imprevistos no compiten con el gasto diario.', 'Set tax money aside: transfer {0} of what you invoice (≈ {1} per month) to a separate account as soon as you get paid. That way the installment, Gross Income tax and unexpected costs do not compete with day-to-day spending.'],
  ['Aviso de deuda enviado a {0}.', 'Debt notice sent to {0}.'], ['{0}: {1} factura(s) marcadas como {2}.', '{0}: {1} invoice(s) marked as {2}.'],
  ['Informes de {0}', 'Reports for {0}'], ['Generar {0} informes', 'Generate {0} reports'], ['Generando {0} de {1}: {2}…', 'Generating {0} of {1}: {2}…'], ['Hecho el {0}', 'Done on {0}'], ['Todos ({0})', 'All ({0})'],
  ['No se pudieron generar: {0}.', 'Could not be generated: {0}.'], ['Documentos › MC Monocontrol › Informes › {0}', 'Documents › MC Monocontrol › Reports › {0}'],
  ['Informe guardado en Documentos › MC Monocontrol › Informes ({0}).', 'Report saved in Documents › MC Monocontrol › Reports ({0}).'], ['No se pudo generar el PDF: {0}', 'Could not generate the PDF: {0}'],
  ['Consultando {0} de {1}: {2}…', 'Checking {0} of {1}: {2}…'], ['Revisión terminada: {0} cliente(s).', 'Check finished: {0} client(s).'], ['Revisando…: {0} cliente(s).', 'Checking…: {0} client(s).'],
  ['{0} con un problema grave', '{0} with a serious problem'], ['(fuera del Monotributo o inactivos). {0}', '(outside the Monotributo or inactive). {0}'], ['{0} con cambios para mirar.', '{0} with changes to review.'], ['{0} no se pudieron consultar.', '{0} could not be checked.'],
  ['Todos siguen igual en ARCA.', 'Everything is unchanged in ARCA.', true], ['Monotributo · cat. {0}', 'Monotributo · cat. {0}'], ['Actualizado: {0}.', 'Updated: {0}.'],
  ['Ya no figura en el Monotributo: ARCA lo tiene en el régimen general{0}.', 'No longer in the Monotributo: ARCA has them under the general regime{0}.'], ['El CUIT figura como {0} en ARCA.', 'The CUIT shows as {0} in ARCA.'],
  ['Categoría: en la app tenía {0}, ARCA dice {1}.', 'Category: the app had {0}, ARCA says {1}.'], ['{0}: ARCA dice "{1}", vos cargaste otra cosa a mano. Elegí en la Carátula.', '{0}: ARCA says "{1}", you entered something else manually. Choose on the Overview.'],
  ['ARCA: {0}', 'ARCA: {0}'], ['ARCA rechazó la consulta: {0}', 'ARCA rejected the query: {0}'],
  ['Consulta el padrón oficial de ARCA con el certificado del estudio (CUIT {0}; vence el {1}). Trae', "Queries ARCA's official registry with the firm's certificate (CUIT {0}; expires {1}). It brings"],
  ['Pedido generado para el CUIT {0} con el alias {1}. El archivo quedó en {2}.', 'Request generated for CUIT {0} with alias {1}. The file is in {2}.'],
  ['Certificado cargado (alias {0}), vence el {1}', 'Certificate loaded (alias {0}), expires {1}'], ['Certificado cargado (alias {0}), vence el', 'Certificate loaded (alias {0}), expires'],
  ['Consulta el padrón oficial de ARCA con el certificado del estudio (CUIT {0},', "Queries ARCA's official registry with the firm's certificate (CUIT {0},"], ['; vence el {0}). Trae', '; expires {0}). It brings'],
  [', para {0}.', ', to {0}.'], ['Listo: el pedido quedó en {0} (se abrió la carpeta). Ahora seguí con el paso 2 en ARCA.', 'Done: the request is in {0} (the folder was opened). Now continue with step 2 in ARCA.'],
  ['Certificado cargado: vence el {0}. Probá la conexión (paso 4).', 'Certificate loaded: expires {0}. Test the connection (step 4).'],
);

/* textos del directorio rediseñado (1.0.61) */
Object.assign(I18N_EN_EXACTO, {
  'Clientes': 'Clients', 'Todavía no cargaste clientes': "You haven't added any clients yet", 'todo en orden': 'all in order',
  'Más opciones': 'More options', 'Filtrar clientes': 'Filter clients',
  'Categoría y estado de todos, sin pedir claves': 'Category and status of everyone, no passwords needed',
  'Uno por uno, con la clave fiscal de cada cliente': "One by one, with each client's tax password",
  'Traer un cliente desde ARCA': 'Bring a client from ARCA', 'Entrás con su clave fiscal y se carga completo': 'Log in with their tax password and it loads in full',
  'El PDF de todos los clientes, en una carpeta': 'The PDF of every client, in one folder',
  'Descargar copia de seguridad': 'Download backup', 'Un archivo con toda tu cartera': 'One file with your whole portfolio',
  'Importar clientes': 'Import clients', 'Desde una copia o el archivo de un cliente': "From a backup or a client's file",
  'Clientes activos': 'Active clients', 'Ninguno pausado': 'None paused', 'Nadie debe nada vencido': 'Nothing overdue',
  'Cerca del tope': 'Close to the cap', '85% o más de su categoría': '85% or more of their category', 'Todos con margen': 'Everyone has room',
  'Nada por vencer': 'Nothing coming due', 'Vencen en 30 días': 'Due in 30 days', 'Todos': 'All', 'Pausados': 'Paused',
  'Cliente': 'Client', 'Uso del tope': 'Cap usage', 'Próximo vencimiento': 'Next due date', 'Acciones': 'Actions',
  'Sin vencimientos pendientes': 'No pending due dates', 'Sin CUIT': 'No CUIT', 'Abrir': 'Open', 'Abrir cliente': 'Open client',
  'Vence hoy': 'Due today', 'Vence mañana': 'Due tomorrow', 'No hay clientes en este filtro.': 'No clients in this filter.',
  '1 pausado': '1 paused', '1 pendiente': '1 pending', '1 necesita atención': '1 needs attention', '1 cliente ·': '1 client ·',
  'Editar ficha': 'Edit profile', 'Datos, contacto, categoría y actividad': 'Details, contact, category and activity',
  'Exportar cliente': 'Export client', 'Un archivo solo con este cliente': 'A file with just this client',
  'Reanudar cliente': 'Resume client', 'Vuelve a quedar activo': 'Becomes active again', 'Pausar por falta de pago': 'Pause for non-payment',
  'No se puede editar mientras esté pausado': "Can't be edited while paused",
  'Un PDF con su situación, la recategorización, las deudas y recomendaciones': 'A PDF with their situation, recategorization, debts and recommendations',
  'Preguntas frecuentes sobre la app y el Monotributo': 'Frequently asked questions about the app and the Monotributo', 'Cerrar': 'Close',
  'Elegí una pregunta y te respondo al instante.':"Pick a question and I'll answer right away.", 'Ayuda': 'Help', 'Ayuda y preguntas frecuentes': 'Help and FAQ',
  'Con la cuota estás al día, sin atrasos.': 'Your payments are up to date, no arrears.',
  'Todavía no tengo con qué armar el resumen': "I don't have enough yet to build the summary", 'Cómo venís': "How you're doing", 'Qué hacer ahora': 'What to do now',
  'Normal:': 'Normal:', 'Alerta (60–84%):': 'Warning (60–84%):', 'Crítico (85%+):': 'Critical (85%+):', 'Verde:': 'Green:', 'Amarillo:': 'Yellow:', 'Rojo:': 'Red:',
});
I18N_EN_PLANTILLAS.push(
  ['{0} clientes ·', '{0} clients ·'], ['{0} necesitan atención', '{0} need attention'], ['{0} pausados', '{0} paused'],
  ['{0} pendientes', '{0} pending'], ['{0} vencido', '{0} overdue'], ['El próximo: {0}', 'Next one: {0}'],
  ['Vencida hace 1 día', 'Overdue by 1 day'], ['Vencida hace {0} días', 'Overdue by {0} days'], ['En {0} días', 'In {0} days'],
  ['{0}: {1}% del tope de la categoría {2}', '{0}: {1}% of the category {2} cap'], ['{0}% del tope', '{0}% of the cap'],
);
/* PC y celular (sincronización) */
Object.assign(I18N_EN_EXACTO, {
  'PC y celular': 'PC and phone', 'Tus clientes sincronizados y cifrados': 'Your clients, synced and encrypted',
  'Tus clientes quedan iguales en la PC y en el celular: lo que cambies en uno aparece en el otro.': 'Your clients stay the same on the PC and the phone: whatever you change on one shows up on the other.',
  'Todo viaja y se guarda': 'Everything travels and is stored', 'cifrado': 'encrypted', 'con un código que solo vos tenés. Ni Google puede leerlo.': 'with a code only you have. Not even Google can read it.',
  'En el celular abrís': 'On the phone, open', 'la versión para el celular': 'the phone version', ', tocás': ', tap', 'Vincular con la PC': 'Link with the PC', 'y escribís el código.': 'and type the code.',
  'Funciona sin internet y se pone al día solo cuando vuelve la conexión.': 'It works offline and catches up on its own when the connection is back.',
  'Activar sincronización': 'Turn on sync', 'Activando…': 'Turning on…', 'Vinculando…': 'Linking…',
  'Escribí el código de vinculación que te muestra el programa de la PC en': 'Type the link code shown by the PC program in', '⋯ → PC y celular': '⋯ → PC and phone',
  'Código de vinculación': 'Link code', 'Sincronizar ahora': 'Sync now', 'Sincronizando…': 'Syncing…', 'Sin sincronizar': 'Not synced', 'Cambios por subir': 'Changes to upload',
  'En el celular abrí': 'On the phone, open', ', tocá': ', tap', 'y escribí:': 'and type:',
  'Es la llave de tus datos: no lo mandes por mail ni lo compartas. Se puede usar en varios celulares.': 'It is the key to your data: don’t email or share it. It can be used on several phones.',
  'Para sumar otro celular, mostrá el código de vinculación.': 'To add another phone, show the link code.', 'Mostrar código': 'Show code',
  'Dejar de sincronizar esta PC': 'Stop syncing this PC', 'Dejar de sincronizar este celular': 'Stop syncing this phone', 'Borrar la copia de la nube': 'Delete the cloud copy', 'Dejar de sincronizar': 'Stop syncing',
  'Vinculá este celular con la PC': 'Link this phone with the PC', 'Así ves y editás acá los mismos clientes, sincronizados y cifrados.': 'So you see and edit the same clients here, synced and encrypted.', 'Vincular': 'Link',
  'Tus clientes están sincronizados entre la PC y el celular, cifrados.': 'Your clients are synced between the PC and the phone, encrypted.',
  'recién': 'just now', 'Sincronización activada. Ahora vinculá el celular con el código.': 'Sync turned on. Now link the phone with the code.',
  'Se borró la copia de la nube.': 'The cloud copy was deleted.', 'Se dejó de sincronizar.': 'Sync turned off.',
  'El código tiene 20 letras y números (sin 0, 1, I ni O). Revisalo y probá de nuevo.': 'The code has 20 letters and numbers (no 0, 1, I or O). Check it and try again.',
  'No hay datos para ese código. Revisá que sea el que muestra la PC.': 'There is no data for that code. Check it is the one shown on the PC.',
  'No se pudieron abrir los datos con ese código.': 'The data could not be opened with that code.',
  'Sin internet: se sincroniza cuando vuelva la conexión.': 'No internet: it will sync when the connection is back.',
  'No se pudo conectar con el servicio. Se reintenta solo.': 'Could not reach the service. It will retry on its own.',
});
I18N_EN_PLANTILLAS.push(
  ['Sincronizado {0}', 'Synced {0}'], ['hace {0} min', '{0} min ago'], ['hace {0} h', '{0} h ago'],
  ['Listo: {0} clientes de la PC en este celular.', 'Done: {0} clients from the PC on this phone.'], ['Listo: {0} cliente de la PC en este celular.', 'Done: {0} client from the PC on this phone.'],
);
/* ── IDIOMA (ES / EN) ──
   La app está escrita en español. En inglés, se traduce lo que se ve en pantalla
   (textos, placeholders, títulos y aria-label) con el diccionario de arriba, y un
   MutationObserver traduce al vuelo todo lo que la app dibuja después. El texto
   original de cada nodo queda guardado, así volver a español lo restaura sin
   recargar. Los datos que carga el usuario (nombres, notas, etc.) no se tocan:
   solo se traduce lo que coincide con el diccionario. Los mails que se arman
   para los clientes quedan en español a propósito. */
const IDIOMA_KEY = 'monocontrol_idioma';
const I18N_ATRIBUTOS = ['placeholder', 'title', 'aria-label'];
const I18N_MESES = {
  enero: 'January', febrero: 'February', marzo: 'March', abril: 'April', mayo: 'May', junio: 'June',
  julio: 'July', agosto: 'August', septiembre: 'September', setiembre: 'September', octubre: 'October',
  noviembre: 'November', diciembre: 'December',
};
const I18N_MESES_CORTOS = { ene: 'jan', abr: 'apr', ago: 'aug', dic: 'dec' };   /* el resto coincide */
let idiomaActual = 'es';
try { if (localStorage.getItem(IDIOMA_KEY) === 'en') idiomaActual = 'en'; } catch (e) {}

const _i18nOriginalTexto = new WeakMap();   /* nodo de texto -> texto original (es) */
const _i18nOriginalAttr = new WeakMap();    /* elemento -> {atributo: original} */
const _i18nCache = new Map();               /* texto normalizado -> traducción o null */
let _i18nPlantillas = null;

/* Palabras que solas no alcanzan para reconocer una frase: una plantilla cuyo
   texto fijo sea solo esto ("{0} de {1}", "por {0}") agarraría cualquier cosa. */
const I18N_PALABRAS_VACIAS = new Set(['de', 'del', 'por', 'al', 'a', 'en', 'y', 'e', 'o', 'el', 'la', 'los', 'las', 'con', 'que']);
function i18nCompilarPlantillas() {
  if (_i18nPlantillas) return _i18nPlantillas;
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  _i18nPlantillas = I18N_EN_PLANTILLAS.filter(([es, , forzada]) => {
    if (forzada) return true;
    const palabras = es.replace(/\{\d+\}/g, ' ').toLowerCase().match(/[a-záéíóúñü]+/g) || [];
    return palabras.some(p => !I18N_PALABRAS_VACIAS.has(p));
  }).map(([es, en]) => {
    const orden = [];
    const patron = esc(es).replace(/\\\{(\d+)\\\}/g, (_, n) => { orden.push(n); return '([\\s\\S]*?)'; });
    return { re: new RegExp('^' + patron + '$'), orden, en };
  });
  _i18nPlantillas.push(
    { re: /^Ejercicio (\d{4})$/, orden: ['0'], en: 'Fiscal year {0}' },
  );
  return _i18nPlantillas;
}
function i18nMeses(s) {
  return s
    .replace(/\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\b/gi,
      m => I18N_MESES[m.toLowerCase()])   /* en inglés los meses van siempre con mayúscula */
    .replace(/\b(ene|abr|ago|dic)\/(\d{2,4})\b/gi, (_, m, a) => I18N_MESES_CORTOS[m.toLowerCase()] + '/' + a);
}
/* Traduce un texto (ya normalizado). Devuelve null si no hay traducción.
   Orden: exacto → plantilla (con las partes variables traducidas a su vez) →
   número adelante ("2 pagos vencidos", "01 · Categoría") → flecha final →
   oración por oración (textos armados pegando dos frases) → meses sueltos. */
function i18nTraducir(t, prof = 0) {
  if (!t) return null;
  if (_i18nCache.has(t)) return _i18nCache.get(t);
  let r = Object.prototype.hasOwnProperty.call(I18N_EN_EXACTO, t) ? I18N_EN_EXACTO[t] : null;
  /* "Texto →": se prueba el texto exacto sin la flecha antes que las plantillas */
  if (r === null) { const m = /^(.+?)\s*→$/.exec(t); if (m && Object.prototype.hasOwnProperty.call(I18N_EN_EXACTO, m[1])) r = I18N_EN_EXACTO[m[1]] + ' →'; }
  if (r === null) {
    for (const p of i18nCompilarPlantillas()) {
      const m = p.re.exec(t);
      if (!m) continue;
      /* una parte variable que abarca otra oración significa que el texto son dos frases pegadas:
         esta plantilla no aplica (se traducen oración por oración más abajo) */
      /* (una inicial con punto, como "Manuel B. Gonnet", no es fin de oración) */
      if (m.slice(1).some(v => /(?<!(?:^|[\s(])[A-ZÁÉÍÓÚÑ])[.!?]\s+[¿¡A-ZÁÉÍÓÚÑ]/.test(v))) continue;
      const val = {};
      p.orden.forEach((n, i) => { val[n] = m[i + 1]; });
      r = p.en.replace(/\{(\d+)\}/g, (_, n) => {
        const v = val[n] ?? '';
        const nucleo = v.trim();
        const sub = prof < 3 && /[A-Za-zÁÉÍÓÚÑáéíóúñ]{2}/.test(nucleo) ? i18nTraducir(nucleo, prof + 1) : null;
        return sub !== null ? v.replace(nucleo, sub) : i18nMeses(v);
      });
      break;
    }
  }
  if (r === null && prof < 3) {
    let m;
    if ((m = /^(\p{Extended_Pictographic}️?\s*)(\S[\s\S]*)$/u.exec(t))) {   /* "🔴 Texto" */
      const resto = i18nTraducir(m[2], prof + 1);
      if (resto !== null) r = m[1] + resto;
    } else if ((m = /^([\d.,]+%?\s*(?:·\s*)?)(\S[\s\S]*)$/.exec(t))) {
      const resto = i18nTraducir(m[2], prof + 1);
      if (resto !== null) r = m[1] + resto;
    } else if ((m = /^([\s\S]+?)\s*(→)$/.exec(t))) {
      const resto = i18nTraducir(m[1], prof + 1);
      if (resto !== null) r = resto + ' ' + m[2];
    }
  }
  /* la misma frase escrita como renglón de una lista: con mayúscula inicial y punto final
     ("Ver si se debitó …." → se traduce "ver si se debitó …" y se le devuelven la mayúscula y el punto) */
  if (r === null && prof < 3) {
    const m = /^([A-ZÁÉÍÓÚÑ])([\s\S]*?)(\.?)$/.exec(t);
    if (m && (m[3] || m[2])) {
      const base = m[1].toLowerCase() + m[2];
      if (base !== t) {
        const x = i18nTraducir(base, prof + 1);
        if (x !== null) r = x.charAt(0).toUpperCase() + x.slice(1) + m[3];
      }
    }
  }
  if (r === null && prof < 2) {
    const partes = t.split(/(?<=[.!?👍])\s+(?=[¿¡A-ZÁÉÍÓÚÑ(✅📊💬🟢🟡🔴])/u);
    if (partes.length > 1) {
      let alguna = false;
      const tr = partes.map(p => { const x = i18nTraducir(p, prof + 1); if (x !== null) alguna = true; return x ?? p; });
      if (alguna) r = tr.join(' ');
    }
  }
  if (r === null && prof < 3) {
    let m;
    /* "Otros teléfonos:" → la etiqueta sin los dos puntos */
    if ((m = /^([\s\S]+?)\s*:$/.exec(t))) { const x = i18nTraducir(m[1], prof + 1); if (x !== null) r = x + ':'; }
    /* fragmento que sigue a una negrita: ": Datos del monotributo, Cuenta corriente." */
    else if ((m = /^([:,;·]\s*)(\S[\s\S]*)$/.exec(t))) { const x = i18nTraducir(m[2], prof + 1); if (x !== null) r = m[1] + x; }
  }
  /* listas: "a; b; c" (alcanza con traducir alguna) o "A, B, C." (solo si se traducen todas: una coma suelta es demasiado común) */
  if (r === null && prof < 3 && /;\s/.test(t)) {
    const partes = t.split(/;\s+/); let alguna = false;
    const tr = partes.map(p => { const x = i18nTraducir(p, prof + 1); if (x !== null) alguna = true; return x ?? p; });
    if (alguna) r = tr.join('; ');
  }
  if (r === null && prof < 3 && /,\s/.test(t)) {
    const m = /^([\s\S]+?)(\.?)$/.exec(t), partes = m[1].split(/,\s+/);
    const tr = partes.map(p => i18nTraducir(p, prof + 1));
    if (partes.length > 1 && tr.every(x => x !== null)) r = tr.join(', ') + m[2];
  }
  if (r === null && /^(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)\/\d{2,4}$/i.test(t)) r = i18nMeses(t);
  /* rangos de meses ("enero 2026 a diciembre 2026", "julio a diciembre de 2026"): solo si ambos extremos son meses */
  if (r === null && /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)( \d{4})? a (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)( de)? \d{4}$/i.test(t)) r = i18nMeses(t.replace(' a ', ' to ').replace(' de ', ' '));
  if (r === null && /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)( de)? \d{4}$/i.test(t)) r = i18nMeses(t.replace(' de ', ' '));
  if (prof === 0 || r !== null) _i18nCache.set(t, r);   /* un null por límite de profundidad no se guarda */
  return r;
}
function i18nExcluido(el, esAtributo) {
  return !el || el.closest(esAtributo ? '[data-no-traducir], [contenteditable="true"]'
                                     : 'script, style, textarea, [data-no-traducir], [contenteditable="true"]');
}
function i18nNodoTexto(nodo) {
  if (i18nExcluido(nodo.parentElement)) return;
  const actual = nodo.nodeValue;
  let original = _i18nOriginalTexto.get(nodo);
  /* si la app cambió el texto desde la última traducción, ese es el nuevo original */
  if (original === undefined || (actual !== original && actual !== nodo.__i18nEn)) {
    original = actual;
    _i18nOriginalTexto.set(nodo, original);
  }
  let deseado = original;
  if (idiomaActual === 'en' && /[A-Za-zÁÉÍÓÚÑáéíóúñ]{2}/.test(original)) {
    const norm = original.replace(/\s+/g, ' ').trim();
    const tr = i18nTraducir(norm);
    if (tr !== null) {
      const ini = original.match(/^\s*/)[0], fin = original.match(/\s*$/)[0];
      deseado = ini + tr + fin;
    }
  }
  nodo.__i18nEn = deseado;
  if (nodo.nodeValue !== deseado) nodo.nodeValue = deseado;
}
function i18nAtributos(el) {
  if (i18nExcluido(el, true)) return;
  let orig = _i18nOriginalAttr.get(el);
  for (const a of I18N_ATRIBUTOS) {
    if (!el.hasAttribute(a)) continue;
    const actual = el.getAttribute(a);
    if (!orig) { orig = {}; _i18nOriginalAttr.set(el, orig); }
    if (orig[a] === undefined || (actual !== orig[a] && actual !== (el.__i18nAttrEn || {})[a])) orig[a] = actual;
    let deseado = orig[a];
    if (idiomaActual === 'en') {
      const tr = i18nTraducir(orig[a].replace(/\s+/g, ' ').trim());
      if (tr !== null) deseado = tr;
    }
    (el.__i18nAttrEn = el.__i18nAttrEn || {})[a] = deseado;
    if (actual !== deseado) el.setAttribute(a, deseado);
  }
}
function i18nAplicar(raiz) {
  if (!raiz) return;
  if (raiz.nodeType === Node.TEXT_NODE) { i18nNodoTexto(raiz); return; }
  if (raiz.nodeType !== Node.ELEMENT_NODE && raiz.nodeType !== Node.DOCUMENT_NODE) return;
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) i18nNodoTexto(n);
  if (raiz.nodeType === Node.ELEMENT_NODE) i18nAtributos(raiz);
  raiz.querySelectorAll?.('[placeholder],[title],[aria-label]').forEach(i18nAtributos);
}
const _i18nObserver = new MutationObserver(muts => {
  for (const m of muts) {
    if (m.type === 'childList') m.addedNodes.forEach(i18nAplicar);
    else if (m.type === 'characterData') i18nNodoTexto(m.target);
    else if (m.type === 'attributes') i18nAtributos(m.target);
  }
});
function aplicarIdioma() {
  document.documentElement.lang = idiomaActual;
  _i18nObserver.disconnect();
  /* En castellano (el idioma de la app) no hay nada que traducir: al abrir no se recorre la página entera
     (en un celular eran ~0,3 s) ni se vigila cada cambio. Solo se recorre si antes estuvo en inglés, para volverla. */
  if (idiomaActual !== 'en' && !document.__i18nTocada) { aplicarIdiomaMenu(); return; }
  document.__i18nTocada = true;
  i18nAplicar(document.body);
  const tituloEs = document.__i18nTitulo || (document.__i18nTitulo = document.title);
  document.title = idiomaActual === 'en' ? (i18nTraducir(tituloEs) || tituloEs) : tituloEs;
  aplicarIdiomaMenu();
  if (idiomaActual === 'en') _i18nObserver.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: I18N_ATRIBUTOS });
}
function aplicarIdiomaMenu() {
  document.getElementById('idioma-actual').textContent = idiomaActual.toUpperCase();
  document.querySelectorAll('#idioma-menu [data-idioma]').forEach(b => {
    const on = b.dataset.idioma === idiomaActual;
    b.classList.toggle('activo', on);
    b.setAttribute('aria-checked', String(on));
  });
}
function toggleMenuIdioma(event) {
  event?.stopPropagation();
  const menu = document.getElementById('idioma-menu');
  const abrir = !menu.classList.contains('abierto');
  menu.classList.toggle('abierto', abrir);
  document.getElementById('idioma-btn').setAttribute('aria-expanded', String(abrir));
}
function cerrarMenuIdioma() {
  document.getElementById('idioma-menu')?.classList.remove('abierto');
  document.getElementById('idioma-btn')?.setAttribute('aria-expanded', 'false');
}
function elegirIdioma(idioma) {
  idiomaActual = idioma === 'en' ? 'en' : 'es';
  try { localStorage.setItem(IDIOMA_KEY, idiomaActual); } catch (e) {}
  cerrarMenuIdioma();
  aplicarIdioma();
}
document.addEventListener('click', e => { if (!e.target.closest('.idioma-wrap')) cerrarMenuIdioma(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenuIdioma(); });
aplicarIdioma();

/* ═══ APERTURA FLUIDA ═══
   Al abrir, el navegador primero arma la app entera (detrás de la bienvenida) y eso lo congela un rato.
   Si la bienvenida ya estaba animándose, se perdía la entrada y aparecía de golpe. Ahora:
   1) lo de atrás queda "dormido" (content-visibility: hidden: no se arma ni se dibuja) mientras se ve la bienvenida;
   2) la entrada de la bienvenida arranca recién cuando la pantalla ya está lista (dos cuadros después de terminar
      el script), así se ve completa y pareja;
   3) cuando la bienvenida terminó de entrar (o al tocar Ingresar), se despierta lo de atrás, con la pantalla quieta. */
(function () {
  const raiz = document.documentElement;
  const splash = document.getElementById('pantalla-bienvenida');
  if (!splash || splash.style.display === 'none' || _menosMovimiento()) { raiz.classList.remove('arrancando', 'atras-dormido'); return; }
  let despierta = false;
  const despertar = () => {
    if (despierta) return; despierta = true; raiz.classList.remove('atras-dormido');
    requestAnimationFrame(() => { try { moverIndicadorFiltro(false); posicionarIndicadorTabs(false); } catch (e) {} });   /* lo que no se midió mientras dormía */
  };
  /* La entrada espera también a las letras de la app y al logo (hasta 0,7 s como mucho). Si arrancaba antes,
     los textos aparecían con la letra del sistema y a mitad de la entrada cambiaban a la de la app:
     saltaban de tamaño y la apertura "pestañeaba" (se notaba sobre todo en el celular). */
  const recursos = () => {
    const esperas = [];
    try { if (document.fonts?.load) esperas.push(document.fonts.load('700 1em Outfit'), document.fonts.load('400 1em Inter'), document.fonts.load('600 1em Inter')); } catch (e) {}
    const logo = document.getElementById('logo-bienvenida');
    if (logo?.decode) esperas.push(logo.decode());
    /* iPhone con la app en el inicio: al abrir, la pantalla arranca más corta y después se estira a pantalla
       completa. La entrada espera a que termine de estirarse, así aparece directo en su lugar (sin verse cortada). */
    /* (el alto final se recuerda de la vez anterior: si en ese iPhone nunca llega al alto de la pantalla, no se
       espera de más en cada apertura) */
    let altoFinal = 0;
    try { altoFinal = Number(localStorage.getItem('monocontrol_alto_app')) || 0; } catch (e) {}
    const meta = Math.min(altoFinal || screen.height, screen.height) - 4;
    if (navigator.standalone && screen.height && innerHeight < meta) {
      esperas.push(new Promise((r) => {
        const ver = () => { if (innerHeight >= meta) { removeEventListener('resize', ver); r(); } };
        addEventListener('resize', ver);
        setTimeout(() => { removeEventListener('resize', ver); r(); }, 1200);
      }));
    }
    if (navigator.standalone) setTimeout(() => { try { localStorage.setItem('monocontrol_alto_app', String(innerHeight)); } catch (e) {} }, 2500);
    return Promise.race([Promise.allSettled(esperas), new Promise(r => setTimeout(r, navigator.standalone ? 1300 : 700))]);
  };
  requestAnimationFrame(() => requestAnimationFrame(() => recursos().then(() => requestAnimationFrame(() => {
    fijarBienvenidaCelu();   /* con la letra y los textos definitivos, todavía invisible */
    raiz.classList.remove('arrancando');
    /* el último que se ve (en el celu los números de abajo van ocultos y nunca avisaban: se esperaba 1,6 s de más) */
    const ultimo = [...splash.querySelectorAll('.bienvenida-contenido > *')].reverse().find(el => getComputedStyle(el).display !== 'none');
    if (ultimo) ultimo.addEventListener('animationend', () => setTimeout(despertar, 60), { once: true });
    setTimeout(despertar, 1600);   /* por si la animación no avisa (ventana oculta, etc.) */
  }))));
})();

/* ═══ TAPA AL SALIR (celular) ═══
   El iPhone (y algunos Android) guardan una foto de la app al salir y la muestran al volver a abrirla, antes de
   recargarla. Si la foto era la lista de clientes, al abrir se veía esa pantalla y de golpe la bienvenida:
   un pestañeo. Al salir se tapa todo con el fondo de la bienvenida: la foto es ese fondo y la apertura queda
   fondo → bienvenida entrando despacio. Si al volver la app sigue viva (no se recargó), la tapa se desvanece. */
(function () {
  if (!window.matchMedia || !matchMedia('(max-width: 760px)').matches) return;
  const tapa = document.createElement('div');
  tapa.id = 'tapa-salida'; tapa.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tapa);
  let timer = 0, salio = 0;
  const poner = () => { clearTimeout(timer); if (!salio) salio = Date.now(); tapa.classList.remove('saliendo'); tapa.classList.add('on'); };
  const sacar = () => {
    if (!tapa.classList.contains('on')) return;
    const afuera = salio ? Date.now() - salio : 0; salio = 0;
    const splash = document.getElementById('pantalla-bienvenida');
    /* Volvió después de un rato (3 min o más): se abre como el programa en la PC, con la bienvenida entrando.
       Al tocar Ingresar sigue donde estaba. La bienvenida tiene el mismo fondo que la tapa: no se nota el cambio. */
    if (afuera >= 3 * 60 * 1000 && splash && splash.style.display === 'none' && !_menosMovimiento()) {
      try { renderBienvenidaKPIs(); } catch (e) {}
      splash.classList.remove('oculta');
      splash.style.display = '';   /* al volver a mostrarse, su animación de entrada arranca de nuevo */
      requestAnimationFrame(() => { tapa.classList.remove('on', 'saliendo'); });
      return;
    }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      tapa.classList.add('saliendo'); tapa.classList.remove('on');
      timer = setTimeout(() => tapa.classList.remove('saliendo'), 500);
    }));
  };
  document.addEventListener('visibilitychange', () => { document.visibilityState === 'hidden' ? poner() : sacar(); });
  addEventListener('pagehide', poner);
  addEventListener('pageshow', sacar);
})();

/* Al volver a mostrar la ventana escondida (programa que quedó junto al reloj): la pantalla entra con un
   fundido corto en vez de aparecer de golpe. Lo llama main.js antes de mostrar la ventana. Usa una animación
   aparte (no toca clases), así no reinicia las animaciones propias de cada sección. */
window.__alVolverAMostrar = function () {
  if (_menosMovimiento()) return;
  const splash = document.getElementById('pantalla-bienvenida');
  const el = splash && splash.style.display !== 'none' ? splash.querySelector('.bienvenida-contenido') : document.querySelector('.vista.activa');
  if (el && el.animate) el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards', delay: 40 });
};
