/* ============================================================
   贝壳研助手 · PubChem 在线检索
   名称 / CAS / 分子式 → CID → 属性 + GHS 分类
   浏览器直连，CORS 已验证（Access-Control-Allow-Origin: *）
   ============================================================ */

window.PubChem = (function () {

  const BASE = 'https://pubchem.ncbi.nlm.nih.gov/rest';

  async function json(url) {
    const res = await fetch(url);
    if (!res.ok) return null;
    return res.json();
  }

  /* 名称 / CAS / 分子式 → CID */
  async function find(query) {
    const q = String(query || '').trim();
    if (!q) return null;

    const tries = [];
    // 分子式单独走 formula 端点更准
    if (/^[A-Z][a-z]?(\d*[A-Z][a-z]?\d*)+$/.test(q) && /\d/.test(q)) {
      tries.push(`${BASE}/pug/compound/formula/${encodeURIComponent(q)}/cids/JSON`);
    }
    tries.push(`${BASE}/pug/compound/name/${encodeURIComponent(q)}/cids/JSON`);

    for (const url of tries) {
      try {
        const d = await json(url);
        const cid = d && d.IdentifierList && d.IdentifierList.CID && d.IdentifierList.CID[0];
        if (cid) return cid;
      } catch (e) { /* 继续下一个 */ }
    }
    return null;
  }

  /* 递归查找 GHS Classification 章节 */
  function findSection(sec, heading) {
    if (!sec) return null;
    if (sec.TOCHeading === heading) return sec;
    for (const s of (sec.Section || [])) {
      const hit = findSection(s, heading);
      if (hit) return hit;
    }
    return null;
  }

  function parseGHS(record) {
    const sec = findSection(record, 'GHS Classification');
    if (!sec) return null;

    const out = { pictograms: [], signal: '', codes: [], statements: [] };

    (sec.Information || []).forEach(info => {
      const vals = (info.Value && info.Value.StringWithMarkup) || [];

      if (info.Name === 'Pictogram(s)') {
        vals.forEach(v => (v.Markup || []).forEach(m => {
          const hit = /GHS(\d{2})\.svg/.exec(m.URL || '');
          if (hit) {
            const code = 'GHS' + hit[1];
            if (!out.pictograms.includes(code)) out.pictograms.push(code);
          }
        }));
      }

      if (info.Name === 'Signal') {
        const s = vals[0] && vals[0].String;
        if (s) out.signal = s;
      }

      if (info.Name === 'GHS Hazard Statements') {
        vals.forEach(v => {
          const raw = v.String || '';
          const m = /^(H\d{3})/.exec(raw);
          if (!m) return;
          const code = m[1];
          if (out.codes.includes(code)) return;
          out.codes.push(code);
          const rest = raw.slice(code.length).replace(/^:\s*/, '').replace(/\s*\[[^\]]*\]\s*$/, '');
          out.statements.push({ code, text: rest });
        });
      }
    });

    return out;
  }

  /* 从同义词里找 CAS 号 */
  function pickCAS(list) {
    return (list || []).find(s => /^\d{2,7}-\d{2}-\d$/.test(s)) || '';
  }

  /* 拉取完整详情 */
  async function detail(cid) {
    const propsUrl = `${BASE}/pug/compound/cid/${cid}/property/Title,MolecularFormula,MolecularWeight,IUPACName,CanonicalSMILES/JSON`;
    const synUrl = `${BASE}/pug/compound/cid/${cid}/synonyms/JSON`;
    const ghsUrl = `${BASE}/pug_view/data/compound/${cid}/JSON?heading=GHS+Classification`;

    const [props, syn, ghs] = await Promise.all([
      json(propsUrl).catch(() => null),
      json(synUrl).catch(() => null),
      json(ghsUrl).catch(() => null)
    ]);

    const p = props && props.PropertyTable && props.PropertyTable.Properties && props.PropertyTable.Properties[0];
    if (!p) return null;

    const cas = pickCAS(syn && syn.InformationList && syn.InformationList.Information
      && syn.InformationList.Information[0] && syn.InformationList.Information[0].Synonym);

    return {
      cid,
      name: p.Title || p.IUPACName || ('CID ' + cid),
      en: p.IUPACName || '',
      cas: cas || '—',
      formula: p.MolecularFormula || '—',
      mw: p.MolecularWeight || '—',
      smiles: p.CanonicalSMILES || p.ConnectivitySMILES || p.SMILES || '',
      ghs: ghs ? parseGHS(ghs.Record) : null
    };
  }

  /* ---------- 渲染在线详情 ---------- */
  async function render(cid) {
    const wrap = document.getElementById('onlineWrap');
    if (!wrap) return;

    wrap.innerHTML = `<div class="loading-box">
      <div class="spinner"></div>
      <span>正在从 PubChem 拉取 CID ${cid} …</span>
    </div>`;

    let d = null;
    try { d = await detail(cid); } catch (e) { d = null; }

    if (!d) {
      wrap.innerHTML = `<div class="empty mt-md">
        <div class="empty-title">未能获取该记录</div>
        <div class="empty-desc">PubChem 可能限流或该 CID 无可用数据，请稍后重试。</div>
      </div>`;
      return;
    }

    window.Store.history.add({
      cid: d.cid, name: d.name, en: d.en, cas: d.cas, formula: d.formula
    });

    const g = d.ghs;
    const meta = window.GHS_META || {};

    const ghsHtml = g && g.pictograms.length ? `
      <div class="card mt-md">
        <div class="row row-between">
          <div class="card-title" style="font-size:.88rem">GHS 危险性分类</div>
          <span class="tag ${g.signal === 'Danger' ? 'tag-danger' : 'tag-warn'}">
            ${g.signal === 'Danger' ? '危险 Danger' : g.signal === 'Warning' ? '警告 Warning' : '未标注'}
          </span>
        </div>
        <div class="row mt-sm" style="flex-wrap:wrap;gap:.5rem">
          ${g.pictograms.map(code => {
            const m = meta[code] || {};
            return `<figure style="margin:0;text-align:center">
              <img src="${m.url || ''}" alt="${code}" width="52" height="52"
                   style="display:block;border:1px solid var(--border);border-radius:var(--radius-sm);background:#fff;padding:4px">
              <figcaption class="text-faint" style="font-size:.62rem;margin-top:.2rem">${m.name || code}</figcaption>
            </figure>`;
          }).join('')}
        </div>
        <div class="tags mt-sm">
          ${g.codes.map(c => `<span class="tag tag-mono">${c}</span>`).join('')}
        </div>
      </div>
      ${g.statements.length ? `<div class="card">
        ${g.statements.slice(0, 10).map(s => `<div class="haz-row">
          <span class="haz-key mono">${s.code}</span>
          <span class="haz-val" style="font-family:var(--serif)">${escapeHtml(s.text)}</span>
        </div>`).join('')}
      </div>` : ''}
    ` : `<div class="notice">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
      <span>该记录在 PubChem 中没有 GHS 分类数据。这不代表无危害，需查该物质 SDS。</span>
    </div>`;

    wrap.innerHTML = `
      <div class="masthead" style="padding-top:1.1rem">
        <h1>${escapeHtml(d.name)}</h1>
        <p>${escapeHtml(d.en || '')} · CAS ${escapeHtml(d.cas)}</p>
      </div>

      <div style="margin-top:.2rem"><span class="tag tag-mono">在线记录 · CID ${d.cid}</span></div>

      ${ghsHtml}

      <div class="section-head"><h2>基本信息</h2><span class="section-line"></span></div>
      <div class="card">
        ${[
          ['CAS 号', d.cas],
          ['分子式', d.formula],
          ['分子量', d.mw + ' g/mol'],
          ['IUPAC 名', d.en || '—'],
          ['SMILES', d.smiles || '—'],
          ['PubChem CID', d.cid]
        ].map(([k, v]) => `
          <div class="kv-row">
            <span class="kv-k">${k}</span>
            <span class="kv-v mono" style="word-break:break-all">${escapeHtml(String(v))}</span>
          </div>`).join('')}
      </div>

      <div class="row mt-md" style="gap:.5rem">
        <button class="btn btn-ghost" style="flex:1" id="onlineAI">问 AI 防护要点</button>
        <button class="btn btn-ghost" style="flex:1" id="onlineFav">收藏</button>
      </div>

      <div class="notice">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
        <span>数据实时取自 PubChem（NIH），仅供学习参考。存储与操作须以该物质 SDS 与本单位 SOP 为准。</span>
      </div>`;

    const ai = document.getElementById('onlineAI');
    if (ai) ai.addEventListener('click', () => {
      try {
        sessionStorage.setItem('bky_pending',
          `${d.name}（CAS ${d.cas}）在实验室使用，请按手 / 眼 / 呼吸 / 身体四项说明个体防护，并给出储存要求与泄漏处置。`);
      } catch (e) {}
      location.hash = '#/ai';
    });

    const fav = document.getElementById('onlineFav');
    if (fav) {
      const sync = () => { fav.textContent = window.Store.fav.has(d.cid) ? '已收藏' : '收藏'; };
      sync();
      fav.addEventListener('click', () => {
        window.Store.fav.toggle({ cid: d.cid, name: d.name, en: d.en, cas: d.cas, formula: d.formula });
        sync();
      });
    }
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  return { find, detail, render };
})();
