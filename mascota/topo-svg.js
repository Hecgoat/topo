/* El Topo minimalista · genera el SVG de cada pose.
   Uso: topoSVG('capitan') → texto SVG. Poses: capitan, saludo, gol, topo, pensando, triste.
   Opciones: {lid:0..1 (1 abierto), look:[x,y], anim:true (clases para animar con CSS)} */
(function(root){
const RED='#ff3b30',RED2='#c9261c',EYE='#ff8d80',DARK='#141414',BROW='#a51f17',KIT='#1d7a46',KIT2='#145a33',WHITE='#f6f6f2',LINE='#8f1a12';
const ARMS={
 cross:['M132 108C142 126 122 142 80 146','M68 108C57 129 86 152 124 152'],
 up:['M132 108C147 96 153 76 151 54','M68 108C53 96 47 76 49 54'],
 wave:['M132 108C148 99 158 84 160 62','M68 108C58 122 56 140 59 157'],
 down:['M132 108C142 122 144 140 141 157','M68 108C58 122 56 140 59 157'],
 chin:['M132 108C147 127 130 124 113 106','M68 108C57 129 86 152 124 152'],
 card:['M132 108C150 100 160 82 158 62','M68 108C53 117 51 133 64 140']};
const MOUTH={
 smile:'<path d="M88 85Q100 95 112 85" class="ln"/>',
 grin:'<path d="M84 83Q100 100 116 83Z" fill="#3a0a05"/><path d="M84 83Q100 100 116 83" class="ln"/>',
 open:'<ellipse cx="100" cy="89" rx="9" ry="8" fill="#3a0a05"/><ellipse cx="100" cy="93.5" rx="5" ry="2.6" fill="#ff8b84"/>',
 smirk:'<path d="M89 89Q102 92 113 81" class="ln"/>',
 flat:'<path d="M92 89L109 88" class="ln"/>',
 frown:'<path d="M88 93Q100 83 112 93" class="ln"/>'};
const POSES={
 capitan:{arms:'cross',mouth:'smile',brow:[[0,8],[0,8]],lid:.8,tilt:0,look:[0,0],head:0},
 saludo:{arms:'wave',mouth:'grin',brow:[[2,-10],[2,-10]],lid:1,tilt:0,look:[0,0],head:5},
 gol:{arms:'up',mouth:'open',brow:[[4,-16],[4,-16]],lid:1,tilt:0,look:[0,-.4],head:0,jump:1},
 topo:{arms:'card',mouth:'smirk',brow:[[3,-18],[-1,20]],lid:.55,tilt:-14,look:[-.6,0],head:8,glasses:1,card:1},
 pensando:{arms:'chin',mouth:'flat',brow:[[3,-14],[0,4]],lid:.72,tilt:0,look:[.6,-.8],head:-7},
 triste:{arms:'down',mouth:'frown',brow:[[1,-24],[1,-24]],lid:.55,tilt:18,look:[0,.7],head:0,droop:1}};
function topoSVG(name,o){o=o||{};const P=POSES[name]||POSES.capitan,uid=o.id||name;
 const lid=o.lid!=null?o.lid:P.lid,look=o.look||P.look,jy=P.jump?-16:0;
 const eye=(cx,s)=>{const [by,ba]=P.brow[s>0?0:1];const cover=(1-lid)*24;
  return `<g class="eye">
   <clipPath id="e${uid}${s}"><circle cx="${cx}" cy="64" r="11"/></clipPath>
   <circle cx="${cx}" cy="64" r="11.5" fill="${LINE}" opacity=".35"/><circle cx="${cx}" cy="64" r="11" fill="url(#ge${uid})"/>
   <circle cx="${cx+look[0]*3.5}" cy="${64+look[1]*3.5}" r="5" fill="${DARK}"/><circle cx="${cx+look[0]*3.5+1.8}" cy="${64+look[1]*3.5-1.8}" r="1.6" fill="#fff"/>
   <g clip-path="url(#e${uid}${s})"><rect class="lid" x="${cx-13}" y="${53-1}" width="26" height="${cover+1}" fill="${RED}" transform="rotate(${s*P.tilt} ${cx} 64)"/>${o.anim?`<rect class="bl" x="${cx-13}" y="52" width="26" height="25" fill="${RED}"/>`:''}</g>
   <path d="M${cx-9} ${48-by}L${cx+9} ${48-by}" stroke="${BROW}" stroke-width="4" stroke-linecap="round" transform="rotate(${-s*ba} ${cx} ${48-by})"/></g>`};
 const [ar,al]=ARMS[P.arms];
 const endOf=d=>d.trim().split(/[ CL]/).slice(-2).map(Number);
 const hands=[ar,al].map(d=>{const [x,y]=endOf(d.replace(/[A-Z]/g,' '));return `<circle cx="${x}" cy="${y}" r="6.8" fill="${LINE}"/><circle cx="${x}" cy="${y}" r="6" fill="${RED}"/><circle cx="${x+3.6}" cy="${y-3.4}" r="2.6" fill="${RED}" stroke="${LINE}" stroke-width=".8"/><circle cx="${x-1.6}" cy="${y-1.8}" r="1.6" fill="#fff" opacity=".35"/>`});
 const antenna=P.droop?'M100 37C102 26 109 17 120 18C129 19 130 30 123 33':'M100 37C100 26 101 16 100 9C99 2 88 0 84 7';
 const glasses=P.glasses?`<g class="glasses"><rect x="71" y="55" width="28" height="19" rx="8" fill="${DARK}"/><rect x="101" y="55" width="28" height="19" rx="8" fill="${DARK}"/><path d="M99 60L101 60M71 60L64 57M129 60L136 57" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/><path d="M76 60L82 58M106 60L112 58" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>`:'';
 const card=P.card?`<g class="card"><rect x="150" y="27" width="20" height="28" rx="3" fill="${RED}" stroke="${DARK}" stroke-width="2.5" transform="rotate(12 160 41)"/></g>`:'';
 const conf=P.jump?`<g class="confetti">${[[40,30,RED],[160,24,KIT],[28,90,'#ffd60a'],[172,96,RED],[54,14,'#ffd60a'],[150,8,KIT]].map(([x,y,c],i)=>`<rect x="${x}" y="${y}" width="6" height="10" rx="1.5" fill="${c}" transform="rotate(${i*37} ${x+3} ${y+5})"/>`).join('')}</g>`:'';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" class="topo pose-${name}" role="img" aria-label="El Topo: ${name}">
 <style>.ln{fill:none;stroke:${DARK};stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.lb{fill:none;stroke:${RED};stroke-width:10;stroke-linecap:round}.lo{fill:none;stroke:${LINE};stroke-linecap:round}</style>
 <ellipse cx="100" cy="233" rx="${P.jump?30:42}" ry="5.5" fill="#000" opacity=".22"/>${conf}
 <g class="char" transform="translate(0 ${jy})">
  <defs>
   <radialGradient id="gh${uid}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ff7a6b"/><stop offset=".55" stop-color="${RED}"/><stop offset="1" stop-color="${RED2}"/></radialGradient>
   <radialGradient id="gb${uid}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#36a868"/><stop offset=".6" stop-color="${KIT}"/><stop offset="1" stop-color="#0f4a2a"/></radialGradient>
   <radialGradient id="ge${uid}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffc2b8"/><stop offset="1" stop-color="${EYE}"/></radialGradient>
  </defs>
  <path class="lo" d="M86 202L81 225M114 202L119 225" stroke-width="11"/><path class="lb" d="M86 202L81 225M114 202L119 225" stroke-width="9"/>
  <path d="M84 219h-8M124 219h-8" stroke="${KIT}" stroke-width="5" stroke-linecap="round"/>
  <g><path d="M67 229c0-6 6-9 13-8 6 1 9 4 9 8z" fill="${WHITE}" stroke="#c9c9c2" stroke-width="1"/><path d="M66 229h24v3H66z" fill="${KIT}" rx="1.5"/><path d="M75 222l4 3M78 221l4 3" stroke="#bdbdb6" stroke-width="1.2"/></g>
  <g><path d="M133 229c0-6-6-9-13-8-6 1-9 4-9 8z" fill="${WHITE}" stroke="#c9c9c2" stroke-width="1"/><path d="M110 229h24v3h-24z" fill="${KIT}"/><path d="M125 222l-4 3M122 221l-4 3" stroke="#bdbdb6" stroke-width="1.2"/></g>
  <clipPath id="b${uid}"><ellipse cx="100" cy="156" rx="45" ry="52"/></clipPath>
  <ellipse cx="100" cy="157" rx="46.5" ry="53.5" fill="#0c3d22"/>
  <ellipse cx="100" cy="156" rx="45" ry="52" fill="url(#gb${uid})"/>
  <g clip-path="url(#b${uid})"><rect x="50" y="172" width="100" height="40" fill="${KIT2}"/><rect x="50" y="170" width="100" height="4" fill="${WHITE}"/><path d="M84 104q16 14 32 0v6q-16 12-32 0z" fill="${WHITE}"/><rect x="118" y="122" width="9" height="12" rx="1.5" fill="${RED}" transform="rotate(-10 122 128)"/><ellipse cx="82" cy="136" rx="14" ry="22" fill="#fff" opacity=".08"/></g>
  <g class="arm-l"><path class="lo" d="${al}" stroke-width="11"/><path class="lb" d="${al}" stroke-width="9"/>${hands[1]}</g>
  <ellipse cx="100" cy="106" rx="34" ry="7.5" fill="none" stroke="${LINE}" stroke-width="11"/><ellipse cx="100" cy="106" rx="34" ry="7.5" fill="none" stroke="${RED}" stroke-width="9"/><path d="M72 103q28-8 56 0" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2.5" stroke-linecap="round"/>
  <g class="head" transform="rotate(${P.head} 100 104)">
   <g class="antenna"><path d="${antenna}" fill="none" stroke="${LINE}" stroke-width="9" stroke-linecap="round"/><path d="${antenna}" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><path d="M98 34C98 26 99 18 98 12" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/></g>
   <circle cx="100" cy="70.5" r="37.3" fill="${LINE}"/><circle cx="100" cy="70" r="36" fill="url(#gh${uid})"/>
   <ellipse cx="86" cy="48" rx="13" ry="7" fill="#fff" opacity=".28" transform="rotate(-25 86 48)"/>
   <ellipse cx="76" cy="80" rx="7" ry="4.5" fill="#ff8a7a" opacity=".55"/><ellipse cx="124" cy="80" rx="7" ry="4.5" fill="#ff8a7a" opacity=".55"/>
   ${eye(85,-1)}${eye(115,1)}${MOUTH[P.mouth]}${glasses}
  </g>
  <g class="arm-r"><path class="lo" d="${ar}" stroke-width="11"/><path class="lb" d="${ar}" stroke-width="9"/><path d="${ar}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2.5" stroke-linecap="round" transform="translate(-1.5 -1.5)"/>${hands[0]}${card}</g>
 </g></svg>`}
topoSVG.POSES=Object.keys(POSES);
if(typeof module!=='undefined')module.exports=topoSVG;else root.topoSVG=topoSVG;
})(this);
