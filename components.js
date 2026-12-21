import { brandMarkSvg, icons, topoArtwork } from './icons.js?v=20261209e';
import { navItems, footerLinks, WHATSAPP_DISPLAY, WHATSAPP_URL, CONTACT_EMAIL } from './data.js?v=20261209e';

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const BASE_PATH =
  window.location.hostname.endsWith('github.io') &&
  window.location.pathname.startsWith('/geoarqcol')
    ? '/geoarqcol'
    : '';

export function assetUrl(path) {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  if (window.location.protocol === 'file:') {
    return path.startsWith('/') ? `.${path}` : path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export function routeHref(path) {
  if (window.location.protocol === 'file:') {
    return `#${path}`;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export function whatsappHref(message = '') {
  if (!message) return WHATSAPP_URL;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

function isNavActive(currentPath, itemPath) {
  if (itemPath === '/') return currentPath === '/';
  if (itemPath === '/servicios') {
    return (
      currentPath === '/servicios' ||
      currentPath.startsWith('/experiencias') ||
      currentPath === '/instituciones'
    );
  }
  if (itemPath === '/catalogo') {
    return currentPath === '/catalogo' || currentPath === '/fosiles';
  }
  if (itemPath === '/informacion') {
    return currentPath === '/informacion' || currentPath.startsWith('/ciencia');
  }
  return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
}

export function renderHeader(currentPath, mobileMenuOpen, lang = 'es') {
  const navLabelsEn = {
    '/': 'Home',
    '/expediciones': 'Field Routes',
    '/servicios': 'Methodology',
    '/destinos': 'Basins',
    '/catalogo': 'Catalog',
    '/blog': 'Journal',
    '/informacion': 'Resources',
    '/nosotros': 'Team',
    '/contacto': 'Contact',
  };
  const navLinksHtml = navItems
    .map((item) => {
      const active = isNavActive(currentPath, item.path);
      const label = lang === 'en' && navLabelsEn[item.path] ? navLabelsEn[item.path] : item.label;
      return `<a href="${routeHref(item.path)}" class="nav-link" data-nav-link ${
        active ? 'data-status="active" aria-current="page"' : ''
      }>${escapeHtml(label)}</a>`;
    })
    .join('');

  const mobileLinksHtml = [
    ...navItems,
    { label: lang === 'en' ? 'Contact' : 'Contacto', path: '/contacto' },
  ]
    .map((item) => {
      const active =
        item.path === '/contacto'
          ? currentPath === '/contacto'
          : isNavActive(currentPath, item.path);
      const label = lang === 'en' && navLabelsEn[item.path] ? navLabelsEn[item.path] : item.label;
      return `<a href="${routeHref(item.path)}" class="nav-link" data-nav-link ${
        active ? 'data-status="active" aria-current="page"' : ''
      }>${escapeHtml(label)}</a>`;
    })
    .join('');

  return `
    <a href="#main-content" class="skip-link">Saltar al contenido principal</a>
    <header class="site-header">
      <div class="container-shell header-inner">
        <a href="${routeHref('/')}" class="brand" data-nav-link>
          ${brandMarkSvg}
          <div>
            <div class="brand-name">GEOARQCOL</div>
            <div class="brand-tagline">ESTRATIGRAFÍA &amp; PATRIMONIO</div>
          </div>
        </a>

        <nav class="desktop-nav" aria-label="Navegación principal">
          ${navLinksHtml}
        </nav>

        <button
          type="button"
          class="lang-toggle"
          id="lang-toggle-btn"
          aria-label="${lang === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma a inglés'}"
        >
          ${lang === 'en' ? 'ES / <strong>EN</strong>' : '<strong>ES</strong> / EN'}
        </button>

        <a
          href="${whatsappHref('Hola GEOARQCOL, solicito información técnica sobre prospección geoarqueológica o expediciones.')}"
          target="_blank"
          rel="noreferrer"
          class="btn btn-outline header-contact"
        >
          ${icons.whatsapp()} WhatsApp
        </a>

        <button
          type="button"
          class="mobile-menu-button"
          id="mobile-menu-toggle"
          aria-expanded="${mobileMenuOpen ? 'true' : 'false'}"
          aria-label="${mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}"
        >
          ${mobileMenuOpen ? icons.x() : icons.menu()}
        </button>
      </div>
      ${
        mobileMenuOpen
          ? `<nav class="mobile-nav" aria-label="Navegación móvil">
              ${mobileLinksHtml}
              <a
                href="${whatsappHref('Hola GEOARQCOL, solicito información técnica sobre prospección geoarqueológica.')}"
                target="_blank"
                rel="noreferrer"
                class="btn btn-primary"
                style="margin-top: 8px;"
              >
                ${icons.whatsapp()} Contactar por WhatsApp
              </a>
            </nav>`
          : ''
      }
    </header>
  `;
}

export function renderFooter() {
  const renderCol = (title, items) => `
    <div class="footer-col">
      <h3>${escapeHtml(title)}</h3>
      <ul>
        ${items
          .map(
            (i) =>
              `<li><a href="${routeHref(i.path)}" data-nav-link>${escapeHtml(i.label)}</a></li>`
          )
          .join('')}
      </ul>
    </div>
  `;

  return `
    <footer class="site-footer">
      <div class="container-shell footer-grid">
        <div class="footer-brand">
          <div class="brand">
            ${brandMarkSvg}
            <div>
              <div class="brand-name">GEOARQCOL</div>
              <div class="brand-tagline">ESTRATIGRAFÍA &amp; PATRIMONIO</div>
            </div>
          </div>
          <p class="footer-desc">
            Plataforma educativa y de divulgación geoarqueológica en Colombia. Enseñamos cómo la
            estratigrafía, la geofísica no invasiva y la petrología ayudan a comprender y proteger el patrimonio.
          </p>
          <div class="footer-meta">
            <span>${icons.mapPin(15)} Armenia, Quindío</span>
            <span>${icons.whatsapp(15)} ${escapeHtml(WHATSAPP_DISPLAY)}</span>
            <span>${icons.database(15)} ${escapeHtml(CONTACT_EMAIL)}</span>
          </div>
        </div>
        ${renderCol('Exploración', footerLinks.exploracion)}
        ${renderCol('Servicios Técnicos', footerLinks.servicios)}
        ${renderCol('Ciencia y Gobernanza', footerLinks.ciencia)}
      </div>
      <div class="container-shell footer-bottom">
        <span>© ${new Date().getFullYear()} GEOARQCOL · Geociencia aplicada al patrimonio arqueológico colombiano.</span>
        <span>Referencia geodésica: MAGNA-SIRGAS / CTM12</span>
      </div>
    </footer>
  `;
}

export function renderPageBanner({ eyebrow, title, description, image }) {
  return `
    <section class="page-banner">
      ${image ? `<img src="${assetUrl(image)}" alt="" class="page-banner-bg" />` : ''}
      <div class="page-banner-overlay"></div>
      <div class="container-shell page-banner-inner">
        ${eyebrow ? `<div class="eyebrow">${escapeHtml(eyebrow)}</div>` : ''}
        <h1>${escapeHtml(title)}</h1>
        ${description ? `<p>${escapeHtml(description)}</p>` : ''}
      </div>
    </section>
  `;
}

export function renderAudienceBar(audienceMode) {
  return `
    <div class="audience-bar">
      <div class="audience-bar-copy">
        <span class="mono-badge">MODO DE LECTURA</span>
        <span>Adapta la densidad terminológica según tu perfil:</span>
      </div>
      <div class="audience-toggle" role="group" aria-label="Selector de nivel técnico">
        <button
          type="button"
          class="audience-btn ${audienceMode === 'explorer' ? 'is-active' : ''}"
          aria-pressed="${audienceMode === 'explorer' ? 'true' : 'false'}"
          data-audience-mode="explorer"
        >
          Explorador / Divulgación
        </button>
        <button
          type="button"
          class="audience-btn ${audienceMode === 'scientific' ? 'is-active' : ''}"
          aria-pressed="${audienceMode === 'scientific' ? 'true' : 'false'}"
          data-audience-mode="scientific"
        >
          Técnico / Geocientífico
        </button>
      </div>
    </div>
  `;
}

export function renderExpeditionCard(exp, audienceMode = 'explorer') {
  const summary =
    audienceMode === 'scientific' ? exp.scientificSummary : exp.explorerSummary;
  return `
    <article class="card exp-card">
      <a href="${routeHref(`/expediciones/${exp.slug}`)}" class="card-media" data-nav-link>
        <img src="${assetUrl(exp.image)}" alt="${escapeHtml(exp.title)}" loading="lazy" />
        <span class="card-chip">${escapeHtml(exp.duration)}</span>
      </a>
      ${exp.imageCredit ? `<div class="card-credit">${escapeHtml(exp.imageCredit)}</div>` : ''}
      <div class="card-body">
        <div class="card-meta">
          <span>${icons.mapPin(14)} ${escapeHtml(exp.region)}</span>
        </div>
        <h3>
          <a href="${routeHref(`/expediciones/${exp.slug}`)}" data-nav-link>${escapeHtml(exp.title)}</a>
        </h3>
        <div class="strat-pill">${icons.layers(13)} ${escapeHtml(exp.stratigraphicUnit)}</div>
        <p>${escapeHtml(summary)}</p>
        <div class="card-footer">
          <span class="muted-small">${escapeHtml(exp.groupSize)}</span>
          <a href="${routeHref(`/expediciones/${exp.slug}`)}" class="text-link" data-nav-link>
            Ver ficha técnica ${icons.arrowRight(15)}
          </a>
        </div>
      </div>
    </article>
  `;
}

export function renderDestinationCard(dest) {
  return `
    <article class="card dest-card">
      <a href="${routeHref(`/destinos/${dest.slug}`)}" class="card-media" data-nav-link>
        <img src="${assetUrl(dest.image)}" alt="${escapeHtml(dest.name)}" loading="lazy" />
        <span class="card-chip">${escapeHtml(dest.region)}</span>
      </a>
      ${dest.imageCredit ? `<div class="card-credit">${escapeHtml(dest.imageCredit)}</div>` : ''}
      <div class="card-body">
        <h3>
          <a href="${routeHref(`/destinos/${dest.slug}`)}" data-nav-link>${escapeHtml(dest.name)}</a>
        </h3>
        <p>${escapeHtml(dest.summary)}</p>
        <div class="card-footer">
          <span class="muted-small">${escapeHtml(dest.sites)}</span>
          <a href="${routeHref(`/destinos/${dest.slug}`)}" class="text-link" data-nav-link>
            Explorar cuenca ${icons.arrowRight(15)}
          </a>
        </div>
      </div>
    </article>
  `;
}

export function renderWhatsAppCta({ title, description, message }) {
  return `
    <section class="cta-band">
      ${topoArtwork}
      <div class="container-shell cta-band-inner">
        <div>
          <div class="eyebrow">Apropiación Social y Academia</div>
          <h2>${escapeHtml(title)}</h2>
          <p>${escapeHtml(description)}</p>
        </div>
        <div class="cta-actions">
          <a
            href="${whatsappHref(message)}"
            target="_blank"
            rel="noreferrer"
            class="btn btn-primary btn-lg"
          >
            ${icons.whatsapp()} Escribir al equipo docente
          </a>
          <a href="${routeHref('/contacto')}" class="btn btn-outline-light btn-lg" data-nav-link>
            Formulario académico
          </a>
        </div>
      </div>
    </section>
  `;
}

export function renderContactForm(prefillSubject = '') {
  return `
    <form id="geo-contact-form" class="contact-form">
      <div class="form-row">
        <label>
          <span>Nombre completo o Institución</span>
          <input type="text" name="name" required placeholder="Ej. Ing. Laura Gómez · Proyecto Vial" />
        </label>
        <label>
          <span>Correo electrónico</span>
          <input type="email" name="email" required placeholder="nombre@organizacion.co" />
        </label>
      </div>
      <div class="form-row">
        <label>
          <span>Tipo de interés educativo</span>
          <select name="service">
            <option value="Charla o taller universitario / escolar">Charla o taller universitario / escolar</option>
            <option value="Salida pedagógica de campo">Salida pedagógica de campo</option>
            <option value="Material didáctico y guías SGC/ICANH">Material didáctico y guías SGC/ICANH</option>
            <option value="Red de vigías del patrimonio">Red de vigías del patrimonio y museos</option>
          </select>
        </label>
        <label>
          <span>Cuenca o Departamento</span>
          <input type="text" name="region" placeholder="Ej. Valle Medio del Magdalena / Guaviare" />
        </label>
      </div>
      <label>
        <span>Alcance técnico o consulta</span>
        <textarea name="message" rows="4" required placeholder="Describe coordenadas aproximadas, objetivo del estudio, escala del proyecto o fechas tentativas...">${escapeHtml(prefillSubject)}</textarea>
      </label>
      <div class="form-actions">
        <button type="submit" class="btn btn-primary btn-lg">
          Enviar solicitud por WhatsApp ${icons.arrowRight(16)}
        </button>
        <span id="contact-form-feedback" class="form-feedback" aria-live="polite"></span>
      </div>
    </form>
  `;
}

export function attachContactFormHandlers() {
  const form = document.getElementById('geo-contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '';
    const email = data.get('email') || '';
    const service = data.get('service') || '';
    const region = data.get('region') || 'Por definir';
    const message = data.get('message') || '';
    const text = `Hola GEOARQCOL, soy ${name} (${email}). Requerimiento: ${service}. Cuenca/Región: ${region}. Detalle: ${message}`;
    const feedback = document.getElementById('contact-form-feedback');
    if (feedback) {
      feedback.textContent = 'Abriendo canal directo de WhatsApp con tu ficha técnica...';
    }
    window.open(whatsappHref(text), '_blank', 'noopener,noreferrer');
  });
}
