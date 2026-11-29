/**
 * Animated 2D / 2.5D infographic layer for Hindi Video Studio.
 *
 * यह मॉड्यूल एक ASS (libass) स्क्रिप्ट बनाता है जिसमें वेक्टर आकृतियां, काउंट-अप अंक और
 * प्रगति पट्टियां हैं। इसे FFmpeg के `ass=` filter से वीडियो पर चढ़ाया जाता है।
 *
 * ASS क्यों (SVG/PNG overlay क्यों नहीं):
 *  - हर एनिमेशन voice के शब्द-समय (ms) से सीधे जुड़ता है, यानी असली सिंक।
 *  - टेक्स्ट वही फ़ॉन्ट इस्तेमाल करता है जो कैप्शन में है (hindiTextAnimation.ts का fontsdir),
 *    इसलिए देवनागरी हर सर्वर पर सही दिखती है।
 *  - एक ही हल्का filter लगता है; Render Free के कम CPU पर भारी overlay चेन से बेहतर है।
 *
 * परतें (नीचे से ऊपर):
 *   0  scrim (सिर्फ़ फोटो पृष्ठभूमि पर), धुंधले रंगीन orbs, तैरते कण   -> गहराई (parallax)
 *   3  ऊपर की प्रगति रेखा (बोली जा रही अवधि के साथ भरती है)
 *   4  voice equalizer (हर शब्द पर उछलता है)                         -> सिर्फ़ motionLevel 'full'
 *  10+ stat cards: स्क्रिप्ट में आई संख्याओं (50%, ₹5,000, 75,000 आदि) के बोले जाने के
 *      क्षण पर card अंदर आता है और अंक 0 से गिनकर चढ़ता है
 *
 * यह फाइल अकेली कुछ नहीं बदलती; server.ts (फाइल 4) में इसे जोड़ा जाएगा।
 */

import { computeCaptionLayout, HINDI_FONT_FAMILY } from './hindiTextAnimation.ts';
import type { VoiceWordTiming } from './hindiTextAnimation.ts';

export type MotionLevel = 'off' | 'light' | 'full';
export type MotionTheme =
  | 'jobs'
  | 'money'
  | 'science'
  | 'tech'
  | 'nature'
  | 'health'
  | 'general';

export interface StatBeat {
  /** voice में संख्या वाले शब्द का क्रम */
  tokenIndex: number;
  /** संख्या बोले जाने का समय (ms) */
  startMs: number;
  value: number;
  decimals: number;
  /** Indian grouping (75,000 / 1,50,000) जब स्रोत में अल्पविराम था */
  grouped: boolean;
  devanagariDigits: boolean;
  isPercent: boolean;
  isYear: boolean;
  prefix: string;
  /** संख्या के बाद दिखने वाला हिस्सा, जैसे "%" या " लाख" */
  suffix: string;
  label: string;
}

export interface MotionInfographicParams {
  /** पूरा आउटपुट canvas (ASS PlayRes यही होगा) */
  width: number;
  height: number;
  isVertical: boolean;
  sceneNumber: number;
  sceneDurationSec: number;
  videoType: string;
  voiceScript: string;
  screenText: string;
  wordTimings: VoiceWordTiming[];
  /** Disha Manch 9:16 हेडर/फुटर की ऊंचाई (नहीं हैं तो 0) */
  headerH?: number;
  footerH?: number;
  /** कैप्शन card के नीचे छोड़ी गई जगह; कैप्शन बनाते समय जो मान दिया था वही दें */
  captionBottomReservedPx?: number;
  /** डिफ़ॉल्ट 'light' (Render Free के लिए) */
  motionLevel?: MotionLevel;
  /** पृष्ठभूमि असली फोटो/AI इमेज है तो पठनीयता के लिए हल्का scrim जुड़ता है */
  hasPhotoBackground?: boolean;
  fontName?: string;
}

/* ------------------------------------------------------------------ */
/* छोटे सहायक                                                          */
/* ------------------------------------------------------------------ */

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const r1 = (n: number) => Math.round(n * 10) / 10;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function assColor(hex: string): string {
  const h = hex.replace('#', '');
  return `&H${h.slice(4, 6)}${h.slice(2, 4)}${h.slice(0, 2)}&`.toUpperCase();
}

/** opacity 1 = पूरा दिखे, 0 = पारदर्शी */
function assAlpha(opacity: number): string {
  const a = Math.round((1 - clamp(opacity, 0, 1)) * 255);
  return `&H${a.toString(16).padStart(2, '0').toUpperCase()}&`;
}

function formatAssTime(totalMs: number): string {
  const c = Math.max(0, Math.round(totalMs));
  const h = Math.floor(c / 3600000);
  const m = Math.floor((c % 3600000) / 60000);
  const s = Math.floor((c % 60000) / 1000);
  const cs = Math.floor((c % 1000) / 10);
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

function escapeAssText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/\r?\n/g, ' ');
}

/* ------------------------------------------------------------------ */
/* ASS drawing paths                                                   */
/* ------------------------------------------------------------------ */

function roundedRectPath(w: number, h: number, radius: number): string {
  const r = r1(Math.min(radius, w / 2, h / 2));
  const W = r1(w);
  const H = r1(h);
  return (
    `m ${r} 0 l ${r1(W - r)} 0 b ${W} 0 ${W} 0 ${W} ${r} ` +
    `l ${W} ${r1(H - r)} b ${W} ${H} ${W} ${H} ${r1(W - r)} ${H} ` +
    `l ${r} ${H} b 0 ${H} 0 ${H} 0 ${r1(H - r)} ` +
    `l 0 ${r} b 0 0 0 0 ${r} 0`
  );
}

function circlePath(radius: number): string {
  const r = r1(radius);
  const d = r1(r * 2);
  const k = r1(r * 0.5523);
  return (
    `m 0 ${r} b 0 ${r1(r - k)} ${r1(r - k)} 0 ${r} 0 ` +
    `b ${r1(r + k)} 0 ${d} ${r1(r - k)} ${d} ${r} ` +
    `b ${d} ${r1(r + k)} ${r1(r + k)} ${d} ${r} ${d} ` +
    `b ${r1(r - k)} ${d} 0 ${r1(r + k)} 0 ${r}`
  );
}

interface ShapeOpts {
  layer: number;
  startMs: number;
  endMs: number;
  x: number;
  y: number;
  an?: number;
  color: string;
  opacity: number;
  path: string;
  blur?: number;
  fadeInMs?: number;
  fadeOutMs?: number;
  move?: { x2: number; y2: number; t1?: number; t2?: number };
  borderColor?: string;
  borderWidth?: number;
  borderOpacity?: number;
  extra?: string;
}

function shapeEvent(o: ShapeOpts): string {
  const an = o.an ?? 7;
  const pos = o.move
    ? `\\move(${r1(o.x)},${r1(o.y)},${r1(o.move.x2)},${r1(o.move.y2)},${Math.round(o.move.t1 ?? 0)},${Math.round(o.move.t2 ?? o.endMs - o.startMs)})`
    : `\\pos(${r1(o.x)},${r1(o.y)})`;
  const border =
    o.borderColor && (o.borderWidth ?? 0) > 0
      ? `\\bord${o.borderWidth}\\3c${assColor(o.borderColor)}\\3a${assAlpha(o.borderOpacity ?? 1)}`
      : `\\bord0`;
  const blur = o.blur ? `\\blur${r1(o.blur)}` : '';
  const fad =
    o.fadeInMs || o.fadeOutMs
      ? `\\fad(${Math.round(o.fadeInMs ?? 0)},${Math.round(o.fadeOutMs ?? 0)})`
      : '';

  return (
    `Dialogue: ${o.layer},${formatAssTime(o.startMs)},${formatAssTime(o.endMs)},MotionShape,,0,0,0,,` +
    `{\\an${an}${pos}\\1c${assColor(o.color)}\\1a${assAlpha(o.opacity)}${border}\\shad0${blur}${fad}${o.extra ?? ''}\\p1}` +
    `${o.path}{\\p0}`
  );
}

interface TextOpts {
  layer: number;
  startMs: number;
  endMs: number;
  x: number;
  y: number;
  text: string;
  fontSize: number;
  color: string;
  bold?: boolean;
  fadeInMs?: number;
  fadeOutMs?: number;
  extra?: string;
}

function textEvent(o: TextOpts): string {
  const fad =
    o.fadeInMs || o.fadeOutMs
      ? `\\fad(${Math.round(o.fadeInMs ?? 0)},${Math.round(o.fadeOutMs ?? 0)})`
      : '';
  return (
    `Dialogue: ${o.layer},${formatAssTime(o.startMs)},${formatAssTime(o.endMs)},MotionText,,0,0,0,,` +
    `{\\an5\\pos(${r1(o.x)},${r1(o.y)})\\fs${Math.round(o.fontSize)}\\b${o.bold === false ? 0 : 1}` +
    `\\1c${assColor(o.color)}\\3c&H040810&\\bord2.4\\shad0${fad}${o.extra ?? ''}}${escapeAssText(o.text)}`
  );
}

/* ------------------------------------------------------------------ */
/* थीम और रंग                                                          */
/* ------------------------------------------------------------------ */

interface Palette {
  orbs: [string, string, string];
  accent: string;
  card: string;
  particle: string;
}

const PALETTES: Record<MotionTheme, Palette> = {
  // Disha Manch ब्रांड: गहरा नीला + पीला
  jobs: { orbs: ['#2563EB', '#1D4ED8', '#F59E0B'], accent: '#FFD43B', card: '#0B1B4D', particle: '#BFDBFE' },
  general: { orbs: ['#2563EB', '#3B82F6', '#F59E0B'], accent: '#FFD43B', card: '#0B1B4D', particle: '#DBEAFE' },
  money: { orbs: ['#059669', '#10B981', '#F59E0B'], accent: '#FBBF24', card: '#052E2B', particle: '#A7F3D0' },
  science: { orbs: ['#6D28D9', '#7C3AED', '#06B6D4'], accent: '#67E8F9', card: '#1E1B4B', particle: '#DDD6FE' },
  tech: { orbs: ['#0284C7', '#06B6D4', '#6366F1'], accent: '#38BDF8', card: '#082F49', particle: '#BAE6FD' },
  nature: { orbs: ['#15803D', '#65A30D', '#0D9488'], accent: '#BEF264', card: '#052E16', particle: '#D9F99D' },
  health: { orbs: ['#0D9488', '#14B8A6', '#E11D48'], accent: '#5EEAD4', card: '#042F2E', particle: '#CCFBF1' },
};

const THEME_PATTERNS: Array<[MotionTheme, RegExp]> = [
  ['jobs', /भर्ती|नौकरी|परीक्षा|सरकारी|वैकेंसी|रिक्ति|आवेदन|पद\b|पदों|recruit|vacanc|exam|\bjob/i],
  ['money', /योजना|रुपये|रुपए|₹|लाख|करोड़|बैंक|पेंशन|सब्सिडी|ऋण|लोन|बजट|scheme|bank|loan|budget|salary/i],
  ['science', /चंद्र|इसरो|अंतरिक्ष|रॉकेट|विज्ञान|ग्रह|उपग्रह|isro|space|rocket|science/i],
  ['tech', /डिजिटल|मोबाइल|इंटरनेट|ऐप|एआई|\bAI\b|ऑनलाइन|सॉफ्टवेयर|digital|online|internet/i],
  ['nature', /नदी|पर्यावरण|जंगल|मौसम|कृषि|किसान|खेती|बारिश|पेड़|environment|farm|forest/i],
  ['health', /स्वास्थ्य|अस्पताल|बीमारी|दवा|टीका|आयुष्मान|health|hospital|vaccine/i],
];

export function detectMotionTheme(text: string): MotionTheme {
  for (const [theme, re] of THEME_PATTERNS) {
    if (re.test(text)) return theme;
  }
  return 'general';
}

/* ------------------------------------------------------------------ */
/* स्क्रिप्ट से संख्याएं (stat beats)                                    */
/* ------------------------------------------------------------------ */

const NUMBER_RE =
  /^(₹|रु\.?|Rs\.?)?([0-9०-९]+(?:,[0-9०-९]+)*(?:\.[0-9०-९]+)?)(%|\+)?$/i;
const UNIT_WORDS = new Set([
  'लाख', 'करोड़', 'करोड', 'हज़ार', 'हजार', 'अरब', 'सौ',
  'lakh', 'crore', 'thousand', 'million', 'billion',
]);
/** label के अंत में आने पर हटाए जाने वाले जोड़/संबंध शब्द */
const TRAILING_FILLERS = new Set([
  'और', 'तथा', 'एवं', 'व', 'कि', 'है', 'हैं', 'का', 'की', 'के', 'को', 'से', 'में', 'पर', 'तक', 'भी', 'ही',
]);
const PERCENT_WORDS = new Set(['प्रतिशत', 'फीसदी', 'फ़ीसदी', 'परसेंट', 'percent']);

function toAsciiDigits(s: string): string {
  return s.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x966));
}

function stripToken(raw: string): string {
  return raw
    .replace(/^[“"'‘’(\[{]+/, '')
    .replace(/[”"'’)\]}:;!?।॥,.]+$/, '');
}

function normalizeWord(word: string): string {
  return word
    .normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .toLowerCase()
    .replace(/[.,!?;:"'“”‘’()[\]{}<>।॥\-—–_/|%₹]/g, '')
    .trim();
}

/** voice के हर शब्द (token) का शुरुआती समय; Edge timings से मिलान, बाकी interpolate */
function resolveTokenTimes(
  tokens: string[],
  timings: VoiceWordTiming[],
  sceneMs: number
): number[] {
  const n = tokens.length;
  const valid = timings
    .filter((t) => Number.isFinite(t.offsetMs) && Number.isFinite(t.durationMs) && t.durationMs > 0)
    .slice()
    .sort((a, b) => a.offsetMs - b.offsetMs);

  const speechStart = valid.length ? Math.max(40, valid[0].offsetMs) : 120;
  const last = valid[valid.length - 1];
  const speechEnd = last
    ? Math.min(sceneMs - 80, last.offsetMs + Math.max(100, last.durationMs))
    : Math.max(800, sceneMs - 250);
  const span = Math.max(600, speechEnd - speechStart);

  const times: number[] = new Array(n).fill(-1);

  if (valid.length > 0) {
    const normT = valid.map((t) => normalizeWord(t.text));
    let cursor = 0;
    tokens.forEach((tok, i) => {
      const nt = normalizeWord(tok);
      if (!nt) return;
      const limit = Math.min(valid.length, cursor + 8);
      for (let j = cursor; j < limit; j++) {
        if (normT[j] === nt) {
          times[i] = valid[j].offsetMs;
          cursor = j + 1;
          break;
        }
      }
    });
  }

  const known = times.map((t, i) => (t >= 0 ? i : -1)).filter((i) => i >= 0);

  if (known.length === 0) {
    return tokens.map((_, i) => Math.round(speechStart + (i / Math.max(1, n)) * span));
  }

  const out = times.slice();
  const firstK = known[0];
  const lastK = known[known.length - 1];
  const perWord = span / Math.max(1, n);

  for (let i = firstK - 1; i >= 0; i--) out[i] = Math.max(0, out[i + 1] - perWord);
  for (let i = lastK + 1; i < n; i++) out[i] = out[i - 1] + perWord;

  for (let k = 0; k < known.length - 1; k++) {
    const a = known[k];
    const b = known[k + 1];
    for (let i = a + 1; i < b; i++) {
      out[i] = out[a] + ((out[b] - out[a]) * (i - a)) / (b - a);
    }
  }
  return out.map((t) => Math.round(t));
}

export function extractStatBeats(
  voiceScript: string,
  wordTimings: VoiceWordTiming[],
  sceneMs: number
): StatBeat[] {
  const tokens = voiceScript.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const times = resolveTokenTimes(tokens, wordTimings, sceneMs);
  type Candidate = StatBeat & { score: number };
  const found: Candidate[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const clean = stripToken(tokens[i]);
    const m = NUMBER_RE.exec(clean);
    if (!m) continue;

    const currency = Boolean(m[1]);
    const numberText = m[2];
    const tail = m[3] ?? '';
    const ascii = toAsciiDigits(numberText).replace(/,/g, '');
    const value = parseFloat(ascii);
    if (!Number.isFinite(value)) continue;

    const decimals = ascii.includes('.') ? ascii.split('.')[1].length : 0;
    const isYear = decimals === 0 && !numberText.includes(',') && value >= 1900 && value <= 2100 && !tail && !currency;

    let isPercent = tail === '%';
    let unit = '';
    let labelFrom = i + 1;

    const nextClean = tokens[i + 1] ? stripToken(tokens[i + 1]) : '';
    if (nextClean && PERCENT_WORDS.has(nextClean.toLowerCase())) {
      isPercent = true;
      labelFrom = i + 2;
    } else if (nextClean && UNIT_WORDS.has(nextClean.toLowerCase())) {
      unit = nextClean;
      labelFrom = i + 2;
    }

    // एक अंक की बिना इकाई वाली संख्या (जैसे "चंद्रयान 3") नाम का हिस्सा है, stat नहीं
    if (!isPercent && !currency && !unit && !isYear && ascii.replace('.', '').length < 2) continue;

    // label: संख्या के बाद के 3 शब्द (अगली संख्या या वाक्य के अंत तक);
    // अगर वह बहुत छोटा/खाली हो ("है" जैसा) तो संख्या से पहले के 2 शब्द
    const words: string[] = [];
    for (let j = labelFrom; j < tokens.length && words.length < 3; j++) {
      const w = stripToken(tokens[j]);
      if (NUMBER_RE.test(w)) break;
      if (w) words.push(w);
      if (/[।.!?]$/.test(tokens[j])) break;
    }
    if (graphemeCount(words.join(' ')) < 4) {
      const before: string[] = [];
      for (let j = i - 1; j >= 0 && before.length < 2; j--) {
        const w = stripToken(tokens[j]);
        if (NUMBER_RE.test(w)) break;
        if (j < i - 1 && /[।.!?]$/.test(tokens[j])) break;
        if (w) before.unshift(w);
      }
      if (before.length > 0) {
        words.length = 0;
        words.push(...before);
      }
    }

    while (words.length > 1 && TRAILING_FILLERS.has(words[words.length - 1])) words.pop();

    const score =
      (isPercent ? 3 : 0) + (currency ? 3 : 0) + (unit ? 2 : 0) + (ascii.length >= 3 ? 1 : 0) + (isYear ? 0 : 1);

    found.push({
      tokenIndex: i,
      startMs: times[i],
      value,
      decimals,
      grouped: numberText.includes(','),
      devanagariDigits: /[०-९]/.test(numberText),
      isPercent,
      isYear,
      prefix: currency ? '₹' : '',
      suffix: isPercent ? '%' : unit ? ` ${unit}` : tail === '+' ? '+' : '',
      label: words.join(' '),
      score,
    });
  }

  return found
    .sort((a, b) => b.score - a.score || a.startMs - b.startMs)
    .slice(0, 3)
    .sort((a, b) => a.startMs - b.startMs)
    .map(({ score: _score, ...beat }) => beat);
}

/* ------------------------------------------------------------------ */
/* अंकों का प्रारूप                                                    */
/* ------------------------------------------------------------------ */

function groupIndian(intPart: string): string {
  if (intPart.length <= 3) return intPart;
  const last3 = intPart.slice(-3);
  const rest = intPart.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${rest},${last3}`;
}

export function formatStatNumber(beat: StatBeat, value: number): string {
  const fixed = Math.abs(value).toFixed(beat.decimals);
  const [intPart, frac] = fixed.split('.');
  let text = beat.grouped && !beat.isYear ? groupIndian(intPart) : intPart;
  if (frac !== undefined) text += `.${frac}`;
  if (beat.devanagariDigits) {
    text = text.replace(/[0-9]/g, (d) => String.fromCharCode(0x966 + Number(d)));
  }
  return `${beat.prefix}${text}${beat.suffix}`;
}

function graphemeCount(text: string): number {
  return Array.from(text).length;
}

/* ------------------------------------------------------------------ */
/* मुख्य निर्माता                                                      */
/* ------------------------------------------------------------------ */

export function buildMotionInfographicAss(params: MotionInfographicParams): string | null {
  const {
    width,
    height,
    isVertical,
    sceneNumber,
    sceneDurationSec,
    videoType,
    voiceScript,
    screenText,
    wordTimings,
    headerH = 0,
    footerH = 0,
    motionLevel = 'light',
    hasPhotoBackground = false,
    fontName = HINDI_FONT_FAMILY,
  } = params;

  if (motionLevel === 'off') return null;

  const full = motionLevel === 'full';
  const parallax = videoType === '2_5d_parallax' || videoType === '3d_realistic';
  const sceneMs = Math.max(1000, Math.round(sceneDurationSec * 1000));
  const endAll = sceneMs - 30;

  const theme = detectMotionTheme(`${screenText} ${voiceScript}`);
  const pal = PALETTES[theme];
  const rand = mulberry32(sceneNumber * 7919 + (parallax ? 17 : 5));

  // सुरक्षित क्षेत्र: हेडर के नीचे से कैप्शन card के ऊपर तक
  const captionLayout = computeCaptionLayout({
    width,
    height,
    isVertical,
    screenText,
    bottomReservedPx: params.captionBottomReservedPx,
  });
  const areaTop = headerH + (isVertical ? 40 : 44);
  const areaBottomRaw = captionLayout ? captionLayout.cardY - 30 : height - footerH - 50;
  const areaBottom = Math.max(areaBottomRaw, areaTop + 320);
  const areaH = areaBottom - areaTop;
  const sideMargin = isVertical ? 60 : 120;

  const events: string[] = [];

  /* ---------- 0: scrim + orbs + कण (गहराई) ---------- */
  if (hasPhotoBackground) {
    events.push(
      shapeEvent({
        layer: 0, startMs: 0, endMs: endAll, x: 0, y: 0,
        color: '#060913', opacity: 0.34,
        path: `m 0 0 l ${width} 0 ${width} ${height} 0 ${height}`,
        fadeInMs: 300,
      })
    );
  }

  // बड़े धुंधले orbs हर फ्रेम पर बड़ा bitmap मिलाते हैं, इसलिए महंगे हैं (नाप: 1 बड़ा orb ~ +2s
  // प्रति 7s Scene)। 'light' में orbs नहीं; 'full' में दो छोटे orbs।
  const orbCount = full ? 2 : 0;
  const depthMove = parallax ? [0.6, 1.5] : [0.35, 0.6];
  const depthBlur = parallax ? [38, 28] : [34, 30];
  for (let i = 0; i < orbCount; i++) {
    const radius = (0.12 + rand() * 0.1) * Math.min(width, height) * (parallax ? 1 + i * 0.12 : 1);
    const cx = width * (0.15 + rand() * 0.7);
    const cy = areaTop + areaH * (0.1 + rand() * 0.8);
    const sign = rand() > 0.5 ? 1 : -1;
    const dx = sign * width * (0.05 + rand() * 0.1) * depthMove[i] * 2;
    const dy = (rand() - 0.5) * height * 0.08 * depthMove[i] * 2;
    events.push(
      shapeEvent({
        layer: 1, startMs: 0, endMs: endAll, x: cx, y: cy, an: 5,
        color: pal.orbs[i % 3], opacity: parallax ? 0.2 + 0.04 * i : 0.2,
        path: circlePath(radius), blur: depthBlur[i],
        fadeInMs: 500,
        move: { x2: cx + dx, y2: cy + dy, t1: 0, t2: endAll },
      })
    );
  }

  const particleCount = full ? (parallax ? 16 : 10) : parallax ? 7 : 4;
  for (let i = 0; i < particleCount; i++) {
    const depth = parallax ? 0.5 + rand() * 1.5 : 1;
    const size = (3 + rand() * 5) * (parallax ? depth : 1);
    const px = width * (0.05 + rand() * 0.9);
    const py = areaTop + areaH * (0.05 + rand() * 0.9);
    const rise = (60 + rand() * 120) * depth;
    const sway = (rand() - 0.5) * 80 * depth;
    events.push(
      shapeEvent({
        layer: 2, startMs: 0, endMs: endAll, x: px, y: py, an: 5,
        color: pal.particle, opacity: 0.35 + rand() * 0.4,
        path: circlePath(size), blur: parallax && depth < 0.9 ? 2 : 0.6,
        fadeInMs: 600,
        move: { x2: px + sway, y2: py - rise, t1: 0, t2: endAll },
      })
    );
  }

  /* ---------- वॉयस की अवधि ---------- */
  const validTimings = wordTimings
    .filter((t) => Number.isFinite(t.offsetMs) && Number.isFinite(t.durationMs) && t.durationMs > 0)
    .slice()
    .sort((a, b) => a.offsetMs - b.offsetMs);
  const speechStart = validTimings.length ? Math.max(60, validTimings[0].offsetMs) : 150;
  const lastT = validTimings[validTimings.length - 1];
  const speechEnd = lastT
    ? Math.min(sceneMs - 60, lastT.offsetMs + Math.max(100, lastT.durationMs))
    : Math.max(speechStart + 600, sceneMs - 300);

  /* ---------- 3: ऊपर की प्रगति रेखा ---------- */
  {
    const barX = sideMargin;
    const barW = width - sideMargin * 2;
    const barY = areaTop - (isVertical ? 18 : 22);
    const barH = 8;
    events.push(
      shapeEvent({
        layer: 3, startMs: 0, endMs: endAll, x: barX, y: barY, an: 7,
        color: '#FFFFFF', opacity: 0.22,
        path: roundedRectPath(barW, barH, 4), fadeInMs: 300,
      })
    );
    events.push(
      shapeEvent({
        layer: 3, startMs: speechStart, endMs: endAll, x: barX, y: barY, an: 7,
        color: pal.accent, opacity: 0.95,
        path: roundedRectPath(barW, barH, 4),
        extra:
          `\\clip(${r1(barX)},${r1(barY - 2)},${r1(barX + 1)},${r1(barY + barH + 2)})` +
          `\\t(0,${Math.max(200, speechEnd - speechStart)},` +
          `\\clip(${r1(barX)},${r1(barY - 2)},${r1(barX + barW)},${r1(barY + barH + 2)}))`,
      })
    );
  }

  /* ---------- 4: voice equalizer (सिर्फ़ 'full') ---------- */
  if (full && validTimings.length > 0) {
    const bars = 5;
    const bw = 12;
    const gap = 10;
    const maxH = 64;
    const eqW = bars * bw + (bars - 1) * gap;
    const eqX = width - sideMargin - eqW;
    const eqBottom = areaTop + (isVertical ? 96 : 92);
    const pattern = [0.55, 0.9, 0.7, 1.0, 0.62];

    for (let b = 0; b < bars; b++) {
      const bx = eqX + b * (bw + gap) + bw / 2;
      events.push(
        shapeEvent({
          layer: 4, startMs: 0, endMs: endAll, x: bx, y: eqBottom, an: 2,
          color: '#FFFFFF', opacity: 0.35,
          path: roundedRectPath(bw, maxH, 6),
          extra: `\\fscy16`, fadeInMs: 300,
        })
      );
    }

    validTimings.forEach((t, idx) => {
      const nextStart = validTimings[idx + 1]?.offsetMs ?? sceneMs;
      const dur = clamp(Math.min(t.durationMs + 80, nextStart - t.offsetMs), 90, 520);
      for (let b = 0; b < bars; b++) {
        const h = Math.round(clamp(pattern[(b + idx) % bars] * (60 + ((idx * 37 + b * 23) % 40)), 30, 100));
        const bx = eqX + b * (bw + gap) + bw / 2;
        events.push(
          shapeEvent({
            layer: 5, startMs: t.offsetMs, endMs: Math.min(endAll, t.offsetMs + dur), x: bx, y: eqBottom, an: 2,
            color: pal.accent, opacity: 0.95,
            path: roundedRectPath(bw, maxH, 6),
            extra: `\\fscy${h}\\t(0,${dur},0.5,\\fscy16)`,
          })
        );
      }
    });
  }

  /* ---------- 10+: stat cards ---------- */
  const stats = extractStatBeats(voiceScript, wordTimings, sceneMs).filter(
    (s) => s.startMs < sceneMs - 900
  );

  // दो card के बीच कम से कम 450ms का अंतर
  const cardStarts: number[] = [];
  stats.forEach((s, i) => {
    let start = Math.max(0, s.startMs - 180);
    if (i > 0) start = Math.max(start, cardStarts[i - 1] + 450);
    cardStarts.push(start);
  });

  const n = stats.length;
  const cardW = isVertical ? width - 140 : Math.min(560, Math.floor((width - sideMargin * 2 - (n - 1) * 40) / Math.max(1, n)));
  const cardH = isVertical ? 230 : 260;
  const gapV = 30;
  const gapH = 40;

  stats.forEach((s, i) => {
    const start = cardStarts[i];
    if (start >= sceneMs - 800) return;

    // card का केंद्र
    let cx: number;
    let cy: number;
    if (isVertical) {
      const total = n * cardH + (n - 1) * gapV;
      const top = areaTop + Math.max(70, (areaH - total) / 2);
      cx = width / 2;
      cy = top + i * (cardH + gapV) + cardH / 2;
    } else {
      const total = n * cardW + (n - 1) * gapH;
      const left = (width - total) / 2;
      cx = left + i * (cardW + gapH) + cardW / 2;
      cy = areaTop + areaH / 2 + 20;
    }

    const left = cx - cardW / 2;
    const slideFrom = isVertical ? (i % 2 === 0 ? -130 : 130) : 0;
    const riseFrom = isVertical ? 0 : 70;
    const enterMs = 380;
    const popTags = parallax ? `\\fscx90\\fscy90\\t(0,${enterMs},0.5,\\fscx100\\fscy100)` : '';

    // छाया (धुंधली और बड़ी, इसलिए सिर्फ़ 'full' में)
    if (full) {
      events.push(
        shapeEvent({
          layer: 10, startMs: start, endMs: endAll, x: cx + 8, y: cy + 16, an: 5,
          color: '#000000', opacity: 0.38, blur: 14,
          path: roundedRectPath(cardW, cardH, 30),
          fadeInMs: 260, fadeOutMs: 150,
        })
      );
    }
    // card (अंदर सरकता हुआ)
    events.push(
      shapeEvent({
        layer: 11, startMs: start, endMs: endAll, x: cx + slideFrom, y: cy + riseFrom, an: 5,
        color: pal.card, opacity: 0.8,
        borderColor: pal.accent, borderWidth: 2, borderOpacity: 0.6,
        path: roundedRectPath(cardW, cardH, 30),
        fadeInMs: 260, fadeOutMs: 150,
        move: { x2: cx, y2: cy, t1: 0, t2: enterMs },
        extra: popTags,
      })
    );

    // अंक का आकार: कार्ड में फिट
    const finalText = formatStatNumber(s, s.value);
    const baseFs = isVertical ? 96 : 84;
    const fitFs = Math.floor((cardW * 0.86) / (Math.max(3, graphemeCount(finalText)) * 0.62));
    const numFs = clamp(fitFs, 44, baseFs);
    const numY = cy - cardH * 0.17;
    const childStart = start + 300;

    // label
    if (s.label) {
      const labelBase = isVertical ? 40 : 34;
      const labelFit = Math.floor((cardW * 0.86) / (Math.max(4, graphemeCount(s.label)) * 0.56));
      events.push(
        textEvent({
          layer: 13, startMs: childStart, endMs: endAll,
          x: cx, y: cy + cardH * 0.2, text: s.label,
          fontSize: clamp(labelFit, 26, labelBase), color: '#FFFFFF', bold: false,
          fadeInMs: 240, fadeOutMs: 150,
        })
      );
    }

    // पट्टी: % हो तो असली अनुपात, नहीं तो छोटी सजावटी रेखा
    const barY = cy + cardH / 2 - 34;
    if (s.isPercent) {
      const barW2 = cardW - 80;
      const barX2 = left + 40;
      const pct = clamp(s.value, 0, 100) / 100;
      events.push(
        shapeEvent({
          layer: 12, startMs: childStart, endMs: endAll, x: barX2, y: barY - 6, an: 7,
          color: '#FFFFFF', opacity: 0.2,
          path: roundedRectPath(barW2, 12, 6), fadeInMs: 240, fadeOutMs: 150,
        })
      );
      events.push(
        shapeEvent({
          layer: 12, startMs: childStart, endMs: endAll, x: barX2, y: barY - 6, an: 7,
          color: pal.accent, opacity: 1,
          path: roundedRectPath(barW2, 12, 6), fadeOutMs: 150,
          extra:
            `\\clip(${r1(barX2)},${r1(barY - 10)},${r1(barX2 + 1)},${r1(barY + 10)})` +
            `\\t(0,900,0.4,\\clip(${r1(barX2)},${r1(barY - 10)},${r1(barX2 + barW2 * pct)},${r1(barY + 10)}))`,
        })
      );
    } else {
      const lineW = Math.min(180, cardW * 0.4);
      const lineX = cx - lineW / 2;
      events.push(
        shapeEvent({
          layer: 12, startMs: childStart, endMs: endAll, x: lineX, y: barY - 3, an: 7,
          color: pal.accent, opacity: 1,
          path: roundedRectPath(lineW, 6, 3), fadeOutMs: 150,
          extra:
            `\\clip(${r1(lineX)},${r1(barY - 6)},${r1(lineX + 1)},${r1(barY + 8)})` +
            `\\t(0,700,0.4,\\clip(${r1(lineX)},${r1(barY - 6)},${r1(lineX + lineW)},${r1(barY + 8)}))`,
        })
      );
    }

    // अंक: 0 से गिनकर चढ़ता है (साल हो तो सीधे दिखता है)
    const countStart = Math.max(childStart, s.startMs - 40);
    if (s.isYear) {
      events.push(
        textEvent({
          layer: 13, startMs: countStart, endMs: endAll, x: cx, y: numY, text: finalText,
          fontSize: numFs, color: pal.accent,
          fadeInMs: 200, fadeOutMs: 150,
          extra: `\\fscx118\\fscy118\\t(0,220,0.5,\\fscx100\\fscy100)`,
        })
      );
    } else {
      const steps = 14;
      const stepMs = 62;
      for (let k = 0; k < steps; k++) {
        const t = (k + 1) / steps;
        const eased = 1 - Math.pow(1 - t, 3);
        const v = k === steps - 1 ? s.value : s.value * eased;
        const txt = formatStatNumber(s, v);
        const evStart = countStart + k * stepMs;
        if (evStart >= endAll - 100) break;
        const isLast = k === steps - 1;
        events.push(
          textEvent({
            layer: 13, startMs: evStart,
            endMs: isLast ? endAll : evStart + stepMs,
            x: cx, y: numY, text: txt, fontSize: numFs, color: pal.accent,
            fadeInMs: k === 0 ? 120 : 0, fadeOutMs: isLast ? 150 : 0,
            extra: isLast ? `\\fscx112\\fscy112\\t(0,180,0.5,\\fscx100\\fscy100)` : '',
          })
        );
      }
    }
  });

  if (events.length === 0) return null;

  const font = escapeAssText(fontName);

  return `[Script Info]
ScriptType: v4.00+
PlayResX: ${width}
PlayResY: ${height}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: MotionText,${font},60,&H00FFFFFF,&H00FFFFFF,&H00100804,&H80000000,-1,0,0,0,100,100,0,0,1,2.4,0,5,40,40,40,1
Style: MotionShape,Arial,20,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
${events.join('\n')}
`;
}
