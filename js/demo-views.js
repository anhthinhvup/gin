function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function fmtRich(s) {
  return esc(s)
    .replace(/(^|\s)(\/[a-z][a-z0-9_-]*(?:\s+\d+(?:\.\d+)?)?)/gi, '$1<strong class="gin-tok-cmd">$2</strong>')
    .replace(/(^|\s)(@[a-z0-9_-]+)/gi, '$1<strong class="gin-tok-at">$2</strong>');
}

export function fmtTok(n) {
  return n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1000 ? `${Math.round(n / 1000)}k` : String(n);
}

function stateMarkSvg(state, isCoord) {
  if (isCoord) return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.6 20 7.25v9.5L12 21.4 4 16.75v-9.5L12 2.6Z"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>';
  if (state === 'working') return '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.5" stroke-opacity="0.25"/><path d="M8 2.5A5.5 5.5 0 0 1 13.5 8" stroke-linecap="round"/><circle cx="8" cy="8" r="2" fill="currentColor" stroke="none"/></svg>';
  if (state === 'done') return '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 1.8 13.4 4.9v6.2L8 14.2 2.6 11.1V4.9L8 1.8Z" stroke-opacity="0.55"/><path d="M5.4 8.2 7.2 10l3.5-3.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  if (state === 'paused') return '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4.5" y="4" width="2.2" height="8" rx="0.8"/><rect x="9.3" y="4" width="2.2" height="8" rx="0.8"/></svg>';
  return '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="4.8" stroke-opacity="0.55"/></svg>';
}

function stateColor(st, isCoord) {
  if (isCoord) return '#eab308';
  if (st === 'working') return 'var(--working)';
  if (st === 'done') return 'var(--done)';
  if (st === 'paused') return 'var(--paused)';
  return 'var(--waiting)';
}

export function renderCrewView(state) {
  const workers = state.agents.filter((a) => a.role !== 'architect');
  const doneN = workers.filter((a) => a.state === 'done').length;
  const liveN = workers.filter((a) => a.state === 'working').length;
  const pausedN = workers.filter((a) => a.state === 'paused').length;
  const pct = workers.length ? Math.round((doneN / workers.length) * 100) : 0;
  const readyLand = workers.filter((a) => a.state === 'done' && a.workspace === 'share' && !a.landed && a.diff.files > 0).length;
  const totTok = state.agents.reduce((s, a) => s + a.tokens, 0);
  const totAdd = state.agents.reduce((s, a) => s + a.diff.add, 0);
  const totDel = state.agents.reduce((s, a) => s + a.diff.del, 0);
  const totFiles = state.agents.reduce((s, a) => s + a.diff.files, 0);
  const C = 2 * Math.PI * 14.5;
  const doneLen = (doneN / Math.max(1, workers.length)) * C;
  const workLen = (liveN / Math.max(1, workers.length)) * C;

  const filters = [
    { id: 'all', label: 'All', n: state.agents.length, dot: '' },
    { id: 'active', label: 'Active', n: liveN, dot: 'var(--working)' },
    { id: 'done', label: 'Done', n: doneN, dot: 'var(--done)' },
    ...(pausedN > 0 ? [{ id: 'paused', label: 'Paused', n: pausedN, dot: 'var(--paused)' }] : [])
  ];

  const matchFilter = (a) => {
    if (state.filter === 'active') return a.state === 'working';
    if (state.filter === 'done') return a.state === 'done';
    if (state.filter === 'paused') return a.state === 'paused';
    return true;
  };

  const laneSpecs = [
    { key: 'active', title: 'In Flight', color: 'var(--working)', list: state.agents.filter((a) => a.state === 'working' && matchFilter(a)) },
    { key: 'paused', title: 'Paused', color: 'var(--paused)', list: state.agents.filter((a) => a.state === 'paused' && matchFilter(a)) },
    { key: 'done', title: 'Delivered', color: 'var(--done)', list: state.agents.filter((a) => a.state === 'done' && a.role !== 'architect' && matchFilter(a)) },
    { key: 'standby', title: 'Command & Standby', color: 'var(--waiting)', list: state.agents.filter((a) => (a.role === 'architect' || a.state === 'waiting') && matchFilter(a)) }
  ].filter((l) => l.list.length > 0);

  const renderCard = (a) => {
    const isCoord = a.role === 'architect';
    const col = stateColor(a.state, isCoord);
    const canLand = !isCoord && a.workspace === 'share' && !a.landed && a.diff.files > 0;
    const elevateLand = canLand && a.state === 'done';
    const label = a.state === 'working' ? 'Working' : a.state === 'done' ? (a.landed ? 'Landed' : 'Done') : a.state === 'paused' ? 'Paused' : 'Waiting';
    const diffHtml = a.diff.files > 0 ? `<span class="diff-add">+${a.diff.add}</span>/<span class="diff-del">-${a.diff.del}</span>` : '';
    const toolHtml = a.state === 'working' && a.tool
      ? `<div class="gin-tool-row"><span class="gin-tool-txt">▸ ${esc(a.tool)}</span><span class="gin-step-wrap"><span>step ${a.step}/${a.maxSteps}</span><span class="gin-step-bar"><span style="width:${Math.round((a.step / a.maxSteps) * 100)}%"></span></span></span></div>`
      : '';
    const steerHtml = state.steerAgent === a.name
      ? `<form class="gin-steer-box" data-steer-form="${esc(a.name)}"><input type="text" placeholder="Steer @${esc(a.name)} mid-turn..." autocomplete="off" /><button type="submit">Send</button></form>`
      : '';

    const actions = isCoord
      ? `<button class="gin-abtn is-pri" data-act="inspect" data-agent="${esc(a.name)}">Inspect</button><button class="gin-abtn" data-act="mention" data-agent="${esc(a.name)}">@Mention</button>`
      : [
          elevateLand ? `<button class="gin-abtn is-land" data-act="land" data-agent="${esc(a.name)}">↓ Land (${a.diff.files})</button>` : '',
          `<button class="gin-abtn${elevateLand ? '' : ' is-pri'}" data-act="inspect" data-agent="${esc(a.name)}">Inspect</button>`,
          `<button class="gin-abtn" data-act="steer" data-agent="${esc(a.name)}">Steer</button>`,
          `<button class="gin-abtn" data-act="diff" data-agent="${esc(a.name)}">Diff${a.diff.files ? ` (${a.diff.files})` : ''}</button>`,
          `<button class="gin-abtn" data-act="toggle-pause" data-agent="${esc(a.name)}">${a.state === 'paused' ? 'Resume' : 'Pause'}</button>`,
          canLand && !elevateLand ? `<button class="gin-abtn" data-act="land" data-agent="${esc(a.name)}">Land</button>` : ''
        ].filter(Boolean).join('');

    return `
      <article class="gin-card${a.state === 'working' ? ' is-working' : ''}${state.selectedAgent === a.name ? ' is-selected' : ''}">
        <div class="gin-ctop">
          <div class="gin-cid">
            <span class="gin-mark" style="color:${col}">${stateMarkSvg(a.state, isCoord)}</span>
            <button type="button" class="gin-cname" data-act="inspect" data-agent="${esc(a.name)}">@${esc(a.name)}</button>
            ${isCoord ? '<span class="gin-tag is-lead">LEAD</span>' : a.workspace === 'share' ? '<span class="gin-tag">share</span>' : ''}
            <span class="gin-mod">${esc(a.model)}</span>
          </div>
          <div class="gin-cright">
            <span class="gin-cmetrics"><span>${fmtTok(a.tokens)}</span>${diffHtml}</span>
            <span class="gin-state" style="color:${col}"><span class="gin-dot"></span>${label}</span>
          </div>
        </div>
        <div class="gin-cbody">
          ${toolHtml}
          <div class="gin-prev-row">
            <p class="gin-prev" title="${esc(a.preview)}">${esc(a.preview)}</p>
            <span class="gin-seq">${esc(a.time)} · #${a.seq}</span>
          </div>
        </div>
        <div class="gin-cfoot">
          <div class="gin-acts">${actions}</div>
          ${!isCoord ? `<button class="gin-abtn is-kill" data-act="kill" data-agent="${esc(a.name)}">× Kill</button>` : ''}
        </div>
        ${steerHtml}
      </article>
    `;
  };

  return `
    <section class="gin-cockpit">
      <div class="gin-cockpit-top">
        <div class="gin-gauge">
          <svg viewBox="0 0 36 36" width="38" height="38">
            <circle class="gin-gauge-bg" cx="18" cy="18" r="14.5"/>
            ${doneLen > 0 ? `<circle class="gin-gauge-arc is-done" cx="18" cy="18" r="14.5" stroke-dasharray="${doneLen.toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="0"/>` : ''}
            ${workLen > 0 ? `<circle class="gin-gauge-arc is-work" cx="18" cy="18" r="14.5" stroke-dasharray="${workLen.toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-doneLen).toFixed(1)}"/>` : ''}
          </svg>
          <span class="gin-gauge-pct">${pct}%</span>
        </div>
        <div class="gin-cockpit-col">
          <div class="gin-prog-head">
            <strong>${doneN}/${workers.length} done</strong>
            ${liveN > 0 ? `<span class="gin-prog-live">${liveN} live</span>` : ''}
            ${readyLand > 0 ? `<span class="gin-prog-land">${readyLand} ready to land</span>` : ''}
          </div>
          <div class="gin-bar">
            ${doneN > 0 ? `<span class="is-done" style="width:${(doneN / Math.max(1, workers.length)) * 100}%"></span>` : ''}
            ${liveN > 0 ? `<span class="is-work" style="width:${(liveN / Math.max(1, workers.length)) * 100}%"></span>` : ''}
          </div>
          <div class="gin-kpis">
            <span><span class="diff-add">+${totAdd.toLocaleString('en-US')}</span>/<span class="diff-del">-${totDel}</span> ${totFiles}f</span>
            <span class="gin-kpi-sep">·</span><span>${fmtTok(totTok)} tok</span>
            <span class="gin-kpi-sep">·</span><span class="kpi-free">${state.budgetCapUsd ? `$0.00 / $${state.budgetCapUsd}` : 'Free'}</span>
            <span class="gin-kpi-sep">·</span><span>${state.cacheHitPct}% cache</span>
          </div>
        </div>
      </div>
      <div class="gin-filters">
        ${filters.map((f) => `<button type="button" class="gin-fpill${state.filter === f.id ? ' is-active' : ''}" data-act="filter" data-filter="${f.id}">${f.dot ? `<span class="fdot" style="background:${f.dot}"></span>` : ''}<span>${f.label}</span><span class="fnum">${f.n}</span></button>`).join('')}
      </div>
    </section>
    <div class="gin-scroll">
      <div class="gin-lanes">
        ${laneSpecs.map((l) => `<section class="gin-lane"><div class="gin-lane-head"><span class="gin-lane-pip" style="background:${l.color}"></span><span>${l.title}</span><span>${l.list.length}</span><span class="gin-lane-rule"></span></div>${l.list.map(renderCard).join('')}</section>`).join('')}
      </div>
    </div>
  `;
}

export function renderStreamView(state) {
  const agentColor = (name) => state.agents.find((a) => a.name === name)?.color || 'var(--accent)';
  return `
    <div class="gin-scroll">
      <div class="gin-timeline">
        ${state.messages.map((m) => `
          <article class="gin-msg" style="--msg-dot:${agentColor(m.from)}">
            <div class="gin-msg-head">
              <div><strong>@${esc(m.from)}</strong> <span class="muted">→ ${m.to.map((t) => `@${esc(t)}`).join(', ')}</span></div>
              <div class="gin-seq">#${m.seq} · ${esc(m.time)}</div>
            </div>
            <div class="gin-msg-body">${m.done ? '<span class="gin-done-pill">[done]</span>' : ''}${fmtRich(m.text)}</div>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderBriefView(state) {
  const workers = state.agents.filter((a) => a.role !== 'architect');
  const doneN = workers.filter((a) => a.state === 'done').length;
  return `
    <div class="gin-scroll">
      <div class="gin-relay-box">
        <div class="gin-prog-head" style="justify-content:space-between">
          <span style="font-size:10.5px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;color:var(--accent)">Mission Plan</span>
          <span class="gin-seq">${doneN}/${workers.length} done · ${state.messages.length} signals</span>
        </div>
        <strong style="font-size:15px">${esc(state.title)}</strong>
        <span class="muted" style="font-size:12.5px">Parallel AI engine search, HiDPI 24x24 canvas UI, and independent Elo tournament verification.</span>
        <div class="gin-bar"><span class="is-done" style="width:${(doneN / Math.max(1, workers.length)) * 100}%"></span></div>
      </div>
      ${state.agents.map((a) => `
        <div class="gin-card">
          <div class="gin-ctop">
            <div class="gin-cid">
              <span class="gin-mark" style="color:${stateColor(a.state, a.role === 'architect')}">${stateMarkSvg(a.state, a.role === 'architect')}</span>
              <strong>@${esc(a.name)}</strong>
              <span class="gin-mod">${esc(a.model)}</span>
            </div>
            <span class="gin-state" style="color:${stateColor(a.state, a.role === 'architect')}">${a.state.toUpperCase()}</span>
          </div>
          <div class="gin-cbody"><p class="gin-prev">${esc(a.preview)}</p></div>
        </div>
      `).join('')}
    </div>
  `;
}

export function renderRelayView(state) {
  const pos = state.relayMode === 'hex'
    ? { architect: [250, 52], engine: [82, 168], ui: [194, 168], verifier: [306, 168], researcher: [418, 168] }
    : { architect: [250, 48], researcher: [110, 145], engine: [250, 145], ui: [390, 145], verifier: [250, 240] };
  const edges = [['architect', 'engine'], ['architect', 'ui'], ['architect', 'verifier'], ['architect', 'researcher'], ['engine', 'verifier']];
  const busPath = (a, b) => {
    const [x1, y1] = pos[a]; const [x2, y2] = pos[b];
    if (a === 'architect') return `M ${x1} ${y1 + 22} V 104 H ${x2} V ${y2 - 22}`;
    return `M ${x1} ${y1 + 22} V 236 H ${x2} V ${y2 + 22}`;
  };
  return `
    <div class="gin-scroll">
      <div class="gin-relay-box">
        <div class="gin-ctop">
          <div class="gin-filters">
            <button type="button" class="gin-fpill${state.relayMode === 'hex' ? ' is-active' : ''}" data-act="relay-mode" data-mode="hex">Circuit Bus</button>
            <button type="button" class="gin-fpill${state.relayMode === 'flow' ? ' is-active' : ''}" data-act="relay-mode" data-mode="flow">Signal Flow</button>
          </div>
          <span class="gin-seq">${state.agents.length} nodes · ${edges.length} links · ${state.messages.length} signals</span>
        </div>
        <svg class="gin-relay-svg" viewBox="0 0 500 280">
          ${edges.map(([a, b]) =>
            state.relayMode === 'hex'
              ? `<path d="${busPath(a, b)}" fill="none" stroke="var(--accent)" stroke-opacity="0.58" stroke-width="1.6" stroke-linejoin="round"/>`
              : `<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="1.6"/>`
          ).join('')}
          ${state.agents.map((a) => {
            const [cx, cy] = pos[a.name] || [250, 145];
            const isLead = a.role === 'architect';
            const col = stateColor(a.state, isLead);
            const w = isLead ? 156 : 96;
            const h = 44;
            return state.relayMode === 'hex'
              ? `<g style="cursor:pointer" data-act="inspect" data-agent="${esc(a.name)}"><rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="8" fill="var(--bg-surface)" stroke="${col}" stroke-width="1.5"/><rect x="${cx - w / 2 + 1}" y="${cy - h / 2 + 7}" width="3" height="${h - 14}" rx="1.5" fill="${col}"/><text x="${cx}" y="${cy - 2}" text-anchor="middle" fill="var(--fg)" font-size="11" font-weight="600">${esc(a.name)}</text><text x="${cx}" y="${cy + 13}" text-anchor="middle" fill="${col}" font-size="9" font-family="var(--font-mono)">${isLead ? 'LEAD' : a.state.toUpperCase()}</text></g>`
              : `<g style="cursor:pointer" data-act="inspect" data-agent="${esc(a.name)}"><rect x="${cx - 52}" y="${cy - 18}" width="104" height="36" rx="8" fill="var(--bg-surface)" stroke="${col}" stroke-width="1.4"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="var(--fg)" font-size="11" font-weight="600">@${esc(a.name)}</text></g>`;
          }).join('')}
        </svg>
      </div>
    </div>
  `;
}

export function renderLedgerView(state) {
  const payload = state.ledgerFile === 'members.json'
    ? JSON.stringify(Object.fromEntries(state.agents.map((a) => [a.name, { role: a.role, state: a.state, workspace: a.workspace, tokens: a.tokens, diff: a.diff }])), null, 2)
    : state.ledgerFile === 'board.jsonl'
      ? state.messages.map((m) => JSON.stringify(m)).join('\n')
      : JSON.stringify({ title: state.title, cacheHitPct: state.cacheHitPct, spendUsd: 0, tier: 'free' }, null, 2);
  return `
    <div class="gin-scroll">
      <div class="gin-filters">
        ${['members.json', 'board.jsonl', 'plan.json'].map((f) => `<button type="button" class="gin-fpill${state.ledgerFile === f ? ' is-active' : ''}" data-act="ledger-file" data-file="${f}">${f}</button>`).join('')}
      </div>
      <pre class="gin-ledger-pre">${esc(payload)}</pre>
    </div>
  `;
}

export function renderDrawer(state) {
  const name = state.diffAgent || state.selectedAgent;
  if (!name) return '';
  const a = state.agents.find((x) => x.name === name);
  if (!a) return '';
  const isDiff = Boolean(state.diffAgent);
  const relMsgs = state.messages.filter((m) => m.from === a.name || m.to.includes(a.name));
  return `
    <aside class="gin-drawer">
      <div class="gin-dhead">
        <span>${isDiff ? `Diff · @${esc(a.name)}` : `Dossier · @${esc(a.name)}`}</span>
        <button type="button" class="gin-hbtn" data-act="close-drawer">✕</button>
      </div>
      <div class="gin-dbody">
        ${isDiff
          ? `<div class="gin-card"><strong>${a.diff.files} changed files (<span class="diff-add">+${a.diff.add}</span> / <span class="diff-del">-${a.diff.del}</span>)</strong><pre class="gin-ledger-pre" style="margin-top:8px">${esc(a.sampleDiff || 'No uncommitted diff in workspace.')}</pre></div>`
          : `<div class="gin-card">
               <div class="gin-ctop"><strong>@${esc(a.name)}</strong><span class="gin-tag">${esc(a.workspace)}</span></div>
               <div class="gin-kpis"><span>${fmtTok(a.tokens)} tok</span><span>·</span><span class="kpi-free">Free</span>${a.diff.files ? `<span>·</span><span class="diff-add">+${a.diff.add}</span>/<span class="diff-del">-${a.diff.del}</span>` : ''}</div>
               <p style="margin:4px 0 0;font-size:12px;color:var(--fg-2)">${esc(a.brief)}</p>
             </div>
             <div class="gin-lane-head"><span>Dispatch History (${relMsgs.length})</span><span class="gin-lane-rule"></span></div>
             <div class="gin-timeline">${relMsgs.map((m) => `<div class="gin-msg" style="--msg-dot:${a.color}"><div class="gin-msg-head"><strong>@${esc(m.from)}</strong><span class="gin-seq">#${m.seq} · ${esc(m.time)}</span></div><div class="gin-msg-body">${fmtRich(m.text)}</div></div>`).join('')}</div>`
        }
      </div>
    </aside>
  `;
}
