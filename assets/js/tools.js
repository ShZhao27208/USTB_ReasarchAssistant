/* ============================================================
   贝壳研助手 · 工具页（一）
   禁忌查询 / 实验风险分析 / 危废禁忌
   结构对齐参考产品的信息架构：列表页 → 新建 → 结果
   ============================================================ */

(function () {

  const $ = id => document.getElementById(id);

  const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const num = (v, d = 2) => {
    if (v === null || v === undefined || isNaN(v)) return '—';
    const n = Number(v);
    if (n !== 0 && Math.abs(n) < 0.001) return n.toExponential(2);
    let s = n.toFixed(d);
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s;
  };

  const sig = (v, n = 3) => {
    if (!isFinite(v) || v === 0) return '0';
    const d = Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(v))));
    return Number(v.toFixed(d)).toString();
  };

  const masthead = (title, sub) =>
    `<div class="masthead" style="padding-top:1.1rem"><h1>${E(title)}</h1><p>${E(sub)}</p></div>`;

  const seg = (items, active, attr) =>
    `<div class="seg">${items.map(i =>
      `<button class="seg-btn ${i.key === active ? 'active' : ''}" data-${attr}="${i.key}">${E(i.name)}</button>`
    ).join('')}</div>`;

  const field = (label, control, hint) =>
    `<label class="field"><span class="field-label">${label}</span>${control}${hint ? `<span class="field-hint">${hint}</span>` : ''}</label>`;

  const secHead = (title, count, right) =>
    `<div class="section-head"><h2>${E(title)}</h2>${count !== undefined ? `<span class="count">${count}</span>` : ''}${right ? `<span class="line-tag">${E(right)}</span>` : ''}<span class="section-line"></span></div>`;

  const read = (k, f) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch (e) { return f; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const timeAgo = ts => {
    const d = Math.floor((Date.now() - ts) / 1000);
    if (d < 60) return '刚刚';
    if (d < 3600) return Math.floor(d / 60) + ' 分钟前';
    if (d < 86400) return Math.floor(d / 3600) + ' 小时前';
    if (d < 2592000) return Math.floor(d / 86400) + ' 天前';
    return new Date(ts).toLocaleDateString('zh-CN');
  };

  const askAI = prompt => {
    try { sessionStorage.setItem('bky_pending', prompt); } catch (e) {}
    location.hash = '#/ai';
  };

  const go = h => { location.hash = h; };

  const emptyBlock = (title, desc, btnText, route) => `
    <div class="dash-empty">
      <div class="dash-empty-title">${E(title)}</div>
      ${desc ? `<div class="dash-empty-desc">${E(desc)}</div>` : ''}
      ${btnText ? `<button class="btn btn-outline mt-sm" data-route="${route}">+ ${E(btnText)}</button>` : ''}
    </div>`;

  /* ============================================================
     一、禁忌查询
     ============================================================ */

  const INC_SAVED = 'bky_inc_saved';
  const INC_RECENT = 'bky_inc_recent';

  let incPick = [];        /* 当前组合中的物质名 */
  let incPickOpen = false; /* 选择面板是否展开 */

  function incLevelMeta(level) {
    return window.INCOMPAT_LEVELS[level] || window.INCOMPAT_LEVELS.none;
  }

  /* 两两判定，返回最严重等级与全部命中 */
  function evalCombo(names) {
    const list = window.INCOMPAT_CHEMS;
    const picked = names.map(n => list.find(x => x.name === n)).filter(Boolean);
    const pairs = [];
    for (let i = 0; i < picked.length; i++) {
      for (let j = i + 1; j < picked.length; j++) {
        const r = evalPair(picked[i], picked[j]);
        pairs.push({ a: picked[i], b: picked[j], r });
      }
    }
    const order = { ban: 0, high: 1, caution: 2, none: 3 };
    const hit = pairs.filter(p => p.r.level !== 'none').sort((x, y) => order[x.r.level] - order[y.r.level]);
    const worst = hit.length ? hit[0].r.level : 'none';
    return { picked, pairs, hit, worst, missing: names.filter(n => !list.find(x => x.name === n)) };
  }

  function evalPair(a, b) {
    const named = window.INCOMPAT_PAIRS.find(p =>
      (p.x === a.name && p.y === b.name) || (p.x === b.name && p.y === a.name));
    if (named) return named;

    const hits = [];
    for (const r of window.INCOMPAT_RULES) {
      if ((a.tags.includes(r.a) && b.tags.includes(r.b)) ||
          (a.tags.includes(r.b) && b.tags.includes(r.a))) hits.push(r);
    }
    if (!hits.length) {
      return {
        level: 'none',
        why: '两者未命中已知配伍禁忌规则。',
        how: '仍需按 GB 15603 与本单位化学品清单复核；浓度、温度、混合比例改变时行为可能不同。'
      };
    }
    const order = { ban: 0, high: 1, caution: 2 };
    hits.sort((x, y) => order[x.level] - order[y.level]);
    return hits[0];
  }

  /* ---------- 列表页 ---------- */
  function viewIncompat() {
    const saved = read(INC_SAVED, []);
    const recent = read(INC_RECENT, []);

    return `
    <div class="page-enter">
      ${masthead('禁忌查询', '组合查询 · 储存规范')}

      <div class="card lead-card">
        <div class="card-title" style="font-size:1.05rem">组合查询</div>
        <p class="card-sub" style="margin-top:.35rem">
          选中两种以上试剂，逐对判定能否同柜存放，并给出 GB 15603 依据。
        </p>
        <button class="btn btn-primary btn-block mt-md" data-route="#/incompat/new">+ 新建组合查询</button>
      </div>

      ${secHead('已保存查询', saved.length)}
      ${saved.length ? `<div class="list">
        ${saved.map(s => `
          <div class="item item-click" data-incload="${s.id}">
            <div class="item-head">
              <span class="item-name">${E(s.names.join(' × '))}</span>
              <span class="tag tag-${incLevelMeta(s.level).tone}">${incLevelMeta(s.level).text}</span>
            </div>
            <div class="item-meta"><span>${s.names.length} 种物质</span><span style="margin-left:auto">${timeAgo(s.ts)}</span></div>
          </div>`).join('')}
      </div>` : `<div class="card flat-empty"><span>暂无保存的查询</span></div>`}

      ${secHead('最近查询', recent.length)}
      ${recent.length ? `<div class="list">
        ${recent.slice(0, 8).map(r => `
          <div class="item item-click" data-increcent="${E(r.names.join('|'))}">
            <div class="item-head">
              <span class="item-name">${E(r.names.join(' × '))}</span>
              <span class="tag tag-${incLevelMeta(r.level).tone}">${incLevelMeta(r.level).text}</span>
            </div>
            <div class="item-meta"><span style="margin-left:auto">${timeAgo(r.ts)}</span></div>
          </div>`).join('')}
      </div>` : `<div class="card flat-empty"><span>暂无最近查询</span></div>`}

      <div class="notice">
        <span>规则覆盖 ${window.INCOMPAT_CHEMS.length} 种常用试剂、${window.INCOMPAT_RULES.length} 条类别规则、${window.INCOMPAT_PAIRS.length} 组指名禁忌。未命中不代表可混放。</span>
      </div>
    </div>`;
  }

  /* ---------- 新建页 ---------- */
  function viewIncompatNew() {
    const pool = window.INCOMPAT_CHEMS;
    const res = incPick.length >= 2 ? evalCombo(incPick) : null;

    const picker = incPickOpen ? `
      <div class="pick-panel" id="incPanel">
        <div class="search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="15" height="15"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input id="incSearch" type="search" placeholder="搜索名称 / 关键字…" autocomplete="off">
        </div>
        <div class="pick-list" id="incList">
          ${pool.map(c => `
            <button class="pick-item ${incPick.includes(c.name) ? 'active' : ''}" data-incadd="${E(c.name)}">
              <span class="pick-name">${E(c.name)}</span>
              <span class="pick-meta">${c.tags.slice(0, 2).join(' · ')}</span>
            </button>`).join('')}
        </div>
      </div>` : '';

    return `
    <div class="page-enter">
      ${masthead('新建查询', '添加两种以上化学品')}

      ${incPick.length === 0 ? `
        <div class="hero-empty">
          <div class="hero-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" width="30" height="30">
              <path d="M9 3h6M10 3v6l-5.2 9A2 2 0 0 0 6.6 21h10.8a2 2 0 0 0 1.8-3L14 9V3"/>
              <path d="M7.5 15h9"/>
            </svg>
          </div>
          <div class="hero-title">开始组合查询</div>
          <div class="hero-desc">添加两种或以上化学品，分析储存规范与官能团机理禁忌</div>
          <button class="btn btn-outline mt-md" id="incAddBtn">${incPickOpen ? '收起面板' : '+ 添加化学品'}</button>
        </div>` : `
        <div class="card">
          <div class="row row-between">
            <span class="field-label" style="margin:0">已添加 <em class="field-count">${incPick.length}</em></span>
            <button class="mini-btn" id="incAddBtn">${incPickOpen ? '收起面板' : '+ 添加化学品'}</button>
          </div>
          <div class="pick-box mt-sm">
            ${incPick.map(n => `
              <button class="chip active chip-removable" data-incdel="${E(n)}">${E(n)} <em>×</em></button>`).join('')}
          </div>
        </div>

        ${picker}

        ${incPick.length >= 2 ? `
          <button class="btn btn-primary btn-block mt-md" id="incRun">开始判断</button>
        ` : `<p class="text-faint" style="font-size:.74rem;text-align:center;margin-top:1rem">再添加 ${2 - incPick.length} 种物质即可判断</p>`}

        ${res ? renderComboResult(res) : ''}
      `}

      ${incPick.length === 0 ? picker : ''}
    </div>`;
  }

  function renderComboResult(res) {
    const meta = incLevelMeta(res.worst);
    const stores = res.picked.map(p =>
      `<div class="kv-row"><span class="kv-k">${E(p.name)}</span><span class="kv-v">${E(p.store)}</span></div>`).join('');

    return `
      <div class="verdict verdict-${res.worst} mt-md">
        <div class="verdict-top">
          <span class="verdict-badge">${meta.text}</span>
          <span class="verdict-pair">${res.picked.length} 种物质 · ${res.hit.length} 处冲突</span>
        </div>
        <p class="verdict-why">${res.worst === 'none'
          ? '所选物质之间未命中已知禁忌规则，但仍须按 GB 15603 与本单位清单复核。'
          : `共识别 ${res.hit.length} 组不相容组合，最高等级为「${meta.text}」。`}</p>
      </div>

      ${res.hit.length ? `
        ${secHead('禁忌组合', res.hit.length)}
        ${res.hit.map(h => {
          const m = incLevelMeta(h.r.level);
          return `<div class="conflict conflict-${h.r.level}">
            <div class="conflict-top">
              <span class="tag tag-${m.tone}">${m.text}</span>
              <span class="conflict-pair">${E(h.a.name)} <em>×</em> ${E(h.b.name)}</span>
            </div>
            <p class="conflict-why">${E(h.r.why)}</p>
            <div class="conflict-how">${E(h.r.how)}</div>
          </div>`;
        }).join('')}` : ''}

      ${res.missing.length ? `<div class="notice" style="margin-top:.8rem">
        <span>${E(res.missing.join('、'))} 不在本地规则库中，未参与判定。</span>
      </div>` : ''}

      ${secHead('存放建议', res.picked.length)}
      <div class="card"><div class="kv">${stores}</div></div>

      <div class="row mt-md" style="gap:.5rem">
        <button class="btn btn-ghost" style="flex:1" id="incSave">保存此查询</button>
        <button class="btn btn-primary" style="flex:1" id="incAsk">问 AI 怎么存</button>
      </div>`;
  }

  function bindIncompat() {
    document.querySelectorAll('[data-incload]').forEach(el => {
      el.addEventListener('click', () => {
        const s = read(INC_SAVED, []).find(x => x.id === el.dataset.incload);
        if (!s) return;
        incPick = s.names.slice();
        incPickOpen = false;
        go('#/incompat/new');
      });
    });
    document.querySelectorAll('[data-increcent]').forEach(el => {
      el.addEventListener('click', () => {
        incPick = el.dataset.increcent.split('|').filter(Boolean);
        incPickOpen = false;
        go('#/incompat/new');
      });
    });
  }

  function bindIncompatNew() {
    const addBtn = $('incAddBtn');
    if (addBtn) addBtn.addEventListener('click', () => {
      incPickOpen = !incPickOpen;
      rerenderTool();
    });

    const search = $('incSearch');
    if (search) {
      search.addEventListener('input', () => {
        const q = search.value.trim().toLowerCase();
        document.querySelectorAll('#incList [data-incadd]').forEach(b => {
          const n = b.dataset.incadd.toLowerCase();
          const c = window.INCOMPAT_CHEMS.find(x => x.name === b.dataset.incadd);
          const tags = c ? c.tags.join(' ').toLowerCase() : '';
          b.style.display = (!q || n.includes(q) || tags.includes(q)) ? '' : 'none';
        });
      });
    }

    document.querySelectorAll('[data-incadd]').forEach(b => {
      b.addEventListener('click', () => {
        const n = b.dataset.incadd;
        if (incPick.includes(n)) return;
        incPick.push(n);
        incPickOpen = true;   /* 连续添加时不收起面板 */
        rerenderTool();
      });
    });

    document.querySelectorAll('[data-incdel]').forEach(b => {
      b.addEventListener('click', () => {
        incPick = incPick.filter(x => x !== b.dataset.incdel);
        rerenderTool();
      });
    });

    const run = $('incRun');
    if (run) run.addEventListener('click', () => {
      const res = evalCombo(incPick);
      const recent = read(INC_RECENT, []).filter(x => x.names.join('|') !== incPick.join('|'));
      recent.unshift({ names: incPick.slice(), level: res.worst, ts: Date.now() });
      write(INC_RECENT, recent.slice(0, 20));
    });

    const save = $('incSave');
    if (save) save.addEventListener('click', () => {
      const res = evalCombo(incPick);
      const saved = read(INC_SAVED, []);
      saved.unshift({ id: uid(), names: incPick.slice(), level: res.worst, ts: Date.now() });
      write(INC_SAVED, saved.slice(0, 50));
      save.textContent = '已保存';
      save.disabled = true;
    });

    const ask = $('incAsk');
    if (ask) ask.addEventListener('click', () => {
      const res = evalCombo(incPick);
      const lines = res.hit.map(h => `${h.a.name} 与 ${h.b.name}：${h.r.why} 处置：${h.r.how}`).join('\n');
      askAI(`我的实验室要同时存放 ${incPick.join('、')}。已知规则判定如下：\n${lines || '未命中已知禁忌'}\n` +
        `请给出：1) 是否可分同一储存柜，理由；2) 具体分隔与容器要求；3) 最容易被忽略的一个风险点；4) 依据的标准条款。`);
    });
  }

  /* ============================================================
     二、实验风险分析
     ============================================================ */

  const RK_PROJ = 'bky_risk_projects';
  const RK_STEP = 'bky_risk_steps';

  const OPS = [
    { key: 'heat', name: '加热 / 回流', w: 2 },
    { key: 'distill', name: '蒸馏', w: 2 },
    { key: 'extract', name: '萃取分液', w: 1 },
    { key: 'filter', name: '抽滤', w: 1 },
    { key: 'grind', name: '研磨 / 粉碎', w: 2 },
    { key: 'sonic', name: '超声', w: 1 },
    { key: 'pressure', name: '加压 / 高压', w: 2 },
    { key: 'vacuum', name: '抽真空', w: 1 },
    { key: 'cold', name: '低温 / 冷冻', w: 1 },
    { key: 'powder', name: '称量粉末', w: 1 },
    { key: 'open', name: '开瓶分装', w: 1 },
    { key: 'quench', name: '淬灭 / 后处理', w: 2 }
  ];

  const SCALES = [
    { key: 's1', name: '< 1 g/mL', w: 0 },
    { key: 's2', name: '1 – 10', w: 1 },
    { key: 's3', name: '10 – 100', w: 2 },
    { key: 's4', name: '> 100', w: 3 }
  ];

  const VENTS = [
    { key: 'hood', name: '通风橱', w: 0 },
    { key: 'local', name: '局部排风', w: 1 },
    { key: 'none', name: '无排风', w: 3 }
  ];

  /* 新建步骤时的临时状态 */
  let rkDraft = { pid: '', title: '', desc: '', busy: false, result: null, note: '' };

  const projects = () => read(RK_PROJ, []);
  const steps = () => read(RK_STEP, []);

  /* ---------- 首页 ---------- */
  function viewRisk() {
    const ps = projects();
    const st = steps();

    return `
    <div class="page-enter has-foot">
      ${masthead('实验风险分析', '操作前识别 · 生成防护方案')}

      <div class="risk-hero">
        <div class="risk-hero-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24">
            <path d="M12 3 5 6v6c0 4.2 2.9 7.9 7 9 4.1-1.1 7-4.8 7-9V6l-7-3Z"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
        </div>
        <div style="flex:1;min-width:0">
          <div class="mono-label">EXPERIMENT RISK REVIEW</div>
          <div class="risk-hero-title">${ps.length ? `当前 ${ps.length} 个实验项目` : '还没有实验项目'}</div>
          <div class="risk-hero-desc">创建项目后，可按步骤保存风险分析，实验前随时复查。</div>
        </div>
      </div>

      ${ps.length ? `
        ${secHead('我的项目', ps.length)}
        <div class="list">
          ${ps.map(p => {
            const n = st.filter(s => s.pid === p.id).length;
            return `<div class="item item-click" data-rkproj="${p.id}">
              <div class="item-head">
                <span class="item-name">${E(p.name)}</span>
                <span class="tag">${n} 个步骤</span>
              </div>
              <div class="item-meta"><span>${timeAgo(p.ts)}创建</span><span style="margin-left:auto">查看 ›</span></div>
            </div>`;
          }).join('')}
        </div>
      ` : `
        ${secHead('怎么用', undefined)}
        <div class="list">
          ${[
            ['1', '创建实验项目', '如：萃取实验、合成路线 A', 'var(--safe)'],
            ['2', '按步骤描述过程', '填写投料、条件，AI 提取关键词', 'var(--warn)'],
            ['3', '生成风险报告', '查看 PPE、应急处置与合规建议', 'var(--vermilion)']
          ].map(([n, t, d, c]) => `
            <div class="card step-card">
              <span class="step-num" style="color:${c};border-color:${c}">${n}</span>
              <div>
                <div class="step-title">${E(t)}</div>
                <div class="step-desc">${E(d)}</div>
              </div>
            </div>`).join('')}
        </div>
      `}

      <div class="notice">
        <span>风险报告由规则引擎生成，辅助识别反应性、PPE 与合规提示，不替代本单位 SOP 与课题组风险评估。</span>
      </div>

      <div class="tool-foot">
        <button class="btn btn-primary btn-block" id="rkNewProj">新建实验项目</button>
      </div>
    </div>`;
  }

  /* ---------- 项目详情 ---------- */
  function viewRiskProject(pid) {
    const p = projects().find(x => x.id === pid);
    if (!p) return `<div class="page-enter">${masthead('项目不存在', '可能已被删除')}</div>`;
    const list = steps().filter(s => s.pid === pid);

    return `
    <div class="page-enter has-foot">
      <div class="card lead-card">
        <div class="row row-between">
          <div>
            <div class="mono-label">当前实验项目</div>
            <div class="card-title" style="font-size:1.05rem;margin-top:.2rem">${E(p.name)}</div>
          </div>
          <button class="mini-btn" id="rkSwitch">切换项目</button>
        </div>
      </div>

      ${secHead('实验步骤', list.length)}
      ${list.length ? `<div class="list">
        ${list.map(s => `
          <div class="item item-click" data-rkstep="${s.id}">
            <div class="item-head">
              <span class="item-name">${E(s.title)}</span>
              ${s.report ? `<span class="tag tag-${s.report.level === 'high' ? 'danger' : s.report.level === 'mid' ? 'warn' : 'safe'}">${s.report.levelText}</span>` : ''}
            </div>
            <div class="item-meta">
              <span>${(s.chems || []).length} 种试剂 · ${(s.ops || []).length} 项操作</span>
              <span style="margin-left:auto">${timeAgo(s.ts)}</span>
            </div>
          </div>`).join('')}
      </div>` : `
        <div class="dash-empty">
          <div class="dash-empty-title">暂无实验步骤</div>
          <div class="dash-empty-desc">在此项目下新增步骤，开始描述实验过程并生成风险报告。</div>
        </div>`}

      <div id="rkStepDetail"></div>

      <div class="tool-foot">
        <button class="btn btn-primary btn-block" id="rkNewStep">新增实验步骤并风险分析</button>
      </div>
    </div>`;
  }

  /* ---------- 新建步骤 / 风险分析 ---------- */
  function viewRiskNew(pid) {
    const p = projects().find(x => x.id === pid);
    const hasDesc = rkDraft.desc.trim().length >= 8;

    return `
    <div class="page-enter has-foot">
      <div class="risk-hero">
        <div class="risk-hero-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="22" height="22">
            <path d="M12 3 5 6v6c0 4.2 2.9 7.9 7 9 4.1-1.1 7-4.8 7-9V6l-7-3Z"/>
          </svg>
        </div>
        <div style="flex:1;min-width:0">
          <div class="risk-hero-title" style="font-size:.95rem">实验风险分析</div>
          <div class="risk-hero-desc">辅助识别反应性、PPE 与合规提示，不替代 SOP</div>
        </div>
      </div>

      <div class="progress-3">
        <div class="pg-item ${hasDesc ? 'done' : 'active'}">
          <span class="pg-num">${hasDesc ? '✓' : '1'}</span><span class="pg-label">过程</span>
        </div>
        <span class="pg-line"></span>
        <div class="pg-item">
          <span class="pg-num">${rkDraft.result ? (rkDraft.result.chems.length || 0) : '0'}</span><span class="pg-label">化学品</span>
        </div>
        <span class="pg-line"></span>
        <div class="pg-item">
          <span class="pg-num">${rkDraft.result ? (rkDraft.result.ops.length || 0) : '0'}</span><span class="pg-label">工艺</span>
        </div>
      </div>

      <div class="card">
        ${field('步骤标题', `<input class="input" id="rkTitle" placeholder="如：步骤1：投料与加热" value="${E(rkDraft.title)}">`)}
        <div class="row row-between" style="margin-top:.6rem">
          <span class="text-faint" style="font-size:.72rem">所属项目 · ${E(p ? p.name : '未指定')}</span>
          <button class="mini-btn" id="rkChangeProj">更换</button>
        </div>
      </div>

      <div class="card mt-sm">
        <div class="row row-between" style="margin-bottom:.5rem">
          <span class="field-label" style="margin:0">实验过程描述</span>
          <button class="mini-btn" id="rkExpand">收起</button>
        </div>
        <textarea class="input" id="rkDesc" rows="6"
          placeholder="描述实验目的、步骤、投料顺序、温度、是否密闭、是否过夜、废液处理等…">${E(rkDraft.desc)}</textarea>
        <div class="row row-between mt-sm">
          <button class="mini-btn" id="rkAIFill">AI 帮我补充</button>
          <span class="text-faint mono" style="font-size:.66rem" id="rkChar">${rkDraft.desc.length} 字</span>
        </div>
        <p class="text-faint" style="font-size:.72rem;margin-top:.6rem" id="rkIdentifyState">
          ${rkDraft.result
            ? `已识别 ${rkDraft.result.chems.length} 种化学品、${rkDraft.result.ops.length} 项工艺与操作`
            : '暂未识别化学品、工艺与操作'}
        </p>
      </div>

      <div id="rkResult"></div>

      <div class="tool-foot">
        <div class="foot-hint" id="rkFootHint">${hasDesc ? 'AI 识别危险源' : '请先填写实验过程描述'}</div>
        <button class="btn btn-primary btn-block" id="rkRun" ${hasDesc && !rkDraft.busy ? '' : 'disabled'}>
          ${rkDraft.busy ? '识别中…' : 'AI 识别危险源'}
        </button>
      </div>
    </div>`;
  }

  /* 本地关键词兜底识别（无 API Key 或调用失败时） */
  function localIdentify(desc) {
    const text = String(desc || '');
    const chems = window.INCOMPAT_CHEMS
      .filter(c => text.includes(c.name) || (c.name.length >= 3 && text.includes(c.name.replace(/^(浓|发烟)/, ''))))
      .map(c => c.name);
    const uniqChems = [...new Set(chems)];

    const opKeys = [];
    OPS.forEach(o => {
      const kw = o.name.split(/\s*[\/／]\s*/);
      if (kw.some(k => text.includes(k))) opKeys.push(o.key);
    });
    if (/加热|回流|沸腾|油浴|水浴/.test(text) && !opKeys.includes('heat')) opKeys.push('heat');
    if (/过夜|静置/.test(text) && !opKeys.includes('open')) opKeys.push('open');
    if (/冰浴|低温|冷冻|-2[0-9]/.test(text) && !opKeys.includes('cold')) opKeys.push('cold');

    let scale = 's2';
    const m = text.match(/(\d+(?:\.\d+)?)\s*(g|克|mL|ml|毫升)/);
    if (m) {
      const v = Number(m[1]);
      scale = v < 1 ? 's1' : v <= 10 ? 's2' : v <= 100 ? 's3' : 's4';
    }

    let vent = 'hood';
    if (/手套箱|惰性气氛|Schlenk/i.test(text)) vent = 'hood';
    else if (/通风橱|排风柜/.test(text)) vent = 'hood';
    else if (/局部排风|万向罩/.test(text)) vent = 'local';
    else if (/无排风|敞开|台面操作/.test(text)) vent = 'none';

    return { chems: uniqChems, ops: [...new Set(opKeys)], scale, vent, source: 'local' };
  }

  const IDENTIFY_SYSTEM = `你是实验室安全风险评估助手。从用户给出的实验过程描述中提取结构化信息，只输出 JSON，不要任何解释或代码块标记。

JSON 结构：
{
  "chems": ["化学品中文名", ...],
  "ops": ["heat"|"distill"|"extract"|"filter"|"grind"|"sonic"|"pressure"|"vacuum"|"cold"|"powder"|"open"|"quench", ...],
  "scale": "s1"|"s2"|"s3"|"s4",
  "vent": "hood"|"local"|"none",
  "note": "一句话指出最容易被忽略的风险点"
}

规则：
- chems 只写描述中明确出现的化学品，用中文通用名（如"甲醇"而非"MeOH"）
- ops 只能从给定枚举中选，按描述实际包含的操作选择
- scale：s1 <1 g/mL，s2 1–10，s3 10–100，s4 >100
- vent：hood 通风橱/手套箱，local 局部排风，none 无排风或台面敞开
- 无法确定的字段给空数组或默认值 s2 / hood
- 不得编造描述中没有出现的化学品`;

  async function runIdentify() {
    const desc = rkDraft.desc.trim();
    if (desc.length < 8) return;

    rkDraft.busy = true;
    rkDraft.note = '';
    rerenderTool();

    let data = null;
    let errMsg = '';

    try {
      const raw = await window.AI.ask(IDENTIFY_SYSTEM, desc, { temperature: 0.1, maxTokens: 1200 });
      const jsonText = (raw.match(/\{[\s\S]*\}/) || [raw])[0];
      const parsed = JSON.parse(jsonText);
      data = {
        chems: Array.isArray(parsed.chems) ? parsed.chems.filter(x => typeof x === 'string').slice(0, 12) : [],
        ops: Array.isArray(parsed.ops) ? parsed.ops.filter(k => OPS.some(o => o.key === k)) : [],
        scale: SCALES.some(s => s.key === parsed.scale) ? parsed.scale : 's2',
        vent: VENTS.some(v => v.key === parsed.vent) ? parsed.vent : 'hood',
        note: String(parsed.note || ''),
        source: 'ai'
      };
    } catch (e) {
      errMsg = e.message || 'AI 调用失败';
    }

    if (!data) {
      data = localIdentify(desc);
      data.note = '';
      rkDraft.note = `AI 不可用（${errMsg}），已改用本地关键词识别。建议在「我的 → API 设置」配置 Key 以获得更完整的识别。`;
      data.degraded = rkDraft.note;
    }

    rkDraft.busy = false;
    rkDraft.result = data;
    rkDraft.errMsg = errMsg;
    rerenderTool();

    /* 渲染报告 */
    const rep = buildRiskReport({
      name: rkDraft.title.trim() || '未命名步骤',
      chems: data.chems,
      ops: data.ops,
      scale: data.scale,
      vent: data.vent,
      note: data.note,
      degraded: data.degraded || ''
    });
    const box = $('rkResult');
    if (box) {
      box.innerHTML = rep.html;
      bindRiskReport(rep, data);
    }
  }

  /* 风险报告生成（规则引擎） */
  function buildRiskReport(input) {
    const picked = window.INCOMPAT_CHEMS.filter(c => input.chems.includes(c.name));
    const unknown = input.chems.filter(n => !window.INCOMPAT_CHEMS.find(c => c.name === n));
    const ops = OPS.filter(o => input.ops.includes(o.key));
    const scale = SCALES.find(s => s.key === input.scale) || SCALES[1];
    const vent = VENTS.find(v => v.key === input.vent) || VENTS[0];

    const tags = new Set();
    picked.forEach(c => c.tags.forEach(t => tags.add(t)));
    const has = t => tags.has(t);

    const CHEM_TAG_W = {
      oxidizer: 3, waterReactive: 3, cyanide: 3, azide: 3, toxic: 2, acid: 2,
      base: 1, flammable: 2, halogenated: 1, peroxideFormer: 1, heavyMetal: 1,
      corrosive: 2, reducer: 1, sulfide: 2, polymerizable: 2, initiator: 2,
      organicPeroxide: 3, carcinogen: 2
    };

    let score = 0;
    picked.forEach(c => c.tags.forEach(t => { if (CHEM_TAG_W[t]) score += CHEM_TAG_W[t] / Math.max(2, c.tags.length); }));
    ops.forEach(o => { score += o.w; });
    if (ops.some(o => o.key === 'heat') && has('flammable')) score += 2;
    if (ops.some(o => o.key === 'grind') && has('oxidizer')) score += 2;
    if (ops.some(o => o.key === 'heat') && has('peroxideFormer')) score += 1;
    if (ops.some(o => o.key === 'heat') && has('polymerizable')) score += 2;
    score += scale.w + vent.w;
    score = Math.round(score);

    const level = score >= 12 ? 'high' : score >= 6 ? 'mid' : 'low';
    const levelText = { high: '高风险', mid: '中等风险', low: '低风险' }[level];

    /* 危害 */
    const hazards = [];
    if (has('oxidizer')) hazards.push(['氧化性', '与有机物、还原剂、金属粉末接触可自燃或爆炸；称量时避免使用纸质称量纸摩擦。']);
    if (has('flammable')) hazards.push(['易燃', '闪点低，蒸气比空气重，易沿台面扩散至远处火源；须消除静电与明火。']);
    if (has('waterReactive')) hazards.push(['遇水反应', '遇水或潮湿空气放热并产生可燃气体；操作须在干燥器或惰性气氛下进行，现场禁水。']);
    if (has('cyanide')) hazards.push(['氰化物', '遇酸立即释放氰化氢；任何酸性试剂都不得与其在同一通风橱内开盖。']);
    if (has('sulfide')) hazards.push(['硫化物', '遇酸释放硫化氢；高浓度可致嗅觉麻痹。']);
    if (has('azide')) hazards.push(['叠氮化物', '与酸生成叠氮酸，与重金属生成极敏感爆炸物；废液禁入金属管道。']);
    if (has('acid') || has('base')) hazards.push(['腐蚀', '造成皮肤与眼化学灼伤；稀释与中和均放热，须慢加并冷却。']);
    if (has('toxic')) hazards.push(['急性毒性', '经皮、吸入均可吸收；操作区须限定人员并备解毒/急救信息。']);
    if (has('halogenated')) hazards.push(['卤代烃', '麻醉性与肝毒性，蒸气重于空气；废液须单独收集，不可并入非卤代有机废液。']);
    if (has('peroxideFormer')) hazards.push(['过氧化物', '醚类长期存放生成过氧化物，蒸馏浓缩时易爆；使用前检测。']);
    if (has('heavyMetal')) hazards.push(['重金属', '废液须单独收集，不得排入下水道；避免与含氰废液混合。']);
    if (has('polymerizable')) hazards.push(['自聚', '受热或接触引发剂可发生失控聚合，密闭容器会超压冲料。']);
    if (has('organicPeroxide')) hazards.push(['有机过氧化物', '受热、摩擦或与胺类接触即分解，严禁研磨与干燥存放。']);
    if (has('carcinogen')) hazards.push(['致癌物', '须在通风橱内操作，避免皮肤接触，必要时做职业健康监护。']);

    /* 工程控制 */
    const eng = [];
    if (vent.key === 'none') eng.push(['禁止操作', '涉及挥发性或有害试剂时，无排风条件下不得开展。', 'danger']);
    if (has('volatile') || has('flammable') || has('toxic') || has('acid') || has('corrosive')) {
      eng.push(['通风橱', vent.key === 'hood' ? '必须在通风橱内操作，柜门高度 ≤ 30 cm。' : '当前为局部排风，建议升级为通风橱。', vent.key === 'hood' ? 'safe' : 'warn']);
    }
    if (has('waterReactive')) eng.push(['惰性气氛', '使用 Schlenk 线或手套箱；现场备干砂，严禁用水与 CO₂ 灭火器。', 'warn']);
    if (ops.some(o => o.key === 'pressure')) eng.push(['防爆挡板', '加压操作须使用防爆挡板，人员侧向操作。', 'warn']);
    if (ops.some(o => o.key === 'vacuum')) eng.push(['防倒吸', '抽真空前确认玻璃器皿无裂纹，使用防倒吸装置。', 'safe']);
    if (ops.some(o => o.key === 'heat') && has('flammable')) eng.push(['加热方式', '禁用电热套直接加热低闪点溶剂，改用温水浴并配温控。', 'warn']);

    /* PPE */
    const hand = [], eye = [], resp = [], body = [];
    if (has('corrosive') || has('acid') || has('base') || has('waterReactive')) {
      hand.push('耐酸碱手套（丁腈 + 氯丁双层）');
      eye.push('护目镜 + 面屏');
      body.push('防酸碱围裙');
    } else if (has('flammable') || has('halogenated') || has('organic')) {
      hand.push('丁腈手套（注意溶剂穿透时间）');
      eye.push('护目镜');
      body.push('棉质实验服，禁化纤');
    } else {
      hand.push('丁腈手套');
      eye.push('护目镜');
      body.push('实验服');
    }
    if (has('toxic') || has('cyanide') || has('azide') || has('sulfide')) {
      hand.push('双层手套，外层勤换');
      resp.push(vent.key === 'hood' ? '通风橱内操作可不用呼吸防护；开柜取放时屏息并侧身' : '半面罩 + A/B 型综合滤盒');
    }
    if (ops.some(o => o.key === 'powder')) resp.push('防尘口罩 KN95 及以上');
    if (ops.some(o => o.key === 'cold')) hand.push('低温防护手套');
    if (!resp.length) resp.push('常规无需呼吸防护；若闻到气味立即检查通风');

    /* 应急 */
    const emg = [];
    if (has('acid') || has('base') || has('corrosive')) emg.push(['皮肤 / 眼接触', '立即用大量清水冲洗至少 15 分钟，冲洗时撑开眼睑；不要自行中和，冲洗后就医。']);
    if (has('waterReactive')) emg.push(['起火', '严禁用水、泡沫、CO₂；使用 D 类金属火灾灭火剂或干砂覆盖。']);
    else if (has('flammable')) emg.push(['起火', '使用 CO₂ 或干粉灭火器；小火可用灭火毯覆盖，禁止用水柱直冲液面。']);
    if (has('cyanide')) emg.push(['疑似氰化物暴露', '立即撤离至上风向，脱除污染衣物，吸氧并紧急就医；禁止口对口人工呼吸。']);
    if (has('sulfide')) emg.push(['疑似硫化氢暴露', '立即撤离，佩戴正压呼吸器方可施救；切勿单人进入。']);
    if (has('azide')) emg.push(['叠氮化物泄漏', '用大量水稀释后按含氮废液收集；不得用金属器具刮擦干燥残渣。']);
    if (has('acid') && has('cyanide')) emg.push(['绝对禁止', '两者不得同时开盖；一旦混合立即撤离并报警。']);
    if (!emg.length) emg.push(['泄漏', '用吸附棉围堵，按有机废液收集；通风至无气味。']);

    /* 废物 */
    const waste = [];
    if (has('halogenated')) waste.push('卤代有机废液（单独桶）');
    if (has('organic') && !has('halogenated')) waste.push('非卤代有机废液');
    if (has('heavyMetal')) waste.push('含重金属废液');
    if (has('cyanide')) waste.push('含氰废液（碱性保存）');
    if (has('sulfide')) waste.push('含硫废液');
    if (has('acid')) waste.push('废酸');
    if (has('base')) waste.push('废碱');
    if (has('waterReactive')) waste.push('遇水反应废物（惰性气氛密封）');
    if (!waste.length) waste.push('按实验室危废分类暂存');

    /* 审批 */
    const approval = [];
    if (level === 'high') approval.push('高风险实验，须经课题组负责人或实验室安全员签字确认。');
    if (has('cyanide') || has('azide')) approval.push('涉及剧毒/高毒试剂，须双人操作并登记领用。');
    if (has('waterReactive')) approval.push('涉及遇水反应物，须确认消防器材与应急方案。');
    if (has('polymerizable') || has('organicPeroxide')) approval.push('涉及可聚合单体或有机过氧化物，须确认阻聚剂与温控措施。');
    if (vent.key === 'none') approval.push('无排风条件下不得开展，须先整改通风。');

    const html = `
      <div class="risk-head risk-${level}">
        <div style="flex:1;min-width:0">
          <div class="risk-name">${E(input.name)}</div>
          <div class="risk-meta">${picked.length} 种试剂 · ${ops.length} 项操作 · ${scale.name} · ${vent.name}</div>
        </div>
        <div class="risk-score">
          <span class="risk-num">${score}</span>
          <span class="risk-level">${levelText}</span>
        </div>
      </div>

      ${input.degraded ? `<div class="notice notice-warn" style="margin-top:.7rem">
        <span><b>已降级</b>　${E(input.degraded)}</span></div>` : ''}

      ${input.note ? `<div class="notice" style="margin-top:.7rem">
        <span><b>最易忽略</b>　${E(input.note)}</span></div>` : ''}

      ${unknown.length ? `<div class="notice" style="margin-top:.7rem">
        <span>${E(unknown.join('、'))} 不在本地规则库，未参与危害推导，请按该物质 SDS 补充。</span></div>` : ''}

      ${secHead('主要危害', hazards.length)}
      <div class="card">
        ${hazards.length ? hazards.map(([k, v]) =>
          `<div class="haz-row"><span class="haz-key">${E(k)}</span><span class="haz-val">${E(v)}</span></div>`).join('')
          : '<p class="text-faint" style="font-size:.78rem">未识别到具体化学品，仅按操作与规模评估。</p>'}
      </div>

      ${secHead('工程控制', eng.length)}
      <div class="card">
        ${eng.map(([k, v, tone]) =>
          `<div class="haz-row"><span class="tag tag-${tone}">${E(k)}</span><span class="haz-val">${E(v)}</span></div>`).join('')}
      </div>

      ${secHead('个体防护', 4)}
      <div class="card">
        ${[['手', hand], ['眼', eye], ['呼吸', resp], ['身体', body]].map(([k, arr]) => `
          <div class="ppe-row">
            <span class="ppe-key">${k}</span>
            <div class="ppe-val">${arr.map(x => `<span class="tag">${E(x)}</span>`).join('')}</div>
          </div>`).join('')}
      </div>

      ${secHead('应急处置', emg.length)}
      <div class="card">
        ${emg.map(([k, v]) =>
          `<div class="haz-row"><span class="haz-key">${E(k)}</span><span class="haz-val">${E(v)}</span></div>`).join('')}
      </div>

      ${secHead('废物与审批', undefined)}
      <div class="card">
        <div class="haz-row"><span class="haz-key">废液</span><span class="haz-val">${waste.map(E).join('；')}</span></div>
        ${approval.map(a => `<div class="haz-row"><span class="haz-key">审批</span><span class="haz-val" style="color:var(--danger)">${E(a)}</span></div>`).join('')}
      </div>

      <div class="row mt-md" style="gap:.5rem">
        <button class="btn btn-ghost" style="flex:1" id="rkSave">存为方案</button>
        <button class="btn btn-primary" style="flex:1" id="rkAskAI">让 AI 深化</button>
      </div>

      <div class="notice">
        <span>本报告由规则引擎生成，依据化学品 GHS 危害与操作风险加权。不替代课题组风险评估与本单位 SOP。</span>
      </div>`;

    const plain = [
      input.name,
      `风险等级：${levelText}（${score} 分）`,
      `试剂：${picked.map(c => c.name).join('、') || input.chems.join('、') || '无'}`,
      `操作：${ops.map(o => o.name).join('、') || '无'}；规模 ${scale.name}；通风 ${vent.name}`,
      '',
      '【主要危害】',
      ...(hazards.length ? hazards.map(([k, v]) => `- ${k}：${v}`) : ['- 未识别到具体化学品']),
      '',
      '【工程控制】',
      ...eng.map(([k, v]) => `- ${k}：${v}`),
      '',
      '【个体防护】',
      `- 手：${hand.join('；')}`,
      `- 眼：${eye.join('；')}`,
      `- 呼吸：${resp.join('；')}`,
      `- 身体：${body.join('；')}`,
      '',
      '【应急处置】',
      ...emg.map(([k, v]) => `- ${k}：${v}`),
      '',
      `【废物】${waste.join('；')}`,
      approval.length ? `【审批】${approval.join(' ')}` : ''
    ].filter(Boolean).join('\n');

    return { html, plain, score, level, levelText, hazards, eng, hand, eye, resp, body, emg, waste, approval, picked, ops, scale, vent };
  }

  function bindRiskReport(rep, data) {
    const save = $('rkSave');
    if (save) save.addEventListener('click', () => {
      window.Store.plans.add({ title: rkDraft.title.trim() || '实验风险报告', content: rep.plain, source: 'risk' });
      save.textContent = '已保存';
      save.disabled = true;

      /* 同时落到当前项目的步骤里 */
      if (rkDraft.pid) {
        const all = steps();
        const item = {
          id: uid(),
          pid: rkDraft.pid,
          title: rkDraft.title.trim() || '未命名步骤',
          desc: rkDraft.desc,
          chems: data.chems,
          ops: data.ops,
          scale: data.scale,
          vent: data.vent,
          report: { level: rep.level, levelText: rep.levelText, score: rep.score },
          ts: Date.now()
        };
        const i = all.findIndex(s => s.pid === rkDraft.pid && s.title === item.title);
        if (i >= 0) all[i] = item; else all.unshift(item);
        write(RK_STEP, all.slice(0, 300));
      }
    });

    const ask = $('rkAskAI');
    if (ask) ask.addEventListener('click', () => {
      askAI(`实验：${rkDraft.title || '未命名'}。过程描述：${rkDraft.desc}\n` +
        `涉及试剂：${data.chems.join('、') || '未列明'}；操作：${data.ops.join('、') || '常规'}。\n` +
        `请按手 / 眼 / 呼吸 / 身体四项给出个体防护，指出最容易被忽略的两个风险点，并说明应急处置与废物分类。`);
    });
  }

  /* 项目弹窗 */
  function openProjectModal(afterCreate) {
    const mask = document.createElement('div');
    mask.className = 'modal-mask';
    mask.innerHTML = `
      <div class="modal">
        <div class="modal-title">新建项目</div>
        <input class="input" id="rkProjName" placeholder="如：萃取实验" autocomplete="off">
        <div class="row" style="gap:.5rem;margin-top:1rem">
          <button class="btn btn-ghost" style="flex:1" id="rkModalCancel">取消</button>
          <button class="btn btn-primary" style="flex:1" id="rkModalOk">确定</button>
        </div>
      </div>`;
    document.body.appendChild(mask);
    const inp = mask.querySelector('#rkProjName');
    setTimeout(() => inp.focus(), 50);

    const close = () => mask.remove();
    const ok = () => {
      const name = inp.value.trim();
      if (!name) { inp.focus(); return; }
      const list = projects();
      const p = { id: uid(), name, ts: Date.now() };
      list.unshift(p);
      write(RK_PROJ, list.slice(0, 50));
      close();
      afterCreate && afterCreate(p);
    };

    mask.querySelector('#rkModalCancel').addEventListener('click', close);
    mask.querySelector('#rkModalOk').addEventListener('click', ok);
    mask.addEventListener('click', e => { if (e.target === mask) close(); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); });
  }

  function bindRisk() {
    const mk = () => openProjectModal(p => go('#/risk/p/' + p.id));
    ['rkNewProj', 'rkNewProj2'].forEach(id => { const b = $(id); if (b) b.addEventListener('click', mk); });

    document.querySelectorAll('[data-rkproj]').forEach(el => {
      el.addEventListener('click', () => go('#/risk/p/' + el.dataset.rkproj));
    });
  }

  function bindRiskProject(pid) {
    const mk = () => go('#/risk/new/' + pid);
    ['rkNewStep', 'rkNewStep2'].forEach(id => { const b = $(id); if (b) b.addEventListener('click', mk); });

    const sw = $('rkSwitch');
    if (sw) sw.addEventListener('click', () => {
      const ps = projects();
      if (ps.length < 2) { go('#/risk'); return; }
      const names = ps.map((p, i) => `${i + 1}. ${p.name}`).join('\n');
      const pick = prompt('切换到哪个项目？输入序号：\n' + names);
      const idx = Number(pick) - 1;
      if (ps[idx]) go('#/risk/p/' + ps[idx].id);
    });

    document.querySelectorAll('[data-rkstep]').forEach(el => {
      el.addEventListener('click', () => {
        const s = steps().find(x => x.id === el.dataset.rkstep);
        if (!s) return;
        rkDraft = { pid: s.pid, title: s.title, desc: s.desc, busy: false, result: { chems: s.chems || [], ops: s.ops || [] }, note: '' };
        go('#/risk/new/' + s.pid);
      });
    });
  }

  function bindRiskNew(pid) {
    rkDraft.pid = pid;

    const title = $('rkTitle');
    if (title) title.addEventListener('input', () => { rkDraft.title = title.value; });

    const desc = $('rkDesc');
    if (desc) desc.addEventListener('input', () => {
      rkDraft.desc = desc.value;
      const c = $('rkChar'); if (c) c.textContent = desc.value.length + ' 字';
      const enough = desc.value.trim().length >= 8;
      const run = $('rkRun'); if (run) run.disabled = !enough || rkDraft.busy;
      const hint = $('rkFootHint'); if (hint) hint.textContent = enough ? 'AI 识别危险源' : '请先填写实验过程描述';
    });

    const fill = $('rkAIFill');
    if (fill) fill.addEventListener('click', async () => {
      const cur = rkDraft.desc.trim();
      fill.textContent = '生成中…';
      fill.disabled = true;
      try {
        const text = await window.AI.ask(
          '你是实验室安全助手。请把用户给出的实验描述补全为一段规范的实验过程描述，包含：实验目的、投料顺序与用量、温度与压力条件、是否密闭、时长、后处理与废液去向。只输出补全后的描述正文，不要解释。',
          cur || '请给出一段典型的两步合成实验过程描述示例。',
          { temperature: 0.4, maxTokens: 900 }
        );
        rkDraft.desc = text.trim();
        rerenderTool();
      } catch (e) {
        alert('AI 补充失败：' + e.message + '\n\n可直接手写描述，不影响后续识别。');
        fill.textContent = 'AI 帮我补充';
        fill.disabled = false;
      }
    });

    const expand = $('rkExpand');
    if (expand) expand.addEventListener('click', () => {
      const d = $('rkDesc');
      const collapsed = d.style.height === '52px';
      d.style.height = collapsed ? '' : '52px';
      expand.textContent = collapsed ? '收起' : '展开';
    });

    const run = $('rkRun');
    if (run) run.addEventListener('click', runIdentify);

    const cp = $('rkChangeProj');
    if (cp) cp.addEventListener('click', () => {
      const ps = projects();
      if (!ps.length) { openProjectModal(p => { rkDraft.pid = p.id; rerenderTool(); }); return; }
      const names = ps.map((p, i) => `${i + 1}. ${p.name}`).join('\n');
      const pick = prompt('更换到哪个项目？输入序号：\n' + names);
      const idx = Number(pick) - 1;
      if (ps[idx]) { rkDraft.pid = ps[idx].id; rerenderTool(); }
    });

    /* 若已带结果（从已有步骤进入），直接渲染 */
    if (rkDraft.result && rkDraft.desc) {
      const rep = buildRiskReport({
        name: rkDraft.title || '未命名步骤',
        chems: rkDraft.result.chems || [],
        ops: rkDraft.result.ops || [],
        scale: rkDraft.result.scale || 's2',
        vent: rkDraft.result.vent || 'hood',
        note: rkDraft.result.note || '',
        degraded: rkDraft.result.degraded || ''
      });
      const box = $('rkResult');
      if (box) { box.innerHTML = rep.html; bindRiskReport(rep, rkDraft.result); }
    }
  }

  /* ============================================================
     三、危废禁忌
     ============================================================ */

  let wasteSel = [];

  function viewWaste() {
    const groups = window.WASTE_GROUPS_META;
    const all = window.WASTE_GROUPS;

    return `
    <div class="page-enter has-foot">
      ${masthead('危废禁忌', '混放禁忌 · 分类暂存')}
      <div class="waste-banner">选择两类及以上危废类别，查询混放禁忌关系</div>

      <div class="row row-between" style="padding:.9rem .2rem .5rem">
        <span class="section-h2">全部类别</span>
        <span class="text-faint mono" style="font-size:.68rem">共 ${all.length} 类 · ${groups.length} 组</span>
      </div>

      ${groups.map(g => {
        const items = all.filter(x => x.g === g.key);
        if (!items.length) return '';
        return `
          <div class="waste-group">
            <div class="waste-group-title">${E(g.name)}</div>
            <div class="waste-grid">
              ${items.map(w => `
                <button class="waste-card ${wasteSel.includes(w.id) ? 'active' : ''}" data-ws="${w.id}">
                  <span class="waste-id">${w.id}</span>
                  <span class="waste-name">${E(w.name)}</span>
                  <span class="waste-note">${E(w.note)}</span>
                </button>`).join('')}
            </div>
          </div>`;
      }).join('')}

      <div class="tool-foot">
        <div class="foot-hint" id="wsHint">${wasteSel.length ? `已选 ${wasteSel.length} 类` : '至少选择两类'}</div>
        <button class="btn btn-primary btn-block" id="wsRun" ${wasteSel.length >= 2 ? '' : 'disabled'}>查询禁忌组合</button>
      </div>
    </div>`;
  }

  function viewWasteResult() {
    const groups = window.WASTE_GROUPS.filter(g => wasteSel.includes(g.id));
    const conflicts = [];
    for (let i = 0; i < groups.length; i++) {
      for (let j = i + 1; j < groups.length; j++) {
        const a = groups[i], b = groups[j];
        const hit = window.WASTE_RULES.find(r =>
          (r.a === a.id && r.b === b.id) || (r.a === b.id && r.b === a.id));
        if (hit) conflicts.push(Object.assign({}, hit, { ga: a, gb: b }));
      }
    }
    const order = { ban: 0, high: 1, caution: 2 };
    conflicts.sort((x, y) => order[x.level] - order[y.level]);

    const totalPairs = groups.length * (groups.length - 1) / 2;
    const okPairs = totalPairs - conflicts.length;

    return `
    <div class="page-enter">
      <div class="waste-result-head">
        <div class="wrh-title">${groups.length} 类危废 · ${conflicts.length} 个组合</div>
        <div class="wrh-sub">依据危废禁忌表 · ${new Date().toLocaleDateString('zh-CN')}</div>
      </div>

      <div class="tags" style="margin-top:.8rem">
        ${groups.map(g => `<span class="tag">${E(g.id)} ${E(g.name)}</span>`).join('')}
      </div>

      <div class="stat-2">
        <div class="stat-box stat-box-danger">
          <div class="sb-num">${conflicts.length}</div>
          <div class="sb-label">有禁忌</div>
        </div>
        <div class="stat-box stat-box-safe">
          <div class="sb-num">${okPairs}</div>
          <div class="sb-label">无记录</div>
        </div>
      </div>

      ${conflicts.length ? `
        <div class="warn-title">⚠ 禁忌组合</div>
        ${conflicts.map(c => {
          const m = window.WASTE_LEVELS[c.level];
          return `<div class="conflict conflict-${c.level}">
            <div class="conflict-pair-lg">${E(c.ga.id)} ${E(c.ga.name)} <em>×</em> ${E(c.gb.id)} ${E(c.gb.name)}</div>
            <div class="tags" style="margin:.35rem 0">
              <span class="tag tag-${m.tone}">${m.text}</span>
              ${(c.tags || []).map(t => `<span class="tag tag-outline">${E(t)}</span>`).join('')}
            </div>
            <p class="conflict-why">${E(c.why)}</p>
            <div class="conflict-how">${E(c.how)}</div>
          </div>`;
        }).join('')}
      ` : `<div class="dash-empty mt-md">
        <div class="dash-empty-title">所选类别之间无记录禁忌</div>
        <div class="dash-empty-desc">仍须一类一容器、分别贴标，不得倒入同一桶。</div>
      </div>`}

      <div class="notice">
        <span>暂存区须防渗、防雨、有围堰；容器装载不超过 80%，留气相空间；每桶贴「名称 + 主要成分 + 危险特性 + 日期」标签。</span>
      </div>

      <div class="row mt-md" style="gap:.5rem">
        <button class="btn btn-ghost" style="flex:1" data-route="#/waste">重新选择</button>
        <button class="btn btn-primary" style="flex:1" id="wsAsk">问 AI 怎么分区</button>
      </div>
    </div>`;
  }

  function bindWaste() {
    document.querySelectorAll('[data-ws]').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.dataset.ws;
        const i = wasteSel.indexOf(id);
        if (i >= 0) wasteSel.splice(i, 1); else wasteSel.push(id);
        b.classList.toggle('active');
        const hint = $('wsHint');
        if (hint) hint.textContent = wasteSel.length ? `已选 ${wasteSel.length} 类` : '至少选择两类';
        const run = $('wsRun');
        if (run) run.disabled = wasteSel.length < 2;
      });
    });
    const run = $('wsRun');
    if (run) run.addEventListener('click', () => go('#/waste/result'));
  }

  function bindWasteResult() {
    const ask = $('wsAsk');
    if (ask) ask.addEventListener('click', () => {
      const names = window.WASTE_GROUPS.filter(g => wasteSel.includes(g.id)).map(g => g.name);
      askAI(`我的实验室暂存区要同时放这些危废：${names.join('、')}。请给出：1) 哪些必须物理隔离，理由；2) 暂存区怎么分区与贴标；3) 最容易出事故的一处；4) 依据的标准条款。`);
    });
  }

  /* ============================================================
     导出
     ============================================================ */

  const renderTool = () => {
    const hash = location.hash || '';
    const el = $('view');
    if (!el) return;
    el.innerHTML = window.TOOLS_ROUTE(hash);
    window.bindToolPage(hash);
    syncFoot();
  };

  /* 固定底栏须挂在 body 下，否则被页面入场动画的包含块困住 */
  function syncFoot() {
    document.querySelectorAll('body > .tool-foot').forEach(x => x.remove());
    document.querySelectorAll('#view .tool-foot').forEach(x => document.body.appendChild(x));
  }
  window.__syncFoot = syncFoot;

  /* 每次从别的页面进入「新建查询」时清空上次的选择，避免带着旧组合 */
  window.__resetIncompat = function () {
    incPick = [];
    incPickOpen = false;
  };

  function rerenderTool() {
    renderTool();
  }

  window.__TOOLS1 = {
    viewIncompat, viewIncompatNew, viewRisk, viewRiskProject, viewRiskNew,
    viewWaste, viewWasteResult,
    bindIncompat, bindIncompatNew, bindRisk, bindRiskProject, bindRiskNew,
    bindWaste, bindWasteResult
  };

  /* 供详情页复用 */
  window.incompatFor = function (name) {
    const list = window.INCOMPAT_CHEMS;
    const self = list.find(x => x.name === name)
      || list.find(x => name.includes(x.name) || x.name.includes(name));
    if (!self) return null;

    const out = [];
    list.forEach(x => {
      if (x === self) return;
      const r = evalPair(self, x);
      if (r.level !== 'ban' && r.level !== 'high') return;
      const named = window.INCOMPAT_PAIRS.some(p =>
        (p.x === self.name && p.y === x.name) || (p.x === x.name && p.y === self.name));
      out.push({
        name: x.name, level: r.level, why: r.why,
        rank: r.level === 'ban' ? (named ? 0 : 1) : (named ? 2 : 3)
      });
    });
    out.sort((a, b) => a.rank - b.rank);
    return { total: out.length, list: out.slice(0, 6) };
  };

})();
