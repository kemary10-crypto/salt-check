let selectedAge = "";
let selectedGender = "";
let currentIndex = 0;
let totalScore = 0;
let finalResultText = "";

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

function getResultMessage(score) {
  if (score <= 8) return "上手に減塩できています。今の食生活を続けましょう。";
  if (score <= 13) return "減塩までもう一歩！塩分の多い物をもう少し減らしましょう。";
  if (score <= 19) return "食塩量は多めです。食生活の中で減塩の工夫が必要です。";
  return "食塩量はかなり多めです。0点、1点の項目を増やしましょう。";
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

  saveResult();
}

function saveResult() {
  const today = new Date().toISOString().slice(0, 10);
  const data = JSON.parse(localStorage.getItem("saltCheckData") || "{}");

  if (!data[today]) data[today] = [];

  data[today].push({
    age: selectedAge,
    gender: selectedGender,
    score: totalScore,
    result: finalResultText
  });

  localStorage.setItem("saltCheckData", JSON.stringify(data));
}

document.getElementById("restart-btn").onclick = () => {
  resetAll();
  document.getElementById("result-screen").style.display = "none";
  document.getElementById("start-screen").style.display = "block";
};

function resetAll() {
  selectedAge = "";
  selectedGender = "";
  currentIndex = 0;
  totalScore = 0;
}

document.getElementById("list-btn").onclick = showListScreen;

function showListScreen() {
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("list-screen").style.display = "block";

  const today = new Date().toISOString().slice(0, 10);
  const data = JSON.parse(localStorage.getItem("saltCheckData") || "{}");
  const list = data[today] || [];

  const summary = createSummary(list);
  renderSummary(summary);

  const content = document.getElementById("list-content");
  content.innerHTML = "";

  if (list.length === 0) {
    content.innerHTML = "<p style='text-align:center;'>まだデータがありません。</p>";
    return;
  }

  list.forEach((item, i) => {
    content.innerHTML += `
      <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 10px; border: 1px solid #ccc;">
        <p style="margin:0 0 5px 0;"><strong>${i + 1}人目</strong></p>
        <p style="margin:0;">属性：${item.age} / ${item.gender} | <strong>${item.score}点</strong></p>
        <p style="margin:5px 0 0 0; color: #d9534f;">${item.result}</p>
      </div>
    `;
  });
}

function createSummary(list) {
  const summary = { age: {}, gender: {}, result: {} };
  list.forEach(item => {
    summary.age[item.age] = (summary.age[item.age] || 0) + 1;
    summary.gender[item.gender] = (summary.gender[item.gender] || 0) + 1;
    summary.result[item.result] = (summary.result[item.result] || 0) + 1;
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