export type VideoTypeId =
  | '3d_realistic'
  | '2_5d_parallax'
  | 'cartoon_2d'
  | 'cinematic_infographic';

type SceneVisualTheme =
  | 'space'
  | 'monument'
  | 'tech'
  | 'science'
  | 'nature'
  | 'economy'
  | 'studio';

type SceneVisualSubject =
  | 'chandrayaan'
  | 'rocket'
  | 'moon'
  | 'tajmahal'
  | 'fort'
  | 'temple'
  | 'ai_chip'
  | 'robot'
  | 'smartphone'
  | 'upi'
  | 'dna'
  | 'brain'
  | 'atom'
  | 'medical'
  | 'river'
  | 'forest'
  | 'mountain'
  | 'ocean'
  | 'solar'
  | 'bank'
  | 'stock'
  | 'currency'
  | 'farm'
  | 'education'
  | 'recruitment'
  | 'sports'
  | 'generic';

function detectSceneTheme(combinedText: string): SceneVisualTheme {
  const t = combinedText.toLowerCase().replace(/\s+/g, ' ').trim();
  const hasH = (...w: string[]) => w.some((x) => t.includes(x));
  const hasE = (...w: string[]) =>
    w.some((x) =>
      new RegExp(`(^|[^a-z0-9])${x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[^a-z0-9])`, 'i').test(t)
    );

  if (hasH('अंतरिक्ष','चांद','चंद्रयान','ब्लैक होल','सौर','तारा','ब्रह्मांड','रॉकेट') ||
      hasE('space','moon','planet','rocket','black hole','isro','star','galaxy','mars'))
    return 'space';

  if (hasH('ताजमहल','किला','मंदिर','इतिहास','मुगल','आगरा','दिल्ली','स्मारक','विरासत') ||
      hasE('taj mahal','monument','history','heritage','fort','temple','palace'))
    return 'monument';

  if (hasH('एआई','तकनीक','डिजिटल','यूपीआई','न्यूरल','रोबोट','इंटरनेट','मोबाइल','साइबर','चिप','कंप्यूटर') ||
      hasE('ai','artificial intelligence','tech','technology','digital','upi','computer','neural','robot','cyber','chip','internet','mobile','software','hardware'))
    return 'tech';

  if (hasH('विज्ञान','डीएनए','चिकित्सा','परमाणु','भौतिक','रसायन','कोशिका','मस्तिष्क','प्रयोगशाला') ||
      hasE('science','dna','medical','medicine','physics','chemistry','cell','brain','doctor','laboratory','lab','research'))
    return 'science';

  if (hasH('सुबह','स्वास्थ्य','योग','धूप','जल','नदी','पर्वत','हिमालय','जंगल','पेड़','प्रकृति','पर्यावरण','जलवायु','पृथ्वी','किसान','खेती','कृषि','फसल') ||
      hasE('morning','health','yoga','nature','sunlight','water','river','mountain','forest','tree','climate','earth','environment','wildlife','ocean','farmer','farming','agriculture','crop'))
    return 'nature';

  if (hasH('अर्थव्यवस्था','बैंक','व्यापार','बाज़ार','बाजार','रुपये','बजट','पैसा','वित्त','महंगाई','शेयर बाजार','नौकरी','भर्ती','रोजगार') ||
      hasE('economy','bank','business','market','money','budget','finance','financial','growth','investment','stock market','inflation','currency','recruitment','vacancy','employment'))
    return 'economy';

  return 'studio';
}

function detectSceneSubject(combinedText: string): SceneVisualSubject {
  const t = combinedText.toLowerCase().replace(/\s+/g, ' ').trim();
  const hasH = (...w: string[]) => w.some((x) => t.includes(x));
  const hasE = (...w: string[]) =>
    w.some((x) =>
      new RegExp(`(^|[^a-z0-9])${x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[^a-z0-9])`, 'i').test(t)
    );

  if (hasH('चंद्रयान','चंद्र मिशन') || hasE('chandrayaan','lunar mission')) return 'chandrayaan';
  if (hasH('रॉकेट','प्रक्षेपण यान') || hasE('rocket','launch vehicle')) return 'rocket';
  if (hasH('चांद','चंद्रमा') || hasE('moon','lunar surface')) return 'moon';
  if (hasH('ताजमहल') || hasE('taj mahal')) return 'tajmahal';
  if (hasH('किला','लाल किला') || hasE('fort','red fort')) return 'fort';
  if (hasH('मंदिर','मस्जिद','गुरुद्वारा') || hasE('temple','mosque','gurudwara')) return 'temple';
  if (hasH('एआई चिप','सेमीकंडक्टर') || hasE('ai chip','semiconductor','microchip')) return 'ai_chip';
  if (hasH('रोबोट','रोबोटिक्स') || hasE('robot','robotics')) return 'robot';
  if (hasH('स्मार्टफोन','मोबाइल फोन') || hasE('smartphone','mobile phone','iphone')) return 'smartphone';
  if (hasH('यूपीआई','डिजिटल भुगतान','क्यूआर कोड') || hasE('upi','digital payment','qr code')) return 'upi';
  if (hasH('डीएनए','जीन','आनुवंशिक') || hasE('dna','genetics','gene')) return 'dna';
  if (hasH('मस्तिष्क','दिमाग') || hasE('brain','neuron','neurons')) return 'brain';
  if (hasH('परमाणु','नाभिक','इलेक्ट्रॉन') || hasE('atom','atomic','electron','nucleus')) return 'atom';
  if (hasH('अस्पताल','डॉक्टर','चिकित्सा','दवा') || hasE('hospital','doctor','medical treatment','medicine')) return 'medical';
  if (hasH('किसान','खेती','कृषि','फसल','ट्रैक्टर') || hasE('farmer','farming','agriculture','crop','tractor')) return 'farm';
  if (hasH('नदी','गंगा','यमुना') || hasE('river','waterfall','ganges','yamuna')) return 'river';
  if (hasH('जंगल','वन','वर्षावन') || hasE('forest','rainforest','jungle','woodland')) return 'forest';
  if (hasH('पर्वत','पहाड़','हिमालय') || hasE('mountain','himalaya','mountain range')) return 'mountain';
  if (hasH('समुद्र','महासागर') || hasE('ocean','sea','marine life')) return 'ocean';
  if (hasH('सौर ऊर्जा','सोलर पैनल') || hasE('solar energy','solar panel','solar power')) return 'solar';
  if (hasH('सरकारी नौकरी','नौकरी','भर्ती','वैकेंसी','रोजगार','नियुक्ति','अप्रेंटिस') || hasE('recruitment','vacancy','employment','career','government job','apprenticeship','admit card')) return 'recruitment';
  if (hasH('परीक्षा','छात्र','विद्यार्थी','स्कूल','कॉलेज','पढ़ाई') || hasE('exam','student','school','college','education','textbook')) return 'education';
  if (hasH('खेल','क्रिकेट','फुटबॉल','बैडमिंटन') || hasE('sports','athlete','cricket','football','badminton')) return 'sports';
  if (hasH('बैंक','बैंकिंग') || hasE('bank','banking')) return 'bank';
  if (hasH('शेयर बाजार','स्टॉक मार्केट','सेंसेक्स','निफ्टी') || hasE('stock market','share market','sensex','nifty')) return 'stock';
  if (hasH('रुपया','रुपये','मुद्रा','करेंसी') || hasE('currency','rupee','dollar','foreign exchange')) return 'currency';
  return 'generic';
}

// ─── THEME BACKGROUNDS ──────────────────────────────────────────────────────

function build3DSpaceLayer(w: number, h: number, n: number): string {
  const shiftX = ((n % 3) - 1) * Math.round(w * 0.06);
  const cx = Math.round(w * 0.5) + shiftX;
  const cy = Math.round(h * 0.4);
  const r  = Math.round(Math.min(w, h) * 0.22);
  const satX = cx + Math.round(r * (n % 2 === 0 ? -1.45 : 1.42));
  const satY = cy - Math.round(r * 0.72);

  // 100 varied stars with size/opacity variation
  const stars = Array.from({ length: 100 }, (_, i) => {
    const sx = ((i * 173 + n * 97) % (w - 40)) + 20;
    const sy = ((i * 251 + n * 61) % Math.round(h * 0.82)) + 20;
    const sr = i % 11 === 0 ? 3.2 : i % 5 === 0 ? 2.0 : i % 3 === 0 ? 1.5 : 0.9;
    const op = (0.2 + (i % 7) * 0.11).toFixed(2);
    return `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#E2E8F0" fill-opacity="${op}"/>`;
  }).join('');

  // Milky Way band — wide tilted ellipse of semi-transparent color
  const mwY = Math.round(h * 0.35);

  // Comet with tail
  const cometX = Math.round(w * (n % 2 === 0 ? 0.78 : 0.18));
  const cometY = Math.round(h * 0.14);
  const tailLen = Math.round(w * 0.14);
  const tailDx = n % 2 === 0 ? -tailLen : tailLen;

  // Distant small second planet
  const p2X = cx + Math.round(r * (n % 2 === 0 ? 1.85 : -1.78));
  const p2Y = cy + Math.round(r * 0.42);
  const p2R = Math.round(r * 0.09);

  return `
    <defs>
      <radialGradient id="nebulaGlow" cx="50%" cy="38%" r="72%">
        <stop offset="0%" stop-color="#1E40AF" stop-opacity="0.60"/>
        <stop offset="45%" stop-color="#0B142C" stop-opacity="0.94"/>
        <stop offset="100%" stop-color="#020617"/>
      </radialGradient>
      <radialGradient id="atmosphereBloom" cx="50%" cy="50%" r="50%">
        <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.44"/>
        <stop offset="80%" stop-color="#2563EB" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="planetSphere" cx="30%" cy="26%" r="74%">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="22%" stop-color="#CBD5E1"/>
        <stop offset="52%" stop-color="#475569"/>
        <stop offset="78%" stop-color="#0F172A"/>
        <stop offset="100%" stop-color="#020617"/>
      </radialGradient>
      <radialGradient id="specGloss" cx="28%" cy="22%" r="45%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.60"/>
        <stop offset="50%" stop-color="#93C5FD" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="satSphere" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#FDBA74"/>
        <stop offset="55%" stop-color="#EA580C"/>
        <stop offset="100%" stop-color="#431407"/>
      </radialGradient>
      <radialGradient id="p2Sphere" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#A5B4FC"/>
        <stop offset="60%" stop-color="#4338CA"/>
        <stop offset="100%" stop-color="#1E1B4B"/>
      </radialGradient>
      <filter id="softBlur"><feGaussianBlur stdDeviation="28"/></filter>
      <filter id="cometBlur"><feGaussianBlur stdDeviation="4"/></filter>
    </defs>
    <rect width="${w}" height="${h}" fill="#020617"/>
    <rect width="${w}" height="${h}" fill="url(#nebulaGlow)"/>
    <!-- Milky Way band -->
    <ellipse cx="${Math.round(w*0.5)}" cy="${mwY}" rx="${Math.round(w*0.72)}" ry="${Math.round(h*0.09)}"
      transform="rotate(-18 ${Math.round(w*0.5)} ${mwY})"
      fill="#3B4F8A" fill-opacity="0.18"/>
    ${stars}
    <!-- Comet -->
    <line x1="${cometX}" y1="${cometY}" x2="${cometX+tailDx}" y2="${cometY+Math.round(tailLen*0.38)}"
      stroke="#E0F2FE" stroke-width="2.5" stroke-opacity="0.55" filter="url(#cometBlur)"/>
    <circle cx="${cometX}" cy="${cometY}" r="4" fill="#FFFFFF" fill-opacity="0.9"/>
    <!-- Planet nebula halo -->
    <ellipse cx="${cx}" cy="${cy}" rx="${Math.round(r*2.1)}" ry="${Math.round(r*0.55)}"
      fill="#3B82F6" fill-opacity="0.22" filter="url(#softBlur)"/>
    <circle cx="${cx}" cy="${cy}" r="${Math.round(r*1.38)}" fill="url(#atmosphereBloom)"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#planetSphere)"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#specGloss)"/>
    <!-- Surface crater marks -->
    <ellipse cx="${cx - Math.round(r*0.28)}" cy="${cy - Math.round(r*0.14)}"
      rx="${Math.round(r*0.16)}" ry="${Math.round(r*0.11)}"
      fill="#1E293B" fill-opacity="0.45" stroke="#E2E8F0" stroke-opacity="0.22" stroke-width="1.5"/>
    <ellipse cx="${cx + Math.round(r*0.18)}" cy="${cy + Math.round(r*0.18)}"
      rx="${Math.round(r*0.12)}" ry="${Math.round(r*0.085)}"
      fill="#0F172A" fill-opacity="0.55" stroke="#94A3B8" stroke-opacity="0.2" stroke-width="1"/>
    <!-- Orbital rings -->
    <ellipse cx="${cx}" cy="${cy}" rx="${Math.round(r*1.62)}" ry="${Math.round(r*0.38)}"
      transform="rotate(-14 ${cx} ${cy})" fill="none"
      stroke="#F97316" stroke-width="3.5" stroke-opacity="0.78"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${Math.round(r*1.78)}" ry="${Math.round(r*0.44)}"
      transform="rotate(-14 ${cx} ${cy})" fill="none"
      stroke="#60A5FA" stroke-width="1.8" stroke-opacity="0.42"/>
    <!-- Satellite -->
    <circle cx="${satX}" cy="${satY}" r="${Math.round(r*0.14)}" fill="url(#satSphere)"/>
    <!-- Distant planet -->
    <circle cx="${p2X}" cy="${p2Y}" r="${p2R}" fill="url(#p2Sphere)"/>
  `;
}

function build3DMonumentLayer(w: number, h: number, n: number): string {
  const cx   = Math.round(w * 0.5);
  const baseY= Math.round(h * 0.58);
  const domeR= Math.round(Math.min(w, h) * 0.15);
  const towerH = Math.round(domeR * 1.6);
  const sunShift = (n % 2 === 0 ? 1 : -1) * Math.round(w * 0.14);

  // Extra stars in sky
  const stars = Array.from({ length: 28 }, (_, i) => {
    const sx = ((i * 211 + n * 83) % (w - 60)) + 30;
    const sy = ((i * 137 + n * 53) % Math.round(h * 0.42)) + 20;
    const sr = i % 5 === 0 ? 1.8 : 1.0;
    return `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#FDE68A" fill-opacity="${(0.3 + i%4*0.15).toFixed(2)}"/>`;
  }).join('');

  // Outer minarets (further left/right)
  const outerMX1 = cx - Math.round(domeR * 3.2);
  const outerMX2 = cx + Math.round(domeR * 3.2);
  const outerMH  = Math.round(towerH * 0.70);

  // Water ripple lines
  const ripples = Array.from({ length: 4 }, (_, i) => {
    const ry = baseY + 24 + i * 18;
    const rw = Math.round(domeR * (2.2 - i * 0.22));
    return `<ellipse cx="${cx}" cy="${ry}" rx="${rw}" ry="${6 - i}" fill="none"
      stroke="#93C5FD" stroke-opacity="${(0.28 - i * 0.05).toFixed(2)}" stroke-width="1.5"/>`;
  }).join('');

  return `
    <defs>
      <linearGradient id="heritageSky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#040814"/>
        <stop offset="40%" stop-color="#1E3A8A"/>
        <stop offset="68%" stop-color="#D97706" stop-opacity="0.60"/>
        <stop offset="100%" stop-color="#050814"/>
      </linearGradient>
      <radialGradient id="marbleDome" cx="34%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#FFFBEB"/>
        <stop offset="42%" stop-color="#FDE68A"/>
        <stop offset="78%" stop-color="#94A3B8"/>
        <stop offset="100%" stop-color="#1E293B"/>
      </radialGradient>
      <linearGradient id="marbleWall" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="55%" stop-color="#CBD5E1"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <linearGradient id="waterReflect" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#030712"/>
      </linearGradient>
      <filter id="goldBlur"><feGaussianBlur stdDeviation="30"/></filter>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#heritageSky)"/>
    ${stars}
    <!-- Sun glow -->
    <circle cx="${cx+sunShift}" cy="${baseY-towerH}" r="${Math.round(domeR*1.9)}"
      fill="#F59E0B" fill-opacity="0.34" filter="url(#goldBlur)"/>
    <!-- Outer minarets -->
    <rect x="${outerMX1-10}" y="${baseY-outerMH}" width="20" height="${outerMH}"
      rx="4" fill="url(#marbleWall)"/>
    <path d="M ${outerMX1-14} ${baseY-outerMH} Q ${outerMX1} ${baseY-outerMH-28} ${outerMX1+14} ${baseY-outerMH}" fill="#FDE68A"/>
    <rect x="${outerMX2-10}" y="${baseY-outerMH}" width="20" height="${outerMH}"
      rx="4" fill="url(#marbleWall)"/>
    <path d="M ${outerMX2-14} ${baseY-outerMH} Q ${outerMX2} ${baseY-outerMH-28} ${outerMX2+14} ${baseY-outerMH}" fill="#FDE68A"/>
    <!-- Inner minarets -->
    <rect x="${cx-Math.round(domeR*2.2)}" y="${baseY-Math.round(towerH*0.82)}" width="22" height="${Math.round(towerH*0.82)}"
      rx="4" fill="url(#marbleWall)"/>
    <rect x="${cx+Math.round(domeR*2.2)-22}" y="${baseY-Math.round(towerH*0.82)}" width="22" height="${Math.round(towerH*0.82)}"
      rx="4" fill="url(#marbleWall)"/>
    <!-- Main dome -->
    <circle cx="${cx}" cy="${baseY-Math.round(domeR*1.18)}" r="${domeR}" fill="url(#marbleDome)"/>
    <polygon points="${cx-5},${baseY-Math.round(domeR*2.15)} ${cx+5},${baseY-Math.round(domeR*2.15)} ${cx},${baseY-Math.round(domeR*2.52)}" fill="#FBBF24"/>
    <!-- Platform wall -->
    <rect x="${cx-Math.round(domeR*1.45)}" y="${baseY-Math.round(domeR*1.15)}"
      width="${Math.round(domeR*2.9)}" height="${Math.round(domeR*1.15)}" rx="6" fill="url(#marbleWall)"/>
    <!-- Arch entrance -->
    <path d="M ${cx-Math.round(domeR*0.45)} ${baseY} L ${cx-Math.round(domeR*0.45)} ${baseY-Math.round(domeR*0.65)}
      Q ${cx} ${baseY-Math.round(domeR*1.05)} ${cx+Math.round(domeR*0.45)} ${baseY-Math.round(domeR*0.65)}
      L ${cx+Math.round(domeR*0.45)} ${baseY} Z" fill="#0F172A"/>
    <!-- Water & ripples -->
    <rect x="0" y="${baseY}" width="${w}" height="${h-baseY}" fill="url(#waterReflect)"/>
    ${ripples}
    <line x1="0" y1="${baseY}" x2="${w}" y2="${baseY}" stroke="#FBBF24" stroke-opacity="0.45" stroke-width="2"/>
  `;
}

function build3DTechLayer(w: number, h: number, n: number): string {
  const cx = Math.round(w * 0.5);
  const cy = Math.round(h * 0.4);
  const s  = Math.round(Math.min(w, h) * 0.15);
  const horizonY = Math.round(h * 0.56);
  const offset = n % 2 === 0 ? 14 : -14;

  // Hexagonal grid pattern
  const hexSize = Math.round(w * 0.055);
  const hexes: string[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      const hx = Math.round(w * 0.08) + col * Math.round(hexSize * 1.72) + (row % 2) * Math.round(hexSize * 0.86);
      const hy = horizonY + 20 + row * Math.round(hexSize * 1.5);
      if (hy > h + hexSize) continue;
      const pts = Array.from({length:6},(_,i)=>{
        const a = (Math.PI/3)*i - Math.PI/6;
        return `${hx+Math.round(hexSize*Math.cos(a))},${hy+Math.round(hexSize*Math.sin(a))}`;
      }).join(' ');
      const op = (0.06 + (row + col) % 4 * 0.04).toFixed(2);
      hexes.push(`<polygon points="${pts}" fill="none" stroke="#2563EB" stroke-opacity="${op}" stroke-width="1"/>`);
    }
  }

  // Perspective grid lines
  const gridLines = Array.from({ length: 12 }, (_, i) => {
    const xBottom = Math.round((w / 11) * i);
    return `<line x1="${cx}" y1="${horizonY}" x2="${xBottom}" y2="${h}"
      stroke="#2563EB" stroke-opacity="0.28" stroke-width="1.5"/>`;
  }).join('');

  const hGrid = Array.from({ length: 7 }, (_, i) => {
    const yPos = horizonY + Math.round(((h - horizonY) / 7) * i);
    return `<line x1="0" y1="${yPos}" x2="${w}" y2="${yPos}"
      stroke="#3B82F6" stroke-opacity="0.20" stroke-width="1.5"/>`;
  }).join('');

  // Circuit trace lines from cube to nodes
  const node1X = cx - Math.round(s * 1.8); const node1Y = cy - 30;
  const node2X = cx + Math.round(s * 1.8); const node2Y = cy + 20;
  const node3X = cx - Math.round(s * 0.5); const node3Y = cy + Math.round(s * 1.8);

  return `
    <defs>
      <linearGradient id="techSky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#020617"/>
        <stop offset="55%" stop-color="#0B1736"/>
        <stop offset="100%" stop-color="#040814"/>
      </linearGradient>
      <radialGradient id="coreGlow" cx="50%" cy="40%" r="50%">
        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.60"/>
        <stop offset="55%" stop-color="#2563EB" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#93C5FD"/><stop offset="100%" stop-color="#2563EB"/>
      </linearGradient>
      <linearGradient id="cubeLeft" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1D4ED8"/><stop offset="100%" stop-color="#0F172A"/>
      </linearGradient>
      <linearGradient id="cubeRight" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FB923C"/><stop offset="100%" stop-color="#7C2D12"/>
      </linearGradient>
      <filter id="techBlur"><feGaussianBlur stdDeviation="26"/></filter>
      <filter id="nodeGlow"><feGaussianBlur stdDeviation="8"/></filter>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#techSky)"/>
    <rect width="${w}" height="${h}" fill="url(#coreGlow)"/>
    ${gridLines}${hGrid}
    ${hexes.join('')}
    <!-- Core glow -->
    <circle cx="${cx+offset}" cy="${cy}" r="${Math.round(s*1.9)}"
      fill="#3B82F6" fill-opacity="0.22" filter="url(#techBlur)"/>
    <!-- 3D Cube -->
    <polygon points="${cx+offset},${cy-s} ${cx+offset+s},${cy-Math.round(s*0.45)} ${cx+offset},${cy+Math.round(s*0.1)} ${cx+offset-s},${cy-Math.round(s*0.45)}"
      fill="url(#cubeTop)" stroke="#BFDBFE" stroke-width="2"/>
    <polygon points="${cx+offset-s},${cy-Math.round(s*0.45)} ${cx+offset},${cy+Math.round(s*0.1)} ${cx+offset},${cy+Math.round(s*1.15)} ${cx+offset-s},${cy+Math.round(s*0.6)}"
      fill="url(#cubeLeft)" stroke="#3B82F6" stroke-width="2"/>
    <polygon points="${cx+offset+s},${cy-Math.round(s*0.45)} ${cx+offset},${cy+Math.round(s*0.1)} ${cx+offset},${cy+Math.round(s*1.15)} ${cx+offset+s},${cy+Math.round(s*0.6)}"
      fill="url(#cubeRight)" stroke="#FDBA74" stroke-width="2"/>
    <!-- Circuit traces -->
    <polyline points="${node1X},${node1Y} ${node1X+Math.round(s*0.6)},${node1Y} ${node1X+Math.round(s*0.6)},${cy} ${cx+offset},${cy}"
      fill="none" stroke="#60A5FA" stroke-opacity="0.55" stroke-width="2"/>
    <polyline points="${node2X},${node2Y} ${node2X-Math.round(s*0.5)},${node2Y} ${node2X-Math.round(s*0.5)},${cy} ${cx+offset},${cy}"
      fill="none" stroke="#F97316" stroke-opacity="0.55" stroke-width="2"/>
    <polyline points="${node3X},${node3Y} ${node3X},${cy+Math.round(s*1.1)} ${cx+offset},${cy+Math.round(s*1.15)}"
      fill="none" stroke="#34D399" stroke-opacity="0.45" stroke-width="2"/>
    <!-- Glowing nodes -->
    <circle cx="${node1X}" cy="${node1Y}" r="18" fill="#38BDF8" fill-opacity="0.3" filter="url(#nodeGlow)"/>
    <circle cx="${node1X}" cy="${node1Y}" r="12" fill="#38BDF8"/>
    <circle cx="${node2X}" cy="${node2Y}" r="20" fill="#F97316" fill-opacity="0.3" filter="url(#nodeGlow)"/>
    <circle cx="${node2X}" cy="${node2Y}" r="14" fill="#F97316"/>
    <circle cx="${node3X}" cy="${node3Y}" r="10" fill="#34D399"/>
  `;
}

function build3DScienceLayer(w: number, h: number, n: number): string {
  const cx = Math.round(w * 0.5);
  const cy = Math.round(h * 0.4);
  const r  = Math.round(Math.min(w, h) * 0.19);
  const rot = n * 25;

  // Electron dots on each orbital
  function electronDots(orbitRx: number, orbitRy: number, rotation: number, color: string): string {
    const dots: string[] = [];
    const count = 3;
    for (let i = 0; i < count; i++) {
      const angle = (rotation + (360 / count) * i) * Math.PI / 180;
      const ex = cx + orbitRx * Math.cos(angle) * Math.cos(rotation*Math.PI/180) - orbitRy * Math.sin(angle) * Math.sin(rotation*Math.PI/180);
      const ey = cy + orbitRx * Math.cos(angle) * Math.sin(rotation*Math.PI/180) + orbitRy * Math.sin(angle) * Math.cos(rotation*Math.PI/180);
      dots.push(`<circle cx="${Math.round(ex)}" cy="${Math.round(ey)}" r="6" fill="${color}"/>`);
    }
    return dots.join('');
  }

  // Molecular dots around nucleus
  const molDots = Array.from({ length: 8 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 8 + rot * Math.PI / 180;
    const mx = cx + Math.round(r * 0.72 * Math.cos(a));
    const my = cy + Math.round(r * 0.72 * Math.sin(a));
    return `<circle cx="${mx}" cy="${my}" r="5" fill="#A7F3D0" fill-opacity="0.7"/>`;
  }).join('');

  return `
    <defs>
      <radialGradient id="sciBg" cx="50%" cy="40%" r="72%">
        <stop offset="0%" stop-color="#0F766E" stop-opacity="0.55"/>
        <stop offset="50%" stop-color="#0B1736"/>
        <stop offset="100%" stop-color="#030712"/>
      </radialGradient>
      <radialGradient id="nucleusSphere" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#A7F3D0"/>
        <stop offset="42%" stop-color="#10B981"/>
        <stop offset="100%" stop-color="#064E3B"/>
      </radialGradient>
      <filter id="sciBlur"><feGaussianBlur stdDeviation="24"/></filter>
      <filter id="elecGlow"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#sciBg)"/>
    <!-- Nebula halo -->
    <circle cx="${cx}" cy="${cy}" r="${Math.round(r*1.6)}"
      fill="#10B981" fill-opacity="0.20" filter="url(#sciBlur)"/>
    <!-- 4 orbital ellipses at 45° steps -->
    <ellipse cx="${cx}" cy="${cy}" rx="${Math.round(r*1.55)}" ry="${Math.round(r*0.48)}"
      transform="rotate(${rot} ${cx} ${cy})" fill="none" stroke="#34D399" stroke-width="3" stroke-opacity="0.72"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${Math.round(r*1.55)}" ry="${Math.round(r*0.48)}"
      transform="rotate(${rot+45} ${cx} ${cy})" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-opacity="0.65"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${Math.round(r*1.55)}" ry="${Math.round(r*0.48)}"
      transform="rotate(${rot+90} ${cx} ${cy})" fill="none" stroke="#F97316" stroke-width="2.5" stroke-opacity="0.65"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${Math.round(r*1.55)}" ry="${Math.round(r*0.48)}"
      transform="rotate(${rot+135} ${cx} ${cy})" fill="none" stroke="#A78BFA" stroke-width="2" stroke-opacity="0.55"/>
    <!-- Electron glow dots -->
    ${electronDots(Math.round(r*1.55), Math.round(r*0.48), rot, '#34D399')}
    ${electronDots(Math.round(r*1.55), Math.round(r*0.48), rot+90, '#38BDF8')}
    <!-- Molecular ring -->
    ${molDots}
    <!-- Nucleus -->
    <circle cx="${cx}" cy="${cy}" r="${Math.round(r*0.42)}" fill="url(#nucleusSphere)"/>
    <circle cx="${cx}" cy="${cy}" r="${Math.round(r*0.22)}" fill="#D1FAE5"/>
  `;
}

function build3DNatureLayer(w: number, h: number, n: number): string {
  const sunX = Math.round(w * (0.5 + (n % 2 === 0 ? 0.08 : -0.06)));
  const sunY = Math.round(h * 0.38);
  const sunR = Math.round(Math.min(w, h) * 0.14);

  // Sun rays
  const rays = Array.from({ length: 10 }, (_, i) => {
    const a  = (Math.PI * 2 * i) / 10;
    const r1 = sunR * 1.25;
    const r2 = sunR * 1.65;
    const x1 = sunX + Math.round(r1 * Math.cos(a));
    const y1 = sunY + Math.round(r1 * Math.sin(a));
    const x2 = sunX + Math.round(r2 * Math.cos(a));
    const y2 = sunY + Math.round(r2 * Math.sin(a));
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FDE68A" stroke-width="3" stroke-opacity="0.55"/>`;
  }).join('');

  // Bird silhouettes
  const birds = Array.from({ length: 4 }, (_, i) => {
    const bx = Math.round(w * (0.25 + i * 0.14)) + (n % 3) * 20;
    const by = Math.round(h * 0.28) - i * 12;
    return `<path d="M ${bx} ${by} Q ${bx+12} ${by-9} ${bx+24} ${by}" fill="none" stroke="#1E293B" stroke-width="2.5"/>`;
  }).join('');

  return `
    <defs>
      <linearGradient id="dawnSky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#091128"/>
        <stop offset="38%" stop-color="#1E3A8A"/>
        <stop offset="68%" stop-color="#EA580C"/>
        <stop offset="100%" stop-color="#060913"/>
      </linearGradient>
      <radialGradient id="sunSphere" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FEF3C7"/>
        <stop offset="45%" stop-color="#FBBF24"/>
        <stop offset="100%" stop-color="#F97316"/>
      </radialGradient>
      <filter id="sunBlur"><feGaussianBlur stdDeviation="32"/></filter>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#dawnSky)"/>
    <!-- Sun halo -->
    <circle cx="${sunX}" cy="${sunY}" r="${Math.round(sunR*2.4)}"
      fill="#F97316" fill-opacity="0.38" filter="url(#sunBlur)"/>
    ${rays}
    <circle cx="${sunX}" cy="${sunY}" r="${sunR}" fill="url(#sunSphere)"/>
    ${birds}
    <!-- Distant mountain silhouette (lighter) -->
    <polygon points="0,${Math.round(h*0.52)}
      ${Math.round(w*0.18)},${Math.round(h*0.36)}
      ${Math.round(w*0.38)},${Math.round(h*0.48)}
      ${Math.round(w*0.58)},${Math.round(h*0.33)}
      ${Math.round(w*0.78)},${Math.round(h*0.46)}
      ${w},${Math.round(h*0.42)}
      ${w},${h} 0,${h}"
      fill="#1E3A5A" fill-opacity="0.75"/>
    <!-- Snow caps on distant mountains -->
    <polygon points="${Math.round(w*0.18)},${Math.round(h*0.36)}
      ${Math.round(w*0.14)},${Math.round(h*0.42)} ${Math.round(w*0.22)},${Math.round(h*0.42)}"
      fill="#E2E8F0" fill-opacity="0.7"/>
    <polygon points="${Math.round(w*0.58)},${Math.round(h*0.33)}
      ${Math.round(w*0.54)},${Math.round(h*0.4)} ${Math.round(w*0.62)},${Math.round(h*0.4)}"
      fill="#E2E8F0" fill-opacity="0.7"/>
    <!-- Mid mountain (darker) -->
    <polygon points="0,${Math.round(h*0.62)}
      ${Math.round(w*0.28)},${Math.round(h*0.46)}
      ${Math.round(w*0.55)},${Math.round(h*0.56)}
      ${Math.round(w*0.82)},${Math.round(h*0.44)}
      ${w},${Math.round(h*0.58)} ${w},${h} 0,${h}"
      fill="#1E293B" fill-opacity="0.88"/>
    <!-- Tree line silhouette -->
    ${Array.from({length:14},(_,i)=>{
      const tx = Math.round(w*0.03) + i * Math.round(w*0.068);
      const th = Math.round(h*(0.08 + (i%3)*0.025));
      const ty = Math.round(h*0.62) - th;
      return `<polygon points="${tx},${ty} ${tx-18},${Math.round(h*0.62)} ${tx+18},${Math.round(h*0.62)}" fill="#0F2010" fill-opacity="0.9"/>`;
    }).join('')}
    <!-- Foreground -->
    <polygon points="0,${Math.round(h*0.74)}
      ${Math.round(w*0.35)},${Math.round(h*0.66)}
      ${Math.round(w*0.68)},${Math.round(h*0.72)}
      ${w},${Math.round(h*0.64)} ${w},${h} 0,${h}"
      fill="#060913"/>
  `;
}

function build3DEconomyLayer(w: number, h: number, n: number): string {
  const baseY = Math.round(h * 0.62);
  const barW  = Math.round(w * 0.085);
  const startX = Math.round(w * 0.14);
  const heights = [100, 155, 210, 272, 340].map((bh) =>
    Math.round(bh * (h > w ? 0.95 : 0.7) + (n % 3) * 14)
  );
  const d = 20;

  const pillars = heights.map((bh, idx) => {
    const x = startX + idx * Math.round(barW * 1.52);
    const y = baseY - bh;
    const isLast = idx === heights.length - 1;
    const front = isLast ? '#F97316' : '#2563EB';
    const side  = isLast ? '#9A3412' : '#1E3A8A';
    const top   = isLast ? '#FDBA74' : '#60A5FA';
    return `
      <polygon points="${x},${y} ${x+d},${y-d} ${x+barW+d},${y-d} ${x+barW},${y}" fill="${top}"/>
      <rect x="${x}" y="${y}" width="${barW}" height="${bh}" fill="${front}"/>
      <polygon points="${x+barW},${y} ${x+barW+d},${y-d} ${x+barW+d},${y+bh-d} ${x+barW},${y+bh}" fill="${side}"/>
    `;
  }).join('');

  // Line chart overlay connecting bar tops
  const linePoints = heights.map((bh, idx) => {
    const x = startX + idx * Math.round(barW * 1.52) + Math.round(barW / 2);
    const y = baseY - bh - d;
    return `${x},${y}`;
  }).join(' ');

  // Rupee watermark
  const wmX = Math.round(w * 0.76);
  const wmY = Math.round(h * 0.28);

  // Up-trend arrow
  const arrowX = Math.round(w * 0.82);
  const arrowY = baseY - heights[heights.length - 1] - 60;

  return `
    <defs>
      <linearGradient id="econBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#050814"/>
        <stop offset="60%" stop-color="#0F1C3A"/>
        <stop offset="100%" stop-color="#060A17"/>
      </linearGradient>
      <filter id="econGlow"><feGaussianBlur stdDeviation="28"/></filter>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#econBg)"/>
    <!-- Background glow -->
    <circle cx="${Math.round(w*0.65)}" cy="${Math.round(h*0.34)}" r="200"
      fill="#2563EB" fill-opacity="0.20" filter="url(#econGlow)"/>
    <!-- Rupee watermark -->
    <text x="${wmX}" y="${wmY}" text-anchor="middle" font-size="${Math.round(Math.min(w,h)*0.22)}"
      font-weight="bold" fill="#FBBF24" fill-opacity="0.06">₹</text>
    <!-- Base platform -->
    <rect x="0" y="${baseY}" width="${w}" height="${h-baseY}" fill="#091124"/>
    <line x1="0" y1="${baseY}" x2="${w}" y2="${baseY}" stroke="#3B82F6" stroke-opacity="0.45" stroke-width="2"/>
    <!-- 3D Bar pillars -->
    ${pillars}
    <!-- Line chart connecting tops -->
    <polyline points="${linePoints}" fill="none" stroke="#34D399" stroke-width="3" stroke-opacity="0.75"
      stroke-linecap="round" stroke-linejoin="round"/>
    ${heights.map((bh, idx) => {
      const px = startX + idx * Math.round(barW * 1.52) + Math.round(barW / 2);
      const py = baseY - bh - d;
      return `<circle cx="${px}" cy="${py}" r="6" fill="#34D399"/>`;
    }).join('')}
    <!-- Up-trend arrow -->
    <path d="M ${arrowX-14} ${arrowY+28} L ${arrowX} ${arrowY} L ${arrowX+14} ${arrowY+28}"
      fill="none" stroke="#34D399" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="${arrowX}" y1="${arrowY}" x2="${arrowX}" y2="${arrowY+56}"
      stroke="#34D399" stroke-width="3" stroke-opacity="0.5"/>
  `;
}

function build3DStudioLayer(w: number, h: number, n: number): string {
  const cx  = Math.round(w * 0.5);
  const cy  = Math.round(h * 0.4);
  const r   = Math.round(Math.min(w, h) * 0.21);
  const rot = n * 18;

  // Light streaks
  const streaks = Array.from({ length: 5 }, (_, i) => {
    const a   = ((rot + i * 72) * Math.PI) / 180;
    const x1  = cx + Math.round(r * 1.1 * Math.cos(a));
    const y1  = cy + Math.round(r * 1.1 * Math.sin(a));
    const x2  = cx + Math.round(r * 2.1 * Math.cos(a));
    const y2  = cy + Math.round(r * 2.1 * Math.sin(a));
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
      stroke="#60A5FA" stroke-opacity="0.22" stroke-width="${3 - i%2}"/>`;
  }).join('');

  // Diamond shapes
  const diamonds = Array.from({ length: 4 }, (_, i) => {
    const a  = ((rot + i * 90) * Math.PI) / 180;
    const dx = cx + Math.round(r * 1.52 * Math.cos(a));
    const dy = cy + Math.round(r * 1.52 * Math.sin(a));
    const ds = 14 - i * 2;
    return `<polygon points="${dx},${dy-ds} ${dx+ds},${dy} ${dx},${dy+ds} ${dx-ds},${dy}"
      fill="#F97316" fill-opacity="0.55" stroke="#FDBA74" stroke-width="1.5"/>`;
  }).join('');

  return `
    <defs>
      <radialGradient id="studioBg" cx="50%" cy="40%" r="72%">
        <stop offset="0%" stop-color="#1E3A8A" stop-opacity="0.72"/>
        <stop offset="55%" stop-color="#0A1228"/>
        <stop offset="100%" stop-color="#040712"/>
      </radialGradient>
      <radialGradient id="glassSphere" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#BFDBFE"/>
        <stop offset="38%" stop-color="#2563EB"/>
        <stop offset="82%" stop-color="#0F172A"/>
        <stop offset="100%" stop-color="#020617"/>
      </radialGradient>
      <radialGradient id="studioHalo" cx="50%" cy="50%" r="50%">
        <stop offset="52%" stop-color="#60A5FA" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#040712" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#studioBg)"/>
    <!-- Concentric rings -->
    ${Array.from({length:4},(_,i)=>`<circle cx="${cx}" cy="${cy}" r="${Math.round(r*(1.9+i*0.35))}"
      fill="none" stroke="#1E40AF" stroke-opacity="${(0.22-i*0.04).toFixed(2)}" stroke-width="1.5"/>`).join('')}
    <circle cx="${cx}" cy="${cy}" r="${Math.round(r*1.55)}" fill="url(#studioHalo)"/>
    ${streaks}
    ${diamonds}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#glassSphere)"/>
    <!-- Orbital rings -->
    <ellipse cx="${cx}" cy="${cy}" rx="${Math.round(r*1.48)}" ry="${Math.round(r*0.42)}"
      transform="rotate(${rot} ${cx} ${cy})" fill="none"
      stroke="#F97316" stroke-width="4" stroke-opacity="0.78"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${Math.round(r*1.32)}" ry="${Math.round(r*0.34)}"
      transform="rotate(${-rot} ${cx} ${cy})" fill="none"
      stroke="#60A5FA" stroke-width="2.5" stroke-opacity="0.58"/>
  `;
}

// ─── 2.5D PARALLAX ACCENT ───────────────────────────────────────────────────

function build25DParallaxAccent(w: number, h: number, n: number): string {
  const shift = (n % 2 === 0 ? 1 : -1) * 32;

  // Far depth: scattered dots
  const farDots = Array.from({ length: 18 }, (_, i) => {
    const dx = ((i * 193 + n * 71) % (w - 60)) + 30;
    const dy = ((i * 157 + n * 43) % Math.round(h * 0.7)) + 20;
    return `<circle cx="${dx}" cy="${dy}" r="3" fill="#93C5FD" fill-opacity="0.18"/>`;
  }).join('');

  // Mid depth: floating shapes
  const midShapes = [0.22, 0.52, 0.78].map((xr, i) => {
    const mx = Math.round(w * xr) + shift * (i - 1);
    const my = Math.round(h * (0.3 + i * 0.08));
    const ms = 22 + i * 8;
    const color = i % 2 === 0 ? '#3B82F6' : '#F97316';
    return `<rect x="${mx-ms/2}" y="${my-ms/2}" width="${ms}" height="${ms}"
      rx="${ms*0.3}" transform="rotate(${22+i*15} ${mx} ${my})"
      fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-opacity="0.38" stroke-width="1.5"/>`;
  }).join('');

  const cardW = Math.round(w * 0.24);
  const cardH = Math.round(h * 0.14);

  return `
    ${farDots}
    ${midShapes}
    <!-- Near depth: glass cards -->
    <rect x="${Math.round(w*0.08)+shift}" y="${Math.round(h*0.22)}" width="${cardW}" height="${cardH}"
      rx="18" transform="rotate(-8 ${Math.round(w*0.16)} ${Math.round(h*0.28)})"
      fill="#3B82F6" fill-opacity="0.14" stroke="#93C5FD" stroke-opacity="0.44" stroke-width="2"/>
    <rect x="${Math.round(w*0.66)-shift}" y="${Math.round(h*0.48)}" width="${cardW}" height="${cardH}"
      rx="18" transform="rotate(7 ${Math.round(w*0.74)} ${Math.round(h*0.54)})"
      fill="#F97316" fill-opacity="0.16" stroke="#FDBA74" stroke-opacity="0.48" stroke-width="2"/>
    <!-- Horizon depth line -->
    <line x1="0" y1="${Math.round(h*0.62)}" x2="${w}" y2="${Math.round(h*0.56)}"
      stroke="#60A5FA" stroke-opacity="0.38" stroke-width="2"/>
    <polygon points="0,${Math.round(h*0.62)} ${w},${Math.round(h*0.56)} ${w},${h} 0,${h}"
      fill="#0B132B" fill-opacity="0.48"/>
  `;
}

// ─── SUBJECT VISUAL OVERLAYS ─────────────────────────────────────────────────

function buildSubjectVisualLayer(
  w: number, h: number,
  subject: SceneVisualSubject,
  n: number, cartoon = false
): string {
  const cx  = Math.round(w * 0.5);
  const cy  = Math.round(h * 0.39);
  const s   = Math.round(Math.min(w, h) * 0.14);
  const str = cartoon ? '#0F172A' : '#BFDBFE';
  const sw  = cartoon ? 7 : 3;
  const acc = n % 2 === 0 ? '#F97316' : '#38BDF8';
  let visual = '';

  switch (subject) {
    case 'chandrayaan':
    case 'rocket':
      visual = `
        <g transform="translate(${cx},${cy}) rotate(-18)">
          <ellipse cx="0" cy="0" rx="${s*0.85}" ry="${s*1.65}" fill="#CBD5E1" stroke="${str}" stroke-width="${sw}"/>
          <path d="M 0 ${-s*2.1} Q ${s*0.7} ${-s*1.4} ${s*0.55} ${-s*0.65} L ${s*0.55} ${s*0.8} L ${-s*0.55} ${s*0.8} L ${-s*0.55} ${-s*0.65} Q ${-s*0.7} ${-s*1.4} 0 ${-s*2.1} Z"
            fill="#E2E8F0" stroke="${str}" stroke-width="${sw}"/>
          <!-- Window -->
          <circle cx="0" cy="${-s*0.35}" r="${s*0.19}" fill="#38BDF8" stroke="${str}" stroke-width="3"/>
          <circle cx="0" cy="${-s*0.35}" r="${s*0.08}" fill="#FFFFFF" fill-opacity="0.7"/>
          <!-- India flag stripe on body -->
          <rect x="${-s*0.55}" y="${s*0.1}" width="${s*1.1}" height="${s*0.14}" fill="#FF9933" fill-opacity="0.8"/>
          <rect x="${-s*0.55}" y="${s*0.24}" width="${s*1.1}" height="${s*0.14}" fill="#138808" fill-opacity="0.8"/>
          <!-- Fins -->
          <path d="M ${-s*0.55} ${s*0.45} L ${-s*1.15} ${s*1.25} L ${-s*0.48} ${s*1.05} Z" fill="#F97316" stroke="${str}" stroke-width="${sw}"/>
          <path d="M ${s*0.55} ${s*0.45} L ${s*1.15} ${s*1.25} L ${s*0.48} ${s*1.05} Z" fill="#F97316" stroke="${str}" stroke-width="${sw}"/>
          <!-- Flame -->
          <path d="M ${-s*0.3} ${s*0.85} Q 0 ${s*2.0} ${s*0.3} ${s*0.85} Q 0 ${s*2.8} ${-s*0.3} ${s*0.85}" fill="#F59E0B" opacity="0.9"/>
          <path d="M ${-s*0.15} ${s*0.85} Q 0 ${s*1.6} ${s*0.15} ${s*0.85} Q 0 ${s*2.1} ${-s*0.15} ${s*0.85}" fill="#FFFFFF" opacity="0.5"/>
        </g>`;
      break;

    case 'moon':
      visual = `
        <circle cx="${cx}" cy="${cy}" r="${s*1.2}" fill="#E2E8F0" stroke="${str}" stroke-width="${sw}"/>
        <!-- Terminator shadow -->
        <path d="M ${cx} ${cy-s*1.2} A ${s*1.2} ${s*1.2} 0 0 1 ${cx} ${cy+s*1.2} A ${s*0.6} ${s*1.2} 0 0 0 ${cx} ${cy-s*1.2} Z"
          fill="#94A3B8" fill-opacity="0.55"/>
        <circle cx="${cx-s*0.35}" cy="${cy-s*0.25}" r="${s*0.2}" fill="#94A3B8"/>
        <circle cx="${cx+s*0.4}"  cy="${cy+s*0.25}" r="${s*0.15}" fill="#64748B"/>
        <circle cx="${cx-s*0.15}" cy="${cy+s*0.5}"  r="${s*0.12}" fill="#94A3B8"/>
        <circle cx="${cx+s*0.15}" cy="${cy-s*0.65}" r="${s*0.08}" fill="#CBD5E1"/>`;
      break;

    case 'tajmahal':
      visual = `
        <g transform="translate(${cx},${cy})">
          <rect x="${-s*1.5}" y="${-s*0.1}" width="${s*3}" height="${s*1.15}" fill="#F8FAFC" stroke="${str}" stroke-width="${sw}"/>
          <!-- Main dome -->
          <path d="M ${-s*0.75} ${-s*0.1} Q 0 ${-s*1.75} ${s*0.75} ${-s*0.1} Z" fill="#FDE68A" stroke="${str}" stroke-width="${sw}"/>
          <!-- Dome finial -->
          <line x1="0" y1="${-s*1.75}" x2="0" y2="${-s*2.1}" stroke="#FBBF24" stroke-width="4"/>
          <circle cx="0" cy="${-s*2.15}" r="6" fill="#FBBF24"/>
          <!-- Arch entrance -->
          <rect x="${-s*0.18}" y="${s*0.35}" width="${s*0.36}" height="${s*0.7}" fill="#1E3A8A"/>
          <!-- Minarets -->
          <rect x="${-s*1.8}" y="${-s*0.55}" width="${s*0.24}" height="${s*1.6}" fill="#CBD5E1"/>
          <rect x="${s*1.56}" y="${-s*0.55}" width="${s*0.24}" height="${s*1.6}" fill="#CBD5E1"/>
          <path d="M ${-s*1.95} ${-s*0.55} Q ${-s*1.68} ${-s*1.05} ${-s*1.41} ${-s*0.55}" fill="#F8FAFC"/>
          <path d="M ${s*1.41} ${-s*0.55} Q ${s*1.68} ${-s*1.05} ${s*1.95} ${-s*0.55}" fill="#F8FAFC"/>
          <!-- Decorative lattice suggestion -->
          ${Array.from({length:5},(_,i)=>`<line x1="${-s*1.5+i*s*0.75}" y1="${-s*0.1}" x2="${-s*1.5+i*s*0.75}" y2="${s*1.05}" stroke="#CBD5E1" stroke-width="2" stroke-opacity="0.5"/>`).join('')}
        </g>`;
      break;

    case 'fort':
      visual = `
        <g transform="translate(${cx},${cy})">
          <rect x="${-s*1.5}" y="${-s*0.4}" width="${s*3}" height="${s*1.5}" fill="#B45309" stroke="${str}" stroke-width="${sw}"/>
          <!-- Battlements -->
          <path d="M ${-s*1.5} ${-s*0.4} L ${-s*1.5} ${-s*0.8} L ${-s*1.1} ${-s*0.8} L ${-s*1.1} ${-s*0.4}
            L ${-s*0.6} ${-s*0.4} L ${-s*0.6} ${-s*0.8} L ${-s*0.2} ${-s*0.8} L ${-s*0.2} ${-s*0.4}
            L ${s*0.2} ${-s*0.4} L ${s*0.2} ${-s*0.8} L ${s*0.6} ${-s*0.8} L ${s*0.6} ${-s*0.4}
            L ${s*1.1} ${-s*0.4} L ${s*1.1} ${-s*0.8} L ${s*1.5} ${-s*0.8} L ${s*1.5} ${-s*0.4} Z"
            fill="#D97706" stroke="${str}" stroke-width="${sw}"/>
          <!-- Arch gate -->
          <path d="M ${-s*0.35} ${s*1.1} L ${-s*0.35} ${s*0.3} Q 0 ${-s*0.1} ${s*0.35} ${s*0.3} L ${s*0.35} ${s*1.1} Z" fill="#0F172A"/>
          <!-- Wall texture lines -->
          ${Array.from({length:4},(_,i)=>`<line x1="${-s*1.5}" y1="${-s*0.1+i*s*0.35}" x2="${s*1.5}" y2="${-s*0.1+i*s*0.35}" stroke="#92400E" stroke-width="1.5" stroke-opacity="0.5"/>`).join('')}
        </g>`;
      break;

    case 'temple':
      visual = `
        <g transform="translate(${cx},${cy})">
          <rect x="${-s}" y="${-s*0.1}" width="${s*2}" height="${s*1.1}" fill="#F59E0B" stroke="${str}" stroke-width="${sw}"/>
          <!-- Tiered shikhara -->
          <path d="M ${-s*0.75} ${-s*0.1} L ${-s*0.5} ${-s*0.75} L ${-s*0.25} ${-s*0.1}
            L 0 ${-s*1.2} L ${s*0.25} ${-s*0.1} L ${s*0.5} ${-s*0.75} L ${s*0.75} ${-s*0.1} Z"
            fill="#FBBF24" stroke="${str}" stroke-width="${sw}"/>
          <!-- Kalash (pot finial) -->
          <circle cx="0" cy="${-s*1.3}" r="${s*0.1}" fill="#F59E0B" stroke="${str}" stroke-width="3"/>
          <line x1="0" y1="${-s*1.4}" x2="0" y2="${-s*1.6}" stroke="#F59E0B" stroke-width="4"/>
          <circle cx="0" cy="${-s*1.65}" r="${s*0.07}" fill="#FBBF24"/>
          <!-- Door -->
          <rect x="${-s*0.2}" y="${s*0.35}" width="${s*0.4}" height="${s*0.65}" fill="#7C2D12"/>
          <path d="M ${-s*0.2} ${s*0.35} Q 0 ${s*0.15} ${s*0.2} ${s*0.35}" fill="#92400E"/>
          <!-- Pillars -->
          <rect x="${-s*0.75}" y="${-s*0.1}" width="${s*0.14}" height="${s*1.1}" fill="#D97706"/>
          <rect x="${s*0.61}" y="${-s*0.1}" width="${s*0.14}" height="${s*1.1}" fill="#D97706"/>
        </g>`;
      break;

    case 'ai_chip':
      visual = `
        <g transform="translate(${cx},${cy})">
          <rect x="${-s}" y="${-s}" width="${s*2}" height="${s*2}" rx="${s*0.2}" fill="#1D4ED8" stroke="${str}" stroke-width="${sw}"/>
          <!-- Inner die -->
          <rect x="${-s*0.65}" y="${-s*0.65}" width="${s*1.3}" height="${s*1.3}" rx="${s*0.1}" fill="#2563EB" stroke="#93C5FD" stroke-width="2"/>
          <!-- Pin rows -->
          ${Array.from({length:5},(_,i)=>`
            <line x1="${-s*0.75+i*s*0.38}" y1="${-s*1.35}" x2="${-s*0.75+i*s*0.38}" y2="${-s}" stroke="#93C5FD" stroke-width="5"/>
            <line x1="${-s*0.75+i*s*0.38}" y1="${s}" x2="${-s*0.75+i*s*0.38}" y2="${s*1.35}" stroke="#93C5FD" stroke-width="5"/>
            <line x1="${-s*1.35}" y1="${-s*0.75+i*s*0.38}" x2="${-s}" y2="${-s*0.75+i*s*0.38}" stroke="#93C5FD" stroke-width="5"/>
            <line x1="${s}" y1="${-s*0.75+i*s*0.38}" x2="${s*1.35}" y2="${-s*0.75+i*s*0.38}" stroke="#93C5FD" stroke-width="5"/>
          `).join('')}
          <!-- Circuit paths on die -->
          <polyline points="${-s*0.5},${-s*0.3} ${-s*0.2},${-s*0.3} ${-s*0.2},${0} ${s*0.2},${0}" fill="none" stroke="#38BDF8" stroke-width="3"/>
          <polyline points="${s*0.5},${-s*0.4} ${s*0.5},${s*0.2} ${s*0.1},${s*0.2}" fill="none" stroke="#38BDF8" stroke-width="3"/>
          <text x="0" y="${s*0.22}" text-anchor="middle" font-size="${s*0.65}" font-weight="bold" fill="#FFFFFF">AI</text>
        </g>`;
      break;

    case 'robot':
      visual = `
        <g transform="translate(${cx},${cy})">
          <!-- Body -->
          <rect x="${-s}" y="${-s*0.85}" width="${s*2}" height="${s*1.55}" rx="${s*0.25}" fill="#94A3B8" stroke="${str}" stroke-width="${sw}"/>
          <!-- Face screen -->
          <rect x="${-s*0.65}" y="${-s*0.5}" width="${s*1.3}" height="${s*0.65}" rx="10" fill="#0F172A"/>
          <!-- Eyes -->
          <circle cx="${-s*0.3}" cy="${-s*0.18}" r="${s*0.14}" fill="#38BDF8"/>
          <circle cx="${s*0.3}"  cy="${-s*0.18}" r="${s*0.14}" fill="#38BDF8"/>
          <circle cx="${-s*0.3}" cy="${-s*0.18}" r="${s*0.06}" fill="#FFFFFF"/>
          <circle cx="${s*0.3}"  cy="${-s*0.18}" r="${s*0.06}" fill="#FFFFFF"/>
          <!-- Smile -->
          <path d="M ${-s*0.3} ${s*0.35} Q 0 ${s*0.55} ${s*0.3} ${s*0.35}" fill="none" stroke="#0F172A" stroke-width="5"/>
          <!-- Antenna -->
          <line x1="0" y1="${-s*0.85}" x2="0" y2="${-s*1.3}" stroke="${str}" stroke-width="6"/>
          <circle cx="0" cy="${-s*1.4}" r="${s*0.14}" fill="#F97316"/>
          <!-- Arm stubs -->
          <rect x="${-s*1.35}" y="${-s*0.5}" width="${s*0.35}" height="${s*0.9}" rx="${s*0.1}" fill="#64748B" stroke="${str}" stroke-width="3"/>
          <rect x="${s}" y="${-s*0.5}" width="${s*0.35}" height="${s*0.9}" rx="${s*0.1}" fill="#64748B" stroke="${str}" stroke-width="3"/>
          <!-- Chest detail -->
          <rect x="${-s*0.35}" y="${s*0.1}" width="${s*0.7}" height="${s*0.3}" rx="6" fill="#475569" stroke="#CBD5E1" stroke-width="2"/>
        </g>`;
      break;

    case 'smartphone':
      visual = `
        <g transform="translate(${cx},${cy})">
          <rect x="${-s*0.65}" y="${-s*1.35}" width="${s*1.3}" height="${s*2.7}" rx="${s*0.2}" fill="#111827" stroke="${str}" stroke-width="${sw}"/>
          <rect x="${-s*0.52}" y="${-s*1.12}" width="${s*1.04}" height="${s*2.25}" rx="8" fill="#2563EB"/>
          <!-- Screen content suggestion -->
          <rect x="${-s*0.4}" y="${-s*0.95}" width="${s*0.8}" height="${s*0.18}" rx="4" fill="#FFFFFF" fill-opacity="0.3"/>
          <rect x="${-s*0.4}" y="${-s*0.68}" width="${s*0.55}" height="${s*0.14}" rx="4" fill="#FFFFFF" fill-opacity="0.2"/>
          <rect x="${-s*0.4}" y="${-s*0.45}" width="${s*0.65}" height="${s*0.14}" rx="4" fill="#FFFFFF" fill-opacity="0.2"/>
          <!-- Home indicator -->
          <circle cx="0" cy="${s*1.2}" r="${s*0.09}" fill="#CBD5E1"/>
          <!-- Camera notch -->
          <rect x="${-s*0.12}" y="${-s*1.22}" width="${s*0.24}" height="${s*0.1}" rx="${s*0.05}" fill="#0F172A" fill-opacity="0.7"/>
        </g>`;
      break;

    case 'upi':
      visual = `
        <g transform="translate(${cx},${cy})">
          <rect x="${-s*1.2}" y="${-s*0.8}" width="${s*2.4}" height="${s*1.6}" rx="${s*0.2}" fill="#0F766E" stroke="${str}" stroke-width="${sw}"/>
          <!-- UPI lightning bolt -->
          <path d="M ${-s*0.15} ${-s*0.55} L ${s*0.35} ${-s*0.05} L ${s*0.05} ${-s*0.05} L ${s*0.25} ${s*0.5} L ${-s*0.4} ${-s*0.15} L ${-s*0.1} ${-s*0.15} Z"
            fill="#FDE047"/>
          <!-- QR code corner squares -->
          <rect x="${-s*1.0}" y="${-s*0.65}" width="${s*0.28}" height="${s*0.28}" rx="3" fill="none" stroke="#FFFFFF" stroke-width="4"/>
          <rect x="${s*0.72}" y="${-s*0.65}" width="${s*0.28}" height="${s*0.28}" rx="3" fill="none" stroke="#FFFFFF" stroke-width="4"/>
          <rect x="${-s*1.0}" y="${s*0.37}" width="${s*0.28}" height="${s*0.28}" rx="3" fill="none" stroke="#FFFFFF" stroke-width="4"/>
          <!-- Scan lines -->
          ${Array.from({length:4},(_,i)=>`<line x1="${-s*0.55}" y1="${-s*0.42+i*s*0.25}" x2="${s*0.55}" y2="${-s*0.42+i*s*0.25}" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="2"/>`).join('')}
          <!-- UPI text -->
          <text x="0" y="${s*0.78}" text-anchor="middle" font-size="${s*0.38}" font-weight="bold" fill="#FFFFFF" font-family="sans-serif">UPI</text>
        </g>`;
      break;

    case 'dna':
      visual = `
        <g transform="translate(${cx},${cy})">
          <!-- Double helix strands -->
          <path d="M ${-s*0.55} ${-s*1.2} C ${s*1.1} ${-s*0.6}, ${-s*1.1} ${s*0.6}, ${s*0.55} ${s*1.2}"
            fill="none" stroke="#38BDF8" stroke-width="11" stroke-linecap="round"/>
          <path d="M ${s*0.55} ${-s*1.2} C ${-s*1.1} ${-s*0.6}, ${s*1.1} ${s*0.6}, ${-s*0.55} ${s*1.2}"
            fill="none" stroke="#F97316" stroke-width="11" stroke-linecap="round"/>
          <!-- Base pair rungs -->
          ${Array.from({length:7},(_,i)=>{
            const y = -s*0.95 + i*s*0.31;
            const x1 = Math.sin(i*0.8)*s*0.45;
            const x2 = -x1;
            const col = i%3===0?'#A7F3D0':i%3===1?'#FCD34D':'#FCA5A5';
            return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>
              <circle cx="${x1}" cy="${y}" r="5" fill="${col}"/>
              <circle cx="${x2}" cy="${y}" r="5" fill="${col}"/>`;
          }).join('')}
        </g>`;
      break;

    case 'brain':
      visual = `
        <g transform="translate(${cx},${cy})">
          <path d="M 0 ${-s*1.1} C ${-s*1.2} ${-s*1.4}, ${-s*1.4} ${-s*0.4}, ${-s*0.85} 0
            C ${-s*1.4} ${s*0.8}, ${-s*0.4} ${s*1.25}, 0 ${s*0.85}
            C ${s*0.4} ${s*1.25}, ${s*1.4} ${s*0.8}, ${s*0.85} 0
            C ${s*1.4} ${-s*0.4}, ${s*1.2} ${-s*1.4}, 0 ${-s*1.1} Z"
            fill="#F9A8D4" stroke="${str}" stroke-width="${sw}"/>
          <!-- Neural connections -->
          <path d="M 0 ${-s*0.95} L 0 ${s*0.8}" fill="none" stroke="#BE185D" stroke-width="4"/>
          <path d="M ${-s*0.65} ${-s*0.45} Q 0 ${-s*0.2} ${-s*0.6} ${s*0.25}" fill="none" stroke="#BE185D" stroke-width="4"/>
          <path d="M ${s*0.65} ${-s*0.45} Q 0 ${-s*0.2} ${s*0.6} ${s*0.25}" fill="none" stroke="#BE185D" stroke-width="4"/>
          <!-- Synapse dots -->
          ${Array.from({length:6},(_,i)=>{
            const a=(Math.PI*i/3); const br=s*0.65;
            return `<circle cx="${Math.round(br*Math.cos(a))}" cy="${Math.round(br*Math.sin(a))}" r="6" fill="#EC4899" fill-opacity="0.7"/>`;
          }).join('')}
        </g>`;
      break;

    case 'atom':
      visual = `
        <g transform="translate(${cx},${cy})">
          <ellipse rx="${s*1.45}" ry="${s*0.55}" fill="none" stroke="#38BDF8" stroke-width="7"/>
          <ellipse rx="${s*1.45}" ry="${s*0.55}" transform="rotate(60)"  fill="none" stroke="#F97316" stroke-width="7"/>
          <ellipse rx="${s*1.45}" ry="${s*0.55}" transform="rotate(120)" fill="none" stroke="#34D399" stroke-width="7"/>
          <!-- Electrons at orbit intercepts -->
          <circle cx="${s*1.45}" cy="0" r="10" fill="#38BDF8"/>
          <circle cx="${Math.round(s*1.45*Math.cos(Math.PI/3))}" cy="${Math.round(s*0.55*Math.sin(Math.PI/3))}" r="10" fill="#F97316"/>
          <circle cx="${Math.round(s*1.45*Math.cos(2*Math.PI/3))}" cy="${Math.round(s*0.55*Math.sin(2*Math.PI/3))}" r="10" fill="#34D399"/>
          <!-- Nucleus -->
          <circle r="${s*0.26}" fill="#FDE047"/>
          <circle r="${s*0.14}" fill="#FFFFFF" fill-opacity="0.6"/>
        </g>`;
      break;

    case 'medical':
      visual = `
        <g transform="translate(${cx},${cy})">
          <circle r="${s*1.3}" fill="none" stroke="#10B981" stroke-width="8"/>
          <rect x="${-s*0.35}" y="${-s*1.1}" width="${s*0.7}" height="${s*2.2}" rx="10" fill="#F8FAFC" stroke="${str}" stroke-width="${sw}"/>
          <rect x="${-s*1.1}" y="${-s*0.35}" width="${s*2.2}" height="${s*0.7}" rx="10" fill="#F8FAFC" stroke="${str}" stroke-width="${sw}"/>
          <!-- Inner cross fill -->
          <rect x="${-s*0.22}" y="${-s*0.95}" width="${s*0.44}" height="${s*1.9}" rx="6" fill="#10B981" fill-opacity="0.3"/>
          <rect x="${-s*0.95}" y="${-s*0.22}" width="${s*1.9}" height="${s*0.44}" rx="6" fill="#10B981" fill-opacity="0.3"/>
          <!-- Stethoscope suggestion -->
          <path d="M ${s*0.6} ${-s*0.6} Q ${s*1.1} ${0} ${s*0.9} ${s*0.5}" fill="none" stroke="#CBD5E1" stroke-width="5"/>
          <circle cx="${s*0.9}" cy="${s*0.6}" r="10" fill="none" stroke="#CBD5E1" stroke-width="5"/>
        </g>`;
      break;

    case 'river':
      visual = `
        <path d="M ${cx-s*1.8} ${cy-s*1.1}
          Q ${cx+s*0.3} ${cy-s*0.6} ${cx-s*0.4} ${cy}
          Q ${cx-s*1.1} ${cy+s*0.6} ${cx+s*1.8} ${cy+s*1.1}
          L ${cx+s*1.8} ${cy+s*1.6}
          Q ${cx-s*1.2} ${cy+s*1.1} ${cx-s*0.3} ${cy}
          Q ${cx+s*0.4} ${cy-s*0.6} ${cx-s*1.8} ${cy-s*0.6} Z"
          fill="#38BDF8" stroke="${str}" stroke-width="${sw}"/>
        <!-- Light ripples -->
        <path d="M ${cx-s*1.0} ${cy+s*0.2} Q ${cx-s*0.4} ${cy-s*0.1} ${cx+s*0.6} ${cy+s*0.4}"
          fill="none" stroke="#E0F2FE" stroke-width="4" stroke-opacity="0.6"/>
        <path d="M ${cx-s*0.5} ${cy+s*0.8} Q ${cx+s*0.2} ${cy+s*0.5} ${cx+s*1.2} ${cy+s*0.9}"
          fill="none" stroke="#E0F2FE" stroke-width="3" stroke-opacity="0.5"/>`;
      break;

    case 'forest':
      visual = `
        ${[-1.1,-0.35,0.4,1.1].map((x,i)=>`
          <rect x="${cx+x*s-7}" y="${cy+s*0.25}" width="14" height="${s*1.0}" fill="#78350F"/>
          <!-- Double-layered canopy -->
          <polygon points="${cx+x*s},${cy-s*(1.4+(i%2)*0.22)} ${cx+x*s-s*0.72},${cy+s*0.1} ${cx+x*s+s*0.72},${cy+s*0.1}"
            fill="${i%2===0?'#166534':'#15803D'}"/>
          <polygon points="${cx+x*s},${cy-s*(0.95+(i%2)*0.18)} ${cx+x*s-s*0.52},${cy+s*0.35} ${cx+x*s+s*0.52},${cy+s*0.35}"
            fill="${i%2===0?'#16A34A':'#22C55E'}"/>
        `).join('')}`;
      break;

    case 'mountain':
      visual = `
        <!-- Back mountain (lighter) -->
        <polygon points="${cx-s*2.2},${cy+s*1.1} ${cx-s*0.8},${cy-s*0.95} ${cx+s*0.5},${cy+s*1.1}"
          fill="#475569" stroke="${str}" stroke-width="${sw}"/>
        <!-- Snow cap back -->
        <polygon points="${cx-s*0.8},${cy-s*0.95} ${cx-s*1.05},${cy-s*0.55} ${cx-s*0.52},${cy-s*0.55}"
          fill="#F1F5F9"/>
        <!-- Main mountain -->
        <polygon points="${cx-s*0.3},${cy+s*1.1} ${cx+s*0.75},${cy-s*1.65} ${cx+s*1.9},${cy+s*1.1}"
          fill="#334155" stroke="${str}" stroke-width="${sw}"/>
        <!-- Snow cap main -->
        <path d="M ${cx+s*0.75} ${cy-s*1.65} L ${cx+s*0.42} ${cy-s*0.9} L ${cx+s*0.75} ${cy-s*0.78} L ${cx+s*1.08} ${cy-s*0.9} Z"
          fill="#FFFFFF"/>`;
      break;

    case 'ocean':
      visual = `
        <path d="M ${cx-s*1.8} ${cy-s*0.4} Q ${cx-s*0.9} ${cy-s*1.1} ${cx} ${cy-s*0.4}
          T ${cx+s*1.8} ${cy-s*0.4} L ${cx+s*1.8} ${cy+s*1.2} L ${cx-s*1.8} ${cy+s*1.2} Z"
          fill="#0284C7" stroke="${str}" stroke-width="${sw}"/>
        <!-- Waves -->
        <path d="M ${cx-s*1.5} ${cy+s*0.15} Q ${cx-s*0.8} ${cy-s*0.25} ${cx} ${cy+s*0.15} T ${cx+s*1.5} ${cy+s*0.15}"
          fill="none" stroke="#E0F2FE" stroke-width="8"/>
        <path d="M ${cx-s*1.2} ${cy+s*0.65} Q ${cx-s*0.5} ${cy+s*0.3} ${cx+s*0.3} ${cy+s*0.65} T ${cx+s*1.5} ${cy+s*0.65}"
          fill="none" stroke="#BAE6FD" stroke-width="5" stroke-opacity="0.7"/>
        <!-- Fish suggestion -->
        <path d="M ${cx-s*0.3} ${cy-s*0.1} Q ${cx+s*0.1} ${cy-s*0.25} ${cx+s*0.4} ${cy-s*0.1} Q ${cx+s*0.1} ${cy+s*0.05} ${cx-s*0.3} ${cy-s*0.1} Z"
          fill="#FDE68A" fill-opacity="0.7"/>`;
      break;

    case 'solar':
      visual = `
        <circle cx="${cx}" cy="${cy-s*0.55}" r="${s*0.65}" fill="#FBBF24"/>
        <!-- Rays -->
        ${Array.from({length:8},(_,i)=>{
          const a=(Math.PI*2*i)/8;
          const x1=cx+Math.cos(a)*s*0.85; const y1=cy-s*0.55+Math.sin(a)*s*0.85;
          const x2=cx+Math.cos(a)*s*1.2;  const y2=cy-s*0.55+Math.sin(a)*s*1.2;
          return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FDE68A" stroke-width="6"/>`;
        }).join('')}
        <!-- Solar panel -->
        <polygon points="${cx-s*1.4},${cy+s*0.4} ${cx+s*1.4},${cy+s*0.4} ${cx+s*1.1},${cy+s*1.25} ${cx-s*1.1},${cy+s*1.25}"
          fill="#1D4ED8" stroke="${str}" stroke-width="${sw}"/>
        <!-- Panel grid -->
        <line x1="${cx}" y1="${cy+s*0.4}" x2="${cx}" y2="${cy+s*1.25}" stroke="#93C5FD" stroke-width="4"/>
        <line x1="${cx-s*0.72}" y1="${cy+s*0.4}" x2="${cx-s*0.56}" y2="${cy+s*1.25}" stroke="#93C5FD" stroke-width="2"/>
        <line x1="${cx+s*0.72}" y1="${cy+s*0.4}" x2="${cx+s*0.56}" y2="${cy+s*1.25}" stroke="#93C5FD" stroke-width="2"/>
        <line x1="${cx-s*1.4}" y1="${cy+s*0.82}" x2="${cx+s*1.4}" y2="${cy+s*0.82}" stroke="#93C5FD" stroke-width="2"/>
        <!-- Support pole -->
        <line x1="${cx}" y1="${cy+s*1.25}" x2="${cx}" y2="${cy+s*1.65}" stroke="#94A3B8" stroke-width="8"/>`;
      break;

    case 'bank':
      visual = `
        <g transform="translate(${cx},${cy})">
          <!-- Roof triangle -->
          <polygon points="${-s*1.5},${-s*0.45} 0,${-s*1.3} ${s*1.5},${-s*0.45}"
            fill="#FDE68A" stroke="${str}" stroke-width="${sw}"/>
          <!-- Entablature -->
          <rect x="${-s*1.5}" y="${-s*0.45}" width="${s*3}" height="${s*0.18}" fill="#F59E0B"/>
          <!-- Columns -->
          ${[-1,-0.33,0.33,1].map((x)=>`
            <rect x="${x*s-8}" y="${-s*0.25}" width="16" height="${s*1.25}" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="2"/>
            <ellipse cx="${x*s}" cy="${-s*0.25}" rx="10" ry="5" fill="#F8FAFC"/>
            <ellipse cx="${x*s}" cy="${s*1.0}" rx="10" ry="5" fill="#F8FAFC"/>
          `).join('')}
          <!-- Base -->
          <rect x="${-s*1.65}" y="${s}" width="${s*3.3}" height="${s*0.22}" fill="#F59E0B"/>
          <!-- Door -->
          <rect x="${-s*0.22}" y="${s*0.42}" width="${s*0.44}" height="${s*0.58}" rx="6" fill="#1E3A8A"/>
          <!-- Rupee sign -->
          <text x="0" y="${-s*0.72}" text-anchor="middle" font-size="${s*0.52}" font-weight="bold" fill="#92400E" font-family="sans-serif">₹</text>
        </g>`;
      break;

    case 'stock':
      visual = `
        <g>
          <polyline points="${cx-s*1.7},${cy+s*0.65} ${cx-s*1.0},${cy+s*0.2} ${cx-s*0.45},${cy+s*0.45} ${cx+s*0.25},${cy-s*0.45} ${cx+s*0.75},${cy-s*0.15} ${cx+s*1.6},${cy-s*1.0}"
            fill="none" stroke="#34D399" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Candle bars -->
          ${[[cx-s*1.0,cy+s*0.65,cy+s*0.2],[cx-s*0.45,cy+s*0.65,cy+s*0.45],[cx+s*0.25,cy+s*0.65,cy-s*0.45],[cx+s*0.75,cy+s*0.65,cy-s*0.15]].map(([bx,by1,by2],i)=>{
            const green=i>1;
            return `<rect x="${bx-8}" y="${Math.min(by1,by2)-s*0.1}" width="16" height="${Math.abs(by1-by2)+s*0.2}" rx="3"
              fill="${green?'#34D399':'#F87171'}" fill-opacity="0.7"/>`;
          }).join('')}
          <!-- Up arrow -->
          <path d="M ${cx+s*0.95} ${cy-s*1.0} L ${cx+s*1.6} ${cy-s*1.0} L ${cx+s*1.6} ${cy-s*0.35}"
            fill="none" stroke="#34D399" stroke-width="12"/>
        </g>`;
      break;

    case 'currency':
      visual = `
        <g transform="translate(${cx},${cy})">
          <circle r="${s*1.2}" fill="#FBBF24" stroke="${str}" stroke-width="${sw}"/>
          <!-- Coin depth ring -->
          <ellipse cx="6" cy="6" rx="${s*1.2}" ry="${s*1.2}" fill="#D97706" fill-opacity="0.4"/>
          <circle r="${s*1.2}" fill="#FBBF24" stroke="${str}" stroke-width="${sw}"/>
          <circle r="${s*0.9}" fill="none" stroke="#D97706" stroke-width="4"/>
          <text x="0" y="${s*0.42}" text-anchor="middle" font-size="${s*1.25}" font-weight="bold" fill="#78350F" font-family="sans-serif">₹</text>
        </g>`;
      break;

    case 'farm':
      visual = `
        <g>
          <!-- Sun -->
          <circle cx="${cx+s*1.25}" cy="${cy-s*1.1}" r="${s*0.42}" fill="#FBBF24"/>
          <!-- Field -->
          <path d="M ${cx-s*2.2} ${cy+s*1.05} Q ${cx} ${cy+s*0.1} ${cx+s*2.2} ${cy+s*1.05} L ${cx+s*2.2} ${cy+s*1.8} L ${cx-s*2.2} ${cy+s*1.8} Z" fill="#15803D"/>
          <path d="M ${cx-s*1.7} ${cy+s*1.7} Q ${cx} ${cy+s*0.65} ${cx+s*1.7} ${cy+s*1.7}" fill="none" stroke="#86EFAC" stroke-width="10"/>
          <!-- Crop rows -->
          ${Array.from({length:5},(_,i)=>`<line x1="${cx-s*2.0}" y1="${cy+s*(0.5+i*0.26)}" x2="${cx+s*2.0}" y2="${cy+s*(0.5+i*0.26)}" stroke="#86EFAC" stroke-opacity="0.35" stroke-width="3"/>`).join('')}
          <!-- Tractor -->
          <g transform="translate(${cx},${cy+s*0.15})">
            <circle cx="${-s*0.85}" cy="${s*0.95}" r="${s*0.38}" fill="#0F172A" stroke="#CBD5E1" stroke-width="5"/>
            <circle cx="${s*0.75}"  cy="${s*0.95}" r="${s*0.27}" fill="#0F172A" stroke="#CBD5E1" stroke-width="5"/>
            <rect x="${-s*1.05}" y="${s*0.1}" width="${s*1.8}" height="${s*0.55}" rx="10" fill="#F97316" stroke="${str}" stroke-width="5"/>
            <rect x="${-s*0.35}" y="${-s*0.55}" width="${s*0.85}" height="${s*0.7}" rx="8" fill="#38BDF8" stroke="${str}" stroke-width="5"/>
            <!-- Exhaust pipe -->
            <rect x="${s*0.4}" y="${-s*0.72}" width="10" height="${s*0.4}" rx="4" fill="#64748B"/>
          </g>
        </g>`;
      break;

    case 'education':
      visual = `
        <g transform="translate(${cx},${cy})">
          <!-- Graduation cap -->
          <path d="M ${-s*1.9} ${-s*0.65} L 0 ${-s*1.45} L ${s*1.9} ${-s*0.65} L 0 ${s*0.15} Z"
            fill="#FBBF24" stroke="${str}" stroke-width="${sw}"/>
          <!-- Cap top cylinder -->
          <ellipse cx="0" cy="${-s*0.65}" rx="${s*0.55}" ry="${s*0.18}" fill="#D97706"/>
          <!-- Diploma scroll -->
          <path d="M ${-s*1.25} ${-s*0.35} V ${s*1.15} Q 0 ${s*1.8} ${s*1.25} ${s*1.15} V ${-s*0.35}"
            fill="#2563EB" stroke="${str}" stroke-width="${sw}"/>
          <!-- Scroll lines -->
          ${Array.from({length:4},(_,i)=>`<line x1="${-s*0.9}" y1="${s*(0.1+i*0.3)}" x2="${s*0.9}" y2="${s*(0.1+i*0.3)}" stroke="#93C5FD" stroke-opacity="0.5" stroke-width="3"/>`).join('')}
          <!-- Ribbon -->
          <circle cx="0" cy="${s*0.65}" r="${s*0.22}" fill="#FBBF24" stroke="${str}" stroke-width="3"/>
          <!-- Tassel cord -->
          <path d="M ${s*1.9} ${-s*0.65} V ${s*0.65}" stroke="#F97316" stroke-width="8"/>
          <circle cx="${s*1.9}" cy="${s*0.78}" r="10" fill="#F97316"/>
          <!-- Tassel threads -->
          ${Array.from({length:4},(_,i)=>`<line x1="${s*1.9+(-6+i*4)}" y1="${s*0.78}" x2="${s*1.9+(-6+i*4)+4}" y2="${s*1.3}" stroke="#FBBF24" stroke-width="2.5"/>`).join('')}
        </g>`;
      break;

    case 'recruitment':
      visual = `
        <g transform="translate(${cx},${cy})">
          <!-- Resume/document -->
          <rect x="${-s*1.75}" y="${-s*1.18}" width="${s*1.25}" height="${s*1.72}"
            rx="${s*0.12}" fill="#F8FAFC" stroke="${str}" stroke-width="${sw}"/>
          <path d="M ${-s*1.48} ${-s*0.72} h ${s*0.7} M ${-s*1.48} ${-s*0.38} h ${s*0.7} M ${-s*1.48} ${-s*0.04} h ${s*0.48}"
            stroke="#2563EB" stroke-width="5" stroke-linecap="round"/>
          <!-- Star rating bars -->
          <path d="M ${-s*1.48} ${s*0.3} h ${s*0.7}" stroke="#F59E0B" stroke-width="5"/>
          <!-- Person silhouette -->
          <circle cx="${s*0.35}" cy="${-s*0.72}" r="${s*0.43}" fill="#F1C7A5" stroke="${str}" stroke-width="${sw}"/>
          <path d="M ${-s*0.42} ${s*0.9} Q ${-s*0.28} ${-s*0.18} ${s*0.35} ${-s*0.18} Q ${s} ${-s*0.18} ${s*1.08} ${s*0.9} Z"
            fill="#1D4ED8" stroke="${str}" stroke-width="${sw}"/>
          <!-- Briefcase badge -->
          <rect x="${s*0.92}" y="${s*0.18}" width="${s*1.05}" height="${s*0.78}"
            rx="${s*0.12}" fill="#D97706" stroke="${str}" stroke-width="${sw}"/>
          <path d="M ${s*1.2} ${s*0.18} v ${-s*0.22} q 0 ${-s*0.25} ${s*0.25} ${-s*0.25} h ${s*0.05} q ${s*0.25} 0 ${s*0.25} ${s*0.25} v ${s*0.22}"
            fill="none" stroke="#FDE68A" stroke-width="6"/>
          <!-- Tick / approve mark -->
          <path d="M ${s*1.18} ${s*0.55} l ${s*0.18} ${s*0.18} l ${s*0.36} ${-s*0.4}"
            fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`;
      break;

    case 'sports':
      visual = `
        <g transform="translate(${cx},${cy})">
          <!-- Ball -->
          <circle r="${s*1.25}" fill="#F8FAFC" stroke="${str}" stroke-width="${sw}"/>
          <!-- Pentagon seam pattern (football) -->
          <path d="M 0 ${-s*0.48} L ${s*0.46} ${-s*0.15} L ${s*0.28} ${s*0.4} L ${-s*0.28} ${s*0.4} L ${-s*0.46} ${-s*0.15} Z" fill="#1E293B"/>
          <path d="M 0 ${-s*0.48} L 0 ${-s*1.2} M ${s*0.46} ${-s*0.15} L ${s*1.18} ${-s*0.38}
            M ${s*0.28} ${s*0.4} L ${s*0.72} ${s*1.02} M ${-s*0.28} ${s*0.4} L ${-s*0.72} ${s*1.02}
            M ${-s*0.46} ${-s*0.15} L ${-s*1.18} ${-s*0.38}" fill="none" stroke="#1E293B" stroke-width="7"/>
          <!-- Shine -->
          <circle cx="${-s*0.4}" cy="${-s*0.6}" r="${s*0.25}" fill="#FFFFFF" fill-opacity="0.35"/>
        </g>`;
      break;

    default:
      visual = `
        <circle cx="${cx}" cy="${cy}" r="${s}" fill="${acc}" fill-opacity="0.7" stroke="${str}" stroke-width="${sw}"/>
        <circle cx="${cx}" cy="${cy}" r="${s*0.45}" fill="#FFFFFF" fill-opacity="0.5"/>`;
      break;
  }

  return `
    <g>
      <circle cx="${cx}" cy="${cy}" r="${s*2.1}" fill="${acc}" fill-opacity="${cartoon?'0.11':'0.09'}"/>
      ${visual}
    </g>`;
}
