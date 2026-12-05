/* ============================================================
   贝壳研助手 · 应用逻辑
   原生 SPA，hash 路由，无依赖
   ============================================================ */

/* ---------- 图标 ---------- */
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  scan: '<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M7 12h10"/>',
  swap: '<path d="M4 7h13l-3-3M20 17H7l3 3"/>',
  shield: '<path d="M12 3 5 6v6c0 4.4 3 7.7 7 9 4-1.3 7-4.6 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  alert: '<path d="M12 4 3 20h18L12 4Z"/><path d="M12 10v4M12 17.5v.01"/>',
  wind: '<path d="M3 8h9a3 3 0 1 0-3-3M3 12h13a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v3M8 18h4"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  next: '<path d="m9 18 6-6-6-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2V5Z"/><path d="M4 17h15"/>',
  db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
  starFill: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z" fill="currentColor"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8"/>',
  trash: '<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13h10l1-13"/>',
  stop: '<rect x="7" y="7" width="10" height="10" rx="1.5"/>'
};

function icon(name, size = 18) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
    stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}">${ICONS[name] || ''}</svg>`;
}

/* ---------- 工具 ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function findChem(q) {
  if (!q) return null;
  const k = q.trim().toLowerCase();
  return window.CHEMICALS.find(c =>
    c.name === q.trim() || c.en.toLowerCase() === k || c.cas === q.trim() ||
    c.formula.toLowerCase() === k || (c.aliases || []).some(a => a.toLowerCase() === k)
  ) || window.CHEMICALS.find(c =>
    c.name.includes(q.trim()) || c.en.toLowerCase().includes(k) ||
    (c.aliases || []).some(a => a.includes(q.trim()))
  );
}

function timeAgo(ts) {
  const d = Date.now() - ts;
  if (d < 60000) return '刚刚';
  if (d < 3600000) return Math.floor(d / 60000) + ' 分钟前';
  if (d < 86400000) return Math.floor(d / 3600000) + ' 小时前';
  return Math.floor(d / 86400000) + ' 天前';
}

/* 轻量 markdown：支持标题、无序/有序列表、加粗、行内代码 */
function mdToHtml(text) {
  const lines = esc(text).split('\n');
  let out = '';
  let listType = null;

  const closeList = () => {
    if (listType) { out += `</${listType}>`; listType = null; }
  };

  for (let line of lines) {
    line = line
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

    const ul = /^\s*[-*]\s+(.*)$/.exec(line);
    const ol = /^\s*\d+[.)]\s+(.*)$/.exec(line);

    if (ul || ol) {
      const want = ul ? 'ul' : 'ol';
      if (listType !== want) { closeList(); out += `<${want}>`; listType = want; }
      out += '<li>' + (ul ? ul[1] : ol[1]) + '</li>';
      continue;
    }

    closeList();

    if (/^#{1,4}\s+/.test(line)) {
      out += '<div class="md-h">' + line.replace(/^#{1,4}\s+/, '') + '</div>';
    } else if (/^&gt;\s+/.test(line)) {
      out += '<div class="md-quote">' + line.replace(/^&gt;\s+/, '') + '</div>';
    } else if (line.trim() === '') {
      out += '<div class="md-gap"></div>';
    } else {
      out += '<p>' + line + '</p>';
    }
  }
  closeList();
  return out;
}

/* ============================================================
   首页
   ============================================================ */
function viewHome() {
  const c = window.APP_CONFIG;
  const chems = window.CHEMICALS || [];
  const chem = chems.find(x => x.cid === 702) || chems[0];
  const ctrlCount = (window.CONTROL_LISTS || []).reduce((s, l) => s + l.items.length, 0);
  const localCount = chems.length;

  return `
  <div class="page-enter">
    <div class="masthead">
      <h1>贝壳研助手 <em>·</em> 实验室个体防护数据库</h1>
      <p>Lab Personal Protective Database</p>
    </div>

    <div class="search-wrap">
      <div class="search-field">
        ${icon('search', 15)}
        <input id="q" type="search" placeholder="名称、CAS、分子式…" autocomplete="off">
        <button class="scan-btn" id="scanBtn" title="扫码">${icon('scan', 16)}</button>
      </div>
      <button class="btn btn-primary" id="searchBtn">查询</button>
    </div>

    <div class="chips">
      ${window.HOT_SEARCHES.map(h => `<button class="chip" data-q="${esc(h)}">${esc(h)}</button>`).join('')}
    </div>

    <div class="stats">
      <div class="stat">
        <div class="stat-num">${localCount}<small>条</small></div>
        <div class="stat-label">本地收录</div>
      </div>
      <div class="stat">
        <div class="stat-num">${(c.pubchemCount / 1e8).toFixed(2)}<small>亿</small></div>
        <div class="stat-label">PubChem 在线</div>
      </div>
      <div class="stat">
        <div class="stat-num">${ctrlCount}<small>条</small></div>
        <div class="stat-label">管制名录</div>
      </div>
    </div>

    <div class="notice">
      ${icon('info', 14)}
      <span>本地 ${localCount} 条为已核实数据；在线检索覆盖 PubChem ${c.pubchemCount.toLocaleString()} 条结构（${c.dataCheckedAt} 核实）。</span>
    </div>

    <div class="section-head">
      <h2>AI 助手</h2>
      <span class="line-tag">V4.1 Flash</span>
      <span class="section-line"></span>
    </div>

    <div class="card card-hover" data-route="#/ai">
      <div class="row" style="gap:.7rem">
        <div class="tool-icon" style="color:var(--vermilion)">${icon('spark', 22)}</div>
        <div style="flex:1">
          <div class="card-title" style="font-size:.95rem">问贝壳研助手</div>
          <div class="card-sub" style="margin-top:.1rem">防护选型、配伍禁忌、应急处置，带专业约束的对话</div>
        </div>
        <span class="text-faint">${icon('next', 15)}</span>
      </div>
    </div>

    <div class="section-head">
      <h2>查询工具</h2>
      <span class="count">6</span>
      <span class="section-line"></span>
    </div>

    <div class="tool-grid">
      ${window.TOOLS.map(t => `
        <div class="tool" data-route="${t.route}">
          <div class="tool-icon">${icon(t.icon, 21)}</div>
          <div class="tool-name">${t.name}</div>
          <div class="tool-desc">${t.desc}</div>
        </div>`).join('')}
    </div>

    <div class="section-head">
      <h2>能看到什么</h2>
      <span class="section-line"></span>
    </div>

    <div class="card card-hover" data-route="#/chem/${chem.cid}">
      <div class="card-title">一次查询，覆盖 5 类安全信息</div>
      <div class="card-sub">以乙醇为例</div>
      <div class="chips mt-sm">
        <span class="chip active">基本信息</span>
        <span class="chip">分子结构</span>
        <span class="chip">GHS 标签</span>
        <span class="chip">职业健康</span>
        <span class="chip">禁配物</span>
      </div>
      <div class="divider"></div>
      <div class="row row-between">
        <span class="text-faint" style="font-size:.72rem;font-family:var(--mono)">外观</span>
        <span style="font-size:.82rem;color:var(--ink-mid)">${esc(chem.appearance)}</span>
      </div>
    </div>
  </div>`;
}

/* ============================================================
   化学品详情
   ============================================================ */
let lastRecorded = null;

function viewChem(cid) {
  const c = window.CHEMICALS.find(x => String(x.cid) === String(cid));
  if (!c) return viewMissing('未找到该化学品');

  /* 记录历史，但同一条记录在本次停留期间只写一次，避免时间戳被反复刷新 */
  if (lastRecorded !== String(c.cid)) {
    lastRecorded = String(c.cid);
    window.Store.history.add(c);
  }
  const ctrl = c.control ? window.CONTROL_LABELS[c.control] : null;
  const inc = window.incompatFor ? window.incompatFor(c.name) : null;

  return `
  <div class="page-enter">
    <div class="masthead" style="padding-top:1.1rem">
      <h1>${esc(c.name)}</h1>
      <p>${esc(c.en)} · CAS ${esc(c.cas)}</p>
    </div>

    <div class="card mt-md">
      <div class="row row-between">
        <div class="card-title" style="font-size:.88rem">GHS 危险性分类</div>
        <span class="tag ${c.ghs.signal === 'Danger' ? 'tag-danger' : 'tag-warn'}">${c.ghs.signal === 'Danger' ? '危险 Danger' : '警告 Warning'}</span>
      </div>
      <div class="row mt-sm" style="flex-wrap:wrap;gap:.5rem">
        ${c.ghs.pictograms.map(p => {
          const m = window.GHS_META[p] || {};
          return `<figure style="margin:0;text-align:center">
            <img src="${m.url}" alt="${p}" width="52" height="52"
                 style="display:block;border:1px solid var(--border);border-radius:var(--radius-sm);background:#fff;padding:4px"
                 onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'tag tag-mono',textContent:'${p}'}))">
            <figcaption class="text-faint" style="font-size:.62rem;margin-top:.2rem">${m.name || p}</figcaption>
          </figure>`;
        }).join('')}
      </div>
      <div class="tags mt-sm">
        ${c.ghs.codes.map(h => `<span class="tag tag-mono">${esc(h)}</span>`).join('')}
      </div>
    </div>

    <div class="section-head">
      <h2>基本信息</h2>
      <span class="section-line"></span>
    </div>

    <div class="card">
      ${[
        ['CAS 号', c.cas],
        ['分子式', c.formula],
        ['分子量', c.mw + ' g/mol'],
        ['UN 编号', c.un],
        ['PubChem CID', c.cid],
        ['别名', (c.aliases || []).join('、') || '—'],
        ['外观', c.appearance]
      ].map(([k, v]) => `
        <div class="row row-between" style="padding:.42rem 0;border-bottom:1px solid var(--border)">
          <span class="text-faint" style="font-size:.72rem;font-family:var(--mono);letter-spacing:.04em">${k}</span>
          <span style="font-size:.84rem;color:var(--ink-mid);text-align:right;max-width:66%">${esc(v)}</span>
        </div>`).join('')}
      ${ctrl ? `
        <div class="row row-between" style="padding:.55rem 0 0">
          <span class="text-faint" style="font-size:.72rem;font-family:var(--mono)">管制属性</span>
          <span class="tag tag-${ctrl.tone}">${ctrl.text}</span>
        </div>` : ''}
    </div>

    ${inc && inc.total ? `
      <div class="section-head">
        <h2>禁配物</h2>
        <span class="count">${inc.total}</span>
        <span class="section-line"></span>
      </div>
      <div class="card">
        ${inc.list.map(x => `
          <div class="haz-row">
            <span class="tag tag-${x.level === 'ban' ? 'danger' : 'warn'}" style="flex-shrink:0">
              ${x.level === 'ban' ? '严禁同存' : '物理分隔'}
            </span>
            <span class="haz-val">
              <b style="font-family:var(--serif-cn);color:var(--ink)">${esc(x.name)}</b>　${esc(x.why)}
            </span>
          </div>`).join('')}
        ${inc.total > inc.list.length ? `<p class="result-note">共 ${inc.total} 组不相容，此处列出最需注意的 ${inc.list.length} 组。</p>` : ''}
      </div>
      <button class="btn btn-ghost btn-block mt-sm" data-route="#/incompat">打开配伍禁忌工具</button>
    ` : ''}

    <div class="row mt-md" style="gap:.5rem">
      <button class="btn btn-ghost" style="flex:1" data-route="#/ai">问 AI 怎么防护</button>
      <button class="btn btn-ghost" id="favBtn2" style="flex:1">
        ${window.Store.fav.has(c.cid) ? '取消收藏' : '收藏化合物'}
      </button>
    </div>
    <div class="notice">
      ${icon('info', 14)}
      <span>数据来自 PubChem 与《危险化学品目录（2015版）》，仅供学习参考，不作合规依据。</span>
    </div>
  </div>`;
}

/* ============================================================
   AI 会话
   ============================================================ */
let chat = { messages: [], busy: false };

const AI_EXAMPLES = [
  '甲醇和乙腈能放在同一个防爆柜吗？',
  '做硝化反应要配什么防护？',
  '丙酮洒在台面上怎么处理？'
];

function viewAI() {
  const model = window.Store.settings.model();
  const hasKey = !!window.Store.settings.apiKey();

  return `
  <div class="page-enter ai-page">
    <div class="ai-head">
      <div class="masthead" style="padding:1.1rem 1.15rem .4rem">
        <h1 style="font-size:1.35rem">问贝壳研助手</h1>
        <p>PPE · 配伍 · 应急</p>
      </div>
      <div class="model-picker">
        ${window.APP_CONFIG.models.map(m => `
          <button class="model-btn ${m.id === model ? 'active' : ''}" data-model="${m.id}">
            <span>${m.name}</span>
            <em>${m.tag}</em>
          </button>`).join('')}
      </div>
      ${hasKey ? '' : `<div class="notice" style="margin:.5rem 1.15rem 0">
        ${icon('alert', 14)}
        <span>尚未配置 API Key，对话不可用。<a href="#/apikey" style="color:var(--vermilion);text-decoration:underline">去设置</a></span>
      </div>`}
    </div>

    <div class="chat-body" id="chatBody">
      ${chat.messages.length ? '' : `
        <div class="chat-welcome">
          <div class="chat-avatar">${icon('spark', 20)}</div>
          <div class="card-title" style="font-size:1rem">我是贝壳研助手</div>
          <div class="card-sub" style="text-align:center;max-width:280px">
            个体防护、配伍禁忌、应急处置都可以问我。涉及中毒或灼伤，我会先给处置步骤，再建议就医。
          </div>
          <div class="chat-examples">
            ${AI_EXAMPLES.map(e => `<button class="chip" data-example="${esc(e)}">${esc(e)}</button>`).join('')}
          </div>
        </div>`}
    </div>

    <div class="composer">
      <textarea id="chatInput" rows="1" placeholder="描述你的问题…"></textarea>
      <button class="send-btn" id="sendBtn" ${chat.busy ? 'disabled' : ''}>${icon('send', 17)}</button>
    </div>
  </div>`;
}

function msgHtml(m, idx, isLast) {
  if (m.role === 'user') {
    return `<div class="msg msg-user"><div class="bubble bubble-user">${esc(m.content)}</div></div>`;
  }
  return `<div class="msg msg-ai">
    <div class="chat-avatar small">${icon('spark', 14)}</div>
    <div class="bubble bubble-ai" ${isLast ? 'id="lastAi"' : ''}>
      <div class="md" ${isLast ? 'id="lastAiContent"' : ''}>${mdToHtml(m.content)}</div>
      ${isLast && !chat.busy ? `
        <div class="msg-actions">
          <button class="mini-btn" data-save="${idx}">${icon('folder', 12)} 存为方案</button>
          <button class="mini-btn" data-copy="${idx}">复制</button>
        </div>` : ''}
    </div>
  </div>`;
}

function renderChat() {
  const body = document.getElementById('chatBody');
  if (!body) return;
  if (!chat.messages.length) return;
  body.innerHTML = chat.messages.map((m, i) => msgHtml(m, i, i === chat.messages.length - 1)).join('');
  body.scrollTop = body.scrollHeight;
}

async function sendMessage(text) {
  if (!text.trim() || chat.busy) return;

  const body = document.getElementById('chatBody');
  if (body && !chat.messages.length) body.innerHTML = '';

  chat.messages.push({ role: 'user', content: text.trim() });
  chat.messages.push({ role: 'assistant', content: '' });
  chat.busy = true;

  renderChat();
  updateComposer();

  const last = chat.messages[chat.messages.length - 1];
  const el = () => document.getElementById('lastAiContent');

  await window.AI.chat(
    chat.messages.slice(0, -1).map(m => ({ role: m.role, content: m.content })),
    {
      onThinking: () => {
        const node = el();
        if (node && !last.content) {
          node.classList.add('streaming');
          node.innerHTML = '<span class="thinking">思考中…</span>';
        }
      },
      onDelta: (delta, full) => {
        last.content = full;
        const node = el();
        if (node) {
          node.classList.add('streaming');
          node.textContent = full;
          const b = document.getElementById('chatBody');
          if (b) b.scrollTop = b.scrollHeight;
        }
      },
      onDone: (full) => {
        last.content = full;
        chat.busy = false;
        window.Store.chat.save(chat.messages);
        renderChat();
        updateComposer();
      },
      onError: (err) => {
        last.content = `**请求失败**：${err}`;
        chat.busy = false;
        renderChat();
        updateComposer();
      }
    }
  );
}

function updateComposer() {
  const btn = document.getElementById('sendBtn');
  if (!btn) return;
  btn.disabled = chat.busy;
  btn.innerHTML = chat.busy ? icon('stop', 15) : icon('send', 17);
}

function bindAI() {
  renderChat();
  updateComposer();

  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');

  if (input) {
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 120) + 'px';
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(input.value);
        input.value = '';
        input.style.height = 'auto';
      }
    });
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      if (chat.busy) { window.AI.abort(); return; }
      sendMessage(input ? input.value : '');
      if (input) { input.value = ''; input.style.height = 'auto'; }
    });
  }

  document.querySelectorAll('.model-btn').forEach(b => {
    b.addEventListener('click', () => {
      window.Store.settings.set({ model: b.dataset.model });
      document.querySelectorAll('.model-btn').forEach(x => x.classList.toggle('active', x === b));
    });
  });

  document.querySelectorAll('[data-example]').forEach(b => {
    b.addEventListener('click', () => {
      const body = document.getElementById('chatBody');
      if (body) body.innerHTML = '';
      sendMessage(b.dataset.example);
    });
  });

  document.querySelectorAll('[data-save]').forEach(b => {
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.save);
      const m = chat.messages[idx];
      if (!m) return;
      const first = m.content.split('\n').find(l => l.trim()) || 'AI 方案';
      const title = prompt('方案名称', first.replace(/^[#*\s-]+/, '').slice(0, 30));
      if (title === null) return;
      window.Store.plans.add({ title, content: m.content, source: 'ai' });
      b.textContent = '已保存';
      b.disabled = true;
    });
  });

  document.querySelectorAll('[data-copy]').forEach(b => {
    b.addEventListener('click', () => {
      const m = chat.messages[Number(b.dataset.copy)];
      if (m) navigator.clipboard.writeText(m.content).then(() => { b.textContent = '已复制'; });
    });
  });

  /* 从工具页带过来的问题：新开一轮对话 */
  let pending = null;
  try { pending = sessionStorage.getItem('bky_pending'); } catch (e) {}
  if (pending) {
    try { sessionStorage.removeItem('bky_pending'); } catch (e) {}
    chat.messages = [];
    const body = document.getElementById('chatBody');
    if (body) body.innerHTML = '';
    sendMessage(pending);
  }
}

/* ============================================================
   我的
   ============================================================ */
function viewMine() {
  const h = window.Store.history.count();
  const f = window.Store.fav.count();
  const p = window.Store.plans.count();
  const hasKey = !!window.Store.settings.apiKey();

  return `
  <div class="page-enter">
    <div class="masthead">
      <h1>我的</h1>
      <p>${esc(window.APP_CONFIG.brand || '贝壳研助手')} · Local Build</p>
    </div>

    <div class="card" style="background:var(--bg-raise)">
      <div class="row">
        <div style="width:44px;height:44px;border-radius:50%;border:1px solid var(--border-mid);display:grid;place-items:center;color:var(--ink-muted)">
          ${icon('user', 22)}
        </div>
        <div>
          <div class="card-title" style="font-size:.95rem">本地模式</div>
          <div class="card-sub" style="margin-top:.1rem">数据保存在本机浏览器</div>
        </div>
      </div>
    </div>

    <div class="quick-grid">
      <button class="quick" data-route="#/history">
        <span class="quick-num">${h}</span>
        <span class="quick-label">${icon('clock', 13)} 历史查询</span>
      </button>
      <button class="quick" data-route="#/favorites">
        <span class="quick-num">${f}</span>
        <span class="quick-label">${icon('star', 13)} 化合物收藏</span>
      </button>
      <button class="quick" data-route="#/plans">
        <span class="quick-num">${p}</span>
        <span class="quick-label">${icon('folder', 13)} 方案保存</span>
      </button>
    </div>

    <div class="section-head">
      <h2>设置</h2>
      <span class="section-line"></span>
    </div>

    <div class="card" style="padding:.35rem .9rem">
      ${[
        { icon: 'spark', title: 'API 设置', desc: hasKey ? '已配置，可更换模型与密钥' : '未配置，AI 功能不可用', route: '#/apikey' },
        { icon: 'db', title: '数据来源', desc: 'PubChem · 危化品目录 · 公安部名录' },
        { icon: 'book', title: '使用说明', desc: '仅供学习，不作合规依据' },
        { icon: 'trash', title: '清空本地数据', desc: '历史、收藏、方案、会话', action: 'clear' },
        { icon: 'info', title: '关于贝壳研助手', desc: 'v0.3 · 本地演示版' }
      ].map((r, i, arr) => `
        <div class="row row-between set-row" style="padding:.72rem 0;${i < arr.length - 1 ? 'border-bottom:1px solid var(--border)' : ''}"
             ${r.route ? `data-route="${r.route}"` : ''} ${r.action ? `data-action="${r.action}"` : ''}>
          <div class="row" style="gap:.6rem">
            <span style="color:${r.action === 'clear' ? 'var(--vermilion)' : 'var(--ink-muted)'};display:grid;place-items:center">${icon(r.icon, 17)}</span>
            <div>
              <div style="font-size:.86rem;color:${r.action === 'clear' ? 'var(--vermilion)' : 'var(--ink)'};font-family:var(--serif-cn)">${r.title}</div>
              <div class="text-faint" style="font-size:.68rem;margin-top:.05rem">${r.desc}</div>
            </div>
          </div>
          <span style="color:var(--ink-faint)">${icon('next', 15)}</span>
        </div>`).join('')}
    </div>

    <p class="text-faint" style="font-size:.68rem;text-align:center;margin-top:2rem;font-family:var(--mono);letter-spacing:.08em">
      ${esc(window.APP_CONFIG.brandEn || 'BEIKE LAB ASSISTANT')} · v0.3
    </p>
  </div>`;
}

/* ============================================================
   API 设置
   ============================================================ */
function viewApiKey() {
  const key = window.Store.settings.apiKey();
  const masked = key ? key.slice(0, 6) + '••••••••' + key.slice(-4) : '';

  return `
  <div class="page-enter">
    <div class="masthead" style="padding-top:1.1rem">
      <h1>API 设置</h1>
      <p>DeepSeek · 密钥只存在本机浏览器</p>
    </div>

    <div class="card mt-md">
      ${key ? `<div class="row row-between" style="padding-bottom:.5rem;border-bottom:1px solid var(--border)">
        <span class="text-faint" style="font-size:.72rem;font-family:var(--mono)">当前密钥</span>
        <span class="mono" style="font-size:.76rem;color:var(--ink-mid)">${esc(masked)}</span>
      </div>` : ''}
      <label class="field" style="margin-top:.7rem">
        <span class="field-label">API Key</span>
        <input class="input" id="apiKeyInput" type="password" autocomplete="off" spellcheck="false"
               placeholder="sk-..." value="">
        <span class="field-hint">保存后写入 localStorage，不会上传到任何服务器；换电脑需重新填。</span>
      </label>
      <div class="row mt-sm" style="gap:.5rem">
        <button class="btn btn-primary" style="flex:1" id="apiKeySave">保存</button>
        ${key ? `<button class="btn btn-ghost" id="apiKeyClear">清除</button>` : ''}
      </div>
    </div>

    <div class="section-head"><h2>可选模型</h2><span class="section-line"></span></div>
    <div class="card">
      ${window.APP_CONFIG.models.map(m => `
        <div class="kv-row">
          <span class="kv-k" style="font-family:var(--serif-cn);font-size:.8rem;white-space:nowrap">${esc(m.name)}</span>
          <span class="kv-v" style="text-align:right">${esc(m.id)} · ${esc(m.desc)} · 上下文 ${esc(m.ctx)}</span>
        </div>`).join('')}
    </div>

    <div class="notice">
      ${icon('info', 14)}
      <span>公开部署时不要把密钥写进代码。正式上线应改为后端代理转发，前端只调自己的接口。</span>
    </div>
  </div>`;
}

function bindApiKey() {
  const input = document.getElementById('apiKeyInput');
  const save = document.getElementById('apiKeySave');
  const clear = document.getElementById('apiKeyClear');

  if (save) save.addEventListener('click', () => {
    const v = (input && input.value || '').trim();
    if (!v) { alert('请先填入 API Key'); return; }
    if (!/^sk-/.test(v)) { alert('DeepSeek 的 Key 通常以 sk- 开头，请确认是否填错'); return; }
    window.Store.settings.setApiKey(v);
    alert('已保存到本机');
    location.hash = '#/mine';
  });

  if (clear) clear.addEventListener('click', () => {
    if (!confirm('清除本机保存的 API Key？清除后 AI 功能不可用。')) return;
    window.Store.settings.setApiKey('');
    location.hash = '#/mine';
  });
}

/* ============================================================
   列表类子页面
   ============================================================ */
function viewHistory() {
  const list = window.Store.history.list();
  const page = listPage('历史查询', '共 ' + list.length + ' 条', list, '还没有查询记录', '搜索或点击化合物后会自动记录', '#/home', '去查询',
    item => `
      <div class="item" data-route="#/chem/${item.cid}">
        <div class="item-head">
          <span class="item-name">${esc(item.name)}</span>
          <span class="item-en">${esc(item.en)}</span>
        </div>
        <div class="item-meta">
          <span>CAS <b>${esc(item.cas)}</b></span>
          <span>${esc(item.formula)}</span>
          <span style="margin-left:auto">${timeAgo(item.ts)}</span>
        </div>
      </div>`);
  return page + (list.length ? `<button class="btn btn-ghost btn-block mt-sm" id="clearHistory">清空历史</button>` : '');
}

function viewFavorites() {
  const list = window.Store.fav.list();
  return listPage('化合物收藏', '共 ' + list.length + ' 条', list, '还没有收藏', '在化学品详情页点「收藏化合物」', '#/home', '去查看',
    item => `
      <div class="item" data-route="#/chem/${item.cid}">
        <div class="item-head">
          <span class="item-name">${esc(item.name)}</span>
          <span class="item-en">${esc(item.en)}</span>
        </div>
        <div class="item-meta">
          <span>CAS <b>${esc(item.cas)}</b></span>
          <span>${esc(item.formula)}</span>
          <span style="margin-left:auto">${timeAgo(item.ts)}</span>
        </div>
      </div>`);
}

function viewPlans() {
  const list = window.Store.plans.list();
  if (!list.length) {
    return listPage('方案保存', '共 0 条', [], '还没有保存的方案', '在 AI 对话里把有用的回答「存为方案」', '#/ai', '去对话', () => '');
  }
  return `
  <div class="page-enter">
    <div class="masthead" style="padding-top:1.1rem">
      <h1>方案保存</h1>
      <p>共 ${list.length} 条</p>
    </div>
    <div class="list mt-md">
      ${list.map(p => `
        <div class="card card-hover" data-route="#/plan/${p.id}">
          <div class="row row-between">
            <div class="card-title" style="font-size:.92rem">${esc(p.title)}</div>
            <span class="text-faint" style="font-size:.66rem;font-family:var(--mono)">${timeAgo(p.ts)}</span>
          </div>
          <div class="card-sub plan-preview">${esc(p.content.slice(0, 120))}${p.content.length > 120 ? '…' : ''}</div>
        </div>`).join('')}
    </div>
  </div>`;
}

function viewPlanDetail(id) {
  const p = window.Store.plans.get(id);
  if (!p) return viewMissing('方案不存在或已被删除');

  return `
  <div class="page-enter">
    <div class="masthead" style="padding-top:1.1rem">
      <h1>${esc(p.title)}</h1>
      <p>${timeAgo(p.ts)} · ${p.source === 'risk' ? '风险分析报告' : 'AI 回答'}</p>
    </div>

    <div class="card mt-md">
      <div class="md">${mdToHtml(p.content)}</div>
    </div>

    <div class="row mt-md" style="gap:.5rem">
      <button class="btn btn-ghost" style="flex:1" id="planCopy">复制全文</button>
      <button class="btn btn-ghost" style="flex:1;color:var(--vermilion);border-color:var(--vermilion-soft)" id="planDel">删除</button>
    </div>
  </div>`;
}

function bindPlanDetail(id) {
  const copy = document.getElementById('planCopy');
  const del = document.getElementById('planDel');
  const p = window.Store.plans.get(id);

  if (copy && p) copy.addEventListener('click', () => {
    navigator.clipboard.writeText(p.content)
      .then(() => { copy.textContent = '已复制'; })
      .catch(() => { alert('复制失败，请手动选择文本'); });
  });

  if (del) del.addEventListener('click', () => {
    if (!confirm('删除这条方案？删除后不可恢复。')) return;
    window.Store.plans.remove(id);
    location.hash = '#/plans';
  });
}

function listPage(title, sub, list, emptyTitle, emptyDesc, btnRoute, btnText, renderItem) {
  return `
  <div class="page-enter">
    <div class="masthead" style="padding-top:1.1rem">
      <h1>${title}</h1>
      <p>${sub}</p>
    </div>
    ${list.length ? `<div class="list mt-md">${list.map(renderItem).join('')}</div>` : `
      <div class="empty mt-md">
        ${icon('flask', 30)}
        <div class="empty-title">${emptyTitle}</div>
        <div class="empty-desc">${emptyDesc}</div>
      </div>
      <button class="btn btn-ghost btn-block mt-md" data-route="${btnRoute}">${btnText}</button>`}
  </div>`;
}

/* ============================================================
   占位 / 错误
   ============================================================ */
function viewPlaceholder(title, desc) {
  return `
  <div class="page-enter">
    <div class="masthead" style="padding-top:1.1rem">
      <h1>${esc(title)}</h1>
      <p>Coming Next</p>
    </div>
    <div class="empty mt-md">
      ${icon('flask', 30)}
      <div class="empty-title">${esc(title)}</div>
      <div class="empty-desc">${esc(desc)}</div>
    </div>
    <button class="btn btn-ghost btn-block mt-md" data-route="#/home">返回首页</button>
  </div>`;
}

function viewMissing(msg) {
  return `
  <div class="page-enter">
    <div class="empty mt-lg">
      ${icon('alert', 30)}
      <div class="empty-title">${esc(msg)}</div>
      <div class="empty-desc">试试搜索「乙醇」或 CAS 号 64-17-5</div>
    </div>
  </div>`;
}

/* ============================================================
   路由
   ============================================================ */
const PAGES = {
  '#/home': { title: null, view: viewHome },
  '#/ai': { title: null, view: viewAI },
  '#/mine': { title: null, view: viewMine },
  '#/history': { title: '', view: viewHistory },
  '#/favorites': { title: '', view: viewFavorites },
  '#/plans': { title: '', view: viewPlans },
  '#/apikey': { title: '', view: viewApiKey }
};

function render() {
  const hash = location.hash || '#/home';
  const app = document.getElementById('app');

  let page, title = null, isChem = false, chem = null;

  if (hash.startsWith('#/chem/')) {
    const cid = hash.split('/')[2];
    chem = window.CHEMICALS.find(x => String(x.cid) === String(cid));
    if (!chem) {
      /* 本地无此记录：通常是在线检索写入的历史或收藏，转到在线详情，避免死链 */
      location.replace('#/online/' + encodeURIComponent(cid));
      return;
    }
    page = { view: () => viewChem(cid) };
    title = '化学品详情';
    isChem = true;
  } else if (hash.startsWith('#/online/')) {
    const cid = hash.split('/')[2];
    page = { view: () => '<div id="onlineWrap" class="page-enter"></div>' };
    title = '在线记录';
  } else if (hash.startsWith('#/plan/')) {
    const id = hash.split('/')[2];
    page = { view: () => viewPlanDetail(id) };
    title = '';
  } else if (/^#\/(incompat|risk|waste|gas|prep|control)(\/|$)/.test(hash)) {
    page = { view: () => window.TOOLS_ROUTE(hash) };
    title = '';
  } else {
    page = PAGES[hash] || { view: () => viewMissing('页面不存在') };
    title = page.title;
  }

  const favOn = chem ? window.Store.fav.has(chem.cid) : false;

  app.innerHTML = `
    ${title !== null ? `<header class="topbar">
      <button class="topbar-back" onclick="if(history.length>1)history.back();else location.hash='#/home'">${icon('back', 17)}</button>
      <div class="topbar-title">${esc(title || '')}</div>
      ${isChem ? `<button class="topbar-back" id="favBtn" title="收藏">${icon(favOn ? 'starFill' : 'star', 16)}</button>` : '<span style="width:30px"></span>'}
    </header>` : ''}
    <main class="view ${hash === '#/ai' ? 'view-flush' : ''}" id="view">${page.view()}</main>
  `;

  const tabKey = hash === '#/mine' || ['#/history', '#/favorites', '#/plans', '#/apikey'].includes(hash) || hash.startsWith('#/plan/') ? 'mine'
    : hash === '#/ai' ? 'ai' : 'home';
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tabKey);
  });

  bind();
  if (hash === '#/ai') bindAI();
  if (hash === '#/apikey') bindApiKey();
  if (hash.startsWith('#/plan/')) bindPlanDetail(hash.split('/')[2]);
  if (window.bindToolPage) window.bindToolPage(hash);
  if (hash.startsWith('#/online/')) window.PubChem.render(hash.split('/')[2]);

  /* 固定底部操作条移出页面容器：
     .page-enter 的入场动画会创建包含块，导致 position:fixed 相对页面而非视口 */
  document.querySelectorAll('body > .tool-foot').forEach(el => el.remove());
  document.querySelectorAll('#view .tool-foot').forEach(el => document.body.appendChild(el));

  window.scrollTo(0, 0);
}

/* ============================================================
   事件
   ============================================================ */
function bind() {
  document.querySelectorAll('[data-route]').forEach(el => {
    el.addEventListener('click', () => { location.hash = el.dataset.route; });
  });

  document.querySelectorAll('.chip[data-q]').forEach(el => {
    el.addEventListener('click', () => {
      const input = document.getElementById('q');
      if (input) { input.value = el.dataset.q; doSearch(el.dataset.q); }
    });
  });

  const btn = document.getElementById('searchBtn');
  const input = document.getElementById('q');
  if (btn && input) {
    btn.addEventListener('click', () => doSearch(input.value));
    input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(input.value); });
  }

  const scan = document.getElementById('scanBtn');
  if (scan) scan.addEventListener('click', () => alert('扫码需要真机相机权限，Web 版暂不实现。'));

  /* 清空历史 */
  const clearH = document.getElementById('clearHistory');
  if (clearH) clearH.addEventListener('click', () => {
    if (!confirm('清空全部历史查询记录？')) return;
    window.Store.history.clear();
    render();
  });

  /* 我的 → 清空本地数据 */
  document.querySelectorAll('[data-action="clear"]').forEach(el => {
    el.addEventListener('click', () => {
      if (!confirm('清空历史查询、化合物收藏、方案保存与本地会话？\nAPI Key 与设置不会被清除。')) return;
      window.Store.history.clear();
      window.Store.fav.clear();
      window.Store.plans.list().forEach(p => window.Store.plans.remove(p.id));
      window.Store.chat.clear();
      chat.messages = [];
      render();
    });
  });

  // 详情页收藏
  const hash = location.hash || '#/home';
  if (hash.startsWith('#/chem/')) {
    const cid = hash.split('/')[2];
    const c = window.CHEMICALS.find(x => String(x.cid) === String(cid));
    const toggle = () => {
      if (!c) return;
      const on = window.Store.fav.toggle(c);
      const b1 = document.getElementById('favBtn');
      const b2 = document.getElementById('favBtn2');
      if (b1) b1.innerHTML = icon(on ? 'starFill' : 'star', 16);
      if (b2) b2.textContent = on ? '取消收藏' : '收藏化合物';
    };
    const b1 = document.getElementById('favBtn');
    const b2 = document.getElementById('favBtn2');
    if (b1) b1.addEventListener('click', toggle);
    if (b2) b2.addEventListener('click', toggle);
  }
}

async function doSearch(q) {
  if (!q || !q.trim()) return;

  const local = findChem(q);
  if (local) { location.hash = `#/chem/${local.cid}`; return; }

  const btn = document.getElementById('searchBtn');
  const label = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = '检索中'; }

  try {
    const cid = await window.PubChem.find(q);
    if (cid) {
      location.hash = `#/online/${cid}`;
      return;
    }
    alert(`未检索到「${q.trim()}」。\n\n· 本地库与 PubChem 均无匹配\n· 在线库不支持中文名，请改用英文名、CAS 号或分子式\n· 例：acetonitrile / 75-05-8 / C2H3N`);
  } catch (e) {
    alert('在线检索失败：' + (e.message || '网络错误') + '\n本地库仍可正常使用。');
  } finally {
    if (btn && document.contains(btn)) { btn.disabled = false; btn.textContent = label; }
  }
}

/* ============================================================
   启动
   ============================================================ */
window.addEventListener('hashchange', () => {
  /* 离开会话页时中断流式请求，避免后台继续消耗 token 或状态卡死 */
  if (location.hash !== '#/ai' && chat.busy) {
    window.AI.abort();
    chat.busy = false;
  }
  if (location.hash !== '#/ai') chat.messages = window.Store.chat.load();
  render();
});

window.addEventListener('DOMContentLoaded', () => {
  chat.messages = window.Store.chat.load();
  render();
});

if (document.readyState !== 'loading') {
  chat.messages = window.Store.chat.load();
  render();
}
