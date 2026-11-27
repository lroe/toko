import json, re, difflib

# ---------------------------------------------------------------- script
raw = [l.strip() for l in open('voiceover.txt', encoding='utf-8') if l.strip()]
lines = [{'n': i + 1, 'text': s} for i, s in enumerate(raw)]

# ---------------------------------------------------------------- whisper
wh = json.load(open('whisper_words.json'))
ww = []
for seg in wh['segments']:
    for w in seg.get('words', []):
        if w['w'].strip():
            ww.append({'w': w['w'].strip(), 'start': w['start'], 'end': w['end']})
print('whisper words:', len(ww))

# ---------------------------------------------------------------- numbers
ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
        'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
        'seventeen', 'eighteen', 'nineteen']
TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

def under1000(n):
    out = []
    if n >= 100:
        out += [ONES[n // 100], 'hundred']
        n %= 100
    if n >= 20:
        out.append(TENS[n // 10])
        if n % 10:
            out.append(ONES[n % 10])
    elif n > 0:
        out.append(ONES[n])
    return out

def int_words(n):
    if n == 0:
        return ['zero']
    out = []
    for scale, name in [(10**9, 'billion'), (10**6, 'million'), (1000, 'thousand')]:
        if n >= scale:
            out += int_words(n // scale) + [name]
            n %= scale
    out += under1000(n)
    return out

def num_words(s):
    s = s.replace(',', '')
    if '.' in s:
        a, b = s.split('.', 1)
        out = int_words(int(a)) if a else ['zero']
        out.append('point')
        out += [ONES[int(ch)] for ch in b if ch.isdigit()]
        return out
    return int_words(int(s))

# Phrase-level fixes applied to both sides before tokenising.
PHRASES = [
    (r'from[\s_-]*pretrained', 'from pretrained'),
    (r'hugging\s*face', 'hugging face'),
    (r'parity[\s_-]*aware', 'parity aware'),
    (r'parity\s+of\s+air', 'parity aware'),
    (r'pre[\s_-]*tokeni[sz]ation', 'pretokenization'),
    (r'time[\s_-]*out', 'timeout'),
    (r'one[\s_-]*fifteenth', 'one fifteenth'),
    (r'safety\s+net\s+number\s+one', 'safety net number one'),
    (r'safety\s+net\s+number\s+two', 'safety net number two'),
    (r'safety\s+net\s+number\s+three', 'safety net number three'),
    (r'dinja', "didn't just"),
    (r'\bthanks\b', 'thanks'),
]

SPECIAL = {
    'bpe': 'b p e', 'ppe': 'b p e', 'bbe': 'b p e', 'bbb': 'b p e',
    'llama': 'llama', 'lama': 'llama', 'jemma': 'gemma', 'gemma': 'gemma',
    'gpt': 'g p t', 'llm': 'l l m', 'llms': 'l l m s',
    'api': 'a p i', 'apis': 'a p i s', 'id': 'i d', 'ids': 'i d s',
    'epfl': 'e p f l', 'nvidia': 'nvidia', "nvidia's": 'nvidias', 'nvidias': 'nvidias',
    'th': 't h', 'the': 'the',
}

def normalize(s):
    s = s.lower()
    s = s.replace('’', "'").replace('‘', "'").replace('–', ' ').replace('—', ' ')
    s = s.replace('×', ' times ').replace('&', ' and ')
    for a, b in PHRASES:
        s = re.sub(a, b, s)
    # decimals and integers
    s = re.sub(r'\b\d[\d,]*\.\d+\b', lambda m: ' ' + ' '.join(num_words(m.group(0))) + ' ', s)
    s = re.sub(r'\b\d[\d,]*\b', lambda m: ' ' + ' '.join(num_words(m.group(0))) + ' ', s)
    s = s.replace('%', ' percent ')
    s = re.sub(r"[^a-z0-9' ]+", ' ', s)
    toks = s.split()
    out = []
    for t in toks:
        t = t.strip("'")
        if not t:
            continue
        rep = SPECIAL.get(t, t)
        out.extend(rep.split())
    return out

script_words = []
for ln in lines:
    toks = normalize(ln['text'])
    for j, tok in enumerate(toks):
        script_words.append({'w': tok, 'line': ln['n'], 'idx': j})

flat = []
for t in ww:
    keys = normalize(t['w'])
    if not keys:
        continue
    for k in keys:
        flat.append({'w': k, 'start': t['start'], 'end': t['end']})

a = [t['w'] for t in script_words]
b = [t['w'] for t in flat]
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
print('similarity:', round(sm.ratio(), 4))

times = [None] * len(a)
for block in sm.get_matching_blocks():
    for k in range(block.size):
        times[block.a + k] = (flat[block.b + k]['start'], flat[block.b + k]['end'])

# Fill missing runs proportionally between the nearest anchors.
i = 0
while i < len(times):
    if times[i] is not None:
        i += 1
        continue
    j = i
    while j < len(times) and times[j] is None:
        j += 1
    left = times[i - 1] if i > 0 else None
    right = times[j] if j < len(times) else None
    if left and right:
        t0, t1 = left[1], right[0]
        n = j - i
        span = max(0.001, t1 - t0)
        total_chars = sum(len(a[k]) + 1 for k in range(i, j))
        acc = 0
        for k in range(i, j):
            acc += len(a[k]) + 1
            f = acc / total_chars
            st = t0 + span * (acc - (len(a[k]) + 1)) / total_chars
            en = t0 + span * f
            times[k] = (st, en)
    elif left:
        for k in range(i, j):
            times[k] = (left[1] + (k - i) * 0.08, left[1] + (k - i) * 0.08 + 0.08)
    elif right:
        for k in range(i, j):
            times[k] = (max(0, right[0] - (j - k) * 0.1), max(0, right[0] - (j - k - 1) * 0.1))
    else:
        for k in range(i, j):
            times[k] = (0.0, 0.1)
    i = j

for i, w in enumerate(script_words):
    w['start'], w['end'] = round(times[i][0], 3), round(times[i][1], 3)

line_out = []
for ln in lines:
    ws = [w for w in script_words if w['line'] == ln['n']]
    st = ws[0]['start'] if ws else 0
    en = ws[-1]['end'] if ws else 0
    line_out.append({'n': ln['n'], 'text': ln['text'], 'start': round(st, 3), 'end': round(en, 3), 'words': ws})

print('\nLINE TIMINGS')
for ln in line_out:
    print(f"{ln['n']:3d}  {ln['start']:7.2f}  {ln['end']:7.2f}  {ln['text'][:78]}")

# Write JS data
def jsstr(s):
    return json.dumps(s, ensure_ascii=False)

with open('preview/js/data/timeline.js', 'w', encoding='utf-8') as f:
    f.write('// Generated from faster-whisper word timings + the known narration script.\n')
    f.write('export const LINES = [\n')
    for ln in line_out:
        ws = ', '.join('{w:%s,s:%.3f,e:%.3f}' % (jsstr(w['w']), w['start'], w['end']) for w in ln['words'])
        f.write('  {n:%d,text:%s,start:%.3f,end:%.3f,words:[%s]},\n' % (ln['n'], jsstr(ln['text']), ln['start'], ln['end'], ws))
    f.write('];\n\n')
    f.write('export const WORD_ROWS = LINES.flatMap(l => l.words.map(w => ({...w, line:l.n})));\n\n')
    f.write('''export const DURATION = %s;

const byLine = new Map(LINES.map(l => [l.n, l]));

export function line(n) { return byLine.get(n); }
export function start(n) { const l = byLine.get(n); return l ? l.start : 0; }
export function end(n) { const l = byLine.get(n); return l ? l.end : 0; }
export function lineText(n) { const l = byLine.get(n); return l ? l.text : ''; }

// Find a phrase in the aligned script. Returns the start time of its first word.
export function at(phrase, fromLine = 0, occurrence = 1) {
  const q = phrase.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').trim().split(/\\s+/).filter(Boolean);
  let found = 0;
  for (let i = 0; i < WORD_ROWS.length; i++) {
    const row = WORD_ROWS[i];
    if (row.line < fromLine) continue;
    let ok = true;
    for (let j = 0; j < q.length; j++) {
      if (!WORD_ROWS[i + j] || WORD_ROWS[i + j].w !== q[j]) { ok = false; break; }
    }
    if (ok) {
      found++;
      if (found === occurrence) return row.s;
    }
  }
  if (fromLine > 0) return at(phrase, 0, occurrence);
  return 0;
}

export function atEnd(phrase, fromLine = 0, occurrence = 1) {
  const q = phrase.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').trim().split(/\\s+/).filter(Boolean);
  let found = 0;
  for (let i = 0; i < WORD_ROWS.length; i++) {
    const row = WORD_ROWS[i];
    if (row.line < fromLine) continue;
    let ok = true;
    for (let j = 0; j < q.length; j++) {
      if (!WORD_ROWS[i + j] || WORD_ROWS[i + j].w !== q[j]) { ok = false; break; }
    }
    if (ok) {
      found++;
      if (found === occurrence) return WORD_ROWS[i + q.length - 1].e;
    }
  }
  return 0;
}
''' % round(wh['dur'], 3))

print('\nwrote preview/js/data/timeline.js')
