// ============================================================
//  測驗內容設定檔：之後改題目、改結果，只要改這個檔案就好
// ============================================================
//
//  questions：題目。每個選項的 type 對應下面 results 的 key，
//             最後被選最多次的 type 就是測驗結果（平手時取 results 裡先出現的）。
//             題目加上 maxPick: 2 就變成「最多可選 2 個」的複選題，每個選到的選項各算 1 分。
//  results：  結果。media.type 可以是 "audio" 或 "video"，
//             media.src 放 media 資料夾裡的檔名。

window.QUIZ = {
  title: "工友限定！找到你的專屬天使",
  subtitle: "回答 4 個問題，收下一段專屬於你的行動員語音祝福",

  questions: [
    {
      text: "今年你最喜歡的表演是？",
      maxPick: 2,
      options: [
        { label: "樓上的好人", type: "yu" },
        { label: "家族排列", type: "gu" },
        { label: "草草戲劇節《第二幕》", type: "ko" },
        { label: "可愛的人們", type: "chuang" },
      ],
    },
    {
      text: "今天醒來，你希望是什麼樣的聲音呼喚你？",
      options: [
        { label: "大聲到隔壁街都聽得到的", type: "yu" },
        { label: "溫柔堅定的聲音", type: "gu" },
        { label: "變化多端的聲音", type: "ko" },
        { label: "接地氣的吆喝聲", type: "chuang" },
      ],
    },
    {
      text: "失戀的那天晚上，你希望朋友怎麼陪你？",
      options: [
        { label: "拉你去 KTV 吼到破音", type: "yu" },
        { label: "靜靜坐在旁邊，說一句「我在」", type: "gu" },
        { label: "每五分鐘換一種方式逗你笑", type: "ko" },
        { label: "帶你去夜市從頭吃到尾", type: "chuang" },
      ],
    },
    {
      text: "癡情工會要辦活動，你最想負責？",
      options: [
        { label: "拿麥克風上台炒熱全場", type: "yu" },
        { label: "在後台穩穩撐住所有人", type: "gu" },
        { label: "缺什麼角色就客串什麼", type: "ko" },
        { label: "在門口招呼大家、發零食", type: "chuang" },
      ],
    },
  ],

  results: {
    yu: {
      name: "余品潔",
      tag: "元氣擴音天使",
      desc: "你需要一點大聲的能量！用響亮到隔壁街都聽得到的祝福，把你從低潮裡喊醒。",
      media: { type: "audio", src: "media/angel-yu.mp3" },
    },
    gu: {
      name: "顧軒",
      tag: "溫柔守護天使",
      desc: "你值得被好好接住。用溫柔又堅定的聲音告訴你：慢慢來，沒關係。",
      media: { type: "audio", src: "media/angel-gu.mp3" },
    },
    ko: {
      name: "柯念萱",
      tag: "百變驚喜天使",
      desc: "你的日子需要一點驚喜！變化多端的聲音，讓每一天都有新的劇情。",
      media: { type: "audio", src: "media/angel-ko.mp3" },
    },
    chuang: {
      name: "莊庭瑜",
      tag: "接地氣應援天使",
      desc: "最實在的陪伴就是最好的陪伴。一聲接地氣的吆喝，替你把力氣補回來。",
      media: { type: "audio", src: "media/angel-chuang.mp3" },
    },
  },
};
