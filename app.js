import { icons } from './icons.js?v=20261209e';
import {
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  destinations,
  disciplines,
  stratigraphicHorizons,
  expeditions,
  expeditionCategories,
  wikilocProfile,
  wikilocRoutes,
  experiences,
  experienceFilters,
  conservationValues,
  institutionCards,
  teamMembers,
  fossilsCatalog,
  blogCategories,
  blogPosts,
  blogPipelineQueue,
  scienceResources,
  explorationReviews,
  glossaryTerms,
  educationalQuiz,
} from './data.js?v=20261209e';
import {
  BASE_PATH,
  assetUrl,
  escapeHtml,
  routeHref,
  whatsappHref,
  renderHeader,
  renderFooter,
  renderPageBanner,
  renderAudienceBar,
  renderExpeditionCard,
  renderWhatsAppCta,
  renderDestinationCard,
  renderContactForm,
  attachContactFormHandlers,
} from './components.js?v=20261209e';

if (window.location.search[1] === '/') {
  const decoded = window.location.search
    .slice(1)
    .split('&')
    .map((s) => s.replace(/~and~/g, '&'))
    .join('?');
  const baseDir = window.location.pathname.endsWith('/')
    ? window.location.pathname.slice(0, -1)
    : window.location.pathname;
  window.history.replaceState(null, '', baseDir + decoded + window.location.hash);
}

const state = {
  lang: localStorage.getItem('geoarqcol_lang') || 'es',
  botOpen: false,
  botMessages: [],
  mobileMenuOpen: false,
  audienceMode: 'explorer',
  activeHorizonCode: 'U-01',
  activeExpeditionCategory: 'Todas',
  activeExperienceFilter: 'Todas',
  activeBlogCategory: 'Todas',
  blogSearch: '',
  quizAnswers: {},
  catalogFilters: {
    period: '',
    location: '',
    type: '',
  },
};

function getCurrentRoute() {
  if (window.location.protocol === 'file:') {
    const rawHash = window.location.hash.replace(/^#/, '') || '/';
    const [pathname, search = ''] = rawHash.split('?');
    return { pathname: pathname || '/', search: search ? `?${search}` : '' };
  }
  let pathname = window.location.pathname || '/';
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    pathname = pathname.slice(BASE_PATH.length) || '/';
  }
  return {
    pathname,
    search: window.location.search || '',
  };
}

function syncCatalogFiltersFromUrl(search) {
  const params = new URLSearchParams(search);
  state.catalogFilters.period = params.get('period') || '';
  state.catalogFilters.location = params.get('location') || '';
  state.catalogFilters.type = params.get('type') || '';
}

function updateCatalogQueryParams() {
  const params = new URLSearchParams();
  if (state.catalogFilters.period) params.set('period', state.catalogFilters.period);
  if (state.catalogFilters.location) params.set('location', state.catalogFilters.location);
  if (state.catalogFilters.type) params.set('type', state.catalogFilters.type);
  const query = params.toString();
  const suffix = query ? `?${query}` : '';
  if (window.location.protocol === 'file:') {
    window.history.replaceState(null, '', `#/catalogo${suffix}`);
  } else {
    window.history.replaceState(null, '', `${BASE_PATH}/catalogo${suffix}`);
  }
}

export function navigate(path, scrollTop = true) {
  state.mobileMenuOpen = false;
  if (window.location.protocol === 'file:') {
    window.history.pushState(null, '', `#${path}`);
  } else {
    const target = BASE_PATH && path.startsWith(BASE_PATH) ? path : `${BASE_PATH}${path}`;
    window.history.pushState(null, '', target);
  }
  render(scrollTop, true);
}

function renderStratigraphicColumn() {
  const active =
    stratigraphicHorizons.find((h) => h.code === state.activeHorizonCode) ||
    stratigraphicHorizons[0];

  const layersHtml = stratigraphicHorizons
    .map(
      (h) => `
      <button
        type="button"
        role="tab"
        aria-selected="${h.code === active.code ? 'true' : 'false'}"
        class="strat-layer-btn ${h.code === active.code ? 'is-active' : ''}"
        style="border-left-color: ${h.swatch};"
        data-horizon-code="${h.code}"
      >
        <span class="strat-code">${escapeHtml(h.code)}</span>
        <span>
          <div class="strat-unit-name">${escapeHtml(h.unit)}</div>
          <div class="strat-era">${escapeHtml(h.era)}</div>
        </span>
      </button>
    `
    )
    .join('');

  return `
    <div class="strat-explorer">
      <div class="strat-column-list" role="tablist" aria-label="Horizontes estratigráficos de Colombia">
        ${layersHtml}
      </div>
      <div class="strat-detail-panel">
        <div>
          <span class="mono-badge" style="background: oklch(100% 0 0 / 0.1); color: var(--mineral); border-color: oklch(100% 0 0 / 0.2);">
            ${escapeHtml(active.code)} · ${escapeHtml(active.era)}
          </span>
          <h3 style="margin-top: 14px;">${escapeHtml(active.unit)}</h3>
        </div>
        <div class="strat-spec-grid">
          <div class="strat-spec-box">
            <div class="strat-spec-label">Litología y Facies</div>
            <div class="strat-spec-text">${escapeHtml(active.lithology)}</div>
          </div>
          <div class="strat-spec-box">
            <div class="strat-spec-label">Cuencas de Referencia</div>
            <div class="strat-spec-text">${escapeHtml(active.basins)}</div>
          </div>
          <div class="strat-spec-box">
            <div class="strat-spec-label">Relevancia Geoarqueológica</div>
            <div class="strat-spec-text">${escapeHtml(active.geoarqRelevance)}</div>
          </div>
          <div class="strat-spec-box">
            <div class="strat-spec-label">Instrumentación &amp; Datación</div>
            <div class="strat-spec-text">${escapeHtml(active.method)}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderHomePage() {
  const disciplineLinks = disciplines
    .map(
      (d) => `
      <a href="${routeHref(d.path)}" class="discipline-item" data-nav-link>
        ${icons[d.icon]()}
        <span>${escapeHtml(d.label)}</span>
      </a>`
    )
    .join('');

  const featuredExpeditions = expeditions
    .slice(0, 3)
    .map((exp) => renderExpeditionCard(exp, state.audienceMode))
    .join('');

  const serviceCards = experiences
    .slice(0, 3)
    .map(
      (s) => `
      <article class="card">
        <a href="${routeHref(`/experiencias/${s.slug}`)}" class="card-media" data-nav-link>
          <img src="${assetUrl(s.image)}" alt="${escapeHtml(s.title)}" loading="lazy" />
          <span class="card-chip">${escapeHtml(s.filter)}</span>
        </a>
        ${s.imageCredit ? `<div class="card-credit">${escapeHtml(s.imageCredit)}</div>` : ''}
        <div class="card-body">
          <h3><a href="${routeHref(`/experiencias/${s.slug}`)}" data-nav-link>${escapeHtml(s.title)}</a></h3>
          <div class="strat-pill">${icons.radar(13)} ${escapeHtml(s.spec)}</div>
          <p>${escapeHtml(s.summary)}</p>
          <div class="card-footer">
            <span class="muted-small">Estándar SGC / ICANH</span>
            <a href="${routeHref(`/experiencias/${s.slug}`)}" class="text-link" data-nav-link>
              Ver protocolo ${icons.arrowRight(15)}
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  const destCards = destinations.slice(0, 2).map(renderDestinationCard).join('');

  return `
    <section class="hero">
      <img src="${assetUrl('/assets/hero.webp')}" alt="Afloramientos y paisaje geológico de Colombia" class="hero-bg" />
      <div class="hero-overlay"></div>
      <div class="container-shell hero-inner">
        <div>
          <div class="eyebrow">Educación Geocientífica · Cuencas &amp; Patrimonio</div>
          <h1>Aprender a leer la roca y el estrato para comprender nuestra historia.</h1>
          <p class="hero-lead">
            <strong>GEOARQCOL</strong> es una plataforma educativa abierta sobre geoarqueología en Colombia:
            enseñamos cómo la estratigrafía de cuencas, la geofísica no invasiva (GPR/ERT) y la petrología
            lítica revelan el pasado humano sin destruir el patrimonio.
          </p>
          <div class="hero-actions">
            <a href="${routeHref('/informacion')}" class="btn btn-primary btn-lg" data-nav-link>
              Entrar al Aula Geoarqueológica ${icons.arrowRight(16)}
            </a>
            <a href="${routeHref('/expediciones')}" class="btn btn-outline-light btn-lg" data-nav-link>
              Rutas pedagógicas de campo
            </a>
          </div>
        </div>
        <aside class="hero-metrics-panel" aria-label="Ejes educativos">
          <div class="hero-metric-item">
            <div class="hero-metric-val">5 Horizontes Tipo</div>
            <div class="hero-metric-lbl">De las areniscas del Escudo Guayanés a paleosuelos holocenos</div>
          </div>
          <div class="hero-metric-item">
            <div class="hero-metric-val">Ciencia No Invasiva</div>
            <div class="hero-metric-lbl">Cómo el Georradar (GPR) y la ERT leen el subsuelo sin excavar</div>
          </div>
          <div class="hero-metric-item">
            <div class="hero-metric-val">Aula &amp; Glosario</div>
            <div class="hero-metric-lbl">Guías de datación (OSL, ¹⁴C), glosario y reto de campo interactivo</div>
          </div>
        </aside>
      </div>
    </section>

    <section class="discipline-strip" aria-label="Líneas técnicas">
      <div class="container-shell discipline-grid">
        ${disciplineLinks}
      </div>
    </section>

    <section class="section">
      <div class="container-shell">
        <div class="section-header">
          <div>
            <div class="eyebrow">Columna Estratigráfica Interactiva</div>
            <h2>De la roca madre al registro humano</h2>
            <p>
              Selecciona una unidad estratigráfica para revisar su litología, cuencas representativas
              y métodos de datación y prospección recomendados.
            </p>
          </div>
          <a href="${routeHref('/informacion')}" class="text-link" data-nav-link>
            Metodología completa ${icons.arrowRight(15)}
          </a>
        </div>
        ${renderStratigraphicColumn()}
      </div>
    </section>

    <section class="section bg-muted">
      <div class="container-shell">
        <div class="section-header">
          <div>
            <div class="eyebrow">Aulas a Cielo Abierto</div>
            <h2>Rutas pedagógicas en las cuencas de Colombia</h2>
            <p>
              Recorridos formativos y de divulgación para leer en terreno la interacción entre geología y cultura.
            </p>
          </div>
          <a href="${routeHref('/expediciones')}" class="text-link" data-nav-link>
            Ver todas las rutas ${icons.arrowRight(15)}
          </a>
        </div>
        ${renderAudienceBar(state.audienceMode)}
        <div class="grid-3">
          ${featuredExpeditions}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-shell">
        <div class="section-header">
          <div>
            <div class="eyebrow">Métodos Científicos</div>
            <h2>¿Cómo investigamos el subsuelo sin destruir?</h2>
            <p>
              Conoce las herramientas geofísicas, estratigráficas y petrológicas que permiten estudiar y proteger
              el patrimonio antes de intervenir el terreno.
            </p>
          </div>
          <a href="${routeHref('/servicios')}" class="text-link" data-nav-link>
            Explorar todos los métodos ${icons.arrowRight(15)}
          </a>
        </div>
        <div class="grid-3">
          ${serviceCards}
        </div>
      </div>
    </section>

    <section class="section bg-muted">
      <div class="container-shell">
        <div class="section-header">
          <div>
            <div class="eyebrow">Territorios y Cuencas</div>
            <h2>Macro-regiones geoarqueológicas</h2>
          </div>
          <a href="${routeHref('/destinos')}" class="text-link" data-nav-link>
            Ver todas las cuencas ${icons.arrowRight(15)}
          </a>
        </div>
        <div class="grid-2">
          ${destCards}
        </div>
      </div>
    </section>

    ${renderWhatsAppCta({
      title: '¿Eres docente, estudiante, investigador o vigía del patrimonio?',
      description:
        'Conversemos sobre guías didácticas, charlas académicas, salidas pedagógicas o dudas sobre estratigrafía y patrimonio.',
      message: 'Hola GEOARQCOL, me interesa el enfoque educativo y quisiera información sobre guías o salidas pedagógicas.',
    })}
  `;
}

function renderExpedicionesPage() {
  const filtered =
    state.activeExpeditionCategory === 'Todas'
      ? expeditions
      : expeditions.filter((e) => e.category === state.activeExpeditionCategory);

  const filterHtml = expeditionCategories
    .map(
      (cat) => `
      <button
        type="button"
        class="filter-chip ${state.activeExpeditionCategory === cat ? 'is-active' : ''}"
        data-exp-cat="${escapeHtml(cat)}"
      >
        ${escapeHtml(cat)}
      </button>
    `
    )
    .join('');

  return `
    ${renderPageBanner({
      eyebrow: 'Campo & Estratigrafía',
      title: 'Expediciones Geoarqueológicas',
      description:
        'Rutas diseñadas por geólogos de exploración y especialistas en patrimonio para leer en campo la interacción entre geología y cultura.',
      image: '/assets/guaviare-lindosa.jpg',
    })}
    <section class="section">
      <div class="container-shell">
        ${renderAudienceBar(state.audienceMode)}
        <div class="filter-row" role="group" aria-label="Filtrar expediciones por duración">
          ${filterHtml}
        </div>
        <div class="grid-3">
          ${filtered.map((exp) => renderExpeditionCard(exp, state.audienceMode)).join('')}
        </div>
      </div>
    </section>
    <section class="section section-alt">
      <div class="container-shell">
        <div class="section-header" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:16px; margin-bottom:28px;">
          <div>
            <span class="mono-badge">Trazados GPS · Wikiloc</span>
            <h2 style="margin-top:8px;">Rutas de Campo en Wikiloc</h2>
            <p class="muted" style="max-width:660px; margin-top:6px;">
              Selección reciente del archivo público de <strong>${escapeHtml(wikilocProfile.name)}</strong> (${wikilocProfile.totalRoutes.toLocaleString('es-CO')} rutas registradas) para consulta de recorridos, distancias y desniveles.
            </p>
          </div>
          <a href="${escapeHtml(wikilocProfile.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
            Ver perfil completo en Wikiloc ${icons.arrowRight(15)}
          </a>
        </div>
        <div class="grid-3">
          ${wikilocRoutes
            .map(
              (route) => `
            <article class="card" style="overflow:hidden; display:flex; flex-direction:column;">
              <div class="card-media">
                <img src="${assetUrl(route.image)}" alt="${escapeHtml(route.title)}" loading="lazy" />
              </div>
              <div style="padding:20px; display:flex; flex-direction:column; justify-content:space-between; flex:1; gap:14px;">
                <div>
                  <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
                    <span class="mono-badge">${escapeHtml(route.activity)}</span>
                    <span class="mono-badge">${escapeHtml(route.difficulty)}</span>
                  </div>
                  <h3 style="font-size:18px; margin-bottom:8px;">${escapeHtml(route.title)}</h3>
                  <p class="muted-small">
                    Distancia: <strong>${escapeHtml(route.distance)}</strong> · Desnivel: <strong>${escapeHtml(route.elevationGain)}</strong>
                  </p>
                </div>
                <div>
                  <a href="${escapeHtml(route.url)}" target="_blank" rel="noopener noreferrer" class="text-link">
                    Abrir ruta en Wikiloc ${icons.arrowRight(14)}
                  </a>
                </div>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderExpedicionDetailPage(slug) {
  const exp = expeditions.find((e) => e.slug === slug);
  if (!exp) return renderNotFoundPage();

  const summary =
    state.audienceMode === 'scientific' ? exp.scientificSummary : exp.explorerSummary;

  return `
    ${renderPageBanner({
      eyebrow: exp.category,
      title: exp.title,
      description: exp.region,
      image: exp.image,
    })}
    <section class="section">
      <div class="container-shell">
        <div style="margin-bottom: 20px;">
          <a href="${routeHref('/expediciones')}" class="text-link" data-nav-link>
            ${icons.arrowLeft(15)} Volver a expediciones
          </a>
        </div>
        ${renderAudienceBar(state.audienceMode)}
        <div class="detail-layout">
          <div class="detail-main">
            <figure class="detail-figure">
              <img src="${assetUrl(exp.image)}" alt="${escapeHtml(exp.title)}" class="detail-hero-img" />
              ${exp.imageCredit ? `<figcaption class="image-credit">${escapeHtml(exp.imageCredit)}</figcaption>` : ''}
            </figure>
            <div class="detail-box">
              <h3>Enfoque Geoarqueológico</h3>
              <p style="margin-bottom: 14px;">${escapeHtml(summary)}</p>
              <div class="strat-pill">${icons.layers(14)} ${escapeHtml(exp.stratigraphicUnit)}</div>
            </div>
            <div class="detail-box">
              <h3>Objetivos y Lecturas de Campo</h3>
              <ul class="check-list">
                ${exp.highlights
                  .map((h) => `<li>${icons.check(16)} <span>${escapeHtml(h)}</span></li>`)
                  .join('')}
              </ul>
            </div>
            <div class="detail-box">
              <h3>Qué incluye la logística</h3>
              <ul class="check-list">
                ${exp.includes
                  .map((inc) => `<li>${icons.check(16)} <span>${escapeHtml(inc)}</span></li>`)
                  .join('')}
              </ul>
            </div>
            <div class="detail-box" style="background: var(--secondary);">
              <h3>Transparencia, Conservación e Impacto Local</h3>
              <p style="margin-bottom: 10px;"><strong>Protocolo de no intervención:</strong> ${escapeHtml(exp.transparencyNote)}</p>
              <p><strong>Retorno comunitario:</strong> ${escapeHtml(exp.communityImpact)}</p>
            </div>
          </div>

          <aside class="sidebar-card">
            <h3>Ficha Técnica</h3>
            <dl class="kv-list">
              <div class="kv-item">
                <dt>Región / Cuenca</dt>
                <dd>${escapeHtml(exp.region)}</dd>
              </div>
              <div class="kv-item">
                <dt>Duración</dt>
                <dd>${escapeHtml(exp.duration)}</dd>
              </div>
              <div class="kv-item">
                <dt>Exigencia física</dt>
                <dd>${escapeHtml(exp.difficulty)}</dd>
              </div>
              <div class="kv-item">
                <dt>Cupo operativo</dt>
                <dd>${escapeHtml(exp.groupSize)}</dd>
              </div>
            </dl>
            <a
              href="${whatsappHref(`Hola GEOARQCOL, deseo información y fechas para la expedición: ${exp.title}`)}"
              target="_blank"
              rel="noreferrer"
              class="btn btn-primary btn-lg"
            >
              ${icons.whatsapp()} Consultar fechas por WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </section>
  `;
}

function renderServiciosPage() {
  const cards = experiences
    .map(
      (s) => `
      <article class="card">
        <a href="${routeHref(`/experiencias/${s.slug}`)}" class="card-media" data-nav-link>
          <img src="${assetUrl(s.image)}" alt="${escapeHtml(s.title)}" loading="lazy" />
          <span class="card-chip">${escapeHtml(s.filter)}</span>
        </a>
        ${s.imageCredit ? `<div class="card-credit">${escapeHtml(s.imageCredit)}</div>` : ''}
        <div class="card-body">
          <h3><a href="${routeHref(`/experiencias/${s.slug}`)}" data-nav-link>${escapeHtml(s.title)}</a></h3>
          <div class="strat-pill">${icons.radar(13)} ${escapeHtml(s.spec)}</div>
          <p>${escapeHtml(s.summary)}</p>
          <div class="card-footer">
            <span class="muted-small">${escapeHtml(s.subtitle)}</span>
            <a href="${routeHref(`/experiencias/${s.slug}`)}" class="text-link" data-nav-link>
              Ver entregables ${icons.arrowRight(15)}
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  return `
    ${renderPageBanner({
      eyebrow: 'Ciencia No Invasiva',
      title: 'Métodos de Investigación Geoarqueológica',
      description:
        'Aprende cómo la geofísica, la estratigrafía y la petrología permiten leer el subsuelo y los artefactos sin destruir el patrimonio.',
      image: '/assets/desierto-conglomerado.jpg',
    })}
    <section class="section">
      <div class="container-shell">
        <div class="grid-2">
          ${cards}
        </div>
      </div>
    </section>
    ${renderWhatsAppCta({
      title: '¿Quieres profundizar en alguno de estos métodos?',
      description: 'Escríbenos para recibir material de estudio, referencias bibliográficas o coordinar un taller académico.',
      message: 'Hola GEOARQCOL, me gustaría conocer más sobre sus métodos de investigación no invasiva.',
    })}
  `;
}

function renderExperienciasPage() {
  const filtered =
    state.activeExperienceFilter === 'Todas'
      ? experiences
      : experiences.filter((e) => e.filter === state.activeExperienceFilter);

  const filtersHtml = experienceFilters
    .map(
      (f) => `
      <button
        type="button"
        class="filter-chip ${state.activeExperienceFilter === f ? 'is-active' : ''}"
        data-exp-filter="${escapeHtml(f)}"
      >
        ${escapeHtml(f)}
      </button>
    `
    )
    .join('');

  return `
    ${renderPageBanner({
      eyebrow: 'Líneas de Servicio',
      title: 'Estudios de Subsuelo y Laboratorio',
      description: 'Soluciones técnicas por disciplina: geofísica, estratigrafía, petrología y normativa.',
      image: '/assets/desierto-atardecer-montana.jpg',
    })}
    <section class="section">
      <div class="container-shell">
        <div class="filter-row">${filtersHtml}</div>
        <div class="grid-2">
          ${filtered
            .map(
              (s) => `
            <article class="card">
              <a href="${routeHref(`/experiencias/${s.slug}`)}" class="card-media" data-nav-link>
                <img src="${assetUrl(s.image)}" alt="${escapeHtml(s.title)}" loading="lazy" />
                <span class="card-chip">${escapeHtml(s.filter)}</span>
              </a>
              ${s.imageCredit ? `<div class="card-credit">${escapeHtml(s.imageCredit)}</div>` : ''}
              <div class="card-body">
                <h3><a href="${routeHref(`/experiencias/${s.slug}`)}" data-nav-link>${escapeHtml(s.title)}</a></h3>
                <p>${escapeHtml(s.summary)}</p>
                <div class="card-footer">
                  <span class="muted-small">${escapeHtml(s.spec)}</span>
                  <a href="${routeHref(`/experiencias/${s.slug}`)}" class="text-link" data-nav-link>Detalle ${icons.arrowRight(15)}</a>
                </div>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderExperienciaDetailPage(slug) {
  const item = experiences.find((e) => e.slug === slug);
  if (!item) return renderNotFoundPage();

  return `
    ${renderPageBanner({
      eyebrow: item.filter,
      title: item.title,
      description: item.subtitle,
      image: item.image,
    })}
    <section class="section">
      <div class="container-shell">
        <div style="margin-bottom: 20px;">
          <a href="${routeHref('/servicios')}" class="text-link" data-nav-link>
            ${icons.arrowLeft(15)} Volver a servicios
          </a>
        </div>
        <div class="detail-layout">
          <div class="detail-main">
            <figure class="detail-figure">
              <img src="${assetUrl(item.image)}" alt="${escapeHtml(item.title)}" class="detail-hero-img" />
              ${item.imageCredit ? `<figcaption class="image-credit">${escapeHtml(item.imageCredit)}</figcaption>` : ''}
            </figure>
            <div class="detail-box">
              <h3>Alcance Técnico</h3>
              <p>${escapeHtml(item.summary)}</p>
            </div>
            <div class="detail-box">
              <h3>Entregables Cartográficos y Analíticos</h3>
              <ul class="check-list">
                ${item.deliverables
                  .map((d) => `<li>${icons.check(16)} <span>${escapeHtml(d)}</span></li>`)
                  .join('')}
              </ul>
            </div>
          </div>
          <aside class="sidebar-card">
            <h3>Especificación</h3>
            <dl class="kv-list">
              <div class="kv-item">
                <dt>Disciplina</dt>
                <dd>${escapeHtml(item.filter)}</dd>
              </div>
              <div class="kv-item">
                <dt>Parámetro operativo</dt>
                <dd>${escapeHtml(item.spec)}</dd>
              </div>
            </dl>
            <a
              href="${whatsappHref(`Hola GEOARQCOL, solicito guía educativa o taller sobre: ${item.title}`)}"
              target="_blank"
              rel="noreferrer"
              class="btn btn-primary btn-lg"
            >
              ${icons.whatsapp()} Consultar guía o taller
            </a>
          </aside>
        </div>
      </div>
    </section>
  `;
}

function renderInstitucionesPage() {
  return `
    ${renderPageBanner({
      eyebrow: 'Universidades, Colegios, Museos y Territorios',
      title: 'Alianzas Educativas y Apropiación Social',
      description:
        'Construimos puentes entre la geología, la arqueología y las comunidades educativas para fortalecer el cuidado del patrimonio colombiano.',
      image: '/assets/desierto-cresta-expedicionarios.jpg',
    })}
    <section class="section">
      <div class="container-shell">
        <div class="grid-3">
          ${institutionCards
            .map(
              (c) => `
            <article class="card">
              <div class="card-body">
                <span class="mono-badge">${escapeHtml(c.badge)}</span>
                <h3>${escapeHtml(c.title)}</h3>
                <p>${escapeHtml(c.description)}</p>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderDestinosPage() {
  return `
    ${renderPageBanner({
      eyebrow: 'Geología Regional de Colombia',
      title: 'Cuencas y Territorios Geoarqueológicos',
      description:
        'Cada provincia geológica condiciona el tipo de asentamiento, las materias primas disponibles y la preservación del registro arqueológico.',
      image: '/assets/chicamocha-canon.jpg',
    })}
    <section class="section">
      <div class="container-shell">
        <div class="grid-2">
          ${destinations.map(renderDestinationCard).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderDestinoDetailPage(slug) {
  const dest = destinations.find((d) => d.slug === slug);
  if (!dest) return renderNotFoundPage();

  return `
    ${renderPageBanner({
      eyebrow: dest.region,
      title: dest.name,
      description: dest.summary,
      image: dest.image,
    })}
    <section class="section">
      <div class="container-shell">
        <div style="margin-bottom: 20px;">
          <a href="${routeHref('/destinos')}" class="text-link" data-nav-link>
            ${icons.arrowLeft(15)} Volver a cuencas
          </a>
        </div>
        <div class="detail-layout">
          <div class="detail-main">
            <figure class="detail-figure">
              <img src="${assetUrl(dest.image)}" alt="${escapeHtml(dest.name)}" class="detail-hero-img" />
              ${dest.imageCredit ? `<figcaption class="image-credit">${escapeHtml(dest.imageCredit)}</figcaption>` : ''}
            </figure>
            <div class="detail-box">
              <h3>Marco Tectono-Estratigráfico</h3>
              <p>${escapeHtml(dest.geology)}</p>
            </div>
            <div class="detail-box">
              <h3>Sitios y Localidades Clave</h3>
              <p>${escapeHtml(dest.sites)}</p>
            </div>
          </div>
          <aside class="sidebar-card">
            <h3>Explorar en esta cuenca</h3>
            <p class="muted-small">Consulta nuestras expediciones activas o solicita un estudio de línea base en ${escapeHtml(dest.name)}.</p>
            <a href="${routeHref('/expediciones')}" class="btn btn-primary" data-nav-link>Ver expediciones</a>
            <a href="${routeHref('/contacto')}" class="btn btn-outline" data-nav-link>Solicitar estudio</a>
          </aside>
        </div>
      </div>
    </section>
  `;
}

function renderCatalogoPage() {
  const periods = [...new Set(fossilsCatalog.map((f) => f.period))];
  const locations = [...new Set(fossilsCatalog.map((f) => f.location))];
  const types = [...new Set(fossilsCatalog.map((f) => f.type))];

  const filtered = fossilsCatalog.filter((item) => {
    if (state.catalogFilters.period && item.period !== state.catalogFilters.period) return false;
    if (state.catalogFilters.location && item.location !== state.catalogFilters.location) return false;
    if (state.catalogFilters.type && item.type !== state.catalogFilters.type) return false;
    return true;
  });

  return `
    ${renderPageBanner({
      eyebrow: 'Registro Lítico y Estratigráfico',
      title: 'Catálogo Geoarqueológico de Referencia',
      description:
        'Fichas técnicas de horizontes tipo, materias primas líticas y complejos rupestres verificados en las cuencas colombianas.',
      image: '/assets/vaupes-jirijirimo.jpg',
    })}
    <section class="section">
      <div class="container-shell">
        <div class="catalog-filters">
          <label>
            <span>Periodo / Época</span>
            <select id="filter-period">
              <option value="">Todos los periodos</option>
              ${periods
                .map(
                  (p) =>
                    `<option value="${escapeHtml(p)}" ${state.catalogFilters.period === p ? 'selected' : ''}>${escapeHtml(p)}</option>`
                )
                .join('')}
            </select>
          </label>
          <label>
            <span>Cuenca / Región</span>
            <select id="filter-location">
              <option value="">Todas las cuencas</option>
              ${locations
                .map(
                  (l) =>
                    `<option value="${escapeHtml(l)}" ${state.catalogFilters.location === l ? 'selected' : ''}>${escapeHtml(l)}</option>`
                )
                .join('')}
            </select>
          </label>
          <label>
            <span>Tipo de Evidencia</span>
            <select id="filter-type">
              <option value="">Todos los tipos</option>
              ${types
                .map(
                  (t) =>
                    `<option value="${escapeHtml(t)}" ${state.catalogFilters.type === t ? 'selected' : ''}>${escapeHtml(t)}</option>`
                )
                .join('')}
            </select>
          </label>
          <button type="button" id="reset-catalog-filters" class="btn btn-outline">Limpiar</button>
        </div>

        <p class="muted-small" style="margin-bottom: 18px;">
          Mostrando <strong>${filtered.length}</strong> de <strong>${fossilsCatalog.length}</strong> registros geoarqueológicos.
        </p>

        <div class="grid-3">
          ${
            filtered.length
              ? filtered
                  .map(
                    (item) => `
              <article class="card">
                <div class="card-media">
                  <img src="${assetUrl(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
                  <span class="card-chip">${escapeHtml(item.id)} · ${escapeHtml(item.period)}</span>
                </div>
                ${item.imageCredit ? `<div class="card-credit">${escapeHtml(item.imageCredit)}</div>` : ''}
                <div class="card-body">
                  <div class="card-meta">
                    <span>${icons.mapPin(13)} ${escapeHtml(item.location)}</span>
                  </div>
                  <h3>${escapeHtml(item.name)}</h3>
                  <div class="strat-pill">${icons.microscope(13)} ${escapeHtml(item.scientificName)}</div>
                  <p>${escapeHtml(item.summary)}</p>
                  <div class="muted-small"><strong>Litología:</strong> ${escapeHtml(item.lithology)}</div>
                  <div class="card-footer">
                    <span class="muted-small">${escapeHtml(item.age)}</span>
                    <span class="mono-badge">${escapeHtml(item.status)}</span>
                  </div>
                </div>
              </article>
            `
                  )
                  .join('')
              : '<p>No se encontraron registros con los filtros seleccionados.</p>'
          }
        </div>
      </div>
    </section>
  `;
}

function renderBlogPage() {
  const filtered = blogPosts.filter((post) => {
    const matchCat =
      state.activeBlogCategory === 'Todas' || post.category === state.activeBlogCategory;
    const q = state.blogSearch.trim().toLowerCase();
    const matchSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return `
    ${renderPageBanner({
      eyebrow: 'Divulgación & Notas Técnicas',
      title: 'Bitácora Geoarqueológica',
      description:
        'Artículos de campo sobre geofísica aplicada, petrografía de pigmentos, estratigrafía del Cuaternario y arqueología preventiva.',
      image: '/assets/desierto-tatacoa.jpg',
    })}
    <section class="section">
      <div class="container-shell">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:16px; margin-bottom:24px; align-items:center;">
          <div class="filter-row" style="margin-bottom:0;">
            ${blogCategories
              .map(
                (cat) => `
              <button
                type="button"
                class="filter-chip ${state.activeBlogCategory === cat ? 'is-active' : ''}"
                data-blog-cat="${escapeHtml(cat)}"
              >
                ${escapeHtml(cat)}
              </button>
            `
              )
              .join('')}
          </div>
          <input
            type="search"
            id="blog-search-input"
            class="blog-search-input"
            placeholder="Buscar artículo técnico..."
            value="${escapeHtml(state.blogSearch)}"
            aria-label="Buscar en la bitácora"
          />
        </div>

        <div class="grid-2">
          ${filtered
            .map(
              (post) => `
            <article class="card">
              <a href="${routeHref(`/blog/${post.slug}`)}" class="card-media" data-nav-link>
                <img src="${assetUrl(post.image)}" alt="${escapeHtml(post.title)}" loading="lazy" />
                <span class="card-chip">${escapeHtml(post.category)}</span>
              </a>
              ${post.imageCredit ? `<div class="card-credit">${escapeHtml(post.imageCredit)}</div>` : ''}
              <div class="card-body">
                <div class="card-meta">
                  <span>${icons.clock(13)} ${escapeHtml(post.date)} · ${escapeHtml(post.readTime)}</span>
                </div>
                <h3><a href="${routeHref(`/blog/${post.slug}`)}" data-nav-link>${escapeHtml(post.title)}</a></h3>
                <p>${escapeHtml(post.excerpt)}</p>
                <div class="card-footer">
                  <span class="muted-small">${escapeHtml(post.author)}</span>
                  <a href="${routeHref(`/blog/${post.slug}`)}" class="text-link" data-nav-link>
                    Leer nota ${icons.arrowRight(15)}
                  </a>
                </div>
              </div>
            </article>
          `
            )
            .join('')}
        </div>

        <div class="detail-box" style="margin-top:36px; background: var(--secondary);">
          <h3>Cola Editorial en Revisión Científica</h3>
          <ul class="check-list">
            ${blogPipelineQueue
              .map(
                (q) =>
                  `<li>${icons.alert(16)} <span><strong>${escapeHtml(q.id)}:</strong> ${escapeHtml(q.title)} — <em>${escapeHtml(q.status)}</em></span></li>`
              )
              .join('')}
          </ul>
        </div>
      </div>
    </section>
  `;
}

function renderBlogDetailPage(slug) {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return renderNotFoundPage();

  return `
    ${renderPageBanner({
      eyebrow: `${post.category} · ${post.date}`,
      title: post.title,
      description: `${post.author} · ${post.readTime}`,
      image: post.image,
    })}
    <section class="section">
      <div class="container-shell" style="max-width: 860px;">
        <div style="margin-bottom: 20px;">
          <a href="${routeHref('/blog')}" class="text-link" data-nav-link>
            ${icons.arrowLeft(15)} Volver a la bitácora
          </a>
        </div>
        <figure class="detail-figure" style="margin-bottom: 24px;">
          <img src="${assetUrl(post.image)}" alt="${escapeHtml(post.title)}" class="detail-hero-img" />
          ${post.imageCredit ? `<figcaption class="image-credit">${escapeHtml(post.imageCredit)}</figcaption>` : ''}
        </figure>
        <div class="detail-box" style="display:grid; gap:16px; font-size:16px; line-height:1.7;">
          ${post.content.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderQuizSection() {
  const answeredCount = Object.keys(state.quizAnswers).length;
  const correctCount = educationalQuiz.filter(
    (q) => state.quizAnswers[q.id] === q.correctIndex
  ).length;

  return `
    <div class="detail-box" style="margin-top: 48px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
        <div>
          <div class="eyebrow">Autoevaluación Interactiva</div>
          <h3>Reto de Campo: ¿Cómo lee el subsuelo un geoarqueólogo?</h3>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="mono-badge">Puntaje: ${correctCount} / ${educationalQuiz.length}</span>
          ${
            answeredCount > 0
              ? '<button type="button" id="reset-quiz-btn" class="btn btn-outline">Reiniciar</button>'
              : ''
          }
        </div>
      </div>
      <div class="quiz-grid">
        ${educationalQuiz
          .map((q, qi) => {
            const chosen = state.quizAnswers[q.id];
            const isAnswered = chosen !== undefined;
            return `
            <div class="quiz-card">
              <div class="quiz-question"><strong>${qi + 1}.</strong> ${escapeHtml(q.question)}</div>
              <div class="quiz-options">
                ${q.options
                  .map((opt, oi) => {
                    let cls = 'quiz-opt-btn';
                    if (isAnswered) {
                      if (oi === q.correctIndex) cls += ' is-correct';
                      else if (oi === chosen) cls += ' is-wrong';
                    }
                    return `
                      <button
                        type="button"
                        class="${cls}"
                        data-quiz-q="${escapeHtml(q.id)}"
                        data-quiz-opt="${oi}"
                      >
                        ${escapeHtml(opt)}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
              ${
                isAnswered
                  ? `<div class="quiz-explanation">${escapeHtml(q.explanation)}</div>`
                  : ''
              }
            </div>
          `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderInformacionPage() {
  return `
    ${renderPageBanner({
      eyebrow: 'Aula Geoarqueológica',
      title: 'Guías de Estudio, Glosario y Metodología',
      description:
        'Recursos pedagógicos abiertos sobre geocronología, geofísica no invasiva, vocabulario clave y estándares SGC – ICANH.',
      image: '/assets/expedicion-el-hatico.webp',
    })}
    <section class="section">
      <div class="container-shell">
        <div class="section-header">
          <div>
            <div class="eyebrow">Protocolos de Referencia</div>
            <h2>Guías metodológicas de campo y laboratorio</h2>
          </div>
        </div>
        <div class="grid-3">
          ${scienceResources
            .map(
              (r) => `
            <article class="card">
              <div class="card-body">
                <span class="mono-badge">${escapeHtml(r.category)}</span>
                <h3><a href="${routeHref(`/ciencia/${r.slug}`)}" data-nav-link>${escapeHtml(r.title)}</a></h3>
                <p>${escapeHtml(r.summary)}</p>
                <div class="card-footer">
                  <span class="muted-small">Guía de estudio</span>
                  <a href="${routeHref(`/ciencia/${r.slug}`)}" class="text-link" data-nav-link>Leer guía ${icons.arrowRight(15)}</a>
                </div>
              </div>
            </article>
          `
            )
            .join('')}
        </div>

        <div class="section-header" style="margin-top: 56px;">
          <div>
            <div class="eyebrow">Conceptos Fundamentales</div>
            <h2>Glosario básico de geoarqueología</h2>
          </div>
        </div>
        <div class="grid-3">
          ${glossaryTerms
            .map(
              (g) => `
            <article class="detail-box">
              <span class="mono-badge" style="margin-bottom: 10px;">${escapeHtml(g.tag)}</span>
              <h3>${escapeHtml(g.term)}</h3>
              <p class="muted-small" style="font-size: 14px;">${escapeHtml(g.definition)}</p>
            </article>
          `
            )
            .join('')}
        </div>

        ${renderQuizSection()}
      </div>
    </section>
  `;
}

function renderCienciaDetailPage(slug) {
  const res = scienceResources.find((r) => r.slug === slug);
  if (!res) return renderNotFoundPage();

  return `
    ${renderPageBanner({
      eyebrow: res.category,
      title: res.title,
      description: res.summary,
      image: '/assets/expedicion-el-hatico.webp',
    })}
    <section class="section">
      <div class="container-shell" style="max-width: 860px;">
        <div style="margin-bottom: 20px;">
          <a href="${routeHref('/informacion')}" class="text-link" data-nav-link>
            ${icons.arrowLeft(15)} Volver a metodología
          </a>
        </div>
        <div class="detail-box">
          <h3>Especificaciones Técnicas</h3>
          <ul class="check-list">
            ${res.details.map((d) => `<li>${icons.check(16)} <span>${escapeHtml(d)}</span></li>`).join('')}
          </ul>
        </div>
      </div>
    </section>
  `;
}

function renderNosotrosPage() {
  return `
    ${renderPageBanner({
      eyebrow: 'Equipo Multidisciplinario',
      title: 'Geociencia Senior y Diseño Científico',
      description:
        'Combinamos experiencia de exploración petrolera en cuencas sedimentarias colombianas con arqueología preventiva y visualización digital.',
      image: '/assets/desierto-campo-estratos.jpg',
    })}
    <section class="section">
      <div class="container-shell">
        <div class="grid-3" style="margin-bottom: 48px;">
          ${teamMembers
            .map(
              (m) => `
            <article class="card team-card">
              <div class="card-media">
                ${
                  m.image
                    ? `<img src="${assetUrl(m.image)}" alt="${escapeHtml(m.name)}" loading="lazy" />`
                    : `<div class="team-initials-box" aria-label="${escapeHtml(m.name)}"><span>${escapeHtml(m.initials)}</span></div>`
                }
                <span class="card-chip">${escapeHtml(m.index)}</span>
              </div>
              <div class="card-body">
                <span class="mono-badge">${escapeHtml(m.role)}</span>
                <h3>${escapeHtml(m.name)}</h3>
                <p>${escapeHtml(m.bio)}</p>
                ${
                  m.facts && m.facts.length
                    ? `<ul class="check-list" style="margin-top:6px;">
                        ${m.facts.map((f) => `<li>${icons.check(15)} <span>${escapeHtml(f)}</span></li>`).join('')}
                      </ul>`
                    : ''
                }
              </div>
            </article>
          `
            )
            .join('')}
        </div>

        <div class="section-header">
          <div>
            <div class="eyebrow">Principios Operativos</div>
            <h2>Ética de campo y rigor analítico</h2>
          </div>
        </div>
        <div class="grid-3" style="margin-bottom: 48px;">
          ${conservationValues
            .map(
              (v) => `
            <div class="detail-box">
              <h3>${escapeHtml(v.title)}</h3>
              <p class="muted-small" style="font-size:14px;">${escapeHtml(v.description)}</p>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="grid-2">
          ${explorationReviews
            .map(
              (rev) => `
            <blockquote class="detail-box" style="margin:0; background: var(--secondary);">
              <p style="font-family: var(--font-display); font-size: 18px; margin-bottom: 10px;">${escapeHtml(rev.quote)}</p>
              <footer class="muted-small">— ${escapeHtml(rev.author)}</footer>
            </blockquote>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderContactoPage() {
  return `
    ${renderPageBanner({
      eyebrow: 'Canal Académico y Comunitario',
      title: 'Contacto Educativo y Divulgación',
      description:
        'Coordina charlas universitarias, salidas pedagógicas de campo, talleres con vigías del patrimonio o consultas geocientíficas.',
      image: '/assets/hero.webp',
    })}
    <section class="section">
      <div class="container-shell detail-layout">
        <div class="detail-box">
          <h3>Formulario de Interés Educativo</h3>
          ${renderContactForm()}
        </div>
        <aside class="sidebar-card">
          <h3>Canales Oficiales</h3>
          <dl class="kv-list">
            <div class="kv-item">
              <dt>WhatsApp Directo</dt>
              <dd>${escapeHtml(WHATSAPP_DISPLAY)}</dd>
            </div>
            <div class="kv-item">
              <dt>Correo Geocientífico</dt>
              <dd>${escapeHtml(CONTACT_EMAIL)}</dd>
            </div>
            <div class="kv-item">
              <dt>Cobertura</dt>
              <dd>Todas las cuencas sedimentarias de Colombia</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  `;
}

function renderPrivacidadPage() {
  return `
    ${renderPageBanner({
      eyebrow: 'Gobernanza de Datos',
      title: 'Privacidad y Custodia de Coordenadas',
      description:
        'Protegemos la ubicación exacta de sitios arqueológicos sensibles conforme a la legislación patrimonial colombiana.',
      image: '/assets/guaviare-lindosa.jpg',
    })}
    <section class="section">
      <div class="container-shell" style="max-width: 820px;">
        <div class="detail-box" style="display:grid; gap:14px;">
          <h3>Confidencialidad de Datos Arqueológicos y Geodésicos</h3>
          <p>
            Las coordenadas de alta precisión (MAGNA-SIRGAS / CTM12) de sitios arqueológicos, abrigos rocosos
            y hallazgos fortuitos no se publican en abierto para prevenir guaquería o intervención no autorizada.
          </p>
          <p>
            Los datos suministrados mediante formularios de contacto se utilizan exclusivamente para responder
            requerimientos técnicos de consultoría, academia o expediciones autorizadas.
          </p>
        </div>
      </div>
    </section>
  `;
}

function renderNotFoundPage() {
  return `
    <section class="section">
      <div class="container-shell" style="text-align:center; max-width: 600px;">
        <span class="mono-badge">ERROR 404 · ESTRATO NO ENCONTRADO</span>
        <h1 style="font-family:var(--font-display); font-size:38px; margin:16px 0 12px;">Ruta fuera de afloramiento</h1>
        <p style="color:var(--muted-foreground); margin-bottom:24px;">
          La página solicitada no existe en la cartografía actual de GEOARQCOL.
        </p>
        <a href="${routeHref('/')}" class="btn btn-primary" data-nav-link>Volver al inicio</a>
      </div>
    </section>
  `;
}

function matchRoute(pathname) {
  if (pathname === '/' || pathname === '/index.html') return renderHomePage();
  if (pathname === '/expediciones') return renderExpedicionesPage();
  if (pathname.startsWith('/expediciones/')) {
    return renderExpedicionDetailPage(pathname.slice('/expediciones/'.length));
  }
  if (pathname === '/servicios') return renderServiciosPage();
  if (pathname === '/experiencias') return renderExperienciasPage();
  if (pathname.startsWith('/experiencias/')) {
    return renderExperienciaDetailPage(pathname.slice('/experiencias/'.length));
  }
  if (pathname === '/instituciones') return renderInstitucionesPage();
  if (pathname === '/destinos') return renderDestinosPage();
  if (pathname.startsWith('/destinos/')) {
    return renderDestinoDetailPage(pathname.slice('/destinos/'.length));
  }
  if (pathname === '/catalogo' || pathname === '/fosiles') return renderCatalogoPage();
  if (pathname === '/blog') return renderBlogPage();
  if (pathname.startsWith('/blog/')) {
    return renderBlogDetailPage(pathname.slice('/blog/'.length));
  }
  if (pathname === '/informacion') return renderInformacionPage();
  if (pathname.startsWith('/ciencia/')) {
    return renderCienciaDetailPage(pathname.slice('/ciencia/'.length));
  }
  if (pathname === '/nosotros') return renderNosotrosPage();
  if (pathname === '/contacto') return renderContactoPage();
  if (pathname === '/privacidad') return renderPrivacidadPage();
  return renderNotFoundPage();
}

function triggerGoogleTranslate(lang, retries = 10) {
  const select = document.querySelector('.goog-te-combo');
  if (select) {
    if (select.value !== lang) {
      select.value = lang;
      select.dispatchEvent(new Event('change'));
    }
    return;
  }
  if (retries > 0) {
    setTimeout(() => triggerGoogleTranslate(lang, retries - 1), 300);
  }
}

function attachPageHandlers() {
  const langToggle = document.getElementById('lang-toggle-btn');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      state.lang = state.lang === 'es' ? 'en' : 'es';
      localStorage.setItem('geoarqcol_lang', state.lang);
      const val = state.lang === 'en' ? '/es/en' : '/es/es';
      document.cookie = `googtrans=${val}; path=/`;
      document.cookie = `googtrans=${val}; domain=${window.location.hostname}; path=/`;
      if (state.botMessages.length <= 1) {
        state.botMessages = [];
      }
      render(false, false);
      triggerGoogleTranslate(state.lang);
    });
  }

  const botToggle = document.getElementById('geo-bot-toggle');
  if (botToggle) {
    botToggle.addEventListener('click', () => {
      state.botOpen = !state.botOpen;
      render(false, false);
    });
  }

  const botClose = document.getElementById('geo-bot-close');
  if (botClose) {
    botClose.addEventListener('click', () => {
      state.botOpen = false;
      render(false, false);
    });
  }

  const sendBotQuestion = (text) => {
    const clean = text.trim();
    if (!clean) return;
    if (state.botMessages.length === 0) {
      state.botMessages.push({
        role: 'bot',
        text:
          state.lang === 'en'
            ? 'Hi! How can I help you explore GEOARQCOL today?'
            : '¡Hola! ¿En qué te puedo ayudar hoy sobre GEOARQCOL?',
      });
    }
    state.botMessages.push({ role: 'user', text: clean });
    state.botMessages.push({ role: 'bot', text: getBotReply(clean, state.lang) });
    render(false, false);
    const msgs = document.getElementById('geo-bot-messages');
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  };

  document.querySelectorAll('[data-bot-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sendBotQuestion(btn.getAttribute('data-bot-q') || '');
    });
  });

  const botForm = document.getElementById('geo-bot-form');
  if (botForm) {
    botForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('geo-bot-input');
      if (input) {
        sendBotQuestion(input.value);
        const nextInput = document.getElementById('geo-bot-input');
        if (nextInput) nextInput.focus();
      }
    });
  }
  const msgs = document.getElementById('geo-bot-messages');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render(false, false);
    });
  }

  document.querySelectorAll('[data-nav-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href) return;
      if (href.startsWith('http') || href.startsWith('mailto:')) return;
      e.preventDefault();
      let cleanPath = href.replace(/^#/, '');
      if (BASE_PATH && cleanPath.startsWith(BASE_PATH)) {
        cleanPath = cleanPath.slice(BASE_PATH.length) || '/';
      }
      navigate(cleanPath);
    });
  });

  document.querySelectorAll('[data-audience-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.audienceMode = btn.getAttribute('data-audience-mode') || 'explorer';
      render(false, false);
    });
  });

  document.querySelectorAll('[data-horizon-code]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeHorizonCode = btn.getAttribute('data-horizon-code') || 'U-01';
      render(false, false);
    });
  });

  document.querySelectorAll('[data-exp-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeExpeditionCategory = btn.getAttribute('data-exp-cat') || 'Todas';
      render(false, false);
    });
  });

  document.querySelectorAll('[data-exp-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeExperienceFilter = btn.getAttribute('data-exp-filter') || 'Todas';
      render(false, false);
    });
  });

  document.querySelectorAll('[data-blog-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeBlogCategory = btn.getAttribute('data-blog-cat') || 'Todas';
      render(false, false);
    });
  });

  const blogSearch = document.getElementById('blog-search-input');
  if (blogSearch) {
    blogSearch.addEventListener('input', (e) => {
      state.blogSearch = e.target.value;
      render(false, false);
      const next = document.getElementById('blog-search-input');
      if (next) {
        next.focus();
        next.setSelectionRange(next.value.length, next.value.length);
      }
    });
  }

  const periodSel = document.getElementById('filter-period');
  const locSel = document.getElementById('filter-location');
  const typeSel = document.getElementById('filter-type');
  const resetBtn = document.getElementById('reset-catalog-filters');

  if (periodSel) {
    periodSel.addEventListener('change', (e) => {
      state.catalogFilters.period = e.target.value;
      updateCatalogQueryParams();
      render(false, false);
    });
  }
  if (locSel) {
    locSel.addEventListener('change', (e) => {
      state.catalogFilters.location = e.target.value;
      updateCatalogQueryParams();
      render(false, false);
    });
  }
  if (typeSel) {
    typeSel.addEventListener('change', (e) => {
      state.catalogFilters.type = e.target.value;
      updateCatalogQueryParams();
      render(false, false);
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.catalogFilters = { period: '', location: '', type: '' };
      updateCatalogQueryParams();
      render(false, false);
    });
  }

  document.querySelectorAll('[data-quiz-q][data-quiz-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qId = btn.getAttribute('data-quiz-q');
      const optIdx = Number(btn.getAttribute('data-quiz-opt'));
      if (qId) {
        state.quizAnswers[qId] = optIdx;
        render(false, false);
      }
    });
  });

  const resetQuiz = document.getElementById('reset-quiz-btn');
  if (resetQuiz) {
    resetQuiz.addEventListener('click', () => {
      state.quizAnswers = {};
      render(false, false);
    });
  }

  attachContactFormHandlers();
}

function getPageTitle(pathname) {
  if (pathname === '/' || pathname === '/index.html') return 'Geoarqueología, Estratigrafía y Patrimonio | GEOARQCOL';
  if (pathname.startsWith('/expediciones')) return 'Expediciones Geoarqueológicas | GEOARQCOL';
  if (pathname.startsWith('/servicios') || pathname.startsWith('/experiencias')) return 'Servicios Geocientíficos y Geofísicos | GEOARQCOL';
  if (pathname === '/instituciones') return 'Alianzas Institucionales y PAP | GEOARQCOL';
  if (pathname.startsWith('/destinos')) return 'Cuencas y Territorios | GEOARQCOL';
  if (pathname === '/catalogo' || pathname === '/fosiles') return 'Catálogo Geoarqueológico | GEOARQCOL';
  if (pathname.startsWith('/blog')) return 'Bitácora Geoarqueológica | GEOARQCOL';
  if (pathname === '/informacion' || pathname.startsWith('/ciencia')) return 'Metodología Geocientífica | GEOARQCOL';
  if (pathname === '/nosotros') return 'Equipo Multidisciplinario | GEOARQCOL';
  if (pathname === '/contacto') return 'Contacto Técnico | GEOARQCOL';
  if (pathname === '/privacidad') return 'Privacidad y Custodia | GEOARQCOL';
  return 'GEOARQCOL · Geoarqueología de Colombia';
}

function getBotReply(query, lang) {
  const q = query.toLowerCase();
  const isEn = lang === 'en';
  if (/ruta|wikiloc|chiribiquete|lindosa|macarena|chicamocha|tuparro|expedici/i.test(q)) {
    return isEn
      ? 'We have 6 featured geoarchaeological field routes on Wikiloc (Chiribiquete, La Lindosa, Macarena, Chicamocha Geopark, and El Tuparro). Visit "Field Routes" (/expediciones) to see distances, elevation gain, and direct Wikiloc links.'
      : 'Contamos con 6 rutas geoarqueológicas destacadas en Wikiloc (Chiribiquete, La Lindosa, Serranía de la Macarena, Geoparque Cañón del Chicamocha y El Tuparro). Puedes verlas con sus fotos, distancias y enlaces en "Rutas de Campo" (/expediciones).';
  }
  if (/geofis|geofís|gpr|ert|radar|tomograf|metodolog|servicio|icanh|pap/i.test(q)) {
    return isEn
      ? 'We perform non-invasive geophysical prospecting (GPR, ERT, magnetometry), Quaternary stratigraphy, lithic petrology, and Preventive Archaeology Programs (PAP) aligned with ICANH & SGC standards.'
      : 'Realizamos prospección geofísica no invasiva (Georradar GPR, Tomografía ERT y magnetometría), estratigrafía del Cuaternario, petrología lítica y Programas de Arqueología Preventiva (PAP) bajo estándares ICANH y SGC.';
  }
  if (/contact|whatsapp|correo|email|tel|ubicaci|donde|dónde|armenia|quind/i.test(q)) {
    return isEn
      ? 'You can reach us from Armenia, Quindío via WhatsApp at +57 304 2688962 or by email at servicios@geoarqcol.lat.'
      : 'Estamos en Armenia, Quindío. Puedes escribirnos por WhatsApp al +57 304 2688962 o al correo servicios@geoarqcol.lat.';
  }
  if (/cuenca|destino|magdalena|guayan|cordillera|macizo/i.test(q)) {
    return isEn
      ? 'We study sedimentary basins across Colombia: Upper Magdalena Valley, Eastern Cordillera, Guiana Shield (La Lindosa / Chiribiquete), and the Colombian Massif. Check the "Basins" (/destinos) section.'
      : 'Trabajamos en cuencas sedimentarias de Colombia: Valle Superior del Magdalena, Cordillera Oriental, Escudo Guayanés y Macizo Colombiano. Explora la sección "Cuencas" (/destinos).';
  }
  return isEn
    ? 'Hi! I am the GEOARQCOL assistant. Ask me about our Wikiloc field routes, non-invasive geophysics (GPR/ERT), sedimentary basins, or contact details (+57 304 2688962 · servicios@geoarqcol.lat).'
    : '¡Hola! Soy el asistente de GEOARQCOL. Puedes preguntarme sobre nuestras rutas de campo en Wikiloc, geofísica no invasiva (GPR/ERT), cuencas sedimentarias o datos de contacto (+57 304 2688962 · servicios@geoarqcol.lat).';
}

function renderGeoBot() {
  const isEn = state.lang === 'en';
  const messages =
    state.botMessages.length > 0
      ? state.botMessages
      : [
          {
            role: 'bot',
            text: isEn
              ? 'Hi! How can I help you explore GEOARQCOL today?'
              : '¡Hola! ¿En qué te puedo ayudar hoy sobre GEOARQCOL?',
          },
        ];

  const suggestions = isEn
    ? ['Wikiloc routes', 'Geophysics & PAP', 'Contact & WhatsApp']
    : ['Rutas en Wikiloc', 'Geofísica y PAP', 'Contacto y WhatsApp'];

  return `
    <button
      type="button"
      class="geo-bot-fab"
      id="geo-bot-toggle"
      aria-expanded="${state.botOpen ? 'true' : 'false'}"
    >
      ${isEn ? '💬 GEOARQCOL Assistant' : '💬 Asistente GEOARQCOL'}
    </button>
    ${
      state.botOpen
        ? `
      <aside class="geo-bot-panel" role="dialog" aria-label="${isEn ? 'GEOARQCOL Assistant' : 'Asistente GEOARQCOL'}">
        <div class="geo-bot-header">
          <div>
            <strong style="font-size:14px;">${isEn ? 'GEOARQCOL Assistant' : 'Asistente GEOARQCOL'}</strong>
            <div style="font-size:11px; opacity:0.85;">${isEn ? 'Instant geoarchaeology guide' : 'Guía rápida de geoarqueología'}</div>
          </div>
          <button type="button" id="geo-bot-close" style="background:none; border:none; color:#fff; font-size:18px; cursor:pointer;" aria-label="${isEn ? 'Close' : 'Cerrar'}">&times;</button>
        </div>
        <div class="geo-bot-messages" id="geo-bot-messages">
          ${messages
            .map(
              (m) =>
                `<div class="geo-bot-msg ${m.role === 'user' ? 'is-user' : 'is-bot'}">${escapeHtml(m.text)}</div>`
            )
            .join('')}
        </div>
        <div class="geo-bot-suggestions">
          ${suggestions
            .map(
              (s) =>
                `<button type="button" class="geo-bot-chip" data-bot-q="${escapeHtml(s)}">${escapeHtml(s)}</button>`
            )
            .join('')}
        </div>
        <form class="geo-bot-form" id="geo-bot-form">
          <input
            type="text"
            class="geo-bot-input"
            id="geo-bot-input"
            placeholder="${isEn ? 'Ask a question...' : 'Escribe tu pregunta...'}"
            autocomplete="off"
          />
          <button type="submit" class="geo-bot-send">${isEn ? 'Send' : 'Enviar'}</button>
        </form>
      </aside>
    `
        : ''
    }
  `;
}

function applyEnglishTranslations(root) {
  const dict = {
    'ESTRATIGRAFÍA & PATRIMONIO': 'STRATIGRAPHY & HERITAGE',
    'Saltar al contenido principal': 'Skip to main content',
    'Geoarqueología Aplicada en Colombia': 'Applied Geoarchaeology in Colombia',
    'Estratigrafía, geofísica y patrimonio en las cuencas de Colombia': 'Stratigraphy, geophysics & heritage in Colombia’s basins',
    'Explorar rutas': 'Explore routes',
    'Metodología': 'Methodology',
    'Campo & Estratigrafía': 'Field & Stratigraphy',
    'Expediciones Geoarqueológicas': 'Geoarchaeological Expeditions',
    'Rutas diseñadas por geólogos de exploración y especialistas en patrimonio para leer en campo la interacción entre geología y cultura.':
      'Routes designed by exploration geologists and heritage specialists to read the interaction between geology and culture in the field.',
    'Trazados GPS · Wikiloc': 'GPS Tracks · Wikiloc',
    'Rutas de Campo en Wikiloc': 'Field Routes on Wikiloc',
    'Ver perfil completo en Wikiloc': 'View full profile on Wikiloc',
    'Abrir ruta en Wikiloc': 'Open route on Wikiloc',
    'Distancia:': 'Distance:',
    'Desnivel:': 'Elevation gain:',
    'Observación de Flora': 'Flora Observation',
    'Senderismo': 'Hiking',
    'Moderado': 'Moderate',
    'Muy difícil': 'Very hard',
    'Fácil': 'Easy',
    'Todas': 'All',
    'Volver a expediciones': 'Back to expeditions',
    'Ver todas las rutas': 'View all routes',
    'Ver expediciones': 'View expeditions',
    'Rutas pedagógicas de campo': 'Educational field routes',
    'Rutas pedagógicas en las cuencas de Colombia': 'Educational routes in Colombia’s basins',
    'Atlas de cuencas': 'Basin Atlas',
    'Contacto Técnico': 'Technical Contact',
    'Privacidad y Custodia de Coordenadas': 'Privacy & Coordinate Stewardship',
    'Equipo Multidisciplinario': 'Multidisciplinary Team',
    'Bitácora Geoarqueológica': 'Geoarchaeological Journal',
    'Metodología Geocientífica': 'Geoscientific Methodology',
    'Catálogo Geoarqueológico': 'Geoarchaeological Catalog',
    'Cuencas y Territorios': 'Basins & Territories',
    'Alianzas Institucionales y PAP': 'Institutional Alliances & PAP',
  };

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue || !node.nodeValue.trim()) continue;
    let text = node.nodeValue;
    for (const [es, en] of Object.entries(dict)) {
      if (text.includes(es)) {
        text = text.split(es).join(en);
      }
    }
    if (text !== node.nodeValue) {
      node.nodeValue = text;
    }
  }
}

function render(scrollTop = false, moveFocus = false) {
  const { pathname, search } = getCurrentRoute();
  if (pathname === '/catalogo' || pathname === '/fosiles') {
    syncCatalogFiltersFromUrl(search);
  }
  document.documentElement.lang = state.lang;
  document.title = getPageTitle(pathname);
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    ${renderHeader(pathname, state.mobileMenuOpen, state.lang)}
    <main id="main-content" tabindex="-1">
      ${matchRoute(pathname)}
    </main>
    ${renderFooter()}
    ${renderGeoBot()}
  `;

  if (state.lang === 'en') {
    applyEnglishTranslations(app);
  }

  attachPageHandlers();

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  if (moveFocus) {
    const main = document.getElementById('main-content');
    if (main) main.focus({ preventScroll: true });
  }
}

window.addEventListener('popstate', () => render(false, false));
window.addEventListener('hashchange', () => render(false, false));

render(false, false);
