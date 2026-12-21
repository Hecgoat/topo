// Una misma camiseta para el selector de juegos y la presentación del jugador.
(()=>{
  const svg=`<svg viewBox="0 0 320 304" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <path id="kit-shape" d="M123 13Q160 21 197 13L261 33Q273 37 279 49L312 113 258 138 249 120 251 282Q161 300 69 282L71 120 62 138 8 113 41 49Q47 37 59 33Z"/>
      <clipPath id="kit-edge"><use href="#kit-shape"/></clipPath>
      <pattern id="kit-knit" width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M0 0l2 2 2-2" fill="none" stroke="#001711" opacity=".2" stroke-width=".9"/>
      </pattern>
      <pattern id="kit-stripe" width="22" height="16" patternUnits="userSpaceOnUse" x="4">
        <path d="M0 0V16" stroke="#250009" opacity=".14" stroke-width="10"/>
      </pattern>
      <linearGradient id="kit-volume">
        <stop stop-opacity=".33"/><stop offset=".17" stop-opacity="0"/><stop offset=".22" stop-opacity=".34"/>
        <stop offset=".28" stop-color="white" stop-opacity=".11"/><stop offset=".38" stop-opacity=".06"/>
        <stop offset=".58" stop-color="white" stop-opacity=".11"/><stop offset=".72" stop-opacity=".07"/>
        <stop offset=".78" stop-opacity=".29"/><stop offset=".82" stop-color="white" stop-opacity=".1"/><stop offset="1" stop-opacity=".36"/>
      </linearGradient>
      <linearGradient id="kit-fall" x2="0" y2="1">
        <stop stop-color="#fff" stop-opacity=".38"/><stop offset=".17" stop-opacity="0"/>
        <stop offset=".72" stop-opacity="0"/><stop offset="1" stop-opacity=".17"/>
      </linearGradient>
    </defs>
    <use href="#kit-shape" fill="var(--fabric)"/>
    <g clip-path="url(#kit-edge)">
      <use href="#kit-shape" fill="url(#kit-stripe)"/>
      <path fill="#26030b" opacity=".35" d="M65 88L48 120 72 150V268L85 285 75 94ZM255 88L272 120 248 150V268L235 285 245 94Z"/>
      <path d="M-2 111L70 78 71 120 43 160ZM322 111L250 78 249 120 277 160Z" fill="var(--trim)"/>
      <path d="M1 105L70 73M319 105L250 73M106 15Q69 48 70 125M214 15Q251 48 250 125" fill="none" stroke="var(--trim)" stroke-width="2.5"/>
      <path d="M60 29L113 12M260 29L207 12M60 38L113 21M260 38L207 21" stroke="var(--trim)" stroke-width="6"/>
      <path d="M105 6Q160 64 215 6Z" fill="var(--trim)"/>
      <path d="M126 14Q160 39 194 14Z" fill="#091713"/>
      <path d="M70 128L121 174 70 144M249 110L218 160 249 132M71 270L193 242 71 260M249 261L197 252 249 270" opacity=".09"/>
      <path d="M66 274Q160 292 254 274M66 269Q160 287 254 269" fill="none" stroke="var(--trim)" stroke-width="2" opacity=".75"/>
      <g fill="var(--print)" text-anchor="middle" font-family="Archivo,Arial,sans-serif" font-weight="900">
        <text id="print-name" x="160" y="91" font-size="22" letter-spacing="2">TOPO</text>
        <text id="print-num" x="160" y="218" font-size="127" font-stretch="condensed" letter-spacing="-7">10</text>
        <path d="M155 43h10v10h-10Z" transform="rotate(12 160 49)"/>
      </g>
      <g fill="var(--print)" opacity=".85" transform="translate(160,253)">
        <path d="M-18 -3l2 6 6 -2 -4 5 3 6 -6 -4 -5 4 2 -6 -5 -4 6 2zM0 -8l2 6 6 0 -5 4 2 6 -5 -4 -5 4 2 -6 -5 -4 6 0zM18 -3l2 6 6 -2 -5 4 2 6 -5 -4 -6 4 3 -6 -4 -5 6 2z"/>
      </g>
      <use href="#kit-shape" fill="url(#kit-knit)"/><use href="#kit-shape" fill="url(#kit-volume)"/>
      <use href="#kit-shape" fill="url(#kit-fall)"/>
    </g></svg>`;
  window.careerShirt=svg;
  const cover=document.querySelector('.cover-carrera .kit-preview');
  if(cover)cover.innerHTML=svg;
})();
