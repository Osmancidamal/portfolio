(() => {
  'use strict';

  const SITE = window.SITE || {};
  const PROJECTS = window.PROJECTS || {};
  Object.entries(window.ARTICLES || {}).forEach(([id, a]) => { if (PROJECTS[id]) PROJECTS[id].article = a; });
  const stage = document.getElementById('stage');
  const svg = document.getElementById('sheet');
  const tip = document.getElementById('tip');
  const quick = document.getElementById('quickview');
  const page = document.getElementById('project');
  const hero = page.querySelector('.pj-hero');
  const body = page.querySelector('.pj-body');
  const sheetMask = page.querySelector('.pj-sheet');      // frame of the blueprint (moves up to roll it away)
  const sheetLayer = page.querySelector('.pj-sheet-in');  // blueprint paper the drawing lands on (moves back down)
  const intro = page.querySelector('.pj-intro');          // title + summary under the drawing (reveal pages)
  const photoFig = page.querySelector('.pj-photo');       // real photo under the blueprint
  const photoImg = photoFig.querySelector('img');
  const titleBlock = photoFig.querySelector('.pj-tb');
  const edge = page.querySelector('.pj-edge');            // the rule at the bottom of the rolling blueprint
  const label = document.getElementById('pj-label');
  const layer = document.getElementById('flyer-layer');
  // Motion runs on every computer, also where Windows "Animation effects" is off (that setting turned the whole
  // site still on many PCs). Add ?motion=0 to the URL for a still page.
  const reduceMotion = /[?&]motion=0/.test(location.search);
  document.documentElement.classList.toggle('no-motion', reduceMotion);
  document.documentElement.dataset.motion = reduceMotion ? 'reduced' : 'standard';

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isTodo = (s) => /^TODO/.test(String(s ?? ''));
  // unfinished text stays in js/data.js but is not shown: "TODO …" lines vanish, a trailing "TODO: …" is cut off
  const visible = (s) => (isTodo(s) ? '' : String(s ?? '').replace(/\s*TODO\b[\s\S]*$/, ''));

  /* ---------- site info ---------- */
  document.querySelectorAll('[data-bind]').forEach((el) => {
    const v = SITE[el.dataset.bind];
    if (v) el.textContent = v;
  });
  if (SITE.name) document.title = `${SITE.name} — Engineering Sheet`;
  const mail = document.getElementById('mail-link');
  if (SITE.email) mail.setAttribute('href', `mailto:${SITE.email}`); else mail.removeAttribute('href');
  const notesEl = document.getElementById('notes');   // General Notes box was removed from the sheet
  if (notesEl) notesEl.innerHTML = (SITE.notes || [])
    .filter((n) => !isTodo(n)).map((n) => `<li>${esc(n)}</li>`).join('');

  /* ---------- achievements ---------- */
  const ACH_GROUPS = [['competitions', 'COMPETITIONS & AWARDS'], ['roles', 'TEAM ROLES'], ['certificates', 'CERTIFICATES']];
  const ach = SITE.achievements || {};
  // Timeline per group: year column (shown once per year), a rail with one node per row,
  // then the event with its result underneath. Wins get a filled node.
  // Groups only appear when they have filled-in rows (TODO rows stay hidden).
  // label = null: no heading (the box on the sheet already names it, e.g. INTERNSHIPS).
  const timeline = ([key, label]) => {
    const rows = (ach[key] || []).filter((a) => !isTodo(a.title) && !isTodo(a.year));
    // With months: each new year becomes a header row on the rail and the left column shows the month.
    // Without months (roles, certificates): the left column shows the year, once per year.
    const byMonth = rows.some((a) => a.month);
    let prev = null;
    const items = rows.map((a) => {
      const [event, ...rest] = String(a.title).split(' — ');
      const result = rest.join(' — ');
      const newYear = a.year !== prev;
      const first = newYear && prev !== null;
      prev = a.year;
      const win = /\b1st\b|champion|excellence/i.test(result);
      const head = byMonth && newYear
        ? `<li class="y"><span class="yr">${esc(a.year || '—')}</span><span class="node" aria-hidden="true"></span><span class="ev"></span></li>` : '';
      const left = byMonth ? (a.month || '') : (newYear ? (a.year || '—') : '');   // a missing year shows a dash, not the year above
      return head + `<li class="${win ? 'win' : ''}${first && !byMonth ? ' new-yr' : ''}${byMonth ? ' mo' : ''}"><span class="yr">${esc(left)}</span><span class="node" aria-hidden="true"></span>`
        + `<span class="ev">${a.url ? `<a class="ach-link" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(event)} ↗</a>` : esc(event)}`
        + `${result ? `<span class="rs">${esc(result)}</span>` : ''}</span></li>`;
    }).join('');
    return rows.length ? `
    <section class="ach-${key}">
      ${label ? `<h4>${label}</h4>` : ''}
      <ol class="tl${rows.some((a) => a.year) ? '' : ' no-yr'}">${items}</ol>
    </section>` : '';
  };
  document.getElementById('achievements').innerHTML = ACH_GROUPS.map(timeline).join('');
  const internsEl = document.getElementById('internships');
  if (internsEl) internsEl.innerHTML = timeline(['internships', null]);

  /* ---------- draw-in animation ---------- */
  let i = 0;
  svg.querySelectorAll('.draw path, .draw rect, .draw circle, .draw ellipse').forEach((el) => {
    if (el.closest('.fade') || el.classList.contains('hit')) return;
    if (el.closest('.i')) el.classList.add('fx');
    else { el.setAttribute('pathLength', '1'); el.classList.add('dx'); }
    el.style.setProperty('--w', `${(0.3 + Math.min(i, 90) * 0.025).toFixed(3)}s`);
    i++;
  });
  svg.classList.add('play');

  /* ---------- fill the whole window: widen the viewBox, stretch the paper, keep the drawing centered ---------- */
  const papers = svg.querySelectorAll('.paper');
  const border = svg.querySelector('#border'), refs = svg.querySelector('#refs');
  const CONTENT = { x: 190, y: 170, w: 3820, h: 2810 };   // everything inside the border
  const MARGIN = 130;                                      // room for the border band
  let VIEW = { x: 0, y: 0, w: 4200, h: 3150 };
  function drawBorder({ x, y, w, h }, bs = 1) {   // bs: band scale (thinner border band on phones)
    const o = 40 * bs, I = 100 * bs;
    const cols = Math.max(bs < 1 ? 2 : 4, Math.round(w / 520)), rows = Math.max(3, Math.round(h / 480));
    const cw = (w - 2 * I) / cols, rh = (h - 2 * I) / rows;
    let d = '', tx = '';
    for (let k = 1; k < cols; k++) {
      const X = x + I + k * cw;
      d += `M${X} ${y + o}V${y + I} M${X} ${y + h - I}V${y + h - o} `;
    }
    for (let k = 1; k < rows; k++) {
      const Y = y + I + k * rh;
      d += `M${x + o} ${Y}H${x + I} M${x + w - I} ${Y}H${x + w - o} `;
    }
    const tm = (o + I) / 2;                          // middle of the band, where the letters sit
    for (let k = 0; k < cols; k++) {
      const X = x + I + (k + 0.5) * cw;
      tx += `<text x="${X}" y="${y + tm + 12 * bs}">${k + 1}</text><text x="${X}" y="${y + h - tm + 12 * bs}">${k + 1}</text>`;
    }
    for (let k = 0; k < rows; k++) {
      const Y = y + I + (k + 0.5) * rh + 9 * bs, L = String.fromCharCode(65 + (k % 26));
      tx += `<text x="${x + tm}" y="${Y}">${L}</text><text x="${x + w - tm}" y="${Y}">${L}</text>`;
    }
    border.innerHTML = `<rect x="${x + o}" y="${y + o}" width="${w - 2 * o}" height="${h - 2 * o}"/>`
      + `<rect x="${x + I}" y="${y + I}" width="${w - 2 * I}" height="${h - 2 * I}"/><path d="${d}"/>`;
    refs.innerHTML = tx;
    border.querySelectorAll('rect, path').forEach((el) => el.setAttribute('pathLength', '1'));
  }

  /* Wide windows: spread the layout sideways instead of leaving empty strips.
     Frames and table lines stretch (strokes don't scale), text and drawings slide with their anchor. */
  const SKIP = '#border, #refs, .paper, defs';
  const layout = [];
  svg.querySelectorAll('text, rect, path, circle, ellipse, foreignObject, .vehicle').forEach((el) => {
    if (el.closest(SKIP)) return;
    if (!el.matches('.vehicle') && el.closest('.vehicle')) return;
    if (el.closest('foreignObject') && el.tagName !== 'foreignObject') return;
    let b; try { b = el.getBBox(); } catch (e) { return; }
    const item = { el, tf: el.getAttribute('transform') || '' };
    if (el.tagName === 'foreignObject') { item.kind = 'fo'; item.x = +el.getAttribute('x'); item.y0 = +el.getAttribute('y'); item.h0 = +el.getAttribute('height'); item.w = +el.getAttribute('width'); }
    else if (el.dataset.ax) { item.kind = 'move'; item.ax = +el.dataset.ax; }   // moves with another element (the e-mail with the name)
    else if (el.tagName === 'text') {
      const a = getComputedStyle(el).textAnchor;
      item.kind = 'move'; item.ax = a === 'middle' ? b.x + b.width / 2 : a === 'end' ? b.x + b.width : b.x;
    } else if (el.matches('.vehicle')) {
      // getBBox is in the drawing's own units: map its centre through the drawing's transform
      const tl = el.transform.baseVal.consolidate(), m = tl ? tl.matrix : { a: 1, c: 0, e: 0 };
      const bx = b.x + b.width / 2, by = b.y + b.height / 2;
      item.kind = 'move'; item.ax = m.a * bx + m.c * by + m.e;
    } else if (b.width < 120) { item.kind = 'move'; item.ax = b.x + b.width / 2; }
    else item.kind = 'scale';
    layout.push(item);
  });
  function spread(k) {
    const cx = CONTENT.x + CONTENT.w / 2;
    layout.forEach((it) => {
      if (it.kind === 'fo') {
        it.el.setAttribute('x', cx + (it.x - cx) * k);
        it.el.setAttribute('width', it.w * k);
        return;
      }
      let tf = it.tf;
      if (k !== 1) {
        tf = it.kind === 'scale'
          ? `translate(${cx * (1 - k)} 0) scale(${k} 1) ${it.tf}`
          : `translate(${(it.ax - cx) * (k - 1)} 0) ${it.tf}`;
      }
      if (tf.trim()) it.el.setAttribute('transform', tf.trim()); else it.el.removeAttribute('transform');
    });
  }
  /* ---------- phones: the same sheet, its boxes stacked in one column ----------
     Each box keeps its drawing and lettering at a readable size; frames stretch to the column and the
     wide rocket box shrinks its drawing to fit. It stays one SVG, so tapping and the flight still work. */
  const COL = 1000, MPAD = 70;   // column width and border band on phones, sheet units
  const BOXES = [                // source boxes, in the order they stack on a phone
    { x: 200, y: 170, w: 2700, h: 260, header: true },
    { x: 220, y: 440, w: 2680, h: 960 },      // DRAWING 01 rocket
    { x: 220, y: 1480, w: 860, h: 640 },      // DRAWING 02 LAG-3
    { x: 1130, y: 1480, w: 860, h: 640 },     // DRAWING 03 LAG-4
    { x: 2040, y: 1480, w: 860, h: 640 },     // DRAWING 04 LAG-X
    { x: 990, y: 2190, w: 890, h: 770 },      // DRAWING 06 flight computers
    { x: 220, y: 2190, w: 720, h: 770 },      // DRAWING 05 robot
    { x: 1930, y: 2190, w: 970, h: 770 },     // internships
    { x: 2980, y: 180, w: 1000, h: 2780 }     // achievements
  ];
  const isPhone = () => innerWidth < 600 || (innerWidth < 900 && innerHeight > innerWidth * 1.1);
  const author = svg.querySelector('.author');
  const cue = author && author.querySelector('.cue');
  const mailText = svg.querySelector('#mail-link text');
  let phone = false, hiddenOnPhone = [];
  const STRIP_H = 110;                                  // one row of the rocket key-number strip on a phone (80 on the sheet)
  const clampI = (i) => Math.max(0, Math.min(3, i));
  const stripPath = svg.querySelector('.strip path');
  const stripD = stripPath && stripPath.getAttribute('d');

  function sheetBox(it) {          // bounding box in sheet units, through the element's own transform
    const el = it.el;
    if (it.kind === 'fo') return { x: it.x, y: it.y0, w: it.w, h: +el.getAttribute('height') };
    const b = el.getBBox(), tl = el.transform.baseVal.consolidate();
    const m = tl ? tl.matrix : { a: 1, d: 1, e: 0, f: 0 };
    return { x: m.a * b.x + m.e, y: m.d * b.y + m.f, w: m.a * b.width, h: m.d * b.height };
  }
  function resetPhone() {
    layout.forEach((it) => { if (it.kind === 'fo') { it.el.setAttribute('y', it.y0); it.el.setAttribute('height', it.h0); } });
    hiddenOnPhone.forEach((el) => { el.style.display = ''; });
    hiddenOnPhone = [];
    if (cue) cue.removeAttribute('transform');
    if (stripPath) stripPath.setAttribute('d', stripD);
  }
  // header: the name block scaled to the column, the e-mail and "about me" on a line under it
  function layoutHeader(Y) {
    const tw = Math.max(...[...author.querySelectorAll('.title, .sub')].map((t) => t.getBBox().width));
    const fa = Math.min(1, (COL - 20) / tw);
    author.setAttribute('transform', `translate(0 ${Y}) scale(${fa}) translate(-200 -170)`);
    const line = 470;                                  // baseline of the e-mail line, in header units
    if (cue) {
      const cw = cue.getBBox().width;
      cue.setAttribute('transform', `translate(${200 + (COL - 10) / fa - cw - 1215} ${line - 290})`);
    }
    if (mailText) {
      const mb = mailText.getBBox();
      mailText.setAttribute('transform', `translate(${22 - 1300} ${Y + (line - 170) * fa - 384})`);
      mb.width > COL * 0.6 && mailText.setAttribute('transform', mailText.getAttribute('transform') + ` translate(1300 384) scale(${(COL * 0.6) / mb.width}) translate(-1300 -384)`);
    }
    return (line - 170) * fa + 40;
  }
  function applyPhone() {
    const groups = BOXES.map(() => []);
    layout.forEach((it) => {
      if (it.el === author || it.el === mailText) return;
      const b = sheetBox(it), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      const k = BOXES.findIndex((R) => cx >= R.x - 10 && cx <= R.x + R.w + 10 && cy >= R.y - 10 && cy <= R.y + R.h + 10);
      if (k >= 0) groups[k].push({ it, b });
    });
    let Y = 0;
    BOXES.forEach((R, k) => {
      if (R.header) { Y += layoutHeader(Y); return; }
      const list = groups[k];
      const veh = list.find((g) => g.it.el.matches('.vehicle'));
      const fv = veh ? Math.min(1, (COL - 80) / veh.b.w) : 1;          // the rocket shrinks, the rest stay 1:1
      const hasStrip = list.some((g) => g.it.el.closest('.strip'));
      // lists in a foreignObject grow with the bigger phone lettering: the box grows with them
      const fo = list.find((g) => g.it.kind === 'fo');
      const grow = fo ? Math.max(0, fo.it.el.firstElementChild.scrollHeight + 10 - fo.it.h0) : 0;
      if (fo) fo.it.el.setAttribute('height', fo.it.h0 + grow);
      // a shrunk drawing (the rocket) gives back its empty space: drawing, a gap, then the bottom band
      const Hm = fv < 1 && veh
        ? (veh.b.y - R.y) + veh.b.h * fv + 60 + (R.y + R.h - 1300) + (hasStrip ? 2 * STRIP_H - 80 : 0)
        : R.h - (veh ? veh.b.h * (1 - fv) : 0) + (hasStrip ? 2 * STRIP_H - 80 : 0) + grow;
      const Rcx = R.x + R.w / 2;
      // top half keeps its distance to the box top, bottom half its distance to the box bottom
      const mapY = (y) => (y - R.y <= R.h / 2 ? Y + (y - R.y) : Y + Hm - (R.y + R.h - y));
      const stripTop = mapY(1300) - (2 * STRIP_H - 80);         // the key-number strip grows upwards into two rows
      list.forEach(({ it, b }) => {
        const el = it.el;
        let t;
        if (el.closest('.strip')) {                    // rocket key numbers: one row of four becomes 2 × 2
          if (el.tagName === 'path') {
            const L = 40, Rr = COL - 40, M = COL / 2, T = stripTop, B = stripTop + 2 * STRIP_H;
            el.setAttribute('d', `M${L} ${T} H${Rr} V${B} H${L} Z M${M} ${T} V${B} M${L} ${T + STRIP_H} H${Rr}`);
            return;
          }
          const i = clampI(Math.round((it.ax - 280) / 650)), col = i % 2, row = i >> 1;
          const nx = 60 + col * (COL / 2 - 40), ny = stripTop + row * STRIP_H + (b.y - 1300) * (STRIP_H / 80) + 12;
          const s = Math.min(1, (COL / 2 - 70) / b.w);
          t = `translate(${nx} ${ny}) scale(${s}) translate(${-it.ax} ${-b.y})`;
          el.setAttribute('transform', `${t} ${it.tf}`.trim());
          return;
        }
        if (it.kind === 'fo') { el.setAttribute('x', it.x - R.x); el.setAttribute('y', mapY(it.y0)); return; }
        if (el.matches('.vehicle')) {
          const vcx = b.x + b.w / 2;
          t = `translate(${COL / 2 + (vcx - Rcx) * fv} ${Y + (b.y - R.y)}) scale(${fv}) translate(${-vcx} ${-b.y})`;
        } else if (it.kind === 'scale') {
          const kx = COL / R.w;
          t = b.h > R.h * 0.8
            ? `translate(0 ${Y}) scale(${kx} ${Hm / R.h}) translate(${-R.x} ${-R.y})`
            : `translate(0 ${mapY(b.y)}) scale(${kx} 1) translate(${-R.x} ${-b.y})`;
        } else {
          const a = el.tagName === 'text' ? getComputedStyle(el).textAnchor : 'middle';
          if (a === 'end' && R.w > COL) { el.style.display = 'none'; hiddenOnPhone.push(el); return; }   // no room beside the title
          const ax = it.ax;
          const nx = a === 'start' ? ax - R.x : a === 'end' ? COL - (R.x + R.w - ax) : COL / 2 + (ax - Rcx) * fv;
          const s = el.tagName === 'text' ? Math.min(1, (COL - 60) / b.w) : 1;
          t = `translate(${nx} ${mapY(b.y)}) scale(${s}) translate(${-ax} ${-b.y})`;
        }
        el.setAttribute('transform', `${t} ${it.tf}`.trim());
      });
      Y += Hm + 50;
    });
    return Y - 50;
  }

  function fitSheet() {
    if (!innerWidth || !innerHeight) return;   // hidden tab / zero-size frame
    const was = phone;
    phone = isPhone();
    stage.classList.toggle('phone', phone);
    document.body.classList.toggle('phone', phone);
    if (was) resetPhone();
    if (phone) {
      spread(1);                               // original positions first, then restack
      const H = applyPhone();
      VIEW = { x: -MPAD, y: -MPAD, w: COL + 2 * MPAD, h: H + 2 * MPAD };
      svg.style.height = `${(innerWidth * VIEW.h) / VIEW.w}px`;
      svg.setAttribute('viewBox', `${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`);
      papers.forEach((r) => { r.setAttribute('x', VIEW.x); r.setAttribute('y', VIEW.y); r.setAttribute('width', VIEW.w); r.setAttribute('height', VIEW.h); });
      drawBorder(VIEW, 0.45);
      return;
    }
    svg.style.height = '';
    const bw = CONTENT.w + 2 * MARGIN, bh = CONTENT.h + 2 * MARGIN, a = innerWidth / innerHeight;
    let w = bw, h = bh;
    if (a > bw / bh) w = bh * a; else h = bw / a;
    const x = CONTENT.x + CONTENT.w / 2 - w / 2, y = CONTENT.y + CONTENT.h / 2 - h / 2;
    VIEW = { x, y, w, h };
    spread(Math.min(1.5, Math.max(1, (w - 2 * MARGIN) / CONTENT.w)));
    svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
    papers.forEach((r) => { r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', w); r.setAttribute('height', h); });
    drawBorder(VIEW);
  }
  fitSheet();
  if (document.fonts) document.fonts.ready.then(fitSheet);   // text widths change once Barlow has loaded

  /* ---------- hover tooltip ---------- */
  function showTip(e) {
    const v = e.target.closest && e.target.closest('[data-project]');
    const p = v && PROJECTS[v.dataset.project];
    if (!p || e.pointerType !== 'mouse' || current) { hideTip(); return; }
    tip.innerHTML = `<b>${esc(p.title)}</b>${esc(p.tagline)}`;
    tip.hidden = false;
    const x = Math.min(e.clientX + 16, innerWidth - tip.offsetWidth - 8);
    const y = Math.min(e.clientY + 18, innerHeight - tip.offsetHeight - 8);
    tip.style.left = `${x}px`; tip.style.top = `${y}px`;
  }
  function hideTip() { tip.hidden = true; }
  stage.addEventListener('pointermove', showTip);
  stage.addEventListener('pointerleave', hideTip);

  svg.querySelectorAll('[data-project]').forEach((v) => {
    v.addEventListener('click', () => openProject(v.dataset.project));
    v.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(v.dataset.project); }
    });
  });

  /* =====================================================================
     PROJECT PAGE — the drawing lifts off the sheet and grows into the top
     half of the screen, then the page content rises in underneath.
     ===================================================================== */

  // Drawing bounds in the vehicle's local units, from data-vb="x y w h" on each drawing group.
  const getVB = (vehicle) => {
    const [x, y, w, h] = (vehicle.dataset.vb || '0 0 100 100').split(/\s+/).map(Number);
    return { x, y, w, h };
  };
  const EASE_FLY = 'cubic-bezier(.76, 0, .24, 1)';    // slow lift, fast travel, soft landing
  const EASE_OUT = 'cubic-bezier(.16, 1, .3, 1)';
  const INK = 'invert(1) hue-rotate(180deg) brightness(.85)';            // white lines -> dark blueprint ink
  const FLASH = 'sepia(1) saturate(4) hue-rotate(-10deg) brightness(1.1)'; // white lines -> amber
  let current = null;   // { id, vehicle, fly }
  let pushed = false;   // did we add a history entry for the open page?
  let busy = false;

  // Where the drawing currently sits on the sheet, in screen pixels.
  function sheetRect(vehicle) {
    const m = vehicle.getScreenCTM(), VB = getVB(vehicle);
    return { x: m.a * VB.x + m.e, y: m.d * VB.y + m.f, w: m.a * VB.w, h: m.d * VB.h };
  }
  // Where the drawing should land: centered in the top half, under the bar.
  let heroFrac = 0.5;   // share of the screen the drawing area takes; a project can ask for less (data.heroH)
  function heroRect(VB) {
    const W = innerWidth, H = Math.max(innerHeight * heroFrac, heroFrac < 0.5 ? 170 : 260);
    const padT = 70, padB = 22, padX = Math.max(20, W * 0.04);
    const aw = W - padX * 2, ah = H - padT - padB, A = VB.w / VB.h;
    const w = Math.min(aw, ah * A), h = w / A;
    return { x: (W - w) / 2, y: padT + (ah - h) / 2, w, h };
  }
  const place = (el, r) => Object.assign(el.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px` });

  // A static copy of the drawing (no draw-in classes, not clickable).
  function cloneDrawing(vehicle) {
    const VB = getVB(vehicle);
    const g = vehicle.cloneNode(true);
    g.removeAttribute('data-vb');
    ['transform', 'tabindex', 'role', 'aria-label', 'data-project', 'style'].forEach((a) => g.removeAttribute(a));
    g.classList.remove('draw');
    const hit = g.querySelector('.hit'); if (hit) hit.remove();
    g.querySelectorAll('.sheet-only').forEach((el) => el.remove());   // cues that only make sense on the sheet
    g.querySelectorAll('*').forEach((el) => {
      el.classList.remove('dx', 'fx', 'fade');
      el.removeAttribute('pathLength');
      el.style.removeProperty('--w');
    });
    g.querySelectorAll('.balloon').forEach((b, n) => { b.dataset.part = n + 1; });
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', `${VB.x} ${VB.y} ${VB.w} ${VB.h}`);
    s.setAttribute('class', 'bp pj-svg');
    s.setAttribute('aria-hidden', 'true');
    s.appendChild(g);
    return s;
  }

  function mediaHTML(p) {
    const parts = [];
    const v = p.video || {};
    if (p.video === null) {
      // no video planned for this project
    } else if (v.youtube) {
      parts.push(`<figure><iframe src="https://www.youtube-nocookie.com/embed/${esc(v.youtube)}" title="${esc(p.title)} video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>${v.caption ? `<figcaption>${esc(v.caption)}</figcaption>` : ''}</figure>`);
    } else if (v.src) {
      parts.push(`<figure><video controls preload="metadata" src="${esc(v.src)}"></video>${v.caption ? `<figcaption>${esc(v.caption)}</figcaption>` : ''}</figure>`);
    } else {
      // no video yet: show nothing
    }
    (p.photos || []).forEach((ph) => {
      parts.push(`<figure><img src="${esc(ph.src)}" alt="${esc(ph.alt || ph.caption || p.title)}" loading="lazy">${visible(ph.caption) ? `<figcaption>${esc(visible(ph.caption))}</figcaption>` : ''}</figure>`);
    });
    return parts.join('');
  }

  // team channels: in the top bar (always on screen) and at the foot of the page
  function linksHTML(p, label) {
    const l = (p.links || []).filter((x) => x.url);
    if (!l.length) return '';
    return `<span class="pj-links">${label ? `<span>${esc(label)}</span>` : ''}${l.map((x) => `<a class="btn" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)} ↗</a>`).join('')}</span>`;
  }

  function renderPage(p) {
    const stats = (p.stats || []).filter((s) => !isTodo(s.value)).map((s) => `<div class="stat"><span>${esc(s.label)}</span><strong>${esc(s.value)}</strong></div>`).join('');
    const role = (p.role || []).filter((r) => !isTodo(r)).map((r) => `<li>${esc(r)}</li>`).join('');
    const log = (p.log || []).filter((e) => !e.todo && !isTodo(e.title)).map((e) => `
      <article class="entry">
        <div class="date">${esc(e.date)}</div>
        <h4 class="${e.todo ? 'todo' : ''}">${esc(e.title)}</h4>
        <dl>
          ${e.problem ? `<dt>Problem</dt><dd>${esc(e.problem)}</dd>` : ''}
          ${e.tried ? `<dt>What I tried</dt><dd>${esc(e.tried)}</dd>` : ''}
          ${e.result ? `<dt>Result</dt><dd>${esc(e.result)}</dd>` : ''}
          ${e.learned ? `<dt>What I learned</dt><dd>${esc(e.learned)}</dd>` : ''}
        </dl>
      </article>`).join('');
    const aw = p.awards;
    const awardsHTML = aw ? `
      <section class="awards rise" aria-label="Awards">
        <h3>AWARDS <span class="h3-hint">${esc(aw.season || '')}</span></h3>
        ${aw.headline ? `
        <div class="aw-title">
          <span class="aw-k">${esc(aw.headline.badge || '')}</span>
          <strong>${esc(aw.headline.big || aw.headline.title)}</strong>
          <span class="aw-sub">${esc(aw.headline.title)} — ${esc(aw.headline.event)}</span>
        </div>` : ''}
        <table class="aw-table">
          <thead><tr><th>NO</th><th>AWARD</th><th class="aw-evh">EVENT</th><th>DATE</th></tr></thead>
          <tbody>${(aw.list || []).map((x, k) => `
            <tr><td>${k + 1}</td><td>${esc(x.title)}</td><td class="aw-ev">${esc(x.event)}</td><td>${esc(x.season || aw.rowSeason || '')}</td></tr>`).join('')}
          </tbody>
        </table>
        ${p.teamLink ? (p.teamLink.url
          ? `<a class="btn primary aw-link" href="${esc(p.teamLink.url)}" target="_blank" rel="noopener">${esc(p.teamLink.label || 'Team page')} ↗</a>`
          : '') : ''}
      </section>` : '';
    // launch frames from a fixed camera: pinned while scrolling, they cross-fade into each other
    const fl = p.flight;
    const flightHTML = fl && fl.frames && fl.frames.length ? `
      <section class="pj-flight" aria-label="${esc(fl.title || 'Flight')}">
        <div class="fl-stage">
          <div class="fl-photo" role="img" aria-label="${esc(fl.alt || '')}">
            ${fl.frames.map((f, k) => `<img src="${esc(f.src)}" alt="" decoding="async"${k ? ' loading="lazy"' : ''}>`).join('')}
          </div>
          <div class="fl-info">
            <h3>${esc(fl.title || 'FLIGHT')} <span class="h3-hint">${esc(fl.sub || '')}</span></h3>
            <div class="fl-ruler">
              <span class="fl-fill" aria-hidden="true"></span>
              <span class="fl-handle" role="slider" tabindex="0" aria-label="Flight frame" aria-valuemin="1" aria-valuemax="${fl.frames.length}" aria-valuenow="1"></span>
              <ol class="fl-steps">${fl.frames.map((f, k) => f.text ? `
                <li data-k="${k}"><span class="fl-t">${esc(f.time || '')}</span><span class="fl-f">${esc(f.frame || '')}</span><span class="fl-x">${esc(f.text)}</span></li>` : '').join('')}
              </ol>
            </div>
            ${fl.readouts && fl.readouts.length ? `
            <table class="aw-table fl-read">
              <thead><tr><th colspan="2">${esc(fl.readoutsTitle || '')}</th></tr></thead>
              <tbody>${fl.readouts.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</tbody>
            </table>` : ''}
          </div>
        </div>
      </section>` : '';
    // detail views, lettered like the details on a drawing
    const detailsHTML = p.details && p.details.length ? `
      <section class="rise">
        <h3>DETAIL VIEWS</h3>
        <div class="pj-details">${p.details.map((d, k) => `
          <figure class="${d.wide ? 'wide' : ''}${d.ratio ? ' fixed' : ''}">
            <div class="dv-img"${d.ratio ? ` style="aspect-ratio:${esc(d.ratio)}"` : ''}><img src="${esc(d.src)}" alt="${esc(d.alt || d.caption || '')}" loading="lazy" decoding="async" style="${d.pos ? `object-position:${esc(d.pos)};` : ''}${d.fit ? `object-fit:${esc(d.fit)};` : ''}"></div>
            <figcaption><b>DETAIL ${String.fromCharCode(65 + k)}</b>${esc(d.caption || '')}</figcaption>
          </figure>`).join('')}
        </div>
      </section>` : '';
    const nx = p.next;
    const nextHTML = nx && nx.boards && nx.boards.length ? `
      <section class="rise">
        <h3>${esc(nx.title || 'NEXT REVISION')} <span class="h3-hint">${esc(nx.sub || '')}</span></h3>
        ${nx.text ? `<p class="lead-text">${esc(nx.text)}</p>` : ''}
        ${visible(nx.note) ? `<p class="note">${esc(visible(nx.note))}</p>` : ''}
        <div class="pj-details">${nx.boards.map((b) => `
          <figure class="fixed">
            <div class="dv-img" style="aspect-ratio:1 / 1"><img src="${esc(b.src)}" alt="${esc(b.alt || b.caption || '')}" loading="lazy" decoding="async" style="object-fit:contain"></div>
            <figcaption><b>${esc(b.label || '')}</b>${esc(b.caption || '')}</figcaption>
          </figure>`).join('')}
        </div>
      </section>` : '';
    const teamHTML = p.team ? `
      <section class="rise">
        <h3>TEAM</h3>
        <figure class="pj-team">
          <div class="dv-img"><img src="${esc(p.team.src)}" alt="${esc(p.team.alt || p.team.caption || '')}" loading="lazy" decoding="async"></div>
          ${p.team.caption ? `<figcaption>${esc(p.team.caption)}</figcaption>` : ''}
        </figure>
      </section>` : '';
    // one picture that deserves its own section (a visit, an award ceremony)
    const hi = p.highlight;
    const highlightHTML = hi ? `
      <section class="rise">
        <h3>${esc(hi.title)}</h3>
        <figure class="pj-team">
          <div class="dv-img"><img src="${esc(hi.src)}" alt="${esc(hi.alt || hi.caption || '')}" loading="lazy" decoding="async"></div>
          <figcaption>${esc(hi.caption)}</figcaption>
        </figure>
      </section>` : '';
    // blog article (js/articles.js)
    const ar = p.article;
    const block = (b) => {
      if (b.h) return `<h4>${esc(b.h)}</h4>`;
      if (b.ul) return `<ul>${b.ul.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
      if (b.table) return `<div class="ar-scroll"><table><thead><tr>${b.table.head.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead>
        <tbody>${b.table.rows.map((r) => `<tr>${r.map((x) => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      return `<p>${esc(b.p)}</p>`;
    };
    const articleHTML = ar ? `
      <article class="rise pj-article">
        <h3>BLOG</h3>
        <h2>${esc(ar.title)}</h2>
        ${ar.lead ? `<p class="ar-lead">${esc(ar.lead)}</p>` : ''}
        ${ar.blocks.map(block).join('')}
        ${ar.sources && ar.sources.length ? `<p class="ar-src">Sources: ${ar.sources.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join(' · ')}</p>` : ''}
      </article>` : '';
    const media = mediaHTML(p);
    const cw = p.cutaway;
    const cutawayHTML = cw && cw.src ? `
      <section class="rise pj-cutaway">
        <h3>CAD CUTAWAY</h3>
        <figure><img src="${esc(cw.src)}" alt="${esc(cw.alt || '')}" loading="lazy" decoding="async">${visible(cw.caption) ? `<figcaption>${esc(visible(cw.caption))}</figcaption>` : ''}</figure>
      </section>` : '';
    const head = `
      <header class="pj-head rise">
        <p class="kicker">${esc(p.kicker)}</p>
        <h1 id="pj-title">${esc(p.title)}</h1>
        ${visible(p.summary) ? `<p class="lead-text">${esc(visible(p.summary))}</p>` : ''}
        ${p.reveal ? `<p class="pj-cue">Scroll: the drawing rolls up to the real ${esc(p.reveal.noun || 'thing')} ↓</p>` : ''}
      </header>`;
    return { head, rest: `
      ${awardsHTML}
      <div class="pj-grid rise${media ? '' : ' solo'}">
        ${media ? `<div class="pj-media">${media}</div>` : ''}
        <div>
          <h3>SPECIFICATIONS</h3>
          <div class="stats">${stats}</div>
          ${visible(p.statsNote) ? `<p class="note">${esc(visible(p.statsNote))}</p>` : ''}
        </div>
      </div>
      ${cutawayHTML}
      ${flightHTML}
      ${detailsHTML}
      ${nextHTML}
      ${role ? `
      <section class="rise"><h3>MY ROLE</h3><ul class="role">${role}</ul></section>` : ''}
      ${highlightHTML}
      ${teamHTML}
      ${log.trim() ? `
      <section class="rise">
        <h3>ENGINEERING NOTEBOOK</h3>
        ${log}
      </section>` : ''}
      ${articleHTML}
      <footer class="pj-foot rise"><button class="btn" data-back>← Back to sheet</button>${linksHTML(p, 'TEAM CHANNELS')}</footer>` };
  }

  // Link part rows on the page with the numbered balloons on the drawing.
  function wireParts(fly) {
    const hl = (n, on) => {
      const b = fly.querySelector(`.balloon[data-part="${n}"]`); if (b) b.classList.toggle('hl', on);
      const row = body.querySelector(`li[data-part="${n}"]`); if (row) row.classList.toggle('hl', on);
    };
    body.querySelectorAll('li[data-part]').forEach((row) => {
      const n = row.dataset.part;
      row.addEventListener('mouseenter', () => hl(n, true));
      row.addEventListener('mouseleave', () => hl(n, false));
      row.addEventListener('focus', () => hl(n, true));
      row.addEventListener('blur', () => hl(n, false));
    });
    fly.querySelectorAll('.balloon').forEach((b) => {
      const n = b.dataset.part;
      b.addEventListener('mouseenter', () => hl(n, true));
      b.addEventListener('mouseleave', () => hl(n, false));
    });
  }

  function revealContent(delay) {
    const chrome = page.querySelectorAll('.pj-chrome');
    const rises = page.querySelectorAll('.pj-intro .rise, .pj-body .rise');
    if (reduceMotion) return;
    chrome.forEach((el) => el.animate(
      [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }],
      { duration: 500, delay, easing: EASE_OUT, fill: 'both' }));
    rises.forEach((el, k) => el.animate(
      [{ opacity: 0, transform: 'translateY(48px)' }, { opacity: 1, transform: 'none' }],
      { duration: 800, delay: delay + 80 + k * 90, easing: EASE_OUT, fill: 'both' }));
  }


  /* ---------- clouds: roll in over the screen, then part to reveal the next view ---------- */
  const cloudLayer = document.createElement('div');
  cloudLayer.className = 'clouds';
  cloudLayer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cloudLayer);
  const fog = document.createElement('div');
  fog.className = 'fog';
  cloudLayer.appendChild(fog);
  const puffs = [];
  const rnd = (a, b) => a + Math.random() * (b - a);
  // each puff is drawn once into a small canvas; the browser only stretches and moves that bitmap,
  // so the clouds cost the same on a 4K screen as on a phone (no big gradients redrawn per frame)
  function cloudCanvas() {
    const W = 256, H = 184, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const shade = g.createRadialGradient(W * 0.5, H * 0.78, 0, W * 0.5, H * 0.78, W * 0.42);
    shade.addColorStop(0, 'rgba(150,186,226,.55)'); shade.addColorStop(1, 'rgba(150,186,226,0)');
    g.fillStyle = shade; g.fillRect(0, 0, W, H);
    for (let k = 0; k < 5; k++) {
      const x = W * rnd(0.22, 0.78), y = H * rnd(0.30, 0.62), r = W * rnd(0.26, 0.40);
      const p = g.createRadialGradient(x, y, 0, x, y, r);
      p.addColorStop(0, 'rgba(246,250,255,1)'); p.addColorStop(0.5, 'rgba(240,247,255,.96)'); p.addColorStop(1, 'rgba(232,241,251,0)');
      g.fillStyle = p; g.fillRect(0, 0, W, H);
    }
    return cv;
  }
  const COLS = 3, ROWS = 2;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const el = cloudCanvas();
    el.className = 'cloud';
    cloudLayer.appendChild(el);
    puffs.push({ el, fx: (c + 0.5) / COLS + rnd(-0.06, 0.06), fy: (r + 0.5) / ROWS + rnd(-0.07, 0.07), s: rnd(0.85, 1.25) });
  }
  function layoutClouds() {
    const size = Math.max(innerWidth, innerHeight) * 0.85;
    puffs.forEach((p) => {
      const d = size * p.s;
      Object.assign(p.el.style, { width: `${d}px`, height: `${d * 0.72}px`, left: `${p.fx * innerWidth - d / 2}px`, top: `${p.fy * innerHeight - d * 0.36}px` });
    });
  }
  function outward(p, ox, oy) {   // unit vector from the origin point to the cloud
    const dx = p.fx * innerWidth - ox, dy = p.fy * innerHeight - oy, l = Math.hypot(dx, dy) || 1;
    return [dx / l, dy / l];
  }
  // clouds rush in from beyond the edges toward their spots (they come from far away, around the origin point)
  function cloudsIn(ox, oy, duration = 600) {
    layoutClouds();
    cloudLayer.style.display = 'block';
    const far = Math.max(innerWidth, innerHeight) * 0.9;
    const anims = puffs.map((p, k) => {
      const [ux, uy] = outward(p, ox, oy);
      return p.el.animate([
        { transform: `translate(${ux * far}px, ${uy * far}px) scale(.6)`, opacity: 0 },
        { opacity: 1, offset: 0.45 },
        { transform: 'translate(0,0) scale(1)', opacity: 1 }
      ], { duration: duration + k * 8, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'both' });
    });
    anims.push(fog.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], { duration: duration + 160, easing: 'ease-in', fill: 'both' }));
    return Promise.all(anims.map((a) => a.finished));
  }
  // clouds part away from the origin point, swelling and thinning out
  function cloudsOut(ox, oy, duration = 950, delay = 0) {
    const far = Math.max(innerWidth, innerHeight) * 0.75;
    const anims = puffs.map((p, k) => {
      const [ux, uy] = outward(p, ox, oy);
      return p.el.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { opacity: 1, offset: 0.35 },
        { transform: `translate(${ux * far}px, ${uy * far}px) scale(1.5)`, opacity: 0 }
      ], { duration: duration + (k % 5) * 30, delay, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' });
    });
    anims.push(fog.animate([{ opacity: 1 }, { opacity: 0 }], { duration: duration * 0.55, delay, easing: 'ease-out', fill: 'both' }));
    return Promise.all(anims.map((a) => a.finished)).then(() => {
      cloudLayer.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      cloudLayer.style.display = 'none';
    });
  }

  /* =====================================================================
     REVEAL — a real photo sits under the blueprint, lined up with the drawing.
     Scrolling pins the hero: the title panel slides away, the drawing settles
     onto the rocket in the photo, then the blueprint rolls up from the bottom
     and leaves the photo. One wheel step plays the whole descent (Apple-style);
     below it the wheel scrolls smoothly instead of in steps.
     ===================================================================== */
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const span = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const revealBox = page.querySelector('.pj-reveal');
  let rv = null;   // { data, H, split, D, fit }

  function resetReveal() {
    rv = null;
    page.classList.remove('has-reveal');
    photoFig.hidden = true;
    revealBox.style.height = '';
    [intro, sheetMask, sheetLayer, edge, label, titleBlock].forEach((el) => el.removeAttribute('style'));
  }

  function setupReveal(p) {
    resetReveal();
    const R = p.reveal;
    if (!R || !R.src || !R.match || R.match.length < 2) return;
    page.classList.add('has-reveal');
    photoFig.hidden = false;
    photoImg.src = R.src;
    photoImg.alt = R.alt || '';
    titleBlock.innerHTML = `<strong>${esc(R.title || 'AS BUILT')}</strong>`
      + (R.rows || []).map(([k, v]) => `<span class="k">${esc(k)}</span><span>${esc(v)}</span>`).join('');
    rv = { data: R };
    layoutReveal();
  }

  /* Photos with a perspective the drawing lacks: js/reveal-lines.js holds the same drawing turned to the
     photo's camera, point for point. The points travel there while scrolling. */
  const pairs = (d) => d.split('M').slice(1).map((t) => (t.match(/-?\d*\.?\d+/g) || []).map(Number));
  function readWarp(lines) {
    return [...current.fly.querySelectorAll('path')].map((el, i) => {
      const d = el.getAttribute('d'), to = pairs(lines[i] || '');
      return { el, d, subs: pairs(d).map((a, k) => ({ a, b: to[k] || [] })) };
    });
  }
  function drawWarp(t) {
    const w = rv && rv.warp;
    if (!w || w.t === t) return;
    w.t = t;
    w.paths.forEach(({ el, d, subs }) => {
      if (!t) { el.setAttribute('d', d); return; }
      let out = '';
      subs.forEach(({ a, b }) => {
        out += 'M';
        for (let i = 0; i < b.length; i += 2) {
          const x = w.x0 + w.k * b[i], y = w.y0 + w.k * b[i + 1];
          out += `${(a[i] + (x - a[i]) * t).toFixed(2)} ${(a[i + 1] + (y - a[i + 1]) * t).toFixed(2)} `;
        }
      });
      el.setAttribute('d', out);
    });
  }

  function layoutReveal() {
    if (!rv || !current) return;
    const R = rv.data, W = hero.clientWidth, H = hero.clientHeight;
    const split = Math.max(innerHeight * 0.5, 260);          // where heroRect puts the bottom of the drawing area
    rv.H = H; rv.split = split; rv.D = Math.round(H * 1.6);  // scroll distance of the pinned part
    rv.last = -1;
    revealBox.style.height = `${H + rv.D}px`;
    intro.style.top = `${split}px`;

    // photo: fill the screen, but never so big that the vehicle runs off the side;
    // then slide it so the vehicle sits near the middle without showing an edge
    const [m1, m2] = R.match;
    const spanX = Math.abs(m2.photo[0] - m1.photo[0]) || R.w;
    const spanL = Math.hypot(m2.photo[0] - m1.photo[0], m2.photo[1] - m1.photo[1]) || R.h;
    // zoom: the matched span takes that share of the screen (for upright photos of small things);
    // otherwise fill the screen without letting the vehicle run off the side
    const s = R.zoom ? (Math.min(W, H) * R.zoom) / spanL
      : Math.max(W / R.w, Math.min(H / R.h, (W * 0.95) / spanX));
    const pw = R.w * s, ph = R.h * s;
    const midX = ((m1.photo[0] + m2.photo[0]) / 2) * s, midY = ((m1.photo[1] + m2.photo[1]) / 2) * s;
    // keep the photo covering the screen where it is big enough, centred where it is not
    const fit = (want, size, box) => (size >= box ? clamp(want, box - size, 0) : clamp(want, 0, box - size));
    const ox = fit(W / 2 - midX, pw, W);
    const oy = R.zoom ? fit(H / 2 - midY, ph, H) : (ph <= H ? (H - ph) / 2 : clamp(R.focusY ? H / 2 - R.focusY * s : H * 0.56 - midY, H - ph, 0));
    Object.assign(photoImg.style, { left: `${ox}px`, top: `${oy}px`, width: `${pw}px`, height: `${ph}px` });

    // drawing -> photo: move, turn and scale so the two drawing points land on the two photo points
    const S1 = [ox + m1.photo[0] * s, oy + m1.photo[1] * s], S2 = [ox + m2.photo[0] * s, oy + m2.photo[1] * s];
    const dS = [S2[0] - S1[0], S2[1] - S1[1]];
    const dD = [m2.drawing[0] - m1.drawing[0], m2.drawing[1] - m1.drawing[1]];
    const rot = Math.atan2(dS[1], dS[0]) - Math.atan2(dD[1], dD[0]);
    const k = Math.hypot(dS[0], dS[1]) / Math.hypot(dD[0], dD[1]);   // screen px per drawing unit on the photo
    const VB = getVB(current.vehicle), r1 = heroRect(VB), k1 = r1.w / VB.w;
    const c = Math.cos(rot), sn = Math.sin(rot);
    const vx = (VB.x - m1.drawing[0]) * k, vy = (VB.y - m1.drawing[1]) * k;
    const lines = (window.REVEAL_LINES || {})[current.id];
    if (lines) {                             // photo pixel -> drawing unit, for the turned drawing
      if (!rv.warp) rv.warp = { paths: readWarp(lines) };
      Object.assign(rv.warp, { k: s / k1, x0: VB.x + (ox - r1.x) / k1, y0: VB.y + (oy - r1.y) / k1, t: -1 });
    }
    rv.fit = { tx: S1[0] + c * vx - sn * vy - r1.x, ty: S1[1] + sn * vx + c * vy - r1.y, rot: (rot * 180) / Math.PI, sc: k / k1 };
  }

  function renderReveal() {
    if (!rv || !current || !rv.fit) return;
    const { H, split, D, fit } = rv;
    const pr = clamp(page.scrollTop / D, 0, 1);
    if (pr === rv.last) return;              // nothing moved since the last frame
    rv.last = pr;
    const p1 = easeIO(span(pr, 0, 0.32));   // title panel out, drawing onto the photo
    const p2 = span(pr, 0.36, 0.84);         // blueprint rolls up
    const p3 = easeIO(span(pr, 0.86, 1));    // title block in
    const fly = current.fly;
    label.style.opacity = 1 - p2;
    titleBlock.style.opacity = p3;
    if (reduceMotion) {                      // no travel: fades only
      intro.style.opacity = 1 - p1;
      sheetMask.style.opacity = 1 - p2;
      return;
    }
    intro.style.transform = p1 ? `translateY(${(H - split) * p1}px)` : '';
    if (rv.warp && fly.parentNode === sheetLayer) {
      drawWarp(p1);
    } else if (fly.parentNode === sheetLayer) {
      fly.style.transform = p1
        ? `translate(${fit.tx * p1}px, ${fit.ty * p1}px) rotate(${fit.rot * p1}deg) scale(${1 + (fit.sc - 1) * p1})`
        : '';
      // its own layer only while it moves; at rest it is painted sharp at its final size
      fly.style.willChange = p1 > 0 && p1 < 1 ? 'transform' : '';
    }
    const bottom = H * (1 - p2);             // lower edge of the blueprint
    const cut = H - bottom;
    sheetMask.style.transform = cut ? `translateY(${-cut}px)` : '';
    sheetLayer.style.transform = cut ? `translateY(${cut}px)` : '';
    edge.style.transform = `translateY(${bottom}px)`;
    edge.style.opacity = p2 > 0 && p2 < 1 ? 1 : 0;
    titleBlock.style.transform = `translateY(${(1 - p3) * 12}px)`;
  }

  /* ---------- flight: launch frames pinned while scrolling ---------- */
  let fz = null;   // { el, stage, imgs, steps, rows, fill, F }
  function setupFlight() {
    const el = body.querySelector('.pj-flight');
    fz = el ? {
      el,
      imgs: [...el.querySelectorAll('.fl-photo img')],
      steps: [...el.querySelectorAll('.fl-steps li')],
      rows: [...el.querySelectorAll('.fl-read tbody tr')],
      fill: el.querySelector('.fl-fill'),
      ruler: el.querySelector('.fl-ruler'),
      handle: el.querySelector('.fl-handle')
    } : null;
    layoutFlight();
    if (fz) wireRuler();
  }
  // where each frame sits on the ruler: on its step's tick, or between its neighbours
  function rulerYs() {
    const n = fz.imgs.length, ys = new Array(n).fill(null);
    fz.steps.forEach((li) => { ys[+li.dataset.k] = li.offsetTop + 10; });
    let last = ys.findIndex((v) => v != null);
    if (last < 0) return ys.map((_, k) => k * 40);
    for (let k = 0; k < last; k++) ys[k] = ys[last];
    for (let k = last + 1; k < n; k++) {
      if (ys[k] == null) continue;
      for (let j = last + 1; j < k; j++) ys[j] = ys[last] + ((ys[k] - ys[last]) * (j - last)) / (k - last);
      last = k;
    }
    for (let k = last + 1; k < n; k++) ys[k] = ys[last];
    return ys;
  }
  const posToY = (pos) => {
    const k = Math.min(Math.floor(pos), fz.ys.length - 1), t = pos - k;
    return k >= fz.ys.length - 1 ? fz.ys[k] : fz.ys[k] + (fz.ys[k + 1] - fz.ys[k]) * t;
  };
  function yToPos(y) {
    const ys = fz.ys;
    if (y <= ys[0]) return 0;
    for (let k = 0; k < ys.length - 1; k++) {
      if (y <= ys[k + 1]) return ys[k + 1] === ys[k] ? k + 1 : k + (y - ys[k]) / (ys[k + 1] - ys[k]);
    }
    return ys.length - 1;
  }
  const stopY = (k) => fz.top + (fz.F * k) / Math.max(1, fz.imgs.length - 1);
  function goFrame(k) {
    const n = fz.imgs.length;
    k = clamp(k, 0, n - 1);
    const y = stopY(k), from = page.scrollTop;
    if (reduceMotion) { page.scrollTop = y; return; }
    tweenTo(y, [Math.min(from, y), Math.max(from, y), 750]);
  }
  // drag the handle (or click a step) to look at any frame
  function wireRuler() {
    const h = fz.handle, n = fz.imgs.length;
    let dragging = false;
    const move = (e) => {
      const r = fz.ruler.getBoundingClientRect();
      const pos = yToPos(e.clientY - r.top);
      page.scrollTop = fz.top + (fz.F * pos) / Math.max(1, n - 1);
    };
    h.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      dragging = true; sc.holding = true; stopScroll();
      h.setPointerCapture(e.pointerId); h.classList.add('drag');
    });
    h.addEventListener('pointermove', (e) => { if (dragging) move(e); });
    const end = () => {
      if (!dragging) return;
      dragging = false; sc.holding = false; h.classList.remove('drag');
      const pos = clamp((page.scrollTop - fz.top) / fz.F, 0, 1) * (n - 1);
      goFrame(Math.round(pos));                 // settle on the nearest frame
    };
    h.addEventListener('pointerup', end);
    h.addEventListener('pointercancel', end);
    h.addEventListener('keydown', (e) => {
      const pos = Math.round(clamp((page.scrollTop - fz.top) / fz.F, 0, 1) * (n - 1));
      const d = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key];
      if (d) { e.preventDefault(); e.stopPropagation(); goFrame(pos + d); }
      else if (e.key === 'Home') { e.preventDefault(); goFrame(0); }
      else if (e.key === 'End') { e.preventDefault(); goFrame(n - 1); }
    });
    fz.steps.forEach((li) => li.addEventListener('click', () => goFrame(+li.dataset.k)));
  }
  const bodyWatch = new ResizeObserver(() => { layoutFlight(); renderScenes(); });
  bodyWatch.observe(body);
  function layoutFlight() {
    if (!fz) return;
    const H = page.clientHeight;
    fz.F = Math.round(H * Math.max(1.8, 0.6 * (fz.imgs.length - 1)));   // scroll distance while the frames play
    fz.el.style.height = `${H + fz.F}px`;
    fz.top = fz.el.offsetTop;                // read once here, never inside a frame
    fz.ys = rulerYs();
    const y0 = fz.ys[0], y1 = fz.ys[fz.ys.length - 1];
    fz.ruler.style.setProperty('--y0', `${y0}px`);
    fz.ruler.style.setProperty('--len', `${Math.max(1, y1 - y0)}px`);
    fz.last = -1;
    if (rv) rv.last = -1;
  }
  function renderFlight() {
    if (!fz) return;
    const p = clamp((page.scrollTop - fz.top) / fz.F, 0, 1);
    if (p === fz.last) return;
    fz.last = p;
    const n = fz.imgs.length, pos = p * Math.max(1, n - 1);
    // each later frame fades in over the middle of its segment and then holds
    fz.imgs.forEach((img, k) => { if (k) img.style.opacity = easeIO(span(pos, k - 0.65, k - 0.3)); });
    fz.steps.forEach((li) => li.classList.toggle('on', pos >= +li.dataset.k - 0.45));
    fz.rows.forEach((tr, k) => tr.classList.toggle('on', p >= (k + 0.75) / fz.rows.length));
    const y = posToY(pos), y0 = fz.ys[0], len = Math.max(1, fz.ys[fz.ys.length - 1] - y0);
    fz.fill.style.transform = `scaleY(${(y - y0) / len})`;
    fz.handle.style.transform = `translateY(${y}px)`;
    const k = Math.round(pos);
    if (fz.handle.getAttribute('aria-valuenow') !== String(k + 1)) {
      fz.handle.setAttribute('aria-valuenow', k + 1);
      const f = PROJECTS[current.id].flight.frames[k] || {};
      fz.handle.setAttribute('aria-valuetext', [f.frame, f.text].filter(Boolean).join(' — ') || `Frame ${k + 1}`);
    }
  }
  const renderScenes = () => { renderReveal(); renderFlight(); };

  /* ---------- scrolling on the project page ----------
     A "scene" is a stretch of scroll where something is pinned (the photo reveal, the flight).
     One wheel step inside a scene plays it to its end (or back to its start); between scenes
     the wheel glides smoothly instead of jumping in steps. */
  function scenes() {
    const z = [];
    if (rv) z.push([0, rv.D, 1800]);                                                  // [start, end, play time ms]
    if (fz) z.push([fz.top, fz.top + fz.F, 750, fz.imgs.map((_, k) => stopY(k))]);   // the flight moves frame by frame
    return z;
  }
  const sc = { pos: 0, target: 0, raf: 0, lastT: 0, tween: null, swallow: false, lastWheel: 0, dir: 0, prevY: 0, holding: false };
  const maxScroll = () => page.scrollHeight - page.clientHeight;
  function stopScroll() {
    cancelAnimationFrame(sc.raf);
    sc.raf = 0; sc.tween = null; sc.swallow = false;
    sc.pos = sc.target = page.scrollTop;
  }
  function run() {
    if (sc.raf) return;
    sc.lastT = performance.now();
    sc.raf = requestAnimationFrame(step);
  }
  function tweenTo(y, [a, b, full = 1800]) {
    const from = page.scrollTop;
    if (Math.abs(y - from) < 1) return;
    const dist = Math.abs(y - from) / Math.max(1, b - a);
    sc.tween = { from, to: y, a, b, full, t0: performance.now(), dur: full * clamp(dist, 0.4, 1) };
    sc.target = y;
    run();
  }
  function step(now) {
    sc.raf = 0;
    const dt = Math.min(now - sc.lastT, 100);   // real frame time, so a slow frame rate doesn't slow the glide
    sc.lastT = now;
    const tw = sc.tween;
    if (tw) {
      const t = clamp((now - tw.t0) / tw.dur, 0, 1);
      sc.pos = tw.from + (tw.to - tw.from) * easeIO(t);
      page.scrollTop = sc.pos;
      if (t < 1) sc.raf = requestAnimationFrame(step);
      else { sc.tween = null; sc.swallow = true; sc.pos = sc.target = tw.to; }
    } else {
      const d = sc.target - sc.pos;
      if (Math.abs(d) < 0.5) sc.pos = sc.target;
      else { sc.pos += d * (1 - Math.pow(1 - 0.14, dt / 16.7)); sc.raf = requestAnimationFrame(step); }
      page.scrollTop = sc.pos;
    }
    renderScenes();
  }
  // play the scene the scroll position is in, in direction dir; returns true if one started
  function playScene(y, dir) {
    for (const z of scenes()) {
      const [a, b, full, stops] = z;
      if (stops) {                                // one step = one frame; past the last frame, scroll on
        if (y < a - 1 || y > b + 8) continue;
        const to = dir > 0 ? stops.find((v) => v > y + 2) : [...stops].reverse().find((v) => v < y - 2);
        if (to == null) return false;
        tweenTo(to, [Math.min(y, to), Math.max(y, to), full]);
        return true;
      }
      if (dir > 0 && y >= a - 1 && y < b - 1) { tweenTo(b, z); return true; }
      if (dir < 0 && y > a + 1 && y <= b + 8) { tweenTo(a, z); return true; }
    }
    return false;
  }

  page.addEventListener('wheel', (e) => {
    if (reduceMotion || e.ctrlKey || !current) return;
    if (busy) { e.preventDefault(); return; }   // no scrolling while the drawing is in flight
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? page.clientHeight : 1);
    if (!dy || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    const now = performance.now(), gap = now - sc.lastWheel;
    sc.lastWheel = now;
    const dir = Math.sign(dy);
    if (sc.tween) {   // while a scene plays: only a turn of direction counts
      const tw = sc.tween;
      if (dir !== Math.sign(tw.to - tw.from)) tweenTo(dir > 0 ? tw.b : tw.a, [tw.a, tw.b, tw.full]);
      return;
    }
    if (sc.swallow && gap < 140) return;   // the tail of a trackpad fling after a scene
    sc.swallow = false;
    if (!sc.raf) sc.pos = sc.target = page.scrollTop;
    if (playScene(page.scrollTop, dir)) return;
    let t = clamp(sc.target + dy, 0, maxScroll());
    for (const [a, b] of scenes()) {             // glide up to a scene's edge and stop there
      if (dir > 0 && sc.pos < a - 1 && t > a) t = a;
      if (dir < 0 && sc.pos > b + 1 && t < b) t = b;
    }
    sc.target = t;
    run();
  }, { passive: false });

  // touch, scrollbar drag, native keys: if the scroll stops half way through a scene, finish it
  let snapTimer = 0;
  function snapIfBetween() {
    if (reduceMotion || busy || sc.raf || sc.holding || !current) return;
    const y = page.scrollTop;
    for (const z of scenes()) {
      if (!(y > z[0] + 1 && y < z[1] - 1)) continue;
      if (z[3]) {                                 // between two frames: finish the step
        const to = sc.dir >= 0 ? z[3].find((v) => v > y) : [...z[3]].reverse().find((v) => v < y);
        if (to != null && Math.abs(to - y) > 1) tweenTo(to, [Math.min(y, to), Math.max(y, to), z[2]]);
        return;
      }
      tweenTo(sc.dir >= 0 ? z[1] : z[0], z); return;
    }
  }
  page.addEventListener('scroll', () => {
    const y = page.scrollTop;
    if (y !== sc.prevY) sc.dir = Math.sign(y - sc.prevY);
    sc.prevY = y;
    if (!sc.raf) renderScenes();
    clearTimeout(snapTimer);
    if (!sc.raf) snapTimer = setTimeout(snapIfBetween, 180);
  }, { passive: true });
  page.addEventListener('touchstart', () => { sc.holding = true; stopScroll(); }, { passive: true });
  page.addEventListener('pointerdown', (e) => { if (e.target === page) sc.holding = true; });
  const release = () => { if (!sc.holding) return; sc.holding = false; clearTimeout(snapTimer); snapTimer = setTimeout(snapIfBetween, 180); };
  page.addEventListener('touchend', release);
  window.addEventListener('pointerup', release);

  page.addEventListener('keydown', (e) => {
    if (reduceMotion || !current || e.altKey || e.ctrlKey || e.metaKey) return;
    if (busy) {   // no scrolling while the drawing is in flight
      if (['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End', ' '].includes(e.key)) e.preventDefault();
      return;
    }
    if (e.key === ' ' && e.target.closest('button, a, input, textarea, select')) return;
    const down = ['PageDown', 'ArrowDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey);
    const up = ['PageUp', 'ArrowUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
    if ((down || up) && !sc.tween && playScene(page.scrollTop, down ? 1 : -1)) e.preventDefault();
  });

  function openProject(id, { animate = true, push = true } = {}) {
    const p = PROJECTS[id];
    if (!p || p.draft || busy || current) return;
    const vehicle = svg.querySelector(`[data-project="${id}"]`);
    if (!vehicle) return;
    busy = true;
    hideTip();
    closeQuick();

    const fly = cloneDrawing(vehicle);
    current = { id, vehicle, fly };
    label.textContent = p.kicker || '';
    document.getElementById('pj-bar-links').innerHTML = linksHTML(p);
    const { head, rest } = renderPage(p);
    intro.innerHTML = p.reveal ? head : '';
    body.innerHTML = p.reveal ? rest : head + rest;
    wireParts(fly);
    page.hidden = false;
    stopScroll();
    page.scrollTop = 0;
    sc.pos = sc.target = sc.prevY = 0;
    // hero size first: the reveal measures the hero, and the last page (About) may have left it short
    heroFrac = p.heroH || 0.5;
    page.classList.toggle('short-hero', !!p.heroH);
    setupReveal(p);
    setupFlight();
    document.body.classList.add('pj-open');
    if (push) { history.pushState({ project: id }, '', `#${id}`); pushed = true; }

    const r1 = heroRect(getVB(vehicle));
    const finish = () => {
      sheetLayer.appendChild(fly);
      place(fly, r1);
      fly.style.transformOrigin = '0 0';
      // the page may have scrolled during the flight (touch, keys, scrollbar) while the drawing was not
      // on the sheet yet: measure again and force a full redraw so the drawing catches up
      layoutReveal();
      layoutFlight();
      renderScenes();
      fly.classList.add('landed');
      svg.style.visibility = 'hidden';   // the page covers the sheet: stop drawing it underneath
      // landing flash: amber tint fading out, done as a GPU filter (no per-line repaint)
      fly.style.willChange = 'filter';
      fly.animate([{ filter: FLASH }, { filter: 'none' }], { duration: 1200, easing: 'ease-out' })
        .finished.then(() => { fly.style.willChange = ''; }, () => {});
      busy = false;
      const back = page.querySelector('.pj-bar [data-back]');
      if (back) back.focus({ preventScroll: true });
    };

    if (!animate) { finish(); return; }
    if (reduceMotion) {   // no flight: a short crossfade instead
      finish();
      page.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
      return;
    }

    // 1. lift the drawing off the sheet
    const r0 = sheetRect(vehicle);
    layer.appendChild(fly);
    place(fly, r1);
    vehicle.style.visibility = 'hidden';
    const from = `translate(${r0.x - r1.x}px, ${r0.y - r1.y}px) scale(${r0.w / r1.w})`;
    fly.style.transformOrigin = '0 0';
    // lift off (ease out to a stop), then glide down and settle (ease in-out): no speed jump between the two
    const flight = fly.animate([
      { transform: from, easing: 'cubic-bezier(.3,0,.35,1)' },
      { transform: `translate(${(r0.x - r1.x) * 0.92}px, ${(r0.y - r1.y) * 0.92 - 18}px) scale(${(r0.w / r1.w) * 1.08})`, offset: 0.16, easing: 'cubic-bezier(.55,0,.15,1)' },
      { transform: 'none' }
    ], { duration: 1400, easing: 'linear', fill: 'both' });
    // dark ink while crossing the clouds, faded back well before landing
    fly.animate([{ filter: 'none' }, { filter: INK, offset: 0.12 }, { filter: INK, offset: 0.55 }, { filter: 'none', offset: 0.8 }, { filter: 'none' }],
      { duration: 1400, easing: 'linear' });

    // 2. the sheet stays put: the clouds cover it. (Zooming the whole sheet made the browser
    //    redraw thousands of lines at a new size every frame, which stuttered on most devices.)
    const cx = r0.x + r0.w / 2, cy = r0.y + r0.h / 2;

    // 3. clouds roll in around the drawing (it soars above them), the page swaps in behind, then the clouds part
    page.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: 620, fill: 'both' });
    cloudsIn(cx, cy, 600).then(() => cloudsOut(innerWidth / 2, innerHeight * 0.3, 1000)).catch(() => {});  // cancelled when the page closes early

    // 4. a scan line sweeps the hero as the drawing lands, then the content rises
    const scan = page.querySelector('.pj-scan');
    if (scan) scan.animate([{ transform: 'translateY(0)', opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .85 }, { transform: `translateY(${hero.clientHeight}px)`, opacity: 0 }],
      { duration: 900, delay: 1150, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' });
    revealContent(1100);

    // land once: when the flight ends, or by a timer in case the browser holds back the end
    // (tab in the background, a busy computer dropping frames)
    let landed = false;
    const land = () => {
      if (landed || current?.fly !== fly) return;
      landed = true;
      clearTimeout(landTimer);
      finish(); flight.cancel(); svg.style.willChange = '';
    };
    const landTimer = setTimeout(land, 1400 + 600);
    flight.finished.then(land, land);
  }

  function closeProject({ fromPop = false } = {}) {
    if (!current || busy) return;
    if (!fromPop && pushed) { history.back(); return; }   // popstate will call us again
    busy = true;
    const { vehicle, fly } = current;

    const done = () => {
      page.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      svg.getAnimations().forEach((a) => a.cancel());
      svg.style.willChange = '';
      svg.style.visibility = '';
      fly.remove();
      page.hidden = true;
      body.innerHTML = '';
      intro.innerHTML = '';
      resetReveal();
      fz = null;
      vehicle.style.visibility = '';
      document.body.classList.remove('pj-open');
      current = null; busy = false; pushed = false;
      if (!fromPop) history.replaceState(null, '', location.pathname + location.search);
      vehicle.focus({ preventScroll: true });
    };

    if (reduceMotion) {
      page.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' }).finished.then(done);
      return;
    }

    // freeze the drawing where it is now (the page may be scrolled); undo the reveal's turn and roll first
    stopScroll();
    if (rv) { drawWarp(0); fly.style.transform = ''; fly.style.willChange = ''; sheetMask.removeAttribute('style'); sheetLayer.removeAttribute('style'); }
    const rc = fly.getBoundingClientRect();
    layer.appendChild(fly);
    place(fly, { x: rc.left, y: rc.top, w: rc.width, h: rc.height });

    // put the sheet back to its resting geometry so we can measure the target
    svg.style.visibility = '';
    svg.getAnimations().forEach((a) => a.cancel());
    svg.style.opacity = '0';
    const r0 = sheetRect(vehicle);
    svg.style.opacity = '';

    const cx = r0.x + r0.w / 2, cy = r0.y + r0.h / 2;
    body.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(40px)' }], { duration: 260, easing: 'ease-in', fill: 'forwards' });
    const SWAP = 560;
    page.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1, delay: SWAP, fill: 'forwards' });
    const skies = cloudsIn(innerWidth / 2, innerHeight * 0.3, 550).then(() => cloudsOut(cx, cy, 1000));

    const to = `translate(${r0.x - rc.left}px, ${r0.y - rc.top}px) scale(${r0.w / rc.width})`;
    fly.style.transformOrigin = '0 0';
    fly.animate([{ filter: 'none' }, { filter: INK, offset: 0.2 }, { filter: INK, offset: 0.7 }, { filter: 'none', offset: 0.9 }, { filter: 'none' }],
      { duration: 1300, easing: 'linear' });
    const back = fly.animate([{ transform: 'none' }, { transform: to }], { duration: 1300, easing: EASE_FLY, fill: 'forwards' });
    // same as landing: finish once, also if the browser holds back the end of the animations
    let closed = false;
    const finishClose = () => { if (closed) return; closed = true; clearTimeout(closeTimer); done(); };
    const closeTimer = setTimeout(finishClose, 1300 + 1600 + 800);
    Promise.all([back.finished, skies]).then(finishClose, finishClose);
  }

  page.addEventListener('click', (e) => { if (e.target.closest('[data-back]')) closeProject(); });

  window.addEventListener('popstate', function onPop() {
    // back/forward pressed while a drawing is still flying: try again once it has landed
    if (busy) { setTimeout(onPop, 150); return; }
    const id = decodeURIComponent(location.hash.slice(1));
    if (current && current.id !== id) closeProject({ fromPop: true });
    else if (!current && PROJECTS[id]) openProject(id, { push: false });
  });

  window.addEventListener('resize', () => {
    layoutClouds();
    fitSheet();
    if (current && current.fly.parentNode === sheetLayer) place(current.fly, heroRect(getVB(current.vehicle)));
    layoutReveal();
    layoutFlight();
    renderScenes();
  });

  /* ---------- quick view ---------- */
  function openQuick() {
    document.getElementById('qv-list').innerHTML = Object.entries(PROJECTS).filter(([, p]) => !p.draft && !p.noQuick).map(([id, p]) => {
      const img = p.cover || (p.reveal && p.reveal.src ? { src: p.reveal.src, alt: p.reveal.alt } : (p.photos && p.photos[0]));
      const cover = img && img === p.cover;
      return `
      <div class="qv-card">
        ${img ? `<img src="${esc(img.src)}" alt="${esc(img.alt || p.title)}" loading="lazy"${cover ? ` class="qv-cover" style="object-position:${esc(img.pos || 'center')}"` : ''}>` : '<div></div>'}
        <div>
          <h3>${esc(p.title)}</h3>
          ${visible(p.summary) ? `<p>${esc(visible(p.summary))}</p>` : ''}
          <button class="btn" data-open="${esc(id)}">Open details</button>
        </div>
      </div>`;
    }).join('');
    quick.hidden = false;
    quick.querySelector('[data-close]').focus();
  }
  function closeQuick() { quick.hidden = true; }
  document.getElementById('quick').addEventListener('click', openQuick);
  quick.addEventListener('click', (e) => {
    if (e.target === quick || e.target.closest('[data-close]')) closeQuick();
    const o = e.target.closest('[data-open]');
    if (o) { closeQuick(); openProject(o.dataset.open); }
  });

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!quick.hidden) closeQuick(); else closeProject();
  });

  /* ---------- deep link: index.html#roket opens the page directly ---------- */
  const startId = decodeURIComponent(location.hash.slice(1));
  if (startId && PROJECTS[startId]) openProject(startId, { animate: false, push: false });
})();
