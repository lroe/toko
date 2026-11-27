import {
  C, F, W, H, text, line, arrow, card, pill, icon, p, clamp, bracket, rr, lerp,
  measure, strokePath,
} from '../kit.js';
import {
  ghostCard, glyphByteCard, parallelTable, sentenceStack, coffeeCup,
  hybridBar, windowStrip, fallbackBars, shelf, scoreboard, SCRIPT,
} from '../motifs.js';
import { at, start } from '../data/timeline.js';

const F_DISPLAY = F.display;

// ---------------------------------------------------------------- 31. apples and oranges
const q31 = {
  tricky: at('tricky problem', 55),
  worst: at('which language is doing the worst', 56),
  bytes: at('count bytes', 56),
  a: at('an english letter', 57),
  chinese: at('chinese character', 57),
  hindi: at('hindi character', 57),
  sentence: at('chinese sentence', 57),
  same: at('same thing', 57),
  short: at('short english sentence', 57),
};

function sceneThirtyOne(ctx, t) {
  const mark = p(t, start(55) + 0.05, 0.5) * (1 - p(t, q31.bytes - 0.1, 0.35));
  const glyphs = p(t, q31.bytes - 0.1, 0.5);
  const a = p(t, q31.a - 0.1, 0.45);
  const zh = p(t, q31.chinese - 0.1, 0.45);
  const hi = p(t, q31.hindi - 0.1, 0.45);
  const sentences = p(t, q31.sentence - 0.1, 0.5);
  const same = p(t, q31.same - 0.1, 0.45);

  if (mark > 0.001) {
    text(ctx, '?', W / 2, 600, {
      size: 260, weight: 500, color: C.yellow, align: 'center', alpha: mark,
    });
    text(ctx, 'which language is worst?', W / 2, 730, {
      size: 52, color: C.muted, align: 'center', alpha: p(t, q31.worst - 0.1, 0.45),
    });
  }

  if (glyphs > 0.001) {
    // three writing systems, three byte costs
    ghostCard(ctx, 240, 250, 340, 360, { alpha: 0.14, r: 18 });
    ghostCard(ctx, 790, 250, 340, 360, { alpha: 0.14, r: 18 });
    ghostCard(ctx, 1340, 250, 340, 360, { alpha: 0.14, r: 18 });
    card(ctx, 240, 250, 340, 360, { fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 18, alpha: a });
    card(ctx, 790, 250, 340, 360, { fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 18, alpha: zh });
    card(ctx, 1340, 250, 340, 360, { fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 18, alpha: hi });
    glyphByteCard(ctx, 410, 390, {
      glyph: 'A', family: F_DISPLAY, bytes: 1, alpha: a, color: C.cyan, label: 'English',
    });
    glyphByteCard(ctx, 960, 390, {
      glyph: '好', family: SCRIPT.cjk, bytes: 3, alpha: zh, color: C.orange, label: 'Chinese',
    });
    glyphByteCard(ctx, 1510, 390, {
      glyph: 'अ', family: SCRIPT.deva, bytes: 3, alpha: hi, color: C.yellow, label: 'Hindi',
    });
    text(ctx, 'characters are not bytes', 960, 210, {
      size: 44, color: C.muted, align: 'center', alpha: glyphs,
    });
  }

  if (sentences > 0.001) {
    // two sentences; same meaning, very different raw length
    card(ctx, 260, 650, 520, 130, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.13)', r: 14, alpha: sentences,
      accent: C.cyan, accentW: 3,
    });
    card(ctx, 860, 650, 800, 130, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.13)', r: 14, alpha: sentences,
      accent: C.orange, accentW: 3,
    });
    text(ctx, 'English', 290, 694, { size: 40, color: C.cyan, alpha: sentences });
    text(ctx, 'Chinese', 890, 694, { size: 40, color: C.orange, alpha: sentences });
    for (let i = 0; i < 3; i++) {
      line(ctx, 290, 724 + i * 14, 700, 724 + i * 14, {
        color: 'rgba(248,248,242,0.30)', width: 2.4, alpha: sentences, rough: 0.2,
      });
    }
    for (let i = 0; i < 5; i++) {
      line(ctx, 890, 724 + i * 12, 1600, 724 + i * 12, {
        color: 'rgba(248,248,242,0.30)', width: 2.4, alpha: sentences, rough: 0.2,
      });
    }
    bracket(ctx, 260, 1660, 810, {
      color: C.yellow, width: 2, alpha: same, progress: same, tick: 14,
    });
    text(ctx, 'same meaning', W / 2, 870, {
      size: 48, color: C.yellow, align: 'center', alpha: same,
    });
  }
}

export const thirtyOne = {
  id: 'fair-apples',
  title: 'Apples and oranges',
  start: start(55),
  end: start(58),
  draw: sceneThirtyOne,
};

// ---------------------------------------------------------------- 32. parallel sentences
const q32 = {
  smart: at('did something smart', 58),
  thousand: at('thousand sentences', 58),
  translated: at('professionally translated', 58),
  identical: at('meaning is identical', 58),
  fair: at('compare fairly', 59),
  sentence: at('sentence number', 59),
  eight: at('eight tokens', 59),
  thirty: at('thirty two tokens', 59),
};

function sceneThirtyTwo(ctx, t) {
  const table = p(t, start(58) + 0.05, 0.6) * (1 - p(t, q32.eight - 0.1, 0.4));
  const label = p(t, q32.thousand - 0.1, 0.45);
  const translated = p(t, q32.translated - 0.1, 0.45);
  const same = p(t, q32.identical - 0.1, 0.45);
  const row = p(t, q32.sentence - 0.1, 0.45);
  const strips = p(t, q32.eight - 0.05, 0.6);

  if (table > 0.001) {
    parallelTable(ctx, {
      x: 300, y: 270, w: 1320, rows: 8, alpha: table, rowAlpha: table,
      highlight: 4, highlightAlpha: row,
    });
    text(ctx, '≈1,000 sentences', 300, 220, {
      size: 48, color: C.fg, alpha: label,
    });
    text(ctx, 'professionally translated', 300, 900, {
      size: 42, color: C.muted, alpha: translated,
    });
    if (same > 0.001) {
      pill(ctx, 960, 900, 'same meaning', {
        size: 42, color: C.yellow, bg: C.surface, padX: 20, padY: 10,
        align: 'center', alpha: same, stroke: 'rgba(241,250,140,0.35)',
      });
    }
  }

  if (strips > 0.001) {
    text(ctx, 'same sentence, translated', W / 2, 310, {
      size: 48, color: C.fg, align: 'center', alpha: strips,
    });
    text(ctx, 'English', 480, 390, { size: 44, color: C.cyan, alpha: strips });
    for (let i = 0; i < 8; i++) {
      ctx.save();
      ctx.globalAlpha *= strips;
      ctx.fillStyle = C.cyan;
      rr(ctx, 480 + i * 32, 414, 24, 52, 4);
      ctx.fill();
      ctx.restore();
    }
    text(ctx, 'Tamil', 480, 570, { size: 44, color: C.orange, alpha: strips });
    for (let i = 0; i < 32; i++) {
      ctx.save();
      ctx.globalAlpha *= strips;
      ctx.fillStyle = i >= 24 ? C.red : C.orange;
      rr(ctx, 480 + i * 32, 594, 24, 52, 4);
      ctx.fill();
      ctx.restore();
    }
    bracket(ctx, 480, 1480, 700, {
      color: 'rgba(248,248,242,0.3)', width: 2, alpha: strips, progress: strips, tick: 14,
    });
    text(ctx, 'same content · 4× tokens', 480, 790, {
      size: 56, color: C.fg, alpha: strips,
    });
  }
}

export const thirtyTwo = {
  id: 'fair-parallel',
  title: 'Sentence 42',
  start: start(58),
  end: start(60),
  draw: sceneThirtyTwo,
};

// ---------------------------------------------------------------- 33. 100 sentences
const q33 = {
  huge: at('huge translated dataset', 60),
  hundred: at('one hundred translated', 60),
  enough: at('enough', 60),
  benefit: at('most of the benefit', 60),
  afternoon: at('afternoon', 60),
};

function sceneThirtyThree(ctx, t) {
  const huge = p(t, start(60) + 0.05, 0.5);
  const small = p(t, q33.hundred - 0.1, 0.5);
  const enough = p(t, q33.enough - 0.1, 0.4);
  const benefit = p(t, q33.benefit - 0.1, 0.45);
  const afternoon = p(t, q33.afternoon - 0.1, 0.45);

  sentenceStack(ctx, 560, 640, { alpha: huge, count: 18, spread: 1, labelAlpha: 0 });
  text(ctx, '≈1,000 sentences', 560, 780, {
    size: 44, color: C.muted, align: 'center', alpha: huge,
  });

  if (small > 0.001) {
    sentenceStack(ctx, 1360, 640, { alpha: small, count: 6, spread: 1, labelAlpha: 0 });
    text(ctx, '100 sentences', 1360, 780, {
      size: 48, color: C.green, align: 'center', alpha: small,
    });
    arrow(ctx, 800, 650, 1120, 650, {
      color: C.green, width: 2.4, alpha: small, progress: small, head: 10,
    });
  }
  if (enough > 0.001) {
    icon(ctx, 'check', 1120, 580, 34, { color: C.green, progress: enough });
    text(ctx, 'enough', 1170, 612, { size: 44, color: C.green, alpha: enough });
  }
  if (benefit > 0.001) {
    text(ctx, 'most of the benefit', 960, 880, {
      size: 48, color: C.green, align: 'center', alpha: benefit,
    });
  }
  if (afternoon > 0.001) {
    coffeeCup(ctx, 1640, 660, 0.9, { alpha: afternoon, t });
    text(ctx, 'an afternoon', 1640, 850, {
      size: 44, color: C.yellow, align: 'center', alpha: afternoon,
    });
  }
}

export const thirtyThree = {
  id: 'fair-hundred',
  title: 'A hundred is enough',
  start: start(60),
  end: start(61),
  draw: sceneThirtyThree,
};

// ---------------------------------------------------------------- 34. three safety nets
const q34 = {
  three: at('three safety nets', 61),
};

const NETS = [
  { x: 240, n: '1' },
  { x: 740, n: '2' },
  { x: 1240, n: '3' },
];

function sceneThirtyFour(ctx, t) {
  const three = p(t, q34.three - 0.1, 0.6);
  const qmark = p(t, start(61) + 0.05, 0.5) * (1 - p(t, q34.three - 0.15, 0.3));
  if (qmark > 0.001) {
    text(ctx, '?', W / 2, 620, {
      size: 240, weight: 500, color: C.yellow, align: 'center', alpha: qmark,
    });
  }
  text(ctx, 'three safety nets', W / 2, 260, {
    size: 84, weight: 500, color: C.fg, align: 'center', alpha: three, ls: -1,
  });
  NETS.forEach((net, i) => {
    const q = clamp(three * 1.8 - i * 0.1);
    ghostCard(ctx, net.x, 400, 440, 300, { alpha: 0.15, r: 20 });
    card(ctx, net.x, 400, 440, 300, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 20, alpha: q,
      accent: [C.cyan, C.yellow, C.green][i], accentW: 4,
    });
    bigNumber(ctx, net.x + 220, 565, net.n, q, [C.cyan, C.yellow, C.green][i]);
  });
}

function bigNumber(ctx, x, y, n, a, color) {
  text(ctx, n, x, y, {
    size: 120, weight: 500, color, align: 'center', alpha: a, ls: -2,
  });
}

export const thirtyFour = {
  id: 'fair-three-nets',
  title: 'Three safety nets',
  start: start(61),
  end: start(62),
  draw: sceneThirtyFour,
};

// ---------------------------------------------------------------- 35. the hybrid
const q35 = {
  one: at('safety net number one', 62),
  hybrid: at('hybrid approach', 62),
  company: at('company', 63),
  eighty: at('eighty percent', 63),
  english: at('speak english', 63),
  thousand: at('first thousand', 63),
  yoruba: at('helping yoruba', 63),
  basic: at('basic english', 63),
  the: at('like the', 63),
  ing: at('and ing', 63),
};

function sceneThirtyFive(ctx, t) {
  const one = p(t, q35.one - 0.1, 0.45);
  const hybrid = p(t, q35.hybrid - 0.1, 0.5);
  const company = p(t, q35.company - 0.1, 0.5);
  const eighty = p(t, q35.eighty - 0.1, 0.6);
  const thousand = p(t, q35.thousand - 0.1, 0.5);
  const yoruba = p(t, q35.yoruba - 0.1, 0.45);
  const basic = p(t, q35.basic - 0.1, 0.45);

  text(ctx, 'safety net 1', 300, 260, {
    size: 44, color: C.muted, alpha: one,
  });
  text(ctx, 'the hybrid', 300, 330, {
    size: 72, weight: 500, color: C.fg, alpha: hybrid, ls: -1,
  });

  // 80% English users (the narration's example)
  if (company > 0.001) {
    const cx = 540;
    const cy = 580;
    const r = 170;
    ctx.save();
    ctx.globalAlpha *= company;
    ctx.lineWidth = 34;
    ctx.strokeStyle = 'rgba(248,248,242,0.10)';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = C.cyan;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.8 * eighty);
    ctx.stroke();
    ctx.restore();
    text(ctx, `80%`, cx, cy + 24, {
      size: 96, weight: 500, color: C.fg, align: 'center', alpha: company * eighty, ls: -2,
    });
    text(ctx, 'English users', cx, cy + r + 60, {
      size: 44, color: C.cyan, align: 'center', alpha: company * eighty,
    });
    text(ctx, 'example', cx, cy + r + 110, {
      size: 40, color: C.muted, align: 'center', alpha: company * 0.8,
    });
  }

  // the first thousand merges
  if (thousand > 0.001) {
    text(ctx, 'first 1,000 merges', 1030, 430, {
      size: 44, color: C.muted, alpha: thousand,
    });
    for (let i = 0; i < 8; i++) {
      const q = p(t, q35.thousand - 0.05 + i * 0.05, 0.35);
      ctx.save();
      ctx.globalAlpha *= q;
      ctx.fillStyle = i < 6 ? C.cyan : C.orange;
      rr(ctx, 1030 + i * 74, 470, 62, 44, 6);
      ctx.fill();
      ctx.restore();
    }
    pill(ctx, 1080, 610, 'the', {
      size: 40, color: C.bg, bg: C.cyan, padX: 16, padY: 8, alpha: basic,
    });
    pill(ctx, 1200, 610, 'ing', {
      size: 40, color: C.bg, bg: C.cyan, padX: 16, padY: 8, alpha: basic,
    });
    text(ctx, 'English basics', 1030, 690, {
      size: 40, color: C.cyan, alpha: basic,
    });
    text(ctx, 'Yoruba', 1030, 790, {
      size: 44, color: C.orange, alpha: yoruba,
    });
  }
}

export const thirtyFive = {
  id: 'fair-hybrid-intro',
  title: 'The hybrid',
  start: start(62),
  end: start(64),
  draw: sceneThirtyFive,
};

// ---------------------------------------------------------------- 36. hybrid timeline + DJ
const q36 = {
  fair: at('totally fair', 64),
  firstHalf: at('first half', 64),
  global: at('high value global', 64),
  flip: at('flip over', 64),
  secondHalf: at('second half', 64),
  dj: at('dj set', 65),
  hits: at('hits everyone loves', 65),
  deep: at('deep cuts', 65),
  tracks: at('smaller fanbases', 65),
};

function sceneThirtySix(ctx, t) {
  const fair = p(t, q36.fair - 0.1, 0.45);
  const first = p(t, start(64) + 0.05, 0.6);
  const global = p(t, q36.global - 0.1, 0.45);
  const flip = p(t, q36.flip - 0.1, 0.45);
  const second = p(t, q36.secondHalf - 0.1, 0.45);
  const dj = p(t, q36.dj - 0.1, 0.45);
  const hits = p(t, q36.hits - 0.1, 0.45);
  const deep = p(t, q36.deep - 0.1, 0.45);

  text(ctx, 'safety net 1 · hybrid', 300, 260, {
    size: 48, weight: 500, color: C.fg, alpha: fair,
  });
  text(ctx, 'first half global, second half fair', W / 2, 340, {
    size: 60, weight: 500, color: C.fg, align: 'center', alpha: second, ls: -1,
  });

  hybridBar(ctx, 300, 470, 1320, {
    alpha: first, split: 0.5, knobAlpha: flip, labelAlpha: first,
  });

  if (global > 0.001) {
    text(ctx, 'global hits', 520, 660, {
      size: 44, color: C.muted, alpha: global,
    });
  }
  if (second > 0.001) {
    text(ctx, 'the struggling languages', 1360, 660, {
      size: 44, color: C.green, align: 'right', alpha: second,
    });
  }
  if (dj > 0.001) {
    text(ctx, 'a DJ set', W / 2, 780, {
      size: 48, color: C.yellow, align: 'center', alpha: dj,
    });
    text(ctx, 'hits', 540, 850, {
      size: 44, color: C.cyan, align: 'center', alpha: hits,
    });
    text(ctx, 'deep cuts', 1380, 850, {
      size: 44, color: C.green, align: 'center', alpha: deep,
    });
  }
}

export const thirtySix = {
  id: 'fair-hybrid-dj',
  title: 'Half and half',
  start: start(64),
  end: start(66),
  draw: sceneThirtySix,
};

// ---------------------------------------------------------------- 37. timeout intro
const q37 = {
  two: at('safety net number two', 66),
  timeout: at('timeout rule', 66),
  bug: at('funny bug', 67),
  testing: at('early testing', 67),
};

function sceneThirtySeven(ctx, t) {
  const two = p(t, q37.two - 0.1, 0.45);
  const timeout = p(t, q37.timeout - 0.1, 0.5);
  const bug = p(t, q37.bug - 0.1, 0.5);
  const testing = p(t, q37.testing - 0.1, 0.4);

  text(ctx, 'safety net 2', 300, 260, { size: 44, color: C.muted, alpha: two });
  text(ctx, 'the timeout rule', 300, 330, {
    size: 72, weight: 500, color: C.fg, alpha: timeout, ls: -1,
  });

  ghostCard(ctx, 460, 440, 1000, 360, { alpha: 0.15, r: 20 });
  card(ctx, 460, 440, 1000, 360, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.15)', r: 20, alpha: timeout,
  });

  // a small flat bug
  if (bug > 0.001) {
    const bx = 780;
    const by = 620;
    ctx.save();
    ctx.globalAlpha *= bug;
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    // body
    ctx.beginPath();
    ctx.ellipse(bx, by, 34, 54, 0, 0, Math.PI * 2);
    ctx.stroke();
    // head
    ctx.beginPath();
    ctx.arc(bx, by - 64, 22, 0, Math.PI * 2);
    ctx.stroke();
    // legs
    for (let i = -1; i <= 1; i++) {
      line(ctx, bx - 22, by + i * 22, bx - 74, by + i * 22 - 20, { color: C.orange, width: 3, alpha: bug, rough: 0.3 });
      line(ctx, bx + 22, by + i * 22, bx + 74, by + i * 22 - 20, { color: C.orange, width: 3, alpha: bug, rough: 0.3 });
    }
    // antennae
    line(ctx, bx - 10, by - 82, bx - 30, by - 112, { color: C.orange, width: 2.4, alpha: bug, rough: 0.2 });
    line(ctx, bx + 10, by - 82, bx + 30, by - 112, { color: C.orange, width: 2.4, alpha: bug, rough: 0.2 });
    ctx.restore();
    text(ctx, 'bug', bx, 740, { size: 44, color: C.orange, align: 'center', alpha: bug });
  }

  if (timeout > 0.001) {
    icon(ctx, 'clock', 1200, 540, 90, { color: C.yellow, alpha: timeout });
    text(ctx, 'timeout', 1245, 690, {
      size: 48, color: C.yellow, alpha: timeout,
    });
    arrow(ctx, 900, 620, 1080, 620, {
      color: C.muted, width: 2.4, alpha: timeout, progress: timeout, head: 11,
    });
  }
  if (testing > 0.001) {
    text(ctx, 'early testing', 960, 850, {
      size: 44, color: C.muted, align: 'center', alpha: testing,
    });
  }
}

export const thirtySeven = {
  id: 'fair-timeout-intro',
  title: 'The timeout rule',
  start: start(66),
  end: start(68),
  draw: sceneThirtySeven,
};

// ---------------------------------------------------------------- 38. pre-tokenization wall
const q38 = {
  step: at('there is a step', 68),
  pretok: at('pretokenization', 68),
  splits: at('splits text at spaces', 68),
  wall: at('hit a wall', 68),
  boundaries: at('word boundaries', 68),
  further: at('no further merges', 68),
  compact: at('as compact', 68),
  worst: at('worst compression', 69),
  keeps: at('keeps picking it', 69),
  over: at('over and over', 69),
  starve: at('starving for attention', 69),
};

const ROWS_38 = [
  { name: 'English', frac: 0.24 },
  { name: 'Yoruba', frac: 0.68 },
  { name: 'Bengali', frac: 0.76 },
  { name: 'Tamil', frac: 0.94 },
];

function sceneThirtyEight(ctx, t) {
  const pretok = p(t, q38.pretok - 0.1, 0.55);
  const splits = p(t, start(68) + 0.05, 0.5);
  const wall = p(t, q38.wall - 0.1, 0.5);
  const further = p(t, q38.further - 0.1, 0.45);
  const compact = p(t, q38.compact - 0.1, 0.45);
  const board = p(t, q38.worst - 0.1, 0.55);
  const keeps = p(t, q38.keeps - 0.1, 0.45);
  const over = p(t, q38.over - 0.1, 0.4);
  const starve = p(t, q38.starve - 0.1, 0.45);
  const stripAway = 1 - p(t, q38.worst - 0.2, 0.4);

  if (stripAway > 0.001) {
    text(ctx, 'pre-tokenization', 300, 220, {
      size: 48, weight: 500, color: C.fg, alpha: pretok * stripAway,
    });
    const words = ['the', 'quick', 'brown', 'fox', 'jumps', 'over'];
    words.forEach((w, i) => {
      const q = clamp(splits * 1.8 - i * 0.06) * stripAway;
      card(ctx, 300 + i * 160, 280, 140, 64, {
        fill: C.surface, stroke: 'rgba(248,248,242,0.12)', r: 8, alpha: q,
      });
      text(ctx, w, 300 + i * 160 + 70, 322, {
        size: 40, color: C.fg, align: 'center', alpha: q,
      });
      if (i < words.length - 1) {
        text(ctx, '·', 300 + i * 160 + 150, 318, {
          size: 40, color: C.muted, align: 'center', alpha: q,
        });
      }
    });
    text(ctx, 'splits at spaces', 300, 390, {
      size: 40, color: C.muted, alpha: splits * stripAway,
    });

    // the wall
    if (wall > 0.001) {
      line(ctx, 1320, 230, 1320, 410, {
        color: C.red, width: 8, alpha: wall, rough: 0.4,
      });
      text(ctx, 'word boundary', 1350, 330, {
        size: 42, color: C.red, alpha: wall,
      });
      card(ctx, 1320, 280, 320, 100, {
        fill: C.surface, stroke: 'rgba(255,184,108,0.35)', r: 10, alpha: wall,
      });
      text(ctx, 'Tamil', 1354, 340, { size: 44, color: C.orange, alpha: wall });
      text(ctx, 'no more merges', 1320, 430, {
        size: 44, color: C.red, alpha: further,
      });
    }
    if (compact > 0.001) {
      pill(ctx, 1430, 470, 'compact', {
        size: 40, color: C.muted, bg: C.surface, padX: 18, padY: 8,
        align: 'center', alpha: compact, stroke: 'rgba(248,248,242,0.2)',
      });
    }
  }

  if (board > 0.001) {
    text(ctx, 'the scoreboard', 300, 310, {
      size: 44, color: C.muted, alpha: board,
    });
    scoreboard(ctx, 300, 340, 980, ROWS_38.map((r) => ({
      name: r.name, frac: r.frac, a: board * (r.name === 'Tamil' ? 1 : 1 - starve * 0.55),
    })), {
      rowH: 64, labelW: 250, barW: 620,
      focus: 'Tamil', focusAt: keeps,
      title: '', titleAlpha: 0,
    });
    if (keeps > 0.001) {
      pill(ctx, 300, 630, 'worst · picked again', {
        size: 42, color: C.orange, bg: C.surface, padX: 20, padY: 10,
        align: 'left', alpha: keeps, stroke: 'rgba(255,184,108,0.4)',
      });
    }
    if (over > 0.001) {
      text(ctx, 'over and over', 300, 700, {
        size: 44, color: C.yellow, alpha: over,
      });
    }
    if (starve > 0.001) {
      text(ctx, 'starving', 1260, 630, {
        size: 44, color: C.red, align: 'right', alpha: starve,
      });
    }
  }
}

export const thirtyEight = {
  id: 'fair-timeout-bug',
  title: 'Stuck at the wall',
  start: start(68),
  end: start(70),
  draw: sceneThirtyEight,
};

// ---------------------------------------------------------------- 39. timeout fix
const q39 = {
  fix: at('the fix is a simple timeout', 70),
  last: at('last one hundred merges', 70),
  fifteenth: at('one fifteenth', 70),
  hogs: at('hogs too many', 70),
  sits: at('sits out', 70),
  else: at('someone else', 70),
  fifty: at('fifty', 71),
  barely: at('barely matters', 71),
  works: at('it just works', 71),
  fiddle: at('fiddle with it', 71),
};

function sceneThirtyNine(ctx, t) {
  const fix = p(t, q39.fix - 0.1, 0.5);
  const last = p(t, q39.last - 0.1, 0.5);
  const fifteenth = p(t, q39.fifteenth - 0.1, 0.5);
  const hogs = p(t, q39.hogs - 0.1, 0.45);
  const sits = p(t, q39.sits - 0.1, 0.45);
  const other = p(t, q39.else - 0.1, 0.45);
  const fifty = p(t, q39.fifty - 0.1, 0.45);
  const barely = p(t, q39.barely - 0.1, 0.45);

  text(ctx, 'safety net 2 · timeout', 300, 260, {
    size: 48, weight: 500, color: C.fg, alpha: fix,
  });
  text(ctx, 'no one gets more than 1/15 of the window', W / 2, 340, {
    size: 56, weight: 500, color: C.fg, align: 'center', alpha: fifteenth, ls: -1,
  });

  windowStrip(ctx, 400, 440, 15, {
    alpha: p(t, q39.fix - 0.1, 0.5), gap: 8, cw: 54, ch: 74,
    tamilSlots: Math.round(6 * hogs),
    capIndex: 6,
    capAlpha: fifteenth,
    otherAlpha: other,
    labelAlpha: last,
  });
  text(ctx, 'Tamil', 400, 580, { size: 40, color: C.orange, alpha: hogs });
  if (sits > 0.001) {
    pill(ctx, 820, 700, 'sits out', {
      size: 44, color: C.yellow, bg: C.surface, padX: 20, padY: 10,
      align: 'center', alpha: sits, stroke: 'rgba(241,250,140,0.35)',
    });
  }

  if (fifty > 0.001) {
    line(ctx, 400, 800, 1330, 800, {
      color: 'rgba(248,248,242,0.22)', width: 2, alpha: fifty, rough: 0.2,
    });
    text(ctx, '50', 400, 850, { size: 40, color: C.muted, align: 'center', alpha: fifty });
    text(ctx, '100', 865, 850, { size: 40, color: C.fg, align: 'center', alpha: fifty });
    text(ctx, '200', 1330, 850, { size: 40, color: C.muted, align: 'center', alpha: fifty });
    line(ctx, 865, 790, 865, 820, {
      color: C.green, width: 2.4, alpha: fifty, rough: 0.2,
    });
    text(ctx, 'barely matters', 960, 930, {
      size: 48, color: C.green, align: 'center', alpha: barely,
    });
  }
}

export const thirtyNine = {
  id: 'fair-timeout-fix',
  title: 'One fifteenth',
  start: start(70),
  end: start(72),
  draw: sceneThirtyNine,
};

// ---------------------------------------------------------------- 40. no translations
const q40 = {
  three: at('safety net number three', 72),
  noTrans: at('no translations available', 72),
  what: at('what if you are training', 73),
  python: at('python code', 73),
  math: at('or math', 73),
  mix: at('a mix of languages', 73),
  parallel: at('parallel translation dataset', 73),
};

function sceneForty(ctx, t) {
  const three = p(t, q40.three - 0.1, 0.45);
  const noTrans = p(t, q40.noTrans - 0.1, 0.5);
  const what = p(t, q40.what - 0.1, 0.5);
  const python = p(t, q40.python - 0.1, 0.45);
  const math = p(t, q40.math - 0.1, 0.45);
  const mix = p(t, q40.mix - 0.1, 0.45);
  const parallel = p(t, q40.parallel - 0.1, 0.45);

  text(ctx, 'safety net 3', 300, 260, { size: 44, color: C.muted, alpha: three });
  text(ctx, 'no translations available', 300, 330, {
    size: 72, weight: 500, color: C.fg, alpha: noTrans, ls: -1,
  });

  ghostCard(ctx, 360, 440, 1200, 420, { alpha: 0.14, r: 20 });
  card(ctx, 360, 440, 1200, 420, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 20, alpha: noTrans,
  });
  // three empty data cards before their names
  if (what > 0.001) {
    for (const x of [420, 800, 1180]) {
      ghostCard(ctx, x, 500, 300, 220, { alpha: 0.18 * what, r: 14 });
    }
  }

  const data = [
    { x: 420, label: 'code', color: C.cyan, a: python, body: 'print("hi")', fam: SCRIPT.mono },
    { x: 800, label: 'math', color: C.yellow, a: math, body: 'a + b = c', fam: F_DISPLAY },
    { x: 1180, label: 'mixed', color: C.orange, a: mix, body: 'A 好 م', fam: F_DISPLAY },
  ];
  data.forEach((d) => {
    card(ctx, d.x, 500, 300, 220, {
      fill: C.well, stroke: 'rgba(248,248,242,0.12)', r: 14, alpha: d.a,
      accent: d.color, accentW: 3,
    });
    text(ctx, d.label, d.x + 24, 550, { size: 40, color: d.color, alpha: d.a });
    text(ctx, d.body, d.x + 24, 650, {
      size: 42, family: d.fam, color: C.fg, alpha: d.a,
    });
  });

  // the missing parallel dataset
  if (parallel > 0.001) {
    pill(ctx, 960, 800, 'parallel dataset', {
      size: 44, color: C.muted, bg: C.surface, padX: 22, padY: 12,
      align: 'center', alpha: parallel, stroke: 'rgba(248,248,242,0.2)',
    });
    line(ctx, 820, 775, 940, 825, { color: C.red, width: 5, alpha: parallel, rough: 0.4 });
    line(ctx, 940, 775, 820, 825, { color: C.red, width: 5, alpha: parallel, rough: 0.4 });
  }
}

export const forty = {
  id: 'fair-no-translations',
  title: 'No translations',
  start: start(72),
  end: start(74),
  draw: sceneForty,
};

// ---------------------------------------------------------------- 41. the fallback
const q41 = {
  fallback: at('built a fallback', 74),
  targets: at('sets target goals', 74),
  english: at('i want english', 74),
  chinese: at('and chinese', 74),
  furthest: at('furthest below', 74),
  sharp: at('not as sharp', 75),
  forty: at('forty percent', 75),
  eightyNine: at('eighty nine', 75),
  backup: at('solid backup', 75),
};

function sceneFortyOne(ctx, t) {
  const fallback = p(t, start(74) + 0.05, 0.5);
  const targets = p(t, q41.targets - 0.1, 0.5);
  const english = p(t, q41.english - 0.1, 0.4);
  const chinese = p(t, q41.chinese - 0.1, 0.4);
  const furthest = p(t, q41.furthest - 0.1, 0.45);
  const sharp = p(t, q41.sharp - 0.1, 0.45) * (1 - p(t, q41.forty - 0.1, 0.3));
  const bars = p(t, q41.forty - 0.1, 0.5);
  const backup = p(t, q41.backup - 0.1, 0.45);
  const cfgAway = 1 - p(t, q41.forty - 0.1, 0.4);

  text(ctx, 'safety net 3 · fallback', 300, 260, {
    size: 48, weight: 500, color: C.fg, alpha: fallback,
  });
  if (targets < 0.5 && fallback > 0.001) {
    text(ctx, '?', W / 2, 600, {
      size: 160, weight: 500, color: C.yellow, align: 'center',
      alpha: fallback * (1 - targets * 2),
    });
  }

  if (cfgAway > 0.001) {
    card(ctx, 360, 360, 1200, 400, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.15)', r: 20, alpha: fallback * cfgAway,
    });
    text(ctx, 'target goals', 400, 430, {
      size: 48, color: C.fg, alpha: targets * cfgAway,
    });
    text(ctx, 'relative', 400, 470, {
      size: 40, color: C.muted, alpha: targets * cfgAway,
    });
    // English row
    text(ctx, 'English', 400, 560, { size: 44, color: C.cyan, alpha: english * cfgAway });
    card(ctx, 620, 530, 800, 42, { fill: 'rgba(248,248,242,0.08)', stroke: null, r: 8, alpha: cfgAway * english });
    card(ctx, 620, 530, 520, 42, { fill: C.cyan, stroke: null, r: 8, alpha: cfgAway * english * 0.8 });
    line(ctx, 1100, 510, 1100, 590, { color: C.fg, width: 2, alpha: cfgAway * english, rough: 0.2, dash: [5, 6] });
    // Chinese row
    text(ctx, 'Chinese', 400, 690, { size: 44, color: C.orange, alpha: chinese * cfgAway });
    card(ctx, 620, 660, 800, 42, { fill: 'rgba(248,248,242,0.08)', stroke: null, r: 8, alpha: cfgAway * chinese });
    card(ctx, 620, 660, 360, 42, { fill: C.orange, stroke: null, r: 8, alpha: cfgAway * chinese * 0.8 });
    line(ctx, 1120, 640, 1120, 720, { color: C.fg, width: 2, alpha: cfgAway * chinese, rough: 0.2, dash: [5, 6] });
    if (furthest > 0.001) {
      pill(ctx, 1130, 730, 'furthest below', {
        size: 40, color: C.orange, bg: C.surface, padX: 18, padY: 8,
        align: 'left', alpha: furthest * cfgAway, stroke: 'rgba(255,184,108,0.4)',
      });
    }
  }

  if (bars > 0.001) {
    text(ctx, 'safety net 3 · fallback', 300, 260, {
      size: 48, weight: 500, color: C.fg, alpha: fallback * bars,
    });
    fallbackBars(ctx, 440, 430, 900, {
      alpha: bars,
      a89: p(t, q41.forty - 0.1, 0.5),
      a40: p(t, q41.forty - 0.1, 0.5),
    });
    if (backup > 0.001) {
      text(ctx, 'a solid backup', 960, 830, {
        size: 48, color: C.green, align: 'center', alpha: backup,
      });
    }
  }
}

export const fortyOne = {
  id: 'fair-fallback',
  title: 'The fallback',
  start: start(74),
  end: start(76),
  draw: sceneFortyOne,
};

export default [
  thirtyOne, thirtyTwo, thirtyThree, thirtyFour, thirtyFive, thirtySix,
  thirtySeven, thirtyEight, thirtyNine, forty, fortyOne,
];
