/**
 * Approximate relative performance of graphics cards and processors, used to compare a PC with
 * published requirements. Higher is faster. The scale follows public benchmark averages, so two
 * parts within about 10% of each other should be read as equal.
 */

export interface HardwareMatch {
  name: string;
  score: number;
}

// ---------------------------------------------------------------- Graphics cards

const NVIDIA: Record<string, number> = {
  '5090': 39500, '5080': 36000, '5070 ti': 32500, '5070': 28700, '5060 ti': 22800, '5060': 20500, '5050': 17000,
  '4090': 38400, '4080 super': 34400, '4080': 34400, '4070 ti super': 31900, '4070 ti': 31700, '4070 super': 30100,
  '4070': 26900, '4060 ti': 22700, '4060': 19600, '4050': 17000,
  '3090 ti': 29800, '3090': 26800, '3080 ti': 27100, '3080': 25200, '3070 ti': 23700, '3070': 22400, '3060 ti': 20400,
  '3060': 17000, '3050 ti': 13500, '3050': 12700,
  '2080 ti': 21700, '2080 super': 19500, '2080': 18700, '2070 super': 18100, '2070': 16100, '2060 super': 16500,
  '2060': 14100, '2050': 9500,
  '1660 ti': 12900, '1660 super': 12700, '1660': 11600, '1650 ti': 9000, '1650 super': 10000, '1650': 7850, '1630': 5000,
  '1080 ti': 18500, '1080': 15500, '1070 ti': 14600, '1070': 13500, '1060': 10050, '1050 ti': 6350, '1050': 5050, '1030': 2600,
  '980 ti': 13800, '980': 11200, '970': 9650, '960': 6100, '950': 5350, '940': 1900, '930': 1300, '920': 900,
  '780 ti': 9300, '780': 8050, '770': 6100, '760': 4900, '750 ti': 3950, '750': 3400, '745': 2100, '740': 1550, '730': 850,
  '720': 650, '710': 640,
  '690': 5800, '680': 5500, '670': 5300, '660 ti': 4700, '660': 4050, '650 ti': 2650, '650': 1800, '645': 1700, '640': 1250,
  '630': 750, '620': 400, '610': 330,
  '590': 4700, '580': 4350, '570': 3900, '560 ti': 3150, '560': 2700, '555': 2100, '550 ti': 1650, '550': 1500, '545': 1100,
  '530': 700, '520': 300,
  '480': 3950, '470': 3500, '465': 2900, '460': 2550, '450': 1600, '440': 900, '430': 680, '420': 480,
  '295': 1500, '285': 1450, '280': 1350, '275': 1250, '260': 1150, '250': 800, '240': 520, '220': 300,
  '9800': 650, '9600': 530, '9500': 250, '9400': 130, '8800': 640, '8600': 200, '8500': 100, '8400': 60,
  '7950': 330, '7900': 300, '7800': 230, '7600': 130, '7300': 50, '6800': 110, '6600': 60, '6200': 20,
};

const NVIDIA_MX: Record<string, number> = {
  '570': 5000, '550': 4800, '450': 3800, '350': 2900, '330': 2400, '250': 2400, '230': 1900, '150': 2300, '130': 1500, '110': 1300,
};

const AMD_RX: Record<string, number> = {
  '9070 xt': 27500, '9070': 25500, '9060 xt': 20500, '9060': 18000,
  '7900 xtx': 31200, '7900 xt': 29000, '7900 gre': 26500, '7800 xt': 25200, '7700 xt': 22000, '7600 xt': 17300, '7600': 16800,
  '6950 xt': 28500, '6900 xt': 27000, '6800 xt': 25300, '6800': 22300, '6750 xt': 21200, '6750': 18000, '6700 xt': 19600,
  '6700': 17400, '6650 xt': 17600, '6600 xt': 16300, '6600': 14800, '6500 xt': 9300, '6500': 8500, '6400': 7300,
  '5700 xt': 16900, '5700': 14700, '5600 xt': 13800, '5600': 12500, '5500 xt': 9300, '5500': 8700, '5300': 7500,
  '590': 9600, '580': 8950, '570': 7050, '560': 3700, '550': 2800, '480': 8600, '470': 7900, '460': 4000,
};

/** Radeon R9 and R7 */
const AMD_R: Record<string, number> = {
  '390 x': 9400, '390': 9000, '380 x': 6300, '380': 6000, '370': 4600, '360': 3200,
  '290 x': 9200, '290': 8600, '285': 6000, '280 x': 5900, '280': 5500, '270 x': 4900, '270': 4600, '265': 4300,
  '260 x': 3200, '260': 2800, '250 x': 2100, '250': 1200, '240': 900,
};

const AMD_HD: Record<string, number> = {
  '7970': 5900, '7950': 4900, '7870': 4450, '7850': 3800, '7790': 3300, '7770': 2200, '7750': 1700, '7730': 1200,
  '6990': 4500, '6970': 3500, '6950': 3100, '6870': 2800, '6850': 2400, '6790': 2200, '6770': 1650, '6750': 1450, '6670': 1100,
  '6570': 800, '6450': 270, '5970': 3300, '5870': 2900, '5850': 2500, '5830': 2000, '5770': 1700, '5750': 1400, '5670': 1000,
  '5570': 650, '5550': 450, '5450': 200, '4890': 1300, '4870': 1150, '4850': 950, '4830': 750, '4770': 800, '4670': 500,
  '4650': 380, '4350': 120, '3870': 700, '3850': 560, '3650': 230, '3300': 100, '3200': 90, '2900': 600, '2600': 180, '2400': 60,
  '8570': 900, '7510': 500, '7470': 400,
};

const AMD_VEGA: Record<string, number> = { '64': 14500, '56': 13300, '11': 2200, '10': 1700, '8': 1700, '7': 1800, '6': 1300, '3': 950 };

const AMD_BUILT_IN: Record<string, number> = { '890': 8000, '880': 7000, '780': 6800, '760': 5300, '740': 3000, '680': 6000, '660': 3500, '610': 800 };

const INTEL_ARC: Record<string, number> = {
  b580: 15700, b570: 13800, a770: 13600, a750: 12700, a580: 11600, a380: 6200, a310: 4300, '770': 13600, '750': 12700,
};

const INTEL_BUILT_IN: Record<string, number> = {
  '770': 2050, '750': 1700, '730': 1300, '630': 1350, '620': 1050, '617': 900, '615': 800, '610': 800, '605': 450, '600': 380,
  '530': 1000, '520': 870, '515': 600, '510': 600, '500': 300, '505': 330, '6000': 850, '5500': 650, '5300': 500, '5000': 650,
  '4600': 700, '4400': 550, '4200': 380, '4000': 480, '3000': 280, '2500': 250, '2000': 200,
};

const tidy = (text: string) =>
  text
    .toLowerCase()
    .replace(/\((?:r|tm|c)\)|[™®]/g, ' ')
    .replace(/[-_]/g, ' ')
    .replace(/\s+/g, ' ');

/** Finds every graphics card named in a text, for example "GTX 1060 or RX 580". */
export function findGpus(text: string): HardwareMatch[] {
  const t = tidy(text);
  const found = new Map<string, HardwareMatch>();
  const add = (name: string, score: number | undefined, factor = 1) => {
    if (score) found.set(name, { name, score: Math.round(score * factor) });
  };
  const isLaptop = /laptop|mobile|max q/.test(t);

  for (const [, model] of t.matchAll(/\barc (?:graphics )?([ab]? ?\d{3})\b/g)) {
    const key = model.replace(' ', '');
    add(`Intel Arc ${key.toUpperCase()}`, INTEL_ARC[key]);
  }

  for (const [, , digits, xe] of t.matchAll(/\b(u?hd|iris)(?: (?:plus|pro))?(?: graphics)? ?(?:(\d{3,4})\b|(xe)\b)?/g)) {
    if (xe) continue;
    if (digits && INTEL_BUILT_IN[digits]) add(`Intel Graphics ${digits}`, INTEL_BUILT_IN[digits]);
    else if (digits) add(`Radeon HD ${digits}`, AMD_HD[digits]);
  }
  if (/\biris\b.*\bxe\b|\bintel xe\b/.test(t)) add('Intel Iris Xe', 2700);
  else if (/\biris\b/.test(t) && found.size === 0) add('Intel Iris', 1500);
  else if (/\buhd graphics\b/.test(t) && found.size === 0) add('Intel UHD Graphics', 1100);

  for (const [, digits, suffix, mobile] of t.matchAll(/\brx ?(\d{3,4}) ?(xtx|xt|gre|x)?(m|s)?\b/g)) {
    const key = AMD_RX[`${digits} ${suffix}`] ? `${digits} ${suffix}` : digits;
    add(`Radeon RX ${key.toUpperCase()}`, AMD_RX[key], mobile || isLaptop ? 0.82 : 1);
  }
  for (const [, digits] of t.matchAll(/\bvega ?(\d{1,2})\b/g)) add(`Radeon Vega ${digits}`, AMD_VEGA[digits]);
  if (/\bradeon vii\b/.test(t)) add('Radeon VII', 16700);
  if (/\bfury\b/.test(t)) add('Radeon R9 Fury', 9500);

  for (const [, digits, x] of t.matchAll(/\br[79] ?(\d{3}) ?(x)?\b/g)) {
    const key = x && AMD_R[`${digits} x`] ? `${digits} x` : digits;
    add(`Radeon R9/R7 ${key.replace(' x', 'X')}`, AMD_R[key]);
  }
  for (const [, digits] of t.matchAll(/\bradeon (?:graphics )?(\d{3})m\b/g)) add(`Radeon ${digits}M`, AMD_BUILT_IN[digits]);

  for (const [, digits] of t.matchAll(/\bmx ?(\d{3})\b/g)) add(`GeForce MX${digits}`, NVIDIA_MX[digits]);
  for (const [, digits, suffix, mobile] of t.matchAll(
    /\b(?:rtx|gtx|gts|gt|gs|geforce|nvidia) ?(?:rtx|gtx|gts|gt)? ?(\d{3,4}) ?(ti super|ti|super)? ?(?:rtx|gtx\+?|gts|gt|gs|ultra)?(m)?\b/g
  )) {
    const key = NVIDIA[`${digits} ${suffix}`] ? `${digits} ${suffix}` : digits;
    const label = key.replace(/\bti\b/, 'Ti').replace('super', 'Super');
    const family = digits.length === 4 && Number(digits) >= 2050 && Number(digits) <= 5090 ? 'RTX ' : digits.length === 4 && Number(digits) < 2000 ? 'GTX ' : '';
    add(`GeForce ${family}${label}`, NVIDIA[key], mobile ? 0.6 : isLaptop ? 0.82 : 1);
  }

  // "Radeon 580", "ATI 3850", "AMD 7970": the series is left out
  for (const [, digits, suffix] of t.matchAll(/\b(?:radeon|amd|ati) (\d{3,4}) ?(xt|x|hd)?\b/g)) {
    if (suffix === 'xt' && AMD_RX[`${digits} xt`]) add(`Radeon RX ${digits} XT`, AMD_RX[`${digits} xt`]);
    else if (AMD_HD[digits]) add(`Radeon HD ${digits}`, AMD_HD[digits]);
    else if (AMD_RX[digits]) add(`Radeon RX ${digits}`, AMD_RX[digits]);
    else if (AMD_R[digits]) add(`Radeon R9/R7 ${digits}`, AMD_R[digits]);
  }
  // Radeon X800 to X1950: slower than anything still in use
  if (/\b(?:radeon|ati) x ?\d{3,4}\b/.test(t)) add('Radeon X series', 200);

  return [...found.values()];
}

/** Graphics built into the processor. A gaming laptop can have a second, faster card. */
export const isBuiltInGpu = (text: string) =>
  /\bintel\b(?!.*\barc\b)|\bu?hd graphics\b|\biris\b|\bvega (?:3|6|7|8|10|11)\b|\bradeon(?: graphics)?(?: \d{3}m)?(?: graphics)?$/.test(tidy(text).trim());

// ---------------------------------------------------------------- Processors

/** Typical desktop chips, by generation: [i3, i5, i7, i9] */
const INTEL_CORE: Record<number, [number, number, number, number]> = {
  1: [1700, 2500, 2900, 3500],
  2: [1850, 3800, 5200, 6500],
  3: [2250, 4600, 6350, 7500],
  4: [3100, 5000, 7100, 9000],
  5: [3300, 5600, 7900, 10000],
  6: [4150, 5500, 8100, 11000],
  7: [4300, 5900, 8700, 13000],
  8: [6150, 9300, 13000, 15000],
  9: [6750, 9450, 13500, 17500],
  10: [8750, 12250, 16800, 20500],
  11: [9500, 17000, 21000, 23500],
  12: [14000, 19400, 30500, 36000],
  13: [14700, 25000, 37000, 47000],
  14: [15000, 25500, 41000, 48000],
};

const RYZEN: Record<string, number> = {
  '1200': 6250, '1300': 7000, '1400': 7700, '1500': 9000, '1600': 12300, '1700': 14700, '1800': 16300,
  '2200': 6800, '2300': 7500, '2400': 8700, '2500': 9500, '2600': 13200, '2700': 16500,
  '3100': 11600, '3200': 7150, '3300': 12650, '3400': 9300, '3500': 12700, '3600': 17750, '3700': 22600, '3800': 23300,
  '3900': 32700, '3950': 39000, '4100': 11000, '4500': 16000, '4600': 16000, '4700': 20000,
  '5500': 19400, '5600': 21500, '5700': 26000, '5800': 27950, '5900': 39200, '5950': 45900,
  '7500': 26500, '7600': 27100, '7700': 35000, '7800': 34300, '7900': 49000, '7950': 62800,
  '8400': 21000, '8600': 25200, '8700': 31700, '9600': 30100, '9700': 37200, '9800': 40000, '9900': 54600, '9950': 66000,
};
/** Used when only "Ryzen 5" is written: the oldest chip of that tier */
const RYZEN_TIER: Record<string, number> = { '3': 6250, '5': 7700, '7': 14700, '9': 32700 };

const CORE_ULTRA_TIER: Record<string, number> = { '5': 21000, '7': 25000, '9': 35000 };

/** Older families, checked in this order. The first match for each family is used. */
const OLDER_CPUS: Array<[RegExp, string, number]> = [
  [/\bphenom ii x6|\bphenom.*\b1\d{3}t\b/, 'Phenom II X6', 3700],
  [/\bphenom ii x3|\bphenom x3/, 'Phenom X3', 1600],
  [/\bphenom ii x2|\bphenom x2/, 'Phenom II X2', 1250],
  [/\bphenom/, 'Phenom II X4', 2500],
  [/\bathlon x4 (?:7|8|9)\d{2}/, 'Athlon X4', 3000],
  [/\bathlon ii x4|\bathlon x4/, 'Athlon II X4', 2200],
  [/\bathlon ii x3/, 'Athlon II X3', 1600],
  [/\bathlon(?: ii| ?64)? ?x2|\bamd ?64 ?x2/, 'Athlon 64 X2', 850],
  [/\bathlon|\bamd ?64\b|\bsempron/, 'Athlon 64', 350],
  [/\bcore ?2 ?quad|\bcore ?2 ?extreme/, 'Core 2 Quad', 2000],
  [/\bcore ?2(?!\.\d| ?ghz)/, 'Core 2 Duo', 1050],
  [/\bpentium g4|\bpentium gold/, 'Pentium G4000', 3300],
  [/\bpentium g/, 'Pentium G3000', 1900],
  [/\bpentium d/, 'Pentium D', 550],
  [/\bpentium|\bp4\b/, 'Pentium 4', 300],
  [/\ba10\b/, 'AMD A10', 3000],
  [/\ba8\b/, 'AMD A8', 2700],
  [/\ba6\b/, 'AMD A6', 1500],
  [/\ba4\b/, 'AMD A4', 1300],
];

const LAPTOP_FACTOR = (suffix: string) => {
  if (/^(?:u|y|g\d)/.test(suffix)) return 0.55;
  if (/^(?:m|qm|mq)/.test(suffix)) return 0.65;
  if (/^(?:h|p)/.test(suffix)) return 0.8;
  return 1;
};

/** Finds every processor named in a text, for example "Core i5-8400 or Ryzen 5 1600". */
export function findCpus(text: string): HardwareMatch[] {
  const t = tidy(text);
  const found = new Map<string, HardwareMatch>();
  const add = (name: string, score: number) => found.set(name, { name, score: Math.round(score) });

  for (const [, tier, digits, suffix] of t.matchAll(/\bi([3579]) ?(?:cpu ?)?(\d{3,5})?([a-z]\w{0,2})?\b/g)) {
    const column = (Number(tier) - 3) / 2;
    if (!digits) {
      add(`Core i${tier}`, INTEL_CORE[2][column]);
      continue;
    }
    // i5-750 is 1st generation, i5-8400 is 8th, i5-12400 is 12th. Laptop chips such as i5-1235U have four digits.
    const generation =
      digits.length === 3 ? 1 : digits.length === 5 || digits.startsWith('1') ? Number(digits.slice(0, 2)) : Number(digits[0]);
    const scores = INTEL_CORE[generation];
    if (!scores) continue;
    const unlocked = /^k/.test(suffix ?? '') ? (generation >= 12 ? 1.35 : 1.1) : 1;
    const laptop = digits.length === 4 && digits.startsWith('1') ? 0.65 : LAPTOP_FACTOR(suffix ?? '');
    add(`Core i${tier}-${digits}${(suffix ?? '').toUpperCase()}`, scores[column] * unlocked * laptop);
  }

  for (const [, tier, digits, suffix] of t.matchAll(/\bryzen ?(?:ai )?([3579])(?: pro)?(?: ?(\d{4}))?([a-z]\w{0,3})?\b/g)) {
    const score = digits ? RYZEN[`${digits.slice(0, 2)}00`] ?? RYZEN[digits] ?? RYZEN_TIER[tier] : RYZEN_TIER[tier];
    const exact = digits ? RYZEN[digits] ?? score : score;
    add(`Ryzen ${tier}${digits ? ` ${digits}` : ''}${(suffix ?? '').toUpperCase()}`, exact * LAPTOP_FACTOR(suffix ?? ''));
  }

  for (const [, tier] of t.matchAll(/\bultra ([579])\b/g)) add(`Core Ultra ${tier}`, CORE_ULTRA_TIER[tier]);

  for (const [, digits] of t.matchAll(/\bfx ?(\d{4})?\b/g)) {
    const score = { '4': 2900, '6': 4100, '8': 5600, '9': 6700 }[digits?.[0] ?? '8'] ?? 4100;
    add(`AMD FX${digits ? `-${digits}` : ''}`, score);
  }

  const families = new Set<string>();
  for (const [pattern, name, score] of OLDER_CPUS) {
    const family = name.split(' ')[0];
    if (!families.has(family) && pattern.test(t)) {
      families.add(family);
      add(name, score);
    }
  }

  // "Dual Core 2.4 GHz", "Quad-core CPU", "1.7 GHz processor"
  if (found.size === 0) {
    const ghz = Number(/(\d(?:\.\d+)?)\+? ?ghz/.exec(t)?.[1]) || (/ghz|core/.test(t) ? 2.5 : 0);
    const cores = /\b(?:hexa|six) core/.test(t) ? 6 : /\bquad|\b4 cores/.test(t) ? 4 : /\bdual|\b2 cores/.test(t) ? 2 : 1;
    if (ghz) add(`${cores > 1 ? `${cores}-core ` : ''}${ghz} GHz processor`, cores * ghz * 250);
  }

  return [...found.values()];
}

/**
 * The slowest score to expect from a PC with this many logical cores. Browsers show the number
 * of cores but not the model.
 */
export function slowestScoreForCores(cores: number): number {
  const steps: Array<[number, number]> = [[24, 28000], [20, 19000], [16, 14500], [12, 11500], [10, 8000], [8, 5500], [6, 4000], [4, 2000], [2, 800]];
  return steps.find(([minimum]) => cores >= minimum)?.[1] ?? 0;
}
