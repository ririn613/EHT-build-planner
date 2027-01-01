// タブに書く「見た目」を、入力画面のHTMLから組み立てる
window.ehtView = function () {
  const $ = id => document.getElementById('ehtc-' + id);
  const val = k => { const e = $(k); return e ? e.value : ''; };
  const txt = k => { const e = $(k); if (!e || !e.value) return ''; const o = e.selectedOptions && e.selectedOptions[0]; return o ? o.text : e.value; };
  const rgb = s => { const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(s || ''); return m ? '#' + [m[1], m[2], m[3]].map(x => (+x).toString(16).padStart(2, '0')).join('') : null; };

  const PAGE = '#eef1f8', CARD = '#ffffff', LINE = '#dbe1ec', NAVY = '#1e3a8a', BLUE = '#1d4ed8', GRAY = '#6b7280', LIGHT = '#9ca3af';
  const FILL = '#fff3c4', FILLT = '#5b4300', GOLD = '#ffe08a', GOLDT = '#7a4b00', RARE = '#ffd24d';
  const JC = { 'バーサーカー': ['#d9463f', '#fde3e1'], 'パラディン': ['#b38600', '#fff3c4'], 'レンジャー': ['#2f9158', '#dcf3e4'], 'ソーサラー': ['#3a72d0', '#e0ebfb'], 'ダークナイト': ['#8a55d6', '#eee3fc'] };
  const SKC = { '猛烈な攻撃': '#d92b2b', '堅固な防御': '#2f7fe0', '機敏な動き': '#0f9fb5', '勇猛さ': '#7c3aed' };
  const W = [14, 64, 150, 56, 14, 64, 150, 56, 14, 64, 150, 56, 14];
  const SLOT = [1, 5, 9];
  const N = W.length;

  const rows = [], heights = [], merges = [];
  const blank = () => ({ v: '', bg: PAGE });
  function newRow(h) { rows.push(Array.from({ length: N }, blank)); heights.push(h || 22); return rows.length - 1; }
  function set(r, c, o, span) {
    rows[r][c] = Object.assign({ v: '', bg: PAGE }, o);
    if (span && span > 1) { for (let k = 1; k < span; k++) rows[r][c + k] = Object.assign({}, rows[r][c], { v: '' }); merges.push([r, c, 1, span]); }
  }
  function paint(r, c0, c1, bg) { for (let c = c0; c <= c1; c++) rows[r][c] = Object.assign({}, rows[r][c], { bg: bg }); }
  function spacer(h) { newRow(h || 8); }
  function heading(t, sub) {
    const r = newRow(26);
    set(r, 1, { v: '●  ' + t, fc: BLUE, b: 1, sz: 12, va: 'MIDDLE' }, 6);
    if (sub) set(r, 7, { v: sub, fc: GRAY, sz: 9 }, 5);
  }
  // 白いカードの範囲（行r0〜r1、列c0〜c1）を塗って枠を付ける
  const boxes = [];
  function card(r0, r1, c0, c1) { for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (rows[r][c].bg === PAGE) rows[r][c] = Object.assign({}, rows[r][c], { bg: CARD }); boxes.push([r0, r1, c0, c1]); }

  // ── 見出し ──
  const job = val('job'), jc = JC[job] || ['#374151', '#f3f4f6'];
  let r = newRow(44);
  set(r, 5, { v: '← 押すと入力画面が開きます。入力画面で「このタブに保存」を押すと、このタブに反映されます（自動では保存されません）。メモはここに直接書けます（まとめのメモと同じ内容になります）。', fc: GRAY, sz: 9, va: 'MIDDLE', wrap: 1 }, 7);
  r = newRow(40);
  set(r, 1, { v: val('name') || '（名前なし）', fc: NAVY, b: 1, sz: 20, va: 'MIDDLE' }, 3);
  set(r, 5, { v: [txt('job'), txt('j2'), txt('j3'), txt('j4')].filter(Boolean).join(' ▸ '), bg: jc[1], fc: jc[0], b: 1, sz: 11, ha: 'CENTER', va: 'MIDDLE' }, 3);
  set(r, 9, { v: val('rar') || '', bg: val('rar') === 'ULTIMATE' ? '#ff4fd7' : '#e5e7eb', fc: val('rar') === 'ULTIMATE' ? '#ffffff' : '#374151', b: 1, sz: 11, ha: 'CENTER', va: 'MIDDLE' }, 3);
  r = newRow(4); paint(r, 1, 11, '#c9a227');
  spacer(10);
  // メモ（5行目に固定。タブで直接書いても、入力画面とまとめに反映される）
  const memo = val('memo');
  r = newRow(Math.max(34, Math.min(120, 18 * (1 + (memo.match(/\n/g) || []).length + Math.floor(memo.length / 70)) + 10)));
  set(r, 1, { v: '📝 メモ', fc: '#92400e', b: 1, sz: 10, bg: '#fff7d6', va: 'MIDDLE' });
  set(r, 2, { v: memo, bg: '#fffbea', fc: '#374151', wrap: 1, va: 'MIDDLE' }, 10);
  boxes.push([r, r, 1, 11]);
  spacer(10);

  // ── 基本 ──
  function field(r, slot, label, value, color) {
    const c = SLOT[slot];
    set(r, c, { v: label, fc: GRAY, sz: 9, bg: CARD, va: 'MIDDLE' });
    set(r, c + 1, { v: value || '—', bg: value ? FILL : '#f3f4f6', fc: value ? (color || FILLT) : LIGHT, b: value ? 1 : 0, va: 'MIDDLE', wrap: 1 }, 2);
  }
  const tr = [['qk', 'クイックン'], ['tr_da', 'ダブルアタック'], ['tr_cu', 'カーズ'], ['tr_st', 'ストーンスキン'], ['tr_pe', 'ペネトレーション'], ['tr_vi', 'バイタル'], ['tr_si', '第六感'], ['tr_fi', 'ファインディング'], ['tr_ri', 'リッチ'], ['tr_wi', 'ウィズダム']]
    .map(([k, l]) => { const m = /Lv(\d)/.exec(val(k)); return m ? l + ' Lv' + m[1] : ''; }).filter(Boolean).join('・');
  const L = window.ehtcLast || {}, C = L.cnt || {}, T = L.tot || {};
  const vt = Object.keys(C).filter(k => /^美徳-/.test(k) && C[k] > 0).sort((a, b) => C[b] - C[a])
    .map(k => ({ '献身': '◆', '正義': 'Π', '名誉': '♛', '慈悲': '♥', '霊性': '✚' }[k.slice(3)] || '') + k.slice(3) + ' ' + C[k]).join('・');
  let r0 = rows.length;
  spacer(6);
  r = newRow(26); field(r, 0, '担当', txt('task')); field(r, 1, '性格', txt('pers')); field(r, 2, 'ステータス', [txt('stat'), val('hiho') ? '秘宝' + val('hiho') : '', val('rengo') ? '連合' + val('rengo') : ''].filter(Boolean).join('・'));
  r = newRow(26); field(r, 0, 'ユニーク', [txt('u1'), txt('u2')].filter(Boolean).join('\n')); field(r, 1, '特性', tr); field(r, 2, '美徳', vt);
  spacer(6);
  card(r0, rows.length - 1, 1, 11);
  spacer(12);

  // ── ライドペット ──
  heading('ライドペット・ペット装備');
  r0 = rows.length; spacer(6);
  r = newRow(26);
  field(r, 0, 'ランク', val('pr') ? val('pr') + '級' : '');
  field(r, 1, 'スキル', val('ps') ? val('ps') + (val('psl') ? ' Lv' + val('psl') : '') : '', SKC[val('ps')]);
  field(r, 2, '特性', val('pt') ? val('pt') + (val('ptl') ? ' Lv' + val('ptl') : '') : '', SKC[val('pt')]);
  if (rows[r][2].v !== '—' && val('pr')) Object.assign(rows[r][2], { bg: val('pr') === 'S' ? '#fff200' : val('pr') === 'A' ? '#ffb3e0' : FILL, fc: '#111827' });
  spacer(6);
  r = newRow(26);
  ['蹄鉄', '鞍', '手綱'].forEach((p, i) => {
    const s = val('q' + i + 's'), rk = val('q' + i + 'r'), en = val('q' + i + 'e');
    const c = SLOT[i];
    set(r, c, { v: p, fc: NAVY, b: 1, bg: CARD, va: 'MIDDLE' });
    set(r, c + 1, { v: s || '—', bg: s ? FILL : '#f3f4f6', fc: s ? FILLT : LIGHT, b: s ? 1 : 0, va: 'MIDDLE' });
    const re = (rk || '') + (en ? '+' + String(en).replace(/^\+/, '') : '');
    set(r, c + 2, { v: re || '—', bg: rk === 'S' ? '#fff200' : rk === 'A' ? '#ffb3e0' : '#f3f4f6', fc: re ? '#111827' : LIGHT, b: 1, ha: 'CENTER', va: 'MIDDLE' });
  });
  spacer(6);
  card(r0, rows.length - 1, 1, 11);
  spacer(12);

  // ── 攻撃速度 ──
  heading('攻撃速度', $('bsum') ? $('bsum').textContent : '');
  r0 = rows.length;
  const sumRows = $('sum') ? [...$('sum').querySelectorAll('tr')].map(tr => [...tr.children].map(td => ({ t: td.textContent, c: td.className }))) : [];
  const nRows = Math.max(4, sumRows.length + 1);
  spacer(6);
  const start = rows.length;
  for (let i = 0; i < nRows; i++) newRow(24);
  const msgEl = $('msg') && $('msg').firstElementChild;
  set(start, 1, { v: '今の攻撃速度', fc: GRAY, sz: 9, bg: CARD }, 3);
  set(start + 1, 1, { v: $('spd') ? $('spd').textContent : '', fc: NAVY, b: 1, sz: 22, bg: CARD, va: 'MIDDLE' }, 3);
  heights[start + 1] = 40;
  set(start + 2, 1, { v: $('msg') ? $('msg').textContent : '', fc: msgEl && /ok/.test(msgEl.className) ? '#15803d' : '#dc2626', b: 1, sz: 10, bg: CARD, wrap: 1 }, 3);
  set(start + 3, 1, { v: $('need') ? $('need').textContent : '', fc: GRAY, sz: 9, bg: CARD, wrap: 1 }, 3);
  // 表（OP・目標・合計・過不足・ペット）
  const head = ['OP', '目標', '合計', '過不足', 'ペット'];
  const tc = [[5, 2], [7, 1], [8, 2], [10, 1], [11, 1]];
  head.forEach((h, k) => set(start, tc[k][0], { v: h, bg: '#e9edf5', fc: NAVY, b: 1, sz: 9, ha: k ? 'CENTER' : 'LEFT', va: 'MIDDLE' }, tc[k][1]));
  sumRows.forEach((cells, i) => {
    [0, 1, 2, 3, 4].forEach(k => {
      const cl = cells[k] || { t: '', c: '' };
      const o = { v: k && cl.t !== '' && !isNaN(cl.t) ? Number(cl.t) : cl.t, bg: CARD, fc: '#374151', ha: k ? 'CENTER' : 'LEFT', va: 'MIDDLE' };
      if (/short/.test(cl.c)) Object.assign(o, { bg: '#ffdde3', fc: '#dc2626', b: 1 });
      if (/extra/.test(cl.c)) Object.assign(o, { bg: '#cfe0ff', fc: '#1a45a0', b: 1 });
      if (/spare/.test(cl.c)) Object.assign(o, { bg: '#e8f0ff', fc: '#1f4fae' });
      if (/just/.test(cl.c)) Object.assign(o, { bg: '#dcfce7', fc: '#14612f', b: 1 });
      set(start + 1 + i, tc[k][0], o, tc[k][1]);
    });
  });
  spacer(6);
  card(r0, rows.length - 1, 1, 11);
  spacer(12);

  // ── 装備OP ──
  heading('装備OP');
  const cards = $('parts') ? [...$('parts').children].filter(e => e.classList.contains('card')) : [];
  const ICON = { '武器': '🗡', '頭': '⛑', '胴': '🥋', '手': '🧤', '足': '👢', '腰': '🎗', '首': '📿', '指': '💍' };
  function partLines(cd) {
    const out = [];
    const pn = cd.querySelector('.ph b'), tag = cd.querySelector('.ph .tag');
    out.push({ head: (ICON[pn ? pn.textContent : ''] || '') + ' ' + (pn ? pn.textContent : ''), tag: tag && !tag.hidden ? tag.textContent : '' });
    cd.querySelectorAll(':scope > .row, :scope > .btm > .row').forEach(row => {
      if (row.hidden || row.offsetParent === null) return;
      const lab = row.querySelector(':scope > span');
      const label = lab ? lab.textContent.replace(/\s+/g, '') : '';
      const pairs = row.querySelectorAll('.pair');
      if (!pairs.length) {
        const s = row.querySelector('select,input');
        if (!s) return;
        const t = s.tagName === 'SELECT' ? (s.value ? s.selectedOptions[0].text : '') : s.value;
        if (!t || /なし|選択/.test(t)) return;
        out.push({ label, name: t, q: s.classList.contains('qname') || /最上級/.test(t) });
        return;
      }
      let first = true;
      pairs.forEach(pr => {
        const s = pr.querySelector('select'), inp = pr.querySelector('input') || pr.querySelectorAll('select')[1];
        if (!s || pr.offsetParent === null) return;
        const name = s.value ? s.selectedOptions[0].text : '';
        if (!name) return;
        const uq = s.classList.contains('uqop') || /固有/.test(label);
        out.push({ label: first ? label : '', op: name, color: uq ? GOLDT : rgb(s.style.color || getComputedStyle(s).color), v: inp ? inp.value : '', top: inp && inp.classList.contains('top'), uq, rare: s.classList.contains('rare') || (inp && inp.classList.contains('rare')) });
        first = false;
      });
    });
    return out;
  }
  for (let band = 0; band < cards.length; band += 3) {
    const group = cards.slice(band, band + 3).map(partLines);
    const h = Math.max(...group.map(g => g.length));
    r0 = rows.length; spacer(6);
    const s0 = rows.length;
    for (let i = 0; i < h; i++) newRow(24);
    group.forEach((lines, k) => {
      const c = SLOT[k];
      lines.forEach((ln, i) => {
        const rr = s0 + i;
        if (ln.head !== undefined) {
          const wide = ln.tag && ln.tag.length > 5;
          set(rr, c, { v: ln.head, fc: NAVY, b: 1, sz: 11, bg: CARD, va: 'MIDDLE' }, wide ? 1 : 2);
          if (wide) set(rr, c + 1, { v: ln.tag, bg: '#e0e7ff', fc: '#3730a3', sz: 9, b: 1, ha: 'CENTER', va: 'MIDDLE' }, 2);
          else if (ln.tag) set(rr, c + 2, { v: ln.tag, bg: ln.tag === 'ユニーク' ? '#fde68a' : '#e0e7ff', fc: ln.tag === 'ユニーク' ? GOLDT : '#3730a3', sz: 8, b: 1, ha: 'CENTER', va: 'MIDDLE', wrap: 1 });
          return;
        }
        set(rr, c, { v: ln.label, fc: ln.uq ? '#b7791f' : GRAY, sz: 9, bg: CARD, va: 'MIDDLE', b: ln.uq ? 1 : 0 });
        if (ln.name !== undefined) { set(rr, c + 1, { v: ln.name, bg: ln.q ? GOLD : '#f3f6fb', fc: ln.q ? GOLDT : '#1f2937', b: 1, va: 'MIDDLE' }, 2); return; }
        const gold = ln.uq || ln.rare;
        set(rr, c + 1, { v: (gold ? '★' : '') + ln.op, fc: gold ? GOLDT : (ln.color || '#1f2937'), b: 1, bg: ln.rare ? RARE : gold ? '#fff1c2' : CARD, va: 'MIDDLE' });
        const vv = ln.v === '' ? (gold ? '—' : '') : Number(ln.v);
        set(rr, c + 2, { v: vv, ha: 'CENTER', va: 'MIDDLE', b: ln.top || gold ? 1 : 0, bg: ln.rare ? RARE : ln.top ? GOLD : gold ? '#fff1c2' : '#f8fafc', fc: ln.top || gold ? GOLDT : '#374151' });
      });
    });
    spacer(6);
    group.forEach((_, k) => card(r0, rows.length - 1, SLOT[k], SLOT[k] + 2));
    spacer(12);
  }

  // ── まとめ（HTML版と同じく「加算していない／している」に分けて表示） ──
  function list(title, groups) {
    const gs = groups.map(([sub, id]) => [sub, $(id) ? [...$(id).children].filter(d => !d.hidden) : []]).filter(g => g[1].length);
    if (!gs.length) return;
    heading(title);
    r0 = rows.length; spacer(6);
    gs.forEach(([sub, items]) => {
      r = newRow(20); set(r, 1, { v: sub, fc: GRAY, sz: 9, b: 1, bg: CARD, va: 'BOTTOM' }, 11);
      for (let i = 0; i < items.length; i += 3) {
        const part = items.slice(i, i + 3);
        const long = part.some(d => ((d.querySelector('span') || d).textContent || '').length > 20);
        r = newRow(long ? 36 : 24);
        part.forEach((d, k) => {
          const sp = d.querySelector('span'), it = sp && sp.querySelector('i'), rare = d.classList.contains('rare'), z = d.classList.contains('z');
          const t = (sp ? sp.textContent : d.textContent).trim();
          const c = SLOT[k], bg = rare ? '#fff1c2' : z ? '#f8fafc' : '#f3f6fb';
          set(r, c, { v: t, fc: rare ? GOLDT : z && !it ? LIGHT : it ? (rgb(it.style.color) || '#374151') : '#374151', b: rare || it ? 1 : 0, bg, sz: 9, va: 'MIDDLE', wrap: 1 }, 2);
          const b = d.querySelector('b');
          set(r, c + 2, { v: b ? b.textContent : '', fc: rare ? GOLDT : z ? LIGHT : NAVY, b: 1, bg, ha: 'RIGHT', sz: 9, va: 'MIDDLE', wrap: 1 });
        });
      }
    });
    spacer(6);
    card(r0, rows.length - 1, 1, 11);
    spacer(12);
  }
  list('固有装備まとめ', [['通常OPの合計に加算していない', 'uqs'], ['通常OPの合計に加算している', 'uqi']]);
  list('ペットのまとめ', [['通常OPの合計に加算していない', 'pout'], ['通常OPの合計に加算している', 'pin']]);
  list('焼き入れのまとめ', [['通常OPの合計に加算していない', 'tms'], ['通常OPの合計に加算している', 'tmi']]);

  // ── 通常OPの合計 ──
  heading('通常OPの合計', 'ランダムOP・固定OP・カオスOP・焼き入れ・ルーン・ペットを含む');
  const all = $('all') ? [...$('all').children] : [];
  r0 = rows.length; spacer(6);
  for (let i = 0; i < all.length; i += 3) {
    r = newRow(22);
    all.slice(i, i + 3).forEach((d, k) => {
      const sp = d.querySelector('span'), z = d.classList.contains('z');
      const c = SLOT[k];
      set(r, c, { v: sp ? sp.textContent : '', fc: z ? LIGHT : (rgb(sp && sp.style.color) || '#374151'), b: 1, bg: z ? '#f8fafc' : '#f3f6fb', va: 'MIDDLE' }, 2);
      const b = d.querySelector('b');
      set(r, c + 2, { v: b ? Number(b.textContent) : '', fc: z ? LIGHT : NAVY, b: 1, bg: z ? '#f8fafc' : '#f3f6fb', ha: 'RIGHT', va: 'MIDDLE' });
    });
  }
  spacer(6);
  card(r0, rows.length - 1, 1, 11);
  spacer(12);

  // ── 文字が切れないように合わせる：少し長いだけなら文字を小さく、だめなら折り返して行を高くする ──
  const tw = (t, sz, b) => [...t].reduce((a, ch) => a + (/[ -~｡-ﾟ]/.test(ch) ? .58 : 1), 0) * sz * 4 / 3 * (b ? 1.03 : 1);
  const span = {}; merges.forEach(m => { span[m[0] + ',' + m[1]] = m[3]; });
  rows.forEach((row, ri) => row.forEach((c, ci) => {
    const t = c.v === undefined || c.v === null ? '' : String(c.v);
    if (!t) return;
    let w = -8; for (let k = 0; k < (span[ri + ',' + ci] || 1); k++) w += W[ci + k];
    const ls = t.split('\n'), long = z => Math.max(...ls.map(x => tw(x, z, c.b)));
    let z = c.sz || 10;
    if (!c.wrap && ls.length === 1) {
      if (long(z) <= w + 5) return;
      for (const y of [z - 1, z - 2]) if (y >= 8 && long(y) <= w + 4) { c.sz = y; return; }
      c.wrap = 1;
    }
    if (ls.length > 1) c.wrap = 1;
    const n = ls.reduce((a, x) => a + Math.max(1, Math.ceil(tw(x, z, c.b) / w)), 0);
    heights[ri] = Math.max(heights[ri], n > 1 ? Math.ceil(n * z * 4 / 3 * 1.32 + 6) : 0);
  }));

  return { widths: W, rows, heights, merges, boxes, line: LINE, page: PAGE };
};
// ── 入力画面とスプレッドシートをつなぐ部分 ──
(function () {
  const $g = id => document.getElementById('ehtc-' + id);
  const val = k => { const e = $g(k); return e ? e.value : ''; };
  const txt = k => { const e = $g(k); if (!e || !e.value) return ''; const o = e.selectedOptions && e.selectedOptions[0]; return o ? o.text : e.value; };
  const run = () => google.script.run;

  // ボタン類を作る（ファイル保存・読み込みは、ほかの人とビルドを受け渡しするときに使う）
  const ex = $g('exp'), im = $g('imp');
  if (ex && !$g('gtab')) {
    const mk = (tag, id, text) => { const e = document.createElement(tag); e.className = 'sub'; e.id = 'ehtc-' + id; if (tag === 'button') e.type = 'button'; if (text) e.textContent = text; ex.parentNode.insertBefore(e, ex); return e; };
    mk('select', 'gtab').setAttribute('aria-label', 'ハンターのタブ');
    mk('button', 'gload', '読み込む');
    mk('button', 'gsave', 'このタブに保存');
    const st = mk('span', 'gstat', ''); st.className = ''; st.style.cssText = 'font-size:12px;color:#6b7280;align-self:center;min-width:9em';
  }
  const stat = (t, color) => { const e = $g('gstat'); if (e) { e.textContent = t; e.style.color = color || '#6b7280'; } };

  // ── まとめの1行（B〜AE列）──
  const JC = { 'バーサーカー': ['#d9463f', '#fde3e1'], 'パラディン': ['#b38600', '#fff3c4'], 'レンジャー': ['#2f9158', '#dcf3e4'], 'ソーサラー': ['#3a72d0', '#e0ebfb'], 'ダークナイト': ['#8a55d6', '#eee3fc'] };
  const TASK = { 'ボス': '#e0393e', '悪魔': '#2a4fd8', '霊長': '#ef8a12', '動物': '#2ea043', 'アンデッド': '#6a2fc9', 'タンク': '#475569', 'PVP': '#be185d' };
  const RAR = { 'ULTIMATE': ['#ff4fd7', '#ffffff'], 'LEGENDARY': ['#ffdfdf', '#c4151c'], 'HEROIC': ['#dcebff', '#1d5fc6'], 'SUPERIOR': ['#fff4c2', '#896a00'], 'RARE': ['#eee2ff', '#7a3ed1'] };
  const SK = { '猛烈な攻撃': ['猛烈', '#e53935'], '堅固な防御': ['堅固', '#4472c4'], '機敏な動き': ['機敏', '#4472c4'], '勇猛さ': ['勇猛', '#7030a0'] };
  const SER = { '聖なる結束': '聖', '卑劣な狩人': '卑劣', '鋼鉄突撃隊': '鋼鉄', '堕落した呪い': '堕落' };
  const RK = { 'S': '#fff200', 'A': '#ff9ad5', 'B': '#bfdbfe', 'C': '#e5e7eb' };
  function summaryRow() {
    const L = window.ehtcLast || {}, T = L.tot || {}, C = L.cnt || {};
    const num = x => (x == null || x === '' ? '' : x);
    const W = { bg: '#ffffff', fc: '#1f2937' };
    const cell = (v, o) => Object.assign({ v: v == null ? '' : v }, W, o || {});
    const jc = JC[val('job')] || ['#374151', '#f3f4f6'];
    const tr = [['qk', 'クイックン'], ['tr_da', 'ダブルアタック'], ['tr_cu', 'カーズ'], ['tr_st', 'ストーンスキン'], ['tr_pe', 'ペネトレーション'], ['tr_vi', 'バイタル'], ['tr_si', '第六感'], ['tr_fi', 'ファインディング'], ['tr_ri', 'リッチ'], ['tr_wi', 'ウィズダム']]
      .map(([k, l]) => { const m = /Lv(\d)/.exec(val(k)); return m ? l + m[1] : ''; }).filter(Boolean).join('・');
    const vt = Object.keys(C).filter(k => /^美徳-/.test(k) && C[k] > 0).sort((a, b) => C[b] - C[a])
      .map(k => ({ '献身': '◆', '正義': 'Π', '名誉': '♛', '慈悲': '♥', '霊性': '✚' }[k.slice(3)] || '') + k.slice(3) + C[k]).join('・');
    const sk = k => { const s = val(k); if (!s) return cell(''); const m = SK[s] || [s.slice(0, 4), '#64748b']; const lv = val(k + 'l'); return cell(m[0] + (lv ? lv : ''), { bg: m[1], fc: '#ffffff', b: 1, ha: 'CENTER' }); };
    const pq = i => { const s = val('q' + i + 's'), r = val('q' + i + 'r'); if (!s) return cell(''); return cell(SER[s] || s.slice(0, 3), { bg: RK[r] || '#f3f4f6', fc: '#111827', b: 1, ha: 'CENTER' }); };
    // 担当の種族ダメージ（タンクは体力）を種族の色で目立たせる
    const SPC = { '霊長類': '#ef8a12', '悪魔類': '#2a4fd8', '動物類': '#2ea043', 'アンデッド類': '#6a2fc9', 'ボス類': '#e0393e', '体力': '#e5485d' };
    const SPL = { '霊長類': '#fdebd3', '悪魔類': '#dfe6fb', '動物類': '#dcf3e2', 'アンデッド類': '#ebe1fa', 'ボス類': '#fde0e1', '体力': '#fde3e7' };
    const focus = { 'ボス': 'ボス類', '悪魔': '悪魔類', '霊長': '霊長類', 'PVP': '霊長類', '動物': '動物類', 'アンデッド': 'アンデッド類', 'タンク': '体力' }[val('task')];
    const op = k => cell(num(T[k]), k === focus ? { ha: 'RIGHT', bg: SPL[k], fc: SPC[k], b: 1 } : { ha: 'RIGHT' });
    const lack = num(L.lack);
    const out = [
      cell(val('name'), { bg: jc[1], fc: jc[0], b: 1 }),
      cell(val('j4') || val('j3') || val('j2') || val('job'), { bg: jc[1], fc: jc[0], b: 1 }),
      cell(val('task'), TASK[val('task')] ? { bg: TASK[val('task')], fc: '#ffffff', b: 1, ha: 'CENTER' } : {}),
      cell(val('pers')),
      cell(val('rar'), RAR[val('rar')] ? { bg: RAR[val('rar')][0], fc: RAR[val('rar')][1], b: 1, ha: 'CENTER' } : {}),
      cell(tr), cell(vt),
      cell(val('pr'), val('pr') ? { bg: RK[val('pr')] || '#f3f4f6', fc: '#111827', b: 1, ha: 'CENTER' } : {}),
      sk('ps'), sk('pt'), pq(0), pq(1), pq(2),
      cell((val('wp') || '').replace(/^超越した/, '')), cell(txt('rk1')), cell([val('u1'), val('u2')].filter(Boolean).join(' / ')),
      cell(L.spd == null ? '' : Math.round(L.spd * 1000) / 1000, { ha: 'RIGHT' }),
      cell(lack, lack === '' ? {} : (lack > 0 ? { fc: '#dc2626', b: 1, ha: 'RIGHT', bg: '#ffe4e8' } : { fc: '#15803d', b: 1, ha: 'RIGHT' })),
      op('致命打率'), op('回避率'), op('被ダメ25%カット率'), op('全体攻撃力'), op('致命被害'),
      op('霊長類'), op('ボス類'), op('悪魔類'), op('動物類'), op('アンデッド類'), op('体力'), op('吸血'),
      cell(val('memo'), { wrap: 1 })
    ];
    // まとめの見出し名（この名前の列に書き込むので、まとめの列を並べ替えても大丈夫）
    const H = ['名前', '職業', '担当', '性格', 'レアリティ', '特性', '美徳', 'ランク', 'スキル', 'ペット特性', '蹄鉄', '鞍', '手綱', '武器', '頭', 'ユニーク',
      '攻撃速度（秒）', '0.25まで', '致命打率', '回避率', '被ダメ25%カット率', '全体攻撃力', '致命被害', '霊長類', 'ボス類', '悪魔類', '動物類', 'アンデッド類', '体力', '吸血', 'メモ'];
    return out.map((c, i) => Object.assign(c, { h: H[i] }));
  }

  // 読み込んだ内容が全部画面に入ったか確かめる（入っていなければもう一度読み込む）
  function loadSafe(o) {
    Object.keys(o).forEach(k => { if (o[k] === 'デヴァウア発動率') o[k] = 'デヴァウアー発動率'; }); // 前の表記で保存されたデータ
    const ok = () => { const s = EHTC.get(); return Object.keys(o).every(k => String(s[k] == null ? '' : s[k]) === String(o[k])); };
    for (let i = 0; i < 3; i++) { EHTC.load(o); if (ok()) return true; }
    return false;
  }

  // ── 読み込み・保存 ──
  // 自動保存はしない。タブに書き込むのは「このタブに保存」を押したときだけ
  let loaded = '', quietUntil = 0, gen = 0, edits = 0, savedAt = 0;
  const dirty = () => edits !== savedAt;
  // 保存していない変更があるときは、画面の中身を入れ替える前に確認する
  function guard(what, go) { if (!dirty()) return go(); ask('まだ保存していない変更があります。保存せずに' + what + 'か？', () => { if (loaded) delDraft(loaded); go(); }, '保存せずに読み込む'); }
  // 保存せずに閉じたときの控え。このブラウザにだけ残し、次に同じハンターを開いたとき「続きから始めますか？」と聞く（勝手には戻さない）
  const DK = 'ehts-hikae:'; let dt = 0;
  const same = (a, b) => { const c = o => JSON.stringify(Object.keys(o).filter(k => o[k] != null && String(o[k]) !== '').sort().map(k => [k, String(o[k])])); return c(a) === c(b); };
  const getDraft = t => { try { return JSON.parse(localStorage.getItem(DK + t) || 'null'); } catch (x) { return null; } };
  const delDraft = t => { try { localStorage.removeItem(DK + t); } catch (x) { } };
  let base = '';
  function putDraft() { clearTimeout(dt); const t = loaded; if (!t || !dirty() || window.EHT_REBUILD) return; dt = setTimeout(() => { if (t !== loaded || !dirty()) return; try { localStorage.setItem(DK + t, JSON.stringify({ b: base, d: EHTC.get() })); } catch (x) { } }, 250); }
  function offer(t) {
    const w = getDraft(t); if (!w || !w.d || w.b !== base) return;
    let o = {}; try { o = base ? JSON.parse(base) : {}; } catch (x) { }
    if (same(w.d, o)) return delDraft(t);
    ask('「' + t + '」には、保存せずに閉じた変更が残っています。続きから始めますか？', () => {
      quietUntil = Date.now() + 1500;
      if (!loadSafe(w.d)) EHTC.alert('一部が戻せませんでした。内容を確かめてから保存してください');
      edits++; stat('保存していない変更があります', '#b45309'); putDraft();
    }, '続きから始める', { no: '変更を捨てる', onNo: () => delDraft(t) });
  }
  // 閉じる：保存していない変更があれば、保存するか聞く
  function closeBtn() {
    const H = window.google && google.script && google.script.host; if (!H || !H.close) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'gs-close'; b.textContent = '閉じる';
    b.style.cssText = 'position:fixed;right:14px;bottom:12px;z-index:80;padding:10px 20px;border-radius:999px;border:2px solid #fff;background:#334155;color:#fff;font:700 15px/1.2 sans-serif;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.35)';
    const bye = () => { savedAt = edits; clearTimeout(dt); H.close(); };
    b.onclick = () => {
      if (window.EHT_REBUILD) return EHTC.alert('作り直しの途中です。終わってから閉じてください');
      if (!dirty()) return bye();
      ask('保存していない変更があります。' + (loaded ? '「' + $g('gtab').value + '」に' : '') + (loaded ? '上書きしますか？' : '保存しますか？'), () => manualSave(bye), '上書きして閉じる', { no: 'キャンセル', mid: '保存せずに閉じる', onMid: () => { if (loaded) delDraft(loaded); bye(); } });
    };
    document.body.appendChild(b); document.body.style.paddingBottom = '64px';
  }
  // ブラウザのタブごと閉じるときは、ブラウザの確認を出す
  window.addEventListener('beforeunload', e => { if (dirty()) { e.preventDefault(); e.returnValue = ''; } });
  function busy(b) { ['gload', 'gsave'].forEach(k => { const e = $g(k); if (e) e.disabled = b; }); }
  function fillTabs(list, sel) {
    const e = $g('gtab');
    e.innerHTML = list.map(t => '<option>' + t.replace(/[<&]/g, '') + '</option>').join('');
    e.value = sel; if (!e.value && list.length) e.value = list[0];
  }
  function tabs(sel, then, fail) {
    run().withSuccessHandler(r => { fillTabs(r.tabs, sel || r.active); if (then) then(r); })
      .withFailureHandler(er => { if (fail) fail(er); }).getTabs();
  }
  // 開いた直後：目的のハンターを読み込み終えるまで、入力画面を幕で隠す（違うハンターが見えたり、編集されたりしないように）
  function cover(msg, retry) {
    let o = document.getElementById('gs-cover');
    if (msg === null) { if (o) o.remove(); return; }
    if (!o) {
      o = document.createElement('div'); o.id = 'gs-cover';
      o.style.cssText = 'position:fixed;inset:0;background:#f8fafc;color:#1f2937;display:flex;flex-direction:column;gap:16px;align-items:center;justify-content:center;z-index:9998;font:700 17px/1.7 sans-serif;text-align:center;padding:20px';
      document.body.appendChild(o);
    }
    o.textContent = msg;
    if (retry) {
      const b = document.createElement('button'); b.type = 'button'; b.id = 'gs-retry'; b.textContent = 'もう一度読み込む';
      b.style.cssText = 'padding:9px 20px;border-radius:10px;border:0;background:#e0507a;color:#fff;font:inherit;font-size:15px;cursor:pointer';
      b.onclick = retry; o.appendChild(b);
    }
  }
  let turn = 0;
  function begin() {
    const my = ++turn; let end = false;
    const bad = () => { if (my !== turn || end) return; end = true; clearTimeout(tm); cover('スプレッドシートから読み込めませんでした。', begin); };
    const tm = setTimeout(bad, 40000);
    busy(true); cover('読み込み中…');
    tabs('', r => {
      if (my !== turn || end) return;
      if (window.EHT_REBUILD) { end = true; clearTimeout(tm); busy(false); cover(null); rebuildAll(r.tabs); return; }
      const t = $g('gtab').value;
      if (!t) return bad();
      cover('「' + t + '」を読み込み中…');
      load(t, true, null, { live: () => my === turn && !end, ok: () => { end = true; clearTimeout(tm); cover(null); }, bad });
    }, bad);
  }
  function load(t, quiet, then, first) {
    if (!t) return;
    gen++;
    busy(true); stat('読み込み中…');
    run().withSuccessHandler(j => {
      if (first && !first.live()) return;
      busy(false);
      let o = {}; try { o = j ? JSON.parse(j) : {}; } catch (x) { }
      quietUntil = Date.now() + 1500;
      const okLoad = loadSafe(o); loaded = okLoad ? t : ''; base = j || ''; savedAt = edits;
      if (!okLoad) EHTC.alert('「' + t + '」の一部が読み込めませんでした。このまま保存すると、読み込めなかった部分が消えます。'); stat('「' + t + '」を表示中');
      if (first) first.ok();
      if (!quiet) EHTC.alert('「' + t + '」を読み込みました');
      if (then) setTimeout(then, 400);
      if (loaded && !window.EHT_REBUILD) offer(t);
    }).withFailureHandler(er => { if (first) return first.bad(); busy(false); stat(''); EHTC.alert('読み込めませんでした：' + er.message); }).getData(t);
  }
  function save(t, done, fail) {
    const st = EHTC.get();
    const row = summaryRow(), js = JSON.stringify(st);
    const view = window.ehtView();
    const my = gen, at = edits;
    stat('保存中…');
    run().withSuccessHandler(nt => {
      // 保存中に別のタブやファイルを読み込んでいたら、保存先は変えない
      if (my === gen) { delDraft(t); delDraft(nt); base = js; loaded = nt; savedAt = at; if (dirty()) putDraft(); if (dirty()) stat('保存していない変更があります', '#b45309'); else stat('「' + nt + '」に保存しました', '#15803d'); if (nt !== t) tabs(nt); }
      else if (nt !== t) tabs(loaded || $g('gtab').value);
      if (done) done(nt);
    }).withFailureHandler(er => {
      stat('保存できませんでした', '#dc2626');
      if (fail) fail(er); else EHTC.alert('保存できませんでした：' + er.message);
    }).saveData(t, js, row, view);
  }
  // 手で保存：読み込んだタブ以外に保存するときだけ上書きを確認
  function manualSave(after) {
    const t = $g('gtab').value; if (!t) return;
    const go = () => { busy(true); save(t, nt => { busy(false); if (after) after(); else EHTC.alert('「' + nt + '」に保存しました'); }, er => { busy(false); EHTC.alert('保存できませんでした：' + er.message); }); };
    if (t === loaded) return go();
    busy(true);
    run().withSuccessHandler(j => { busy(false); if (j) ask('「' + t + '」を上書きしますか？', go); else go(); })
      .withFailureHandler(er => { busy(false); EHTC.alert('保存できませんでした：' + er.message); }).getData(t);
  }
  const host = document.getElementById('ehtc') || document.body;
  const onEdit = e => {
    // ファイルを読み込むとき：開いていたタブにうっかり上書きしないよう、保存先を外す
    if (e.target && e.target.id === 'ehtc-file') {
      if (e.type !== 'change' || !e.target.files || !e.target.files[0]) return;
      gen++; loaded = ''; edits++; quietUntil = Date.now() + 1500;
      stat('ファイルの内容です。保存先のタブを選んで「このタブに保存」を押してください', '#b45309');
      return;
    }
    if (Date.now() < quietUntil || window.EHT_REBUILD) return;
    if (e.target && /^ehtc-(g|theme)/.test(e.target.id || '')) return;
    edits++; stat('保存していない変更があります', '#b45309'); putDraft();
  };
  host.addEventListener('change', onEdit, true);
  host.addEventListener('input', onEdit, true);

  // 「ファイルを読み込む」も、保存していない変更があれば確認してから
  let pass = false;
  host.addEventListener('click', e => {
    if (pass || !dirty() || !e.target.closest || !e.target.closest('#ehtc-imp')) return;
    e.preventDefault(); e.stopPropagation();
    guard('ファイルを読み込みます', () => { pass = true; try { $g('imp').click(); } finally { pass = false; } });
  }, true);

  function ask(msg, ok, yes, opt) {
    opt = opt || {};
    let o = document.getElementById('gs-ask');
    if (!o) {
      o = document.createElement('div'); o.id = 'gs-ask';
      o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;z-index:9999;font-family:inherit';
      o.innerHTML = '<div style="background:#fff;color:#222;border-radius:14px;padding:20px 22px;max-width:420px;box-shadow:0 8px 30px rgba(0,0,0,.25);font-size:15px;line-height:1.6"><div id="gs-askm" style="margin-bottom:16px;font-weight:700"></div><div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" id="gs-no" style="padding:8px 16px;border-radius:10px;border:1px solid #ccc;background:#f3f4f6;font:inherit;cursor:pointer">やめる</button><button type="button" id="gs-yes" style="padding:8px 16px;border-radius:10px;border:0;background:#e0507a;color:#fff;font:inherit;font-weight:700;cursor:pointer">上書きする</button></div></div>';
      document.body.appendChild(o);
    }
    document.getElementById('gs-yes').textContent = yes || '上書きする';
    document.getElementById('gs-askm').textContent = msg; o.style.display = 'flex';
    const no = document.getElementById('gs-no'); no.textContent = opt.no || 'キャンセル';
    no.onclick = () => { o.style.display = 'none'; if (opt.onNo) opt.onNo(); };
    let md = document.getElementById('gs-mid');
    if (!md) { md = no.cloneNode(false); md.id = 'gs-mid'; no.after(md); }
    md.textContent = opt.mid || ''; md.style.display = opt.mid ? '' : 'none';
    md.onclick = () => { o.style.display = 'none'; if (opt.onMid) opt.onMid(); };
    document.getElementById('gs-yes').onclick = () => { o.style.display = 'none'; ok(); };
  }

  // ── 全タブ作り直し ──
  function rebuildAll(list) {
    let i = 0, ok = 0; const bad = [];
    const next = () => {
      if (i >= list.length) { stat('作り直しが終わりました（' + ok + '件）', '#15803d'); EHTC.alert('すべてのタブを作り直しました（' + ok + '件）' + (bad.length ? '。読み込めずに飛ばしたタブ：' + bad.join('、') : '')); window.EHT_REBUILD = 0; tabs(loaded); return; }
      const t = list[i++];
      stat('作り直し中… ' + i + ' / ' + list.length + '　' + t, '#b45309');
      run().withSuccessHandler(j => {
        if (!j) return next();
        let o = {}; try { o = JSON.parse(j); } catch (x) { return next(); }
        quietUntil = Date.now() + 1500;
        if (!loadSafe(o)) { bad.push(t); return next(); }
        loaded = t;
        setTimeout(() => save(t, () => { ok++; next(); }, () => next()), 300);
      }).withFailureHandler(() => next()).getData(t);
    };
    next();
  }

  $g('gload').addEventListener('click', () => guard('「' + $g('gtab').value + '」を読み込みます', () => load($g('gtab').value, false)));
  $g('gsave').addEventListener('click', () => manualSave());
  closeBtn();
  begin();
})();
