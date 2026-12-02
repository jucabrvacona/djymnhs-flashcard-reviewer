// ============================================================
// YNARES FLASHCARD REVIEWER - app.js
// Don Jose M. Ynares Sr. Memorial NHS
// Grade 11 General Mathematics - S.Y. 2026-2027
// Pages: index.html (login) | menu.html | quiz.html | result.html | manage.html
// ============================================================

// === CURRICULUM: DepEd Gen Math Grade 11 ===
const TOPICS = [
  { id:"Functions", title:"Functions", comp:"Represents real-life situations using functions. Evaluates a function. Finds domain & range." },
  { id:"Rational", title:"Rational Functions", comp:"Represents real-life situations using rational functions. Solves rational equations & inequalities." },
  { id:"Inverse", title:"Inverse Functions", comp:"Determines if a function is one-to-one. Finds inverse of a function." },
  { id:"Exponential", title:"Exponential Functions", comp:"Represents real-life situations using exponential functions. Solves exponential equations." },
  { id:"Logarithmic", title:"Logarithmic Functions", comp:"Represents real-life situations using logarithmic functions. Laws of logarithms." },
  { id:"SimpleInterest", title:"Simple Interest", comp:"Computes interest, maturity value, present value. I = Prt" },
  { id:"CompoundInterest", title:"Compound Interest", comp:"Computes interest and maturity value. A = P(1 + r/n)^nt" },
  { id:"Annuities", title:"Annuities", comp:"Finds future & present value of simple and general annuities." },
  { id:"Loans", title:"Loans / Amortization", comp:"Calculates amortization and outstanding balance on a loan." },
];

// === 36 CARDS: 4 per topic ===
const DEFAULT_CARDS = [
  // 1. FUNCTIONS
  {id:1, topic:"Functions", type:"definition", q:"What is a function?", a:"A relation where each input has exactly one output", options:["A relation where each input has exactly one output","A relation with many outputs","A graph only","A number"], ex:"f(x)=2x+1, f(3)=7"},
  {id:2, topic:"Functions", type:"solving", q:"Evaluate f(x) = 2x + 1 if x = 3", a:"7", options:[], ex:"f(3)=2(3)+1=7"},
  {id:3, topic:"Functions", type:"definition", q:"What is the domain of a function?", a:"Set of all possible input values (x)", options:["Set of all possible input values (x)","Set of all output values","The graph","The y-intercept"], ex:"f(x)=1/(x-2), domain: x≠2"},
  {id:4, topic:"Functions", type:"solving", q:"Find domain of f(x) = 1 / (x - 2). What value is NOT allowed? (type the number)", a:"2", options:[], ex:"x-2≠0, so x≠2"},
  // 2. RATIONAL
  {id:5, topic:"Rational", type:"definition", q:"What is a rational function?", a:"f(x)=p(x)/q(x), where q(x)≠0", options:["f(x)=p(x)/q(x), where q(x)≠0","f(x)=ax+b","f(x)=b^x","f(x)=log x"], ex:"f(x)=(x+1)/(x-3)"},
  {id:6, topic:"Rational", type:"solving", q:"Find vertical asymptote of f(x) = (x+1)/(x-3). Type x = ?", a:"3", options:[], ex:"Denominator = 0 → x-3=0 → x=3"},
  {id:7, topic:"Rational", type:"definition", q:"What is a rational equation?", a:"An equation containing rational expressions", options:["An equation containing rational expressions","An equation with logs","An equation with exponents","A linear equation only"], ex:"1/x + 1/2 = 3/4"},
  {id:8, topic:"Rational", type:"solving", q:"Solve: 1/x = 1/4. What is x?", a:"4", options:[], ex:"Cross multiply: x=4"},
  // 3. INVERSE
  {id:9, topic:"Inverse", type:"definition", q:"What is an inverse function?", a:"A function that reverses the effect of the original function", options:["A function that reverses the effect of the original function","Same as original","A function with no output","A graph only"], ex:"f(x)=2x, f⁻¹(x)=x/2"},
  {id:10, topic:"Inverse", type:"solving", q:"Find inverse of f(x) = 2x + 4. Type as (x-4)/2", a:"(x-4)/2", options:[], ex:"y=2x+4 → x=2y+4 → y=(x-4)/2"},
  {id:11, topic:"Inverse", type:"definition", q:"When does a function have an inverse?", a:"When it is one-to-one", options:["When it is one-to-one","When it is many-to-one","When it is a line only","Always"], ex:"Horizontal line test"},
  {id:12, topic:"Inverse", type:"solving", q:"Find inverse of f(x) = x - 5. Type as x+5", a:"x+5", options:[], ex:"y=x-5 → x=y-5 → y=x+5"},
  // 4. EXPONENTIAL
  {id:13, topic:"Exponential", type:"definition", q:"What is an exponential function?", a:"f(x)=b^x where b>0, b≠1", options:["f(x)=b^x where b>0, b≠1","f(x)=ax+b","f(x)=log x","f(x)=1/x"], ex:"f(x)=2^x"},
  {id:14, topic:"Exponential", type:"solving", q:"Evaluate 2^5", a:"32", options:[], ex:"2*2*2*2*2=32"},
  {id:15, topic:"Exponential", type:"definition", q:"What is exponential growth formula?", a:"A = P(1+r)^t", options:["A = P(1+r)^t","I = Prt","A = P(1+r/n)^nt","f(x)=log x"], ex:"Population growth"},
  {id:16, topic:"Exponential", type:"solving", q:"If P=1000, r=5%, t=2, find A=P(1+r)^t", a:"1102.5", options:[], ex:"1000(1.05)^2=1102.5"},
  // 5. LOGARITHMIC
  {id:17, topic:"Logarithmic", type:"definition", q:"What is log_b a = c means?", a:"b^c = a", options:["b^c = a","b+a=c","b*a=c","b-c=a"], ex:"log2 32=5 because 2^5=32"},
  {id:18, topic:"Logarithmic", type:"solving", q:"What is log₂ 32?", a:"5", options:[], ex:"2^5=32"},
  {id:19, topic:"Logarithmic", type:"definition", q:"What is log 100? (base 10)", a:"2", options:["2","10","100","0"], ex:"10^2=100"},
  {id:20, topic:"Logarithmic", type:"solving", q:"Solve: log x = 1 (base 10). What is x?", a:"10", options:[], ex:"10^1=10"},
  // 6. SIMPLE INTEREST
  {id:21, topic:"SimpleInterest", type:"definition", q:"What is Simple Interest formula?", a:"I = Prt", options:["I = Prt","A = P(1+r)^t","A = P(1+r/n)^nt","I = P+r+t"], ex:"Interest on principal only"},
  {id:22, topic:"SimpleInterest", type:"solving", q:"P=₱10,000, r=5%, t=2 yrs. Find I=Prt (type number only)", a:"1000", options:[], ex:"10000*0.05*2=1000"},
  {id:23, topic:"SimpleInterest", type:"definition", q:"What is maturity value in simple interest?", a:"F = P + I", options:["F = P + I","F = P - I","F = I only","F = P * I"], ex:"Maturity = principal + interest"},
  {id:24, topic:"SimpleInterest", type:"solving", q:"P=₱5,000, I=₱500. Find maturity F=P+I", a:"5500", options:[], ex:"5000+500=5500"},
  // 7. COMPOUND INTEREST
  {id:25, topic:"CompoundInterest", type:"definition", q:"What is Compound Interest formula?", a:"A = P(1 + r/n)^nt", options:["A = P(1 + r/n)^nt","I = Prt","A = P(1+r)^t","F = P+I"], ex:"Interest on principal + interest"},
  {id:26, topic:"CompoundInterest", type:"solving", q:"P=₱10,000, r=4%, n=1, t=3. Find A (type 11248.64)", a:"11248.64", options:[], ex:"10000(1.04)^3=11248.64"},
  {id:27, topic:"CompoundInterest", type:"definition", q:"What does 'n' mean in A=P(1+r/n)^nt?", a:"Number of compounding periods per year", options:["Number of compounding periods per year","Number of years","Principal","Rate"], ex:"n=12 for monthly"},
  {id:28, topic:"CompoundInterest", type:"solving", q:"P=₱1,000, r=10%, n=1, t=1. Find A", a:"1100", options:[], ex:"1000(1.10)=1100"},
  // 8. ANNUITIES
  {id:29, topic:"Annuities", type:"definition", q:"What is an annuity?", a:"Series of equal payments at regular intervals", options:["Series of equal payments at regular intervals","One-time payment","Loan only","Interest only"], ex:"Monthly ₱5,000 for 5 years"},
  {id:30, topic:"Annuities", type:"solving", q:"Monthly payment ₱1,000 for 3 months. Total paid? (type number)", a:"3000", options:[], ex:"1000*3=3000"},
  {id:31, topic:"Annuities", type:"definition", q:"What is Future Value of annuity?", a:"Total value of payments at end of term", options:["Total value of payments at end of term","Value at start","Principal only","Interest only"], ex:"Savings after 5 years"},
  {id:32, topic:"Annuities", type:"solving", q:"If you save ₱500 monthly for 12 months, total savings?", a:"6000", options:[], ex:"500*12=6000"},
  // 9. LOANS
  {id:33, topic:"Loans", type:"definition", q:"What is amortization?", a:"Paying off a loan by regular payments of principal and interest", options:["Paying off a loan by regular payments of principal and interest","Saving money","Borrowing again","Investing"], ex:"Housing loan 20 years"},
  {id:34, topic:"Loans", type:"solving", q:"Loan ₱120,000 to pay in 12 months equally (no interest). Monthly payment?", a:"10000", options:[], ex:"120000/12=10000"},
  {id:35, topic:"Loans", type:"definition", q:"What is outstanding balance?", a:"Remaining amount still to be paid on a loan", options:["Remaining amount still to be paid on a loan","Total loan","Interest","Monthly payment"], ex:"After 5 payments"},
  {id:36, topic:"Loans", type:"solving", q:"Loan ₱50,000, paid ₱20,000. Outstanding balance?", a:"30000", options:[], ex:"50000-20000=30000"},
];

// === STATE ===
let CARDS = JSON.parse(localStorage.getItem('ynares_cards_v2')) || DEFAULT_CARDS;
let currentUser = null;
let quizList = [], quizIndex = 0, score = 0, lastTopic = "ALL", showingFeedback = false, results = [];

function save(){ localStorage.setItem('ynares_cards_v2', JSON.stringify(CARDS)); }

// === THEME / ACCENT (works on all pages) ===
function toggleTheme(){
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === 'light' ? 'dark' : 'light';
  const btn = document.getElementById('themeBtn');
  if(btn) btn.innerText = html.dataset.theme === 'light' ? 'Dark' : 'Light';
  localStorage.setItem('ynares_theme', html.dataset.theme);
}
function setAccent(v){
  document.documentElement.dataset.accent = v;
  localStorage.setItem('ynares_accent', v);
}
function applySavedTheme(){
  const t = localStorage.getItem('ynares_theme');
  if(t) document.documentElement.dataset.theme = t;
  const a = localStorage.getItem('ynares_accent');
  if(a){
    document.documentElement.dataset.accent = a;
    const p = document.getElementById('accentPicker');
    if(p) p.value = a;
  }
  const btn = document.getElementById('themeBtn');
  if(btn) btn.innerText = document.documentElement.dataset.theme === 'light' ? 'Dark' : 'Light';
}

// === AUTH / MULTI-PAGE ===
function checkLogin(){
  applySavedTheme();
  const saved = JSON.parse(localStorage.getItem('ynares_user') || 'null');
  if(!saved){
    // Don't redirect if we are already on login page
    if(!window.location.pathname.includes('index.html') && window.location.pathname !== '/' && !window.location.pathname.endsWith('/')){
      window.location.href = 'index.html';
    }
    return null;
  }
  currentUser = saved;
  const label = document.getElementById('userLabel');
  if(label) label.innerText = ` • ${saved.role.toUpperCase()} • ${saved.email}`;
  const panel = document.getElementById('teacherPanel');
  if(panel) panel.classList.toggle('hidden', saved.role !== 'teacher');
  // Show last mastery on menu
  const last = JSON.parse(localStorage.getItem('ynares_last_result') || 'null');
  const bar = document.getElementById('masteryBar');
  const txt = document.getElementById('masteryText');
  if(last && bar && txt){
    const pct = Math.round(last.score / last.total * 100);
    bar.style.width = pct + "%";
    txt.innerText = pct + "% • Last: " + (last.topic === 'ALL' ? "Major" : last.topic);
  }
  return saved;
}

function login(){
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  const role = document.getElementById('loginRole').value;
  const valid = (role === 'teacher' && email === 'teacher@ynares.edu' && pass === 'teacher123') ||
                (role === 'student' && email === 'student@ynares.edu' && pass === 'student123');
  if(!valid){
    document.getElementById('loginError').innerText = "Invalid login. Use demo accounts.";
    return;
  }
  localStorage.setItem('ynares_user', JSON.stringify({email, role}));
  window.location.href = 'menu.html';
}
function logout(){
  localStorage.removeItem('ynares_user');
  window.location.href = 'index.html';
}

// === MENU ===
function renderTopics(){
  const grid = document.getElementById('topicGrid');
  if(!grid) return;
  grid.innerHTML = "";
  TOPICS.forEach(t => {
    const count = CARDS.filter(c => c.topic === t.id).length;
    grid.innerHTML += `<button onclick="startQuiz('${t.id}')"><b>${t.title} (${count})</b><br><small>${t.comp}</small><br><small>Click to start quiz</small></button>`;
  });
  const sel = document.getElementById('fTopic');
  if(sel) sel.innerHTML = TOPICS.map(t => `<option value="${t.id}">${t.title}</option>`).join('');
}

// === QUIZ NAVIGATION ===
// Called from menu.html -> saves topic, goes to quiz.html
function startQuiz(topic){
  localStorage.setItem('ynares_quiz_topic', topic);
  window.location.href = 'quiz.html';
}
// Called from quiz.html on load -> actually starts the quiz
function initQuiz(topic){
  lastTopic = topic;
  quizIndex = 0; score = 0; results = [];
  quizList = (topic === 'ALL' ? [...CARDS] : CARDS.filter(c => c.topic === topic));
  quizList.sort(() => Math.random() - 0.5); // Randomized
  if(!quizList.length){ alert("No cards in this topic."); window.location.href = 'menu.html'; return; }
  showQuestion();
}

function showQuestion(){
  const c = quizList[quizIndex];
  const prog = document.getElementById('quizProgress');
  if(prog) prog.innerText = `Q ${quizIndex+1} / ${quizList.length}`;
  const sc = document.getElementById('quizScore');
  if(sc) sc.innerText = `Score: ${score}`;
  const bar = document.getElementById('quizBar');
  if(bar) bar.style.width = ((quizIndex)/quizList.length*100) + "%";
  document.getElementById('qTopic').innerText = TOPICS.find(t => t.id === c.topic)?.title || c.topic;
  document.getElementById('qText').innerText = c.q;
  document.getElementById('qTypeLabel').innerText = c.type === 'definition' ? "MULTIPLE CHOICE - Choose the definition" : "SOLVING / IDENTIFICATION - Type your answer";
  document.getElementById('feedback').classList.add('hidden');
  const optBox = document.getElementById('qOptions');
  const inputBox = document.getElementById('qInputBox');
  if(c.type === 'definition'){
    optBox.classList.remove('hidden'); inputBox.classList.add('hidden');
    const opts = [...c.options];
    if(!opts.includes(c.a)) opts.push(c.a);
    opts.sort(() => Math.random() - 0.5);
    optBox.innerHTML = opts.map(o => `<button onclick="answer(this,'${o.replace(/'/g,"\\'")}')">${o}</button>`).join('');
  } else {
    optBox.classList.add('hidden'); inputBox.classList.remove('hidden');
    const inp = document.getElementById('qInput');
    inp.value = ""; inp.focus();
  }
}

function normalize(s){ return String(s).toLowerCase().replace(/₱|,/g,"").replace(/\s/g,""); }
function answer(btn, selected){ if(showingFeedback) return; checkAnswer(selected); }
function submitTextAnswer(){ checkAnswer(document.getElementById('qInput').value); }

function checkAnswer(userAns){
  const c = quizList[quizIndex];
  const correct = normalize(userAns) === normalize(c.a) || normalize(userAns).includes(normalize(c.a));
  if(correct) score++;
  results.push({q:c.q, your: userAns || "(blank)", correct: c.a, ex: c.ex, ok: correct});
  const fb = document.getElementById('feedback');
  fb.classList.remove('hidden');
  fb.className = 'feedback ' + (correct ? 'correct' : 'wrong');
  fb.innerHTML = correct ? `Correct! Answer: ${c.a}<br><small>${c.ex}</small>` : `Wrong. Correct Answer: ${c.a}<br><small>${c.ex}</small>`;
  showingFeedback = true;
  // 1 second reveal, then auto-next
  setTimeout(() => {
    showingFeedback = false;
    quizIndex++;
    if(quizIndex >= quizList.length) goToResult();
    else showQuestion();
  }, 1000);
}

function goToResult(){
  const data = { score, total: quizList.length, topic: lastTopic, results };
  localStorage.setItem('ynares_last_result', JSON.stringify(data));
  window.location.href = 'result.html';
}

function showResultFromStorage(){
  const data = JSON.parse(localStorage.getItem('ynares_last_result') || '{}');
  if(!data.results){
    document.getElementById('finalScore').innerText = "No quiz yet";
    return;
  }
  const pct = Math.round(data.score / data.total * 100);
  document.getElementById('finalScore').innerText = `${data.score} / ${data.total} (${pct}%)`;
  document.getElementById('finalMsg').innerText = pct >= 80 ? "Excellent! Mastered!" : pct >= 50 ? "Good job! Review the ones you missed." : "Keep practicing!";
  document.getElementById('reviewList').innerHTML = "<h3>Review</h3>" + data.results.map(r =>
    `<div class="review-item">${r.ok ? "✅" : "❌"} <b>${r.q}</b><br>Your: ${r.your} | Correct: ${r.correct}<br><small>${r.ex}</small></div>`
  ).join('');
}

function backToMenu(){ window.location.href = 'menu.html'; }
function retryQuiz(){
  const last = JSON.parse(localStorage.getItem('ynares_last_result') || '{}');
  const topic = last.topic || 'ALL';
  localStorage.setItem('ynares_quiz_topic', topic);
  window.location.href = 'quiz.html';
}

// === TEACHER ONLY: EDIT / DELETE ===
function showManage(){
  if(currentUser?.role !== 'teacher'){ alert("Only teachers can manage."); return; }
  window.location.href = 'manage.html';
}
function openEditor(id){
  if(currentUser?.role !== 'teacher'){ alert("Only teachers can edit."); return; }
  const modal = document.getElementById('editorModal');
  if(!modal) return;
  modal.classList.remove('hidden');
  if(id){
    const c = CARDS.find(x => x.id === id);
    document.getElementById('editId').value = c.id;
    document.getElementById('fTopic').value = c.topic;
    document.getElementById('fType').value = c.type;
    document.getElementById('fQuestion').value = c.q;
    document.getElementById('fAnswer').value = c.a;
    document.getElementById('fOptions').value = (c.options || []).join(", ");
    document.getElementById('fExample').value = c.ex;
    document.getElementById('editorTitle').innerText = "Edit Flashcard";
  } else {
    document.getElementById('editId').value = "";
    document.getElementById('fQuestion').value = "";
    document.getElementById('fAnswer').value = "";
    document.getElementById('fOptions').value = "";
    document.getElementById('fExample').value = "";
    document.getElementById('editorTitle').innerText = "Add Flashcard";
  }
}
function closeEditor(){ document.getElementById('editorModal').classList.add('hidden'); }
function saveCard(){
  const id = document.getElementById('editId').value;
  const data = {
    topic: document.getElementById('fTopic').value,
    type: document.getElementById('fType').value,
    q: document.getElementById('fQuestion').value,
    a: document.getElementById('fAnswer').value,
    options: document.getElementById('fOptions').value.split(",").map(s => s.trim()).filter(Boolean),
    ex: document.getElementById('fExample').value
  };
  if(!data.q || !data.a){ alert("Fill question and answer"); return; }
  if(id){ Object.assign(CARDS.find(x => x.id == id), data); }
  else { CARDS.push({id: Date.now(), ...data}); }
  save(); closeEditor(); renderTopics(); renderManage(); alert("Saved!");
}
function deleteCard(id){
  if(currentUser?.role !== 'teacher'){ alert("Only teachers can delete."); return; }
  if(!confirm("Delete this card?")) return;
  CARDS = CARDS.filter(c => c.id !== id);
  save(); renderTopics(); renderManage();
}
function renderManage(){
  const el = document.getElementById('manageList');
  if(!el) return;
  if(!CARDS.length){ el.innerHTML = "<p>No cards yet.</p>"; return; }
  el.innerHTML = CARDS.map(c => `<div style="border-bottom:1px solid #ddd;padding:10px;display:flex;justify-content:space-between;gap:10px"><span><b>[${c.topic}]</b> ${c.q} — ${c.a} (${c.type})</span><span style="white-space:nowrap"><button onclick="openEditor(${c.id})">Edit</button> <button onclick="deleteCard(${c.id})">Delete</button></span></div>`).join('');
}

// === GLOBAL: Enter key submits textbox + apply theme on load ===
document.addEventListener('keydown', e => {
  if(e.key === 'Enter'){
    const box = document.getElementById('qInputBox');
    if(box && !box.classList.contains('hidden')) submitTextAnswer();
    const loginBtn = document.getElementById('loginEmail');
    if(loginBtn && document.activeElement === document.getElementById('loginPass')) login();
  }
});
applySavedTheme();