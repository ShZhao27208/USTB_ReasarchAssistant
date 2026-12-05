/* ============================================================
   贝壳研助手 · 六个查询工具的实现
   禁忌 / 实验风险 / 危废 / 气体 / 配制 / 管制
   全部本地计算，不依赖网络；AI 仅作为可选深化
   ============================================================ */

(function () {

  /* ---------- 基础 ---------- */
  const $ = id => document.getElementById(id);

  const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  /* 数字格式化：去掉无意义的尾零 */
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

  function masthead(title, sub) {
    return `<div class="masthead" style="padding-top:1.1rem">
      <h1>${E(title)}</h1><p>${E(sub)}</p></div>`;
  }

  function seg(items, active, attr) {
    return `<div class="seg">${items.map(i => `
      <button class="seg-btn ${i.key === active ? 'active' : ''}" data-${attr}="${i.key}">${E(i.name)}</button>
    `).join('')}</div>`;
  }

  function field(label, control, hint) {
    return `<label class="field">
      <span class="field-label">${label}</span>
      ${control}
      ${hint ? `<span class="field-hint">${hint}</span>` : ''}
    </label>`;
  }

  const levelTag = (level, map) => {
    const m = map[level] || map.none;
    return `<span class="tag tag-${m.tone}">${m.text}</span>`;
  };

  const savePlan = (title, content, source) => {
    window.Store.plans.add({ title, content, source });
  };

  const askAI = (prompt) => {
    try { sessionStorage.setItem('bky_pending', prompt); } catch (e) {}
    location.hash = '#/ai';
  };

  /* ============================================================
     一、配伍禁忌
     ============================================================ */

  let incMode = 'chem';
  let incA = 0, incB = 1;

  function viewIncompat() {
    const chems = window.INCOMPAT_CHEMS;
    const opt = (sel) => chems.map((c, i) =>
      `<option value="${i}" ${i === sel ? 'selected' : ''}>${E(c.name)}</option>`).join('');
    const cats = window.INCOMPAT_CATS;
    const catOpt = (sel) => cats.map((c, i) =>
      `<option value="${i}" ${i === sel ? 'selected' : ''}>${E(c.name)}</option>`).join('');

    return `
    <div class="page-enter">
      ${masthead('配伍禁忌', '两两判断 · 存储隔离')}

      ${seg([
        { key: 'chem', name: '按物质' },
        { key: 'cat', name: '按类别' }
      ], incMode, 'incmode')}

      <div class="card mt-md" id="incPanel">
        <div class="${incMode === 'chem' ? '' : 'hidden'}" id="incChem">
          <div class="row" style="gap:.5rem">
            <div style="flex:1">
              ${field('物质 A', `<select class="input" id="incSelA">${opt(incA)}</select>`)}
            </div>
            <button class="swap-btn" id="incSwap" title="交换">⇄</button>
            <div style="flex:1">
              ${field('物质 B', `<select class="input" id="incSelB">${opt(incB)}</select>`)}
            </div>
          </div>
        </div>
        <div class="${incMode === 'cat' ? '' : 'hidden'}" id="incCat">
          <div class="row" style="gap:.5rem">
            <div style="flex:1">
              ${field('类别 A', `<select class="input" id="incCatA">${catOpt(0)}</select>`)}
            </div>
            <span class="swap-btn" style="border:none;background:none">×</span>
            <div style="flex:1">
              ${field('类别 B', `<select class="input" id="incCatB">${catOpt(3)}</select>`)}
            </div>
          </div>
        </div>
        <button class="btn btn-primary btn-block mt-sm" id="incRun">判断相容性</button>
      </div>

      <div id="incResult"></div>

      <div class="section-head">
        <h2>最近判断</h2><span class="section-line"></span>
      </div>
      <div id="incRecent"></div>

      <div class="notice">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
        <span>规则依据 GB 15603 与常见配伍禁忌整理，覆盖 ${window.INCOMPAT_CHEMS.length} 种常用试剂。未命中不代表可混放，须以本单位化学品清单与 SDS 复核。</span>
      </div>
    </div>`;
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

  function renderVerdict(pairLabel, res, extras) {
    const meta = window.INCOMPAT_LEVELS[res.level] || window.INCOMPAT_LEVELS.none;
    return `
      <div class="verdict verdict-${res.level}">
        <div class="verdict-top">
          <span class="verdict-badge">${meta.text}</span>
          <span class="verdict-pair">${E(pairLabel)}</span>
        </div>
        <p class="verdict-why">${E(res.why)}</p>
        <div class="verdict-how"><b>处置</b>${E(res.how)}</div>
      </div>
      ${extras || ''}`;
  }

  function runIncompat() {
    const box = $('incResult');
    if (!box) return;

    if (incMode === 'chem') {
      const a = window.INCOMPAT_CHEMS[Number($('incSelA').value)];
      const b = window.INCOMPAT_CHEMS[Number($('incSelB').value)];
      if (a === b) {
        box.innerHTML = `<div class="verdict verdict-caution">
          <div class="verdict-top"><span class="verdict-badge">同一物质</span></div>
          <p class="verdict-why">请选择两种不同的物质。</p></div>`;
        return;
      }
      const res = evalPair(a, b);
      const extras = `<div class="card mt-sm">
        <div class="card-title" style="font-size:.84rem">存放建议</div>
        <div class="kv mt-sm">
          <div class="kv-row"><span class="kv-k">${E(a.name)}</span><span class="kv-v">${E(a.store)}</span></div>
          <div class="kv-row"><span class="kv-k">${E(b.name)}</span><span class="kv-v">${E(b.store)}</span></div>
        </div>
      </div>`;
      box.innerHTML = renderVerdict(`${a.name} × ${b.name}`, res, extras);
      pushRecent(`${a.name} × ${b.name}`, res.level);
    } else {
      const ca = window.INCOMPAT_CATS[Number($('incCatA').value)];
      const cb = window.INCOMPAT_CATS[Number($('incCatB').value)];
      if (ca.key === cb.key) {
        box.innerHTML = `<div class="verdict verdict-caution">
          <div class="verdict-top"><span class="verdict-badge">同一类别</span></div>
          <p class="verdict-why">请选择两个不同的类别。</p></div>`;
        return;
      }
      const hits = window.INCOMPAT_RULES.filter(r =>
        (r.a === ca.key && r.b === cb.key) || (r.a === cb.key && r.b === ca.key));
      let res;
      if (!hits.length) {
        res = {
          level: 'none',
          why: `${ca.name} 与 ${cb.name} 之间没有直接的类别级禁忌规则。`,
          how: '类别判断只覆盖共性风险。具体物质可能因浓度、官能团差异而不同，建议改用「按物质」再判一次。'
        };
      } else {
        const order = { ban: 0, high: 1, caution: 2 };
        hits.sort((x, y) => order[x.level] - order[y.level]);
        res = hits[0];
      }
      box.innerHTML = renderVerdict(`${ca.name} × ${cb.name}`, res, '');
      pushRecent(`${ca.name} × ${cb.name}`, res.level);
    }
    renderRecent();
  }

  const RECENT_KEY = 'bky_incompat_recent';
  function pushRecent(label, level) {
    let list = [];
    try { list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch (e) {}
    list = list.filter(x => x.label !== label);
    list.unshift({ label, level, ts: Date.now() });
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 20))); } catch (e) {}
  }

  function renderRecent() {
    const box = $('incRecent');
    if (!box) return;
    let list = [];
    try { list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch (e) {}
    if (!list.length) {
      box.innerHTML = `<p class="text-faint" style="font-size:.72rem;font-family:var(--mono)">尚无记录</p>`;
      return;
    }
    box.innerHTML = `<div class="mini-list">${list.slice(0, 8).map(x => {
      const m = window.INCOMPAT_LEVELS[x.level] || window.INCOMPAT_LEVELS.none;
      return `<div class="mini-item">
        <span class="dot dot-${m.tone}"></span>
        <span class="mini-label">${E(x.label)}</span>
        <span class="mini-tag">${m.text}</span>
      </div>`;
    }).join('')}</div>`;
  }

  function bindIncompat() {
    document.querySelectorAll('[data-incmode]').forEach(b => {
      b.addEventListener('click', () => {
        incMode = b.dataset.incmode;
        document.querySelectorAll('[data-incmode]').forEach(x => x.classList.toggle('active', x === b));
        $('incChem').classList.toggle('hidden', incMode !== 'chem');
        $('incCat').classList.toggle('hidden', incMode !== 'cat');
        $('incResult').innerHTML = '';
      });
    });
    const sw = $('incSwap');
    if (sw) sw.addEventListener('click', () => {
      const a = $('incSelA'), b = $('incSelB');
      const t = a.value; a.value = b.value; b.value = t;
    });
    const run = $('incRun');
    if (run) run.addEventListener('click', runIncompat);
    renderRecent();
  }

  /* ============================================================
     二、实验风险分析
     ============================================================ */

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

  const riskState = { name: '', chems: [], ops: [], scale: 's2', vent: 'hood' };

  function viewRisk() {
    const chems = window.INCOMPAT_CHEMS;
    return `
    <div class="page-enter">
      ${masthead('实验风险分析', '操作前识别 · 生成防护方案')}

      <div class="card">
        ${field('实验名称', `<input class="input" id="rkName" placeholder="例：乙酰氯酯化反应" value="${E(riskState.name)}">`)}
        <div class="field" style="margin-top:.7rem">
          <span class="field-label">涉及化学品 <em class="field-count" id="rkChemCount">${riskState.chems.length}</em></span>
          <div class="pick-box" id="rkChems">
            ${chems.map(c => `<button class="chip ${riskState.chems.includes(c.name) ? 'active' : ''}" data-rkchem="${E(c.name)}">${E(c.name)}</button>`).join('')}
          </div>
        </div>
        <div class="field" style="margin-top:.7rem">
          <span class="field-label">操作类型</span>
          <div class="pick-box" id="rkOps">
            ${OPS.map(o => `<button class="chip ${riskState.ops.includes(o.key) ? 'active' : ''}" data-rkop="${o.key}">${o.name}</button>`).join('')}
          </div>
        </div>
        <div class="field" style="margin-top:.7rem">
          <span class="field-label">投料规模</span>
          <div class="pick-row" id="rkScale">
            ${SCALES.map(s => `<button class="chip ${riskState.scale === s.key ? 'active' : ''}" data-rkscale="${s.key}">${s.name}</button>`).join('')}
          </div>
        </div>
        <div class="field" style="margin-top:.7rem">
          <span class="field-label">通风条件</span>
          <div class="pick-row" id="rkVent">
            ${VENTS.map(v => `<button class="chip ${riskState.vent === v.key ? 'active' : ''}" data-rkvent="${v.key}">${v.name}</button>`).join('')}
          </div>
        </div>
        <button class="btn btn-primary btn-block mt-md" id="rkRun">生成风险报告</button>
      </div>

      <div id="rkResult"></div>
    </div>`;
  }

  const CHEM_TAG_W = {
    oxidizer: 3, waterReactive: 3, cyanide: 3, azide: 3, toxic: 2, acid: 2,
    base: 1, flammable: 2, halogenated: 1, peroxideFormer: 1, heavyMetal: 1,
    corrosive: 2, reducer: 1, sulfide: 2
  };

  function analyzeRisk() {
    const picked = window.INCOMPAT_CHEMS.filter(c => riskState.chems.includes(c.name));
    const ops = OPS.filter(o => riskState.ops.includes(o.key));
    const scale = SCALES.find(s => s.key === riskState.scale);
    const vent = VENTS.find(v => v.key === riskState.vent);

    /* 标签汇总 */
    const tags = new Set();
    picked.forEach(c => c.tags.forEach(t => tags.add(t)));
    const has = t => tags.has(t);

    /* 打分 */
    let score = 0;
    picked.forEach(c => c.tags.forEach(t => { if (CHEM_TAG_W[t]) score += CHEM_TAG_W[t] / Math.max(2, c.tags.length); }));
    ops.forEach(o => { score += o.w; });
    if (ops.some(o => o.key === 'heat') && has('flammable')) score += 2;
    if (ops.some(o => o.key === 'grind') && has('oxidizer')) score += 2;
    if (ops.some(o => o.key === 'heat') && has('peroxideFormer')) score += 1;
    score += scale.w + vent.w;
    score = Math.round(score);

    const level = score >= 12 ? 'high' : score >= 6 ? 'mid' : 'low';
    const levelText = { high: '高风险', mid: '中等风险', low: '低风险' }[level];

    /* 危害条目 */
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

    /* 工程控制 */
    const eng = [];
    if (vent.key === 'none') eng.push(['禁止操作', '涉及挥发性或有害试剂时，无排风条件下不得开展。', 'danger']);
    if (has('volatile') || has('flammable') || has('toxic') || has('acid') || has('corrosive')) {
      eng.push(['通风橱', vent.key === 'hood' ? '必须在通风橱内操作，柜门高度 ≤ 30 cm。' : '当前为局部排风，建议升级为通风橱。', vent.key === 'hood' ? 'safe' : 'warn']);
    }
    if (has('waterReactive')) eng.push(['惰性气氛', '使用 Schlenk 线或手套箱；现场备干砂，严禁用水与 CO₂ 灭火器。', 'warn']);
    if (ops.some(o => o.key === 'pressure')) eng.push(['防爆挡板', '加压操作须使用防爆挡板，人员侧向操作。', 'warn']);
    if (ops.some(o => o.key === 'vacuum')) eng.push(['防倒吸', '抽真空前确认玻璃器皿无裂纹，使用防倒吸装置。', 'safe']);

    /* PPE 四项 */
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

    /* 应急处置 */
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
    if (vent.key === 'none') approval.push('无排风条件下不得开展，须先整改通风。');

    const name = riskState.name.trim() || '未命名实验';

    const html = `
      <div class="risk-head risk-${level}">
        <div>
          <div class="risk-name">${E(name)}</div>
          <div class="risk-meta">${picked.length} 种试剂 · ${ops.length} 项操作 · ${scale.name} · ${vent.name}</div>
        </div>
        <div class="risk-score">
          <span class="risk-num">${score}</span>
          <span class="risk-level">${levelText}</span>
        </div>
      </div>

      <div class="section-head"><h2>主要危害</h2><span class="count">${hazards.length}</span><span class="section-line"></span></div>
      <div class="card">
        ${hazards.length ? hazards.map(([k, v]) => `
          <div class="haz-row"><span class="haz-key">${E(k)}</span><span class="haz-val">${E(v)}</span></div>`).join('')
          : '<p class="text-faint" style="font-size:.78rem">未选择化学品，仅按操作与规模评估。</p>'}
      </div>

      <div class="section-head"><h2>工程控制</h2><span class="section-line"></span></div>
      <div class="card">
        ${eng.map(([k, v, tone]) => `
          <div class="haz-row"><span class="tag tag-${tone}">${E(k)}</span><span class="haz-val">${E(v)}</span></div>`).join('')}
      </div>

      <div class="section-head"><h2>个体防护</h2><span class="section-line"></span></div>
      <div class="card">
        ${[['手', hand], ['眼', eye], ['呼吸', resp], ['身体', body]].map(([k, arr]) => `
          <div class="ppe-row">
            <span class="ppe-key">${k}</span>
            <div class="ppe-val">${arr.map(x => `<span class="tag">${E(x)}</span>`).join('')}</div>
          </div>`).join('')}
      </div>

      <div class="section-head"><h2>应急处置</h2><span class="section-line"></span></div>
      <div class="card">
        ${emg.map(([k, v]) => `
          <div class="haz-row"><span class="haz-key">${E(k)}</span><span class="haz-val">${E(v)}</span></div>`).join('')}
      </div>

      <div class="section-head"><h2>废物与审批</h2><span class="section-line"></span></div>
      <div class="card">
        <div class="haz-row"><span class="haz-key">废液</span><span class="haz-val">${waste.map(E).join('；')}</span></div>
        ${approval.map(a => `<div class="haz-row"><span class="haz-key">审批</span><span class="haz-val" style="color:var(--danger)">${E(a)}</span></div>`).join('')}
      </div>

      <div class="row mt-md" style="gap:.5rem">
        <button class="btn btn-ghost" style="flex:1" id="rkSave">存为方案</button>
        <button class="btn btn-primary" style="flex:1" id="rkAI">让 AI 深化</button>
      </div>

      <div class="notice">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
        <span>本报告由规则引擎生成，依据化学品 GHS 危害与操作风险加权。不替代课题组风险评估与本单位 SOP。</span>
      </div>`;

    $('rkResult').innerHTML = html;

    /* 保存 / AI */
    $('rkSave').addEventListener('click', () => {
      const plain = [
        name,
        `风险等级：${levelText}（${score} 分）`,
        `试剂：${picked.map(c => c.name).join('、') || '无'}`,
        `操作：${ops.map(o => o.name).join('、') || '无'}；规模 ${scale.name}；通风 ${vent.name}`,
        '',
        '【主要危害】',
        ...hazards.map(([k, v]) => `- ${k}：${v}`),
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
        `【废物】${waste.join('；')}`
      ].join('\n');
      savePlan(name, plain, 'risk');
      $('rkSave').textContent = '已保存';
      $('rkSave').disabled = true;
    });

    $('rkAI').addEventListener('click', () => {
      const prompt = `我准备做「${name}」，涉及 ${picked.map(c => c.name).join('、') || '未列明的试剂'}，` +
        `操作包括 ${ops.map(o => o.name).join('、') || '常规操作'}，投料规模 ${scale.name}，通风条件 ${vent.name}。` +
        `请按手 / 眼 / 呼吸 / 身体四项给出个体防护，指出最容易被忽略的两个风险点，并说明应急处置与废物分类。`;
      askAI(prompt);
    });
  }

  function bindRisk() {
    document.querySelectorAll('[data-rkchem]').forEach(b => {
      b.addEventListener('click', () => {
        const n = b.dataset.rkchem;
        const i = riskState.chems.indexOf(n);
        if (i >= 0) riskState.chems.splice(i, 1); else riskState.chems.push(n);
        b.classList.toggle('active');
        $('rkChemCount').textContent = riskState.chems.length;
      });
    });
    document.querySelectorAll('[data-rkop]').forEach(b => {
      b.addEventListener('click', () => {
        const k = b.dataset.rkop;
        const i = riskState.ops.indexOf(k);
        if (i >= 0) riskState.ops.splice(i, 1); else riskState.ops.push(k);
        b.classList.toggle('active');
      });
    });
    document.querySelectorAll('[data-rkscale]').forEach(b => {
      b.addEventListener('click', () => {
        riskState.scale = b.dataset.rkscale;
        document.querySelectorAll('[data-rkscale]').forEach(x => x.classList.toggle('active', x === b));
      });
    });
    document.querySelectorAll('[data-rkvent]').forEach(b => {
      b.addEventListener('click', () => {
        riskState.vent = b.dataset.rkvent;
        document.querySelectorAll('[data-rkvent]').forEach(x => x.classList.toggle('active', x === b));
      });
    });
    const name = $('rkName');
    if (name) name.addEventListener('input', () => { riskState.name = name.value; });
    const run = $('rkRun');
    if (run) run.addEventListener('click', analyzeRisk);
  }

  /* ============================================================
     三、危废相容
     ============================================================ */

  let wasteSel = [];

  function viewWaste() {
    return `
    <div class="page-enter">
      ${masthead('危废相容', '混放禁忌 · 分类暂存')}

      <div class="card">
        <div class="field">
          <span class="field-label">选择要一起暂存的废液类别 <em class="field-count" id="wsCount">${wasteSel.length}</em></span>
          <div class="pick-box" id="wsPick">
            ${window.WASTE_GROUPS.map(g => `
              <button class="chip ${wasteSel.includes(g.id) ? 'active' : ''}" data-ws="${g.id}" title="${E(g.note)}">${E(g.name)}</button>`).join('')}
          </div>
        </div>
        <button class="btn btn-primary btn-block mt-sm" id="wsRun">检查相容性</button>
      </div>

      <div id="wsResult"></div>

      <div class="notice">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
        <span>按实验室常用 ${window.WASTE_GROUPS.length} 类整理，参照 GB 18597 与 HJ 2025。实际分类以本单位危废管理计划与处置单位接收要求为准。</span>
      </div>
    </div>`;
  }

  function runWaste() {
    const box = $('wsResult');
    if (!box) return;

    if (wasteSel.length < 2) {
      box.innerHTML = `<div class="empty mt-md">
        <div class="empty-title">至少选择两类</div>
        <div class="empty-desc">相容性判断需要两个及以上类别</div></div>`;
      return;
    }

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
    const worst = conflicts.length ? conflicts[0].level : 'none';
    const meta = window.WASTE_LEVELS[worst];

    const html = `
      <div class="verdict verdict-${worst}">
        <div class="verdict-top">
          <span class="verdict-badge">${meta.text}</span>
          <span class="verdict-pair">${groups.length} 类 · ${conflicts.length} 处冲突</span>
        </div>
        <p class="verdict-why">${worst === 'none'
          ? '所选类别之间未发现直接混放禁忌，但仍须一类一容器、分别贴标，不得倒入同一桶。'
          : `共识别 ${conflicts.length} 组不相容组合，最高等级为「${meta.text}」。`}</p>
      </div>

      ${conflicts.map(c => {
        const m = window.WASTE_LEVELS[c.level];
        return `<div class="conflict conflict-${c.level}">
          <div class="conflict-top">
            <span class="tag tag-${m.tone}">${m.text}</span>
            <span class="conflict-pair">${E(c.ga.name)} <em>×</em> ${E(c.gb.name)}</span>
          </div>
          <p class="conflict-why">${E(c.why)}</p>
          <div class="conflict-how">${E(c.how)}</div>
        </div>`;
      }).join('')}

      <div class="section-head"><h2>所选类别</h2><span class="count">${groups.length}</span><span class="section-line"></span></div>
      <div class="card">
        ${groups.map(g => `<div class="haz-row">
          <span class="haz-key">${E(g.name)}</span>
          <span class="haz-val">${E(g.note)}</span></div>`).join('')}
      </div>

      <div class="notice">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
        <span>暂存区须防渗、防雨、有围堰；容器装载不超过 80%，留气相空间；每桶贴「名称 + 主要成分 + 危险特性 + 日期」标签。</span>
      </div>`;

    box.innerHTML = html;
  }

  function bindWaste() {
    document.querySelectorAll('[data-ws]').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.dataset.ws;
        const i = wasteSel.indexOf(id);
        if (i >= 0) wasteSel.splice(i, 1); else wasteSel.push(id);
        b.classList.toggle('active');
        $('wsCount').textContent = wasteSel.length;
      });
    });
    const run = $('wsRun');
    if (run) run.addEventListener('click', runWaste);
  }

  /* ============================================================
     四、气体
     ============================================================ */

  let gasMode = 'single';
  let gasIdx = 0;
  let mixRows = [{ i: 0, p: 90 }, { i: 1, p: 10 }];

  function viewGas() {
    return `
    <div class="page-enter">
      ${masthead('气体危险性与混合计算', '单体性质 · 混合气氛')}

      ${seg([{ key: 'single', name: '单体查询' }, { key: 'mix', name: '混合计算' }], gasMode, 'gasmode')}

      <div id="gasBody"></div>
    </div>`;
  }

  function gasCatTags(g) {
    const map = {
      flammable: ['易燃', 'warn'], oxidizer: ['氧化性', 'danger'], inert: ['惰性', 'safe'],
      asphyxiant: ['窒息性', 'warn'], toxic: ['毒性', 'danger'], corrosive: ['腐蚀性', 'danger'],
      pyrophoric: ['自燃', 'danger']
    };
    return g.cats.map(c => {
      const [t, tone] = map[c] || [c, 'safe'];
      return `<span class="tag tag-${tone}">${t}</span>`;
    }).join('');
  }

  function renderGasBody() {
    const body = $('gasBody');
    if (!body) return;

    if (gasMode === 'single') {
      const g = window.GASES[gasIdx];
      const bar = (g.lfl != null) ? `
        <div class="flame-bar">
          <div class="flame-track">
            <div class="flame-zone" style="left:${g.lfl}%;width:${Math.min(100, (g.ufl || 100) - g.lfl)}%"></div>
            <div class="flame-mark" style="left:${g.lfl}%"><span>${num(g.lfl, 1)}</span></div>
            <div class="flame-mark" style="left:${Math.min(100, g.ufl || 100)}%"><span>${num(g.ufl, 1)}</span></div>
          </div>
          <div class="flame-cap"><span>0</span><span>爆炸极限（体积 % in air）</span><span>100</span></div>
        </div>` : '';

      body.innerHTML = `
        <div class="card mt-md">
          <select class="input" id="gasSel">
            ${window.GASES.map((x, i) => `<option value="${i}" ${i === gasIdx ? 'selected' : ''}>${E(x.name)} · ${E(x.formula)}</option>`).join('')}
          </select>
        </div>

        <div class="card mt-sm">
          <div class="row row-between">
            <div>
              <div class="card-title" style="font-size:1.05rem">${E(g.name)}</div>
              <div class="card-sub" style="font-family:var(--mono);font-size:.7rem">${E(g.en)} · ${E(g.formula)} · ${E(g.un)}</div>
            </div>
            <div class="tags" style="margin:0">${gasCatTags(g)}</div>
          </div>
          ${bar}
        </div>

        <div class="card">
          <div class="kv">
            ${[
              ['CAS', g.cas],
              ['相对分子质量', num(g.mw, 2)],
              ['相对密度（空气=1）', num(g.d, 2)],
              ['职业接触限值', g.oel ? num(g.oel, 2) + ' ppm' : '未设定'],
              ['IDLH', g.idlh ? num(g.idlh, 0) + ' ppm' : '—']
            ].map(([k, v]) => `<div class="kv-row"><span class="kv-k">${k}</span><span class="kv-v mono">${E(v)}</span></div>`).join('')}
          </div>
        </div>

        <div class="section-head"><h2>危险特性</h2><span class="section-line"></span></div>
        <div class="card">
          <div class="haz-row"><span class="haz-key">忌配</span><span class="haz-val">${E(g.incompat)}</span></div>
          <div class="haz-row"><span class="haz-key">储存</span><span class="haz-val">${E(g.store)}</span></div>
          <div class="haz-row"><span class="haz-key">要点</span><span class="haz-val">${E(g.note)}</span></div>
        </div>

        <button class="btn btn-ghost btn-block mt-md" id="gasAI">问 AI 这份气体怎么管</button>`;
      return;
    }

    /* 混合 */
    const opts = (sel) => window.GASES.map((x, i) =>
      `<option value="${i}" ${i === sel ? 'selected' : ''}>${E(x.name)} ${E(x.formula)}</option>`).join('');

    body.innerHTML = `
      <div class="card mt-md">
        <div class="field">
          <span class="field-label">组分与体积分数</span>
          ${mixRows.map((r, k) => `
            <div class="mix-row">
              <select class="input" data-mixsel="${k}" style="flex:1">${opts(r.i)}</select>
              <input class="input mix-pct" data-mixpct="${k}" type="number" min="0" max="100" step="0.1" value="${r.p}">
              <span class="mix-unit">%</span>
              ${mixRows.length > 2 ? `<button class="mix-del" data-mixdel="${k}">×</button>` : ''}
            </div>`).join('')}
          <div class="row row-between mt-sm">
            <button class="mini-btn" id="mixAdd">+ 添加组分</button>
            <span class="text-faint mono" style="font-size:.66rem" id="mixSum">合计 ${num(mixRows.reduce((s, r) => s + Number(r.p), 0), 1)}%</span>
          </div>
        </div>
        <button class="btn btn-primary btn-block mt-sm" id="mixRun">计算混合性质</button>
      </div>
      <div id="mixResult"></div>`;
  }

  function runMix() {
    const box = $('mixResult');
    if (!box) return;

    const comps = mixRows.map(r => ({ gas: window.GASES[r.i], pct: Number(r.p) || 0 })).filter(c => c.pct > 0);
    const total = comps.reduce((s, c) => s + c.pct, 0);

    if (!comps.length || total <= 0) {
      box.innerHTML = `<div class="empty mt-md"><div class="empty-title">请填写体积分数</div></div>`;
      return;
    }

    const norm = comps.map(c => ({ gas: c.gas, pct: c.pct * 100 / total }));
    const sumWarn = Math.abs(total - 100) > 0.1;

    /* 爆炸极限：Le Chatelier */
    const fuels = norm.filter(c => c.gas.lfl != null);
    const fuelPct = fuels.reduce((s, c) => s + c.pct, 0);
    let flameHtml = '';

    if (fuelPct > 0) {
      let invL = 0, invU = 0;
      fuels.forEach(c => {
        const y = c.pct / fuelPct;
        invL += y / c.gas.lfl;
        invU += y / (c.gas.ufl || 100);
      });
      const lfl = 1 / invL, ufl = 1 / invU;

      let state, tone;
      if (fuelPct < lfl) { state = '低于下限，泄漏后不燃'; tone = 'safe'; }
      else if (fuelPct > ufl) { state = '高于上限，富燃'; tone = 'warn'; }
      else { state = '泄漏入空气即处于爆炸范围'; tone = 'danger'; }

      const inert = norm.filter(c => c.gas.cats.includes('inert')).reduce((s, c) => s + c.pct, 0);

      flameHtml = `
        <div class="result-card">
          <div class="result-head"><span class="result-title">可燃性</span>
            <span class="tag tag-${tone}">${state}</span></div>
          <div class="kv">
            <div class="kv-row"><span class="kv-k">可燃组分合计</span><span class="kv-v mono">${num(fuelPct, 2)} %</span></div>
            <div class="kv-row"><span class="kv-k">混合气爆炸下限</span><span class="kv-v mono">${num(lfl, 2)} %</span></div>
            <div class="kv-row"><span class="kv-k">混合气爆炸上限</span><span class="kv-v mono">${num(ufl, 2)} %</span></div>
            <div class="kv-row"><span class="kv-k">惰性组分</span><span class="kv-v mono">${num(inert, 2)} %</span></div>
          </div>
          <p class="result-note">按 Le Chatelier 法则估算（以空气为氧化剂）。${inert > 90 ? '惰性组分超过 90%，实际可燃性显著低于估算值，但仍须按可燃气管理。' : ''}含氧量变化会改变极限，实测以标准方法为准。</p>
        </div>`;
    } else {
      flameHtml = `
        <div class="result-card">
          <div class="result-head"><span class="result-title">可燃性</span><span class="tag tag-safe">无可燃组分</span></div>
          <p class="result-note">混合物中不含已知可燃气体，无爆炸极限。</p>
        </div>`;
    }

    /* 毒性 */
    let ti = 0, oelw = 0, tiList = [];
    norm.forEach(c => {
      if (c.gas.idlh) {
        const v = (c.pct * 1e4) / c.gas.idlh;
        ti += v;
        tiList.push([c.gas.name, v]);
      }
      if (c.gas.oel) oelw += (c.pct * 1e4) / c.gas.oel;
    });

    let toxState, toxTone;
    if (ti >= 1) { toxState = '泄漏即达 IDLH 量级'; toxTone = 'danger'; }
    else if (ti >= 0.1) { toxState = '需设固定式报警'; toxTone = 'warn'; }
    else if (ti > 0) { toxState = '相对低，仍须通风'; toxTone = 'safe'; }
    else { toxState = '无毒性数据'; toxTone = 'safe'; }

    const toxHtml = `
      <div class="result-card">
        <div class="result-head"><span class="result-title">毒性</span>
          <span class="tag tag-${toxTone}">${toxState}</span></div>
        <div class="kv">
          <div class="kv-row"><span class="kv-k">IDLH 加权指数</span><span class="kv-v mono">${num(ti, 3)}</span></div>
          <div class="kv-row"><span class="kv-k">OEL 加权指数</span><span class="kv-v mono">${num(oelw, 3)}</span></div>
        </div>
        <p class="result-note">指数 = Σ(组分体积分数 × 10⁴ ÷ 该组分 IDLH/OEL，单位 ppm)。≥ 1 表示混合物泄漏后可在短时间内达到该组分的立即危及生命浓度。</p>
      </div>`;

    /* 腐蚀 */
    const corr = norm.filter(c => c.gas.cats.includes('corrosive') && c.pct >= 0.1);
    const corrHtml = `
      <div class="result-card">
        <div class="result-head"><span class="result-title">腐蚀性</span>
          <span class="tag tag-${corr.length ? 'danger' : 'safe'}">${corr.length ? '有腐蚀组分' : '无'}</span></div>
        ${corr.length ? `<p class="result-note">${corr.map(c => `${E(c.gas.name)} ${num(c.pct, 2)}%`).join('、')}：管路、减压阀、密封件须选耐蚀材质（PTFE / 蒙乃尔 / 镍基合金），禁用铜与普通不锈钢。</p>`
          : '<p class="result-note">所选组分对常规不锈钢与黄铜无明显腐蚀，仍须按供应商兼容性表核对密封件。</p>'}
      </div>`;

    /* 密度与窒息 */
    const mw = norm.reduce((s, c) => s + c.pct * c.gas.mw, 0) / 100;
    const dens = mw / 28.96;
    const inertPct = norm.filter(c => c.gas.cats.includes('inert')).reduce((s, c) => s + c.pct, 0);
    const asph = inertPct >= 85;

    const physHtml = `
      <div class="result-card">
        <div class="result-head"><span class="result-title">物理与窒息</span>
          <span class="tag tag-${asph ? 'warn' : 'safe'}">${asph ? '窒息风险' : '常规'}</span></div>
        <div class="kv">
          <div class="kv-row"><span class="kv-k">平均相对分子质量</span><span class="kv-v mono">${num(mw, 2)}</span></div>
          <div class="kv-row"><span class="kv-k">相对密度（空气=1）</span><span class="kv-v mono">${num(dens, 2)}</span></div>
          <div class="kv-row"><span class="kv-k">惰性组分合计</span><span class="kv-v mono">${num(inertPct, 2)} %</span></div>
        </div>
        <p class="result-note">${dens > 1.1 ? '比空气重，泄漏后沿地面与地沟扩散，低位排风口更有效。' : dens < 0.9 ? '比空气轻，泄漏后向上积聚，排风口应设于顶部。' : '密度接近空气，易在操作区滞留，需机械通风。'}${asph ? '惰性组分占比高，密闭空间作业前必须测氧（19.5%–23.5%）。' : ''}</p>
      </div>`;

    box.innerHTML = `
      <div class="section-head"><h2>计算结果</h2><span class="line-tag">归一化后</span><span class="section-line"></span></div>
      ${sumWarn ? `<div class="notice" style="margin-top:.2rem">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><path d="M12 4 3 20h18L12 4Z"/><path d="M12 10v4M12 17.5v.01"/></svg>
        <span>输入合计 ${num(total, 1)}%，不等于 100%，以下结果已按比例归一化。若含余量气体（如氮气），请显式加入该组分。</span>
      </div>` : ''}
      ${flameHtml}${toxHtml}${corrHtml}${physHtml}
      <div class="notice">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
        <span>混合气性质不能由单一组分外推。配制、储存与使用须按混合气供应商提供的 SDS 与相容性表执行。</span>
      </div>`;
  }

  function bindGas() {
    document.querySelectorAll('[data-gasmode]').forEach(b => {
      b.addEventListener('click', () => {
        gasMode = b.dataset.gasmode;
        document.querySelectorAll('[data-gasmode]').forEach(x => x.classList.toggle('active', x === b));
        renderGasBody();
        bindGasBody();
      });
    });
    renderGasBody();
    bindGasBody();
  }

  function bindGasBody() {
    const sel = $('gasSel');
    if (sel) sel.addEventListener('change', () => {
      gasIdx = Number(sel.value);
      renderGasBody();
      bindGasBody();
    });
    const ai = $('gasAI');
    if (ai) ai.addEventListener('click', () => {
      const g = window.GASES[gasIdx];
      askAI(`${g.name}（${g.formula}，${g.un}）在实验室使用，请说明：钢瓶存放与固定要求、管路与减压阀选材、泄漏检测方式、以及一旦泄漏的处置步骤。`);
    });

    /* 混合行 */
    document.querySelectorAll('[data-mixsel]').forEach(s => {
      s.addEventListener('change', () => { mixRows[Number(s.dataset.mixsel)].i = Number(s.value); });
    });
    document.querySelectorAll('[data-mixpct]').forEach(inp => {
      inp.addEventListener('input', () => {
        mixRows[Number(inp.dataset.mixpct)].p = Number(inp.value) || 0;
        const sum = $('mixSum');
        if (sum) sum.textContent = `合计 ${num(mixRows.reduce((s, r) => s + Number(r.p), 0), 1)}%`;
      });
    });
    document.querySelectorAll('[data-mixdel]').forEach(b => {
      b.addEventListener('click', () => {
        mixRows.splice(Number(b.dataset.mixdel), 1);
        renderGasBody();
        bindGasBody();
      });
    });
    const add = $('mixAdd');
    if (add) add.addEventListener('click', () => {
      if (mixRows.length >= 5) return;
      mixRows.push({ i: 0, p: 0 });
      renderGasBody();
      bindGasBody();
    });
    const run = $('mixRun');
    if (run) run.addEventListener('click', runMix);
  }

  /* ============================================================
     五、配制计算
     ============================================================ */

  let prepMode = 'solid';
  let bufIdx = 3;

  function viewPrep() {
    return `
    <div class="page-enter">
      ${masthead('配制计算', '称量 · 稀释 · 缓冲液')}

      ${seg([
        { key: 'solid', name: '固体配制' },
        { key: 'dilute', name: '溶液稀释' },
        { key: 'buffer', name: '缓冲液' }
      ], prepMode, 'prepmode')}

      <div id="prepBody"></div>
    </div>`;
  }

  function renderPrepBody() {
    const body = $('prepBody');
    if (!body) return;

    if (prepMode === 'solid') {
      body.innerHTML = `
        <div class="card mt-md">
          <div class="row-2">
            ${field('目标浓度', `<div class="input-group"><input class="input" id="pC" type="number" value="0.1" step="any"><span class="input-unit">mol/L</span></div>`)}
            ${field('配制体积', `<div class="input-group"><input class="input" id="pV" type="number" value="500" step="any"><span class="input-unit">mL</span></div>`)}
          </div>
          <div class="row-2">
            ${field('摩尔质量', `<div class="input-group"><input class="input" id="pM" type="number" value="58.44" step="any"><span class="input-unit">g/mol</span></div>`, 'NaCl 为 58.44')}
            ${field('纯度', `<div class="input-group"><input class="input" id="pP" type="number" value="100" step="any"><span class="input-unit">%</span></div>`)}
          </div>
          <button class="btn btn-primary btn-block mt-sm" id="pRun">计算称量量</button>
        </div>
        <div id="pResult"></div>`;
    }

    if (prepMode === 'dilute') {
      body.innerHTML = `
        <div class="card mt-md">
          <div class="row-2">
            ${field('母液浓度 C₁', `<div class="input-group"><input class="input" id="dC1" type="number" value="1" step="any"><span class="input-unit">mol/L</span></div>`)}
            ${field('目标浓度 C₂', `<div class="input-group"><input class="input" id="dC2" type="number" value="0.1" step="any"><span class="input-unit">mol/L</span></div>`)}
          </div>
          ${field('目标体积 V₂', `<div class="input-group"><input class="input" id="dV2" type="number" value="500" step="any"><span class="input-unit">mL</span></div>`)}
          <button class="btn btn-primary btn-block mt-sm" id="dRun">计算取液量</button>
        </div>
        <div id="dResult"></div>`;
    }

    if (prepMode === 'buffer') {
      const b = window.BUFFERS[bufIdx];
      body.innerHTML = `
        <div class="card mt-md">
          ${field('缓冲体系', `<select class="input" id="bSel">
            ${window.BUFFERS.map((x, i) => `<option value="${i}" ${i === bufIdx ? 'selected' : ''}>${E(x.name)}（pKa ${x.pka}）</option>`).join('')}
          </select>`)}
          <div class="row-2">
            ${field('目标 pH', `<input class="input" id="bPH" type="number" value="${num(b.pka, 2)}" step="0.01" min="0" max="14">`, `适用范围 ${b.range}`)}
            ${field('总浓度', `<div class="input-group"><input class="input" id="bC" type="number" value="50" step="any"><span class="input-unit">mM</span></div>`)}
          </div>
          ${field('配制体积', `<div class="input-group"><input class="input" id="bV" type="number" value="1000" step="any"><span class="input-unit">mL</span></div>`)}
          <button class="btn btn-primary btn-block mt-sm" id="bRun">计算配比</button>
        </div>
        <div id="bResult"></div>`;
    }

    bindPrepBody();
  }

  function bindPrepBody() {
    const solid = $('pRun');
    if (solid) solid.addEventListener('click', () => {
      const C = Number($('pC').value), V = Number($('pV').value),
            M = Number($('pM').value), P = Number($('pP').value) || 100;
      const n = C * V / 1000;
      const m = n * M / (P / 100);
      $('pResult').innerHTML = resultBlock('称量结果', [
        ['物质的量 n', `${sig(n, 4)} mol`],
        ['理论质量', `${sig(n * M, 4)} g`],
        ['实际称取（纯度 ' + P + '%）', `${sig(m, 4)} g`]
      ], `称取 ${sig(m, 4)} g，先用约 ${sig(V * 0.8, 3)} mL 溶剂溶解，再定容至 ${num(V, 1)} mL。若试剂含结晶水，摩尔质量须按水合物重算。`);
    });

    const dil = $('dRun');
    if (dil) dil.addEventListener('click', () => {
      const C1 = Number($('dC1').value), C2 = Number($('dC2').value), V2 = Number($('dV2').value);
      if (!C1 || !C2 || C1 <= C2) {
        $('dResult').innerHTML = `<div class="verdict verdict-caution">
          <div class="verdict-why">母液浓度须大于目标浓度，且均不能为 0。</div></div>`;
        return;
      }
      const V1 = C2 * V2 / C1;
      $('dResult').innerHTML = resultBlock('取液结果', [
        ['稀释倍数', `${sig(C1 / C2, 3)} ×`],
        ['需取母液 V₁', `${sig(V1, 4)} mL`],
        ['需加溶剂', `${sig(V2 - V1, 4)} mL`]
      ], `量取 ${sig(V1, 4)} mL 母液，加溶剂定容至 ${num(V2, 1)} mL。高浓度酸碱稀释时须将酸缓慢加入水中，不得反向。`);
    });

    const buf = $('bRun');
    if (buf) buf.addEventListener('click', () => {
      const b = window.BUFFERS[bufIdx];
      const pH = Number($('bPH').value), C = Number($('bC').value), V = Number($('bV').value);
      const r = Math.pow(10, pH - b.pka);
      const fBase = r / (1 + r);
      const n = C * V / 1000; // mmol
      const mA = n * (1 - fBase) * b.acid.mw / 1000;
      const mB = n * fBase * b.base.mw / 1000;

      const outside = pH < parseFloat(b.range.split('–')[0]) || pH > parseFloat(b.range.split('–')[1]);

      $('bResult').innerHTML = `
        ${outside ? `<div class="notice" style="margin-top:.8rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><path d="M12 4 3 20h18L12 4Z"/><path d="M12 10v4M12 17.5v.01"/></svg><span>目标 pH 超出该体系有效缓冲范围（${b.range}），缓冲能力会很弱，建议更换体系。</span></div>` : ''}
        ${resultBlock('配比结果', [
          ['[碱]/[酸]', `${sig(r, 3)} : 1`],
          ['碱占比', `${num(fBase * 100, 1)} %`],
          [`${b.acid.name}`, `${sig(mA, 4)} g`],
          [`${b.base.name}`, `${sig(mB, 4)} g`]
        ], `称取 ${b.acid.name} ${sig(mA, 4)} g 与 ${b.base.name} ${sig(mB, 4)} g，溶于约 ${sig(V * 0.8, 3)} mL 水，校 pH 后定容至 ${num(V, 1)} mL。· ${b.note}`)}`;
    });

    const sel = $('bSel');
    if (sel) sel.addEventListener('change', () => {
      bufIdx = Number(sel.value);
      const b = window.BUFFERS[bufIdx];
      $('bPH').value = num(b.pka, 2);
      $('bPH').nextElementSibling && null;
      const hint = document.querySelector('#prepBody .field-hint');
      if (hint) hint.textContent = `适用范围 ${b.range}`;
    });
  }

  function resultBlock(title, rows, note) {
    return `<div class="result-card mt-sm">
      <div class="result-head"><span class="result-title">${E(title)}</span></div>
      <div class="kv">
        ${rows.map(([k, v], i) => `<div class="kv-row ${i === rows.length - 1 ? 'kv-strong' : ''}">
          <span class="kv-k">${E(k)}</span><span class="kv-v mono">${E(v)}</span></div>`).join('')}
      </div>
      <p class="result-note">${E(note)}</p>
    </div>`;
  }

  function bindPrep() {
    document.querySelectorAll('[data-prepmode]').forEach(b => {
      b.addEventListener('click', () => {
        prepMode = b.dataset.prepmode;
        document.querySelectorAll('[data-prepmode]').forEach(x => x.classList.toggle('active', x === b));
        renderPrepBody();
      });
    });
    renderPrepBody();
  }

  /* ============================================================
     六、管制化学品
     ============================================================ */

  let ctrlTab = 'precursor';
  let ctrlQuery = '';

  function viewControl() {
    return `
    <div class="page-enter">
      ${masthead('管制化学品', '易制毒 · 易制爆 · 剧毒 · 精麻')}

      <div class="search-field" style="margin-top:.2rem">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="15" height="15"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="ctrlQ" type="search" placeholder="查某个试剂是否受管制…" autocomplete="off">
      </div>

      ${seg(window.CONTROL_LISTS.map(l => ({ key: l.key, name: l.name })), ctrlTab, 'ctrltab')}

      <div id="ctrlBody"></div>
    </div>`;
  }

  function renderControl() {
    const body = $('ctrlBody');
    if (!body) return;

    const q = ctrlQuery.trim().toLowerCase();

    if (q) {
      const hits = [];
      window.CONTROL_LISTS.forEach(l => {
        l.items.forEach(it => {
          if (it.name.toLowerCase().includes(q) || (it.cas || '').includes(q)) {
            hits.push({ list: l, item: it });
          }
        });
      });
      body.innerHTML = hits.length ? `
        <div class="section-head"><h2>检索结果</h2><span class="count">${hits.length}</span><span class="section-line"></span></div>
        <div class="list">
          ${hits.map(h => ctrlItem(h.list, h.item, true)).join('')}
        </div>`
        : `<div class="empty mt-md">
            <div class="empty-title">本地名录未收录「${E(ctrlQuery)}」</div>
            <div class="empty-desc">本库为常用品种节选，未收录不代表不受管制。请查《危险化学品目录》全量或咨询本单位安全员。</div>
          </div>`;
      return;
    }

    const list = window.CONTROL_LISTS.find(l => l.key === ctrlTab) || window.CONTROL_LISTS[0];
    body.innerHTML = `
      <div class="notice" style="margin-top:.9rem">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
        <span>${E(list.req)}</span>
      </div>
      <div class="section-head"><h2>${E(list.sub)}</h2><span class="count">${list.items.length}</span><span class="section-line"></span></div>
      <div class="list">
        ${list.items.map(it => ctrlItem(list, it, false)).join('')}
      </div>
      <p class="text-faint" style="font-size:.66rem;font-family:var(--mono);text-align:center;margin-top:1.2rem;line-height:1.7">
        本库为常用品种节选，判定以现行官方名录为准
      </p>`;
  }

  function ctrlItem(list, it, showList) {
    return `<div class="item" style="cursor:default">
      <div class="item-head">
        <span class="item-name">${E(it.name)}</span>
        <span class="tag tag-danger">${E(it.cls)}</span>
        ${showList ? `<span class="tag">${E(list.name)}</span>` : ''}
      </div>
      <div class="item-meta">
        <span>CAS <b>${E(it.cas || '—')}</b></span>
        <span>${E(it.note)}</span>
      </div>
    </div>`;
  }

  function bindControl() {
    document.querySelectorAll('[data-ctrltab]').forEach(b => {
      b.addEventListener('click', () => {
        ctrlTab = b.dataset.ctrltab;
        ctrlQuery = '';
        const q = $('ctrlQ'); if (q) q.value = '';
        document.querySelectorAll('[data-ctrltab]').forEach(x => x.classList.toggle('active', x === b));
        renderControl();
      });
    });
    const q = $('ctrlQ');
    if (q) {
      let t = null;
      q.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => { ctrlQuery = q.value; renderControl(); }, 180);
      });
    }
    renderControl();
  }

  /* ============================================================
     导出
     ============================================================ */

  window.TOOLS_UI = {
    incompat: viewIncompat,
    risk: viewRisk,
    waste: viewWaste,
    gas: viewGas,
    prep: viewPrep,
    control: viewControl
  };

  /* 供详情页调用：某物质的禁配物清单 */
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

  window.bindToolPage = function (hash) {
    const map = {
      '#/incompat': bindIncompat,
      '#/risk': bindRisk,
      '#/waste': bindWaste,
      '#/gas': bindGas,
      '#/prep': bindPrep,
      '#/control': bindControl
    };
    if (map[hash]) map[hash]();
  };

})();
