// 極簡 Galgame 引擎：打字效果、選項、存讀檔。
(function () {
  'use strict';

  const SAVE_KEY = 'gaygame-save-v1';
  const S = window.STORY;
  const $ = (id) => document.getElementById(id);

  const ui = {
    title: $('title-screen'),
    game: $('game-screen'),
    bg: $('bg'),
    speaker: $('speaker'),
    text: $('text'),
    box: $('textbox'),
    choices: $('choices'),
    toast: $('toast'),
  };

  let cur = null;        // 目前節點 id
  let flags = {};        // 劇情旗標
  let timer = null;      // 打字計時器
  let fullText = '';     // 完整文字
  let afterType = null;  // 打字結束後的回呼
  let busy = false;      // 打字中

  // ── 工具 ───────────────────────────────────────────
  function toast(msg) {
    ui.toast.textContent = msg;
    ui.toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { ui.toast.hidden = true; }, 1500);
  }

  function setBg(name) {
    ui.bg.style.background = S.backgrounds[name] || '#111';
  }

  // ── 打字效果 ───────────────────────────────────────
  function stopTyping() {
    if (timer) { clearInterval(timer); timer = null; }
    busy = false;
  }

  function typeOut(str, done) {
    stopTyping();
    fullText = str;
    afterType = done;
    busy = true;
    const chars = [...str];
    let i = 0;
    ui.text.textContent = '';
    timer = setInterval(() => {
      i++;
      ui.text.textContent = chars.slice(0, i).join('');
      if (i >= chars.length) finishTyping();
    }, 30);
  }

  function finishTyping() {
    if (!busy) return;
    stopTyping();
    ui.text.textContent = fullText;
    const cb = afterType;
    afterType = null;
    if (cb) cb();
  }

  // ── 節點顯示 ───────────────────────────────────────
  function show(id) {
    const n = S.nodes[id];
    if (!n) { toast('找不到場景：' + id); return; }
    cur = id;
    setBg(n.bg);
    ui.speaker.textContent = n.speaker || '';
    ui.speaker.hidden = !n.speaker;
    ui.choices.innerHTML = '';
    typeOut(n.text, () => renderOptions(n));
  }

  function renderOptions(n) {
    let opts = [];
    if (n.choices) {
      opts = n.choices.map((c) => ({
        text: c.text,
        run: () => {
          Object.assign(flags, c.set || {});
          show(c.to);
        },
      }));
    } else if (n.end) {
      opts = [{ text: '回到標題', run: showTitle }];
    }
    ui.choices.innerHTML = '';
    opts.forEach((o) => {
      const b = document.createElement('button');
      b.textContent = o.text;
      b.onclick = (e) => { e.stopPropagation(); o.run(); };
      ui.choices.appendChild(b);
    });
  }

  // 點擊文字框：打字中則直接完成；否則前往下一段
  function advance() {
    if (busy) { finishTyping(); return; }
    const n = S.nodes[cur];
    if (n && !n.choices && !n.end && n.next) show(n.next);
  }

  // ── 存讀檔 ─────────────────────────────────────────
  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ cur, flags }));
      toast('已存檔');
    } catch (e) {
      toast('無法存檔（瀏覽器限制）');
    }
  }

  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) { toast('沒有存檔'); return false; }
      const data = JSON.parse(raw);
      if (!data || !S.nodes[data.cur]) { toast('存檔已損壞'); return false; }
      flags = data.flags || {};
      showGame();
      show(data.cur);
      toast('已讀檔');
      return true;
    } catch (e) {
      toast('無法讀檔');
      return false;
    }
  }

  // ── 畫面切換 ───────────────────────────────────────
  function showTitle() {
    stopTyping();
    ui.game.hidden = true;
    ui.title.hidden = false;
  }

  function showGame() {
    ui.title.hidden = true;
    ui.game.hidden = false;
  }

  function newGame() {
    flags = {};
    showGame();
    show('start');
  }

  // ── 初始化 ─────────────────────────────────────────
  function init() {
    $('game-title').textContent = S.title;
    document.title = S.title;

    $('btn-new').onclick = newGame;
    $('btn-continue').onclick = () => load();
    $('btn-save').onclick = (e) => { e.stopPropagation(); save(); };
    $('btn-load').onclick = (e) => { e.stopPropagation(); load(); };
    $('btn-title').onclick = (e) => { e.stopPropagation(); showTitle(); };

    ui.box.addEventListener('click', advance);

    document.addEventListener('keydown', (e) => {
      if (ui.game.hidden) return;
      if (e.key === ' ' || e.key === 'Enter') {
        if (ui.choices.children.length === 0) { e.preventDefault(); advance(); }
      }
    });

    showTitle();
  }

  init();
})();
