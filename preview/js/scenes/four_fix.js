import {
  C, F, W, H, text, line, arrow, card, pill, icon, p, clamp, bracket, rr, lerp,
  strokePath,
} from '../kit.js';
import {
  ghostCard, mergeCard, scoreboard, shareFan, classroom, shelf, SCRIPT,
} from '../motifs.js';
import { at, start } from '../data/timeline.js';

const F_DISPLAY = F.display;

// ---------------------------------------------------------------- 22. the old and new question
const q22 = {
  brings: at('that brings us', 40),
  obvious: at('obvious', 40),
  why: at('why nobody tried', 40),
  classical: at('classical', 41),
  pop: at('most popular pair', 41),
  epfl: at('e p f l', 42),
  zurich: at('university of zurich', 42),
  different: at('different question', 42),
};

function sceneTwentyTwo(ctx, t) {
  const qmark = p(t, q22.brings - 0.05, 0.5) * (1 - p(t, q22.classical - 0.15, 0.3));
  const cardA = p(t, q22.classical - 0.15, 0.55);
  const question = p(t, q22.pop - 0.1, 0.5);
  const cardB = p(t, q22.epfl - 0.1, 0.5);
  const inst = p(t, q22.zurich - 0.1, 0.4);
  const diff = p(t, q22.different - 0.1, 0.45);

  // the question mark before the comparison
  if (qmark > 0.001) {
    const out = 1 - p(t, q22.classical - 0.15, 0.3);
    text(ctx, '?', W / 2, 610, {
      size: 280, weight: 500, color: C.yellow, align: 'center', alpha: qmark * 0.9,
    });
    text(ctx, 'a question', W / 2, 720, {
      size: 48, color: C.muted, align: 'center', alpha: p(t, q22.obvious - 0.1, 0.4) * out,
    });
    text(ctx, 'why nobody tried it', W / 2, 790, {
      size: 44, color: C.muted, align: 'center', alpha: p(t, q22.why - 0.1, 0.4) * out,
    });
  }

  // old question card
  if (cardA > 0.001) {
    card(ctx, 190, 300, 760, 380, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 22, alpha: cardA,
      accent: C.muted, accentW: 4,
    });
    text(ctx, 'Classical BPE', 230, 372, {
      size: 42, color: C.muted, alpha: cardA,
    });
    text(ctx, 'the most popular pair?', 230, 502, {
      size: 62, weight: 500, color: C.fg, alpha: question, ls: -1,
    });
    text(ctx, 'across the whole pile', 230, 570, {
      size: 42, color: C.muted, alpha: question,
    });
  }

  // new question card
  if (cardB > 0.001) {
    card(ctx, 970, 300, 760, 380, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 22, alpha: cardB,
      accent: C.green, accentW: 4,
    });
    text(ctx, 'a different question', 1010, 372, {
      size: 42, color: C.green, alpha: cardB,
    });
    text(ctx, '?', 1010, 540, {
      size: 150, weight: 500, color: C.yellow, alpha: diff,
    });
    text(ctx, 'EPFL · UZH', 1010, 620, {
      size: 44, color: C.muted, alpha: inst,
    });
  }

  // dim the old card when the new one lands
  if (cardB > 0.001) {
    ctx.save();
    ctx.globalAlpha *= cardB * 0.55;
    ctx.fillStyle = C.bg;
    rr(ctx, 190, 300, 760, 380, 22);
    ctx.fill();
    ctx.restore();
    // redraw the old card header faintly above the dim
    text(ctx, 'Classical BPE', 230, 372, {
      size: 42, color: C.muted, alpha: cardB * 0.5,
    });
  }
}

export const twentyTwo = {
  id: 'fix-two-questions',
  title: 'A different question',
  start: start(40),
  end: start(43),
  draw: sceneTwentyTwo,
};

// ---------------------------------------------------------------- 23. who is struggling
const q23 = {
  who: at('who is currently struggling', 43),
  pair: at('what pair would help', 43),
  whole: at("that's the whole idea", 44),
  really: at('really', 44),
};

function sceneTwentyThree(ctx, t) {
  const who = p(t, q23.who - 0.1, 0.5);
  const pair = p(t, q23.pair - 0.1, 0.5);
  const whole = p(t, q23.whole - 0.1, 0.45);

  ghostCard(ctx, 260, 300, 1400, 380, { alpha: 0.17, r: 24 });
  card(ctx, 260, 300, 1400, 380, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.16)', r: 24,
    alpha: who, accent: C.green, accentW: 4,
  });
  text(ctx, 'who is struggling most?', W / 2, 462, {
    size: 84, weight: 500, color: C.fg, align: 'center', alpha: who, ls: -2,
  });
  text(ctx, 'and what pair would help?', W / 2, 580, {
    size: 64, weight: 500, color: C.orange, align: 'center', alpha: pair,
  });
  text(ctx, "that's it", W / 2, 830, {
    size: 52, color: C.yellow, align: 'center', alpha: whole,
  });
}

export const twentyThree = {
  id: 'fix-who-struggles',
  title: 'Who is struggling?',
  start: start(43),
  end: start(45),
  draw: sceneTwentyThree,
};

// ---------------------------------------------------------------- 24. the one-line change
const q24 = {
  name: at('they called it parity', 45),
  small: at('surprisingly small', 45),
  how: at('how it works', 45),
  merge: at('at every merge step', 46),
  instead: at('instead of scanning', 46),
  does: at('does this', 46),
};

function sceneTwentyFour(ctx, t) {
  const name = p(t, q24.name - 0.1, 0.55);
  const small = p(t, q24.small - 0.1, 0.45);
  const how = p(t, q24.how - 0.1, 0.45);
  const cardA = p(t, q24.how - 0.05, 0.5);
  const row1 = p(t, q24.instead - 0.1, 0.45);
  const row2 = p(t, q24.does - 0.1, 0.5);

  text(ctx, 'Parity-Aware BPE', W / 2, 260, {
    size: 96, weight: 500, color: C.fg, align: 'center', alpha: name, ls: -2,
  });
  if (small > 0.001) {
    pill(ctx, W / 2, 338, 'one line', {
      size: 42, color: C.green, bg: C.surface, padX: 22, padY: 10,
      align: 'center', alpha: small, stroke: 'rgba(80,250,123,0.35)',
    });
  }

  if (cardA > 0.001) {
    card(ctx, 360, 440, 1200, 360, {
      fill: C.well, stroke: 'rgba(248,248,242,0.16)', r: 18, alpha: cardA,
    });
    text(ctx, 'every merge step', 400, 492, {
      size: 40, color: C.muted, alpha: cardA, family: SCRIPT.mono, ls: 1,
    });
    // row 1
    text(ctx, 'Classical', 400, 590, {
      size: 44, weight: 600, color: C.muted, alpha: row1,
    });
    text(ctx, 'scan everything', 620, 590, {
      size: 44, color: C.fg, alpha: row1,
    });
    text(ctx, 'take the global most frequent pair', 620, 636, {
      size: 40, color: C.muted, alpha: row1,
    });
    // row 2
    text(ctx, 'Parity', 400, 710, {
      size: 44, weight: 600, color: C.green, alpha: row2,
    });
    text(ctx, 'find the worst language', 620, 710, {
      size: 44, color: C.fg, alpha: row2,
    });
    text(ctx, 'take its most frequent pair', 620, 756, {
      size: 40, color: C.green, alpha: row2,
    });
    if (row2 > 0.001) {
      bracket(ctx, 600, 1520, 780, {
        color: C.green, width: 2, alpha: row2, progress: row2, tick: 12,
      });
    }
  }
  text(ctx, 'how it works', W / 2, 870, {
    size: 42, color: C.muted, align: 'center', alpha: how * 0.8,
  });
}

export const twentyFour = {
  id: 'fix-one-line',
  title: 'One line',
  start: start(45),
  end: start(47),
  draw: sceneTwentyFour,
};

// ---------------------------------------------------------------- 25. scoreboard
const q25 = {
  step: at('step one', 47),
  check: at('check the scoreboard', 47),
  every: at('look at every language', 47),
  measure: at('measure how well', 47),
  tokens: at('how many tokens', 47),
  worst: at('find the language', 47),
  bottom: at('very bottom', 47),
};

const ROWS_25 = [
  { name: 'English', frac: 0.18 },
  { name: 'French', frac: 0.30 },
  { name: 'Spanish', frac: 0.34 },
  { name: 'German', frac: 0.28 },
  { name: 'Chinese', frac: 0.40 },
  { name: 'Hindi', frac: 0.50 },
  { name: 'Korean', frac: 0.45 },
  { name: 'Bengali', frac: 0.78 },
  { name: 'Yoruba', frac: 0.86 },
  { name: 'Telugu', frac: 0.80 },
  { name: 'Tamil', frac: 0.95 },
];

function sceneTwentyFive(ctx, t) {
  const title = p(t, q25.step - 0.1, 0.45);
  const rowsA = p(t, q25.every - 0.1, 0.45);
  const grow = p(t, q25.measure - 0.1, 0.7);
  const worst = p(t, q25.worst - 0.1, 0.45);
  const bottom = p(t, q25.bottom - 0.1, 0.45);

  // empty tracks before the rows
  if (rowsA < 0.98) {
    for (let i = 0; i < ROWS_25.length; i++) {
      ctx.save();
      ctx.globalAlpha *= 0.12;
      ctx.fillStyle = 'rgba(248,248,242,0.14)';
      rr(ctx, 580, 316 + i * 56, 640, 34, 6);
      ctx.fill();
      ctx.restore();
    }
  }

  scoreboard(ctx, 300, 300, 980, ROWS_25.map((r) => ({
    name: r.name, frac: r.frac * grow, a: rowsA,
  })), {
    rowH: 56, labelW: 260, barW: 640,
    focus: worst > 0.5 ? 'Tamil' : null,
    focusAt: worst,
    title: 'step one · the scoreboard', titleAlpha: title,
  });

  text(ctx, 'tokens per sentence · relative', 300, 960, {
    size: 40, color: C.muted, alpha: rowsA,
  });

  if (bottom > 0.001) {
    pill(ctx, 1280, 906, 'worst', {
      size: 42, color: C.orange, bg: C.surface, padX: 20, padY: 10,
      align: 'left', alpha: bottom, stroke: 'rgba(255,184,108,0.4)',
    });
  }
}

export const twentyFive = {
  id: 'fix-step1',
  title: 'Check the scoreboard',
  start: start(47),
  end: start(48),
  draw: sceneTwentyFive,
};

// ---------------------------------------------------------------- 26. listen to that language
const q26 = {
  step: at('step two', 48),
  listen: at('listen to that language', 48),
  only: at('only that struggling', 48),
  ask: at('ask within this language', 48),
  pair: at('what pair shows up', 48),
  merged: at('that pair gets merged', 48),
};

function sceneTwentySix(ctx, t) {
  const step = p(t, q26.step - 0.1, 0.4);
  const listen = p(t, q26.listen - 0.1, 0.5);
  const only = p(t, q26.only - 0.1, 0.45);
  const ask = p(t, q26.ask - 0.1, 0.45);
  const pair = p(t, q26.pair - 0.1, 0.45);
  const merged = p(t, q26.merged - 0.1, 0.45);

  text(ctx, 'step two · listen', 260, 260, {
    size: 48, weight: 500, color: C.fg, alpha: step,
  });

  // Tamil text card
  ghostCard(ctx, 260, 320, 820, 360, { alpha: 0.16, r: 20 });
  card(ctx, 260, 320, 820, 360, {
    fill: C.surface, stroke: only > 0.5 ? 'rgba(255,184,108,0.55)' : 'rgba(248,248,242,0.14)',
    r: 20, lw: 2, alpha: listen,
  });
  text(ctx, 'Tamil', 300, 386, { size: 40, color: C.orange, alpha: listen });
  // a few real Tamil words
  text(ctx, 'வீடு பெரியது', 300, 492, {
    size: 64, family: SCRIPT.tamil, color: C.fg, alpha: listen,
  });
  text(ctx, 'தமிழ் மொழி', 300, 590, {
    size: 64, family: SCRIPT.tamil, color: C.fg, alpha: listen,
  });
  // highlight the pair inside the first word
  if (only > 0.001) {
    ctx.save();
    ctx.globalAlpha *= only * 0.22;
    ctx.fillStyle = C.orange;
    rr(ctx, 292, 432, 170, 72, 6);
    ctx.fill();
    ctx.restore();
  }

  // the pair card
  ghostCard(ctx, 1140, 340, 520, 260, { alpha: 0.16, r: 20 });
  card(ctx, 1140, 340, 520, 260, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 20, alpha: ask,
    accent: merged > 0.5 ? C.green : C.orange, accentW: 4,
  });
  text(ctx, 'most frequent pair', 1180, 396, { size: 40, color: C.muted, alpha: ask });
  text(ctx, 'வீ', 1180, 500, { size: 70, family: SCRIPT.tamil, color: C.fg, alpha: pair });
  text(ctx, '+', 1258, 496, { size: 44, color: C.muted, alpha: pair });
  text(ctx, 'டு', 1308, 500, { size: 70, family: SCRIPT.tamil, color: C.fg, alpha: pair });
  text(ctx, '→', 1390, 496, { size: 52, color: C.muted, alpha: pair });
  text(ctx, 'வீடு', 1460, 500, { size: 68, family: SCRIPT.tamil, color: C.orange, alpha: pair });

  if (merged > 0.001) {
    icon(ctx, 'check', 1180, 558, 34, { color: C.green, progress: merged });
    text(ctx, 'merged', 1230, 590, { size: 44, color: C.green, alpha: merged });
  }
}

export const twentySix = {
  id: 'fix-step2',
  title: 'Listen',
  start: start(48),
  end: start(49),
  draw: sceneTwentySix,
};

// ---------------------------------------------------------------- 27. share it
const q27 = {
  step: at('step three', 49),
  love: at('part i love', 49),
  tamil: at('based on tamils needs', 49),
  every: at('across every language', 49),
  shows: at('also shows up', 49),
  everyone: at('everyone benefits', 49),
  separate: at('not building', 49),
  shared: at('one shared dictionary', 49),
  say: at('gets a say', 49),
};

function sceneTwentySeven(ctx, t) {
  const step = p(t, q27.step - 0.1, 0.4);
  const fan = p(t, q27.every - 0.1, 0.55);
  const everyone = p(t, q27.everyone - 0.1, 0.45);
  const shared = p(t, q27.shared - 0.1, 0.55);
  const say = p(t, q27.say - 0.1, 0.45);
  const fanAway = 1 - p(t, q27.separate - 0.1, 0.35);
  const separate = p(t, q27.separate - 0.05, 0.4) * (1 - p(t, q27.shared - 0.1, 0.3));

  text(ctx, 'step three · share', 300, 140, {
    size: 48, weight: 500, color: C.fg, alpha: step,
  });

  if (fanAway > 0.001) {
    shareFan(ctx, 960, 480, {
      alpha: everyone * fanAway,
      cardAlpha: p(t, q27.step - 0.1, 0.5) * fanAway,
      a: fan * fanAway,
    });
  }

  // "not a bunch of separate dictionaries": four little dictionaries, crossed out
  if (separate > 0.001) {
    const pos = [[460, 330], [1160, 330], [460, 560], [1160, 560]];
    pos.forEach(([x, y]) => {
      card(ctx, x, y, 300, 150, {
        fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 14, alpha: separate,
      });
      for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 3; j++) {
          ctx.save();
          ctx.globalAlpha *= separate * 0.6;
          ctx.fillStyle = C.muted;
          rr(ctx, x + 34 + i * 40, y + 36 + j * 30, 26, 18, 3);
          ctx.fill();
          ctx.restore();
        }
      }
      line(ctx, x + 110, y + 50, x + 190, y + 102, {
        color: C.red, width: 5, alpha: separate, rough: 0.4,
      });
      line(ctx, x + 190, y + 50, x + 110, y + 102, {
        color: C.red, width: 5, alpha: separate, rough: 0.4,
      });
    });
    text(ctx, 'separate dictionaries', 960, 800, {
      size: 48, color: C.red, align: 'center', alpha: separate,
    });
  }

  if (shared > 0.001) {
    card(ctx, 300, 300, 1320, 300, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.16)', r: 22, alpha: shared,
      accent: C.green, accentW: 4,
    });
    text(ctx, 'one shared dictionary', 340, 400, {
      size: 72, weight: 500, color: C.fg, alpha: shared, ls: -1,
    });
    // a small dictionary texture
    shelf(ctx, 340, 460, 1240, 100, {
      cols: 24, rows: 4, fill: 0.9, alpha: shared,
      color: C.cyan, splitCol: 19, focusColor: C.orange, gap: 5, r: 3,
    });
    if (say > 0.001) {
      pill(ctx, 380, 700, 'Tamil gets a say', {
        size: 44, color: C.orange, bg: C.surface, padX: 24, padY: 12,
        align: 'left', alpha: say, stroke: 'rgba(255,184,108,0.4)',
      });
      line(ctx, 450, 678, 500, 608, {
        color: 'rgba(255,184,108,0.5)', width: 1.8, alpha: say, rough: 0.2,
      });
    }
  }
}

export const twentySeven = {
  id: 'fix-step3',
  title: 'Share it',
  start: start(49),
  end: start(50),
  draw: sceneTwentySeven,
};

// ---------------------------------------------------------------- 28. repeat
const q28 = {
  step: at('step four', 50),
  repeat: at('repeat', 50),
  back: at('go back to step one', 50),
  check: at('check the scoreboard again', 50),
  yoruba: at('yoruba is', 50),
  bengali: at('bengali', 50),
  korean: at('korean', 50),
  shifting: at('focus keeps shifting', 50),
};

function sceneTwentyEight(ctx, t) {
  const step = p(t, q28.step - 0.1, 0.4);
  const back = p(t, q28.back - 0.1, 0.45);
  const yoruba = p(t, q28.yoruba - 0.1, 0.35);
  const bengali = p(t, q28.bengali - 0.1, 0.35);
  const korean = p(t, q28.korean - 0.1, 0.35);
  const shifting = p(t, q28.shifting - 0.1, 0.45);

  let focus = 'Tamil';
  if (t >= q28.yoruba) focus = 'Yoruba';
  if (t >= q28.bengali) focus = 'Bengali';
  if (t >= q28.korean) focus = 'Korean';
  if (shifting > 0.5) {
    const seq = ['Yoruba', 'Bengali', 'Korean', 'Tamil', 'Telugu'];
    focus = seq[Math.floor((t - q28.shifting) * 2.2) % seq.length];
  }

  scoreboard(ctx, 300, 300, 980, ROWS_25.map((r) => ({
    name: r.name, frac: r.frac, a: 1,
  })), {
    rowH: 56, labelW: 260, barW: 640,
    focus, focusAt: 1,
    title: 'step four · repeat', titleAlpha: step,
  });
  text(ctx, 'tokens per sentence · relative', 300, 960, {
    size: 40, color: C.muted, alpha: 0.8,
  });

  if (back > 0.001) {
    // a loop arrow back to step one
    strokePath(ctx, [
      [1510, 330], [1660, 330], [1710, 400], [1710, 480], [1660, 540], [1560, 540],
    ], { color: C.green, width: 2.6, alpha: back, progress: back, rough: 0.2 });
    arrow(ctx, 1560, 540, 1530, 540, {
      color: C.green, width: 2.6, alpha: back, progress: back, head: 10,
    });
    text(ctx, 'back to step one', 1620, 600, {
      size: 40, color: C.green, align: 'center', alpha: back,
    });
  }
}

export const twentyEight = {
  id: 'fix-step4',
  title: 'Repeat',
  start: start(50),
  end: start(51),
  hardCut: true,
  draw: sceneTwentyEight,
};

// ---------------------------------------------------------------- 29. classroom, classical
const q29 = {
  teacher: at('teacher in a classroom', 51),
  classical: at('classical', 52),
  hands: at('most raised hands', 52),
  loudest: at('loudest', 52),
  smarter: at('keeps getting smarter', 52),
  quiet: at('quiet kids in the back', 52),
  turn: at('never get a turn', 52),
};

function sceneTwentyNine(ctx, t) {
  const teacher = p(t, start(51) + 0.05, 0.6);
  const classical = p(t, q29.classical - 0.1, 0.5);
  const hands = p(t, q29.hands - 0.1, 0.45);
  const loud = p(t, q29.loudest - 0.1, 0.4);
  const quiet = p(t, q29.quiet - 0.1, 0.4);
  const turn = p(t, q29.turn - 0.1, 0.4);

  // the classroom wall
  card(ctx, 620, 120, 1000, 380, {
    fill: C.well, stroke: 'rgba(248,248,242,0.16)', r: 8, alpha: teacher,
  });
  line(ctx, 620, 510, 1620, 510, {
    color: 'rgba(248,248,242,0.26)', width: 3, alpha: teacher, rough: 0.2,
  });

  classroom(ctx, {
    alpha: teacher,
    mode: 'classical',
    focus: hands > 0.5 ? 0 : -1,
    raise: 0,
    teacherLine: hands,
    teacherX: 330,
    teacherY: 640,
  });

  text(ctx, 'classical', 760, 980, {
    size: 42, color: C.muted, alpha: classical,
  });
  if (hands > 0.001) {
    pill(ctx, 820, 560, 'most raised hand', {
      size: 42, color: C.yellow, bg: C.surface, padX: 20, padY: 10,
      align: 'center', alpha: hands, stroke: 'rgba(241,250,140,0.35)',
    });
  }
  if (loud > 0.001) {
    text(ctx, 'loudest', 820, 660, {
      size: 40, color: C.yellow, align: 'center', alpha: loud,
    });
  }
  if (quiet > 0.001) {
    text(ctx, 'quiet', 1160, 300, {
      size: 44, color: C.muted, align: 'center', alpha: quiet,
    });
  }
  if (turn > 0.001) {
    pill(ctx, 1160, 340, 'no turn', {
      size: 42, color: C.red, bg: C.surface, padX: 18, padY: 8,
      align: 'center', alpha: turn, stroke: 'rgba(255,85,85,0.35)',
    });
  }
}

export const twentyNine = {
  id: 'fix-classroom-classical',
  title: 'The loudest hand',
  start: start(51),
  end: start(53),
  draw: sceneTwentyNine,
};

// ---------------------------------------------------------------- 30. classroom, parity
const q30 = {
  parity: at('parity aware', 53),
  room: at('whole room', 53),
  falling: at('falling behind', 53),
  forever: at('not forever', 53),
  someone: at('someone else', 53),
  shifts: at('shifts over', 53),
  same: at('same level', 54),
};

function sceneThirty(ctx, t) {
  const parity = p(t, q30.parity - 0.1, 0.5);
  const room = p(t, q30.room - 0.1, 0.45);
  const falling = p(t, q30.falling - 0.1, 0.45);
  const forever = p(t, q30.forever - 0.1, 0.4);
  const someone = p(t, q30.someone - 0.1, 0.4);
  const level = p(t, q30.same - 0.2, 0.6);

  let focus = -1;
  if (falling > 0.5) focus = 7;
  if (someone > 0.5) focus = 5;
  if (level > 0.5) focus = -1;

  card(ctx, 620, 120, 1000, 380, {
    fill: C.well, stroke: 'rgba(248,248,242,0.16)', r: 8, alpha: parity,
  });
  line(ctx, 620, 510, 1620, 510, {
    color: 'rgba(248,248,242,0.26)', width: 3, alpha: parity, rough: 0.2,
  });

  classroom(ctx, {
    alpha: parity,
    mode: 'parity',
    focus,
    raise: -1,
    teacherLine: falling,
    levelLine: level,
    teacherX: 330,
    teacherY: 640,
  });

  text(ctx, 'parity-aware', 760, 980, {
    size: 42, color: C.green, alpha: parity,
  });
  if (falling > 0.001 && level < 0.2) {
    text(ctx, 'falling behind', 1510, 300, {
      size: 44, color: C.orange, align: 'center',
      alpha: falling * (1 - p(t, q30.someone - 0.1, 0.3)),
    });
  }
  if (forever > 0.001) {
    text(ctx, 'just for now', 1510, 350, {
      size: 40, color: C.muted, align: 'center',
      alpha: forever * (1 - p(t, q30.someone - 0.1, 0.3)),
    });
  }
  if (someone > 0.001 && level < 0.2) {
    text(ctx, 'then the next', 1280, 300, {
      size: 42, color: C.yellow, align: 'center', alpha: someone,
    });
  }
}

export const thirty = {
  id: 'fix-classroom-parity',
  title: 'Who is falling behind',
  start: start(53),
  end: start(55),
  hardCut: true,
  draw: sceneThirty,
};

export default [
  twentyTwo, twentyThree, twentyFour, twentyFive, twentySix,
  twentySeven, twentyEight, twentyNine, thirty,
];
