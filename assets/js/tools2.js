/* ============================================================
   贝壳研助手 · 工具页（二）
   气体分类 / 配制计算器 / 管制化学品
   并在文件末尾统一注册工具路由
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

  const secHead = (title, count, right) =>
    `<div class="section-head"><h2>${E(title)}</h2>${count !== undefined ? `<span class="count">${count}</span>` : ''}${right ? `<span class="line-tag">${E(right)}</span>` : ''}<span class="section-line"></span></div>`;

  const go = h => { location.hash = h; };
  const askAI = prompt => {
    try { sessionStorage.setItem('bky_pending', prompt); } catch (e) {}
    location.hash = '#/ai';
  };

  /* ============================================================
     四、气体分类
     ============================================================ */

  let gasQuery = '';
  let gasFilter = 'all';
  let gasOpen = null;   /* 展开的气体名 */
  let mixTab = 'tox';
  let mixRows = { tox: [], corr: [], flame: [] };

  const MIX_TABS = [
    { key: 'tox', name: '毒性', unit: '体积分数', btn: '计算混合气体毒性' },
    { key: 'corr', name: '腐蚀性', unit: '体积分数', btn: '计算混合气体腐蚀性' },
    { key: 'flame', name: '可燃性', unit: '摩尔分数', btn: '计算混合气体可燃性' }
  ];

  function gasStateTag(g) {
    return `<span class="tag tag-outline">${E(window.GAS_STATE_LABEL[g.state] || '—')}</span>`;
  }

  function gasCatTags(g) {
    const map = {
      flammable: ['易燃', 'warn'], oxidizer: ['氧化性', 'danger'], inert: ['惰性', 'safe'],
      asphyxiant: ['窒息性', 'warn'], toxic: ['毒性', 'danger'], corrosive: ['腐蚀性', 'danger'],
      pyrophoric: ['自燃', 'danger'], polymerizable: ['易聚合', 'warn']
    };
    return g.cats.map(c => {
      const [t, tone] = map[c] || [c, 'safe'];
      return `<span class="tag tag-${tone}">${t}</span>`;
    }).join('');
  }

  function viewGas() {
    const list = window.GASES.filter(g => {
      if (gasFilter !== 'all' && g.state !== gasFilter) return false;
      if (!gasQuery) return true;
      const q = gasQuery.toLowerCase();
      return g.name.includes(gasQuery) || g.en.toLowerCase().includes(q) ||
        g.cas.includes(gasQuery) || g.un.toLowerCase().includes(q) ||
        g.formula.toLowerCase().includes(q) || g.ftsc.includes(gasQuery);
    });

    return `
    <div class="page-enter">
      ${masthead('气体分类', '单体性质 · 混合气氛')}

      <div class="seg seg-2">
        <button class="seg-btn active" data-gastab="single">单体查询</button>
        <button class="seg-btn" data-gastab="mix">混合计算</button>
      </div>

      <div class="search-field" style="margin-top:.8rem">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="15" height="15"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="gasQ" type="search" placeholder="搜索气体名称、UN 号、CAS 号或 FTSC 编码…" value="${E(gasQuery)}" autocomplete="off">
      </div>

      <div class="pill-row mt-sm">
        ${window.GAS_STATES.map(s =>
          `<button class="pill ${gasFilter === s.key ? 'active' : ''}" data-gasfilter="${s.key}">${E(s.name)}</button>`).join('')}
      </div>

      <p class="text-faint mono" style="font-size:.66rem;margin:.7rem .2rem .4rem">
        共 ${list.length} 种 · FTSC 四位依次为 可燃性 / 毒性 / 自反应性 / 腐蚀性（0–4 级，0 为无此项危害；氧化性不在此四位内，见标签）
      </p>

      <div class="gas-list">
        ${list.length ? list.map(g => {
          const open = gasOpen === g.name;
          return `<div class="gas-card ${open ? 'open' : ''}">
            <button class="gas-row" data-gasopen="${E(g.name)}">
              <div class="gas-main">
                <div class="gas-name">${E(g.name)} <em>${E(g.en)}</em></div>
                <div class="gas-meta mono">${E(g.un)} · CAS ${E(g.cas)} · ${E(g.formula)} · FTSC ${E(g.ftsc)}</div>
                <div class="tags" style="margin:.4rem 0 0">
                  ${gasStateTag(g)}${gasCatTags(g)}
                </div>
              </div>
              <span class="gas-arrow">${open ? '−' : '+'}</span>
            </button>
            ${open ? gasDetail(g) : ''}
          </div>`;
        }).join('') : `<div class="dash-empty"><div class="dash-empty-title">没有匹配的气体</div><div class="dash-empty-desc">试试搜「氨」「UN 1017」或「4403」</div></div>`}
      </div>

      <div class="notice">
        <span>FTSC 为本库按 GB/T 16163 与各气体 SDS 归纳的四位分级，用于快速比对，不替代供应商 SDS。</span>
      </div>
    </div>`;
  }

  function gasDetail(g) {
    const bar = g.lfl != null ? `
      <div class="flame-bar">
        <div class="flame-track">
          <div class="flame-zone" style="left:${g.lfl}%;width:${Math.min(100, (g.ufl || 100) - g.lfl)}%"></div>
          <div class="flame-mark" style="left:${g.lfl}%"><span>${num(g.lfl, 1)}</span></div>
          <div class="flame-mark" style="left:${Math.min(100, g.ufl || 100)}%"><span>${num(g.ufl, 1)}</span></div>
        </div>
        <div class="flame-cap"><span>0</span><span>爆炸极限（体积 % in air）</span><span>100</span></div>
      </div>` : '';

    return `<div class="gas-detail">
      ${bar}
      <div class="kv">
        ${[
          ['CAS', g.cas],
          ['UN 编号', g.un],
          ['相对分子质量', num(g.mw, 2)],
          ['相对密度（空气=1）', num(g.d, 2)],
          ['职业接触限值', g.oel ? num(g.oel, 2) + ' ppm' : '未设定'],
          ['IDLH', g.idlh ? num(g.idlh, 0) + ' ppm' : '—'],
          ['气瓶类型', window.GAS_STATE_LABEL[g.state]]
        ].map(([k, v]) => `<div class="kv-row"><span class="kv-k">${k}</span><span class="kv-v mono">${E(v)}</span></div>`).join('')}
      </div>
      <div class="haz-row"><span class="haz-key">忌配</span><span class="haz-val">${E(g.incompat)}</span></div>
      <div class="haz-row"><span class="haz-key">储存</span><span class="haz-val">${E(g.store)}</span></div>
      <div class="haz-row"><span class="haz-key">要点</span><span class="haz-val">${E(g.note)}</span></div>
      <button class="btn btn-ghost btn-block mt-sm" data-gasai="${E(g.name)}">问 AI 这份气体怎么管</button>
    </div>`;
  }

  function viewGasMix() {
    const tab = MIX_TABS.find(t => t.key === mixTab);
    const rows = mixRows[mixTab];
    const filled = rows.reduce((s, r) => s + (Number(r.p) || 0), 0);
    const rest = Math.max(0, 100 - filled);

    return `
    <div class="page-enter">
      ${masthead('气体分类', '单体性质 · 混合气氛')}

      <div class="seg seg-2">
        <button class="seg-btn" data-gastab="single">单体查询</button>
        <button class="seg-btn active" data-gastab="mix">混合计算</button>
      </div>

      <div class="seg seg-3 mt-sm" style="background:transparent;border:none;padding:0;gap:.4rem">
        ${MIX_TABS.map(t => `
          <button class="mix-tab ${mixTab === t.key ? 'active' : ''}" data-mixtab="${t.key}">${E(t.name)}</button>`).join('')}
      </div>

      ${rows.length ? `
        <p class="text-faint mono" style="font-size:.68rem;margin:.9rem .2rem .5rem">% （${E(tab.unit)}）</p>
        <div class="card">
          ${rows.map((r, k) => {
            const g = window.GASES[r.i];
            return `<div class="mix-line">
              <div class="mix-info">
                <select class="mix-gas-sel" data-mixsel="${k}">
                  ${window.GASES.map((x, i) =>
                    `<option value="${i}" ${i === r.i ? 'selected' : ''}>${E(x.name)}　${E(x.en)}</option>`).join('')}
                </select>
                <div class="mix-sub mono">${g.oel ? `OEL ${num(g.oel, 2)} ppm` : '无 OEL 数据'} · ${g.idlh ? `IDLH ${num(g.idlh, 0)}` : '无 IDLH'}</div>
              </div>
              <input class="mix-input" type="number" min="0" max="100" step="0.1" value="${r.p}" data-mixpct="${k}">
              <span class="mix-pct-sign">%</span>
              <button class="mix-del" data-mixdel="${k}">×</button>
            </div>`;
          }).join('')}
        </div>
      ` : `
        <div class="dash-empty">
          <div class="dash-empty-title">尚未添加组分</div>
          <div class="dash-empty-desc">点击下方「添加组分」开始</div>
        </div>`}

      ${rows.length ? `<div class="mix-sum">
        <div>已填比例：<b>${num(filled, 1)}%</b></div>
        <div>余量：<b>${num(rest, 1)}%</b>（按氮气计）</div>
      </div>` : ''}

      <button class="btn btn-outline btn-block" id="mixAdd">+ 添加组分</button>
      <button class="btn btn-primary btn-block mt-sm" id="mixRun">${E(tab.btn)}</button>

      <div id="mixResult"></div>
    </div>`;
  }

  function addMixRow() {
    const used = mixRows[mixTab].map(r => r.i);
    let idx = window.GASES.findIndex((g, i) => !used.includes(i));
    if (idx < 0) idx = 0;
    mixRows[mixTab].push({ i: idx, p: mixRows[mixTab].length ? 10 : 10 });
    rerenderTool();
  }

  function runMix() {
    const box = $('mixResult');
    if (!box) return;
    const rows = mixRows[mixTab].filter(r => Number(r.p) > 0);
    if (!rows.length) {
      box.innerHTML = `<div class="dash-empty mt-md"><div class="dash-empty-title">请先填写组分比例</div></div>`;
      return;
    }

    const total = rows.reduce((s, r) => s + Number(r.p), 0);
    /* 不归一化：余量按氮气计，用原始体积分数判定才符合工程习惯
       （归一化会把 10% 甲烷放大成 100%，判成「高于爆炸上限」） */
    const comps = rows.map(r => ({ gas: window.GASES[r.i], pct: Number(r.p) }));

    if (mixTab === 'tox') { box.innerHTML = calcTox(comps, total); return; }
    if (mixTab === 'corr') { box.innerHTML = calcCorr(comps, total); return; }
    box.innerHTML = calcFlame(comps, total);
  }

  function normNotice(total) {
    return Math.abs(total - 100) > 0.1 ? `<div class="notice" style="margin-top:.7rem">
      <span>已填合计 ${num(total, 1)}%，余量 ${num(Math.max(0, 100 - total), 1)}% 按氮气计，不参与反应性判定。</span></div>` : '';
  }

  function calcTox(norm, total) {
    let ti = 0, oelw = 0;
    const detail = [];
    norm.forEach(c => {
      if (c.gas.idlh) {
        const v = (c.pct * 1e4) / c.gas.idlh;
        ti += v;
        detail.push([c.gas.name, `${num(c.pct, 1)}% ÷ IDLH ${num(c.gas.idlh, 0)} ppm → ${num(v, 3)}`]);
      }
      if (c.gas.oel) oelw += (c.pct * 1e4) / c.gas.oel;
    });

    let state, tone;
    if (ti >= 1) { state = '泄漏即达 IDLH 量级'; tone = 'danger'; }
    else if (ti >= 0.1) { state = '需设固定式报警'; tone = 'warn'; }
    else if (ti > 0) { state = '相对低，仍须通风'; tone = 'safe'; }
    else { state = '无毒性数据'; tone = 'safe'; }

    return `
      ${normNotice(total)}
      <div class="result-card">
        <div class="result-head"><span class="result-title">毒性</span><span class="tag tag-${tone}">${state}</span></div>
        <div class="kv">
          <div class="kv-row kv-strong"><span class="kv-k">毒性加权指数</span><span class="kv-v mono">${num(ti, 3)}</span></div>
          <div class="kv-row"><span class="kv-k">OEL 加权指数</span><span class="kv-v mono">${num(oelw, 3)}</span></div>
        </div>
        ${detail.length ? `<div class="kv">${detail.map(([k, v]) =>
          `<div class="kv-row"><span class="kv-k">${E(k)}</span><span class="kv-v mono" style="font-size:.7rem">${E(v)}</span></div>`).join('')}</div>` : ''}
        <p class="result-note">指数 = Σ(组分体积分数 × 10⁴ ÷ 该组分 IDLH，单位 ppm)。≥ 1 表示混合物泄漏后可在短时间内达到该组分的立即危及生命浓度。</p>
      </div>
      <div class="notice"><span>毒性不可按体积分数简单线性外推，本计算仅用于判断是否需要固定式报警与呼吸防护等级。</span></div>`;
  }

  function calcCorr(norm, total) {
    const corr = norm.filter(c => c.gas.cats.includes('corrosive'));
    const strong = corr.filter(c => c.pct >= 1);

    return `
      ${normNotice(total)}
      <div class="result-card">
        <div class="result-head"><span class="result-title">腐蚀性</span>
          <span class="tag tag-${corr.length ? 'danger' : 'safe'}">${corr.length ? '有腐蚀组分' : '无腐蚀组分'}</span></div>
        ${corr.length ? `
          <div class="kv">
            ${corr.map(c => `<div class="kv-row"><span class="kv-k">${E(c.gas.name)}</span><span class="kv-v mono">${num(c.pct, 2)} %</span></div>`).join('')}
          </div>
          <p class="result-note">管路、减压阀、密封件须选耐蚀材质（PTFE / 蒙乃尔 / 镍基合金），禁用铜与普通不锈钢。${strong.length ? `其中 ${strong.map(c => E(c.gas.name)).join('、')} 占比 ≥ 1%，须按强腐蚀介质设计。` : ''}</p>
        ` : '<p class="result-note">所选组分对常规不锈钢与黄铜无明显腐蚀，仍须按供应商兼容性表核对密封件。</p>'}
      </div>
      <div class="notice"><span>腐蚀性判定依据组分是否属 GB 30000.18 皮肤腐蚀类别，混合后腐蚀性可能增强，须以实测或供应商数据为准。</span></div>`;
  }

  function calcFlame(norm, total) {
    /* 适用性校验：含氧化性组分时 GB/T 34710.3 不适用 */
    const oxidizers = norm.filter(c => c.gas.cats.includes('oxidizer'));
    if (oxidizers.length) {
      return `
        ${normNotice(total)}
        <div class="warn-card">
          <div class="warn-card-title">无法计算：含氧化性组分</div>
          <p>GB/T 34710.3 不适用于含氧化性组分的混合气体。当前组分中
            <b>${oxidizers.map(c => E(c.gas.name)).join('、')}</b> 属于助燃 / 强氧化性气体（FTSC F 位为 0、属氧化性类别），
            其存在会改变混合气的燃烧边界，不能用 Le Chatelier 法则估算。</p>
          <p class="text-faint" style="font-size:.72rem;margin-top:.5rem">如需评估，请提供各组分在目标氧浓度下的实测爆炸极限，或按供应商混合气 SDS 判定。</p>
        </div>`;
    }

    const fuels = norm.filter(c => c.gas.lfl != null);
    if (!fuels.length) {
      return `
        ${normNotice(total)}
        <div class="result-card">
          <div class="result-head"><span class="result-title">可燃性</span><span class="tag tag-safe">无可燃组分</span></div>
          <p class="result-note">混合物中不含已知可燃气体，无爆炸极限。</p>
        </div>`;
    }

    const fuelPct = fuels.reduce((s, c) => s + c.pct, 0);
    let invL = 0, invU = 0;
    fuels.forEach(c => {
      const y = c.pct / fuelPct;
      invL += y / c.gas.lfl;
      invU += y / (c.gas.ufl || 100);
    });
    const lfl = 1 / invL, ufl = 1 / invU;

    let state, tone;
    if (fuelPct < lfl) { state = '低于爆炸下限'; tone = 'safe'; }
    else if (fuelPct > ufl) { state = '高于爆炸上限'; tone = 'warn'; }
    else { state = '处于爆炸极限内'; tone = 'danger'; }

    const inert = norm.filter(c => c.gas.cats.includes('inert')).reduce((s, c) => s + c.pct, 0);

    return `
      ${normNotice(total)}
      <div class="result-card">
        <div class="result-head"><span class="result-title">可燃性</span><span class="tag tag-${tone}">${state}</span></div>
        <div class="flame-bar" style="margin-top:.6rem">
          <div class="flame-track">
            <div class="flame-zone" style="left:${Math.min(100, lfl)}%;width:${Math.max(0, Math.min(100, ufl) - Math.min(100, lfl))}%"></div>
            <div class="flame-mark" style="left:${Math.min(100, lfl)}%"><span>${num(lfl, 1)}</span></div>
            <div class="flame-mark" style="left:${Math.min(100, ufl)}%"><span>${num(ufl, 1)}</span></div>
          </div>
          <div class="flame-cap"><span>0</span><span>混合气爆炸极限（体积 %）</span><span>100</span></div>
        </div>
        <div class="kv mt-sm">
          <div class="kv-row"><span class="kv-k">可燃组分合计</span><span class="kv-v mono">${num(fuelPct, 2)} %</span></div>
          <div class="kv-row kv-strong"><span class="kv-k">混合气爆炸下限</span><span class="kv-v mono">${num(lfl, 2)} %</span></div>
          <div class="kv-row kv-strong"><span class="kv-k">混合气爆炸上限</span><span class="kv-v mono">${num(ufl, 2)} %</span></div>
          <div class="kv-row"><span class="kv-k">惰性组分</span><span class="kv-v mono">${num(inert, 2)} %</span></div>
        </div>
        <p class="result-note">按 Le Chatelier 法则估算（以空气为氧化剂）。${inert > 90 ? '惰性组分超过 90%，实际可燃性显著低于估算值，但仍须按可燃气管理。' : ''}含氧量变化会改变极限，实测以 GB/T 34710.3 为准。</p>
      </div>
      <div class="notice"><span>混合气性质不能由单一组分外推。配制、储存与使用须按混合气供应商提供的 SDS 与相容性表执行。</span></div>`;
  }

  function bindGas() {
    document.querySelectorAll('[data-gastab]').forEach(b => {
      b.addEventListener('click', () => {
        go(b.dataset.gastab === 'mix' ? '#/gas/mix' : '#/gas');
      });
    });

    const q = $('gasQ');
    if (q) {
      let t = null;
      q.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => {
          gasQuery = q.value.trim();
          rerenderTool();
          const el = $('gasQ');
          if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
        }, 220);
      });
    }

    document.querySelectorAll('[data-gasfilter]').forEach(b => {
      b.addEventListener('click', () => { gasFilter = b.dataset.gasfilter; rerenderTool(); });
    });

    document.querySelectorAll('[data-gasopen]').forEach(b => {
      b.addEventListener('click', () => {
        gasOpen = gasOpen === b.dataset.gasopen ? null : b.dataset.gasopen;
        rerenderTool();
      });
    });

    document.querySelectorAll('[data-gasai]').forEach(b => {
      b.addEventListener('click', () => {
        const g = window.GASES.find(x => x.name === b.dataset.gasai);
        if (!g) return;
        askAI(`${g.name}（${g.formula}，${g.un}，${window.GAS_STATE_LABEL[g.state]}）在实验室使用，请说明：钢瓶存放与固定要求、管路与减压阀选材、泄漏检测方式、以及一旦泄漏的处置步骤。`);
      });
    });
  }

  function bindGasMix() {
    document.querySelectorAll('[data-gastab]').forEach(b => {
      b.addEventListener('click', () => go(b.dataset.gastab === 'mix' ? '#/gas/mix' : '#/gas'));
    });

    document.querySelectorAll('[data-mixtab]').forEach(b => {
      b.addEventListener('click', () => { mixTab = b.dataset.mixtab; rerenderTool(); });
    });

    document.querySelectorAll('[data-mixsel]').forEach(sel => {
      sel.addEventListener('change', () => {
        const k = Number(sel.dataset.mixsel);
        if (mixRows[mixTab][k]) mixRows[mixTab][k].i = Number(sel.value);
        rerenderTool();
      });
    });

    document.querySelectorAll('[data-mixpct]').forEach(inp => {
      inp.addEventListener('input', () => {
        const k = Number(inp.dataset.mixpct);
        if (mixRows[mixTab][k]) mixRows[mixTab][k].p = Number(inp.value) || 0;
        const rows = mixRows[mixTab];
        const filled = rows.reduce((s, r) => s + (Number(r.p) || 0), 0);
        const box = document.querySelector('.mix-sum');
        if (box) {
          box.innerHTML = `<div>已填比例：<b>${num(filled, 1)}%</b></div><div>余量：<b>${num(Math.max(0, 100 - filled), 1)}%</b>（按氮气计）</div>`;
        }
      });
    });

    document.querySelectorAll('[data-mixdel]').forEach(b => {
      b.addEventListener('click', () => {
        mixRows[mixTab].splice(Number(b.dataset.mixdel), 1);
        rerenderTool();
      });
    });

    const add = $('mixAdd');
    if (add) add.addEventListener('click', addMixRow);

    const run = $('mixRun');
    if (run) run.addEventListener('click', runMix);
  }

  /* ============================================================
     五、配制计算器（输入即算）
     ============================================================ */

  let prepTab = 'solid';
  let prepSolid = { solute: '', M: 58.44, pct: 100, C: 0.1, V: 500 };
  let prepDil = { reagent: '', C1: 1, C2: 0.1, V2: 500 };
  let prepBuf = { idx: 0, pH: 4.76, C: 50, V: 1000 };

  const PREP_TABS = [
    { key: 'solid', name: '固体配溶液', desc: '按目标浓度与体积计算固体称量质量' },
    { key: 'dilute', name: '稀释计算', desc: 'C₁V₁ = C₂V₂ · 浓溶液稀释至目标浓度' },
    { key: 'buffer', name: '缓冲液配制', desc: 'Henderson-Hasselbalch · 按 pH 计算酸/碱形比例' }
  ];

  const ATOMIC = {
    H: 1.008, D: 2.014, B: 10.81, C: 12.011, N: 14.007, O: 15.999, F: 18.998,
    Na: 22.990, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45,
    K: 39.098, Ca: 40.078, Cr: 51.996, Mn: 54.938, Fe: 55.845, Co: 58.933, Ni: 58.693,
    Cu: 63.546, Zn: 65.38, Br: 79.904, Ag: 107.868, I: 126.904, Ba: 137.327, Pb: 207.2
  };

  /* 解析分子式，支持括号与结晶水（· 或 .） */
  function molarMass(formula) {
    if (!formula) return null;
    const clean = String(formula).replace(/\s+/g, '').replace(/[·•]/g, '.');
    const parts = clean.split('.');
    let total = 0;

    for (const part of parts) {
      const m = part.match(/^(\d*)(.+)$/);
      if (!m) return null;
      const mult = m[1] ? Number(m[1]) : 1;
      const body = m[2];
      const v = parseGroup(body);
      if (v === null) return null;
      total += v * mult;
    }
    return total > 0 ? total : null;

    function parseGroup(str) {
      let i = 0;
      const stack = [{}];
      while (i < str.length) {
        const ch = str[i];
        if (ch === '(' || ch === '[') {
          stack.push({});
          i++;
        } else if (ch === ')' || ch === ']') {
          const g = stack.pop();
          if (!g || !stack.length) return null;
          i++;
          let n = '';
          while (i < str.length && /\d/.test(str[i])) n += str[i++];
          const mult = n ? Number(n) : 1;
          Object.keys(g).forEach(k => { stack[stack.length - 1][k] = (stack[stack.length - 1][k] || 0) + g[k] * mult; });
        } else if (/[A-Z]/.test(ch)) {
          let el = ch;
          i++;
          while (i < str.length && /[a-z]/.test(str[i])) el += str[i++];
          let n = '';
          while (i < str.length && /\d/.test(str[i])) n += str[i++];
          const cnt = n ? Number(n) : 1;
          if (ATOMIC[el] === undefined) return null;
          stack[stack.length - 1][el] = (stack[stack.length - 1][el] || 0) + cnt;
        } else {
          return null;
        }
      }
      if (stack.length !== 1) return null;
      let sum = 0;
      Object.keys(stack[0]).forEach(k => { sum += ATOMIC[k] * stack[0][k]; });
      return sum;
    }
  }

  function viewPrep() {
    const tab = PREP_TABS.find(t => t.key === prepTab);

    return `
    <div class="page-enter">
      ${masthead('配制计算器', '称量 · 稀释 · 缓冲液')}
      <p class="prep-desc">${E(tab.desc)}</p>

      <div class="seg seg-3">
        ${PREP_TABS.map(t =>
          `<button class="seg-btn ${prepTab === t.key ? 'active' : ''}" data-preptab="${t.key}">${E(t.name)}</button>`).join('')}
      </div>

      <div id="prepBody">${prepBody()}</div>
    </div>`;
  }

  function prepBody() {
    if (prepTab === 'solid') return prepSolidBody();
    if (prepTab === 'dilute') return prepDiluteBody();
    return prepBufferBody();
  }

  function prepSolidBody() {
    const s = prepSolid;
    return `
      <div class="card mt-md">
        <div class="param-head">
          <span class="param-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="18" height="18"><path d="M4 6h16M4 12h16M4 18h10"/></svg>
          </span>
          <div>
            <div class="param-title">输入参数</div>
            <div class="param-sub">按目标浓度与体积反算称量质量</div>
          </div>
        </div>

        <label class="field">
          <span class="field-label">选择溶质（自动获取摩尔质量）</span>
          <select class="input" id="pSolute">
            <option value="">手动输入摩尔质量…</option>
            ${window.COMMON_SOLUTES.map(x =>
              `<option value="${E(x.formula)}" ${s.solute === x.formula ? 'selected' : ''}>${E(x.name)}（${E(x.formula)}）M = ${x.M}</option>`).join('')}
          </select>
        </label>

        <div class="sub-label">从化学品库查询</div>
        <div class="search-field">
          <input id="pLookup" placeholder="名称或 CAS，如 氯化钠 / 7647-14-5">
          <button class="search-btn" id="pLookupBtn">搜</button>
        </div>

        <label class="field" style="margin-top:.7rem">
          <span class="field-label">分子式（可自动计算 M）</span>
          <input class="input" id="pFormula" placeholder="如 NaCl、C6H12O6" value="${E(s.solute || '')}">
          <span class="field-hint" id="pFormulaHint">${s.solute ? `已按 ${E(s.solute)} 计算摩尔质量` : '输入分子式后自动计算'}</span>
        </label>

        <div class="row-2" style="margin-top:.6rem">
          <label class="field">
            <span class="field-label">摩尔质量 M（g/mol）</span>
            <div class="input-group">
              <input class="input" id="pM" type="number" step="any" value="${s.M}">
              <span class="input-unit">g/mol</span>
            </div>
          </label>
          <label class="field">
            <span class="field-label">纯度（%）</span>
            <div class="input-group">
              <input class="input" id="pPct" type="number" step="any" value="${s.pct}">
              <span class="input-unit">%</span>
            </div>
          </label>
        </div>

        <div class="row-2" style="margin-top:.6rem">
          <label class="field">
            <span class="field-label">目标浓度</span>
            <div class="input-group">
              <input class="input" id="pC" type="number" step="any" value="${s.C}">
              <span class="input-unit">mol/L</span>
            </div>
          </label>
          <label class="field">
            <span class="field-label">目标体积</span>
            <div class="input-group">
              <input class="input" id="pV" type="number" step="any" value="${s.V}">
              <span class="input-unit">mL</span>
            </div>
          </label>
        </div>
      </div>

      <div id="prepResult">${solidResult()}</div>`;
  }

  function solidResult() {
    const s = prepSolid;
    const C = Number(s.C), V = Number(s.V), M = Number(s.M), P = Number(s.pct) || 100;
    if (!C || !V || !M || !P) {
      return `<div class="dash-empty mt-md">
        <div class="dash-empty-title">填写摩尔质量、目标浓度和体积后自动计算</div>
      </div>`;
    }
    const n = C * V / 1000;
    const m = n * M / (P / 100);
    return `<div class="result-card mt-md">
      <div class="result-head"><span class="result-title">称量结果</span><span class="tag tag-safe">实时计算</span></div>
      <div class="kv">
        <div class="kv-row"><span class="kv-k">物质的量 n</span><span class="kv-v mono">${sig(n, 4)} mol</span></div>
        <div class="kv-row"><span class="kv-k">理论质量（100% 纯度）</span><span class="kv-v mono">${sig(n * M, 4)} g</span></div>
        <div class="kv-row kv-strong"><span class="kv-k">实际称取（纯度 ${num(P, 1)}%）</span><span class="kv-v mono">${sig(m, 4)} g</span></div>
      </div>
      <p class="result-note">称取 ${sig(m, 4)} g，先用约 ${sig(V * 0.8, 3)} mL 溶剂溶解，再定容至 ${num(V, 1)} mL。若试剂含结晶水，摩尔质量须按水合物重算。</p>
    </div>`;
  }

  function prepDiluteBody() {
    const d = prepDil;
    return `
      <div class="card mt-md">
        <div class="param-head">
          <span class="param-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="18" height="18"><path d="M8 3h8M12 3v6M9 21h6a2 2 0 0 0 2-2v-3a4 4 0 0 0-8 0v3a2 2 0 0 0 2 2Z"/></svg>
          </span>
          <div>
            <div class="param-title">输入参数 · C₁V₁ = C₂V₂</div>
            <div class="param-sub">常用浓酸 / 浓碱快选（可选）</div>
          </div>
        </div>

        <label class="field">
          <span class="field-label">常用浓酸 / 浓碱快选（可选）</span>
          <select class="input" id="dReagent">
            <option value="">手动输入初始浓度…</option>
            ${window.CONCENTRATED_REAGENTS.map(x =>
              `<option value="${E(x.name)}" ${d.reagent === x.name ? 'selected' : ''}>${E(x.name)} · ${x.pct}% · 约 ${x.c} mol/L</option>`).join('')}
          </select>
        </label>

        <div class="row-2" style="margin-top:.6rem">
          <label class="field">
            <span class="field-label">初始浓度 C₁（mol/L）</span>
            <div class="input-group">
              <input class="input" id="dC1" type="number" step="any" value="${d.C1}">
              <span class="input-unit">mol/L</span>
            </div>
          </label>
          <label class="field">
            <span class="field-label">目标浓度 C₂（mol/L）</span>
            <div class="input-group">
              <input class="input" id="dC2" type="number" step="any" value="${d.C2}">
              <span class="input-unit">mol/L</span>
            </div>
          </label>
        </div>

        <label class="field" style="margin-top:.6rem">
          <span class="field-label">目标体积 V₂</span>
          <div class="input-group">
            <input class="input" id="dV2" type="number" step="any" value="${d.V2}">
            <span class="input-unit">mL</span>
          </div>
        </label>
      </div>

      <div id="prepResult">${diluteResult()}</div>`;
  }

  function diluteResult() {
    const d = prepDil;
    const C1 = Number(d.C1), C2 = Number(d.C2), V2 = Number(d.V2);
    if (!C1 || !C2 || !V2 || C1 <= C2) {
      return `<div class="dash-empty mt-md">
        <div class="dash-empty-title">填写初始浓度、目标浓度和体积后自动计算</div>
        ${C1 && C2 && C1 <= C2 ? '<div class="dash-empty-desc">初始浓度须大于目标浓度</div>' : ''}
      </div>`;
    }
    const V1 = C2 * V2 / C1;
    const reagent = window.CONCENTRATED_REAGENTS.find(x => x.name === d.reagent);
    const acidHint = reagent && /酸/.test(reagent.name)
      ? `　稀释 ${reagent.name} 时须将酸缓慢加入水中，边加边搅拌并冷却，严禁反向。`
      : '';

    return `<div class="result-card mt-md">
      <div class="result-head"><span class="result-title">取液结果</span><span class="tag tag-safe">实时计算</span></div>
      <div class="kv">
        <div class="kv-row"><span class="kv-k">稀释倍数</span><span class="kv-v mono">${sig(C1 / C2, 3)} ×</span></div>
        <div class="kv-row kv-strong"><span class="kv-k">需取母液 V₁</span><span class="kv-v mono">${sig(V1, 4)} mL</span></div>
        <div class="kv-row"><span class="kv-k">需加溶剂</span><span class="kv-v mono">${sig(V2 - V1, 4)} mL</span></div>
      </div>
      <p class="result-note">量取 ${sig(V1, 4)} mL 母液，加溶剂定容至 ${num(V2, 1)} mL。${acidHint}</p>
    </div>`;
  }

  function prepBufferBody() {
    const b = window.BUFFERS[prepBuf.idx];
    return `
      <div class="card mt-md">
        <div class="param-head">
          <span class="param-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="18" height="18"><path d="M6 3h12v6l-4 6v6H10v-6L6 9V3Z"/><path d="M9 21h6"/></svg>
          </span>
          <div>
            <div class="param-title">Henderson-Hasselbalch 方程</div>
            <div class="param-sub">缓冲体系</div>
          </div>
        </div>

        <label class="field">
          <span class="field-label">缓冲体系</span>
          <select class="input" id="bSel">
            ${window.BUFFERS.map((x, i) =>
              `<option value="${i}" ${i === prepBuf.idx ? 'selected' : ''}>${E(x.name)}（pKa ${x.pka}）</option>`).join('')}
          </select>
        </label>

        <div class="row-2" style="margin-top:.6rem">
          <label class="field">
            <span class="field-label">目标 pH</span>
            <input class="input" id="bPH" type="number" step="0.01" min="0" max="14" value="${prepBuf.pH}">
            <span class="field-hint">适用范围 ${b.range}</span>
          </label>
          <label class="field">
            <span class="field-label">pKa</span>
            <input class="input" id="bPka" type="number" step="0.01" value="${b.pka}">
            <span class="field-hint">随温度变化，可手改</span>
          </label>
        </div>

        <div class="row-2" style="margin-top:.6rem">
          <label class="field">
            <span class="field-label">总浓度</span>
            <div class="input-group">
              <input class="input" id="bC" type="number" step="any" value="${prepBuf.C}">
              <span class="input-unit">mM</span>
            </div>
          </label>
          <label class="field">
            <span class="field-label">目标体积</span>
            <div class="input-group">
              <input class="input" id="bV" type="number" step="any" value="${prepBuf.V}">
              <span class="input-unit">mL</span>
            </div>
          </label>
        </div>
      </div>

      <div id="prepResult">${bufferResult()}</div>`;
  }

  function bufferResult() {
    const b = window.BUFFERS[prepBuf.idx];
    const pH = Number(prepBuf.pH), pka = Number(prepBuf.pka), C = Number(prepBuf.C), V = Number(prepBuf.V);
    if (!isFinite(pH) || !isFinite(pka) || !C || !V) {
      return `<div class="dash-empty mt-md">
        <div class="dash-empty-title">选择缓冲体系并填写 pH、总浓度和体积后自动计算</div>
      </div>`;
    }
    const r = Math.pow(10, pH - pka);
    const fBase = r / (1 + r);
    const n = C * V / 1000; /* mmol */
    const mA = n * (1 - fBase) * b.acid.mw / 1000;
    const mB = n * fBase * b.base.mw / 1000;

    const range = b.range.split('–').map(x => parseFloat(x));
    const outside = pH < range[0] || pH > range[1];

    return `
      ${outside ? `<div class="notice" style="margin-top:.8rem">
        <span>目标 pH 超出该体系有效缓冲范围（${b.range}），缓冲能力会很弱，建议更换体系。</span></div>` : ''}
      <div class="result-card mt-md">
        <div class="result-head"><span class="result-title">配比结果</span>
          <span class="tag tag-${outside ? 'warn' : 'safe'}">${outside ? '超出范围' : '范围内'}</span></div>
        <div class="kv">
          <div class="kv-row"><span class="kv-k">[碱] / [酸]</span><span class="kv-v mono">${sig(r, 3)} : 1</span></div>
          <div class="kv-row"><span class="kv-k">碱占比</span><span class="kv-v mono">${num(fBase * 100, 1)} %</span></div>
          <div class="kv-row kv-strong"><span class="kv-k">${E(b.acid.name)}</span><span class="kv-v mono">${sig(mA, 4)} g</span></div>
          <div class="kv-row kv-strong"><span class="kv-k">${E(b.base.name)}</span><span class="kv-v mono">${sig(mB, 4)} g</span></div>
        </div>
        <p class="result-note">称取 ${E(b.acid.name)} ${sig(mA, 4)} g 与 ${E(b.base.name)} ${sig(mB, 4)} g，溶于约 ${sig(V * 0.8, 3)} mL 水，校 pH 后定容至 ${num(V, 1)} mL。· ${E(b.note)}</p>
      </div>`;
  }

  function bindPrep() {
    document.querySelectorAll('[data-preptab]').forEach(b => {
      b.addEventListener('click', () => { prepTab = b.dataset.preptab; rerenderTool(); });
    });

    if (prepTab === 'solid') {
      const sel = $('pSolute');
      if (sel) sel.addEventListener('change', () => {
        const f = sel.value;
        if (!f) { prepSolid.solute = ''; return; }
        const s = window.COMMON_SOLUTES.find(x => x.formula === f);
        if (s) {
          prepSolid.solute = s.formula;
          prepSolid.M = s.M;
          rerenderTool();
        }
      });

      const f = $('pFormula');
      if (f) f.addEventListener('input', () => {
        const v = f.value.trim();
        prepSolid.solute = v;
        const M = molarMass(v);
        const hint = $('pFormulaHint');
        if (M) {
          prepSolid.M = Number(M.toFixed(2));
          const mi = $('pM');
          if (mi) mi.value = prepSolid.M;
          if (hint) hint.textContent = `已按 ${v} 计算：M = ${prepSolid.M}`;
        } else if (v) {
          if (hint) hint.textContent = '无法解析该分子式，请手动填写摩尔质量';
        } else {
          if (hint) hint.textContent = '输入分子式后自动计算';
        }
        updatePrepResult();
      });

      ['pM', 'pPct', 'pC', 'pV'].forEach(id => {
        const el = $(id);
        if (!el) return;
        el.addEventListener('input', () => {
          if (id === 'pM') prepSolid.M = Number(el.value);
          if (id === 'pPct') prepSolid.pct = Number(el.value);
          if (id === 'pC') prepSolid.C = Number(el.value);
          if (id === 'pV') prepSolid.V = Number(el.value);
          updatePrepResult();
        });
      });

      const btn = $('pLookupBtn');
      const inp = $('pLookup');
      if (btn && inp) btn.addEventListener('click', () => lookupSolute(inp.value.trim()));
      if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') lookupSolute(inp.value.trim()); });
    }

    if (prepTab === 'dilute') {
      const sel = $('dReagent');
      if (sel) sel.addEventListener('change', () => {
        const name = sel.value;
        prepDil.reagent = name;
        const r = window.CONCENTRATED_REAGENTS.find(x => x.name === name);
        if (r) { prepDil.C1 = r.c; rerenderTool(); }
      });

      ['dC1', 'dC2', 'dV2'].forEach(id => {
        const el = $(id);
        if (!el) return;
        el.addEventListener('input', () => {
          if (id === 'dC1') prepDil.C1 = Number(el.value);
          if (id === 'dC2') prepDil.C2 = Number(el.value);
          if (id === 'dV2') prepDil.V2 = Number(el.value);
          updatePrepResult();
        });
      });
    }

    if (prepTab === 'buffer') {
      const sel = $('bSel');
      if (sel) sel.addEventListener('change', () => {
        prepBuf.idx = Number(sel.value);
        const b = window.BUFFERS[prepBuf.idx];
        prepBuf.pH = b.pka;
        prepBuf.pka = b.pka;
        rerenderTool();
      });

      const ph = $('bPH');
      if (ph) ph.addEventListener('input', () => { prepBuf.pH = Number(ph.value); updatePrepResult(); });
      const pka = $('bPka');
      if (pka) pka.addEventListener('input', () => { prepBuf.pka = Number(pka.value); updatePrepResult(); });
      const c = $('bC');
      if (c) c.addEventListener('input', () => { prepBuf.C = Number(c.value); updatePrepResult(); });
      const v = $('bV');
      if (v) v.addEventListener('input', () => { prepBuf.V = Number(v.value); updatePrepResult(); });
    }
  }

  function updatePrepResult() {
    const box = $('prepResult');
    if (!box) return;
    if (prepTab === 'solid') box.innerHTML = solidResult();
    else if (prepTab === 'dilute') box.innerHTML = diluteResult();
    else box.innerHTML = bufferResult();
  }

  async function lookupSolute(q) {
    if (!q) return;
    const hint = $('pFormulaHint');

    /* 先查本地溶质表 */
    const local = window.COMMON_SOLUTES.find(x =>
      x.name.includes(q) || x.formula.toLowerCase() === q.toLowerCase());
    if (local) {
      prepSolid.solute = local.formula;
      prepSolid.M = local.M;
      rerenderTool();
      return;
    }

    /* 再查在线（PubChem） */
    if (hint) hint.textContent = '在线检索中…';
    try {
      const cid = await window.PubChem.find(q);
      if (!cid) {
        if (hint) hint.textContent = '未检索到该物质，请手动填写摩尔质量';
        return;
      }
      const d = await window.PubChem.detail(cid);
      if (d && d.mw) {
        prepSolid.solute = d.formula || q;
        prepSolid.M = Number(Number(d.mw).toFixed(2));
        rerenderTool();
      } else {
        if (hint) hint.textContent = '在线记录缺少分子量，请手动填写';
      }
    } catch (e) {
      if (hint) hint.textContent = '在线检索失败：' + e.message;
    }
  }

  /* ============================================================
     六、管制化学品
     ============================================================ */

  let ctrlTab = 'precursor';
  let ctrlGroup = 'all';
  let ctrlQuery = '';

  const CTRL_TITLE = {
    precursor: '易制毒化学品',
    explosive: '易制爆危险化学品',
    highlytoxic: '剧毒化学品',
    narcotic: '精麻类化学品',
    hazardous: '危险化学品（一般管控）'
  };
  const ctrlTitle = list => CTRL_TITLE[list.key] || list.name;

  function viewControl() {
    const list = window.CONTROL_LISTS.find(l => l.key === ctrlTab) || window.CONTROL_LISTS[0];
    const lazy = list.lazy && !ctrlQuery;

    return `
    <div class="page-enter">
      ${masthead('管制化学品', '易制毒 · 易制爆 · 剧毒 · 精麻 · 危化')}

      <div class="ctrl-tabs">
        ${window.CONTROL_LISTS.map(l =>
          `<button class="ctrl-tab ${l.key === ctrlTab ? 'active' : ''}" data-ctrltab="${l.key}">${E(l.name)}</button>`).join('')}
      </div>

      <div class="ctrl-intro">
        <div class="ctrl-intro-title">${E(ctrlTitle(list))}</div>
        <p>${E(list.req)}</p>
        <div class="ctrl-basis">法定依据：${E(list.basis)}</div>
      </div>

      <div class="search-field" style="margin-top:.8rem">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="15" height="15"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="ctrlQ" type="search" placeholder="在当前分类中搜索化学品名称或 CAS 号…" value="${E(ctrlQuery)}" autocomplete="off">
      </div>

      <div class="pill-row mt-sm">
        <button class="pill ${ctrlGroup === 'all' ? 'active' : ''}" data-ctrlgroup="all">全部</button>
        ${list.groups.map(g =>
          `<button class="pill ${ctrlGroup === g.key ? 'active' : ''}" data-ctrlgroup="${g.key}">${E(g.name)}</button>`).join('')}
      </div>

      <div id="ctrlBody">${lazy ? lazyHint(list) : ctrlListHtml(list)}</div>
    </div>`;
  }

  function lazyHint(list) {
    return `<div class="dash-empty mt-md">
      <div class="dash-empty-title">危险化学品目录条目较多</div>
      <div class="dash-empty-desc">请输入名称或 CAS 号后开始搜索。本库收录 ${list.items.length} 条实验室高频品种，官方目录共 ${list.officialTotal} 种。</div>
    </div>`;
  }

  function ctrlListHtml(list) {
    const q = ctrlQuery.trim().toLowerCase();
    let items = list.items;

    if (ctrlGroup !== 'all') items = items.filter(it => it.cls === ctrlGroup);

    if (q) {
      items = items.filter(it =>
        it.name.toLowerCase().includes(q) ||
        (it.cas || '').toLowerCase().includes(q) ||
        (it.alias || '').toLowerCase().includes(q) ||
        (it.en || '').toLowerCase().includes(q));
    }

    const groupName = k => {
      const g = list.groups.find(x => x.key === k);
      return g ? g.name : k;
    };

    if (!items.length) {
      return `<div class="dash-empty mt-md">
        <div class="dash-empty-title">${q ? `本库未收录「${E(ctrlQuery)}」` : '该分类下暂无条目'}</div>
        <div class="dash-empty-desc">本库收录 ${list.items.length} 条 / 官方目录 ${list.officialTotal} 种，未收录不代表不受管制，请查官方名录原文。</div>
      </div>`;
    }

    const shown = items.slice(0, 100);
    const more = items.length > 100;

    return `
      <p class="text-faint mono" style="font-size:.68rem;margin:.8rem .2rem .5rem">
        共 ${items.length} 条${more ? '（仅显示前 100 条，请缩小搜索范围）' : ''}
      </p>
      <div class="list">
        ${shown.map(it => `
          <div class="ctrl-item">
            <div class="ctrl-item-head">
              <span class="ctrl-name">${E(it.name)}</span>
              <span class="ctrl-arrow">›</span>
            </div>
            ${it.en ? `<div class="ctrl-en">${E(it.en)}</div>` : ''}
            ${it.alias && it.alias !== '—' ? `<div class="ctrl-alias">别名：${E(it.alias)}</div>` : ''}
            <div class="ctrl-meta">
              <span>CAS ${E(it.cas || '—')}</span>
              <span class="ctrl-cls">${E(groupName(it.cls))}</span>
              ${it.hazard ? `<span>${E(it.hazard)}</span>` : ''}
            </div>
            ${it.warn ? `<div class="ctrl-warn">${E(it.warn)}</div>` : ''}
            ${(it.tags || []).length ? `<div class="tags" style="margin-top:.4rem">
              ${it.tags.map(t => `<span class="tag tag-solid">🔒 ${E(t)}制度</span>`).join('')}
            </div>` : ''}
          </div>`).join('')}
      </div>
      <p class="text-faint" style="font-size:.66rem;text-align:center;margin-top:1rem;line-height:1.7">
        本库收录 ${list.items.length} 条 / 官方目录 ${list.officialTotal} 种<br>判定以现行官方名录为准
      </p>`;
  }

  function bindControl() {
    document.querySelectorAll('[data-ctrltab]').forEach(b => {
      b.addEventListener('click', () => {
        ctrlTab = b.dataset.ctrltab;
        ctrlGroup = 'all';
        ctrlQuery = '';
        rerenderTool();
      });
    });

    document.querySelectorAll('[data-ctrlgroup]').forEach(b => {
      b.addEventListener('click', () => { ctrlGroup = b.dataset.ctrlgroup; rerenderTool(); });
    });

    const q = $('ctrlQ');
    if (q) {
      let t = null;
      q.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => {
          ctrlQuery = q.value.trim();
          const list = window.CONTROL_LISTS.find(l => l.key === ctrlTab);
          const body = $('ctrlBody');
          if (body && list) body.innerHTML = (list.lazy && !ctrlQuery) ? lazyHint(list) : ctrlListHtml(list);
          const el = $('ctrlQ');
          if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
        }, 200);
      });
    }
  }

  /* ============================================================
     路由注册
     ============================================================ */

  function rerenderTool() {
    const el = $('view');
    if (!el) return;
    el.innerHTML = window.TOOLS_ROUTE(location.hash);
    window.bindToolPage(location.hash);
    if (window.__syncFoot) window.__syncFoot();
  }

  /* 从别的页面「新进入」新建查询时清空上次选择。
     路由跳转靠 hashchange 打标记：本文件的监听先于 app.js 注册，
     所以标记一定在 app.js 触发渲染之前置好。同一路由内的重渲染不会打标记。 */
  let enterIncompatNew = false;
  window.addEventListener('hashchange', () => {
    const p = (location.hash || '').replace(/^#\//, '').split('/');
    if (p[0] === 'incompat' && p[1] === 'new') enterIncompatNew = true;
  });

  window.TOOLS_ROUTE = function (hash) {
    const T1 = window.__TOOLS1;
    const parts = (hash || '').replace(/^#\//, '').split('/');
    const root = parts[0];

    if (root === 'incompat') {
      if (parts[1] === 'new') {
        if (enterIncompatNew) {
          enterIncompatNew = false;
          if (window.__resetIncompat) window.__resetIncompat();
        }
        return T1.viewIncompatNew();
      }
      return T1.viewIncompat();
    }
    if (root === 'risk') {
      if (parts[1] === 'p' && parts[2]) return T1.viewRiskProject(parts[2]);
      if (parts[1] === 'new' && parts[2]) return T1.viewRiskNew(parts[2]);
      return T1.viewRisk();
    }
    if (root === 'waste') {
      return parts[1] === 'result' ? T1.viewWasteResult() : T1.viewWaste();
    }
    if (root === 'gas') {
      return parts[1] === 'mix' ? viewGasMix() : viewGas();
    }
    if (root === 'prep') return viewPrep();
    if (root === 'control') return viewControl();

    return '<div class="page-enter"><div class="dash-empty"><div class="dash-empty-title">页面不存在</div></div></div>';
  };

  window.bindToolPage = function (hash) {
    const T1 = window.__TOOLS1;
    const parts = (hash || '').replace(/^#\//, '').split('/');
    const root = parts[0];

    if (root === 'incompat') {
      return parts[1] === 'new' ? T1.bindIncompatNew() : T1.bindIncompat();
    }
    if (root === 'risk') {
      if (parts[1] === 'p' && parts[2]) return T1.bindRiskProject(parts[2]);
      if (parts[1] === 'new' && parts[2]) return T1.bindRiskNew(parts[2]);
      return T1.bindRisk();
    }
    if (root === 'waste') {
      return parts[1] === 'result' ? T1.bindWasteResult() : T1.bindWaste();
    }
    if (root === 'gas') {
      return parts[1] === 'mix' ? bindGasMix() : bindGas();
    }
    if (root === 'prep') return bindPrep();
    if (root === 'control') return bindControl();
  };

})();
