import {
  C, F, W, H, text, line, arrow, card, pill, icon, p, clamp, enter, bracket,
  rr, measure, lerp, underline,
} from '../kit.js';
import {
  ghostCard, textPile, robotClerk, scoreboard, shelf, wordTokenCompare,
  sentenceTokenStrips, receipt, balanceScale, mergeCard, mergeStack, SCRIPT,
} from '../motifs.js';
import { at, start } from '../data/timeline.js';

const F_DISPLAY = F.display;

// ---------------------------------------------------------------- 10. the pile and the budget
const q10 = {
  company: at('big ai company', 18),
  scraped: at('scraped', 18),
  billions: at('billions of web', 18),
  english: at('english spanish french', 18),
  spanish: at('spanish', 18),
  french: at('french', 18),
  german: at('german', 18),
  hindi: at('hindi', 18),
  tamil: at('tamil', 18),
  yoruba: at('yoruba', 18),
  korean: at('korean', 18),
  spread: at('whole spread', 18),
  dump: at('we dump all', 19),
  pile: at('giant pile', 19),
  budget: at('budget', 19),
  merges: at('one hundred twenty eight thousand merges', 19),
  build: at('build us', 19),
  dictionary: at('best dictionary', 19),
};

const LANGS_10 = ['English', 'Spanish', 'French', 'German', 'Hindi', 'Tamil', 'Yoruba', 'Korean'];
const LANG_CUES_10 = ['english', 'spanish', 'french', 'german', 'hindi', 'tamil', 'yoruba', 'korean'];

function sceneTen(ctx, t) {
  const grow = lerp(0.32, 1, p(t, q10.dump - 0.1, 0.8));
  const pileA = 0.55 + 0.45 * p(t, q10.scraped - 0.1, 0.6);
  const robot = p(t, q10.company - 0.1, 0.6);
  const arm = p(t, q10.build - 0.1, 0.6);
  const budget = p(t, q10.budget - 0.1, 0.55);
  const build = p(t, q10.build - 0.1, 0.55);
  const dict = p(t, q10.dictionary - 0.1, 0.5);

  // base geometry
  ctx.save();
  ctx.globalAlpha *= 0.13;
  ctx.strokeStyle = 'rgba(248,248,242,0.4)';
  ctx.setLineDash([8, 9]);
  rr(ctx, 500, 500, 920, 280, 12);
  ctx.stroke();
  ctx.restore();
  ghostCard(ctx, 1430, 250, 340, 230, { alpha: 0.14, r: 18 });

  // the pile
  textPile(ctx, 960, 760, { alpha: pileA, grow, t });

  // language tabs
  LANGS_10.forEach((name, i) => {
    const q = p(t, q10[LANG_CUES_10[i]] - 0.08, 0.4);
    if (q <= 0.001) return;
    const x = 250 + i * 174;
    card(ctx, x, 830, 160, 54, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.13)', r: 10, alpha: q,
      accent: name === 'English' ? C.cyan : name === 'Tamil' ? C.orange : null, accentW: 3,
    });
    text(ctx, name, x + 80, 866, {
      size: 40, weight: 500,
      color: name === 'English' ? C.cyan : name === 'Tamil' ? C.orange : C.muted,
      align: 'center', alpha: q,
    });
  });
  text(ctx, '…', 1680, 870, { size: 48, color: C.muted, alpha: p(t, q10.spread - 0.1, 0.4) });

  // the BPE foreman
  if (robot > 0.001) {
    robotClerk(ctx, 310, 640, 1.02, { alpha: robot, arm, t });
  }

  // training budget
  if (budget > 0.001) {
    card(ctx, 1430, 250, 340, 230, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.16)', r: 18, alpha: budget,
      accent: C.yellow, accentW: 4,
    });
    text(ctx, 'budget', 1462, 306, { size: 40, color: C.muted, alpha: budget });
    text(ctx, '128,000', 1462, 402, {
      size: 72, weight: 500, color: C.fg, alpha: budget, ls: -2,
    });
    text(ctx, 'merges', 1462, 446, { size: 40, color: C.muted, alpha: budget });
    // a full budget bar
    card(ctx, 1462, 466, 276, 8, { fill: C.yellow, stroke: null, r: 4, alpha: budget });
  }

  // dictionary on the clipboard
  if (dict > 0.001) {
    pill(ctx, 1500, 516, 'dictionary', {
      size: 42, color: C.yellow, bg: C.surface, padX: 20, padY: 12,
      align: 'center', alpha: dict, stroke: 'rgba(241,250,140,0.35)',
    });
  }
}

export const ten = {
  id: 'tax-pile',
  title: 'A big pile of text',
  start: start(18),
  end: start(20),
  draw: sceneTen,
};

// ---------------------------------------------------------------- 11. one question
const q11 = {
  looks: at('bpe looks at this pile', 20),
  asks: at('asks its one question', 20),
  only: at('only question', 20),
  across: at('across this entire pile', 21),
  which: at('which two pieces', 21),
  most: at('most times', 21),
};

function sceneEleven(ctx, t) {
  const robot = p(t, q11.looks - 0.1, 0.5);
  const bubble = p(t, q11.asks - 0.1, 0.5);
  const question = p(t, q11.asks - 0.05, 0.55);
  const which = p(t, q11.which - 0.1, 0.45);
  const only = p(t, q11.only - 0.1, 0.4);

  // the pile is a dim backdrop
  textPile(ctx, 700, 900, { alpha: 0.22, grow: 1, t });
  robotClerk(ctx, 290, 720, 1.0, { alpha: robot, arm: 0.35, t });
  text(ctx, 'BPE', 290, 930, { size: 40, color: C.purple, align: 'center', alpha: robot * 0.8 });

  // the question bubble
  ghostCard(ctx, 620, 240, 1120, 420, { alpha: 0.17, r: 24 });
  card(ctx, 620, 240, 1120, 420, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.16)', r: 24, alpha: bubble,
    accent: C.yellow, accentW: 4,
  });

  text(ctx, 'most common pair?', 700, 472, {
    size: 92, weight: 500, color: C.fg, alpha: question, ls: -2,
  });
  text(ctx, 'across the whole pile', 700, 552, {
    size: 48, color: C.muted, alpha: which,
  });
  text(ctx, 'the only question', 700, 612, {
    size: 40, color: C.yellow, alpha: only,
  });

  // bracket over the pile
  if (which > 0.001) {
    bracket(ctx, 250, 640, 690, {
      color: 'rgba(241,250,140,0.35)', width: 2, alpha: which * 0.8, progress: which, tick: 14,
    });
  }
}

export const eleven = {
  id: 'tax-one-question',
  title: 'The one question',
  start: start(20),
  end: start(22),
  draw: sceneEleven,
};

// ---------------------------------------------------------------- 12. TH wins
const q12 = {
  step: at('step one', 22),
  scans: at('scans', 22),
  counts: at('and counts', 22),
  winner: at('and the winner', 22),
  tNext: at('t next to h', 22),
  because: at('because t h appears', 22),
  the: at('in the', 22),
  that: at('that', 22),
  this: at('this', 22),
  them: at('them', 22),
  think: at('think', 22),
  through: at('through', 22),
  english: at('english dominates', 22),
  merge: at('merge number one', 23),
  plus: at('t plus h', 23),
  added: at('added to the dictionary', 23),
};

const WORDS_12 = [
  { word: 'the', cue: 'the' },
  { word: 'that', cue: 'that' },
  { word: 'this', cue: 'this' },
  { word: 'them', cue: 'them' },
  { word: 'think', cue: 'think' },
  { word: 'through', cue: 'through' },
];

function sceneTwelve(ctx, t) {
  const step = p(t, q12.step - 0.1, 0.4);
  const scans = p(t, q12.scans - 0.1, 0.4);
  const counts = p(t, q12.counts - 0.1, 0.4);
  const words = p(t, q12.tNext - 0.15, 0.55);
  const english = p(t, q12.english - 0.1, 0.45);
  const merge = p(t, q12.merge - 0.1, 0.55);
  const added = p(t, q12.added - 0.1, 0.5);
  const wordsAway = 1 - p(t, q12.merge - 0.3, 0.4);

  // scan phase
  if (words < 0.98) {
    textPile(ctx, 960, 800, { alpha: 0.42 * (1 - words), grow: 1, t });
    if (scans > 0.001) {
      const sy = lerp(480, 820, clamp((t - q12.scans) / 1.8));
      line(ctx, 380, sy, 1540, sy, {
        color: C.cyan, width: 3, alpha: scans * (1 - counts * 0.3), rough: 0,
      });
      text(ctx, 'scanning', 380, sy - 20, {
        size: 40, color: C.cyan, alpha: scans * (1 - counts * 0.3),
      });
    }
    text(ctx, 'step one', 380, 300, { size: 48, color: C.yellow, alpha: step });
  }

  // the six English words
  if (words > 0.001) {
    const x0 = 320;
    const cw = 200;
    const gap = 16;
    WORDS_12.forEach((w, i) => {
      const cueKey = w.cue === 'the' ? 'the' : w.cue;
      const cue = q12[cueKey] ?? q12.because;
      const hi = p(t, cue - 0.04, 0.3);
      const x = x0 + i * (cw + gap);
      const q = clamp(words * 1.8 - i * 0.06) * wordsAway;
      card(ctx, x, 300, cw, 92, {
        fill: C.surface, stroke: hi > 0.01 ? 'rgba(241,250,140,0.65)' : 'rgba(248,248,242,0.13)',
        r: 14, lw: hi > 0.01 ? 2 : 1.4, alpha: q,
      });
      // draw "th" + rest
      const rest = w.word.slice(2);
      const thW = measure(ctx, 'th', 56, 500, F_DISPLAY);
      const restW = measure(ctx, rest, 56, 500, F_DISPLAY);
      const ww = thW + restW;
      text(ctx, 'th', x + (cw - ww) / 2, 358, {
        size: 56, weight: 500, color: C.yellow, alpha: q,
      });
      text(ctx, rest, x + (cw - ww) / 2 + thW, 358, {
        size: 56, weight: 500, color: C.fg, alpha: q,
      });
    });
    text(ctx, 'English', 320, 270, { size: 40, color: C.cyan, alpha: english });
    bracket(ctx, 300, 1610, 272, {
      color: 'rgba(139,233,253,0.35)', width: 1.8, alpha: english * 0.8, progress: english, tick: 12,
    });
  }

  // merge card
  if (merge > 0.001) {
    mergeCard(ctx, 540, 590, 820, 120, {
      left: 'T', right: 'H', result: 'TH', step: 1, color: C.yellow,
      alpha: merge, size: 52, resultColor: C.yellow, contentDx: 190,
    });
    text(ctx, 'merge number one', 540, 560, {
      size: 40, color: C.muted, alpha: merge,
    });
  }

  // dictionary slot
  if (added > 0.001) {
    card(ctx, 1440, 590, 330, 170, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.16)', r: 16, alpha: added,
      accent: C.green, accentW: 3,
    });
    text(ctx, 'dictionary', 1468, 642, { size: 40, color: C.muted, alpha: added });
    text(ctx, 'T + H → TH', 1468, 716, {
      size: 40, weight: 500, color: C.green, alpha: added,
    });
  }
}

export const twelve = {
  id: 'tax-th-wins',
  title: 'T next to H',
  start: start(22),
  end: start(24),
  draw: sceneTwelve,
};

// ---------------------------------------------------------------- 13. the stack fills
const q13 = {
  step2: at('step two', 24),
  winner: at('winner', 24),
  most: at('most common word', 24),
  step3: at('step three', 25),
  step4: at('step four', 25),
  step50: at('step fifty', 25),
  step200: at('step two hundred', 25),
};

const ROWS_13 = [
  { step: 1, left: 'T', right: 'H', result: 'TH', color: C.yellow },
  { step: 2, left: 'TH', right: 'E', result: 'THE', color: C.yellow },
  { step: 3, left: 'I', right: 'N', result: 'IN', color: C.purple },
  { step: 4, left: 'A', right: 'N', result: 'AN', color: C.purple },
  { step: 50, left: 'TI', right: 'ON', result: 'TION', color: C.purple },
  { step: 200, left: 'M', right: 'ENT', result: 'MENT', color: C.purple },
];

function sceneThirteen(ctx, t) {
  const step2 = p(t, q13.step2 - 0.1, 0.5);
  const step3 = p(t, q13.step3 - 0.1, 0.45);
  const step4 = p(t, q13.step4 - 0.1, 0.35);
  const step50 = p(t, q13.step50 - 0.1, 0.35);
  const step200 = p(t, q13.step200 - 0.1, 0.35);
  const theWord = p(t, q13.winner - 0.1, 0.5) * (1 - p(t, q13.step3 - 0.15, 0.35));
  const most = p(t, q13.most - 0.1, 0.45) * (1 - p(t, q13.step3 - 0.15, 0.35));
  const counter = p(t, q13.step3 + 0.25, 0.4);

  mergeStack(ctx, 280, 250, 760, ROWS_13.map((r, i) => ({
    ...r,
    a: i === 0 ? 1 : i === 1 ? step2 : i === 2 ? step3 : i === 3 ? step4 : i === 4 ? step50 : step200,
  })), { rowH: 86, gap: 10 });

  // right panel: "the" then the counter
  if (theWord > 0.001) {
    text(ctx, 'the', 1130, 440, { size: 92, weight: 500, color: C.fg, alpha: theWord, ls: -2 });
    text(ctx, 'most common word', 1130, 500, { size: 40, color: C.muted, alpha: most });
    text(ctx, 'English', 1130, 558, { size: 40, color: C.cyan, alpha: most });
  }
  if (counter > 0.001) {
    let n = 2;
    let labelA = step3;
    if (step50 > 0.5) { n = 50; labelA = step50; }
    else if (step4 > 0.5) { n = 4; labelA = step4; }
    else if (step3 > 0.5) { n = 3; labelA = step3; }
    if (step200 > 0.5) { n = 200; labelA = step200; }
    text(ctx, 'merge', 1130, 360, { size: 44, color: C.muted, alpha: counter });
    text(ctx, String(n), 1130, 540, {
      size: 190, weight: 500, color: C.fg, alpha: counter, ls: -6,
    });
    text(ctx, 'of 128,000', 1130, 620, { size: 40, color: C.muted, alpha: counter });
  }
}

export const thirteen = {
  id: 'tax-stack',
  title: 'Step two hundred',
  start: start(24),
  end: start(26),
  draw: sceneThirteen,
};

// ---------------------------------------------------------------- 14. a pattern
const q14 = {
  pattern: at('notice a pattern', 26),
  thousands: at('thousands of merges', 27),
  english: at('for english', 27),
  french: at('and french', 27),
  spanish: at('and spanish', 27),
  german: at('and german', 27),
  dominate: at('dominate the internet', 27),
};

function sceneFourteen(ctx, t) {
  const pattern = p(t, q14.pattern - 0.1, 0.45);
  const many = p(t, q14.thousands - 0.1, 0.5);
  const english = p(t, q14.english - 0.1, 0.4);
  const french = p(t, q14.french - 0.1, 0.35);
  const spanish = p(t, q14.spanish - 0.1, 0.35);
  const german = p(t, q14.german - 0.1, 0.35);
  const dominate = p(t, q14.dominate - 0.1, 0.45);

  if (many < 0.9) {
    mergeStack(ctx, 280, 250, 760, ROWS_13.map((r) => ({ ...r, a: 1 })), { rowH: 86, gap: 10 });
    text(ctx, '?', 1320, 560, {
      size: 240, weight: 500, color: C.yellow, align: 'center', alpha: pattern * (1 - many),
    });
  }

  if (many > 0.001) {
    // a much bigger dictionary shelf
    ghostCard(ctx, 300, 250, 1320, 380, { alpha: 0.15 * (1 - many * 0.5), r: 8 });
    shelf(ctx, 300, 250, 1320, 380, {
      cols: 32, rows: 8, fill: many, alpha: 0.95,
      color: C.cyan, splitCol: 27, focusColor: C.muted, gap: 5, r: 3,
    });
    text(ctx, 'the dictionary', 300, 220, { size: 48, color: C.fg, alpha: many });
    text(ctx, 'thousands of pieces', 300, 690, { size: 40, color: C.muted, alpha: many });

    const labels = [
      ['English', 420, english, C.cyan],
      ['French', 760, french, C.muted],
      ['Spanish', 1080, spanish, C.muted],
      ['German', 1400, german, C.muted],
    ];
    labels.forEach(([name, x, a, col]) => {
      text(ctx, name, x, 760, { size: 44, weight: 500, color: col, alpha: a });
    });
    if (dominate > 0.001) {
      bracket(ctx, 380, 1600, 782, {
        color: 'rgba(80,250,123,0.45)', width: 2, alpha: dominate, progress: dominate, tick: 14,
      });
      text(ctx, 'dominates', 960, 850, {
        size: 56, weight: 500, color: C.green, align: 'center', alpha: dominate,
      });
    }
  }
}

export const fourteen = {
  id: 'tax-pattern',
  title: 'A pattern',
  start: start(26),
  end: start(28),
  hardCut: true,
  draw: sceneFourteen,
};

// ---------------------------------------------------------------- 15. the popularity contest
const q15 = {
  meanwhile: at('meanwhile somewhere', 28),
  tamil: at('tamil', 28),
  bengali: at('bengali', 28),
  yoruba: at('yoruba', 28),
  telugu: at('telugu', 28),
  less: at('way less data', 28),
  losing: at('keep losing', 28),
  merge: at('merge after merge', 29),
  popular: at('most popular pair', 29),
  tons: at('already has tons of data', 29),
};

const ROWS_15 = [
  { name: 'English', frac: 0.93 },
  { name: 'Tamil', frac: 0.20 },
  { name: 'Bengali', frac: 0.16 },
  { name: 'Yoruba', frac: 0.11 },
  { name: 'Telugu', frac: 0.15 },
];

function sceneFifteen(ctx, t) {
  const english = p(t, q15.meanwhile - 0.1, 0.5);
  const tamil = p(t, q15.tamil - 0.1, 0.4);
  const bengali = p(t, q15.bengali - 0.1, 0.4);
  const yoruba = p(t, q15.yoruba - 0.1, 0.4);
  const telugu = p(t, q15.telugu - 0.1, 0.4);
  const less = p(t, q15.less - 0.1, 0.45);
  const losing = p(t, q15.losing - 0.1, 0.45);
  const merge = p(t, q15.merge - 0.1, 0.5);
  const tons = p(t, q15.tons - 0.1, 0.45);

  const focus = t >= q15.merge ? null
    : t < q15.tamil ? 'English'
      : t < q15.bengali ? 'Tamil'
        : t < q15.yoruba ? 'Bengali'
          : t < q15.telugu ? 'Yoruba'
            : 'Telugu';

  const rows = ROWS_15.map((r) => ({
    name: r.name,
    frac: r.frac,
    a: r.name === 'English' ? english : r.name === 'Tamil' ? tamil : r.name === 'Bengali' ? bengali : r.name === 'Yoruba' ? yoruba : telugu,
    tag: losing > 0.5 && r.name !== 'English' ? 'loses' : null,
  }));

  scoreboard(ctx, 300, 340, 980, rows, {
    rowH: 80, labelW: 250, barW: 700, focus, focusAt: tamil > 0 ? 1 : 0,
    title: 'the popularity contest', titleAlpha: english,
  });
  text(ctx, 'pages online · relative', 300, 810, {
    size: 40, color: C.muted, alpha: english,
  });

  if (less > 0.001) {
    bracket(ctx, 280, 1060, 750, {
      color: 'rgba(255,184,108,0.45)', width: 2, alpha: less, progress: less, tick: 14,
    });
    text(ctx, 'less data', 1080, 762, {
      size: 44, color: C.orange, alpha: less,
    });
  }

  if (merge > 0.001) {
    mergeCard(ctx, 1130, 170, 520, 92, {
      left: 'T', right: 'H', result: 'TH', color: C.yellow, alpha: merge,
      size: 42, resultColor: C.yellow, contentDx: 30,
    });
    text(ctx, 'the popular pair', 1130, 150, {
      size: 40, color: C.yellow, alpha: merge,
    });
    arrow(ctx, 1240, 380, 1240, 280, {
      color: C.yellow, width: 2.2, alpha: merge * 0.7, progress: merge, head: 9, curve: 26,
    });
  }
  if (tons > 0.001) {
    pill(ctx, 1240, 380, 'tons of data', {
      size: 40, color: C.cyan, bg: C.surface, padX: 18, padY: 8,
      align: 'left', alpha: tons, stroke: 'rgba(139,233,253,0.3)',
    });
  }
}

export const fifteen = {
  id: 'tax-popularity',
  title: 'The popularity contest',
  start: start(28),
  end: start(30),
  draw: sceneFifteen,
};

// ---------------------------------------------------------------- 16. the lopsided dictionary
const q16 = {
  used: at('used up', 30),
  number: at('one hundred twenty eight thousand', 30),
  slots: at('merge slots', 30),
  lopsided: at('completely lopsided', 30),
};

function sceneSixteen(ctx, t) {
  const used = p(t, q16.used - 0.1, 0.6);
  const number = p(t, q16.number - 0.1, 0.5);
  const slots = p(t, q16.slots - 0.1, 0.5);
  const lopsided = p(t, q16.lopsided - 0.1, 0.5);

  text(ctx, '128,000', 460, 240, {
    size: 110, weight: 500, color: C.fg, alpha: number, ls: -3,
  });
  text(ctx, 'merge slots', 460, 292, { size: 44, color: C.muted, alpha: slots });

  ghostCard(ctx, 460, 330, 1000, 380, { alpha: 0.15, r: 8 });
  shelf(ctx, 460, 330, 1000, 380, {
    cols: 32, rows: 8, fill: used, alpha: 0.95,
    color: C.cyan, splitCol: 26, focusColor: C.orange, gap: 5, r: 3,
  });

  if (lopsided > 0.001) {
    bracket(ctx, 1260, 1470, 730, {
      color: 'rgba(255,85,85,0.55)', width: 2.4, alpha: lopsided, progress: lopsided, tick: 14,
    });
    pill(ctx, 1360, 800, 'lopsided', {
      size: 56, color: C.red, bg: C.surface, padX: 26, padY: 16,
      align: 'center', alpha: lopsided, stroke: 'rgba(255,85,85,0.4)',
    });
  }
}

export const sixteen = {
  id: 'tax-lopsided',
  title: 'Completely lopsided',
  start: start(30),
  end: start(31),
  draw: sceneSixteen,
};

// ---------------------------------------------------------------- 17. understanding vs a Tamil word
const q17 = {
  englishText: at('english text gets chunked', 31),
  understanding: at('understanding', 31),
  tokens: at('one or two tokens', 31),
  tamilWord: at('everyday word in tamil', 32),
  fragments: at('eight or ten', 32),
  both: at('both sentences mean', 33),
  four: at('four times more tokens', 33),
};

function sceneSeventeen(ctx, t) {
  const a1 = p(t, q17.englishText - 0.1, 0.5);
  const a2 = p(t, q17.tokens - 0.1, 0.5);
  const a3 = p(t, q17.tamilWord - 0.1, 0.5);
  const a4 = p(t, q17.fragments - 0.1, 0.5);
  const away = 1 - p(t, q17.both - 0.1, 0.4);
  const strips = p(t, q17.both - 0.05, 0.6);

  if (away > 0.001) {
    wordTokenCompare(ctx, { a1: a1 * away, a2: a2 * away, a3: a3 * away, a4: a4 * away });
  }
  if (strips > 0.001) {
    sentenceTokenStrips(ctx, {
      x: 480, y: 420, w: 960, alpha: strips, countA: 8, countB: 32,
    });
  }
}

export const seventeen = {
  id: 'tax-word-shards',
  title: 'Four times the tokens',
  start: start(31),
  end: start(34),
  draw: sceneSeventeen,
};

// ---------------------------------------------------------------- 18. tokens are money
const q18 = {
  money: at('tokens are literally money', 34),
  apis: at('a p i s charge', 34),
  response: at('the time it takes', 34),
  context: at('context window', 34),
  measured: at('measured in tokens', 34),
  less: at('less thinking room', 34),
  slower: at('slower answers', 34),
  bills: at('bigger bills', 34),
};

function sceneEighteen(ctx, t) {
  const money = p(t, start(34) + 0.05, 0.5);
  const apis = p(t, q18.apis - 0.1, 0.45);
  const response = p(t, q18.response - 0.1, 0.45);
  const context = p(t, q18.context - 0.1, 0.5);
  const measured = p(t, q18.measured - 0.1, 0.45);
  const less = p(t, q18.less - 0.1, 0.4);
  const slower = p(t, q18.slower - 0.1, 0.4);
  const bills = p(t, q18.bills - 0.1, 0.4);

  // token card
  if (money > 0.001) {
    ghostCard(ctx, 240, 230, 330, 190, { alpha: 0.15 * money, r: 16 });
    card(ctx, 240, 230, 330, 190, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.15)', r: 16, alpha: money,
      accent: C.yellow, accentW: 4,
    });
    text(ctx, 'token', 274, 300, { size: 52, weight: 500, color: C.fg, alpha: money });
    text(ctx, '$', 274, 390, { size: 86, weight: 500, color: C.green, alpha: money });
    text(ctx, 'per token', 380, 390, { size: 40, color: C.muted, alpha: apis });
  }
  // clock
  if (response > 0.001) {
    icon(ctx, 'clock', 700, 260, 76, { color: C.orange, alpha: response });
    text(ctx, 'slower', 800, 325, { size: 48, weight: 500, color: C.orange, alpha: response });
  }

  // context window
  if (context > 0.001) {
    text(ctx, 'context window', 240, 500, { size: 48, weight: 500, color: C.fg, alpha: context });
    const x = 520;
    const w = 1000;
    // English row
    text(ctx, 'English', 240, 600, { size: 44, color: C.muted, alpha: context });
    card(ctx, x, 560, w, 56, { fill: 'rgba(248,248,242,0.08)', stroke: null, r: 8, alpha: context });
    for (let i = 0; i < 8; i++) {
      const q = clamp(context * 1.8 - i * 0.04);
      ctx.save();
      ctx.globalAlpha *= q * context;
      ctx.fillStyle = C.cyan;
      rr(ctx, x + 8 + i * 30, 568, 24, 40, 4);
      ctx.fill();
      ctx.restore();
    }
    // Tamil row
    text(ctx, 'Tamil', 240, 710, { size: 44, color: C.orange, alpha: context });
    card(ctx, x, 670, w, 56, { fill: 'rgba(248,248,242,0.08)', stroke: null, r: 8, alpha: context });
    for (let i = 0; i < 32; i++) {
      const q = clamp(context * 1.8 - i * 0.018);
      ctx.save();
      ctx.globalAlpha *= q * context;
      ctx.fillStyle = i >= 24 ? C.red : C.orange;
      rr(ctx, x + 8 + i * 30, 678, 24, 40, 4);
      ctx.fill();
      ctx.restore();
    }
    text(ctx, 'same content', 1560, 590, {
      size: 40, color: C.muted, align: 'left', alpha: measured,
    });
    text(ctx, '4× tokens', 1560, 700, {
      size: 44, weight: 500, color: C.red, align: 'left', alpha: measured,
    });
  }

  // the three consequences
  const consequences = [
    ['less room', 400, less],
    ['slower', 960, less],
    ['bigger bills', 1480, less],
  ];
  for (const [label, x, a] of consequences) {
    if (a <= 0.001) continue;
    text(ctx, label, x, 860, {
      size: 48, weight: 500, color: label === 'bigger bills' ? C.red : C.fg, align: 'center', alpha: a,
    });
  }
}

export const eighteen = {
  id: 'tax-money',
  title: 'Tokens are money',
  start: start(34),
  end: start(35),
  draw: sceneEighteen,
};

// ---------------------------------------------------------------- 19. the name
const q19 = {
  name: at('gave this a name', 35),
  called: at('called it the tokenization tax', 35),
  hidden: at('hidden surcharge', 36),
  wrong: at('not because you did anything wrong', 36),
  contest: at('popularity contest', 36),
};

function sceneNineteen(ctx, t) {
  const slip = p(t, 305.98, 0.5);
  const name = p(t, q19.called - 0.1, 0.6);
  const hidden = p(t, q19.hidden - 0.1, 0.5);
  const wrong = p(t, q19.wrong - 0.1, 0.45);
  const contest = p(t, q19.contest - 0.1, 0.45);

  ghostCard(ctx, 660, 380, 600, 460, { alpha: 0.17, r: 8 });
  receipt(ctx, 660, 380, 600, 460, {
    alpha: slip,
    titleAlpha: 0,
    nameAlpha: hidden,
    totalAlpha: hidden,
  });

  text(ctx, '?', W / 2, 300, {
    size: 110, weight: 500, color: C.yellow, align: 'center',
    alpha: p(t, 305.98, 0.4) * (1 - p(t, q19.called - 0.1, 0.3)),
  });
  text(ctx, 'Tokenization Tax', W / 2, 290, {
    size: 96, weight: 500, color: C.red, align: 'center', alpha: name, ls: -2,
  });

  if (wrong > 0.001) {
    text(ctx, 'not your language', W / 2, 890, {
      size: 48, color: C.muted, align: 'center', alpha: wrong * (1 - contest),
    });
  }
  if (contest > 0.001) {
    text(ctx, 'the dictionary', W / 2, 940, {
      size: 48, color: C.yellow, align: 'center', alpha: contest,
    });
  }
}

export const nineteen = {
  id: 'tax-name',
  title: 'The Tokenization Tax',
  start: start(35),
  end: start(37),
  draw: sceneNineteen,
};

// ---------------------------------------------------------------- 20. balancing fails
const q20 = {
  thinking: at('you might be thinking', 37),
  balance: at('balance the training data', 37),
  equal: at('equal amounts', 37),
  tried: at('actually tried that', 38),
  worse: at('made things worse', 38),
  inflate: at('artificially inflate', 38),
  fake: at('fake mixture', 38),
  weird: at('weird niche patterns', 38),
  compression: at('compression gets worse', 38),
  including: at('including the small languages', 38),
};

function sceneTwenty(ctx, t) {
  const balance = p(t, start(37) + 0.05, 0.55);
  const equal = p(t, q20.equal - 0.1, 0.5);
  const worse = p(t, q20.worse - 0.1, 0.45);
  const inflate = p(t, q20.inflate - 0.1, 0.45);
  const fake = p(t, q20.fake - 0.1, 0.5);
  const weird = p(t, q20.weird - 0.1, 0.45);
  const compression = p(t, q20.compression - 0.1, 0.5);
  const including = p(t, q20.including - 0.1, 0.45);
  const scaleAway = 1 - p(t, q20.inflate - 0.2, 0.6);

  if (scaleAway > 0.001) {
    const pan = balanceScale(ctx, 960, 400, {
      alpha: balance * scaleAway,
      tilt: lerp(-0.42, 0.02, equal),
      leftAlpha: balance * scaleAway,
      rightAlpha: balance * scaleAway,
      labelAlpha: 0,
    });
    // page stacks in the pans: English starts heavy, Tamil catches up
    const panStack = (px, py, n, a) => {
      for (let i = 0; i < n; i++) {
        card(ctx, px - 62, py + 28 - i * 12, 124, 17, {
          fill: C.surface, stroke: 'rgba(248,248,242,0.20)', r: 3, lw: 1.2, alpha: a,
        });
      }
    };
    panStack(pan.qx, pan.qy + 62, 4, balance * scaleAway);
    panStack(pan.px, pan.py + 62, 1 + 3 * equal, balance * scaleAway);
    // table labels, outside the pans; the stacks stay readable
    text(ctx, 'Tamil', 300, 390, { size: 44, color: C.orange, align: 'left', alpha: balance * scaleAway });
    line(ctx, 420, 375, 545, 330, { color: 'rgba(255,184,108,0.5)', width: 1.6, alpha: balance * scaleAway, rough: 0.2 });
    text(ctx, 'English', 1620, 390, { size: 44, color: C.cyan, align: 'right', alpha: balance * scaleAway });
    line(ctx, 1500, 375, 1375, 330, { color: 'rgba(139,233,253,0.5)', width: 1.6, alpha: balance * scaleAway, rough: 0.2 });
    text(ctx, 'equal data', 960, 200, {
      size: 56, weight: 500, color: C.yellow, align: 'center',
      alpha: equal * (1 - p(t, q20.worse - 0.25, 0.2)) * scaleAway,
    });
    text(ctx, 'worse', 960, 200, {
      size: 64, weight: 500, color: C.red, align: 'center', alpha: worse * scaleAway,
    });
    if (worse > 0.001) {
      line(ctx, 820, 260, 1100, 540, { color: C.red, width: 6, alpha: worse * scaleAway, rough: 1.2 });
      line(ctx, 1100, 260, 820, 540, { color: C.red, width: 6, alpha: worse * scaleAway, rough: 1.2 });
    }
  }

  // fake mixture dictionary
  if (fake > 0.001) {
    text(ctx, 'the dictionary', 560, 640, {
      size: 44, color: C.muted, alpha: fake,
    });
    shelf(ctx, 560, 670, 800, 160, {
      cols: 20, rows: 5, fill: fake, alpha: 0.9,
      color: C.orange, focusColor: C.red, focusFrom: 72, gap: 5, r: 3,
    });
    text(ctx, 'fake mixture', 1400, 700, {
      size: 50, weight: 500, color: C.red, alpha: fake,
    });
    if (weird > 0.001) {
      text(ctx, 'weird pieces', 1400, 760, {
        size: 42, color: C.muted, alpha: weird,
      });
    }
  }

  // compression falls
  if (compression > 0.001) {
    text(ctx, 'compression', 560, 850, {
      size: 40, color: C.muted, alpha: compression,
    });
    // two short relative bars
    text(ctx, 'English', 720, 900, { size: 40, color: C.cyan, alpha: compression });
    card(ctx, 880, 880, 180 * p(t, q20.compression, 0.5), 24, {
      fill: C.cyan, stroke: null, r: 5, alpha: compression * 0.8,
    });
    text(ctx, 'Tamil', 720, 950, { size: 40, color: C.orange, alpha: compression });
    card(ctx, 880, 930, 180 * p(t, q20.compression, 0.5), 24, {
      fill: C.orange, stroke: null, r: 5, alpha: compression * 0.8,
    });
    // down arrow
    arrow(ctx, 1160, 880, 1160, 950, {
      color: C.red, width: 2.4, alpha: compression, progress: compression, head: 10,
    });
    if (including > 0.001) {
      text(ctx, 'even Tamil', 1220, 950, {
        size: 42, color: C.red, alpha: including,
      });
    }
  }
}

export const twenty = {
  id: 'tax-balance',
  title: 'Balancing the data',
  start: start(37),
  end: start(39),
  draw: sceneTwenty,
};

// ---------------------------------------------------------------- 21. the rule
const q21 = {
  blunt: at('too blunt', 39),
  data: at('not the data', 39),
  rule: at('the rule', 39),
};

function sceneTwentyOne(ctx, t) {
  const blunt = p(t, q21.blunt - 0.1, 0.5);
  const data = p(t, q21.data - 0.1, 0.45);
  const rule = p(t, q21.rule - 0.1, 0.5);

  line(ctx, 760, 300, 1160, 300, {
    color: 'rgba(248,248,242,0.16)', width: 1.6, alpha: 0.6, progress: 1, rough: 0.2,
  });
  text(ctx, 'balancing is too blunt', W / 2, 440, {
    size: 72, weight: 500, color: C.muted, align: 'center', alpha: blunt,
  });
  text(ctx, 'not the data', W / 2, 570, {
    size: 84, weight: 500, color: C.fg, align: 'center', alpha: data,
  });
  text(ctx, 'the rule', W / 2, 720, {
    size: 110, weight: 500, color: C.yellow, align: 'center', alpha: rule, ls: -2,
  });
  if (rule > 0.001) {
    underline(ctx, 760, 760, 400, {
      color: C.yellow, width: 5, alpha: rule, progress: rule,
    });
  }
}

export const twentyOne = {
  id: 'tax-the-rule',
  title: 'The rule',
  start: start(39),
  end: start(40),
  draw: sceneTwentyOne,
};

export default [
  ten, eleven, twelve, thirteen, fourteen, fifteen, sixteen,
  seventeen, eighteen, nineteen, twenty, twentyOne,
];
