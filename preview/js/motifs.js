// Bespoke flat line-art motifs for the Parity-Aware BPE explainer.
// Everything is authored in the 1920 x 1080 design space. Flat fills only.

import {
  C, F, W, H, text, card, pill, icon, rr, strokePath, line, arrow, measure,
  clamp, lerp, easeOutCubic, easeInOut, p, pe, enter, numberedChip,
  underline, bracket, leader, vectorStrip,
} from './kit.js';

export const SCRIPT = {
  tamil: "'Noto Sans Tamil', 'Inter', sans-serif",
  deva: "'Noto Sans Devanagari', 'Inter', sans-serif",
  bengali: "'Noto Sans Bengali', 'Inter', sans-serif",
  cjk: "'Noto Sans CJK SC', 'Noto Sans CJK JP', 'Inter', sans-serif",
  arabic: "'Noto Sans Arabic', 'Noto Sans', 'Inter', sans-serif",
  mono: "'Noto Sans Mono', 'DejaVu Sans Mono', monospace",
};

export const LANG = {
  english: 'English',
  tamil: 'Tamil',
  bengali: 'Bengali',
  yoruba: 'Yoruba',
  telugu: 'Telugu',
  hindi: 'Hindi',
  korean: 'Korean',
  german: 'German',
  french: 'French',
  spanish: 'Spanish',
  chinese: 'Chinese',
  malayalam: 'Malayalam',
  swahili: 'Swahili',
  etc: '…',
};

// Semantic colour. English is the dominant-resource stand-in; orange is the
// under-served / taxed side; green is parity; purple is the merge mechanism.
export const langColor = (name, focus = null) => {
  if (name === 'English') return C.cyan;
  if (focus && name === focus) return C.orange;
  return C.muted;
};

export function ghostCard(ctx, x, y, w, h, o = {}) {
  const { alpha = 0.22, r = 20, color = 'rgba(248,248,242,0.34)', dash = [8, 10] } = o;
  card(ctx, x, y, w, h, {
    fill: null, stroke: color, lw: 1.5, r, alpha, dash,
  });
}

export function label(ctx, str, x, y, o = {}) {
  const {
    size = 48, weight = 500, color = C.fg, align = 'left', baseline = 'alphabetic',
    alpha = 1, family = F.display, ls = 0,
  } = o;
  text(ctx, str, x, y, { size, weight, color, align, baseline, alpha, family, ls });
}

export function script(ctx, str, x, y, o = {}) {
  const {
    size = 80, color = C.fg, align = 'center', alpha = 1, family = SCRIPT.tamil,
  } = o;
  text(ctx, str, x, y, { size, color, align, alpha, family, weight: 400 });
}

export function sentenceLines(ctx, x, y, w, n, o = {}) {
  const { color = 'rgba(248,248,242,0.36)', alpha = 1, gap = 15, lw = 4, dash = null } = o;
  for (let i = 0; i < n; i++) {
    const ww = w * (0.62 + ((i * 0.29 + 0.18) % 1) * 0.38);
    line(ctx, x, y + i * gap, x + ww, y + i * gap, { color, width: lw, alpha, dash, rough: 0.3 });
  }
}

// ------------------------------------------------------------------ people

export function personAtDesk(ctx, x, y, s = 1.5, o = {}) {
  const { color = C.fg, alpha = 1, active = 0, tap = 0, accent = C.cyan } = o;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const col = color;
  // chair back
  strokePath(ctx, [[x - 58 * s, y - 36 * s], [x - 58 * s, y + 50 * s]], {
    color: 'rgba(248,248,242,0.20)', width: 3 * s, alpha, rough: 0.4,
  });
  // desk
  strokePath(ctx, [[x - 128 * s, y + 46 * s], [x + 132 * s, y + 46 * s]], {
    color: 'rgba(248,248,242,0.34)', width: 4 * s, alpha, rough: 0.4,
  });
  strokePath(ctx, [[x - 116 * s, y + 46 * s], [x - 122 * s, y + 122 * s]], {
    color: 'rgba(248,248,242,0.24)', width: 3 * s, alpha, rough: 0.4,
  });
  strokePath(ctx, [[x + 120 * s, y + 46 * s], [x + 126 * s, y + 122 * s]], {
    color: 'rgba(248,248,242,0.24)', width: 3 * s, alpha, rough: 0.4,
  });
  // laptop
  const lw = 74 * s;
  const lh = 46 * s;
  strokePath(ctx, [[x + 20 * s, y + 46 * s], [x + 20 * s, y + 46 * s - lh], [x + 20 * s + lw, y + 46 * s - lh], [x + 20 * s + lw, y + 46 * s]], {
    color: active > 0.01 ? accent : col, width: 3.4 * s, alpha, rough: 0.5,
  });
  line(ctx, x + 14 * s, y + 49 * s, x + 100 * s, y + 49 * s, {
    color: active > 0.01 ? accent : col, width: 4 * s, alpha, rough: 0.3,
  });
  // screen glow is a flat tint, not a gradient
  if (active > 0.01) {
    ctx.save();
    ctx.globalAlpha *= 0.14 * active;
    ctx.fillStyle = accent;
    rr(ctx, x + 23 * s, y + 46 * s - lh + 3 * s, lw - 6 * s, lh - 6 * s, 4 * s);
    ctx.fill();
    ctx.restore();
  }
  // head + hair
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(x - 12 * s, y - 92 * s, 17 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = col;
  ctx.lineWidth = 3.4 * s;
  ctx.lineCap = 'round';
  // shoulder / neck
  strokePath(ctx, [[x - 12 * s, y - 74 * s], [x - 12 * s, y - 10 * s]], { color: col, width: 4 * s, alpha, rough: 0.4 });
  // arms to laptop
  const wig = Math.sin(tap) * 1.2 * s;
  strokePath(ctx, [
    [x - 12 * s, y - 54 * s], [x - 42 * s, y - 26 * s + wig], [x + 18 * s, y + 20 * s],
  ], { color: col, width: 3.8 * s, alpha, rough: 0.5 });
  strokePath(ctx, [
    [x - 12 * s, y - 54 * s], [x + 22 * s, y - 30 * s - wig], [x + 62 * s, y + 20 * s],
  ], { color: col, width: 3.8 * s, alpha, rough: 0.5 });
  ctx.restore();
}

// A chat card for the hook. Header, prompt bubble, reply metric.
export function chatCard(ctx, x, y, w, h, o = {}) {
  const {
    lang = 'English', color = C.cyan, prompt = '', promptFamily = F.display,
    promptSize = 46, promptAlpha = 0, replyAlpha = 0, reply = '', replyColor = C.fg,
    costAlpha = 0, cost = '', costColor = C.fg, waiting = 0, alpha = 1,
    dash = null, accent = true, t = 0, replySize = 72, replyNote = '', replyNoteAlpha = 0,
    headerAlpha = 1, caretAlpha = 0, caretPhase = 0,
  } = o;
  card(ctx, x, y, w, h, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 24, alpha,
    accent: accent ? color : null, accentW: 4, dash,
  });
  // header
  text(ctx, lang, x + 32, y + 66, {
    size: 58, weight: 500, color, alpha: alpha * headerAlpha, ls: -0.5,
  });
  // little language square
  ctx.save();
  ctx.globalAlpha *= alpha * headerAlpha;
  ctx.fillStyle = color;
  rr(ctx, x + w - 60, y + 34, 26, 26, 6);
  ctx.fill();
  ctx.restore();

  // prompt well
  card(ctx, x + 28, y + 92, w - 56, 128, {
    fill: C.well, stroke: 'rgba(248,248,242,0.10)', r: 14, alpha,
  });
  if (promptAlpha > 0.001) {
    const fam = promptFamily;
    text(ctx, prompt, x + 50, y + 156, {
      size: promptSize, weight: 400, family: fam, color: C.fg, alpha: promptAlpha,
      maxWidth: w - 100,
    });
  }
  if (caretAlpha > 0.001) {
    ctx.save();
    ctx.globalAlpha *= alpha * caretAlpha * (Math.sin(caretPhase * 7) > 0 ? 1 : 0.15);
    ctx.fillStyle = C.yellow;
    rr(ctx, x + 50, y + 128, 2.6, 42, 1.2);
    ctx.fill();
    ctx.restore();
  }

  // reply row
  const ry = y + 286;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = 'rgba(248,248,242,0.13)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + 28, ry - 18);
  ctx.lineTo(x + w - 28, ry - 18);
  ctx.stroke();
  ctx.restore();

  if (waiting > 0.001) {
    ctx.save();
    ctx.globalAlpha *= alpha * waiting;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    const cy = ry + 48;
    for (let i = 0; i < 3; i++) {
      const cx = x + 56 + i * 28;
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.globalAlpha = alpha * waiting * (0.25 + 0.75 * Math.max(0, Math.sin(t * 5 + i * 1.2)));
      ctx.stroke();
    }
    ctx.restore();
  }

  if (replyAlpha > 0.001) {
    text(ctx, reply, x + 36, ry + 72, {
      size: replySize, weight: 500, color: replyColor, alpha: replyAlpha, ls: -1,
    });
    if (replyNoteAlpha > 0.001) {
      text(ctx, replyNote, x + 36, ry + 124, {
        size: 40, weight: 400, color: C.muted, alpha: replyNoteAlpha,
      });
    }
  }

  // cost strip
  if (costAlpha > 0.001) {
    text(ctx, cost, x + 36, y + h - 38, {
      size: 44, weight: 500, color: costColor, alpha: costAlpha,
    });
  }
  return { x, y, w, h };
}

// ------------------------------------------------------------------ machine

// A plain building facade with a door, and a tiny tokenizer box at the sill.
export function frontDoor(ctx, cx, y, o = {}) {
  const {
    alpha = 1, boxAlpha = 1, labelAlpha = 0, questionAlpha = 0,
    focus = 0, labelText = 'tokenizer', signAlpha = 1,
    streamAlpha = 0, inputAlpha = 0, outputAlpha = 0,
  } = o;

  const bw = 940;
  const bh = 620;
  const x = cx - bw / 2;
  const top = y;
  const bottom = top + bh;
  const doorW = 320;
  const doorH = 390;
  const doorX = cx - doorW / 2;
  const doorY = bottom - doorH - 34;

  ctx.save();
  ctx.globalAlpha *= alpha;

  // a grounded forecourt, not a floating facade
  ctx.save();
  ctx.globalAlpha *= 0.55;
  ctx.fillStyle = C.well;
  rr(ctx, x - 90, bottom + 34, bw + 180, 26, 4);
  ctx.fill();
  ctx.restore();

  // facade + cornice
  card(ctx, x, top, bw, bh, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.17)', r: 6, lw: 1.8,
  });
  card(ctx, x - 18, top - 20, bw + 36, 22, {
    fill: C.current, stroke: 'rgba(248,248,242,0.22)', r: 3, lw: 1.2,
  });
  card(ctx, x + 18, top + 16, bw - 36, 78, {
    fill: C.panel, stroke: 'rgba(248,248,242,0.12)', r: 2, lw: 1.1,
  });
  card(ctx, cx - 154, top + 34, 308, 42, {
    fill: C.well, stroke: 'rgba(248,248,242,0.14)', r: 3, lw: 1.1,
  });
  text(ctx, 'LLM', cx, top + 66, {
    size: 42, weight: 500, color: C.fg, align: 'center', ls: 9, alpha: signAlpha,
  });
  line(ctx, x + 18, top + 108, x + bw - 18, top + 108, {
    color: 'rgba(248,248,242,0.14)', width: 1.2, rough: 0.2,
  });

  // two banks of vertical fins; the portal sits in the gap
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const fx = side < 0
        ? x + 34 + i * 64
        : x + bw - 34 - 48 - i * 64;
      card(ctx, fx, top + 132, 48, bh - 190, {
        fill: i % 2 ? C.surface2 : C.panel,
        stroke: 'rgba(248,248,242,0.10)', r: 2, lw: 1,
      });
      line(ctx, fx + 11, top + 148, fx + 11, bottom - 78, {
        color: 'rgba(248,248,242,0.07)', width: 1.2, rough: 0.2,
      });
    }
    // three rails tie the fins together
    for (let j = 0; j < 3; j++) {
      const ry = top + 216 + j * 132;
      line(ctx, side < 0 ? x + 26 : doorX + doorW + 26, ry, side < 0 ? doorX - 26 : x + bw - 26, ry, {
        color: 'rgba(248,248,242,0.10)', width: 1.2, rough: 0.2,
      });
    }
  }

  // forecourt, receding toward the threshold
  ctx.save();
  ctx.globalAlpha *= 0.42;
  ctx.beginPath();
  ctx.moveTo(doorX - 70, bottom + 2);
  ctx.lineTo(doorX + doorW + 70, bottom + 2);
  ctx.lineTo(1720, 1000);
  ctx.lineTo(200, 1000);
  ctx.closePath();
  ctx.fillStyle = C.well;
  ctx.fill();
  ctx.restore();
  for (const [a, b] of [[doorX - 60, 220], [cx, cx], [doorX + doorW + 60, 1700]]) {
    line(ctx, a, bottom + 4, b, 1000, {
      color: 'rgba(248,248,242,0.06)', width: 1.2, rough: 0.2,
    });
  }
  line(ctx, 200, 1000, 1720, 1000, {
    color: 'rgba(248,248,242,0.10)', width: 1.2, rough: 0.2,
  });

  // the front door: deep frame, two leaves, a lit threshold
  card(ctx, doorX - 52, doorY - 56, doorW + 104, 14, {
    fill: C.current, stroke: 'rgba(248,248,242,0.30)', r: 2, lw: 1.2,
  });
  line(ctx, doorX - 34, doorY - 42, doorX + doorW + 34, doorY - 42, {
    color: 'rgba(248,248,242,0.16)', width: 1.2, rough: 0.2,
  });
  for (const lx of [doorX - 64, doorX + doorW + 56]) {
    card(ctx, lx, doorY + 40, 8, 54, {
      fill: C.yellow, stroke: null, r: 3, alpha: 0.55,
    });
  }
  card(ctx, doorX - 26, doorY - 28, doorW + 52, doorH + 54, {
    fill: C.current, stroke: 'rgba(248,248,242,0.28)', r: 4, lw: 1.4,
  });
  card(ctx, doorX - 10, doorY - 10, doorW + 20, doorH + 34, {
    fill: C.well, stroke: 'rgba(241,250,140,0.22)', r: 2, lw: 1.2,
  });
  // the reveal: four flat faces make the portal sit in the wall
  const poly = (pts, fill) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = 'rgba(248,248,242,0.11)';
    ctx.lineWidth = 1;
    ctx.stroke();
  };
  poly([[doorX - 26, doorY - 28], [doorX, doorY], [doorX, doorY + doorH], [doorX - 26, doorY + doorH + 26]], C.panel);
  poly([[doorX + doorW + 26, doorY - 28], [doorX + doorW, doorY], [doorX + doorW, doorY + doorH], [doorX + doorW + 26, doorY + doorH + 26]], C.panel);
  poly([[doorX - 26, doorY - 28], [doorX, doorY], [doorX + doorW, doorY], [doorX + doorW + 26, doorY - 28]], C.current);
  card(ctx, doorX - 28, doorY + doorH + 2, doorW + 56, 9, {
    fill: C.yellow, stroke: null, r: 1, alpha: 0.52,
  });

  const pw = doorW / 2 - 7;
  card(ctx, doorX, doorY, pw, doorH, {
    fill: C.panel, stroke: 'rgba(248,248,242,0.17)', r: 2, lw: 1.2,
  });
  card(ctx, doorX + doorW - pw, doorY, pw, doorH, {
    fill: C.panel, stroke: 'rgba(248,248,242,0.17)', r: 2, lw: 1.2,
  });
  for (const px of [doorX + 16, doorX + doorW - pw + 16]) {
    card(ctx, px, doorY + 24, pw - 32, 142, {
      fill: C.well, stroke: 'rgba(248,248,242,0.11)', r: 2, lw: 1,
    });
    card(ctx, px, doorY + 200, pw - 32, 148, {
      fill: C.well, stroke: 'rgba(248,248,242,0.11)', r: 2, lw: 1,
    });
  }
  line(ctx, cx, doorY + 3, cx, doorY + doorH - 3, {
    color: 'rgba(248,248,242,0.26)', width: 1.6, rough: 0.2,
  });
  card(ctx, cx + 18, doorY + 208, 7, 58, {
    fill: C.yellow, stroke: null, r: 3, alpha: 0.82,
  });

  // three stone steps
  for (let i = 0; i < 3; i++) {
    const w = 580 - i * 64;
    card(ctx, cx - w / 2, bottom + 2 + i * 18, w, 18, {
      fill: i % 2 ? C.surface2 : C.panel,
      stroke: 'rgba(248,248,242,0.16)', r: 2, lw: 1,
    });
  }

  // conveyor of characters into the machine
  if (streamAlpha > 0.001) {
    line(ctx, 220, 900, 1700, 900, {
      color: 'rgba(248,248,242,0.18)', width: 2, alpha: streamAlpha, rough: 0.2,
    });
    const glyphs = [
      { g: 'A', f: F.display, c: C.cyan },
      { g: '好', f: SCRIPT.cjk, c: C.muted },
      { g: 'م', f: SCRIPT.arabic, c: C.muted },
      { g: 'अ', f: SCRIPT.deva, c: C.muted },
    ];
    glyphs.forEach((gl, i) => {
      const q = clamp(inputAlpha * 1.8 - i * 0.08);
      if (q <= 0) return;
      const gx = 240 + i * 168;
      card(ctx, gx, 806, 110, 86, {
        fill: C.surface, stroke: 'rgba(248,248,242,0.19)', r: 8, lw: 1.2, alpha: q,
      });
      text(ctx, gl.g, gx + 55, 862, {
        size: 44, weight: 400, family: gl.f, color: gl.c, align: 'center', alpha: q,
      });
    });
    arrow(ctx, 858, 842, 866, 842, {
      color: C.muted, width: 2, alpha: inputAlpha, progress: inputAlpha, head: 6,
    });
    const cols = [C.cyan, C.purple, C.yellow, C.orange, C.green, C.pink];
    for (let i = 0; i < 6; i++) {
      const q = clamp(outputAlpha * 1.8 - i * 0.06);
      if (q <= 0) continue;
      card(ctx, 1092 + i * 86, 820, 66, 52, {
        fill: cols[i], stroke: null, r: 5, alpha: q * 0.88,
      });
    }
    arrow(ctx, 1060, 846, 1084, 846, {
      color: C.green, width: 2, alpha: outputAlpha, progress: outputAlpha, head: 8,
    });
  }

  // the tiny machine at the threshold
  const mw = 180;
  const mh = 120;
  const mx = cx - mw / 2;
  const my = 900 - mh;
  card(ctx, mx, my, mw, mh, {
    fill: C.surface2,
    stroke: focus > 0.5 ? C.yellow : 'rgba(248,248,242,0.42)',
    r: 8, lw: 2.2, alpha: boxAlpha,
  });
  card(ctx, mx + 30, my - 10, mw - 60, 14, {
    fill: C.current, stroke: 'rgba(248,248,242,0.30)', r: 3, lw: 1, alpha: boxAlpha,
  });
  card(ctx, mx + 24, my + 24, mw - 48, 18, {
    fill: C.bg, stroke: 'rgba(248,248,242,0.28)', r: 3, lw: 1, alpha: boxAlpha,
  });
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.globalAlpha *= boxAlpha * 0.9;
    ctx.fillStyle = i === 1 ? C.yellow : C.current;
    rr(ctx, mx + 54 + i * 26, my + 52, 16, 12, 2);
    ctx.fill();
    ctx.restore();
  }
  line(ctx, mx + mw - 30, my + 18, mx + mw - 30, my - 6, {
    color: 'rgba(248,248,242,0.45)', width: 2.2, alpha: boxAlpha, rough: 0.2,
  });
  ctx.save();
  ctx.globalAlpha *= boxAlpha;
  ctx.fillStyle = C.green;
  ctx.beginPath();
  ctx.arc(mx + mw - 18, my + 80, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (questionAlpha > 0.001) {
    text(ctx, '?', mx + mw - 16, my + 78, {
      size: 48, weight: 500, color: C.yellow, align: 'right', alpha: questionAlpha,
    });
  }

  // label with a leader
  if (labelAlpha > 0.001) {
    line(ctx, mx + mw - 4, my + mh - 12, mx + mw + 92, my + mh + 30, {
      color: 'rgba(241,250,140,0.55)', width: 1.8, alpha: labelAlpha * 0.85, rough: 0.2,
    });
    text(ctx, labelText, mx + mw + 104, my + mh + 52, {
      size: 56, weight: 500, color: C.yellow, alpha: labelAlpha,
    });
  }

  // focus brackets
  if (focus > 0.01) {
    const m = 18 * focus;
    strokePath(ctx, [[mx - 8 - m, my - 8], [mx - 8, my - 8], [mx - 8, my - 8 - m]], {
      color: C.yellow, width: 3, alpha: focus, rough: 0,
    });
    strokePath(ctx, [[mx + mw + 8, my - 8], [mx + mw + 8 + m, my - 8], [mx + mw + 8 + m, my - 8 - m]], {
      color: C.yellow, width: 3, alpha: focus, rough: 0,
    });
    strokePath(ctx, [[mx - 8, my + mh + 8], [mx - 8 - m, my + mh + 8], [mx - 8 - m, my + mh + 8 + m]], {
      color: C.yellow, width: 3, alpha: focus, rough: 0,
    });
    strokePath(ctx, [[mx + mw + 8, my + mh + 8], [mx + mw + 8 + m, my + mh + 8], [mx + mw + 8 + m, my + mh + 8 + m]], {
      color: C.yellow, width: 3, alpha: focus, rough: 0,
    });
  }
  ctx.restore();
  return { x, y: top, w: bw, h: bh, door: { x: doorX, y: doorY, w: doorW, h: doorH }, box: { x: mx, y: my, w: mw, h: mh } };
}

// ------------------------------------------------------------------ tokens

export function tokenBlock(ctx, x, y, w, h, o = {}) {
  const { color = C.cyan, alpha = 1, label = null, size = 52, textColor = C.bg, r = 8, stroke = null } = o;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
  if (label) {
    text(ctx, label, x + w / 2, y + h / 2 + size * 0.02, {
      size, weight: 600, color: textColor, align: 'center', baseline: 'middle', alpha, ls: -0.5,
    });
  }
}

export function byteCell(ctx, x, y, w, h, o = {}) {
  const { color = C.muted, alpha = 1, r = 4, fill = true } = o;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = color;
    ctx.fill();
  } else {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  ctx.restore();
}

// English word -> 2 tokens; Tamil word -> byte shards.
export function wordTokenCompare(ctx, o = {}) {
  const {
    a1 = 0, a2 = 0, a3 = 0, a4 = 0, size = 74,
    x1 = 260, x2 = 1120,
  } = o;
  // left: understanding
  text(ctx, 'understanding', x1, 360, { size, weight: 500, color: C.fg, alpha: a1, ls: -1 });
  const under = 330;
  const standing = 430;
  tokenBlock(ctx, x1, 406, under, 86, { color: C.cyan, alpha: a1, label: 'under', size: 46 });
  tokenBlock(ctx, x1 + under + 14, 406, standing, 86, { color: C.cyan, alpha: a1, label: 'standing', size: 46 });
  text(ctx, '2 tokens', x1 + 2, 556, { size: 44, color: C.cyan, alpha: a2 });
  text(ctx, 'English', x1, 292, { size: 44, color: C.muted, alpha: a1 });

  // right: Tamil word, 9 byte fragments
  text(ctx, 'வீடு', x2, 366, { size: 88, family: SCRIPT.tamil, color: C.fg, alpha: a3 });
  text(ctx, 'Tamil', x2, 250, { size: 44, color: C.muted, alpha: a3 });
  const cw = 34;
  const gap = 7;
  for (let i = 0; i < 9; i++) {
    const q = clamp((a4 - i * 0.045) * 2.2);
    byteCell(ctx, x2 + i * (cw + gap), 414, cw, 72, { color: i % 3 === 0 ? C.orange : C.red, alpha: q * 0.92 });
  }
  text(ctx, '8–10 byte pieces', x2 + 2, 556, { size: 44, color: C.orange, alpha: a4 });
  // a small broken bracket between the word and its shards
  bracket(ctx, x2, x2 + 9 * (cw + gap) - gap, 396, {
    color: 'rgba(255,184,108,0.45)', alpha: a4 * 0.9, progress: a4,
  });
}

// A strip of tokens for a sentence, 8 vs 32 cells.
export function sentenceTokenStrips(ctx, o = {}) {
  const {
    x = 320, y = 420, w = 1280, alpha = 0, countA = 8, countB = 32,
    labelA = 'English', labelB = 'Tamil', colorA = C.cyan, colorB = C.orange,
  } = o;
  const cw = 22;
  const gap = 8;
  // A
  text(ctx, labelA, x, y - 62, { size: 44, color: colorA, alpha });
  for (let i = 0; i < countA; i++) {
    const q = clamp(alpha * 1.8 - i * 0.025);
    byteCell(ctx, x + i * (cw + gap), y, cw, 62, { color: colorA, alpha: q * 0.9 });
  }
  // B, four times as many
  text(ctx, labelB, x, y + 160, { size: 44, color: colorB, alpha });
  for (let i = 0; i < countB; i++) {
    const q = clamp(alpha * 1.8 - i * 0.018);
    byteCell(ctx, x + i * (cw + gap), y + 222, cw, 62, { color: i % 3 === 0 ? C.red : colorB, alpha: q * 0.9 });
  }
  // bracket
  bracket(ctx, x, x + countB * (cw + gap) - gap, y + 320, {
    color: 'rgba(248,248,242,0.30)', alpha, progress: alpha,
  });
  text(ctx, 'same content · 4× tokens', x, y + 380, { size: 56, color: C.fg, alpha });
}

// ------------------------------------------------------------------ merges

// One merge rule card. The workhorse of the BPE section.
export function mergeCard(ctx, x, y, w, h, o = {}) {
  const {
    left = 'T', right = 'H', result = 'TH', step = null, color = C.yellow,
    alpha = 1, size = 46, resultColor = null, accent = true, dim = 0, contentDx = 0,
    family = F.display,
  } = o;
  card(ctx, x, y, w, h, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.15)', r: 16, alpha,
    accent: accent ? color : null, accentW: 4,
  });
  const cy = y + h / 2 + size * 0.02;
  let cx = x + 30 + contentDx;
  if (step !== null) {
    text(ctx, step, cx, cy, {
      size: 40, weight: 600, color, alpha: alpha * 0.9, baseline: 'middle',
    });
    cx += measure(ctx, String(step), 40, 600, F.display) + 26;
  }
  const tw = measure(ctx, left, size, 500, family);
  text(ctx, left, cx, cy, { size, weight: 500, color: C.fg, alpha, baseline: 'middle', family });
  cx += tw + 14;
  text(ctx, '+', cx, cy, { size: size * 0.8, weight: 400, color: C.muted, alpha, baseline: 'middle', family });
  cx += measure(ctx, '+', size * 0.8, 400, family) + 14;
  text(ctx, right, cx, cy, { size, weight: 500, color: C.fg, alpha, baseline: 'middle', family });
  cx += measure(ctx, right, size, 500, family) + 20;
  text(ctx, '→', cx, cy, { size: size * 0.9, weight: 400, color: C.muted, alpha, baseline: 'middle', family });
  cx += measure(ctx, '→', size * 0.9, 400, family) + 20;
  text(ctx, result, cx, cy, {
    size, weight: 600, color: resultColor || color, alpha, baseline: 'middle', ls: -0.5, family,
  });
  if (dim > 0) {
    ctx.save();
    ctx.globalAlpha *= dim * 0.45;
    ctx.fillStyle = C.bg;
    rr(ctx, x, y, w, h, 16);
    ctx.fill();
    ctx.restore();
  }
}

// A growing stack of merge rules, top card at y.
export function mergeStack(ctx, x, y, w, cards, o = {}) {
  const { rowH = 92, gap = 10, alpha = 1 } = o;
  cards.forEach((c, i) => {
    if (!c || c.a <= 0.001) return;
    const yy = y + i * (rowH + gap);
    mergeCard(ctx, x, yy, w, rowH, {
      left: c.left, right: c.right, result: c.result, step: c.step,
      color: c.color || C.purple, alpha: alpha * c.a, size: 44,
      resultColor: c.resultColor || c.color || C.purple,
    });
  });
}

// The dictionary as a grid of slots, with a partial fill.
export function shelf(ctx, x, y, w, h, o = {}) {
  const {
    cols = 32, rows = 8, fill = 1, alpha = 1, focusFrom = 0, focusColor = C.orange,
    color = C.cyan, gap = 4, r = 3, dimUnfilled = 0.16, splitCol = null,
  } = o;
  const cw = (w - gap * (cols - 1)) / cols;
  const ch = (h - gap * (rows - 1)) / rows;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const idx = j * cols + i;
      const q = clamp(fill * cols * rows - idx);
      const focus = splitCol !== null ? i >= splitCol : idx >= focusFrom;
      ctx.save();
      ctx.globalAlpha *= alpha;
      if (q > 0.01) {
        ctx.fillStyle = focus ? focusColor : color;
        ctx.globalAlpha *= q * (focus ? 0.9 : 0.72);
      } else {
        ctx.fillStyle = C.fg;
        ctx.globalAlpha *= dimUnfilled * alpha;
      }
      rr(ctx, x + i * (cw + gap), y + j * (ch + gap), cw, ch, r);
      ctx.fill();
      ctx.restore();
    }
  }
  // shelf lines to read as a physical rack
  ctx.save();
  ctx.globalAlpha *= alpha * 0.28;
  ctx.strokeStyle = C.fg;
  ctx.lineWidth = 1.2;
  for (let j = 1; j < rows; j++) {
    const yy = y + j * (ch + gap) - gap / 2;
    ctx.beginPath();
    ctx.moveTo(x - 8, yy);
    ctx.lineTo(x + w + 8, yy);
    ctx.stroke();
  }
  ctx.restore();
}

export function receipt(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, titleAlpha = 0, nameAlpha = 0, totalAlpha = 0 } = o;
  card(ctx, x, y, w, h, { fill: C.surface, stroke: 'rgba(248,248,242,0.16)', r: 8, alpha });
  // torn edge
  ctx.save();
  ctx.globalAlpha *= alpha * 0.4;
  ctx.strokeStyle = C.fg;
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 9; i++) {
    const xx = x + 20 + i * ((w - 40) / 8);
    ctx.beginPath();
    ctx.arc(xx, y + h, 6, Math.PI, 0);
    ctx.stroke();
  }
  ctx.restore();
  text(ctx, 'TOKENIZATION TAX', x + 36, y + 64, {
    size: 42, weight: 600, color: C.red, alpha: titleAlpha, ls: 2,
  });
  line(ctx, x + 36, y + 92, x + w - 36, y + 92, {
    color: 'rgba(248,248,242,0.18)', width: 1.4, alpha: titleAlpha, rough: 0.2,
  });
  text(ctx, 'same question', x + 36, y + 166, {
    size: 44, color: C.muted, alpha: nameAlpha,
  });
  text(ctx, 'same AI', x + 36, y + 232, {
    size: 44, color: C.muted, alpha: nameAlpha,
  });
  text(ctx, 'Tamil', x + 36, y + 326, {
    size: 44, color: C.orange, alpha: nameAlpha,
  });
  text(ctx, '4×', x + w - 36, y + 326, {
    size: 110, weight: 500, color: C.red, align: 'right', alpha: totalAlpha, ls: -2,
  });
  text(ctx, 'the tokens', x + 36, y + 386, {
    size: 40, color: C.muted, alpha: totalAlpha,
  });
}

export function balanceScale(ctx, cx, cy, o = {}) {
  const { alpha = 1, tilt = 0, leftAlpha = 0, rightAlpha = 0, labelAlpha = 0 } = o;
  const ang = tilt * 0.16;
  const px = cx + 380 * Math.cos(Math.PI + ang);
  const py = cy + 380 * Math.sin(Math.PI + ang) - 160;
  const qx = cx + 380 * Math.cos(ang);
  const qy = cy + 380 * Math.sin(ang) - 160;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // stand
  strokePath(ctx, [[cx, cy + 210], [cx, cy - 40]], { color: 'rgba(248,248,242,0.46)', width: 5, rough: 0.4 });
  strokePath(ctx, [[cx - 130, cy + 210], [cx + 130, cy + 210]], { color: 'rgba(248,248,242,0.46)', width: 5, rough: 0.4 });
  // beam
  line(ctx, px, py, qx, qy, { color: 'rgba(248,248,242,0.62)', width: 5, rough: 0.3 });
  // strings + pans
  for (const [x, y, a] of [[px, py, leftAlpha], [qx, qy, rightAlpha]]) {
    line(ctx, x, y, x, y + 62, { color: 'rgba(248,248,242,0.32)', width: 2, alpha: a, rough: 0.2 });
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.strokeStyle = C.fg;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y + 62, 92, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  if (labelAlpha > 0.001) {
    text(ctx, 'balance the data', cx, cy + 300, {
      size: 56, weight: 500, color: C.fg, align: 'center', alpha: labelAlpha,
    });
  }
  return { px, py, qx, qy };
}

export function questionPanel(ctx, x, y, w, h, o = {}) {
  const {
    kicker = 'Classical BPE', question = 'Who is most popular?', color = C.muted,
    alpha = 1, qAlpha = 0, accent = true, family = F.display, size = 62,
  } = o;
  card(ctx, x, y, w, h, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.14)', r: 22, alpha,
    accent: accent ? color : null, accentW: 4,
  });
  text(ctx, kicker, x + 36, y + 66, { size: 40, weight: 500, color, alpha, ls: 1 });
  text(ctx, question, x + 36, y + 160, {
    size, weight: 500, color: C.fg, alpha: qAlpha, family, maxWidth: w - 72,
  });
}

export function algorithmPanel(ctx, x, y, w, o = {}) {
  const {
    alpha = 1, row2 = 0, row3 = 0, highlight = 0, title = 'every merge step',
  } = o;
  card(ctx, x, y, w, 360, { fill: C.well, stroke: 'rgba(248,248,242,0.16)', r: 18, alpha });
  text(ctx, title, x + 32, y + 58, { size: 40, color: C.muted, alpha, family: SCRIPT.mono, ls: 1 });
  text(ctx, 'Classical', x + 32, y + 132, { size: 44, weight: 600, color: C.muted, alpha });
  text(ctx, 'most frequent pair', x + 240, y + 132, {
    size: 44, color: C.fg, alpha: clamp(row2), family: F.display,
  });
  text(ctx, 'Parity-Aware', x + 32, y + 232, { size: 44, weight: 600, color: C.green, alpha: clamp(row3) });
  text(ctx, 'pair that helps', x + 240, y + 232, {
    size: 44, color: C.fg, alpha: clamp(row3),
  });
  text(ctx, 'the worst language', x + 240, y + 288, {
    size: 44, color: C.green, alpha: clamp(row3),
  });
  if (highlight > 0.001) {
    bracket(ctx, x + 220, x + w - 44, y + 308, {
      color: C.green, width: 2, alpha: highlight, progress: highlight,
    });
  }
}

export function scoreboard(ctx, x, y, w, rows, o = {}) {
  const {
    alpha = 1, rowH = 58, labelW = 220, barW = 620, focus = null,
    focusAt = 0, title = 'compression · relative', titleAlpha = 0,
  } = o;
  if (titleAlpha > 0.001) {
    text(ctx, title, x, y - 36, { size: 40, color: C.muted, alpha: titleAlpha });
  }
  rows.forEach((r, i) => {
    const yy = y + i * rowH;
    const isFocus = focus && r.name === focus;
    const col = isFocus ? C.orange : langColor(r.name);
    const a = alpha * (r.a ?? 1);
    text(ctx, r.name, x, yy + rowH * 0.5 + 4, {
      size: 42, weight: isFocus ? 600 : 400, color: isFocus ? C.orange : C.muted,
      alpha: a, baseline: 'middle',
    });
    // track
    ctx.save();
    ctx.globalAlpha *= a * 0.35;
    ctx.fillStyle = 'rgba(248,248,242,0.10)';
    rr(ctx, x + labelW, yy + 12, barW, rowH - 24, 6);
    ctx.fill();
    ctx.restore();
    const bw = barW * clamp(r.frac);
    ctx.save();
    ctx.globalAlpha *= a * (isFocus ? 0.95 : 0.55);
    ctx.fillStyle = col;
    rr(ctx, x + labelW, yy + 12, Math.max(8, bw), rowH - 24, 6);
    ctx.fill();
    ctx.restore();
    if (r.tag) {
      text(ctx, r.tag, x + labelW + Math.max(8, bw) + 16, yy + rowH * 0.5 + 2, {
        size: 40, color: isFocus ? C.orange : C.muted, alpha: a * 0.85, baseline: 'middle',
      });
    }
  });
  if (focus && focusAt > 0.001) {
    const idx = rows.findIndex((r) => r.name === focus);
    if (idx >= 0) {
      const yy = y + idx * rowH;
      bracket(ctx, x + labelW - 10, x + labelW + barW + 10, yy + rowH, {
        color: C.orange, width: 2.4, alpha: focusAt, progress: focusAt,
      });
    }
  }
}

export function shareFan(ctx, cx, cy, o = {}) {
  const {
    alpha = 0, cardAlpha = 0, nodes = ['Malayalam', 'Hindi', 'English', 'Bengali'],
    focus = 'Tamil', a = 0,
  } = o;
  // central merge card
  mergeCard(ctx, cx - 220, cy - 90, 440, 100, {
    left: 'வீ', right: 'டு', result: 'வீடு', step: null, color: C.orange,
    alpha: cardAlpha, size: 44, resultColor: C.orange, family: SCRIPT.tamil,
  });
  const positions = [
    [cx - 620, cy - 260], [cx + 620, cy - 260],
    [cx - 620, cy + 210], [cx + 620, cy + 210],
  ];
  nodes.forEach((n, i) => {
    const [nx, ny] = positions[i];
    const q = clamp(a * 1.8 - i * 0.14);
    const isEn = n === 'English';
    const col = isEn ? C.cyan : C.muted;
    arrow(ctx, cx + (i % 2 ? 200 : -200), cy + (i < 2 ? -44 : 44), nx + (i % 2 ? -96 : 96), ny, {
      color: col, width: 2.4, progress: q, head: 12, curve: i < 2 ? -34 : 34,
    });
    pill(ctx, nx + (i % 2 ? -96 : 96), ny, n, {
      size: 42, color: col, bg: C.surface, padX: 20, padY: 12,
      align: i % 2 ? 'right' : 'left', alpha: q, stroke: 'rgba(248,248,242,0.16)',
    });
  });
  text(ctx, 'one merge, applied to every language', cx, cy + 188, {
    size: 48, color: C.fg, align: 'center', alpha,
  });
  return { cx, cy };
}

// ------------------------------------------------------------------ classroom

function student(ctx, x, y, o = {}) {
  const {
    color = C.muted, alpha = 1, hand = 0, focus = 0, deskW = 190,
  } = o;
  const col = focus > 0.5 ? C.orange : color;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // desk
  strokePath(ctx, [[x - deskW / 2, y + 44], [x + deskW / 2, y + 44]], {
    color: 'rgba(248,248,242,0.30)', width: 3.2, rough: 0.4,
  });
  strokePath(ctx, [[x - deskW / 2 + 12, y + 44], [x - deskW / 2 + 6, y + 104]], {
    color: 'rgba(248,248,242,0.18)', width: 2.4, rough: 0.4,
  });
  strokePath(ctx, [[x + deskW / 2 - 12, y + 44], [x + deskW / 2 - 6, y + 104]], {
    color: 'rgba(248,248,242,0.18)', width: 2.4, rough: 0.4,
  });
  // head
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(x, y - 22, 20, 0, Math.PI * 2);
  ctx.fill();
  // body
  strokePath(ctx, [[x, y - 2], [x, y + 40]], { color: col, width: 4.2, alpha, rough: 0.3 });
  // raised hand
  if (hand > 0.01) {
    const h = 90 * hand;
    strokePath(ctx, [[x + 10, y + 8], [x + 10, y + 8 - h]], {
      color: focus > 0.5 ? C.orange : C.yellow, width: 3.2, alpha, rough: 0.3,
    });
    strokePath(ctx, [[x + 10, y + 8 - h], [x + 2, y - 2 - h]], {
      color: focus > 0.5 ? C.orange : C.yellow, width: 2.6, alpha, rough: 0.2,
    });
    strokePath(ctx, [[x + 10, y + 8 - h], [x + 18, y - 2 - h]], {
      color: focus > 0.5 ? C.orange : C.yellow, width: 2.6, alpha, rough: 0.2,
    });
  }
  ctx.restore();
}

export function classroom(ctx, o = {}) {
  const {
    alpha = 1, mode = 'classical', focus = -1, raise = -1, teacherLine = 0,
    level = 0, levelLine = 0, teacherX = 330, teacherY = 640,
  } = o;
  // floor line
  line(ctx, 200, 940, 1720, 940, { color: 'rgba(248,248,242,0.14)', width: 1.6, alpha, rough: 0.2 });
  // teacher
  ctx.save();
  ctx.globalAlpha *= alpha;
  const tx = teacherX;
  const ty = teacherY;
  ctx.fillStyle = C.fg;
  ctx.beginPath();
  ctx.arc(tx, ty - 150, 23, 0, Math.PI * 2);
  ctx.fill();
  strokePath(ctx, [[tx, ty - 126], [tx, ty - 28]], { color: C.fg, width: 5, alpha, rough: 0.3 });
  strokePath(ctx, [[tx, ty - 108], [tx - 56, ty - 56]], { color: C.fg, width: 4, alpha, rough: 0.4 });
  strokePath(ctx, [[tx, ty - 108], [tx + 84, ty - 70]], { color: C.fg, width: 4, alpha, rough: 0.4 });
  strokePath(ctx, [[tx, ty - 28], [tx - 28, ty + 50]], { color: C.fg, width: 4.4, alpha, rough: 0.3 });
  strokePath(ctx, [[tx, ty - 28], [tx + 28, ty + 50]], { color: C.fg, width: 4.4, alpha, rough: 0.3 });
  // pointer
  line(ctx, tx + 84, ty - 70, tx + 220, ty - 110, { color: C.yellow, width: 2.4, alpha: alpha * teacherLine, rough: 0.2 });
  ctx.restore();
  text(ctx, 'teacher', tx, ty + 100, { size: 40, color: C.muted, align: 'center', alpha });

  // 2 rows x 4 columns, back row at y=430, front at y=760
  const xs = [820, 1050, 1280, 1510];
  const ys = [430, 760];
  let k = 0;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) {
      const isFocus = focus === k;
      const hand = raise === k ? 1 : (mode === 'classical' && k === 0 ? 0.55 : 0);
      student(ctx, xs[c], ys[r], {
        alpha, color: C.muted, hand, focus: isFocus ? 1 : 0,
      });
      if (isFocus) {
        // focus bracket around the student
        const bx = xs[c] - 120;
        const by = ys[r] - 160;
        ctx.save();
        ctx.globalAlpha *= alpha;
        ctx.strokeStyle = C.orange;
        ctx.lineWidth = 2.2;
        ctx.setLineDash([7, 7]);
        rr(ctx, bx, by, 240, 210, 12);
        ctx.stroke();
        ctx.restore();
      }
      k++;
    }
  }
  // teacher gaze line to focus student
  if (focus >= 0 && teacherLine > 0.01) {
    const r = Math.floor(focus / 4);
    const c = focus % 4;
    line(ctx, tx + 30, ty - 160, xs[c], ys[r] - 40, {
      color: C.yellow, width: 1.8, alpha: alpha * teacherLine * 0.55, rough: 0.2, dash: [6, 8],
    });
  }
  // level line across all students
  if (levelLine > 0.001) {
    line(ctx, 720, 590, 1640, 590, {
      color: C.green, width: 2.4, alpha: alpha * levelLine, rough: 0.2, dash: [10, 8],
    });
    text(ctx, 'same level', 1680, 602, {
      size: 42, color: C.green, alpha: alpha * levelLine,
    });
  }
}

// ------------------------------------------------------------------ data art

export function byteGrid(ctx, x, y, size, o = {}) {
  const { alpha = 1, cells = 16, gap = 4, highlight = [], color = C.muted, focusColor = C.yellow } = o;
  const cw = (size - gap * (cells - 1)) / cells;
  for (let j = 0; j < cells; j++) {
    for (let i = 0; i < cells; i++) {
      ctx.save();
      ctx.globalAlpha *= alpha * 0.38;
      ctx.fillStyle = color;
      rr(ctx, x + i * (cw + gap), y + j * (cw + gap), cw, cw, 2.5);
      ctx.fill();
      ctx.restore();
    }
  }
  highlight.forEach(([i, j], n) => {
    ctx.save();
    ctx.globalAlpha *= alpha * 0.95;
    ctx.fillStyle = focusColor;
    rr(ctx, x + i * (cw + gap), y + j * (cw + gap), cw, cw, 2.5);
    ctx.fill();
    ctx.restore();
  });
}

export function glyphByteCard(ctx, cx, cy, o = {}) {
  const {
    glyph = 'A', family = F.display, bytes = 1, alpha = 1, color = C.cyan,
    glyphSize = 88, label = '',
  } = o;
  text(ctx, glyph, cx, cy - 10, {
    size: glyphSize, weight: 400, family, color: C.fg, align: 'center', alpha,
  });
  const cw = 38;
  const gap = 8;
  const total = bytes * cw + (bytes - 1) * gap;
  for (let i = 0; i < bytes; i++) {
    byteCell(ctx, cx - total / 2 + i * (cw + gap), cy + 46, cw, 30, { color, alpha });
  }
  text(ctx, `${bytes} byte${bytes > 1 ? 's' : ''}`, cx, cy + 140, {
    size: 44, color, align: 'center', alpha,
  });
  if (label) {
    text(ctx, label, cx, cy + 196, { size: 40, color: C.muted, align: 'center', alpha });
  }
}

export function parallelTable(ctx, o = {}) {
  const {
    x = 320, y = 240, w = 1280, rows = 8, alpha = 1, rowAlpha = 0, highlight = 4,
    colLabels = ['English', 'Tamil', 'Korean'], highlightAlpha = 0,
  } = o;
  const colW = w / 3;
  colLabels.forEach((l, i) => {
    text(ctx, l, x + i * colW + 14, y - 30, { size: 42, color: i === 1 ? C.orange : C.muted, alpha });
  });
  for (let r = 0; r < rows; r++) {
    const yy = y + r * 74;
    const isHi = r === highlight;
    const a = isHi ? highlightAlpha : rowAlpha;
    if (isHi) {
      ctx.save();
      ctx.globalAlpha *= highlightAlpha * 0.16;
      ctx.fillStyle = C.yellow;
      rr(ctx, x - 12, yy - 16, w + 24, 62, 8);
      ctx.fill();
      ctx.restore();
      card(ctx, x - 12, yy - 16, w + 24, 62, {
        fill: null, stroke: 'rgba(241,250,140,0.55)', lw: 1.8, r: 8, alpha: highlightAlpha,
      });
    }
    for (let c = 0; c < 3; c++) {
      sentenceLines(ctx, x + c * colW + 14, yy + 10, colW - 52, 2, {
        color: c === 0 ? 'rgba(139,233,253,0.62)' : c === 1 ? 'rgba(255,184,108,0.62)' : 'rgba(184,185,197,0.5)',
        alpha: a, gap: 18, lw: 3.2,
      });
    }
    if (isHi) {
      text(ctx, '42', x - 58, yy + 30, {
        size: 40, weight: 600, color: C.yellow, align: 'right', alpha: highlightAlpha,
      });
    }
  }
  text(ctx, 'one meaning, aligned across languages', x + w / 2, y + rows * 74 + 40, {
    size: 44, color: C.muted, align: 'center', alpha: clamp(highlightAlpha),
  });
}

export function sentenceStack(ctx, cx, cy, o = {}) {
  const { alpha = 1, count = 18, spread = 1, labelAlpha = 0 } = o;
  // stacked line cards, each offset
  for (let i = count - 1; i >= 0; i--) {
    const q = i / count;
    const yy = cy - i * 9 * spread;
    const ww = 460 + (i % 3) * 18;
    ctx.save();
    ctx.globalAlpha *= alpha * (0.55 + q * 0.4);
    ctx.fillStyle = i % 2 ? '#343747' : C.surface;
    rr(ctx, cx - ww / 2 + (i % 4) * 4, yy, ww, 40, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(248,248,242,0.24)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
    sentenceLines(ctx, cx - ww / 2 + 22, yy + 18, ww - 44, 1, {
      color: 'rgba(248,248,242,0.48)', alpha: alpha * (0.4 + q * 0.5), lw: 2.2,
    });
  }
  if (labelAlpha > 0.001) {
    text(ctx, '≈1,000 sentences', cx, cy + 110, {
      size: 44, color: C.muted, align: 'center', alpha: labelAlpha,
    });
  }
}

export function hybridBar(ctx, x, y, w, o = {}) {
  const { alpha = 1, split = 0.5, knobAlpha = 0, labelAlpha = 0 } = o;
  const h = 54;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = 'rgba(248,248,242,0.10)';
  rr(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = C.muted;
  ctx.globalAlpha *= 0.55;
  rr(ctx, x, y, w * split, h, 10);
  ctx.fill();
  ctx.fillStyle = C.green;
  ctx.globalAlpha = alpha * 0.8;
  rr(ctx, x + w * split, y, w * (1 - split), h, 10);
  ctx.fill();
  ctx.restore();
  // split marker
  line(ctx, x + w * split, y - 16, x + w * split, y + h + 18, {
    color: C.fg, width: 2.4, alpha: alpha * Math.max(knobAlpha, 0.5), rough: 0.2,
  });
  if (knobAlpha > 0.001) {
    ctx.save();
    ctx.globalAlpha *= alpha * knobAlpha;
    ctx.fillStyle = C.fg;
    ctx.beginPath();
    ctx.arc(x + w * split, y + h / 2, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  text(ctx, 'global', x + 16, y + h / 2 + 2, {
    size: 42, color: C.bg, alpha: alpha * labelAlpha, baseline: 'middle',
  });
  text(ctx, 'parity', x + w - 16, y + h / 2 + 2, {
    size: 42, color: C.bg, alpha: alpha * labelAlpha, align: 'right', baseline: 'middle',
  });
  text(ctx, 'first half', x + w * 0.25, y + h + 56, {
    size: 42, color: C.muted, alpha: alpha * labelAlpha, align: 'center',
  });
  text(ctx, 'second half', x + w * 0.75, y + h + 56, {
    size: 42, color: C.muted, alpha: alpha * labelAlpha, align: 'center',
  });
}

export function windowStrip(ctx, x, y, cells, o = {}) {
  const {
    alpha = 1, gap = 8, cw = 54, ch = 74, tamilSlots = 0, capIndex = 6,
    capAlpha = 0, otherAlpha = 0, labelAlpha = 0,
  } = o;
  for (let i = 0; i < cells; i++) {
    const isTamil = i < tamilSlots;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = isTamil ? C.orange : (i === tamilSlots && otherAlpha > 0 ? C.cyan : C.surface);
    rr(ctx, x + i * (cw + gap), y, cw, ch, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(248,248,242,0.16)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
    if (i === tamilSlots && otherAlpha > 0.001) {
      ctx.save();
      ctx.globalAlpha *= alpha * otherAlpha;
      ctx.strokeStyle = C.cyan;
      ctx.lineWidth = 2; // the next language gets a clean cell, labeled outside
      rr(ctx, x + i * (cw + gap), y, cw, ch, 8);
      ctx.stroke();
      ctx.restore();
    }
  }
  if (capAlpha > 0.001) {
    line(ctx, x + capIndex * (cw + gap) - gap / 2, y - 20, x + capIndex * (cw + gap) - gap / 2, y + ch + 20, {
      color: C.red, width: 2.2, alpha: alpha * capAlpha, rough: 0.2, dash: [6, 6],
    });
    text(ctx, 'cap ≈ 1/15', x + capIndex * (cw + gap) - gap / 2, y + ch + 58, {
      size: 40, color: C.red, align: 'center', alpha: alpha * capAlpha,
    });
  }
  if (labelAlpha > 0.001) {
    text(ctx, 'last 100 merges', x, y - 34, { size: 42, color: C.muted, alpha: alpha * labelAlpha });
  }
}

export function fallbackBars(ctx, x, y, w, o = {}) {
  const { alpha = 1, a89 = 0, a40 = 0 } = o;
  const rows = [
    ['full parity', 0.89, a89, C.green],
    ['no translations', 0.40, a40, C.orange],
  ];
  rows.forEach(([label, frac, a, col], i) => {
    const yy = y + i * 150;
    text(ctx, label, x, yy - 16, { size: 44, color: C.muted, alpha });
    ctx.save();
    ctx.globalAlpha *= alpha * 0.35;
    ctx.fillStyle = 'rgba(248,248,242,0.10)';
    rr(ctx, x, yy + 10, w, 54, 8);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = col;
    rr(ctx, x, yy + 10, Math.max(8, w * frac * a), 54, 8);
    ctx.fill();
    ctx.restore();
    text(ctx, `${Math.round(frac * 100 * a)}%`, x + w + 22, yy + 56, {
      size: 56, weight: 500, color: col, alpha,
    });
  });
  text(ctx, 'drop in unfairness', x, y - 76, { size: 42, color: C.muted, alpha });
}

export function foundation(ctx, o = {}) {
  const { alpha = 1, crack = 0, buildAlpha = 0, labelAlpha = 0 } = o;
  const bx = 710;
  const by = 780;
  // tower
  ctx.save();
  ctx.globalAlpha *= alpha;
  card(ctx, bx, 270, 500, 510, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.18)', r: 10,
  });
  for (let i = 1; i < 6; i++) {
    line(ctx, bx + 20, 270 + i * 72, bx + 480, 270 + i * 72, {
      color: 'rgba(248,248,242,0.12)', width: 1.4, alpha, rough: 0.2,
    });
  }
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = 'rgba(139,233,253,0.20)';
    rr(ctx, bx + 44 + i * 108, 330, 60, 22, 3);
    ctx.fill();
  }
  ctx.restore();
  text(ctx, 'model', bx + 250, 242, { size: 42, color: C.muted, align: 'center', alpha });

  // foundation
  card(ctx, bx - 90, by, 680, 96, {
    fill: C.well, stroke: labelAlpha > 0 ? 'rgba(80,250,123,0.7)' : 'rgba(248,248,242,0.35)',
    r: 8, lw: 2, alpha: buildAlpha || alpha,
  });
  text(ctx, 'tokenizer', bx + 250, by + 62, {
    size: 52, weight: 500, color: C.fg, align: 'center', alpha: labelAlpha,
  });
  // crack
  if (crack > 0.001) {
    strokePath(ctx, [[bx + 250, by - 8], [bx + 238, by + 22], [bx + 270, by + 44], [bx + 250, by + 92]], {
      color: C.red, width: 3.6, alpha: crack, rough: 2.6,
    });
    strokePath(ctx, [[bx + 300, 300], [bx + 288, 390], [bx + 318, 470], [bx + 296, 620]], {
      color: C.red, width: 2.2, alpha: crack * 0.8, rough: 3.4,
    });
  }
}

export function gpuRig(ctx, x, y, o = {}) {
  const { alpha = 1, lit = 0, progress = 0 } = o;
  const racks = 3;
  const rw = 190;
  const rh = 330;
  for (let r = 0; r < racks; r++) {
    const rx = x + r * (rw + 34);
    card(ctx, rx, y, rw, rh, {
      fill: C.well, stroke: 'rgba(248,248,242,0.18)', r: 10, alpha,
    });
    for (let j = 0; j < 8; j++) {
      const yy = y + 22 + j * 37;
      ctx.save();
      ctx.globalAlpha *= alpha * 0.9;
      ctx.fillStyle = C.surface2;
      rr(ctx, rx + 18, yy, rw - 36, 24, 3);
      ctx.fill();
      // status LEDs: 4 per row
      for (let k = 0; k < 4; k++) {
        const on = (r * 8 + j) * 4 + k < lit * 96;
        ctx.fillStyle = on ? C.green : 'rgba(248,248,242,0.16)';
        ctx.beginPath();
        ctx.arc(rx + 30 + k * 12, yy + 12, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
  const pw = racks * rw + (racks - 1) * 34;
  progressBar(ctx, x, y + rh + 90, pw, 14, progress, { alpha, color: C.green });
}

export function progressBar(ctx, x, y, w, h, value, o = {}) {
  const { alpha = 1, color = C.green, bg = 'rgba(248,248,242,0.12)' } = o;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = bg;
  rr(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = color;
  rr(ctx, x, y, Math.max(4, w * clamp(value)), h, h / 2);
  ctx.fill();
  ctx.restore();
}

export function benchGrid(ctx, x, y, o = {}) {
  const { alpha = 1, dotA = 0, cols = 22, rows = 12, gapX = 44, gapY = 38 } = o;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const q = clamp(dotA * 2 - (r * cols + c) * 0.0018);
      ctx.save();
      ctx.globalAlpha *= alpha * q * 0.85;
      ctx.fillStyle = (r % 3 === 0 && c % 5 === 0) ? C.cyan : C.muted;
      ctx.beginPath();
      ctx.arc(x + c * gapX, y + r * gapY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  text(ctx, '22 languages', x + (cols - 1) * gapX / 2, y + rows * gapY + 26, {
    size: 42, color: C.muted, align: 'center', alpha,
  });
  text(ctx, '12 benchmarks', x, y - 24, {
    size: 42, color: C.muted, align: 'left', alpha,
  });
  // four groups of three rows, brackets on the right
  const groups = ['reading', 'reasoning', 'logic', 'exams'];
  groups.forEach((g, i) => {
    const y1 = y + i * 3 * gapY - 12;
    const y2 = y + (i * 3 + 2) * gapY + 12;
    const bx = x + cols * gapX + 20;
    strokePath(ctx, [[bx, y1], [bx + 12, y1], [bx + 12, y2], [bx, y2]], {
      color: 'rgba(248,248,242,0.3)', width: 1.6, alpha, rough: 0.2,
    });
    text(ctx, g, bx + 28, (y1 + y2) / 2 + 14, { size: 40, color: C.muted, alpha });
  });
}

export function mountainChart(ctx, o = {}) {
  const {
    x = 300, y = 300, w = 1320, h = 380, alpha = 1, morph = 0, bars = [],
    heightAlpha = 0,
  } = o;
  const n = bars.length || 30;
  const gap = 10;
  const bw = (w - gap * (n - 1)) / n;
  const base = y + h;
  // baseline
  line(ctx, x - 14, base, x + w + 14, base, {
    color: 'rgba(248,248,242,0.22)', width: 1.6, alpha, rough: 0.2,
  });
  for (let i = 0; i < n; i++) {
    const jag = bars[i] ?? 0.5;
    const flat = 0.58;
    const v = lerp(jag, flat, morph);
    const bh = h * (0.16 + v * 0.76);
    const col = morph > 0.55
      ? C.green
      : (i === 0 ? C.cyan : (i === n - 1 ? C.orange : C.muted));
    ctx.save();
    ctx.globalAlpha *= alpha * heightAlpha * (morph > 0.55 ? 0.8 : 0.6);
    ctx.fillStyle = col;
    rr(ctx, x + i * (bw + gap), base - bh, bw, bh, 4);
    ctx.fill();
    ctx.restore();
  }
  // direct labels at the highest and lowest bars
  if (heightAlpha > 0.01) {
    const hi = 0;
    const lo = n - 1;
    const hiH = h * (0.16 + lerp(bars[hi] ?? 0.8, 0.58, morph) * 0.76);
    const loH = h * (0.16 + lerp(bars[lo] ?? 0.2, 0.58, morph) * 0.76);
    text(ctx, 'English', x + hi * (bw + gap) + bw / 2, base - hiH - 18, {
      size: 40, color: C.cyan, align: 'center', alpha: heightAlpha * (1 - morph * 0.4),
    });
    text(ctx, 'Tamil', x + lo * (bw + gap) + bw / 2, base - loH + 48, {
      size: 40, color: C.orange, align: 'center', alpha: heightAlpha * (1 - morph * 0.4),
    });
  }
  text(ctx, 'compression · 30 languages · relative', x, y - 42, {
    size: 42, color: C.muted, alpha: heightAlpha,
  });
}

export function giniScale(ctx, x, y, w, o = {}) {
  const { alpha = 1, markA = 0, markB = 0, labelAlpha = 0 } = o;
  const h = 8;
  line(ctx, x, y, x + w, y, { color: 'rgba(248,248,242,0.26)', width: h, alpha, rough: 0 });
  text(ctx, '0', x, y + 52, { size: 42, color: C.muted, align: 'center', alpha });
  text(ctx, '1', x + w, y + 52, { size: 42, color: C.muted, align: 'center', alpha });
  text(ctx, 'equal', x - 30, y - 22, { size: 40, color: C.green, align: 'left', alpha: labelAlpha });
  text(ctx, 'lopsided', x + w + 30, y - 22, { size: 40, color: C.orange, align: 'right', alpha: labelAlpha });
  if (markA > 0.001) {
    const px = x + w * 0.064;
    line(ctx, px, y - 24, px, y + 24, { color: C.muted, width: 3, alpha: markA, rough: 0 });
  }
  if (markB > 0.001) {
    const px = x + w * 0.007;
    line(ctx, px, y - 24, px, y + 24, { color: C.green, width: 3, alpha: markB, rough: 0 });
  }
}

export function compressionPair(ctx, o = {}) {
  const { alpha = 1, a1 = 0, a2 = 0, resultAlpha = 0 } = o;
  text(ctx, 'global compression rate', W / 2, 240, {
    size: 44, color: C.muted, align: 'center', alpha,
  });
  // classical
  text(ctx, 'Classical', W / 2 - 300, 390, { size: 44, color: C.muted, align: 'center', alpha: a1 });
  text(ctx, '0.0275', W / 2 - 300, 530, {
    size: 130, weight: 500, color: C.fg, align: 'center', alpha: a1, ls: -3,
  });
  // parity
  text(ctx, 'Parity-Aware', W / 2 + 300, 390, { size: 44, color: C.muted, align: 'center', alpha: a2 });
  text(ctx, '0.0276', W / 2 + 300, 530, {
    size: 130, weight: 500, color: C.green, align: 'center', alpha: a2, ls: -3,
  });
  // tiny up tick
  arrow(ctx, W / 2 + 300, 610, W / 2 + 300, 580, {
    color: C.green, width: 2, progress: a2, head: 8,
  });
  if (resultAlpha > 0.001) {
    text(ctx, 'the same — a hair better', W / 2, 760, {
      size: 56, color: C.fg, align: 'center', alpha: resultAlpha,
    });
  }
}

export function vocabGrid(ctx, x, y, o = {}) {
  const {
    alpha = 1, used = 67, used2 = 0, deadAlpha = 0, labelAlpha = 0,
  } = o;
  const cols = 10;
  const rows = 10;
  const cw = 34;
  const gap = 8;
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const isUsed = i < used;
    const isNew = i >= used && i < used2;
    ctx.save();
    ctx.globalAlpha *= alpha;
    if (isUsed) {
      ctx.fillStyle = C.cyan;
      ctx.globalAlpha *= 0.72;
    } else if (isNew) {
      ctx.fillStyle = C.green;
      ctx.globalAlpha *= 0.9;
    } else {
      ctx.fillStyle = C.fg;
      ctx.globalAlpha *= 0.10 * deadAlpha;
    }
    rr(ctx, x + c * (cw + gap), y + r * (cw + gap), cw, cw, 4);
    ctx.fill();
    ctx.restore();
  }
  if (labelAlpha > 0.001) {
    text(ctx, '67% used', x, y + rows * (cw + gap) + 30, {
      size: 46, color: C.cyan, alpha: labelAlpha,
    });
    text(ctx, '→ ≈72%', x + 300, y + rows * (cw + gap) + 30, {
      size: 46, color: C.green, alpha: labelAlpha,
    });
  }
}

export function accuracyChip(ctx, x, y, w, h, o = {}) {
  const { name = 'English', dir = 1, alpha = 1, hi = false } = o;
  const col = dir > 0 ? C.green : dir < 0 ? C.orange : C.muted;
  card(ctx, x, y, w, h, {
    fill: C.surface, stroke: hi ? 'rgba(80,250,123,0.62)' : 'rgba(248,248,242,0.12)',
    r: 12, lw: hi ? 2 : 1.4, alpha,
  });
  text(ctx, name, x + 20, y + h / 2 + 2, {
    size: 40, weight: 500, color: C.fg, alpha, baseline: 'middle',
  });
  // arrow at right
  const ax = x + w - 44;
  const ay = y + h / 2;
  if (dir > 0) {
    line(ctx, ax, ay + 12, ax, ay - 12, { color: col, width: 3, alpha, rough: 0 });
    strokePath(ctx, [[ax - 8, ay - 4], [ax, ay - 13], [ax + 8, ay - 4]], {
      color: col, width: 3, alpha, rough: 0,
    });
  } else if (dir < 0) {
    line(ctx, ax, ay - 12, ax, ay + 12, { color: col, width: 3, alpha, rough: 0 });
    strokePath(ctx, [[ax - 8, ay + 4], [ax, ay + 13], [ax + 8, ay + 4]], {
      color: col, width: 3, alpha, rough: 0,
    });
  } else {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(ax, ay, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function englishCard(ctx, o = {}) {
  const { alpha = 1, a1 = 0, a2 = 0, upAlpha = 0 } = o;
  card(ctx, 560, 260, 800, 380, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.16)', r: 22, alpha,
    accent: C.cyan, accentW: 4,
  });
  text(ctx, 'English', 600, 340, { size: 52, color: C.cyan, alpha });
  text(ctx, '43.04', 600, 510, {
    size: 104, weight: 500, color: C.fg, alpha: a1, ls: -3,
  });
  text(ctx, '→', 930, 500, { size: 72, color: C.muted, alpha: a2 });
  text(ctx, '44.15', 1000, 510, {
    size: 104, weight: 500, color: C.green, alpha: a2, ls: -3,
  });
  text(ctx, 'accuracy · %', 600, 600, { size: 42, color: C.muted, alpha });
  if (upAlpha > 0.001) {
    text(ctx, 'up, not down', 1240, 350, {
      size: 44, color: C.green, align: 'right', alpha: upAlpha,
    });
  }
}

export function perplexityChart(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, lineA = 0, lineB = 0, morph = 0 } = o;
  const n = 12;
  const base = y + h;
  line(ctx, x, base, x + w, base, { color: 'rgba(248,248,242,0.22)', width: 1.5, alpha, rough: 0.2 });
  line(ctx, x, y, x, base, { color: 'rgba(248,248,242,0.22)', width: 1.5, alpha, rough: 0.2 });
  text(ctx, 'perplexity', x - 20, y + 10, {
    size: 42, color: C.muted, align: 'right', alpha,
  });
  text(ctx, 'languages →', x + w, base + 52, {
    size: 40, color: C.muted, align: 'right', alpha,
  });
  const jag = [0.28, 0.52, 0.22, 0.74, 0.3, 0.86, 0.26, 0.6, 0.2, 0.78, 0.34, 0.5];
  const flat = 0.48;
  const xs = (i) => x + 40 + (i / (n - 1)) * (w - 80);
  const ys = (v) => base - 30 - v * (h - 70);
  if (lineA > 0.001) {
    const pts = [];
    for (let i = 0; i < n; i++) pts.push([xs(i), ys(jag[i])]);
    strokePath(ctx, pts, { color: C.red, width: 3.4, alpha: alpha * lineA * 0.8, progress: lineA, rough: 0.4 });
    text(ctx, 'Classical', xs(n - 1) - 10, ys(jag[n - 1]) - 22, {
      size: 40, color: C.red, align: 'right', alpha: alpha * lineA,
    });
  }
  if (lineB > 0.001) {
    const pts = [];
    for (let i = 0; i < n; i++) pts.push([xs(i), ys(lerp(jag[i], flat, morph))]);
    strokePath(ctx, pts, { color: C.green, width: 3.4, alpha: alpha * lineB, progress: lineB, rough: 0.4 });
    text(ctx, 'Parity-Aware', xs(n - 1) - 10, ys(flat) + 44, {
      size: 40, color: C.green, align: 'right', alpha: alpha * lineB,
    });
  }
}

const dotCache = new Map();

export function dotField(ctx, o = {}) {
  const { alpha = 0, x = 260, y = 230, w = 1400, h = 600, count = 7000, dotA = 0, labelA = 1 } = o;
  // Bake the 7,000 dots once at the output pixel ratio. Per-frame arcs are
  // needlessly expensive at 2K, and the cloud never changes.
  const s = Math.max(1, ctx.getTransform().a || 1);
  const key = `${x}x${y}x${w}x${h}x${count}x${s.toFixed(3)}`;
  let cache = dotCache.get(key);
  if (!cache) {
    cache = document.createElement('canvas');
    cache.width = Math.ceil(w * s);
    cache.height = Math.ceil(h * s);
    const g = cache.getContext('2d');
    g.scale(s, s);
    g.translate(-x, -y);
    for (let i = 0; i < count; i++) {
      const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      const r2 = Math.abs(Math.sin(i * 78.233 + 3.7) * 24634.6345) % 1;
      const r3 = Math.abs(Math.sin(i * 37.719 + 9.1) * 19341.743) % 1;
      let dx;
      let dy;
      if (r3 < 0.46) {
        const ang = r1 * Math.PI * 2;
        const rad = Math.sqrt(r2) * 120;
        dx = x + w * 0.66 + Math.cos(ang) * rad;
        dy = y + h * 0.42 + Math.sin(ang) * rad * 0.8;
      } else {
        const ang = r1 * Math.PI * 2;
        const rad = Math.sqrt(r2);
        dx = x + w * 0.45 + Math.cos(ang) * rad * 620;
        dy = y + h * 0.5 + Math.sin(ang) * rad * 260;
      }
      const isEn = r3 < 0.46;
      g.globalAlpha = (isEn ? 0.75 : 0.32);
      g.fillStyle = isEn ? C.cyan : C.orange;
      g.beginPath();
      g.arc(dx, dy, isEn ? 1.7 : 2.1, 0, Math.PI * 2);
      g.fill();
    }
    dotCache.set(key, cache);
  }
  ctx.save();
  ctx.globalAlpha *= alpha * dotA;
  ctx.drawImage(cache, x, y, w, h);
  ctx.restore();
  // attach the English label to the cluster
  text(ctx, 'English', x + w * 0.66, y + h * 0.42 + 190, {
    size: 44, color: C.cyan, align: 'center', alpha: alpha * dotA * labelA,
  });
  text(ctx, 'the rest of the world', x + w * 0.32, y + h * 0.5 + 260, {
    size: 42, color: C.muted, align: 'center', alpha: alpha * dotA * labelA * 0.9,
  });
}

export function languageRow(ctx, y, names, o = {}) {
  const { alpha = 1, reveal = 0, colorFor = () => C.muted } = o;
  const total = names.length;
  const gap = 24;
  const cw = (W - 480 - gap * (total - 1)) / total;
  names.forEach((n, i) => {
    const q = clamp(reveal * 1.8 - i * 0.12);
    const x = 240 + i * (cw + gap);
    card(ctx, x, y, cw, 100, {
      fill: C.surface, stroke: 'rgba(248,248,242,0.13)', r: 14, alpha: q,
      accent: colorFor(n), accentW: 3,
    });
    text(ctx, n, x + cw / 2, y + 58, {
      size: 42, color: colorFor(n), align: 'center', alpha: q,
    });
  });
}

export function strikeList(ctx, o = {}) {
  const { alpha = 1, items = [], reveal = 0 } = o;
  items.forEach((it, i) => {
    const q = clamp(reveal * 2 - i * 0.2);
    const y = 300 + i * 150;
    text(ctx, it, W / 2 - 40, y, {
      size: 60, color: C.muted, align: 'right', alpha: q,
    });
    // cross
    line(ctx, W / 2 + 20, y - 30, W / 2 + 78, y + 18, {
      color: C.red, width: 4, alpha: q, rough: 0.4,
    });
    line(ctx, W / 2 + 78, y - 30, W / 2 + 20, y + 18, {
      color: C.red, width: 4, alpha: q, rough: 0.4,
    });
  });
}

export function toggleRule(ctx, cx, cy, o = {}) {
  const { alpha = 1, knob = 0, leftA = 0, rightA = 0 } = o;
  const w = 760;
  const h = 140;
  const x = cx - w / 2;
  const y = cy - h / 2;
  card(ctx, x, y, w, h, { fill: C.well, stroke: 'rgba(248,248,242,0.18)', r: 26, alpha });
  text(ctx, 'most popular', x + w * 0.25, cy - 18, {
    size: 42, color: knob < 0.5 ? C.fg : C.muted, align: 'center', baseline: 'middle', alpha: leftA,
  });
  text(ctx, 'struggling most', x + w * 0.75, cy - 18, {
    size: 42, color: knob >= 0.5 ? C.green : C.muted, align: 'center', baseline: 'middle', alpha: rightA,
  });
  // a thin track under the labels, with a green knob
  card(ctx, x + 150, cy + 38, w - 300, 4, { fill: 'rgba(248,248,242,0.16)', stroke: null, r: 2, alpha });
  const kx = x + 190 + knob * (w - 380);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = C.green;
  ctx.beginPath();
  ctx.arc(kx, cy + 38, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function codeLine(ctx, o = {}) {
  const { alpha = 1, highlight = 0, y = 760 } = o;
  card(ctx, 400, y, 1120, 120, {
    fill: C.well, stroke: 'rgba(248,248,242,0.16)', r: 12, alpha,
  });
  text(ctx, 'AutoTokenizer.from_pretrained(…)', 440, y + 74, {
    size: 46, family: SCRIPT.mono, weight: 400, color: C.fg, alpha,
  });
  if (highlight > 0.001) {
    underline(ctx, 430, y + 100, 980, {
      color: C.yellow, width: 4, alpha: highlight, progress: highlight,
    });
    text(ctx, 'step one', 440, y - 28, {
      size: 42, color: C.yellow, alpha: highlight,
    });
  }
}

export function tokenizerUnit(ctx, x, y, w, h, o = {}) {
  const {
    alpha = 1, labelAlpha = 0, accent = C.yellow, crack = 0, patch = 0,
    cells = 4, dim = 0,
  } = o;
  card(ctx, x, y, w, h, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.20)', r: 20, alpha,
    accent: accent, accentW: 4,
  });
  // header
  text(ctx, 'tokenizer', x + 32, y + 64, {
    size: 52, weight: 500, color: accent, alpha: labelAlpha,
  });
  // slot
  card(ctx, x + 40, y + 102, w - 80, 34, {
    fill: C.bg, stroke: 'rgba(248,248,242,0.24)', r: 8, lw: 1.6, alpha,
  });
  // token cells
  const cw = 54;
  const gap = 16;
  const total = cells * cw + (cells - 1) * gap;
  for (let i = 0; i < cells; i++) {
    ctx.save();
    ctx.globalAlpha *= alpha * 0.88;
    ctx.fillStyle = i === 1 ? accent : C.current;
    rr(ctx, x + (w - total) / 2 + i * (cw + gap), y + 168, cw, 54, 7);
    ctx.fill();
    ctx.restore();
  }
  // tiny lever
  line(ctx, x + w - 76, y + h - 66, x + w - 54, y + h - 102, {
    color: 'rgba(248,248,242,0.46)', width: 4, alpha, rough: 0.4,
  });
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(x + w - 52, y + h - 106, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (crack > 0.001) {
    strokePath(ctx, [
      [x + w * 0.35, y + 8], [x + w * 0.32, y + h * 0.3],
      [x + w * 0.44, y + h * 0.48], [x + w * 0.36, y + h * 0.7], [x + w * 0.42, y + h - 8],
    ], { color: C.red, width: 4, alpha: crack, rough: 2.6 });
  }
  if (patch > 0.001) {
    strokePath(ctx, [
      [x + w * 0.35, y + 8], [x + w * 0.32, y + h * 0.3],
      [x + w * 0.44, y + h * 0.48], [x + w * 0.36, y + h * 0.7], [x + w * 0.42, y + h - 8],
    ], { color: C.green, width: 4, alpha: patch, rough: 2.6 });
    for (let i = 0; i < 5; i++) {
      const yy = y + 40 + i * (h - 80) / 4;
      line(ctx, x + w * 0.28, yy, x + w * 0.5, yy + 12, {
        color: C.green, width: 2, alpha: patch * 0.7, rough: 0.4,
      });
    }
  }
  if (dim > 0.001) {
    ctx.save();
    ctx.globalAlpha *= dim * 0.5;
    ctx.fillStyle = C.bg;
    rr(ctx, x, y, w, h, 20);
    ctx.fill();
    ctx.restore();
  }
}

export function textPile(ctx, cx, baseY, o = {}) {
  const { alpha = 1, grow = 1, t = 0 } = o;
  const rows = [
    { n: 7, y: 0, w: 150, h: 42, col: C.surface },
    { n: 6, y: -48, w: 160, h: 42, col: C.surface },
    { n: 5, y: -96, w: 168, h: 42, col: C.surface },
    { n: 4, y: -144, w: 176, h: 42, col: C.surface },
    { n: 3, y: -192, w: 184, h: 42, col: C.surface },
    { n: 1, y: -240, w: 200, h: 42, col: C.surface },
  ];
  ctx.save();
  ctx.globalAlpha *= alpha;
  let idx = 0;
  rows.forEach((row, r) => {
    const reveal = clamp(grow * 2.2 - r * 0.12);
    if (reveal <= 0.01) return;
    const totalW = row.n * (row.w + 14) - 14;
    for (let i = 0; i < row.n; i++) {
      const jx = Math.sin((idx + 1) * 12.9898) * 9;
      const jy = Math.cos((idx + 1) * 7.233) * 5;
      const x = cx - totalW / 2 + i * (row.w + 14) + jx;
      const y = baseY + row.y + jy;
      const q = clamp(reveal * 1.8 - i * 0.04);
      ctx.save();
      ctx.globalAlpha *= q * 0.95;
      ctx.fillStyle = idx % 9 === 0 ? '#343747' : row.col;
      rr(ctx, x, y, row.w, row.h, 4);
      ctx.fill();
      ctx.strokeStyle = 'rgba(248,248,242,0.14)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // two lines of "text"
      ctx.strokeStyle = 'rgba(248,248,242,0.30)';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + 14, y + 15);
      ctx.lineTo(x + row.w * (0.58 + ((idx * 7) % 30) / 100), y + 15);
      ctx.moveTo(x + 14, y + 28);
      ctx.lineTo(x + row.w * (0.38 + ((idx * 11) % 30) / 100), y + 28);
      ctx.stroke();
      ctx.restore();
      idx++;
    }
  });
  ctx.restore();
}

export function robotClerk(ctx, x, y, s = 1, o = {}) {
  const { alpha = 1, arm = 0, t = 0 } = o;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // legs
  strokePath(ctx, [[x - 30 * s, y + 80 * s], [x - 34 * s, y + 150 * s]], {
    color: C.fg, width: 5 * s, alpha, rough: 0.3,
  });
  strokePath(ctx, [[x + 30 * s, y + 80 * s], [x + 34 * s, y + 150 * s]], {
    color: C.fg, width: 5 * s, alpha, rough: 0.3,
  });
  // feet
  line(ctx, x - 54 * s, y + 152 * s, x - 20 * s, y + 152 * s, { color: C.fg, width: 4 * s, alpha, rough: 0.2 });
  line(ctx, x + 20 * s, y + 152 * s, x + 54 * s, y + 152 * s, { color: C.fg, width: 4 * s, alpha, rough: 0.2 });
  // body
  card(ctx, x - 58 * s, y - 40 * s, 116 * s, 124 * s, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.4)', r: 14 * s, lw: 2.2 * s, alpha,
  });
  text(ctx, 'BPE', x, y + 26 * s, {
    size: 40 * s, weight: 500, color: C.purple, align: 'center', alpha, ls: 1,
  });
  // head
  card(ctx, x - 46 * s, y - 132 * s, 92 * s, 72 * s, {
    fill: C.surface, stroke: 'rgba(248,248,242,0.4)', r: 16 * s, lw: 2.2 * s, alpha,
  });
  // eyes
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = C.yellow;
  for (const off of [-18, 18]) {
    ctx.beginPath();
    ctx.arc(x + off * s, y - 98 * s, 6 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // antenna
  line(ctx, x, y - 132 * s, x, y - 164 * s, { color: C.fg, width: 3 * s, alpha, rough: 0.2 });
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = C.yellow;
  ctx.beginPath();
  ctx.arc(x, y - 170 * s, 6 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // left arm
  strokePath(ctx, [[x - 56 * s, y - 8 * s], [x - 96 * s, y + 40 * s], [x - 108 * s, y + 84 * s]], {
    color: C.fg, width: 4.4 * s, alpha, rough: 0.4,
  });
  // right arm holds the clipboard
  const ax = x + 58 * s;
  const ay = y - 8 * s;
  const hx = x + 108 * s;
  const hy = y + 18 * s - 26 * s * arm;
  strokePath(ctx, [[ax, ay], [hx, hy + 26 * s], [hx + 12 * s, hy]], {
    color: C.fg, width: 4.4 * s, alpha, rough: 0.4,
  });
  // clipboard
  ctx.save();
  ctx.translate(hx + 26 * s, hy - 10 * s);
  ctx.rotate(-0.06);
  card(ctx, 0, 0, 112 * s, 136 * s, {
    fill: C.well, stroke: 'rgba(248,248,242,0.46)', r: 6 * s, lw: 2 * s, alpha,
  });
  for (let i = 0; i < 4; i++) {
    line(ctx, 14 * s, 30 * s + i * 24 * s, 96 * s, 30 * s + i * 24 * s, {
      color: 'rgba(248,248,242,0.34)', width: 2.2 * s, alpha, rough: 0.2,
    });
  }
  // clip
  card(ctx, 36 * s, -8 * s, 40 * s, 18 * s, {
    fill: C.current, stroke: 'rgba(248,248,242,0.4)', r: 4 * s, lw: 1.4 * s, alpha,
  });
  ctx.restore();
  ctx.restore();
}

export function coffeeCup(ctx, x, y, s = 1, o = {}) {
  const { alpha = 1, t = 0 } = o;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // saucer
  strokePath(ctx, [[x - 58 * s, y + 58 * s], [x + 58 * s, y + 58 * s]], {
    color: 'rgba(248,248,242,0.42)', width: 3 * s, rough: 0.4,
  });
  // cup body
  strokePath(ctx, [
    [x - 44 * s, y - 30 * s], [x - 34 * s, y + 48 * s],
    [x + 34 * s, y + 48 * s], [x + 44 * s, y - 30 * s], [x - 44 * s, y - 30 * s],
  ], { color: C.fg, width: 3.4 * s, rough: 0.5 });
  // handle
  strokePath(ctx, [[x + 44 * s, y - 8 * s], [x + 72 * s, y - 6 * s], [x + 74 * s, y + 20 * s], [x + 46 * s, y + 26 * s]], {
    color: C.fg, width: 3.2 * s, rough: 0.5,
  });
  // coffee surface
  line(ctx, x - 40 * s, y - 22 * s, x + 40 * s, y - 22 * s, {
    color: C.orange, width: 2.4 * s, alpha: 0.8, rough: 0.3,
  });
  // steam
  for (let i = 0; i < 2; i++) {
    const xx = x - 12 * s + i * 28 * s;
    const ph = (t * 0.8 + i * 0.5) % 1;
    const pts = [];
    for (let k = 0; k < 4; k++) {
      const yy = y - 48 * s - k * 18 * s;
      pts.push([xx + Math.sin(k * 1.5 + ph * 6) * 8 * s, yy]);
    }
    strokePath(ctx, pts, { color: 'rgba(248,248,242,0.28)', width: 2.2 * s, alpha, rough: 0.8 });
  }
  ctx.restore();
}

export function citation(ctx, o = {}) {
  const { alpha = 1, a1 = 0, a2 = 0 } = o;
  text(ctx, 'Parity-Aware Byte-Pair Encoding', W / 2, 760, {
    size: 42, color: C.muted, align: 'center', alpha: a1,
  });
  text(ctx, 'ACL 2026  ·  arXiv 2508.04796', W / 2, 820, {
    size: 42, color: C.muted, align: 'center', alpha: a1,
  });
  text(ctx, 'swiss-ai/parity-aware-bpe', W / 2, 900, {
    size: 42, color: C.cyan, align: 'center', alpha: a2,
  });
}
