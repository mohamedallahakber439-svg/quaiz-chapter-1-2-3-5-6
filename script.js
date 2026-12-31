// ==========================================
// منصة التفوق التعليمية
// بنك أسئلة الأعداد المركبة والدوال
// ==========================================

const questions = [

{
q: "مرافق العدد (ت - ت²) هو ......",
o: ["1 - ت", "1 + ت", "-1 - ت", "-1 + ت"],
a: 0
},

{
q: "مرافق العدد 2ت²² - ت⁷ هو ......",
o: ["-(2 + ت)", "2 + ت", "-2 + ت", "2 - ت"],
a: 0
},

{
q: "مرافق العدد (2 + ت)² هو ......",
o: ["3 + 4ت", "4 - 3ت", "3 + 4ت", "3 - 4ت"],
a: 3
},

{
q: "العدد -ت ...... للعدد ت",
o: ["مرافقه", "معكوسه الجمعي", "معكوسه الضربي", "كل ما سبق"],
a: 3
},

{
q: "أبسط صورة للعدد التخيلي ت⁻³⁹ هي ......",
o: ["-ت", "ت", "-1", "1"],
a: 1
},

{
q: "إذا كان ن ∈ ص فإن ت^(4ن - 5) = ......",
o: ["ت", "-ت", "1", "-1"],
a: 1
},

{
q: "ناتج المقدار ت²⁰²³ + ت²⁰²⁴ + ت²⁰²⁵ + ت²⁰²⁶ = ......",
o: ["1", "صفر", "ت", "-1"],
a: 1
},

{
q: "المقدار (1 + 2ت⁵)(4 + 2ت⁷ + 4ت¹²) = ......",
o: ["12 - 14ت", "12 + 14ت", "8 + 14ت", "12 + 10ت"],
a: 1
},

{
q: "إذا كان س = -1 أحد جذري المعادلة س² - ك س - 6 = 0 فإن مجموع الجذرين = ......",
o: ["-5", "5", "6", "-6"],
a: 1
},

{
q: "إذا كان ل ، م هما جذرا المعادلة س² + 4س + 5 = 0 فإن ل²م + م²ل = ......",
o: ["20", "-20", "9", "-9"],
a: 1
},

{
q: "المعادلة التربيعية التي جذراها 6 ، -10 هي ......",
o: ["س² - 4س - 60 = 0", "س² - 4س + 60 = 0", "س² + 4س - 60 = 0", "س² + 4س + 60 = 0"],
a: 2
},

{
q: "المعادلة التربيعية التي جذراها 4ت ، -4ت هي ......",
o: ["س² + 16 = 0", "س² - 16 = 0", "س² + 8 = 0", "س² - 8 = 0"],
a: 0
},

{
q: "إذا كان ل ، م جذري المعادلة س² - 5س + 3 = 0 فإن المعادلة التي جذراها ل + م ، ل م هي ......",
o: ["س² - 8س + 15 = 0", "س² + 8س + 15 = 0", "س² - 5س + 3 = 0", "س² - 15س + 8 = 0"],
a: 0
},

{
q: "إذا كانت الدالة د(س) = -4 فإن د تكون سالبة في الفترة ......",
o: ["]0 ، ∞[", "]-∞ ، 0[", "[0 ، ∞[", "]-∞ ، ∞["],
a: 3
},

{
q: "إذا كانت د(س) = 3س فإن إشارة الدالة تكون سالبة في الفترة ......",
o: ["]0 ، ∞[", "]-∞ ، ∞[", "]-∞ ، 0[", "[0 ، ∞["],
a: 2
},

{
q: "الدالة د(س) = 2س - 4 تكون موجبة في الفترة ......",
o: ["]0 ، ∞[", "]-∞ ، 2[", "]2 ، ∞[", "]-∞ ، 0["],
a: 2
},

{
q: "إذا كانت د: [-4 ، 7] → ح حيث د(س) = س + 2 فإن د(س) تكون سالبة عندما س ∈ ......",
o: ["[-4 ، -2[", "]-2 ، 7]", "[-2 ، 7]", "]-∞ ، -2["],
a: 0
},

{
q: "الدالة د(س) = 10 - 2س تكون غير سالبة عندما ......",
o: ["س ≥ 5", "س > 5", "س ≤ 5", "س < 5"],
a: 2
},

{
q: "الدالة د(س) = س² + 1 تكون موجبة لكل س ∈ ......",
o: ["ح", "ص", "ط", "الأعداد السالبة فقط"],
a: 0
},

{
q: "إذا كان ع = 2 - 3ت فإن ع⁻¹ = ......",
o: ["2/13 - 3ت/13", "3/13 + 2ت/13", "2/13 + 3ت/13", "2 + 3ت"],
a: 2
},

{
q: "إذا كان أ = 4 + 3ت ، ب = 2 + 3ت فإن أ² - 2أب + ب² = ......",
o: ["4", "2", "-4", "8"],
a: 0
},

{
q: "مجموعة حل المعادلة س² + 25 = 0 في مجموعة الأعداد المركبة هي ......",
o: ["{5 ، -5}", "{25ت ، -25ت}", "{5ت ، -5ت}", "{25 ، -25}"],
a: 2
},

{
q: "إذا كان س + ص ت¹³ = 9ت فإن ص^س = ......",
o: ["0", "9", "1", "81"],
a: 2
},

{
q: "إذا كان 6ت²⁰ + 5ت¹⁷ = س + ت ص فإن س × ص = ......",
o: ["11", "1", "30", "35"],
a: 2
},

{
q: "إذا كانت (س - 3) + ص ت = 5ت فإن س × ص = ......",
o: ["15", "8", "3", "5"],
a: 0
}

];

// ==========================================
// متغيرات الامتحان
// ==========================================

let currentQuestion = 0;
let student = "";
let answers = {};
let examFinished = false;

const ADMIN_PASSWORD = "1234";

// ==========================================
// التنقل بين الصفحات
// ==========================================

function showPage(pageId) {
  document.querySelectorAll("main > section").forEach(section => {
    section.classList.add("hidden");
  });

  document.getElementById(pageId).classList.remove("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// بدء الامتحان
// ==========================================

function startExam() {
  const nameInput = document.getElementById("studentName");

  student = nameInput.value.trim();

  if (student.length < 3) {
    alert("من فضلك اكتب اسمك بشكل صحيح.");
    nameInput.focus();
    return;
  }

  currentQuestion = 0;
  answers = {};
  examFinished = false;

  document.getElementById("welcomeStudent").textContent =
    "بالتوفيق يا " + student;

  document.getElementById("totalQuestions").textContent =
    questions.length;

  showPage("examPage");
  renderQuestion();
}

// ==========================================
// عرض السؤال
// ==========================================

function renderQuestion() {
  const q = questions[currentQuestion];

  document.getElementById("counter").textContent =
    `${currentQuestion + 1} / ${questions.length}`;

  document.getElementById("questionText").textContent = q.q;

  document.getElementById("progressBar").style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  const container = document.getElementById("optionsContainer");

  container.innerHTML = "";

  q.o.forEach((option, index) => {

    const label = document.createElement("label");

    label.className = "option";

    if (answers[currentQuestion] === index) {
      label.classList.add("selected");
    }

    const radio = document.createElement("input");

    radio.type = "radio";
    radio.name = "questionOption";
    radio.value = index;
    radio.checked = answers[currentQuestion] === index;

    radio.addEventListener("change", () => {
      answers[currentQuestion] = index;
      renderQuestion();
    });

    const text = document.createElement("span");

    text.textContent =
      `(${["أ", "ب", "ج", "د"][index]}) ${option}`;

    label.appendChild(radio);
    label.appendChild(text);

    container.appendChild(label);
  });

  document.getElementById("prevBtn").disabled =
    currentQuestion === 0;

  document.getElementById("nextBtn").textContent =
    currentQuestion === questions.length - 1
      ? "آخر سؤال"
      : "السؤال التالي";
}

// ==========================================
// السؤال السابق
// ==========================================

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
}

// ==========================================
// السؤال التالي
// ==========================================

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  }
}

// ==========================================
// تسليم الامتحان
// ==========================================

function finishExam() {
  const unanswered = questions.filter((q, index) =>
    answers[index] === undefined
  ).length;

  if (unanswered > 0) {
    const confirmFinish = confirm(
      `لم تجب عن ${unanswered} سؤال. هل تريد تسليم الامتحان؟`
    );

    if (!confirmFinish) return;
  } else {
    if (!confirm("هل أنت متأكد من تسليم الامتحان؟")) return;
  }

  if (examFinished) return;

  examFinished = true;

  calculateResult();
}

// ==========================================
// حساب النتيجة
// ==========================================

function calculateResult() {
  let correct = 0;

  questions.forEach((q, index) => {
    if (answers[index] === q.a) {
      correct++;
    }
  });

  const wrong = questions.length - correct;

  const percentage = Math.round(
    (correct / questions.length) * 100
  );

  document.getElementById("resultName").textContent = student;

  document.getElementById("scoreValue").textContent = correct;

  document.getElementById("correctCount").textContent = correct;

  document.getElementById("wrongCount").textContent = wrong;

  document.getElementById("percentage").textContent =
    percentage + "%";

  let message = "";

  if (percentage >= 90) {
    message = "ممتاز! أداء رائع جداً 🏆";
  } else if (percentage >= 75) {
    message = "جيد جداً! استمر في التفوق 🌟";
  } else if (percentage >= 50) {
    message = "جيد، ويمكنك تحقيق الأفضل 💪";
  } else {
    message = "حاول المراجعة مرة أخرى 📚";
  }

  document.getElementById("resultMessage").textContent = message;

  saveResult({
    name: student,
    score: correct,
    total: questions.length,
    percentage: percentage,
    date: new Date().toLocaleString("ar-EG")
  });

  showPage("resultPage");
}

// ==========================================
// حفظ النتائج محلياً
// ==========================================

function saveResult(result) {
  let results = JSON.parse(
    localStorage.getItem("excellenceResults") || "[]"
  );

  results.push(result);

  localStorage.setItem(
    "excellenceResults",
    JSON.stringify(results)
  );
}

// ==========================================
// مراجعة الإجابات
// ==========================================

function showReview() {
  const container = document.getElementById("reviewContainer");

  container.innerHTML = "";

  questions.forEach((q, index) => {

    const isCorrect = answers[index] === q.a;

    const item = document.createElement("div");

    item.className = "review-item";

    const title = document.createElement("h3");
    title.textContent = `${index + 1}. ${q.q}`;

    const yourAnswer = document.createElement("p");

    yourAnswer.textContent =
      "إجابتك: " +
      (answers[index] === undefined
        ? "لم تتم الإجابة"
        : q.o[answers[index]]);

    yourAnswer.className = isCorrect ? "correct" : "wrong";

    const correctAnswer = document.createElement("p");

    correctAnswer.className = "correct";

    correctAnswer.textContent =
      "الإجابة الصحيحة: " + q.o[q.a];

    item.appendChild(title);
    item.appendChild(yourAnswer);
    item.appendChild(correctAnswer);

    container.appendChild(item);
  });

  showPage("reviewPage");
}

// ==========================================
// لوحة الإدارة
// ==========================================

function showAdmin() {
  const password = prompt("أدخل كلمة مرور الإدارة:");

  if (password !== ADMIN_PASSWORD) {
    alert("كلمة المرور غير صحيحة.");
    return;
  }

  loadAdmin();
  showPage("adminPage");
}

function loadAdmin() {
  const results = JSON.parse(
    localStorage.getItem("excellenceResults") || "[]"
  );

  document.getElementById("studentsCount").textContent =
    results.length;

  const total = results.reduce(
    (sum, item) => sum + item.score,
    0
  );

  const average = results.length
    ? (total / results.length).toFixed(1)
    : 0;

  document.getElementById("averageScore").textContent =
    average;

  const table = document.getElementById("resultsTable");

  table.innerHTML = "";

  results.forEach(result => {
    const row = document.createElement("tr");

    [
      result.name,
      `${result.score} / ${result.total}`,
      `${result.percentage}%`,
      result.date
    ].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    table.appendChild(row);
  });

  if (!results.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 4;
    cell.textContent = "لا توجد نتائج مسجلة على هذا المتصفح.";

    row.appendChild(cell);
    table.appendChild(row);
  }
}

// ==========================================
// تنزيل النتائج
// ==========================================

function exportResults() {
  const results = JSON.parse(
    localStorage.getItem("excellenceResults") || "[]"
  );

  if (!results.length) {
    alert("لا توجد نتائج لتنزيلها.");
    return;
  }

  const rows = [
    ["اسم الطالب", "الدرجة", "الدرجة الكلية", "النسبة", "التاريخ"],
    ...results.map(r => [
      r.name,
      r.score,
      r.total,
      r.percentage + "%",
      r.date
    ])
  ];

  const csv = "\uFEFF" + rows.map(row =>
    row.map(value =>
      `"${String(value).replace(/"/g, '""')}"`
    ).join(",")
  ).join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "نتائج-منصة-التفوق.csv";

  link.click();

  URL.revokeObjectURL(url);
}

// ==========================================
// مسح النتائج
// ==========================================

function clearResults() {
  if (!confirm("هل تريد مسح جميع النتائج المحلية؟")) {
    return;
  }

  localStorage.removeItem("excellenceResults");

  loadAdmin();

  alert("تم مسح النتائج المحلية.");
}

// ==========================================
// نهاية الكود
// ==========================================
