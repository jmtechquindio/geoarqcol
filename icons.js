const svgWrap = (inner, size = 18, cls = '') =>
  `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

export const brandMarkSvg = `
<svg class="brand-mark" width="38" height="38" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="2" y="2" width="36" height="36" rx="5" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.6"/>
  <path d="M6 26.5C11 24 15.5 27.5 20.5 25C25.5 22.5 29.5 25 34 23" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M6 31.5C11.5 29.5 16 32.5 21 30.5C26 28.5 30 30.5 34 29" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.65" stroke-linecap="round"/>
  <polygon points="20,7 25.5,19.5 14.5,19.5" stroke="currentColor" stroke-width="1.7" fill="currentColor" fill-opacity="0.16" stroke-linejoin="round"/>
  <line x1="20" y1="10.5" x2="20" y2="19.5" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="20" cy="15.5" r="1.4" fill="currentColor"/>
</svg>`;

export const topoArtwork = `
<svg class="topo-artwork" viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M12 180C68 145 122 195 186 155C244 118 292 145 348 110" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.22"/>
  <path d="M12 152C76 118 134 168 194 126C252 86 300 112 348 76" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.26"/>
  <path d="M12 124C82 92 146 138 202 96C258 56 308 82 348 44" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.32"/>
  <path d="M12 96C88 64 156 108 210 68C264 28 314 50 348 18" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.2"/>
  <circle cx="202" cy="96" r="4" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.55"/>
  <circle cx="202" cy="96" r="11" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.35"/>
</svg>`;

export const icons = {
  layers: (size = 18) =>
    svgWrap('<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>', size),
  compass: (size = 18) =>
    svgWrap('<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>', size),
  radar: (size = 18) =>
    svgWrap('<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><path d="M12 18h.01"/><path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/>', size),
  microscope: (size = 18) =>
    svgWrap('<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>', size),
  mountain: (size = 18) =>
    svgWrap('<path d="m8 3 4 8 5-5 5 15H2L8 3z"/><path d="M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"/>', size),
  shield: (size = 18) =>
    svgWrap('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>', size),
  mapPin: (size = 18) =>
    svgWrap('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>', size),
  clock: (size = 18) =>
    svgWrap('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>', size),
  users: (size = 18) =>
    svgWrap('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', size),
  book: (size = 18) =>
    svgWrap('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>', size),
  arrowRight: (size = 16) =>
    svgWrap('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', size),
  arrowLeft: (size = 16) =>
    svgWrap('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', size),
  check: (size = 16) =>
    svgWrap('<polyline points="20 6 9 17 4 12"/>', size),
  alert: (size = 18) =>
    svgWrap('<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>', size),
  menu: (size = 20) =>
    svgWrap('<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>', size),
  x: (size = 20) =>
    svgWrap('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', size),
  search: (size = 16) =>
    svgWrap('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', size),
  whatsapp: (size = 16) =>
    svgWrap('<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>', size),
  database: (size = 18) =>
    svgWrap('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>', size),
};
