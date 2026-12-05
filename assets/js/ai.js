/* ============================================================
   贝壳研助手 · DeepSeek 会话
   流式 SSE，浏览器直连（CORS 已验证可用）
   ============================================================ */

window.AI = (function () {

  let controller = null;
  let timer = null;

  /**
   * 发起流式对话
   * @param {Array}  messages  不含 system 的消息数组
   * @param {Object} opt       { model, onDelta, onThinking, onDone, onError }
   */
  async function chat(messages, opt = {}) {
    const cfg = window.APP_CONFIG || {};
    const key = window.Store.settings.apiKey();
    const model = opt.model || window.Store.settings.model();

    if (!key) {
      opt.onError && opt.onError('未配置 API Key。请到「我的 → API 设置」填写，或创建 assets/js/config.local.js');
      return;
    }

    /* 只带最近若干轮，避免上下文无限增长导致超长、超费 */
    const maxTurns = cfg.maxTurns || 12;
    const recent = messages.slice(-maxTurns * 2);

    controller = new AbortController();
    let settled = false;
    const settle = fn => { if (!settled) { settled = true; fn && fn(); } };
    const clearTimer = () => { if (timer) { clearTimeout(timer); timer = null; } };

    /* 超时保护：避免请求挂死后按钮永久卡在「停止」 */
    timer = setTimeout(() => {
      if (controller) controller.abort();
    }, cfg.requestTimeout || 90000);

    const body = {
      model,
      messages: [
        { role: 'system', content: cfg.systemPrompt || '' },
        ...recent
      ],
      stream: true,
      temperature: 0.3,
      max_tokens: 8192
    };

    let full = '';
    let reasoning = '';

    try {
      const res = await fetch(`${cfg.apiBase}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key}`
        },
        body: JSON.stringify(body),
        signal: controller.signal
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        let msg = `HTTP ${res.status}`;
        if (res.status === 401) msg = 'API Key 无效或已失效';
        else if (res.status === 402) msg = '账户余额不足';
        else if (res.status === 429) msg = '请求过于频繁，请稍后再试';
        else if (res.status === 400) msg = '请求格式错误（模型名可能不支持）';
        else if (res.status >= 500) msg = 'DeepSeek 服务端异常，请稍后重试';
        clearTimer();
        settle(() => opt.onError && opt.onError(`${msg}${errText ? '：' + errText.slice(0, 200) : ''}`));
        return;
      }

      if (!res.body) throw new Error('当前浏览器不支持流式响应');

      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const raw of lines) {
          const line = raw.trim();
          if (!line.startsWith('data:')) continue;
          const payload = line.slice(5).trim();
          if (payload === '[DONE]') {
            clearTimer();
            settle(() => opt.onDone && opt.onDone(full));
            return;
          }
          try {
            const json = JSON.parse(payload);
            const delta = json.choices && json.choices[0] && json.choices[0].delta;
            if (!delta) continue;
            if (delta.reasoning_content) {
              reasoning += delta.reasoning_content;
              if (!full && opt.onThinking) opt.onThinking(reasoning);
            }
            if (delta.content) {
              full += delta.content;
              opt.onDelta && opt.onDelta(delta.content, full);
            }
          } catch (e) { /* 忽略不完整分片 */ }
        }
      }

      /* 没有 content 但有 reasoning（推理型模型兜底） */
      if (!full && reasoning) {
        full = reasoning;
        opt.onDelta && opt.onDelta(reasoning, full);
      }

      clearTimer();
      settle(() => opt.onDone && opt.onDone(full));

    } catch (e) {
      clearTimer();
      if (e.name === 'AbortError') {
        settle(() => opt.onDone && opt.onDone(full, true));
      } else {
        settle(() => opt.onError && opt.onError(e.message || '网络请求失败'));
      }
    }
  }

  /**
   * 非流式一次性问答，用于结构化任务（如危险源识别）
   * @param {String} system 专用系统提示词
   * @param {String} user   用户内容
   * @param {Object} opt    { model, temperature, maxTokens }
   * @returns {Promise<String>} 完整回复文本
   */
  async function ask(system, user, opt = {}) {
    const cfg = window.APP_CONFIG || {};
    const key = window.Store.settings.apiKey();
    if (!key) throw new Error('未配置 API Key。请到「我的 → API 设置」填写。');
    const model = opt.model || window.Store.settings.model();

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), cfg.requestTimeout || 90000);

    try {
      const res = await fetch(`${cfg.apiBase}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key}`
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user }
          ],
          stream: false,
          temperature: opt.temperature === undefined ? 0.2 : opt.temperature,
          max_tokens: opt.maxTokens || 2048
        }),
        signal: ctrl.signal
      });

      if (!res.ok) {
        const t = await res.text().catch(() => '');
        let msg = `HTTP ${res.status}`;
        if (res.status === 401) msg = 'API Key 无效或已失效';
        else if (res.status === 402) msg = '账户余额不足';
        else if (res.status === 429) msg = '请求过于频繁，请稍后再试';
        else if (res.status === 400) msg = '请求格式错误（模型名可能不支持）';
        else if (res.status >= 500) msg = 'DeepSeek 服务端异常';
        throw new Error(`${msg}${t ? '：' + t.slice(0, 160) : ''}`);
      }

      const json = await res.json();
      const msg = json.choices && json.choices[0] && json.choices[0].message;
      return (msg && (msg.content || msg.reasoning_content)) || '';
    } finally {
      clearTimeout(timer);
    }
  }

  function abort() {
    if (controller) controller.abort();
  }

  return { chat, ask, abort };
})();
