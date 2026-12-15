(function () {
  const quiz = window.QUIZ;
  const $ = (id) => document.getElementById(id);
  let answers = []; // 每題選到的 type 陣列，例如 [["yu","ko"], ["gu"], ...]

  function show(screenId) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $(screenId).classList.add("active");
    window.scrollTo(0, 0);
  }

  function next() {
    answers.length < quiz.questions.length ? renderQuestion() : renderResult();
  }

  function renderQuestion() {
    const i = answers.length;
    const q = quiz.questions[i];
    const maxPick = q.maxPick || 1;
    const picked = [];

    $("q-count").textContent = `Q${i + 1} / ${quiz.questions.length}`;
    $("progress-bar").style.width = `${(i / quiz.questions.length) * 100}%`;
    $("q-text").textContent = q.text;
    $("q-hint").textContent = maxPick > 1 ? `可複選，最多 ${maxPick} 個` : "";
    $("btn-back").style.visibility = i === 0 ? "hidden" : "visible";

    const btnNext = $("btn-next");
    btnNext.hidden = maxPick === 1;
    btnNext.disabled = true;
    btnNext.onclick = () => { answers.push(picked.map((o) => o.type)); next(); };

    const box = $("q-options");
    box.innerHTML = "";
    q.options.forEach((opt) => {
      const b = document.createElement("button");
      b.className = "option";
      b.textContent = opt.label;
      b.onclick = () => {
        if (maxPick === 1) {
          b.classList.add("picked");
          answers.push([opt.type]);
          setTimeout(next, 220);
          return;
        }
        // 複選：再點一次取消；已選滿就把最早選的換掉
        const at = picked.indexOf(opt);
        if (at >= 0) {
          picked.splice(at, 1);
          b.classList.remove("picked");
        } else {
          if (picked.length >= maxPick) {
            const old = picked.shift();
            box.children[q.options.indexOf(old)].classList.remove("picked");
          }
          picked.push(opt);
          b.classList.add("picked");
        }
        btnNext.disabled = picked.length === 0;
      };
      box.appendChild(b);
    });
    show("screen-question");
  }

  function pickResult() {
    const count = {};
    answers.flat().forEach((t) => (count[t] = (count[t] || 0) + 1));
    // 平手時取 results 裡先出現的
    return Object.keys(quiz.results).reduce((best, key) =>
      (count[key] || 0) > (count[best] || 0) ? key : best
    );
  }

  function renderResult() {
    const r = quiz.results[pickResult()];
    $("r-tag").textContent = r.tag;
    $("r-name").textContent = r.name;
    $("r-desc").textContent = r.desc;

    const tag = r.media.type === "video" ? "video" : "audio";
    const el = document.createElement(tag);
    el.src = r.media.src;
    el.controls = true;
    el.playsInline = true;
    $("r-media").innerHTML = "";
    $("r-media").appendChild(el);

    const dl = $("r-download");
    dl.href = r.media.src;
    dl.setAttribute("download", r.media.src.split("/").pop());
    dl.textContent = tag === "video" ? "⬇ 下載祝福影片" : "⬇ 下載語音祝福";

    show("screen-result");
    el.play().catch(() => {}); // 瀏覽器擋自動播放時就讓使用者自己按
  }

  // 標題在「！」後面斷行
  quiz.title.split(/(?<=！)/).forEach((part, k) => {
    if (k) $("quiz-title").appendChild(document.createElement("br"));
    $("quiz-title").appendChild(document.createTextNode(part));
  });
  $("quiz-subtitle").textContent = quiz.subtitle;
  document.title = quiz.title;

  $("btn-start").onclick = () => { answers = []; renderQuestion(); };
  $("btn-back").onclick = () => { answers.pop(); renderQuestion(); };
  $("btn-restart").onclick = () => {
    const m = $("r-media").firstChild;
    if (m) m.pause();
    show("screen-start");
  };
})();
