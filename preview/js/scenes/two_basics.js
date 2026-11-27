import {
  C, F, W, H, text, line, arrow, card, pill, icon, p, clamp, enter, bracket,
  underline, measure, easeInOut, lerp, rr,
} from '../kit.js';
import {
  tokenizerUnit, ghostCard, codeLine, mergeCard, mergeStack, byteGrid,
  tokenBlock, SCRIPT,
} from '../motifs.js';
import { at, start } from '../data/timeline.js';

const F_DISPLAY = F.display;

// ---------------------------------------------------------------- 4. the tokenizer step
const q4 = {
  tokenizer: at('why the tokenizer', 8),
  unfair: at('hidden unfairness', 8),
  simple: at('simple change', 8),
  fair: at('completely fair', 8),
  slow: at("doesn't slow", 8),
  quality: at('hurt model quality', 8),
  arch: at('model architecture', 8),
  shipped: at('multilingual app', 9),
  fromPre: at('from pretrained', 9),
  step: at('step one', 9),
};

function sceneFour(ctx, t) {
  const unit = p(t, start(8) + 0.05, 0.6);
  const crack = p(t, q4.unfair - 0.1, 0.45);
  const patch = p(t, q4.simple - 0.12, 0.5);
  const fair = p(t, q4.fair - 0.12, 0.5);
  const c1 = p(t, q4.slow - 0.1, 0.45);
  const c2 = p(t, q4.quality - 0.1, 0.45);
  const c3 = p(t, q4.arch - 0.1, 0.45);
  const away = p(t, q4.fromPre - 0.5, 0.5);
  const code = p(t, q4.fromPre - 0.08, 0.55);
  const step = p(t, q4.step - 0.12, 0.5);

  // base geometry
  ghostCard(ctx, 680, 210, 560, 340, { alpha: 0.20 * (1 - unit * 0.75), r: 20 });
  for (const x of [440, 800, 1160]) {
    ctx.save();
    ctx.globalAlpha *= 0.16;
    ctx.strokeStyle = 'rgba(248,248,242,0.4)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([6, 7]);
    ctx.beginPath();
    ctx.arc(x, 698, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  const unitA = unit * (1 - away * 0.8);
  if (unitA > 0.001) {
    tokenizerUnit(ctx, 680, 210, 560, 340, {
      alpha: unitA,
      labelAlpha: unitA,
      accent: fair > 0.5 ? C.green : patch > 0.01 ? C.yellow : C.cyan,
      crack: crack * (1 - patch),
      patch,
    });
  }

  // one state label, not three stacked labels
  let stateLabel = 'trained unfair';
  let stateColor = C.red;
  let stateA = p(t, q4.unfair - 0.05, 0.45);
  if (t >= q4.simple - 0.08) {
    stateLabel = 'one rule';
    stateColor = C.yellow;
    stateA = p(t, q4.simple - 0.08, 0.4);
  }
  if (t >= q4.fair - 0.08) {
    stateLabel = 'fair';
    stateColor = C.green;
    stateA = p(t, q4.fair - 0.08, 0.4);
  }
  text(ctx, stateLabel, W / 2, 608, {
    size: 54, weight: 500, color: stateColor, align: 'center', alpha: stateA * (1 - away),
  });

  // the three guarantees
  const checks = [
    { x: 440, label: 'speed', a: c1 },
    { x: 800, label: 'quality', a: c2 },
    { x: 1160, label: 'architecture', a: c3 },
  ];
  for (const c of checks) {
    if (c.a <= 0.001) continue;
    icon(ctx, 'check', c.x, 680, 38, { color: C.green, progress: c.a });
    text(ctx, c.label, c.x + 54, 718, {
      size: 44, weight: 500, color: C.fg, alpha: c.a * (1 - away),
    });
  }

  // the one line of code everyone skips
  if (code > 0.001) {
    codeLine(ctx, { alpha: code, highlight: step, y: 820 });
  }
  if (step > 0.001) {
    // a quiet bracket back to the tokenizer above, clear of the checks
    line(ctx, 700, 820, 700, 556, {
      color: 'rgba(241,250,140,0.35)', width: 1.8, alpha: step * 0.8, rough: 0.2,
    });
  }
}

export const four = {
  id: 'basics-tokenizer-step',
  title: 'Step one',
  start: start(8),
  end: start(10),
  draw: sceneFour,
};

// ---------------------------------------------------------------- 5. text to tokens
const q5 = {
  textIn: at('pass text in', 10),
  tokenizer: at('tokenizer splits', 10),
  chunks: at('into chunks', 10),
  fixed: at('fixed vocabulary', 10),
  maps: at('maps those chunks', 10),
  ids: at('to i d s', 10),
  feeds: at('feeds them', 10),
  model: at('to the model', 10),
};

function sceneFive(ctx, t) {
  const textIn = p(t, start(10) + 0.05, 0.5);
  const tok = p(t, q5.tokenizer - 0.08, 0.5);
  const chunks = p(t, q5.chunks - 0.08, 0.5);
  const fixed = p(t, q5.fixed - 0.1, 0.5);
  const ids = p(t, q5.ids - 0.1, 0.5);
  const feeds = p(t, q5.feeds - 0.08, 0.5);
  const model = p(t, q5.model - 0.1, 0.5);

  // four base slots
  const slots = [
    [220, 400, 290, 200],
    [580, 400, 290, 200],
    [940, 400, 380, 200],
    [1390, 400, 300, 200],
  ];
  for (const [x, y, w, h] of slots) {
    ghostCard(ctx, x, y, w, h, { alpha: 0.18, r: 18 });
  }
  // tracks
  for (const [x1, x2] of [[510, 580], [870, 940], [1320, 1390]]) {
    arrow(ctx, x1, 500, x2 - 2, 500, {
      color: C.muted, width: 2.4, alpha: 0.60, progress: 1, head: 10,
    });
  }

  // text
  if (textIn > 0.001) {
    card(ctx, 220, 400, 290, 200, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 18, alpha: textIn,
      accent: C.cyan, accentW: 3,
    });
    text(ctx, 'text', 248, 456, { size: 48, weight: 500, color: C.cyan, alpha: textIn });
    text(ctx, 'Hello.', 248, 540, { size: 52, weight: 400, color: C.fg, alpha: textIn });
  }

  // tokenizer
  if (tok > 0.001) {
    card(ctx, 580, 400, 290, 200, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.16)', r: 18, alpha: tok,
      accent: C.purple, accentW: 3,
    });
    text(ctx, 'tokenizer', 606, 452, { size: 44, weight: 500, color: C.purple, alpha: tok });
    card(ctx, 606, 476, 238, 28, { fill: C.bg, stroke: 'rgba(248,248,242,0.22)', r: 6, alpha: tok });
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.globalAlpha *= tok * 0.85;
      ctx.fillStyle = i === 1 ? C.purple : C.current;
      rr(ctx, 706 + i * 38, 520, 26, 30, 4);
      ctx.fill();
      ctx.restore();
    }
    text(ctx, 'vocabulary', 606, 588, {
      size: 40, color: C.muted, alpha: fixed,
    });
    if (fixed > 0.001) {
      line(ctx, 724, 562, 724, 590, {
        color: 'rgba(248,248,242,0.22)', width: 1.6, alpha: fixed, rough: 0.2,
      });
    }
  }

  // chunks + IDs
  if (chunks > 0.001 || ids > 0.001) {
    card(ctx, 940, 400, 380, 200, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 18, alpha: Math.max(chunks, ids),
      accent: C.cyan, accentW: 3,
    });
    text(ctx, 'tokens', 968, 452, { size: 44, weight: 500, color: C.cyan, alpha: chunks });
    const cols = [C.cyan, C.purple, C.yellow, C.orange];
    for (let i = 0; i < 4; i++) {
      const q = p(t, q5.chunks - 0.05 + i * 0.06, 0.4);
      ctx.save();
      ctx.globalAlpha *= q;
      ctx.fillStyle = cols[i];
      rr(ctx, 982 + i * 80, 486, 58, 46, 6);
      ctx.fill();
      ctx.restore();
    }
    // ids: a row of narrow bars under the chips
    if (ids > 0.001) {
      text(ctx, 'IDs', 968, 584, { size: 40, color: C.muted, alpha: ids });
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.globalAlpha *= ids * 0.65;
        ctx.fillStyle = C.muted;
        rr(ctx, 1046 + i * 60, 568, 38, 12, 3);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // model
  if (model > 0.001) {
    card(ctx, 1390, 400, 300, 200, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 18, alpha: model,
      accent: C.green, accentW: 3,
    });
    text(ctx, 'LLM', 1418, 458, { size: 52, weight: 500, color: C.green, alpha: model, ls: 2 });
    icon(ctx, 'chip', 1490, 506, 72, { color: C.fg, accent: C.green, alpha: model });
  }

  // feed arrow
  if (feeds > 0.001) {
    arrow(ctx, 1320, 500, 1388, 500, {
      color: C.green, width: 2.6, alpha: feeds, progress: feeds, head: 11,
    });
  }
}

export const five = {
  id: 'basics-pipeline',
  title: 'Text in, tokens out',
  start: start(10),
  end: start(11),
  draw: sceneFive,
};

// ---------------------------------------------------------------- 6. BPE and bytes
const q6 = {
  vocabulary: at('that vocabulary', 11),
  models: at('gpt', 12),
  bpe: at('relies on byte', 12),
  bytes: at('raw bytes', 12),
  count: at('two hundred fifty six', 12),
  english: at('english chinese arabic', 12),
  every: at('every character', 12),
  sequence: at('sequence of those bytes', 12),
  unknown: at('unknown token', 12),
};

function sceneSix(ctx, t) {
  const vocab = p(t, q6.vocabulary - 0.1, 0.5);
  const models = p(t, q6.models - 0.15, 0.5);
  const bpe = p(t, q6.bpe - 0.12, 0.55);
  const bytes = p(t, q6.bytes - 0.1, 0.5);
  const count = p(t, q6.count - 0.1, 0.5);
  const glyphs = p(t, q6.every - 0.1, 0.6);
  const seq = p(t, q6.sequence - 0.1, 0.5);
  const unknown = p(t, q6.unknown - 0.1, 0.5);

  // 16 x 16 vocabulary grid
  ghostCard(ctx, 220, 300, 420, 420, { alpha: 0.18, r: 8 });
  byteGrid(ctx, 220, 300, 420, {
    alpha: 0.16 + bytes * 0.42,
    cells: 16, gap: 5, color: C.muted, focusColor: C.yellow,
    highlight: bytes > 0.5 ? [[3, 3], [9, 4], [12, 10], [5, 12]] : [],
  });
  // a few vocabulary cells
  if (vocab > 0.001) {
    const cells = [[3, 3], [4, 3], [5, 3], [3, 4], [8, 7], [9, 7], [10, 7], [12, 10], [4, 12], [5, 12], [11, 4], [7, 9]];
    cells.forEach(([i, j], k) => {
      const q = clamp(vocab * 2 - k * 0.07) * (1 - bytes);
      ctx.save();
      ctx.globalAlpha *= q * 0.9;
      ctx.fillStyle = C.cyan;
      rr(ctx, 220 + i * 26.5, 300 + j * 26.5, 22.5, 22.5, 2.5);
      ctx.fill();
      ctx.restore();
    });
  }
  text(ctx, 'vocabulary', 220, 270, {
    size: 48, weight: 500, color: C.fg, alpha: vocab * (1 - bytes),
  });
  text(ctx, '256 byte values', 220, 796, {
    size: 48, weight: 500, color: C.fg, alpha: count,
  });

  // models
  const chips = ['GPT', 'LLaMA', 'Gemma'];
  chips.forEach((name, i) => {
    const q = clamp(models * 1.7 - i * 0.1);
    card(ctx, 760 + i * 200, 236, 176, 70, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.13)', r: 12, alpha: q,
    });
    text(ctx, name, 760 + i * 200 + 88, 280, {
      size: 40, weight: 500, color: C.muted, align: 'center', alpha: q,
    });
  });

  // BPE
  text(ctx, 'BPE', 760, 472, {
    size: 116, weight: 500, color: C.purple, alpha: bpe, ls: -3,
  });
  text(ctx, 'byte pair encoding', 766, 520, {
    size: 42, color: C.muted, alpha: bpe * 0.9,
  });

  // four scripts
  const glyphData = [
    { glyph: 'A', family: F_DISPLAY, label: 'English', color: C.cyan },
    { glyph: '好', family: SCRIPT.cjk, label: 'Chinese', color: C.muted },
    { glyph: 'م', family: SCRIPT.arabic, label: 'Arabic', color: C.muted },
    { glyph: '☺', family: F_DISPLAY, label: 'emoji', color: C.yellow },
  ];
  glyphData.forEach((g, i) => {
    const q = clamp(glyphs * 1.6 - i * 0.08);
    const x = 760 + i * 216;
    card(ctx, x, 590, 196, 196, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.12)', r: 16, alpha: q,
    });
    text(ctx, g.glyph, x + 98, 694, {
      size: 92, weight: 400, family: g.family, color: C.fg, align: 'center', alpha: q,
    });
    text(ctx, g.label, x + 98, 756, {
      size: 40, color: g.color, align: 'center', alpha: q,
    });
  });
  if (glyphs > 0.001) {
    arrow(ctx, 738, 690, 664, 690, {
      color: 'rgba(248,248,242,0.50)', width: 2.4, alpha: seq, progress: seq, head: 11,
    });
    text(ctx, 'bytes', 700, 654, {
      size: 40, color: C.muted, align: 'center', alpha: seq,
    });
  }

  // no unknown tokens
  if (unknown > 0.001) {
    icon(ctx, 'check', 790, 906, 34, { color: C.green, progress: unknown });
    text(ctx, 'never an unknown token', 840, 940, {
      size: 50, weight: 500, color: C.green, alpha: unknown,
    });
  }
}

// local alias so the glyph table above stays readable
export const six = {
  id: 'basics-bpe-bytes',
  title: 'Bytes all the way down',
  start: start(11),
  end: start(13),
  draw: sceneSix,
};

// ---------------------------------------------------------------- 7. the BPE loop
const q7 = {
  dictionary: at('one hundred twenty eight thousand', 13),
  loop: at('running a loop', 13),
  scans: at('it scans the training', 13),
  finds: at('finds whichever', 13),
  often: at('the most often', 13),
  glues: at('glues them together', 13),
  adds: at('adds it to the vocabulary', 13),
  repeats: at('repeats', 13),
};

function loopNode(ctx, x, y, label, q, color = C.muted) {
  const a = q;
  card(ctx, x - 150, y - 55, 300, 110, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 14, alpha: a,
    accent: color, accentW: 3,
  });
  text(ctx, label, x, y + 2, {
    size: 46, weight: 500, color: C.fg, align: 'center', baseline: 'middle', alpha: a,
  });
}

function sceneSeven(ctx, t) {
  const count = p(t, start(13) + 0.05, 0.5);
  const drawn = p(t, q7.loop - 0.12, 0.5);
  const scan = p(t, q7.scans - 0.1, 0.45);
  const find = p(t, q7.finds - 0.1, 0.45);
  const often = p(t, q7.often - 0.1, 0.4);
  const glue = p(t, q7.glues - 0.1, 0.45);
  const add = p(t, q7.adds - 0.1, 0.45);
  const repeat = p(t, q7.repeats - 0.1, 0.4);

  // base scaffold
  for (const [x, y] of [[960, 240], [1500, 500], [960, 760], [420, 500]]) {
    ghostCard(ctx, x - 150, y - 55, 300, 110, { alpha: 0.16, r: 14 });
  }
  ghostCard(ctx, 760, 390, 400, 210, { alpha: 0.18, r: 18 });

  // center: dictionary count
  card(ctx, 760, 390, 400, 210, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.16)', r: 18, alpha: count,
    accent: C.purple, accentW: 4,
  });
  text(ctx, 'subwords', 960, 438, {
    size: 42, color: C.muted, align: 'center', alpha: count,
  });
  const n = Math.round(128000 * p(t, q7.dictionary, 1.1));
  text(ctx, n.toLocaleString('en-US'), 960, 552, {
    size: 96, weight: 500, color: C.fg, align: 'center', alpha: count, ls: -3,
  });

  // cycle arrows
  const nodes = [
    { x: 960, y: 240, label: 'scan', a: scan, color: C.cyan },
    { x: 1500, y: 500, label: 'count', a: find, color: C.yellow },
    { x: 960, y: 760, label: 'glue', a: glue, color: C.purple },
    { x: 420, y: 500, label: 'add', a: add, color: C.green },
  ];
  nodes.forEach((n) => loopNode(ctx, n.x, n.y, n.label, Math.max(count * 0.55, n.a), n.color));

  const curve = 36;
  if (drawn > 0.001) {
    arrow(ctx, 1110, 276, 1352, 444, { color: C.muted, width: 2.6, alpha: drawn, progress: drawn, head: 10, curve: -40 });
    arrow(ctx, 1446, 556, 1110, 724, { color: C.muted, width: 2.6, alpha: drawn, progress: drawn, head: 10, curve: -40 });
    arrow(ctx, 810, 724, 572, 556, { color: C.muted, width: 2.6, alpha: drawn, progress: drawn, head: 10, curve: -40 });
    arrow(ctx, 572, 444, 810, 276, { color: C.muted, width: 2.6, alpha: drawn, progress: drawn, head: 10, curve: -40 });
  }

  // the "most often" detail under the count node
  text(ctx, 'most often', 1500, 590, {
    size: 40, color: C.yellow, align: 'center', alpha: often,
  });

  // a token travelling around once
  if (repeat > 0.001) {
    const u = ((t - (q7.repeats - 0.1)) * 0.55) % 1;
    let px;
    let py;
    if (u < 0.25) { const k = u / 0.25; px = lerp(960, 1500, k); py = lerp(300, 500, k); }
    else if (u < 0.5) { const k = (u - 0.25) / 0.25; px = lerp(1500, 960, k); py = lerp(500, 700, k); }
    else if (u < 0.75) { const k = (u - 0.5) / 0.25; px = lerp(960, 420, k); py = lerp(700, 500, k); }
    else { const k = (u - 0.75) / 0.25; px = lerp(420, 960, k); py = lerp(500, 300, k); }
    ctx.save();
    ctx.globalAlpha *= repeat;
    ctx.fillStyle = C.purple;
    ctx.beginPath();
    ctx.arc(px, py, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export const seven = {
  id: 'basics-loop',
  title: 'The loop',
  start: start(13),
  end: start(14),
  draw: sceneSeven,
};

// ---------------------------------------------------------------- 8. merge table + replay
const q8 = {
  table: at('the merge table', 14),
  inference: at('at inference', 14),
  replays: at('replays those', 14),
  exact: at('exact merges', 14),
  order: at('in order', 14),
};

const TABLE_ROWS = [
  { step: 1, left: 'T', right: 'H', result: 'TH', color: C.yellow },
  { step: 2, left: 'TH', right: 'E', result: 'THE', color: C.yellow },
  { step: 3, left: 'I', right: 'N', result: 'IN', color: C.purple },
  { step: 4, left: 'A', right: 'N', result: 'AN', color: C.purple },
  { step: 50, left: 'T', right: 'ION', result: 'TION', color: C.purple },
  { step: 200, left: 'M', right: 'ENT', result: 'MENT', color: C.purple },
];

function sceneEight(ctx, t) {
  const table = p(t, start(14) + 0.05, 0.55);
  const panel = p(t, q8.inference - 0.1, 0.5);
  const merge1 = p(t, q8.replays - 0.1, 0.55);
  const merge2 = p(t, q8.exact - 0.1, 0.55);

  // stack
  text(ctx, 'merge table', 220, 210, {
    size: 48, weight: 500, color: C.fg, alpha: table,
  });
  mergeStack(ctx, 220, 250, 620, TABLE_ROWS.map((r) => ({
    ...r, a: table * (1 - panel * 0.25),
  })), { rowH: 86, gap: 10 });

  // right: one word, replayed
  ghostCard(ctx, 1000, 290, 700, 460, { alpha: 0.17, r: 20 });
  card(ctx, 1000, 290, 700, 460, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 20, alpha: panel,
    accent: C.cyan, accentW: 4,
  });
  text(ctx, 'the', 1050, 390, {
    size: 92, weight: 500, color: C.fg, alpha: panel, ls: -2,
  });
  text(ctx, 'replayed left to right', 1050, 438, {
    size: 40, color: C.muted, alpha: panel,
  });

  // token blocks: T H E -> TH E -> THE
  const baseY = 500;
  const q1 = merge1;
  const q2 = merge2;
  // T + H merge into TH
  const thW = lerp(64, 142, q1);
  const eX = lerp(1174, 1196, q1);
  const eW = 64;
  // final THE
  const theW = lerp(142, 232, q2);
  const finalX = 1050;

  if (panel > 0.001) {
    if (q1 < 0.98) {
      tokenBlock(ctx, 1050, baseY, 64, 96, { color: C.cyan, alpha: panel * (1 - q1), label: 'T', size: 48 });
      tokenBlock(ctx, 1130, baseY, 64, 96, { color: C.cyan, alpha: panel * (1 - q1), label: 'H', size: 48 });
    }
    if (q1 > 0.001 && q2 < 0.98) {
      tokenBlock(ctx, 1050, baseY, thW, 96, {
        color: C.yellow, alpha: panel * q1 * (1 - q2), label: 'TH', size: 48,
      });
    }
    if (q2 > 0.001) {
      tokenBlock(ctx, finalX, baseY, theW, 96, {
        color: C.green, alpha: panel * q2, label: 'THE', size: 48,
      });
    }
    tokenBlock(ctx, eX, baseY, eW, 96, {
      color: C.cyan, alpha: panel * (1 - q2) * (q1 > 0.5 ? 1 : 0.9), label: 'E', size: 48,
    });
  }

  // highlight the two rules being replayed
  const hA = p(t, q8.replays - 0.05, 0.35) * (1 - p(t, q8.order - 0.1, 0.35));
  const hB = p(t, q8.exact - 0.05, 0.35);
  if (hA > 0.001) {
    card(ctx, 220, 250, 620, 86, {
      fill: null, stroke: 'rgba(241,250,140,0.6)', lw: 2, r: 16, alpha: hA,
    });
  }
  if (hB > 0.001) {
    card(ctx, 220, 346, 620, 86, {
      fill: null, stroke: 'rgba(241,250,140,0.6)', lw: 2, r: 16, alpha: hB,
    });
    text(ctx, 'in order', 1050, 688, {
      size: 42, color: C.yellow, alpha: hB,
    });
  }
}

export const eight = {
  id: 'basics-merge-table',
  title: 'Replay the merge table',
  start: start(14),
  end: start(15),
  draw: sceneEight,
};

// ---------------------------------------------------------------- 9. the pivot
const q9 = {
  standard: at('totally standard', 15),
  broken: at('nothing looks broken', 15),
  problem: at('massive problem', 16),
  notBug: at('not a bug', 16),
  obey: at('doing literally', 16),
  watch: at("let's watch", 17),
};

function sceneNine(ctx, t) {
  const standard = p(t, q9.standard - 0.1, 0.45);
  const broken = p(t, q9.broken - 0.1, 0.45);
  const problem = p(t, q9.problem - 0.1, 0.5);
  const notBug = p(t, q9.notBug - 0.1, 0.45);
  const obey = p(t, q9.obey - 0.1, 0.45);
  const watch = p(t, q9.watch - 0.1, 0.5);

  // left: the clean table
  mergeStack(ctx, 220, 250, 560, TABLE_ROWS.map((r) => ({ ...r, a: 1 })), { rowH: 82, gap: 8 });
  const dim = 0.35 + 0.65 * (1 - problem);
  ctx.save();
  ctx.globalAlpha *= 1;
  // dim overlay on the table only
  ctx.globalAlpha = 1 - dim;
  ctx.fillStyle = C.bg;
  rr(ctx, 200, 228, 600, 600, 16);
  ctx.fill();
  ctx.restore();

  // right: the verdict
  ghostCard(ctx, 980, 250, 640, 560, { alpha: 0.17, r: 20 });
  card(ctx, 980, 250, 640, 560, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 20,
    alpha: Math.max(standard, problem) * (1 - watch),
    accent: notBug > 0.5 ? C.yellow : problem > 0.5 ? C.red : C.green,
    accentW: 4,
  });

  // standard check
  if (standard > 0.001 && problem < 0.99) {
    icon(ctx, 'check', 1120, 360, 52, { color: C.green, progress: standard });
    text(ctx, 'nothing broken', 1200, 428, {
      size: 58, weight: 500, color: C.green, alpha: standard * (1 - problem) * (1 - watch),
    });
    text(ctx, 'standard BPE', 1200, 486, {
      size: 42, color: C.muted, alpha: broken * (1 - problem) * (1 - watch),
    });
  }

  // the problem
  if (problem > 0.001) {
    text(ctx, '!', 1240, 620, {
      size: 220, weight: 500, color: notBug > 0.5 ? C.yellow : C.red, align: 'center',
      alpha: problem * (1 - watch),
    });
    text(ctx, 'a massive problem', 1300, 700, {
      size: 54, weight: 500, color: C.fg, align: 'center',
      alpha: problem * (1 - notBug) * (1 - watch),
    });
    text(ctx, 'not a bug', 1300, 766, {
      size: 58, weight: 500, color: C.yellow, align: 'center',
      alpha: notBug * (1 - watch),
    });
    text(ctx, 'the algorithm, as asked', 1300, 806, {
      size: 42, color: C.muted, align: 'center', alpha: obey * (1 - watch),
    });
  }

  // the training counter handoff
  if (watch > 0.001) {
    text(ctx, 'merge 0', 1300, 520, {
      size: 82, weight: 500, color: C.fg, align: 'center', alpha: watch, ls: -2,
    });
    // empty 128k track
    card(ctx, 1080, 570, 440, 16, { fill: 'rgba(248,248,242,0.12)', stroke: null, r: 8, alpha: watch });
    text(ctx, 'of 128,000', 1300, 650, {
      size: 42, color: C.muted, align: 'center', alpha: watch,
    });
  }
}

export const nine = {
  id: 'basics-pivot',
  title: 'Not a bug',
  start: start(15),
  end: start(18),
  draw: sceneNine,
};

export default [four, five, six, seven, eight, nine];
