(function () {
  const quiz = window.QUIZ;
  const $ = (id) => document.getElementById(id);
  let answers = []; // 每題選到的選項物件陣列
  let orders = [];  // 每題選項的顯示順序（打亂後固定，回上一題時順序不變）

  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function show(screenId) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $(screenId).classList.add("active");
    document.querySelector(".card").classList.toggle("bare", screenId === "screen-result");
    window.scrollTo(0, 0);
  }

  function next() {
    answers.length < quiz.questions.length ? renderQuestion() : renderResult();
  }

  function popup(text, then) {
    $("popup-text").textContent = text;
    $("popup").hidden = false;
    $("popup-ok").onclick = () => { $("popup").hidden = true; then(); };
  }

  function renderQuestion() {
    const i = answers.length;
    const q = quiz.questions[i];
    const maxPick = q.maxPick || 1;
    const opts = orders[i];
    let picked = [];

    $("q-count").textContent = `Q${i + 1} / ${quiz.questions.length}`;
    $("progress-bar").style.width = `${(i / quiz.questions.length) * 100}%`;
    $("q-text").textContent = q.text;
    $("q-hint").textContent = maxPick > 1 ? `可複選，最多 ${maxPick} 個` : "";
    $("btn-back").style.visibility = i === 0 ? "hidden" : "visible";

    const btnNext = $("btn-next");
    btnNext.hidden = maxPick === 1;
    btnNext.disabled = true;
    btnNext.textContent = i === quiz.questions.length - 1 ? "看結果 ♥" : "下一題 →";
    btnNext.onclick = () => {
      answers.push(picked);
      const p = picked.find((o) => o.popup);
      p ? popup(p.popup, next) : next();
    };

    const box = $("q-options");
    box.innerHTML = "";
    const buttons = new Map();

    function refresh() {
      buttons.forEach((b, o) => b.classList.toggle("picked", picked.includes(o)));
      btnNext.disabled = picked.length === 0;
    }

    opts.forEach((opt) => {
      const b = document.createElement("button");
      b.className = "option";
      const label = document.createElement("span");
      label.className = "opt-label";
      label.textContent = opt.label;
      b.appendChild(label);
      if (opt.note) {
        const note = document.createElement("small");
        note.className = "opt-note";
        note.textContent = opt.note;
        b.appendChild(note);
      }
      b.onclick = () => {
        if (maxPick === 1) {
          picked = [opt];
          refresh();
          answers.push(picked);
          setTimeout(next, 220);
          return;
        }
        if (picked.includes(opt)) {
          picked = picked.filter((o) => o !== opt); // 再點一次取消
        } else if (opt.exclusive) {
          picked = [opt]; // 「全選」「都沒看過」：只留它自己
        } else {
          picked = picked.filter((o) => !o.exclusive);
          if (picked.length >= maxPick) picked.shift(); // 選滿就換掉最早選的
          picked.push(opt);
        }
        refresh();
      };
      buttons.set(opt, b);
      box.appendChild(b);
    });
    show("screen-question");
  }

  function scoreOf(opt, q) {
    if (opt.selectAll) {
      // 等於選了這題所有一般選項
      return q.options.filter((o) => !o.selectAll && !o.exclusive).flatMap((o) => o.types || []);
    }
    return opt.types || [];
  }

  function pickResult() {
    const score = {}; // 一般題目的分數
    const tie = {};   // 決勝題的分數，只有同分時才看
    Object.keys(quiz.results).forEach((k) => (score[k] = tie[k] = 0));
    answers.forEach((opts, i) => {
      const q = quiz.questions[i];
      const target = q.tieBreaker ? tie : score;
      opts.forEach((o) => scoreOf(o, q).forEach((t) => target[t]++));
    });
    const best = (keys, pts) => {
      const top = Math.max(...keys.map((k) => pts[k]));
      return keys.filter((k) => pts[k] === top);
    };
    const winners = best(best(Object.keys(score), score), tie);
    console.log("分數", score, "決勝題", tie); // 方便測試時看分數
    return winners[Math.floor(Math.random() * winners.length)];
  }

  function renderResult() {
    const r = quiz.results[pickResult()];
    $("r-name").textContent = r.name;

    // 有照片就顯示照片，照片還沒放或讀不到就顯示愛心
    const photo = $("r-photo");
    photo.hidden = true;
    $("r-heart").hidden = false;
    if (r.photo) {
      photo.onload = () => { photo.hidden = false; $("r-heart").hidden = true; };
      photo.onerror = () => { photo.hidden = true; $("r-heart").hidden = false; };
      photo.alt = r.name;
      photo.src = r.photo;
    }
    $("r-tag").textContent = r.tag || "";
    $("r-tag").hidden = !r.tag;
    $("r-desc").textContent = r.desc || "";
    $("r-desc").hidden = !r.desc;

    const tag = r.media.type === "video" ? "video" : "audio";
    const el = document.createElement(tag);
    el.src = r.media.src;
    el.controls = true;
    el.playsInline = true;
    $("r-media").innerHTML = "";
    $("r-media").appendChild(el);

    // 不開放下載：按鈕換成說明文字，播放器選單裡的下載也關掉
    $("r-nodownload").textContent = r.noDownload || "";
    $("r-nodownload").hidden = !r.noDownload;
    $("r-download").hidden = !!r.noDownload;
    if (r.noDownload) el.setAttribute("controlsList", "nodownload");

    const dl = $("r-download");
    dl.href = r.media.src;
    dl.setAttribute("download", r.media.src.split("/").pop());
    dl.textContent = tag === "video" ? "⬇ 下載祝福影片" : "⬇ 下載語音祝福";

    $("progress-bar").style.width = "100%";
    show("screen-result");
    el.play().catch(() => {}); // 瀏覽器擋自動播放時就讓使用者自己按
  }

  // 標題裡的 \n 就是換行
  quiz.title.split("\n").forEach((part, k) => {
    if (k) $("quiz-title").appendChild(document.createElement("br"));
    $("quiz-title").appendChild(document.createTextNode(part));
  });
  $("quiz-subtitle").textContent = quiz.subtitle;
  $("r-message").textContent = quiz.resultMessage || "";
  $("r-message").hidden = !quiz.resultMessage;
  document.title = quiz.title.replace("\n", "");

  $("btn-start").onclick = () => {
    answers = [];
    orders = quiz.questions.map((q) => (q.shuffle ? shuffled(q.options) : q.options));
    renderQuestion();
  };
  $("btn-back").onclick = () => { answers.pop(); renderQuestion(); };
  $("btn-restart").onclick = () => {
    const m = $("r-media").firstChild;
    if (m) m.pause();
    show("screen-start");
  };
})();
