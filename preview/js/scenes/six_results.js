import {
  C, F, W, H, text, line, arrow, card, pill, icon, p, clamp, bracket, rr, lerp,
  measure,
} from '../kit.js';
import {
  ghostCard, foundation, gpuRig, progressBar, benchGrid, giniScale,
  mountainChart, compressionPair, vocabGrid, accuracyChip, englishCard,
  perplexityChart, codeLine, SCRIPT,
} from '../motifs.js';
import { at, start } from '../data/timeline.js';

const F_DISPLAY = F.display;

// ---------------------------------------------------------------- 42. the foundation
const q42 = {
  theory: at('theory sounds great', 76),
  paper: at('on paper', 76),
  falls: at('falls apart', 76),
  tokenizer: at('the tokenizer', 77),
  foundation: at('the foundation', 77),
  mess: at('mess with the foundation', 77),
  crack: at('crack the building', 77),
};

function sceneFortyTwo(ctx, t) {
  const theory = p(t, q42.theory - 0.1, 0.5);
  const paper = p(t, q42.paper - 0.1, 0.45);
  const tokenizer = p(t, q42.tokenizer - 0.1, 0.5);
  const foundationA = p(t, q42.foundation - 0.1, 0.5);
  const crack = p(t, q42.crack - 0.1, 0.45);

  foundation(ctx, {
    alpha: 1,
    buildAlpha: theory,
    labelAlpha: foundationA,
    crack,
  });

  if (paper > 0.001) {
    pill(ctx, 960, 210, 'on paper', {
      size: 42, color: C.yellow, bg: C.surface, padX: 20, padY: 10,
      align: 'center', alpha: paper * (1 - p(t, q42.falls - 0.1, 0.3)),
      stroke: 'rgba(241,250,140,0.35)',
    });
  }
  if (crack > 0.001) {
    text(ctx, 'cracked', 960, 950, {
      size: 48, color: C.red, align: 'center', alpha: crack,
    });
  }
}

export const fortyTwo = {
  id: 'results-foundation',
  title: 'The foundation',
  start: start(76),
  end: start(78),
  draw: sceneFortyTwo,
};

// ---------------------------------------------------------------- 43. training run
const q43 = {
  charts: at('didnt just show charts', 78),
  trained: at('trained full sized', 79),
  params: at('three billion parameters', 79),
  same: at('same architecture', 79),
  tokens: at('one hundred billion', 79),
  gpus: at('two hundred fifty six', 79),
  hours: at('eighteen hours', 79),
  messing: at('not messing around', 79),
};

function sceneFortyThree(ctx, t) {
  const trained = p(t, start(78) + 0.05, 0.7);
  const params = p(t, q43.params - 0.1, 0.45);
  const tokens = p(t, q43.tokens - 0.1, 0.5);
  const gpus = p(t, q43.gpus - 0.1, 0.45);
  const hours = p(t, q43.hours - 0.1, 0.45);
  const messing = p(t, q43.messing - 0.1, 0.45);

  text(ctx, 'they went all in', 300, 260, {
    size: 48, color: C.muted, alpha: trained,
  });
  gpuRig(ctx, 260, 320, { alpha: trained, lit: tokens, progress: tokens });
  text(ctx, '100B tokens', 1030, 390, {
    size: 100, weight: 500, color: C.fg, alpha: tokens, ls: -3,
  });
  text(ctx, 'per model', 1030, 440, { size: 40, color: C.muted, alpha: tokens });
  text(ctx, '3.3B params', 1030, 540, {
    size: 56, weight: 500, color: C.cyan, alpha: params,
  });
  text(ctx, 'LLaMA-style', 1030, 590, {
    size: 40, color: C.muted, alpha: p(t, q43.same - 0.1, 0.4),
  });
  text(ctx, '256 × H100', 1030, 660, {
    size: 56, weight: 500, color: C.orange, alpha: gpus,
  });
  text(ctx, '18 h', 1030, 730, {
    size: 56, weight: 500, color: C.yellow, alpha: hours,
  });
  if (messing > 0.001) {
    pill(ctx, 1030, 820, 'no shortcuts', {
      size: 42, color: C.green, bg: C.surface, padX: 20, padY: 10,
      align: 'left', alpha: messing, stroke: 'rgba(80,250,123,0.35)',
    });
  }
}

export const fortyThree = {
  id: 'results-training',
  title: 'They went all in',
  start: start(78),
  end: start(80),
  draw: sceneFortyThree,
};

// ---------------------------------------------------------------- 44. the exam
const q44 = {
  tested: at('they tested those models', 80),
  twelve: at('twelve different', 80),
  languages: at('twenty two languages', 80),
  reading: at('reading comprehension', 80),
  reasoning: at('common sense reasoning', 80),
  logic: at('logic', 80),
  exams: at('high school exams', 80),
};

function sceneFortyFour(ctx, t) {
  const tested = p(t, q44.tested - 0.1, 0.5);
  const twelve = p(t, q44.twelve - 0.1, 0.45);
  const languages = p(t, q44.languages - 0.1, 0.45);
  const reading = p(t, q44.reading - 0.1, 0.45);
  const reasoning = p(t, q44.reasoning - 0.1, 0.45);
  const logic = p(t, q44.logic - 0.1, 0.45);
  const exams = p(t, q44.exams - 0.1, 0.45);

  text(ctx, 'the exam', 300, 220, { size: 48, color: C.fg, alpha: tested });
  ghostCard(ctx, 300, 270, 1000, 480, { alpha: 0.13, r: 10 });
  benchGrid(ctx, 330, 300, {
    alpha: tested,
    dotA: twelve,
  });
}

export const fortyFour = {
  id: 'results-bench',
  title: '12 × 22',
  start: start(80),
  end: start(81),
  draw: sceneFortyFour,
};

// ---------------------------------------------------------------- 45. Gini
const q45 = {
  here: at("here's what came out", 81),
  score: at('fairness score', 82),
  gini: at('gini coefficient', 82),
  zero: at('a zero means', 82),
  one: at('and a one', 82),
  class: at('scored', 83),
  parity: at('parity aware', 84),
};

function sceneFortyFive(ctx, t) {
  const here = p(t, q45.here - 0.1, 0.45);
  const score = p(t, q45.score - 0.1, 0.45);
  const gini = p(t, q45.gini - 0.1, 0.45);
  const scaleA = p(t, q45.score - 0.05, 0.5);
  const zero = p(t, q45.zero - 0.1, 0.4);
  const one = p(t, q45.one - 0.1, 0.4);
  const cls = p(t, q45.class - 0.1, 0.5);
  const parity = p(t, q45.parity - 0.1, 0.5);

  text(ctx, 'results', W / 2, 190, {
    size: 44, color: C.muted, align: 'center', alpha: here,
  });
  text(ctx, 'the fairness score', W / 2, 250, {
    size: 64, weight: 500, color: C.fg, align: 'center', alpha: score, ls: -1,
  });
  text(ctx, 'Gini coefficient', W / 2, 310, {
    size: 42, color: C.muted, align: 'center', alpha: gini,
  });
  giniScale(ctx, 460, 380, 1000, {
    alpha: scaleA,
    labelAlpha: Math.max(zero, one),
  });

  text(ctx, 'Classical', 600, 560, {
    size: 44, color: C.muted, align: 'center', alpha: cls,
  });
  text(ctx, '0.064', 600, 720, {
    size: 170, weight: 500, color: C.fg, align: 'center', alpha: cls, ls: -5,
  });
  text(ctx, 'Parity-Aware', 1320, 560, {
    size: 44, color: C.green, align: 'center', alpha: parity,
  });
  text(ctx, '0.007', 1320, 720, {
    size: 170, weight: 500, color: C.green, align: 'center', alpha: parity, ls: -5,
  });
  if (cls > 0.001) {
    text(ctx, 'not great', 600, 780, {
      size: 42, color: C.red, align: 'center', alpha: cls,
    });
  }
}

export const fortyFive = {
  id: 'results-gini',
  title: 'Gini 0.064 → 0.007',
  start: start(81),
  end: start(85),
  draw: sceneFortyFive,
};

// ---------------------------------------------------------------- 46. 89% drop / mountain
const q46 = {
  drop: at('eighty nine percent drop', 85),
  thirty: at('thirty languages', 85),
  jagged: at('jagged mountain', 85),
  flat: at('nearly flat', 85),
  level: at('almost level', 85),
};

const BARS_46 = [
  0.92, 0.52, 0.66, 0.74, 0.61, 0.48, 0.80, 0.57, 0.44, 0.70,
  0.36, 0.62, 0.50, 0.58, 0.42, 0.76, 0.53, 0.40, 0.68, 0.46,
  0.34, 0.60, 0.55, 0.30, 0.63, 0.49, 0.38, 0.27, 0.56, 0.22,
];

function sceneFortySix(ctx, t) {
  const drop = p(t, q46.drop - 0.1, 0.5);
  const thirty = p(t, q46.thirty - 0.1, 0.45);
  const jagged = p(t, q46.jagged - 0.1, 0.45);
  const flat = p(t, q46.flat - 0.1, 1.2);
  const level = p(t, q46.level - 0.1, 0.45);

  text(ctx, '−89%', W / 2, 280, {
    size: 170, weight: 500, color: C.green, align: 'center', alpha: drop, ls: -5,
  });
  text(ctx, 'drop in inequality', W / 2, 340, {
    size: 46, color: C.muted, align: 'center', alpha: drop,
  });
  mountainChart(ctx, {
    x: 300, y: 480, w: 1320, h: 360, alpha: thirty, morph: flat,
    bars: BARS_46, heightAlpha: thirty,
  });
  if (jagged > 0.001 && flat < 0.7) {
    text(ctx, 'jagged', 1600, 520, {
      size: 42, color: C.orange, align: 'right', alpha: jagged * (1 - flat),
    });
  }
  if (level > 0.001) {
    text(ctx, 'almost level', W / 2, 920, {
      size: 52, color: C.green, align: 'center', alpha: level,
    });
  }
}

export const fortySix = {
  id: 'results-89',
  title: 'A nearly flat line',
  start: start(85),
  end: start(86),
  draw: sceneFortySix,
};

// ---------------------------------------------------------------- 47. compression same
const q47 = {
  score: at('efficiency score', 86),
  no: at('no', 87),
  same: at('basically the same', 87),
  class: at('classical', 87),
  parity: at('parity aware', 87),
  hair: at('a hair better', 87),
};

function sceneFortySeven(ctx, t) {
  const score = p(t, q47.score - 0.1, 0.45);
  const no = p(t, q47.no - 0.1, 0.45);
  const same = p(t, q47.same - 0.1, 0.45);
  const cls = p(t, q47.class - 0.1, 0.5);
  const parity = p(t, q47.parity - 0.1, 0.5);
  const hair = p(t, q47.hair - 0.1, 0.45);
  const qmark = p(t, start(86) + 0.05, 0.5) * (1 - p(t, q47.no - 0.15, 0.3));

  if (qmark > 0.001) {
    text(ctx, '?', W / 2, 420, {
      size: 180, weight: 500, color: C.yellow, align: 'center', alpha: qmark,
    });
  }
  text(ctx, 'No.', W / 2, 380, {
    size: 130, weight: 500, color: C.green, align: 'center', alpha: no, ls: -3,
  });
  compressionPair(ctx, { alpha: same, a1: cls, a2: parity, resultAlpha: hair });
}

export const fortySeven = {
  id: 'results-compression',
  title: 'Compression holds',
  start: start(86),
  end: start(88),
  draw: sceneFortySeven,
};

// ---------------------------------------------------------------- 48. vocabulary utilization
const q48 = {
  vocab: at('vocabulary utilization', 88),
  third: at('a third of the dictionary', 88),
  dead: at('dead weight', 88),
  wasted: at('wasted slots', 88),
  pushed: at('pushed utilization', 89),
  seventy: at('sixty seven percent', 89),
  better: at('dictionary better', 89),
};

function sceneFortyEight(ctx, t) {
  const vocab = p(t, q48.vocab - 0.1, 0.45);
  const third = p(t, q48.third - 0.1, 0.45);
  const dead = p(t, q48.dead - 0.1, 0.45);
  const wasted = p(t, q48.wasted - 0.1, 0.45);
  const pushed = p(t, q48.pushed - 0.1, 0.5);
  const seventy = p(t, q48.seventy - 0.1, 0.45);
  const better = p(t, q48.better - 0.1, 0.45);

  text(ctx, 'vocabulary utilization', 300, 250, {
    size: 56, weight: 500, color: C.fg, alpha: vocab, ls: -1,
  });
  vocabGrid(ctx, 300, 310, {
    alpha: vocab,
    used: 67,
    used2: Math.round(67 + 5 * pushed),
    deadAlpha: third,
    labelAlpha: seventy,
  });
  text(ctx, 'a third dead', 900, 620, {
    size: 52, color: C.red, alpha: dead,
  });
  line(ctx, 880, 605, 760, 600, {
    color: 'rgba(255,85,85,0.4)', width: 1.6, alpha: dead, rough: 0.2,
  });
  text(ctx, 'wasted slots', 900, 680, {
    size: 44, color: C.muted, alpha: wasted,
  });
  if (better > 0.001) {
    icon(ctx, 'check', 900, 570, 34, { color: C.green, progress: better });
    text(ctx, 'using the dictionary better', 950, 602, {
      size: 44, color: C.green, alpha: better,
    });
  }
}

export const fortyEight = {
  id: 'results-vocab',
  title: '67% → ~72%',
  start: start(88),
  end: start(90),
  draw: sceneFortyEight,
};

// ---------------------------------------------------------------- 49. accuracy grid
const q49 = {
  dumber: at('did it make the ai dumber', 90),
  across: at('across twenty two languages', 91),
  fourteen: at('fourteen languages', 91),
  six: at('six', 91),
  two: at('two', 91),
  error: at('margin of error', 91),
  wash: at('statistically', 91),
};

const ACC_LANGS = [
  ['Arabic', 1], ['Bengali', -1], ['German', 1], ['Greek', 1], ['Spanish', 1],
  ['Persian', -1], ['French', -1], ['Hindi', 0], ['Indonesian', 1], ['Italian', 1],
  ['Japanese', 1], ['Korean', 0], ['Polish', 1], ['Portuguese', -1], ['Russian', -1],
  ['Tamil', 1], ['Telugu', 1], ['Turkish', -1], ['Vietnamese', 1], ['Chinese', 1],
  ['English', 1], ['Thai', 1],
];

function sceneFortyNine(ctx, t) {
  const dumber = p(t, start(90) + 0.05, 0.5);
  const across = p(t, q49.across - 0.1, 0.55);
  const fourteen = p(t, q49.fourteen - 0.1, 0.45);
  const six = p(t, q49.six - 0.1, 0.45);
  const two = p(t, q49.two - 0.1, 0.45);
  const error = p(t, q49.error - 0.1, 0.45);
  const wash = p(t, q49.wash - 0.1, 0.45);

  text(ctx, 'did it make the AI dumber?', W / 2, 240, {
    size: 64, weight: 500, color: C.fg, align: 'center', alpha: dumber, ls: -1,
  });

  const cw = 320;
  const ch = 72;
  const gx = 16;
  const gy = 14;
  const x0 = 120;
  const y0 = 310;
  ACC_LANGS.forEach(([name, dir], i) => {
    const c = i % 5;
    const r = Math.floor(i / 5);
    const q = clamp(across * 1.7 - i * 0.025);
    accuracyChip(ctx, x0 + c * (cw + gx), y0 + r * (ch + gy), cw, ch, {
      name, dir, alpha: q, hi: false,
    });
  });

  if (fourteen > 0.001) {
    text(ctx, '14 up', 420, 820, {
      size: 48, weight: 500, color: C.green, align: 'center', alpha: fourteen,
    });
  }
  if (six > 0.001) {
    text(ctx, '6 down', 960, 820, {
      size: 48, weight: 500, color: C.orange, align: 'center', alpha: six,
    });
  }
  if (two > 0.001) {
    text(ctx, '2 tied', 1460, 820, {
      size: 48, weight: 500, color: C.muted, align: 'center', alpha: two,
    });
  }
  if (error > 0.001) {
    text(ctx, 'within the margin of error', W / 2, 900, {
      size: 44, color: C.muted, align: 'center', alpha: error,
    });
  }
  if (wash > 0.001) {
    text(ctx, 'a wash', W / 2, 960, {
      size: 52, color: C.green, align: 'center', alpha: wash,
    });
  }
}

export const fortyNine = {
  id: 'results-accuracy',
  title: '14 up, 6 down, 2 tied',
  start: start(90),
  end: start(92),
  draw: sceneFortyNine,
};

// ---------------------------------------------------------------- 50. English up
const q50 = {
  english: at('even english', 92),
  ticked: at('ticked up', 92),
  fortythree: at('forty three point', 92),
  fortyfour: at('forty four point', 92),
  tamil: at('tamil went up', 93),
  telugu: at('telugu went up', 93),
  german: at('german jumped', 93),
  korean: at('korean held', 93),
};

function sceneFifty(ctx, t) {
  const english = p(t, q50.english - 0.1, 0.5);
  const ticked = p(t, q50.ticked - 0.1, 0.45);
  const a1 = p(t, q50.fortythree - 0.1, 0.5);
  const a2 = p(t, q50.fortyfour - 0.1, 0.5);
  const tamil = p(t, q50.tamil - 0.1, 0.4);
  const telugu = p(t, q50.telugu - 0.1, 0.4);
  const german = p(t, q50.german - 0.1, 0.4);
  const korean = p(t, q50.korean - 0.1, 0.4);

  englishCard(ctx, { alpha: english, a1, a2, upAlpha: ticked });

  const chips = [
    ['Tamil', 1, tamil, 240],
    ['Telugu', 1, telugu, 600],
    ['German', 1, german, 960],
    ['Korean', 0, korean, 1320],
  ];
  chips.forEach(([name, dir, a, x]) => {
    accuracyChip(ctx, x, 710, 320, 72, { name, dir, alpha: a });
  });
  if (korean > 0.001) {
    text(ctx, 'steady', 1640, 754, {
      size: 40, color: C.muted, alpha: korean,
    });
  }
}

export const fifty = {
  id: 'results-english',
  title: 'English ticked up',
  start: start(92),
  end: start(94),
  draw: sceneFifty,
};

// ---------------------------------------------------------------- 51. perplexity
const q51 = {
  perplexity: at('called perplexity', 94),
  spikes: at('ugly spikes', 94),
  smoothed: at('smoothed out', 94),
  same: at('about the same', 94),
};

function sceneFiftyOne(ctx, t) {
  const perp = p(t, start(94) + 0.05, 0.5);
  const spikes = p(t, q51.spikes - 0.1, 0.45);
  const smooth = p(t, q51.smoothed - 0.1, 0.55);
  const same = p(t, q51.same - 0.1, 0.45);

  text(ctx, 'perplexity', 300, 240, {
    size: 56, weight: 500, color: C.fg, alpha: perp, ls: -1,
  });
  text(ctx, 'how confused the model gets', 300, 292, {
    size: 42, color: C.muted, alpha: perp,
  });
  perplexityChart(ctx, 360, 380, 1200, 400, {
    alpha: perp, lineA: spikes, lineB: smooth, morph: smooth,
  });
  if (same > 0.001) {
    text(ctx, 'every language, about the same', W / 2, 880, {
      size: 48, color: C.green, align: 'center', alpha: same,
    });
  }
}

export const fiftyOne = {
  id: 'results-perplexity',
  title: 'Perplexity',
  start: start(94),
  end: start(95),
  draw: sceneFiftyOne,
};

// ---------------------------------------------------------------- 52. quality, speed, code
const q52 = {
  quality: at('quality', 95),
  speed: at('slow down', 95),
  code: at('code is already', 95),
  hf: at('hugging face', 95),
  today: at('use it today', 95),
};

function sceneFiftyTwo(ctx, t) {
  const quality = p(t, q52.quality - 0.1, 0.5);
  const speed = p(t, q52.speed - 0.1, 0.5);
  const code = p(t, q52.code - 0.1, 0.5);
  const hf = p(t, q52.hf - 0.1, 0.5);
  const today = p(t, q52.today - 0.1, 0.45);

  const cards = [
    { x: 240, label: 'quality', a: quality, color: C.green },
    { x: 740, label: 'speed', a: speed, color: C.cyan },
    { x: 1240, label: 'code', a: code, color: C.yellow },
  ];
  cards.forEach((c) => {
    ghostCard(ctx, c.x, 380, 440, 220, { alpha: 0.15, r: 20 });
    card(ctx, c.x, 380, 440, 220, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 20, alpha: c.a,
      accent: c.color, accentW: 4,
    });
    icon(ctx, 'check', c.x + 40, 440, 40, { color: C.green, progress: c.a });
    text(ctx, c.label, c.x + 100, 498, {
      size: 52, weight: 500, color: C.fg, alpha: c.a,
    });
  });

  if (hf > 0.001) {
    pill(ctx, W / 2, 720, 'HuggingFace', {
      size: 52, color: C.bg, bg: C.green, padX: 30, padY: 16,
      align: 'center', alpha: hf,
    });
  }
  if (today > 0.001) {
    text(ctx, 'use it today', W / 2, 810, {
      size: 44, color: C.muted, align: 'center', alpha: today,
    });
  }
}

export const fiftyTwo = {
  id: 'results-quality',
  title: 'Quality, speed, code',
  start: start(95),
  end: start(96),
  draw: sceneFiftyTwo,
};

export default [
  fortyTwo, fortyThree, fortyFour, fortyFive, fortySix, fortySeven,
  fortyEight, fortyNine, fifty, fiftyOne, fiftyTwo,
];
