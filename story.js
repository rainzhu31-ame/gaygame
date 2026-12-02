// 劇本資料。engine.js 會讀取 window.STORY。
//
// 節點格式：
//   bg       背景名稱（對應 backgrounds）
//   speaker  說話者代號 zhou / shen（可省略 = 旁白）；名字由玩家在「角色命名」設定
//   text     內容；可用 {zhou} {shen} 代入玩家設定的名字
//   next     點擊文字框後前往的節點（沒有 choices 時使用）
//   choices  [{ text, to, set? }] 選項；set 會寫入旗標
//   end      true 表示此節點結束，會出現「回到標題」

window.STORY = {
  title: '星光之下',

  backgrounds: {
    school_gate: 'linear-gradient(180deg, #2b3a67 0%, #f4a97c 100%)',
    court:       'linear-gradient(180deg, #1d2b3a 0%, #4b7f6b 100%)',
    club_room:   'linear-gradient(180deg, #2e2233 0%, #7a5c8f 100%)',
    night:       'linear-gradient(180deg, #0b0d1f 0%, #263159 100%)',
  },

  nodes: {
    // ── 序章 ─────────────────────────────────────────
    start: {
      bg: 'school_gate',
      text: '新學期的第一天。你在校門口撞上了一個人，對方懷裡的書散了一地。',
      next: 'meet1',
    },
    meet1: {
      bg: 'school_gate', speaker: 'zhou',
      text: '喂，你要站在那裡擋路到什麼時候？',
      next: 'meet2',
    },
    meet2: {
      bg: 'school_gate', speaker: 'zhou',
      text: '……算了。幫我撿一下，好嗎？',
      choices: [
        { text: '蹲下來幫他撿書', to: 'help', set: { met_zhou: 1 } },
        { text: '先看看他是什麼人', to: 'look', set: { met_zhou: 1 } },
      ],
    },
    help: {
      bg: 'school_gate', speaker: 'zhou',
      text: '謝了。我叫{zhou}，你是新轉來的吧？',
      next: 'club_choice',
    },
    look: {
      bg: 'school_gate',
      text: '他抬起頭，陽光落在他微微汗濕的額髮上。你一時忘了自己要說什麼。',
      next: 'look2',
    },
    look2: {
      bg: 'school_gate', speaker: 'zhou',
      text: '你在看什麼？',
      next: 'club_choice',
    },
    club_choice: {
      bg: 'school_gate',
      text: '放學後，走廊上貼滿了社團招新的海報。你停在兩張海報前面。',
      choices: [
        { text: '去籃球場看看', to: 'court1', set: { route: 'zhou' } },
        { text: '去攝影社的教室看看', to: 'club1', set: { route: 'shen' } },
      ],
    },

    // ── 路線 A：周哲 ─────────────────────────────────
    court1: {
      bg: 'court', speaker: 'zhou',
      text: '你是來看球的？還是來找我的？',
      next: 'court2',
    },
    court2: {
      bg: 'court', speaker: 'zhou',
      text: '開玩笑的。我缺一個能陪我練投籃的人，要來試試嗎？',
      choices: [
        { text: '好啊', to: 'court3' },
        { text: '我不太會打', to: 'court3' },
      ],
    },
    court3: {
      bg: 'court',
      text: '你們練到夕陽西下。汗水順著他的下巴滴落，他忽然把球丟給你，笑得很用力。',
      next: 'court4',
    },
    court4: {
      bg: 'court', speaker: 'zhou',
      text: '你比我想像的厲害。下次還來嗎？',
      next: 'court5',
    },
    court5: {
      bg: 'court', speaker: 'zhou',
      text: '……其實我每天放學都會在這裡。如果你不來，我會有點無聊。',
      choices: [
        { text: '那我明天也來', to: 'ending_a' },
        { text: '那你要請我喝飲料', to: 'ending_a' },
      ],
    },
    ending_a: {
      bg: 'night',
      text: '【路線 A：{zhou}】之後的每一個傍晚，球場上都有你們的影子。\n\n（序章完）',
      end: true,
    },

    // ── 路線 B：沈墨 ─────────────────────────────────
    club1: {
      bg: 'club_room', speaker: 'shen',
      text: '……門沒關。要進來就進來，別站在門口。',
      next: 'club2',
    },
    club2: {
      bg: 'club_room', speaker: 'shen',
      text: '你是新生？攝影社缺一個負責暗房的人。',
      next: 'club3',
    },
    club3: {
      bg: 'club_room',
      text: '他低著頭調整底片的角度，側臉被紅色燈光照亮，安靜得像一幅畫。',
      choices: [
        { text: '我想學', to: 'club4' },
        { text: '你拍的是什麼？', to: 'club3b' },
      ],
    },
    club3b: {
      bg: 'club_room', speaker: 'shen',
      text: '……放學後的走廊。還有等了很久的人。',
      next: 'club4',
    },
    club4: {
      bg: 'club_room', speaker: 'shen',
      text: '……你明天也會來嗎？',
      next: 'club5',
    },
    club5: {
      bg: 'club_room', speaker: 'shen',
      text: '如果你來，我可以把今天拍的照片給你看。',
      choices: [
        { text: '當然', to: 'ending_b' },
        { text: '好，約定好了', to: 'ending_b' },
      ],
    },
    ending_b: {
      bg: 'night',
      text: '【路線 B：{shen}】暗房裡的紅光，成了只屬於你們的秘密。\n\n（序章完）',
      end: true,
    },
  },
};
