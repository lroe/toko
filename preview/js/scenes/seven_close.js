import {
  C, F, W, H, text, line, arrow, card, pill, icon, p, clamp, bracket, rr, lerp,
} from '../kit.js';
import {
  ghostCard, dotField, languageRow, strikeList, toggleRule, codeLine,
  mergeCard, citation, SCRIPT,
} from '../motifs.js';
import { at, start } from '../data/timeline.js';

const F_DISPLAY = F.display;

// ---------------------------------------------------------------- 53. 7,000 languages
const q53 = {
  pull: at('let me pull back', 96),
  seven: at('seven thousand languages', 97),
  internet: at('the internet', 97),
  english: at('overwhelmingly english', 97),
  tool: at('the tool sitting', 97),
  designed: at('was designed to serve', 97),
  later: at('figure out the rest later', 97),
};

function sceneFiftyThree(ctx, t) {
  const seven = p(t, start(96) + 0.05, 0.7);
  const dim = p(t, q53.tool - 0.1, 0.5);
  const strip = p(t, q53.tool - 0.05, 0.55);

  if (dim < 0.98) {
    dotField(ctx, {
      alpha: 1,
      x: 260, y: 200, w: 1400, h: 520, count: 7000,
      dotA: seven * (1 - dim * 0.7),
      labelA: p(t, q53.english - 0.1, 0.5),
    });
  }
  text(ctx, '≈7,000 languages', 300, 830, {
    size: 56, weight: 500, color: C.fg,
    alpha: p(t, q53.seven - 0.1, 0.6),
  });

  // the first step, between human language and AI
  if (strip > 0.001) {
    line(ctx, 300, 890, 1620, 890, {
      color: 'rgba(248,248,242,0.2)', width: 1.6, alpha: strip, rough: 0.2,
    });
    text(ctx, 'human', 430, 850, {
      size: 44, color: C.muted, align: 'center', alpha: strip,
    });
    text(ctx, 'AI', 1490, 850, {
      size: 44, color: C.green, align: 'center', alpha: strip,
    });
    card(ctx, 820, 810, 280, 120, {
      fill: C.surface, stroke: 'rgba(241,250,140,0.55)', r: 12, alpha: strip,
      accent: C.yellow, accentW: 4,
    });
    text(ctx, 'tokenizer', 960, 880, {
      size: 44, weight: 500, color: C.yellow, align: 'center', alpha: strip,
    });
    arrow(ctx, 600, 880, 800, 880, {
      color: C.muted, width: 2.4, alpha: strip, progress: strip, head: 10,
    });
    arrow(ctx, 1120, 880, 1320, 880, {
      color: C.muted, width: 2.4, alpha: strip, progress: strip, head: 10,
    });
  }
}

export const fiftyThree = {
  id: 'close-7000',
  title: '7,000 languages',
  start: start(96),
  end: start(98),
  draw: sceneFiftyThree,
};

// ---------------------------------------------------------------- 54. billions of people
const q54 = {
  billions: at('billions of people', 98),
  tamil: at('tamil', 98),
  yoruba: at('yoruba', 98),
  bengali: at('bengali', 98),
  swahili: at('swahili', 98),
  telugu: at('telugu', 98),
  paying: at('paying more', 98),
  waiting: at('waiting longer', 98),
  worse: at('worse responses', 98),
  average: at('global average', 98),
  favor: at('always favor', 98),
};

function sceneFiftyFour(ctx, t) {
  const billions = p(t, q54.billions - 0.1, 0.5);
  const paying = p(t, q54.paying - 0.1, 0.45);
  const waiting = p(t, q54.waiting - 0.1, 0.45);
  const worse = p(t, q54.worse - 0.1, 0.45);
  const average = p(t, q54.average - 0.1, 0.55);
  const favor = p(t, q54.favor - 0.1, 0.5);
  const chipsAway = 1 - p(t, q54.average - 0.25, 0.4);

  text(ctx, 'billions of people', W / 2, 280, {
    size: 72, weight: 500, color: C.fg, align: 'center', alpha: billions,
  });
  if (chipsAway > 0.001) {
    languageRow(ctx, 400, ['Tamil', 'Yoruba', 'Bengali', 'Swahili', 'Telugu'], {
      alpha: chipsAway,
      reveal: p(t, q54.tamil - 0.05, 0.7),
      colorFor: (n) => (n === 'Tamil' ? C.orange : C.muted),
    });
    if (paying > 0.001) {
      text(ctx, '4× cost', 960, 620, {
        size: 64, weight: 500, color: C.red, align: 'center', alpha: paying * chipsAway,
      });
    }
    if (waiting > 0.001) {
      text(ctx, 'slower', 660, 700, {
        size: 48, color: C.muted, align: 'center', alpha: waiting * chipsAway,
      });
    }
    if (worse > 0.001) {
      text(ctx, 'worse answers', 1260, 700, {
        size: 48, color: C.muted, align: 'center', alpha: worse * chipsAway,
      });
    }
  }

  if (average > 0.001) {
    text(ctx, 'global average', 460, 640, {
      size: 48, color: C.muted, alpha: average,
    });
    for (let i = 0; i < 10; i++) {
      const q = clamp(average * 1.8 - i * 0.04);
      ctx.save();
      ctx.globalAlpha *= q;
      ctx.fillStyle = i < 8 ? C.cyan : C.muted;
      rr(ctx, 460 + i * 102, 680, 92, 90, 6);
      ctx.fill();
      ctx.restore();
    }
    text(ctx, 'English', 560, 820, {
      size: 44, color: C.cyan, align: 'center', alpha: average,
    });
    text(ctx, 'everyone else', 1460, 820, {
      size: 44, color: C.muted, align: 'center', alpha: average,
    });
    if (favor > 0.001) {
      text(ctx, 'favors whoever has the most', W / 2, 920, {
        size: 48, color: C.yellow, align: 'center', alpha: favor,
      });
    }
  }
}

export const fiftyFour = {
  id: 'close-billions',
  title: 'Billions of people',
  start: start(98),
  end: start(99),
  draw: sceneFiftyFour,
};

// ---------------------------------------------------------------- 55. no overhaul
const q55 = {
  overhaul: at('massive overhaul', 99),
  neural: at('new type of neural', 99),
  rebalance: at('rebalance the internet', 99),
  slow: at('slow anything down', 99),
};

function sceneFiftyFive(ctx, t) {
  const overhaul = p(t, start(99) + 0.05, 0.5);
  const neural = p(t, q55.neural - 0.1, 0.45);
  const rebalance = p(t, q55.rebalance - 0.1, 0.45);
  const slow = p(t, q55.slow - 0.1, 0.45);

  text(ctx, 'you don’t need', W / 2, 210, {
    size: 56, weight: 500, color: C.muted, align: 'center', alpha: overhaul,
  });
  text(ctx, 'a massive overhaul', W / 2, 300, {
    size: 72, weight: 500, color: C.fg, align: 'center', alpha: overhaul, ls: -1,
  });
  const items = [
    ['new architecture', neural, 460],
    ['rebalance the internet', rebalance, 590],
    ['slow anything down', slow, 720],
  ];
  items.forEach(([label, a, y]) => {
    const q = a;
    text(ctx, label, W / 2 + 40, y, {
      size: 58, color: C.muted, align: 'right', alpha: q,
    });
    line(ctx, W / 2 + 90, y - 26, W / 2 + 160, y + 20, {
      color: C.red, width: 5, alpha: q, rough: 0.4,
    });
    line(ctx, W / 2 + 160, y - 26, W / 2 + 90, y + 20, {
      color: C.red, width: 5, alpha: q, rough: 0.4,
    });
  });
}

export const fiftyFive = {
  id: 'close-no-overhaul',
  title: 'No overhaul',
  start: start(99),
  end: start(100),
  draw: sceneFiftyFive,
};

// ---------------------------------------------------------------- 56. one rule change
const q56 = {
  change: at('just change who', 100),
  instead: at('instead of always asking', 101),
  crowd: at('what helps the crowd', 101),
  person: at('person who is struggling', 101),
  one: at('one rule change', 102),
  eighty: at('eighty nine percent', 102),
};

function sceneFiftySix(ctx, t) {
  const change = p(t, q56.change - 0.1, 0.5);
  const knob = p(t, q56.instead - 0.1, 0.9);
  const one = p(t, q56.one - 0.1, 0.45);
  const eighty = p(t, q56.eighty - 0.1, 0.5);

  text(ctx, 'which pair gets picked?', W / 2, 300, {
    size: 52, weight: 500, color: C.fg, align: 'center', alpha: change,
  });
  toggleRule(ctx, 960, 440, {
    alpha: change,
    knob,
    leftA: change,
    rightA: change,
  });
  text(ctx, 'one rule change', W / 2, 650, {
    size: 64, weight: 500, color: C.yellow, align: 'center', alpha: one, ls: -1,
  });
  if (eighty > 0.001) {
    text(ctx, '−89% inequality', W / 2, 800, {
      size: 96, weight: 500, color: C.green, align: 'center', alpha: eighty, ls: -3,
    });
  }
}

export const fiftySix = {
  id: 'close-one-rule',
  title: 'The one rule',
  start: start(100),
  end: start(103),
  draw: sceneFiftySix,
};

// ---------------------------------------------------------------- 57. limitations
const q57 = {
  honest: at('i should be honest', 103),
  tested: at('tested on models', 104),
  three: at('three billion', 104),
  massive: at('really massive', 104),
  seventy: at('seventy billion', 104),
  four: at('four hundred billion', 104),
  natural: at('natural language', 104),
  code: at('not code', 104),
  translated: at('translated sentences', 104),
  perfect: at('not perfect', 104),
};

function sceneFiftySeven(ctx, t) {
  const honest = p(t, start(103) + 0.05, 0.5);
  const tested = p(t, q57.tested - 0.1, 0.5);
  const massive = p(t, q57.massive - 0.1, 0.45);
  const natural = p(t, q57.natural - 0.1, 0.45);
  const translated = p(t, q57.translated - 0.1, 0.45);
  const perfect = p(t, q57.perfect - 0.1, 0.45);

  ghostCard(ctx, 380, 300, 1160, 580, { alpha: 0.14, r: 24 });
  card(ctx, 380, 300, 1160, 580, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.15)', r: 24, alpha: honest,
  });
  text(ctx, 'what’s not solved', 430, 390, {
    size: 60, weight: 500, color: C.fg, alpha: honest, ls: -1,
  });

  // row 1
  text(ctx, 'tested up to 3B', 430, 500, {
    size: 50, color: C.fg, alpha: tested,
  });
  if (massive > 0.001) {
    text(ctx, '70B / 400B: unknown', 430, 556, {
      size: 42, color: C.orange, alpha: massive,
    });
  }
  // row 2
  text(ctx, 'language only', 430, 660, {
    size: 50, color: C.fg, alpha: natural,
  });
  text(ctx, 'no code, math, images', 430, 712, {
    size: 42, color: C.muted, alpha: natural,
  });
  // row 3
  text(ctx, 'needs parallel sentences', 430, 800, {
    size: 50, color: C.fg, alpha: translated,
  });
  if (perfect > 0.001) {
    text(ctx, 'fallback is weaker', 430, 850, {
      size: 42, color: C.orange, alpha: perfect,
    });
  }
}

export const fiftySeven = {
  id: 'close-limits',
  title: 'What is not solved',
  start: start(103),
  end: start(105),
  draw: sceneFiftySeven,
};

// ---------------------------------------------------------------- 58. the takeaway
const q58 = {
  done: at('the work is done', 105),
  idea: at('the idea is out', 105),
  code: at('the code is public', 105),
  takeaway: at('the real takeaway', 106),
  boilerplate: at('boilerplate', 106),
  line: at('single line', 106),
  deciding: at('quietly deciding', 106),
  fast: at('fast', 106),
  tax: at('four times', 106),
};

function sceneFiftyEight(ctx, t) {
  const done = p(t, q58.done - 0.1, 0.5);
  const idea = p(t, q58.idea - 0.1, 0.45);
  const code = p(t, q58.code - 0.1, 0.45);
  const takeaway = p(t, q58.takeaway - 0.1, 0.5);
  const boiler = p(t, q58.boilerplate - 0.1, 0.5);
  const deciding = p(t, q58.deciding - 0.1, 0.5);
  const tax = p(t, q58.tax - 0.1, 0.5);
  const chipsAway = 1 - p(t, q58.takeaway - 0.2, 0.4);

  if (chipsAway > 0.001) {
    text(ctx, 'the work is done', W / 2, 300, {
      size: 72, weight: 500, color: C.fg, align: 'center', alpha: done, ls: -1,
    });
    const chips = [
      ['idea out', idea, 420],
      ['code public', code, 760],
    ];
    text(ctx, 'idea out', 560, 520, { size: 52, color: C.green, align: 'center', alpha: idea });
    text(ctx, 'code public', 1360, 520, { size: 52, color: C.green, align: 'center', alpha: code });
    icon(ctx, 'check', 760, 480, 40, { color: C.green, progress: idea });
    icon(ctx, 'check', 1200, 480, 40, { color: C.green, progress: code });
  }

  if (takeaway > 0.001) {
    // the pipeline that is quietly deciding
    const nodes = [
      ['text', 260, C.muted],
      ['tokenizer', 760, C.yellow],
      ['LLM', 1260, C.green],
    ];
    nodes.forEach(([label, x, color]) => {
      card(ctx, x, 330, 400, 170, {
        fill: C.surface, stroke: label === 'tokenizer' ? 'rgba(241,250,140,0.55)' : 'rgba(248,248,242,0.14)',
        r: 16, lw: label === 'tokenizer' ? 2.4 : 1.4, alpha: takeaway,
        accent: label === 'tokenizer' ? color : null, accentW: 4,
      });
      text(ctx, label, x + 200, 410, {
        size: 48, weight: 500, color, align: 'center', alpha: takeaway,
      });
    });
    arrow(ctx, 660, 415, 758, 415, {
      color: C.muted, width: 2.4, alpha: takeaway, progress: takeaway, head: 10,
    });
    arrow(ctx, 1160, 415, 1258, 415, {
      color: C.muted, width: 2.4, alpha: takeaway, progress: takeaway, head: 10,
    });
    if (boiler > 0.001) {
      codeLine(ctx, { alpha: boiler, highlight: deciding, y: 560 });
    }
    if (deciding > 0.001) {
      text(ctx, 'the boilerplate decides', W / 2, 740, {
        size: 56, weight: 500, color: C.fg, align: 'center', alpha: deciding, ls: -1,
      });
    }
    if (tax > 0.001) {
      text(ctx, 'fast · cheap · smart', 620, 830, {
        size: 44, color: C.green, align: 'center', alpha: tax,
      });
      text(ctx, '4× tax', 1300, 830, {
        size: 56, weight: 500, color: C.red, align: 'center', alpha: tax,
      });
    }
  }
}

export const fiftyEight = {
  id: 'close-takeaway',
  title: 'The boilerplate',
  start: start(105),
  end: start(107),
  draw: sceneFiftyEight,
};

// ---------------------------------------------------------------- 59. final
const q59 = {
  solved: at('solved problem', 107),
  turns: at('turns out', 107),
  one: at('one small change', 107),
  merge: at('merge table', 107),
  fixes: at('fixes most of it', 107),
};

function sceneFiftyNine(ctx, t) {
  const solved = p(t, start(107) + 0.05, 0.5);
  const one = p(t, q59.one - 0.1, 0.55);
  const fixes = p(t, q59.fixes - 0.1, 0.5);

  text(ctx, 'solved?', W / 2, 220, {
    size: 60, weight: 500, color: C.muted, align: 'center',
    alpha: solved * (1 - one),
  });

  mergeCard(ctx, 560, 330, 800, 140, {
    left: 'T', right: 'H', result: 'TH', color: C.yellow,
    alpha: Math.max(one, solved * 0.25), size: 58, resultColor: C.yellow, contentDx: 218,
  });
  text(ctx, 'one small change', W / 2, 560, {
    size: 72, weight: 500, color: C.fg, align: 'center', alpha: one, ls: -1,
  });
  text(ctx, '−89% inequality', W / 2, 660, {
    size: 64, weight: 500, color: C.green, align: 'center', alpha: one, ls: -1,
  });
  citation(ctx, {
    alpha: 1,
    a1: p(t, 998.8, 0.6),
    a2: p(t, 1000.9, 0.5),
  });
}

export const fiftyNine = {
  id: 'close-final',
  title: 'One rule change',
  start: start(107),
  end: 1004.82,
  draw: sceneFiftyNine,
};

export default [
  fiftyThree, fiftyFour, fiftyFive, fiftySix, fiftySeven, fiftyEight, fiftyNine,
];
