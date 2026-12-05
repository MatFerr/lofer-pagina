const IMGS = {
  filtro: "/assets/filtro-aceite.svg",
  freno: "/assets/pastillas-freno.svg",
  amortiguador: "/assets/amortiguador.svg",
  turbo: "/assets/turbo.svg",
  bomba: "/assets/bomba-agua.svg",
  embrague: "/assets/embrague.svg",
  optica: "/assets/optica.svg",
  bateria: "/assets/bateria.svg",
  levas: "/assets/arbol-levas.svg",
  ciguenal: "/assets/ciguenal.svg",
  valvulas: "/assets/valvulas.svg",
  inyector: "/assets/inyector.svg",
  radiador: "/assets/radiador.svg",
  compresor: "/assets/compresor-aire.svg",
  rodamiento: "/assets/rodamiento.svg",
  correa: "/assets/correa.svg",
  resorte: "/assets/resorte.svg",
  direccion: "/assets/direccion.svg",
  diferencial: "/assets/diferencial.svg",
  lubricante: "/assets/lubricante.svg"
};

const norm = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function pickImage(name) {
  const n = norm(name);
  if (n.indexOf("filtro") !== -1) return IMGS.filtro;
  if (/pastilla|freno|disco|campana|mordaza/.test(n)) return IMGS.freno;
  if (/arbol de leva|arbol leva|levas/.test(n)) return IMGS.levas;
  if (/ciguenal/.test(n)) return IMGS.ciguenal;
  if (/inyector|inyeccion/.test(n)) return IMGS.inyector;
  if (/valvula/.test(n)) return IMGS.valvulas;
  if (n.indexOf("turbo") !== -1) return IMGS.turbo;
  if (n.indexOf("embrague") !== -1) return IMGS.embrague;
  if (/amortiguador|suspension|buje|rotula|bolsa/.test(n)) return IMGS.amortiguador;
  if (/radiador|intercooler|enfriador/.test(n)) return IMGS.radiador;
  if (/compresor/.test(n)) return IMGS.compresor;
  if (/rodamiento|ruleman|crapodina|bearing/.test(n)) return IMGS.rodamiento;
  if (/correa|tensor/.test(n)) return IMGS.correa;
  if (/resorte|elastico|ballesta/.test(n)) return IMGS.resorte;
  if (/direccion|terminal|brazo/.test(n)) return IMGS.direccion;
  if (/diferencial|corona|pinon|cardan/.test(n)) return IMGS.diferencial;
  if (n.indexOf("bomba") !== -1) return IMGS.bomba;
  if (/optica|faro|lampara/.test(n)) return IMGS.optica;
  if (n.indexOf("bateria") !== -1) return IMGS.bateria;
  if (/aceite|lubricante|grasa|aditivo/.test(n)) return IMGS.lubricante;
  return IMGS.filtro;
}

const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const HEAD = '<div class="topbar"><div class="wrap topbar-inner"><span>Envíos a todo el país</span><span class="dot">·</span><span>Lun a Vie 8:30–18:00 · Sáb 9:00–13:00</span><span class="dot">·</span><a href="tel:+541155555555">(011) 5555-5555</a></div></div>'
  + '<header class="header" id="header"><div class="wrap header-inner">'
  + '<a class="logo" href="/" aria-label="Lofer Repuestos, inicio"><svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="#ffd400"/><path d="M7 9h4v11h7v3H7z" fill="#000000"/><circle cx="23" cy="21" r="3.2" fill="#000000"/></svg><span class="logo-text">LOFER<small>REPUESTOS</small></span></a>'
  + '<nav class="nav" id="nav"><a href="/#repuestos">Repuestos</a><a href="/catalogo">Catálogo</a><a href="/#marcas">Marcas</a><a href="/#nosotros">Nosotros</a><a href="/#contacto">Contacto</a><a class="btn btn-primary nav-cta" href="https://wa.me/5491155555555?text=Hola%2C%20quiero%20cotizar%20un%20repuesto" target="_blank" rel="noopener">Cotizar por WhatsApp</a></nav>'
  + '</div></header>';

const FOOT = '<footer class="footer"><div class="wrap footer-inner"><div class="footer-brand"><span class="logo-text">LOFER<small>REPUESTOS</small></span><p>Repuestos para camiones y transporte pesado. Buenos Aires, Argentina.</p></div>'
  + '<nav class="footer-nav"><a href="/#repuestos">Repuestos</a><a href="/catalogo">Catálogo</a><a href="/#marcas">Marcas</a><a href="/#nosotros">Nosotros</a><a href="/#contacto">Contacto</a></nav></div>'
  + '<div class="wrap footer-bottom"><span>© <span id="year">2026</span> Lofer Repuestos. Todos los derechos reservados.</span></div></footer>';

function shell(title, description, crumb, body) {
  return '<!DOCTYPE html>\n<html lang="es-AR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n'
    + '<title>' + esc(title) + '</title>\n'
    + '<meta name="description" content="' + esc(description) + '">\n'
    + '<meta name="theme-color" content="#000000"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"></head>\n'
    + '<body>\n' + HEAD + '\n'
    + '<main class="pd-main"><div class="wrap">\n'
    + '<nav class="breadcrumb" aria-label="Ruta de navegación"><a href="/">Inicio</a><span class="sep">/</span><a href="/catalogo">Catálogo</a><span class="sep">/</span><span>' + esc(crumb) + '</span></nav>\n'
    + body + '\n</div></main>\n' + FOOT + '\n</body></html>';
}

function notFoundPage() {
  const body = '<div class="pd-notfound"><p class="eyebrow">Código no encontrado</p><h1>No encontramos ese producto</h1>'
    + '<p class="section-sub">El código que buscás no está en el catálogo publicado. Puede que haya cambiado o que lo tengamos en stock sin publicar.</p>'
    + '<div class="hero-actions"><a class="btn btn-primary btn-lg" href="/catalogo">Ver el catálogo</a>'
    + '<a class="btn btn-ghost btn-lg" href="https://wa.me/5491155555555?text=Hola%2C%20busco%20un%20repuesto" target="_blank" rel="noopener">Consultanos por WhatsApp</a></div></div>';
  return shell("Producto no encontrado | Lofer Repuestos", "El código buscado no está en el catálogo de Lofer Repuestos.", "Producto", body);
}

async function renderProducto(env, code) {
  const c = String(code || "").trim();
  if (!c) return { html: notFoundPage(), status: 404 };

  let row = null;
  try {
    row = await env.DB.prepare("SELECT code, name FROM products WHERE code = ?1").bind(c).first();
  } catch (e) {
    row = null;
  }
  if (!row) return { html: notFoundPage(), status: 404 };

  const name = row.name || "";
  const img = pickImage(name);
  const wa = "https://wa.me/5491155555555?text=" + encodeURIComponent("Hola, quiero consultar por el repuesto " + row.code + " (" + name + ").");

  const body = '<div class="pd-grid">'
    + '<div class="pd-media"><img src="' + img + '" alt="' + esc(name) + '" width="800" height="600"></div>'
    + '<div class="pd-info">'
    + '<span class="product-code">' + esc(row.code) + '</span>'
    + '<h1>' + esc(name) + '</h1>'
    + '<div class="pd-actions"><a class="btn btn-primary btn-lg" href="' + wa + '" target="_blank" rel="noopener">Consultar por WhatsApp</a>'
    + '<a class="btn btn-ghost btn-lg" href="/catalogo">Volver al catálogo</a></div>'
    + '<ul class="pd-trust"><li>Garantía escrita</li><li>Factura A / B</li><li>Envío a todo el país</li></ul>'
    + '</div></div>';

  return {
    html: shell(name + " | Lofer Repuestos", name + " — repuesto para camión. Consultá disponibilidad por WhatsApp.", name, body),
    status: 200,
  };
}

const PAGE_SIZE = 24;
const MAX_PAGE = 100;
const BRANDS = [
  ["all", "Todas"],
  ["mercedes-benz", "Mercedes-Benz"],
  ["scania", "Scania"],
  ["volvo", "Volvo"],
  ["iveco", "Iveco"],
  ["man", "MAN"],
  ["daf", "DAF"],
  ["volkswagen", "Volkswagen"],
  ["universal", "Universales"]
];

function qs(obj) {
  const parts = [];
  for (const k in obj) {
    const v = obj[k];
    if (v === null || v === undefined || v === "") continue;
    parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(v));
  }
  return parts.length ? "?" + parts.join("&") : "";
}

function cardHtml(row) {
  const code = esc(row.code);
  const name = esc(row.name);
  const img = pickImage(row.name);
  const href = "/producto?codigo=" + encodeURIComponent(row.code);
  return '<article class="product">'
    + '<a class="product-media" href="' + href + '" aria-label="Ver ficha de ' + name + '">'
    + '<img src="' + img + '" alt="' + name + '" width="800" height="600" loading="lazy"></a>'
    + '<div class="product-body"><span class="product-code">' + code + '</span>'
    + '<h3><a href="' + href + '">' + name + '</a></h3>'
    + '<a class="product-more" href="' + href + '">Ver ficha completa →</a></div></article>';
}

async function renderCatalogo(env, url) {
  const brand = url.searchParams.get("marca") || "all";
  const q = (url.searchParams.get("q") || "").trim();
  let page = parseInt(url.searchParams.get("page") || "1", 10);
  if (!isFinite(page) || page < 1) page = 1;
  if (page > MAX_PAGE) page = MAX_PAGE;
  const offset = (page - 1) * PAGE_SIZE;

  let rows = [];
  try {
    if (q.length >= 3) {
      const match = '"' + q.replace(/"/g, "") + '"';
      const st = env.DB.prepare(
        "SELECT p.code, p.name FROM products_fts JOIN products p ON p.rowid = products_fts.rowid "
        + "WHERE products_fts MATCH ?1 AND (?2 = 'all' OR p.brand = ?2) "
        + "ORDER BY p.code LIMIT ?3 OFFSET ?4"
      ).bind(match, brand, PAGE_SIZE + 1, offset);
      rows = (await st.all()).results || [];
    } else if (q.length > 0) {
      const st = env.DB.prepare(
        "SELECT code, name FROM products WHERE code LIKE ?1 || '%' AND (?2 = 'all' OR brand = ?2) "
        + "ORDER BY code LIMIT ?3 OFFSET ?4"
      ).bind(q.toUpperCase(), brand, PAGE_SIZE + 1, offset);
      rows = (await st.all()).results || [];
    } else {
      const st = env.DB.prepare(
        "SELECT code, name FROM products WHERE (?1 = 'all' OR brand = ?1) "
        + "ORDER BY code LIMIT ?2 OFFSET ?3"
      ).bind(brand, PAGE_SIZE + 1, offset);
      rows = (await st.all()).results || [];
    }
  } catch (e) {
    rows = [];
  }

  const hasNext = rows.length > PAGE_SIZE;
  const list = rows.slice(0, PAGE_SIZE);

  let chips = '<div class="filter-group"><span class="filter-label">Marca</span><div class="chips" role="group" aria-label="Filtrar por marca">';
  for (let i = 0; i < BRANDS.length; i++) {
    const val = BRANDS[i][0];
    const active = val === brand;
    const href = "/catalogo" + qs({ marca: val === "all" ? "" : val, q: q });
    chips += '<a class="chip' + (active ? " is-active" : "") + '" href="' + href + '">' + esc(BRANDS[i][1]) + "</a>";
  }
  chips += "</div></div>";

  const hiddenBrand = brand === "all" ? "" : '<input type="hidden" name="marca" value="' + esc(brand) + '">';
  const searchForm = '<form class="search-box" method="get" action="/catalogo" role="search">'
    + '<svg class="search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m16.5 16.5 4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    + '<input type="search" name="q" class="search-input" value="' + esc(q) + '" placeholder="Buscar por código o nombre (ej. bomba agua OM364)" aria-label="Buscar producto por código o nombre">'
    + hiddenBrand
    + '<button type="submit" class="btn btn-sm btn-primary">Buscar</button>'
    + "</form>";

  const base = { marca: brand === "all" ? "" : brand, q: q };
  const prevHref = "/catalogo" + qs({ marca: base.marca, q: base.q, page: page - 1 });
  const nextHref = "/catalogo" + qs({ marca: base.marca, q: base.q, page: page + 1 });

  let pager = '<div class="filter-status"><span>Página ' + page + (q ? ' · resultados para "' + esc(q) + '"' : "") + "</span>"
    + '<span class="pager">';
  if (page > 1) pager += '<a class="chip" href="' + prevHref + '">← Anterior</a>';
  if (hasNext) pager += '<a class="chip" href="' + nextHref + '">Siguiente →</a>';
  pager += "</span></div>";

  let grid;
  if (list.length === 0) {
    grid = '<div class="catalog-empty"><p>No encontramos productos con ese criterio.</p>'
      + '<a class="btn btn-ghost" href="https://wa.me/5491155555555?text=Hola%2C%20busco%20un%20repuesto" target="_blank" rel="noopener">Consultanos por WhatsApp</a></div>';
  } else {
    grid = '<div class="grid grid-4">' + list.map(cardHtml).join("") + "</div>";
  }

  const body = '<header class="section-head" style="margin-bottom:28px"><p class="eyebrow">Catálogo</p>'
    + "<h2>Repuestos disponibles</h2>"
    + '<p class="section-sub">Buscá por código o por nombre. Podés combinar la búsqueda con el filtro por marca.</p></header>'
    + '<div class="filters">' + searchForm + chips + pager + "</div>"
    + grid
    + '<p class="catalog-note">Consultá disponibilidad y precio por WhatsApp antes de comprar.</p>';

  return shell("Catálogo de repuestos | Lofer Repuestos", "Catálogo de repuestos para camiones. Buscá por código o nombre y filtrá por marca.", "Catálogo", body);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/catalogo" || path === "/catalogo/") {
      const html = await renderCatalogo(env, url);
      return new Response(html, {
        headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=60" },
      });
    }

    if (path === "/api/destacados") {
      let rows = [];
      try {
        const st = env.DB.prepare("SELECT code, name FROM products ORDER BY code LIMIT 8");
        rows = (await st.all()).results || [];
      } catch (e) {
        rows = [];
      }
      const data = rows.map((r) => ({ code: r.code, name: r.name, image: pickImage(r.name) }));
      return new Response(JSON.stringify(data), {
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300" },
      });
    }

    if (path === "/producto" || path === "/producto/" || path.startsWith("/producto/")) {
      let code = url.searchParams.get("codigo");
      if (!code && path.startsWith("/producto/")) code = decodeURIComponent(path.slice("/producto/".length));
      const out = await renderProducto(env, code);
      return new Response(out.html, {
        status: out.status,
        headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=60" },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
