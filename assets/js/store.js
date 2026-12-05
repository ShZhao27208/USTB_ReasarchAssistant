/* ============================================================
   贝壳研助手 · 本地存储层
   历史查询 / 化合物收藏 / 方案保存 / 会话 / 设置
   命名空间 bky_；首次运行会把旧版 yxz_ 数据迁移过来
   ============================================================ */

(function () {
  const NS = 'bky_';
  const LEGACY = 'yxz_';
  const K = {
    history:  NS + 'history',
    fav:      NS + 'fav',
    plans:    NS + 'plans',
    chat:     NS + 'chat',
    settings: NS + 'settings'
  };

  /* ---------- 旧数据迁移（一次性） ---------- */
  (function migrate() {
    try {
      Object.keys(K).forEach(k => {
        const nk = K[k];
        const old = LEGACY + k.slice(NS.length);
        if (localStorage.getItem(nk) === null && localStorage.getItem(old) !== null) {
          localStorage.setItem(nk, localStorage.getItem(old));
        }
      });
    } catch (e) { /* 隐私模式下忽略 */ }
  })();

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      console.warn('本地存储写入失败（可能已超配额）', e);
      return false;
    }
  }

  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  /* 只保留渲染需要的字段，避免把整条对象塞进存储 */
  const slim = chem => ({
    cid: chem.cid,
    name: chem.name || '',
    en: chem.en || '',
    cas: chem.cas || '—',
    formula: chem.formula || '—',
    ts: Date.now()
  });

  window.Store = {

    /* ---------- 历史查询 ---------- */
    history: {
      list() { return read(K.history, []); },
      add(chem) {
        if (!chem || chem.cid === undefined) return;
        const list = read(K.history, []).filter(x => String(x.cid) !== String(chem.cid));
        list.unshift(slim(chem));
        write(K.history, list.slice(0, 200));
      },
      clear() { write(K.history, []); },
      count() { return read(K.history, []).length; }
    },

    /* ---------- 收藏 ---------- */
    fav: {
      list() { return read(K.fav, []); },
      has(cid) { return read(K.fav, []).some(x => String(x.cid) === String(cid)); },
      toggle(chem) {
        if (!chem || chem.cid === undefined) return false;
        const list = read(K.fav, []);
        const i = list.findIndex(x => String(x.cid) === String(chem.cid));
        if (i >= 0) {
          list.splice(i, 1);
          write(K.fav, list);
          return false;
        }
        list.unshift(slim(chem));
        write(K.fav, list);
        return true;
      },
      count() { return read(K.fav, []).length; },
      clear() { write(K.fav, []); }
    },

    /* ---------- 方案 ---------- */
    plans: {
      list() { return read(K.plans, []); },
      get(id) { return read(K.plans, []).find(x => x.id === id) || null; },
      add(plan) {
        const list = read(K.plans, []);
        const item = {
          id: uid(),
          title: (plan.title || '未命名方案').slice(0, 60),
          content: plan.content || '',
          source: plan.source || 'ai',
          ts: Date.now()
        };
        list.unshift(item);
        write(K.plans, list.slice(0, 100));
        return item.id;
      },
      remove(id) {
        write(K.plans, read(K.plans, []).filter(x => x.id !== id));
      },
      count() { return read(K.plans, []).length; }
    },

    /* ---------- 会话 ---------- */
    chat: {
      load() { return read(K.chat, []); },
      save(messages) { write(K.chat, messages.slice(-40)); },
      clear() { write(K.chat, []); }
    },

    /* ---------- 设置 ---------- */
    settings: {
      get() { return read(K.settings, {}); },
      set(patch) { write(K.settings, Object.assign(read(K.settings, {}), patch)); },
      apiKey() {
        const s = read(K.settings, {});
        /* 一旦在本机显式设置过（包括清空），就以本机为准，避免清不掉内置密钥 */
        if (Object.prototype.hasOwnProperty.call(s, 'apiKey')) {
          return String(s.apiKey || '').trim();
        }
        return String((window.APP_CONFIG && window.APP_CONFIG.apiKey) || '').trim();
      },
      setApiKey(v) { write(K.settings, Object.assign(read(K.settings, {}), { apiKey: String(v || '').trim() })); },
      model() {
        return read(K.settings, {}).model ||
          (window.APP_CONFIG && window.APP_CONFIG.defaultModel) || 'deepseek-flash';
      }
    }
  };
})();
