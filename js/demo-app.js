import { createInitialMissionState } from './demo-data.js';
import {
  renderBriefView,
  renderCrewView,
  renderDrawer,
  renderLedgerView,
  renderRelayView,
  renderStreamView
} from './demo-views.js';

const SLASH_CMDS = [
  { cmd: '/pause', desc: 'Pause all active workers in flight' },
  { cmd: '/resume', desc: 'Resume paused workers immediately' },
  { cmd: '/cap 5', desc: 'Set live USD spend guardrail ($5.00)' },
  { cmd: '/land', desc: 'Verify & land all ready share sandboxes' },
  { cmd: '/reset', desc: 'Reset demo mission state' },
];

let state = createInitialMissionState();
let toastTimer = null;
let slashIdx = 0;

const mount = document.getElementById('gin-demo-mount');
const frame = document.getElementById('studio-frame');
const themeBtn = document.getElementById('demo-theme-btn');
const layoutBtn = document.getElementById('demo-layout-btn');
const resetBtn = document.getElementById('demo-reset-btn');

function showToast(msg) {
  state.toast = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    state.toast = null;
    render();
  }, 2600);
}

function nowHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function appendMessage(from, to, text, done = false) {
  const nextSeq = (state.messages[state.messages.length - 1]?.seq || 20) + 1;
  state.messages.push({ seq: nextSeq, from, to, time: nowHHMM(), done, text });
  const a = state.agents.find((x) => x.name === from);
  if (a) { a.preview = text; a.seq = nextSeq; a.time = nowHHMM(); }
  if (state.tab !== 'stream') state.unreadCount += 1;
}

function render() {
  const workers = state.agents.filter((a) => a.role !== 'coordinator');
  const liveN = workers.filter((a) => a.state === 'working').length;
  const doneN = workers.filter((a) => a.state === 'done').length;
  const phaseCls = state.pausedAll ? 'is-paused' : liveN > 0 ? '' : doneN === workers.length ? 'is-done' : '';
  const phaseTxt = state.pausedAll ? 'Paused' : liveN > 0 ? `${liveN} Live` : doneN === workers.length ? 'Complete' : 'Standby';

  let bodyHtml = '';
  if (state.tab === 'crew') bodyHtml = renderCrewView(state);
  else if (state.tab === 'stream') bodyHtml = renderStreamView(state);
  else if (state.tab === 'brief') bodyHtml = renderBriefView(state);
  else if (state.tab === 'relay') bodyHtml = renderRelayView(state);
  else bodyHtml = renderLedgerView(state);

  mount.innerHTML = `
    <div class="gin-deck">
      <header class="gin-head">
        <div class="gin-head-left">
          <span class="gin-emblem" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2.6 20 7.25v9.5L12 21.4 4 16.75v-9.5L12 2.6Z"/>
              <path d="M12 2.6v7.1M13.8 13.1 20 16.75M10.2 13.1 4 16.75"/>
              <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/>
            </svg>
          </span>
          <h2 class="gin-title">${state.title}</h2>
          <span class="gin-phase ${phaseCls}"><span class="gin-dot"></span>${phaseTxt}</span>
        </div>
        <div class="gin-head-right">
          <button type="button" class="gin-hbtn${state.budgetCapUsd ? ' is-active' : ''}" data-act="toggle-cap">${state.budgetCapUsd ? `Cap $${state.budgetCapUsd}` : 'Cap'}</button>
          <button type="button" class="gin-hbtn${state.pausedAll ? ' is-active' : ''}" data-act="pause-all">${state.pausedAll ? 'Resume' : 'Pause'}</button>
        </div>
      </header>
      <nav class="gin-nav">
        <button type="button" class="gin-tab${state.tab === 'crew' ? ' is-active' : ''}" data-act="tab" data-tab="crew">Crew <span class="gin-tab-n">${state.agents.length}</span></button>
        <button type="button" class="gin-tab${state.tab === 'stream' ? ' is-active' : ''}" data-act="tab" data-tab="stream">Stream <span class="gin-tab-n">${state.messages.length}</span>${state.unreadCount > 0 ? `<span class="gin-tab-u">${state.unreadCount}</span>` : ''}</button>
        <button type="button" class="gin-tab${state.tab === 'brief' ? ' is-active' : ''}" data-act="tab" data-tab="brief">Brief</button>
        <button type="button" class="gin-tab${state.tab === 'relay' ? ' is-active' : ''}" data-act="tab" data-tab="relay">Relay</button>
        <button type="button" class="gin-tab${state.tab === 'ledger' ? ' is-active' : ''}" data-act="tab" data-tab="ledger">Ledger</button>
      </nav>
      <div class="gin-body">
        <div class="gin-main">
          ${bodyHtml}
          <footer class="gin-cmdbar">
            <div id="demo-slash-pop" class="gin-slash-pop" hidden></div>
            <div class="gin-mentions">
              <button type="button" class="gin-mchip is-slash" data-act="run-slash" data-cmd="/pause">/pause</button>
              <button type="button" class="gin-mchip is-slash" data-act="run-slash" data-cmd="/resume">/resume</button>
              <button type="button" class="gin-mchip is-slash" data-act="run-slash" data-cmd="/cap 5">/cap 5</button>
              <span class="gin-chip-sep" aria-hidden="true"></span>
              <button type="button" class="gin-mchip" data-act="mention" data-agent="all">@all</button>
              ${state.agents.map((a) => `<button type="button" class="gin-mchip" data-act="mention" data-agent="${a.name}">@${a.name}</button>`).join('')}
            </div>
            <form class="gin-cbox" id="demo-cmd-form">
              <input id="demo-cmd-input" type="text" placeholder="Type / for commands (/pause, /cap 5) or @agent..." autocomplete="off" />
              <button type="submit" class="gin-send">Send →</button>
            </form>
          </footer>
        </div>
        ${renderDrawer(state)}
      </div>
      ${state.toast ? `<div class="gin-toast">${state.toast}</div>` : ''}
    </div>
  `;
}

mount.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.getAttribute('data-act');
  const agentName = btn.getAttribute('data-agent');

  if (act === 'tab') {
    state.tab = btn.getAttribute('data-tab') || 'crew';
    if (state.tab === 'stream') state.unreadCount = 0;
    state.selectedAgent = null; state.diffAgent = null;
  } else if (act === 'filter') {
    const f = btn.getAttribute('data-filter') || 'all';
    state.filter = state.filter === f && f !== 'all' ? 'all' : f;
  } else if (act === 'relay-mode') {
    state.relayMode = btn.getAttribute('data-mode') || 'hex';
  } else if (act === 'ledger-file') {
    state.ledgerFile = btn.getAttribute('data-file') || 'members.json';
  } else if (act === 'inspect') {
    state.diffAgent = null;
    state.selectedAgent = state.selectedAgent === agentName ? null : agentName;
  } else if (act === 'diff') {
    state.selectedAgent = null;
    state.diffAgent = state.diffAgent === agentName ? null : agentName;
  } else if (act === 'close-drawer') {
    state.selectedAgent = null; state.diffAgent = null;
  } else if (act === 'steer') {
    state.steerAgent = state.steerAgent === agentName ? null : agentName;
  } else if (act === 'toggle-pause') {
    const a = state.agents.find((x) => x.name === agentName);
    if (a) {
      a.state = a.state === 'paused' ? 'working' : 'paused';
      showToast(`${a.state === 'paused' ? 'Paused' : 'Resumed'} @${a.name}`);
    }
  } else if (act === 'pause-all') {
    state.pausedAll = !state.pausedAll;
    for (const a of state.agents) {
      if (a.role === 'coordinator' || a.state === 'done') continue;
      a.state = state.pausedAll ? 'paused' : 'working';
    }
    showToast(state.pausedAll ? 'All active workers paused' : 'Workers resumed');
  } else if (act === 'land') {
    const a = state.agents.find((x) => x.name === agentName);
    if (a) {
      a.landed = true;
      a.state = 'done';
      appendMessage('coordinator', [a.name], `Verified & landed ${a.diff.files} files from @${a.name} (+${a.diff.add}/-${a.diff.del}).`, true);
      showToast(`Verified & Landed @${a.name} (${a.diff.files} files)`);
    }
  } else if (act === 'kill') {
    state.agents = state.agents.filter((x) => x.name !== agentName);
    if (state.selectedAgent === agentName) state.selectedAgent = null;
    showToast(`Retired @${agentName} from active crew`);
  } else if (act === 'toggle-cap') {
    state.budgetCapUsd = state.budgetCapUsd ? null : 5;
    showToast(state.budgetCapUsd ? 'Spend cap set to $5.00' : 'Spend cap cleared');
  } else if (act === 'run-slash') {
    executeCommand(btn.getAttribute('data-cmd') || '');
    return;
  } else if (act === 'mention') {
    const inp = document.getElementById('demo-cmd-input');
    if (inp) { inp.value = `${inp.value ? `${inp.value.trim()} ` : ''}@${agentName} `; inp.focus(); }
    return;
  }
  render();
});

function executeCommand(raw) {
  const txt = String(raw || '').trim();
  if (!txt) return;
  if (/^\/pause\b/i.test(txt)) {
    state.pausedAll = true;
    for (const a of state.agents) if (a.role !== 'coordinator' && a.state === 'working') a.state = 'paused';
    appendMessage('coordinator', ['all'], '/pause — paused active workers in flight.');
    showToast('Executed /pause');
  } else if (/^\/resume\b/i.test(txt)) {
    state.pausedAll = false;
    for (const a of state.agents) if (a.role !== 'coordinator' && a.state === 'paused') a.state = 'working';
    appendMessage('coordinator', ['all'], '/resume — resumed worker execution.');
    showToast('Executed /resume');
  } else if (/^\/cap\s+(\d+(?:\.\d+)?)/i.test(txt)) {
    state.budgetCapUsd = Number(txt.match(/(\d+(?:\.\d+)?)/)[1]);
    appendMessage('coordinator', ['all'], `/cap ${state.budgetCapUsd} — spend guardrail active.`);
    showToast(`Spend cap updated to $${state.budgetCapUsd}`);
  } else if (/^\/land\b/i.test(txt)) {
    let n = 0;
    for (const a of state.agents) {
      if (a.role !== 'coordinator' && a.workspace === 'share' && !a.landed && a.diff.files > 0) {
        a.landed = true; a.state = 'done'; n += 1;
      }
    }
    appendMessage('coordinator', ['all'], `/land — verified & landed ${n} ready workspace(s).`, true);
    showToast(n ? `Landed ${n} workspace(s)` : 'No unlanded workspaces');
  } else if (/^\/reset\b/i.test(txt)) {
    state = createInitialMissionState();
    showToast('Mission state reset');
  } else {
    const m = txt.match(/@([a-z0-9_-]+)/i);
    appendMessage('coordinator', [m ? m[1] : 'all'], txt);
    showToast('Dispatched to Swarm Stream');
  }
  render();
}

function syncSlashPopup(val) {
  const pop = document.getElementById('demo-slash-pop');
  const box = document.getElementById('demo-cmd-form');
  if (!pop || !box) return;
  const trimmed = String(val || '').trimStart();
  const isSlash = trimmed.startsWith('/');
  box.classList.toggle('is-slash-mode', isSlash);
  if (!isSlash) { pop.hidden = true; return; }
  const q = trimmed.toLowerCase();
  const hits = SLASH_CMDS.filter((c) => c.cmd.toLowerCase().startsWith(q));
  if (!hits.length) { pop.hidden = true; return; }
  slashIdx = Math.min(slashIdx, hits.length - 1);
  pop.innerHTML = hits
    .map((c, i) => `<button type="button" class="gin-slash-item${i === slashIdx ? ' is-active' : ''}" data-act="run-slash" data-cmd="${c.cmd}"><span class="gin-slash-name">${c.cmd}</span><span>${c.desc}</span></button>`)
    .join('');
  pop.hidden = false;
}

mount.addEventListener('input', (e) => {
  if (e.target.id === 'demo-cmd-input') {
    slashIdx = 0;
    syncSlashPopup(e.target.value);
  }
});

mount.addEventListener('keydown', (e) => {
  if (e.target.id !== 'demo-cmd-input') return;
  const pop = document.getElementById('demo-slash-pop');
  if (!pop || pop.hidden) return;
  const items = [...pop.querySelectorAll('.gin-slash-item')];
  if (!items.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    slashIdx = (slashIdx + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length;
    syncSlashPopup(e.target.value);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    executeCommand(items[slashIdx].getAttribute('data-cmd') || e.target.value);
  } else if (e.key === 'Tab') {
    e.preventDefault();
    e.target.value = items[slashIdx].getAttribute('data-cmd') + ' ';
    syncSlashPopup(e.target.value);
  } else if (e.key === 'Escape') {
    pop.hidden = true;
  }
});

mount.addEventListener('submit', (e) => {
  e.preventDefault();
  const steerForm = e.target.closest('[data-steer-form]');
  if (steerForm) {
    const target = steerForm.getAttribute('data-steer-form');
    const txt = steerForm.querySelector('input')?.value.trim();
    if (txt && target) {
      appendMessage('coordinator', [target], `Steer: ${txt}`);
      const a = state.agents.find((x) => x.name === target);
      if (a) { a.preview = `Steered — ${txt}`; a.state = 'working'; }
      state.steerAgent = null;
      showToast(`Mid-turn steer injected into @${target}`);
      render();
    }
    return;
  }
  if (e.target.id === 'demo-cmd-form') {
    const inp = document.getElementById('demo-cmd-input');
    executeCommand(inp?.value || '');
  }
});

document.querySelectorAll('[data-set-accent]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const acc = btn.getAttribute('data-set-accent');
    document.documentElement.setAttribute('data-accent', acc);
    document.querySelectorAll('[data-set-accent]').forEach((b) => b.classList.toggle('is-active', b === btn));
  });
});

themeBtn.addEventListener('click', () => {
  const next = frame.getAttribute('data-mode') === 'dark' ? 'light' : 'dark';
  frame.setAttribute('data-mode', next);
  window.dispatchEvent(new Event('gin:studio-ctrl-changed'));
});

window.addEventListener('gin:demo-jump', (e) => {
  const detail = e.detail || {};
  if (detail.tab) {
    state.tab = detail.tab;
    if (state.tab === 'stream') state.unreadCount = 0;
  }
  if (detail.relayMode) state.relayMode = detail.relayMode;
  if (detail.toast) showToast(detail.toast);
  render();
});

layoutBtn.addEventListener('click', () => {
  const next = frame.getAttribute('data-layout') === 'full' ? 'sidecar' : 'full';
  frame.setAttribute('data-layout', next);
  window.dispatchEvent(new Event('gin:studio-ctrl-changed'));
});

resetBtn.addEventListener('click', () => {
  state = createInitialMissionState();
  showToast('Mission state reset');
  render();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && (state.selectedAgent || state.diffAgent)) {
    state.selectedAgent = null; state.diffAgent = null; render();
  }
});

render();
