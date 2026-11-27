import {
  C, W, H, text, line, leader, pill, p, clamp, enter, bracket, card, rr,
} from '../kit.js';
import {
  personAtDesk, chatCard, ghostCard, frontDoor, mergeCard, coffeeCup,
} from '../motifs.js';
import { at, start } from '../data/timeline.js';

// ---------------------------------------------------------------- 1. two friends
const q1 = {
  friends: at('two friends', 1),
  same: at('exact same question', 1),
  laptop: at('same laptop', 1),
  english: at('in english', 1),
  tamil: at('tamil', 1),
  replyTwo: at('two seconds', 2),
  cheap: at('fraction of a penny', 2),
  tamilSpeaker: at('tamil speaker', 3),
  longer: at('four times longer', 3),
  more: at('four times more', 3),
};

function sceneOne(ctx, t) {
  const S = start(1);
  const base = p(t, S + 0.05, 0.7);
  const cardA = p(t, q1.friends - 0.15, 0.6);
  const headerA = p(t, q1.english - 0.1, 0.45);
  const headerB = p(t, q1.tamil - 0.1, 0.45);
  const same = p(t, q1.same - 0.15, 0.7);
  const waitA = p(t, q1.english - 0.2, 0.25) * (1 - p(t, q1.replyTwo - 0.2, 0.2));
  const replyA = p(t, q1.replyTwo - 0.12, 0.5);
  const costA = p(t, q1.cheap - 0.1, 0.5);
  const waitB = p(t, q1.tamilSpeaker - 0.15, 0.3) * (1 - p(t, q1.longer - 0.2, 0.2));
  const replyB = p(t, q1.longer - 0.12, 0.5);
  const costB = p(t, q1.more - 0.12, 0.45);

  // two people, same desks
  personAtDesk(ctx, 470, 780, 1.45, { alpha: base * 0.95, active: p(t, q1.laptop, 0.5), tap: t * 6 });
  personAtDesk(ctx, 1450, 780, 1.45, { alpha: base * 0.95, active: p(t, q1.laptop, 0.5), tap: t * 6 + 1.7, accent: C.orange });

  // empty cards first
  ghostCard(ctx, 250, 120, 420, 470, { alpha: 0.16 + 0.05 * Math.sin(t * 0.6), r: 24 });
  ghostCard(ctx, 1250, 120, 420, 470, { alpha: 0.16 + 0.05 * Math.sin(t * 0.6), r: 24 });

  const caret = p(t, 2.55, 0.25) * (1 - p(t, 6.7, 0.18));

  chatCard(ctx, 250, 120, 420, 470, {
    lang: 'English', color: C.cyan, alpha: cardA, headerAlpha: headerA,
    prompt: 'Explain this.', promptAlpha: same, promptSize: 44,
    t, waiting: waitA, reply: '2 s', replyAlpha: replyA, replySize: 72,
    cost: 'cost 1×', costAlpha: costA, costColor: C.cyan,
    caretAlpha: caret, caretPhase: t,
  });
  chatCard(ctx, 1250, 120, 420, 470, {
    lang: 'Tamil', color: C.orange, alpha: cardA, headerAlpha: headerB,
    prompt: 'இதை விளக்கு', promptFamily: "'Noto Sans Tamil', 'Inter', sans-serif",
    promptAlpha: same, promptSize: 44,
    t, waiting: waitB, reply: '4× longer', replyAlpha: replyB, replySize: 56,
    cost: 'cost 4×', costAlpha: costB, costColor: C.red,
    caretAlpha: caret, caretPhase: t + 0.3,
  });

  // the two prompts are one question
  if (same > 0.001) {
    bracket(ctx, 676, 1244, 272, {
      color: 'rgba(241,250,140,0.55)', width: 2, alpha: same, progress: same, tick: 14,
    });
    text(ctx, 'same question', W / 2, 240, {
      size: 52, weight: 500, color: C.yellow, align: 'center', alpha: same,
    });
  }

  // a red underline on the four-times cost
  if (costB > 0.001) {
    line(ctx, 1286, 528, 1460, 528, {
      color: 'rgba(255,85,85,0.8)', width: 3, alpha: costB * 0.9, progress: costB, rough: 0.4,
    });
  }
}

export const one = {
  id: 'hook-two-friends',
  title: 'Two friends',
  start: start(1),
  end: start(4),
  draw: sceneOne,
};

// ---------------------------------------------------------------- 2. the front door
const q2 = {
  nobody: at('nobody coded', 4),
  noCheckbox: at('no checkbox', 4),
  happens: at('it happens', 4),
  tiny: at('tiny invisible', 4),
  machine: at('invisible machine', 4),
  frontDoor: at('front door', 4),
  everyModel: at('every large language model', 4),
  nobodyTalks: at('machine that almost nobody', 5),
  called: at('called a tokenizer', 6),
  tokenizer: at('tokenizer', 6),
};

function sceneTwo(ctx, t) {
  const S = start(4);
  const build = p(t, S + 0.05, 0.7);
  const box = p(t, q2.tiny - 0.1, 0.55);
  const focus = p(t, q2.machine - 0.15, 0.45);
  const sign = p(t, q2.everyModel - 0.1, 0.5);
  const question = p(t, q2.tiny - 0.05, 0.4);
  const label = p(t, q2.called - 0.1, 0.5);
  const stream = p(t, q2.tiny + 0.45, 0.5);
  const input = p(t, q2.frontDoor - 0.1, 0.5);
  const output = p(t, q2.everyModel - 0.1, 0.5);

  frontDoor(ctx, W / 2, 110, {
    alpha: build,
    boxAlpha: box,
    focus: Math.max(focus * (1 - label * 0.5), label * 0.35),
    questionAlpha: question * (1 - label),
    labelAlpha: label,
    signAlpha: sign,
    streamAlpha: stream,
    inputAlpha: input,
    outputAlpha: output,
  });

  // "nobody coded a Tamil surcharge" — there is no checkbox for it.
  const cb = p(t, q2.nobody - 0.05, 0.5);
  const cross = p(t, q2.noCheckbox - 0.05, 0.35);
  const cbOut = p(t, q2.happens - 0.05, 0.42);
  const cbA = cb * (1 - cbOut);
  if (cbA > 0.001) {
    card(ctx, 238, 242, 482, 120, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.18)', r: 16, alpha: cbA,
    });
    text(ctx, 'charge Tamil more', 330, 318, {
      size: 44, weight: 500, color: C.fg, alpha: cbA,
    });
    ctx.save();
    ctx.globalAlpha *= cbA;
    ctx.strokeStyle = 'rgba(248,248,242,0.46)';
    ctx.lineWidth = 2.4;
    rr(ctx, 274, 280, 42, 42, 6);
    ctx.stroke();
    ctx.restore();
    if (cross > 0.001) {
      line(ctx, 282, 288, 308, 314, { color: C.red, width: 4, alpha: cross, rough: 0.3 });
      line(ctx, 308, 288, 282, 314, { color: C.red, width: 4, alpha: cross, rough: 0.3 });
    }
  }
}

export const two = {
  id: 'hook-front-door',
  title: 'The front door',
  start: start(4),
  end: start(7),
  draw: sceneTwo,
};

// ---------------------------------------------------------------- 3. the one-line fix
const q3 = {
  team: at('a team of researchers', 7),
  fix: at('figured out how to fix it', 7),
  small: at('change is so small', 7),
  coffee: at('over coffee', 7),
};

function sceneThree(ctx, t, u, scene) {
  const card = p(t, q3.fix - 0.12, 0.55);
  const chip = p(t, q3.small - 0.15, 0.5);
  const stat = p(t, q3.small + 0.35, 0.55);
  const cup = p(t, q3.coffee - 0.2, 0.55);

  // ghost frame
  ghostCard(ctx, 560, 380, 800, 140, { alpha: 0.50 * (1 - card * 0.7), r: 16 });
  if (card < 0.95) {
    text(ctx, 'fix?', W / 2, 540, {
      size: 84, weight: 500, color: C.yellow, align: 'center',
      alpha: p(t, start(7) + 0.05, 0.45) * (1 - p(t, q3.fix - 0.15, 0.25)),
    });
  }

  // the merge card
  if (card > 0.001) {
    mergeCard(ctx, 560, 380, 800, 140, {
      left: 'T', right: 'H', result: 'TH', color: C.yellow, alpha: card,
      size: 58, resultColor: C.yellow, contentDx: 218,
    });
  }

  // who picks?
  if (chip > 0.001) {
    pill(ctx, W / 2, 318, 'who picks?', {
      size: 46, color: C.yellow, bg: C.surface, padX: 26, padY: 14,
      align: 'center', alpha: chip, stroke: 'rgba(241,250,140,0.45)',
    });
    line(ctx, W / 2, 352, W / 2, 378, {
      color: 'rgba(241,250,140,0.55)', width: 2, alpha: chip, rough: 0.2,
    });
  }

  // the payoff that makes it worth staying
  if (stat > 0.001) {
    text(ctx, '−89% inequality', W / 2, 650, {
      size: 68, weight: 500, color: C.green, align: 'center', alpha: stat, ls: -1,
    });
  }

  coffeeCup(ctx, 1510, 560, 1.05, { alpha: cup, t });
}

export const three = {
  id: 'hook-one-rule',
  title: 'One rule',
  start: start(7),
  end: start(8),
  draw: sceneThree,
};

export default [one, two, three];
