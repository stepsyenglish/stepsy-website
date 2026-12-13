// STEPSY logo built as live SVG (book, steps and text), not an image.
window.STEPSY_LOGO=(cls)=>`<svg class="lg lg-in-${cls||''}" viewBox="-70 -10 1780 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<g class="lg-book" fill="none" stroke="currentColor" stroke-width="20" stroke-linejoin="miter">
  <path class="lg-p" pathLength="1" d="M206 239 H10 V10 H176 Q206 10 206 40 V239"/>
  <path class="lg-p" pathLength="1" d="M206 239 H402 V10 H236 Q206 10 206 40"/>
  <path class="lg-p" pathLength="1" d="M206 239 V282"/>
</g>
<g fill="currentColor">
  <rect class="lg-l l1" x="56" y="58" width="106" height="21"/><rect class="lg-l l2" x="56" y="111" width="106" height="21"/><rect class="lg-l l3" x="56" y="164" width="106" height="21"/>
  <rect class="lg-l l1" x="251" y="58" width="106" height="21"/><rect class="lg-l l2" x="251" y="111" width="106" height="21"/><rect class="lg-l l3" x="251" y="164" width="106" height="21"/>
  <rect class="lg-s s1" x="160" y="278" width="61" height="22"/>
  <rect class="lg-s s2" x="121" y="300" width="60" height="24"/>
  <rect class="lg-s s3" x="82" y="324" width="60" height="24"/>
  <rect class="lg-s s4" x="43" y="348" width="60" height="24"/>
  <g class="lg-word"><text class="lg-ch c0" x="444" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">S</text><text class="lg-ch c1" x="643" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">T</text><text class="lg-ch c2" x="842" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">E</text><text class="lg-ch c3" x="1041" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">P</text><text class="lg-ch c4" x="1240" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">S</text><text class="lg-ch c5" x="1439" y="228" font-family="Montserrat,'Arial Black','Segoe UI',Helvetica,Arial,sans-serif" font-weight="900" font-size="300">Y</text></g>
  <text class="lg-tag" x="444" y="315" font-family="Montserrat,'Segoe UI',Helvetica,Arial,sans-serif" font-weight="500" font-size="74" textLength="1194" lengthAdjust="spacing">TAKE THE NEXT STEP</text>
</g></svg>`;

// fit 6 letters across the wordmark width, measured with the real font
window.STEPSY_LAYOUT=(root)=>{(root||document).querySelectorAll('svg.lg').forEach(sv=>{const ch=[...sv.querySelectorAll('.lg-ch')];if(!ch.length)return;
 ch.forEach(c=>c.setAttribute('font-size',300));const w=ch.map(c=>c.getComputedTextLength());const tot=w.reduce((a,b)=>a+b,0);if(!tot)return;
 const k=Math.min(1,(1194-5*14)/tot),fs=300*k;let x=444;ch.forEach((c,i)=>{c.setAttribute('font-size',fs);c.setAttribute('x',x);x+=w[i]*k+14})})};
