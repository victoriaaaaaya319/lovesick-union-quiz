// ============================================================
//  測驗內容設定檔：之後改題目、改結果，只要改這個檔案就好
// ============================================================
//
//  計分方式：每個選項有 types（對應下面 results 的 key），選到就幫那幾位各加 1 分，
//           最後最高分的行動員就是結果；同分時從最高分的人裡隨機挑一位。
//
//  題目設定：
//    maxPick: 3      → 可複選，最多 3 個
//    shuffle: true   → 每次進來選項順序打亂（避免大家發現「第一個都是余品潔」）
//  選項設定：
//    selectAll: true → 「全選」選項：等於把其他一般選項都選起來
//    exclusive: true → 選了它就不能再選別的（例如「都沒看過」）
//    popup: "..."    → 選了它，按下一步時會跳出這段話
//    note: "..."     → 選項下面的小字補充說明
//
//  「（待填）」開頭的是試算表裡還沒填的部分，拿到內容後直接取代掉即可。

window.QUIZ = {
  title: "看看誰最適合\n與你一起度過聖誕節",
  subtitle: "回答 5 個問題，收下一段專屬於你的行動員語音祝福",
  // 結果頁每個人都會看到的一段話（顯示在名字下面）
  resultMessage: "很高興今年阮劇團癡情工會能與你相遇，\n祝你聖誕快樂、新年快樂、天天都快樂！",

  questions: [
    {
      text: "冷冷的寒冬早晨，本來想在被子裡再賴床一下\n這時，有一個聲音將你喚醒……\n你覺得這個聲音是什麼樣的？",
      shuffle: true,
      options: [
        { label: "如雷貫耳的聲音", note: "（就是隔壁街都聽得到的程度）", types: ["yu"] },
        { label: "（待填）顧軒的聲音特質", types: ["gu"] },
        { label: "（待填）柯念萱的聲音特質", types: ["ko"] },
        { label: "（待填）吳明倫的聲音特質", types: ["wu"] },
        { label: "（待填）莊庭瑜的聲音特質", types: ["chuang"] },
      ],
    },
    {
      text: "醒來後，你發現今天是聖誕節\n你想要去哪裡、怎麼樣度過這一天呢？",
      shuffle: true,
      options: [
        { label: "（待填）余品潔假日喜歡做的事", types: ["yu"] },
        { label: "（待填）顧軒假日喜歡做的事", types: ["gu"] },
        { label: "（待填）柯念萱假日喜歡做的事", types: ["ko"] },
        { label: "待在家中安靜的閱讀、書寫", types: ["wu"] },
        { label: "（待填）莊庭瑜假日喜歡做的事", types: ["chuang"] },
      ],
    },
    {
      text: "這一天的行程，都有一位你最親近的夥伴陪伴你\n你希望這位夥伴可以怎麼陪伴你呢？",
      shuffle: true,
      options: [
        { label: "（待填）余品潔：安靜，還是一直講話？", types: ["yu"] },
        { label: "（待填）顧軒：安靜，還是一直講話？", types: ["gu"] },
        { label: "（待填）柯念萱：安靜，還是一直講話？", types: ["ko"] },
        { label: "（待填）吳明倫：安靜，還是一直講話？", types: ["wu"] },
        { label: "（待填）莊庭瑜：安靜，還是一直講話？", types: ["chuang"] },
      ],
    },
    {
      text: "到了傍晚，肚子有點餓了\n你今晚想要吃什麼呢？",
      shuffle: true,
      options: [
        { label: "（待填）余品潔愛吃的晚餐", types: ["yu"] },
        { label: "（待填）顧軒愛吃的晚餐", types: ["gu"] },
        { label: "（待填）柯念萱愛吃的晚餐", types: ["ko"] },
        { label: "（待填）吳明倫愛吃的晚餐", types: ["wu"] },
        { label: "（待填）莊庭瑜愛吃的晚餐", types: ["chuang"] },
      ],
    },
    {
      text: "回顧今年，你今年最喜歡哪幾部阮劇團的作品呢？",
      maxPick: 3,
      options: [
        { label: "樓上的好人", types: ["yu", "gu", "ko"] },
        { label: "家族排列", types: ["yu", "gu", "chuang"] },
        { label: "草草戲劇節第二幕", types: ["yu", "gu", "chuang"] },
        { label: "可愛的好人", types: [] }, // （待填）出場行動員
        { label: "小孩子才做選擇，我都愛啦", selectAll: true, exclusive: true },
        { label: "都沒看過", types: [], exclusive: true, popup: "明年我們會盯著你買票" },
      ],
    },
  ],

  results: {
    yu: {
      name: "余品潔",
      desc: "",
      photo: "photos/yu.jpg",
      media: { type: "audio", src: "media/angel-yu.mp3" },
    },
    gu: {
      name: "顧軒",
      desc: "",
      photo: "photos/gu.jpg",
      media: { type: "audio", src: "media/angel-gu.mp3" },
    },
    ko: {
      name: "柯念萱",
      desc: "",
      photo: "photos/ko.jpg",
      media: { type: "audio", src: "media/angel-ko.mp3" },
    },
    wu: {
      name: "吳明倫",
      desc: "",
      photo: "photos/wu.jpg",
      media: { type: "audio", src: "media/angel-wu.mp3" },
    },
    chuang: {
      name: "莊庭瑜",
      desc: "",
      photo: "photos/chuang.jpg",
      media: { type: "audio", src: "media/angel-chuang.mp3" },
    },
  },
};
