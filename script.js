let selectedAge = "";
let selectedGender = "";
let currentIndex = 0;
let totalScore = 0;
let finalResultText = "";
let answers = [];
let lastSavedDate = "";
let lastSavedIndex = -1;
let selectedDate = "";

const questions = [
  { question: "1. 汁物（みそ汁・スープ）", choices: [
    { text: "2杯以上/日", score: 3 },
    { text: "1杯/日", score: 2 },
    { text: "2〜3回/週", score: 1 },
    { text: "1回以下/週", score: 0 }
  ]},
  { question: "2. 漬物・梅干し・佃煮など", choices: [
    { text: "2回以上/日", score: 3 },
    { text: "1回/日", score: 2 },
    { text: "2〜3回/週", score: 1 },
    { text: "1回以下/週", score: 0 }
  ]},
  { question: "3. ちくわ、かまぼこなどの練り製品", choices: [
    { text: "4回以上/週", score: 2 },
    { text: "2〜3回/週", score: 1 },
    { text: "1回以下/週", score: 0 }
  ]},
  { question: "4. 塩魚や干物など", choices: [
    { text: "4回以上/週", score: 2 },
    { text: "2〜3回/週", score: 1 },
    { text: "1回以下/週", score: 0 }
  ]},
  { question: "5. ハムやソーセージ", choices: [
    { text: "4回以上/週", score: 2 },
    { text: "2〜3回/週", score: 1 },
    { text: "1回以下/週", score: 0 }
  ]},
  { question: "6. うどん・ラーメンなどの麺類", choices: [
    { text: "4回以上/週", score: 3 },
    { text: "2〜3回/週", score: 2 },
    { text: "1回以下/週", score: 1 },
    { text: "食べない", score: 0 }
  ]},
  { question: "7. せんべい・おかき・ポテトチップス", choices: [
    { text: "4回以上/週", score: 2 },
    { text: "2〜3回/週", score: 1 },
    { text: "1回以下/週", score: 0 }
  ]},
  { question: "8. 出来上がった料理に調味料をかけますか？", choices: [
    { text: "2回以上/日", score: 3 },
    { text: "1回/日", score: 2 },
    { text: "2〜6回/週", score: 1 },
    { text: "1回以下/週", score: 0 }
  ]},
  { question: "9. 麺類の汁・スープを飲みますか？", choices: [
    { text: "すべて飲む", score: 3 },
    { text: "半分くらい飲む", score: 2 },
    { text: "少し飲む", score: 1 },
    { text: "ほとんど飲まない", score: 0 }
  ]},
  { question: "10. 昼食でコンビニ弁当などを利用しますか？", choices: [
    { text: "6回以上/週", score: 3 },
    { text: "2〜5回/週", score: 2 },
    { text: "1回/週", score: 1 },
    { text: "利用しない", score: 0 }
  ]},
  { question: "11. 夕食で外食やお惣菜などを利用しますか？", choices: [
    { text: "6回以上/週", score: 3 },
    { text: "2〜5回/週", score: 2 },
    { text: "1回/週", score: 1 },
    { text: "利用しない", score: 0 }
  ]},
  { question: "12. 家庭の味は外食と比べていかがですか？", choices: [
    { text: "濃い", score: 3 },
    { text: "同じ", score: 2 },
    { text: "薄い", score: 0 }
  ]},
  { question: "13. 食事の量は多いと思いますか？", choices: [
    { text: "人より多い", score: 3 },
    { text: "普通", score: 1 },
    { text: "人より少ない", score: 0 }
  ]}
];

// リーフレット「少しの工夫で減塩に」に載っている工夫のみを使う
// targets は質問のインデックス（0始まり）。その質問で2点以上だった時に表示する
const tips = [
  { targets: [2, 4], text: "見えない塩分に要注意!! ちくわ1本 食塩相当量0.6g、ハム1枚 0.4g、ウインナー1本 0.5g。目には見えませんが、ハムやウインナー、ちくわなどの加工品には塩分が多く含まれています。食べる量や回数に注意しましょう。" },
  { targets: [5, 8], text: "麺類の汁は全部飲まずに残しましょう。ラーメン1杯の汁は、全部飲むと食塩相当量7g、半分飲むと3.5gで、-3.5gの減塩になります。汁を飲まなくても、麺が汁を吸っていたり、麺に汁がからんでいます。麺自体にも塩分が含まれています。" },
  { targets: [7], text: "家庭で使う醤油をだし醤油や減塩醤油に変えるだけで、誰でも手軽に減塩に取り組めます。濃口醤油（小さじ1）食塩相当量0.9g → だし醤油（小さじ1）0.4g、減塩醤油（小さじ1）0.5gで、-0.5gになります。" },
  { targets: [7], text: "ソースや醤油は、かけるよりつけましょう。ソースは、かける（目安大さじ2）食塩相当量2.2g → つける（大さじ1）1.1gで、-1.1gになります。レモンや辛子・わさびなどの酸味や香辛料を加えると、さらに少ない量で美味しく食べることができます。" }
];

function getResultMessage(score) {
  if (score <= 8) return "上手に減塩できています。今の食生活を続けましょう。";
  if (score <= 13) return "減塩までもう一歩！塩分の多い物をもう少し減らしましょう。";
  if (score <= 19) return "食塩量は多めです。食生活の中で減塩の工夫が必要です。";
  return "食塩量はかなり多めです。0点、1点の項目を増やしましょう。";
}

function bandLabel(score) {
  if (score <= 8) return "0〜8点（上手に減塩できています）";
  if (score <= 13) return "9〜13点（減塩までもう一歩）";
  if (score <= 19) return "14〜19点（食塩量は多めです）";
  return "20点以上（食塩量はかなり多めです）";
}

// 端末のローカル日付で "YYYY-MM-DD" を作る（UTCずれで前日扱いになるのを防ぐ）
function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function loadData() {
  return JSON.parse(localStorage.getItem("saltCheckData") || "{}");
}

function storeData(data) {
  localStorage.setItem("saltCheckData", JSON.stringify(data));
}

document.getElementById("start-btn").onclick = () => {
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("age-screen").style.display = "block";
};

document.querySelectorAll(".age-btn").forEach(btn => {
  btn.onclick = () => {
    selectedAge = btn.textContent;
    document.getElementById("age-screen").style.display = "none";
    document.getElementById("gender-screen").style.display = "block";
  };
});

document.querySelectorAll(".gender-btn").forEach(btn => {
  btn.onclick = () => {
    selectedGender = btn.textContent;
    document.getElementById("gender-screen").style.display = "none";
    showQuestion();
  };
});

function showQuestion() {
  document.getElementById("question-screen").style.display = "block";
  const q = questions[currentIndex];
  document.getElementById("question-text").textContent = q.question;

  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";

  q.choices.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = c.text;
    btn.onclick = () => {
      answers.push({ question: q.question, choice: c.text, score: c.score });
      totalScore += c.score;
      currentIndex++;
      if (currentIndex >= questions.length) showResult();
      else showQuestion();
    };
    choicesDiv.appendChild(btn);
  });
}

function showResult() {
  document.getElementById("question-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "block";

  document.getElementById("score-text").textContent = `合計点：${totalScore}点`;
  finalResultText = getResultMessage(totalScore);
  document.getElementById("result-text").textContent = finalResultText;

  buildFeedback();
  saveResult();
}

function buildFeedback() {
  const div = document.getElementById("feedback");
  const high = answers.filter(a => a.score >= 2);
  let html = "";

  if (high.length === 0) {
    html += "<p>点数が高かった項目はありませんでした。</p>";
  } else {
    html += "<h4 style='margin-bottom:5px;'>点数が高かった項目</h4>";
    high.forEach(a => {
      html += `<p style='margin:2px 0;'>・${a.question}：${a.choice}（${a.score}点）</p>`;
    });

    const shown = tips.filter(t => t.targets.some(i => answers[i] && answers[i].score >= 2));
    if (shown.length > 0) {
      html += "<h4 style='margin:15px 0 5px 0;'>少しの工夫で減塩に</h4>";
      shown.forEach(t => {
        html += `<p style='margin:2px 0;'>・${t.text}</p>`;
      });
    }
  }

  div.innerHTML = html;
}

function saveResult() {
  const today = todayKey();
  const data = loadData();

  if (!data[today]) data[today] = [];

  data[today].push({
    age: selectedAge,
    gender: selectedGender,
    score: totalScore,
    result: finalResultText,
    answers: answers
  });

  storeData(data);
  lastSavedDate = today;
  lastSavedIndex = data[today].length - 1;
}

document.getElementById("restart-btn").onclick = () => {
  resetAll();
  document.getElementById("result-screen").style.display = "none";
  document.getElementById("start-screen").style.display = "block";
};

document.getElementById("delete-result-btn").onclick = () => {
  if (lastSavedIndex < 0) return;
  if (!confirm("この結果を削除しますか？")) return;

  const data = loadData();
  if (data[lastSavedDate]) {
    data[lastSavedDate].splice(lastSavedIndex, 1);
    if (data[lastSavedDate].length === 0) delete data[lastSavedDate];
    storeData(data);
  }

  resetAll();
  document.getElementById("result-screen").style.display = "none";
  document.getElementById("start-screen").style.display = "block";
};

function resetAll() {
  selectedAge = "";
  selectedGender = "";
  currentIndex = 0;
  totalScore = 0;
  answers = [];
  lastSavedDate = "";
  lastSavedIndex = -1;
}

document.getElementById("list-btn").onclick = showListScreen;

function showListScreen() {
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("list-screen").style.display = "block";

  selectedDate = todayKey();
  document.getElementById("date-picker").value = selectedDate;
  renderList();
}

document.getElementById("date-picker").onchange = (e) => {
  selectedDate = e.target.value;
  renderList();
};

function renderList() {
  const data = loadData();
  const list = data[selectedDate] || [];

  const summary = createSummary(list);
  renderSummary(summary);

  const content = document.getElementById("list-content");
  content.innerHTML = "";

  if (list.length === 0) {
    content.innerHTML = "<p style='text-align:center;'>まだデータがありません。</p>";
    return;
  }

  list.forEach((item, i) => {
    const card = document.createElement("div");
    card.style.cssText = "background: white; padding: 15px; border-radius: 8px; margin-bottom: 10px; border: 1px solid #ccc;";

    const title = document.createElement("p");
    title.style.cssText = "margin:0 0 5px 0;";
    title.innerHTML = `<strong>${i + 1}人目</strong>`;
    card.appendChild(title);

    const attr = document.createElement("p");
    attr.style.margin = "0";
    attr.innerHTML = `属性：${item.age} / ${item.gender} | <strong>${item.score}点</strong>`;
    card.appendChild(attr);

    const res = document.createElement("p");
    res.style.cssText = "margin:5px 0 0 0; color: #d9534f;";
    res.textContent = item.result;
    card.appendChild(res);

    const del = document.createElement("button");
    del.className = "sub-btn";
    del.textContent = "このデータを削除";
    del.style.cssText = "margin-top:10px; font-size:14px;";
    del.onclick = () => {
      if (!confirm(`${i + 1}人目のデータを削除しますか？`)) return;
      const d = loadData();
      d[selectedDate].splice(i, 1);
      if (d[selectedDate].length === 0) delete d[selectedDate];
      storeData(d);
      renderList();
    };
    card.appendChild(del);

    content.appendChild(card);
  });
}

function createSummary(list) {
  const summary = { age: {}, gender: {}, result: {} };
  list.forEach(item => {
    summary.age[item.age] = (summary.age[item.age] || 0) + 1;
    summary.gender[item.gender] = (summary.gender[item.gender] || 0) + 1;
    const band = bandLabel(item.score);
    summary.result[band] = (summary.result[band] || 0) + 1;
  });
  return summary;
}

function renderSummary(summary) {
  const div = document.getElementById("summary-content");
  div.innerHTML = "";
  if (Object.keys(summary.age).length === 0) return;

  let html = "<div style='display:flex; justify-content:space-around; flex-wrap:wrap; font-size:18px; text-align:left;'>";

  html += "<div><h4 style='margin-bottom:5px;'>年代別</h4>";
  for (const key in summary.age) { html += `<p style='margin:2px 0;'>${key}：${summary.age[key]}人</p>`; }
  html += "</div>";

  html += "<div><h4 style='margin-bottom:5px;'>性別別</h4>";
  for (const key in summary.gender) { html += `<p style='margin:2px 0;'>${key}：${summary.gender[key]}人</p>`; }
  html += "</div>";

  html += "<div><h4 style='margin-bottom:5px;'>評価区分別</h4>";
  for (const key in summary.result) { html += `<p style='margin:2px 0;'>${key}：${summary.result[key]}人</p>`; }
  html += "</div></div>";

  div.innerHTML = html;
}

document.getElementById("back-btn").onclick = () => {
  document.getElementById("list-screen").style.display = "none";
  document.getElementById("start-screen").style.display = "block";
};

document.getElementById("export-btn").onclick = () => {
  const data = localStorage.getItem("saltCheckData") || "{}";
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "saltCheckData.json";
  a.click();

  URL.revokeObjectURL(url);
};

document.getElementById("csv-btn").onclick = () => {
  const data = loadData();
  const rows = [["日付", "年代", "性別", "点数", "評価"]];

  Object.keys(data).sort().forEach(date => {
    data[date].forEach(item => {
      rows.push([date, item.age, item.gender, item.score, item.result]);
    });
  });

  const csv = "\uFEFF" + rows.map(r =>
    r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")
  ).join("\r\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "saltCheckData.csv";
  a.click();

  URL.revokeObjectURL(url);
};
