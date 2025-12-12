/* MBTI Explorer — simple client-side quiz
   - 20 questions
   - 4 dimensions: E/I, S/N, T/F, J/P
   - Shareable results: #type=INTJ
*/

const QUESTIONS = [
  // E/I (Extraversion / Introversion)
  { dim: "EI", hint: "Where you get energy", text: "In a new group, I usually…", A: "Start conversations with many people", B: "Wait and talk with a few people", AKey: "E", BKey: "I" },
  { dim: "EI", hint: "Social pace", text: "After a busy day, I prefer…", A: "Meeting friends or going out", B: "Quiet time to recharge", AKey: "E", BKey: "I" },
  { dim: "EI", hint: "How you process", text: "When I have an idea, I tend to…", A: "Say it out loud and refine it", B: "Think it through privately first", AKey: "E", BKey: "I" },
  { dim: "EI", hint: "Attention", text: "At events, my attention goes to…", A: "People and the overall vibe", B: "Details and my personal space", AKey: "E", BKey: "I" },
  { dim: "EI", hint: "Communication", text: "In discussions, I’m more likely to…", A: "Speak up quickly", B: "Listen first, then respond", AKey: "E", BKey: "I" },

  // S/N (Sensing / iNtuition)
  { dim: "SN", hint: "What you notice", text: "When learning something new, I prefer…", A: "Concrete examples and facts", B: "Big picture patterns and concepts", AKey: "S", BKey: "N" },
  { dim: "SN", hint: "Information style", text: "I trust information most when it is…", A: "Observable and practical", B: "Meaningful and connected to a theory", AKey: "S", BKey: "N" },
  { dim: "SN", hint: "Focus", text: "I’m usually more interested in…", A: "What’s happening now", B: "What could happen next", AKey: "S", BKey: "N" },
  { dim: "SN", hint: "Problem solving", text: "When solving a problem, I start with…", A: "What worked before", B: "New possibilities and alternatives", AKey: "S", BKey: "N" },
  { dim: "SN", hint: "Preferences", text: "In conversations, I prefer…", A: "Clear, specific points", B: "Exploring ideas and interpretations", AKey: "S", BKey: "N" },

  // T/F (Thinking / Feeling)
  { dim: "TF", hint: "How you decide", text: "When making decisions, I value…", A: "Logic and consistency", B: "People and harmony", AKey: "T", BKey: "F" },
  { dim: "TF", hint: "Feedback", text: "I’d rather receive feedback that is…", A: "Direct and honest", B: "Gentle and encouraging", AKey: "T", BKey: "F" },
  { dim: "TF", hint: "Conflict", text: "In conflicts, I focus on…", A: "What is fair and rational", B: "How everyone feels", AKey: "T", BKey: "F" },
  { dim: "TF", hint: "Motivation", text: "I feel most satisfied when I…", A: "Solve a tough problem", B: "Help someone feel supported", AKey: "T", BKey: "F" },
  { dim: "TF", hint: "Evaluation", text: "I’m more convinced by…", A: "Strong reasons and evidence", B: "Values and lived experience", AKey: "T", BKey: "F" },

  // J/P (Judging / Perceiving)
  { dim: "JP", hint: "How you live", text: "I feel better when my week is…", A: "Planned and organized", B: "Open and flexible", AKey: "J", BKey: "P" },
  { dim: "JP", hint: "Deadlines", text: "With deadlines, I usually…", A: "Finish early to reduce stress", B: "Work best close to the deadline", AKey: "J", BKey: "P" },
  { dim: "JP", hint: "Decision style", text: "When choosing, I prefer to…", A: "Decide quickly and move on", B: "Keep options open longer", AKey: "J", BKey: "P" },
  { dim: "JP", hint: "Daily routine", text: "My workspace is usually…", A: "Neat and structured", B: "A bit chaotic but usable", AKey: "J", BKey: "P" },
  { dim: "JP", hint: "Travel", text: "On a trip, I prefer…", A: "An itinerary with key stops", B: "Exploring spontaneously", AKey: "J", BKey: "P" },
];

const TYPES = {
  ISTJ: { name: "The Inspector", summary: "Practical, reliable, and detail‑oriented. Often motivated by responsibility and doing things correctly.", strengths: ["Dependable", "Organized", "Thorough"], growth: ["Practice flexibility", "Share feelings earlier", "Avoid over‑perfectionism"] },
  ISFJ: { name: "The Protector", summary: "Supportive, steady, and considerate. Often attentive to people’s needs and committed to keeping things running smoothly.", strengths: ["Caring", "Loyal", "Practical support"], growth: ["Set boundaries", "Speak up sooner", "Try new approaches"] },
  INFJ: { name: "The Advocate", summary: "Insightful, values‑driven, and future‑focused. Often seeks meaning and impact while caring deeply about people.", strengths: ["Purposeful", "Empathetic", "Strategic insight"], growth: ["Avoid burnout", "Communicate needs", "Stay grounded in details"] },
  INTJ: { name: "The Architect", summary: "Independent, analytical, and improvement‑oriented. Often energized by designing systems and making things more efficient.", strengths: ["Long‑term planning", "Problem solving", "High standards"], growth: ["Invite feedback", "Show warmth", "Avoid rigidity"] },

  ISTP: { name: "The Craftsperson", summary: "Curious, hands‑on, and adaptable. Often enjoys figuring out how things work and solving problems in real time.", strengths: ["Calm under pressure", "Practical fixes", "Independent"], growth: ["Plan ahead sometimes", "Explain decisions", "Follow through on routine"] },
  ISFP: { name: "The Artist", summary: "Gentle, creative, and present‑focused. Often values authenticity and experiences life through personal values.", strengths: ["Aesthetic sense", "Kindness", "Adaptability"], growth: ["Communicate expectations", "Handle conflict", "Build consistent habits"] },
  INFP: { name: "The Mediator", summary: "Idealistic, reflective, and empathetic. Often motivated by meaning, personal values, and creative expression.", strengths: ["Imagination", "Empathy", "Integrity"], growth: ["Decide sooner", "Turn ideas into plans", "Take feedback less personally"] },
  INTP: { name: "The Thinker", summary: "Logical, curious, and concept‑driven. Often enjoys exploring theories and building clear mental models.", strengths: ["Analytical depth", "Original ideas", "Objectivity"], growth: ["Finish projects", "Explain simply", "Attend to emotions"] },

  ESTP: { name: "The Doer", summary: "Energetic, action‑oriented, and practical. Often thrives in fast‑moving situations and learns by doing.", strengths: ["Quick decisions", "Adaptability", "Social confidence"], growth: ["Think long‑term", "Listen more", "Manage risks"] },
  ESFP: { name: "The Entertainer", summary: "Warm, expressive, and fun‑loving. Often brings energy to groups and values shared experiences.", strengths: ["Optimism", "Social connection", "Practical help"], growth: ["Plan finances/time", "Follow through", "Handle tough feedback"] },
  ENFP: { name: "The Champion", summary: "Enthusiastic, imaginative, and people‑centered. Often loves new possibilities and motivating others.", strengths: ["Creativity", "Empathy", "Inspiration"], growth: ["Prioritize", "Build routines", "Finish what you start"] },
  ENTP: { name: "The Debater", summary: "Inventive, playful, and idea‑driven. Often enjoys challenging assumptions and exploring alternatives.", strengths: ["Innovation", "Quick thinking", "Persuasion"], growth: ["Be sensitive to impact", "Commit to decisions", "Avoid over‑arguing"] },

  ESTJ: { name: "The Executive", summary: "Direct, organized, and results‑focused. Often likes clear goals, structure, and efficient coordination.", strengths: ["Leadership", "Clarity", "Execution"], growth: ["Flexibility", "Listen to values", "Balance work and rest"] },
  ESFJ: { name: "The Caregiver", summary: "Friendly, responsible, and community‑minded. Often works to support others and maintain harmony.", strengths: ["Supportive leadership", "Organization", "Warmth"], growth: ["Embrace change", "Speak needs", "Avoid people‑pleasing"] },
  ENFJ: { name: "The Protagonist", summary: "Encouraging, organized, and values‑driven. Often brings people together and helps others grow.", strengths: ["Coaching", "Communication", "Vision"], growth: ["Set boundaries", "Invite dissent", "Avoid over‑responsibility"] },
  ENTJ: { name: "The Commander", summary: "Strategic, decisive, and ambitious. Often energized by leading complex efforts and improving systems.", strengths: ["Strategy", "Efficiency", "Confidence"], growth: ["Practice patience", "Show empathy", "Avoid dominance"] },
};

const STORAGE_KEY = "mbti_explorer_state_v1";

const $ = (id) => document.getElementById(id);
const quizCard = $("quizCard");
const resultCard = $("resultCard");

const state = {
  index: 0,
  answers: new Array(QUESTIONS.length).fill(null),
  scores: { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 }
};

function saveState(){
  const payload = {
    index: state.index,
    answers: state.answers,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return false;
    const payload = JSON.parse(raw);
    if(!payload || !Array.isArray(payload.answers)) return false;
    if(payload.answers.length !== QUESTIONS.length) return false;
    state.index = Number.isFinite(payload.index) ? payload.index : 0;
    state.answers = payload.answers;
    return true;
  }catch{ return false; }
}

function clearState(){
  localStorage.removeItem(STORAGE_KEY);
}

function recomputeScores(){
  state.scores = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };
  state.answers.forEach((ans, i) => {
    if(!ans) return;
    state.scores[ans] += 1;
  });
}

function typeFromScores(){
  const s = state.scores;
  const EI = s.E >= s.I ? "E" : "I";
  const SN = s.S >= s.N ? "S" : "N";
  const TF = s.T >= s.F ? "T" : "F";
  const JP = s.J >= s.P ? "J" : "P";
  return `${EI}${SN}${TF}${JP}`;
}

function progress(){
  const answered = state.answers.filter(Boolean).length;
  return { answered, total: QUESTIONS.length, pct: Math.round((answered / QUESTIONS.length) * 100) };
}

function showQuiz(){
  resultCard.hidden = true;
  quizCard.hidden = false;
  renderQuestion();
}

function showResult(){
  recomputeScores();
  const code = typeFromScores();
  const info = TYPES[code];

  $("typeCode").textContent = code;
  $("typeName").textContent = info?.name ?? "";
  $("typeSummary").textContent = info?.summary ?? "";

  // Bars
  const bars = $("scoreBars");
  bars.innerHTML = "";
  const pairs = [
    { left:"E", right:"I", label:"Extraversion vs Introversion" },
    { left:"S", right:"N", label:"Sensing vs Intuition" },
    { left:"T", right:"F", label:"Thinking vs Feeling" },
    { left:"J", right:"P", label:"Judging vs Perceiving" },
  ];
  for(const p of pairs){
    const left = state.scores[p.left];
    const right = state.scores[p.right];
    const total = left + right;
    const leftPct = total === 0 ? 50 : Math.round((left/total)*100);

    const row = document.createElement("div");
    row.className = "barRow";

    const label = document.createElement("div");
    label.className = "barLabel";
    label.innerHTML = `<span>${p.label}</span><span><strong>${p.left}</strong> ${left} • ${right} <strong>${p.right}</strong></span>`;

    const track = document.createElement("div");
    track.className = "barTrack";
    const fill = document.createElement("div");
    fill.className = "barFill";
    fill.style.width = `${leftPct}%`;
    track.appendChild(fill);

    row.appendChild(label);
    row.appendChild(track);
    bars.appendChild(row);
  }

  // Reflection prompts
  const promptList = $("prompts");
  promptList.innerHTML = "";
  const promptText = buildPrompts(code);
  for(const t of promptText){
    const li = document.createElement("li");
    li.textContent = t;
    promptList.appendChild(li);
  }

  // Update share hash
  history.replaceState(null, "", `#type=${code}`);

  quizCard.hidden = true;
  resultCard.hidden = false;

  // Also update library view to this type
  setLibraryType(code);
}

function buildPrompts(code){
  const prompts = [
    "When do you feel most energized (people, ideas, projects, or quiet time)?",
    "What decision did you make recently—logic-first or values-first?",
    "Where do you want more balance: planning vs flexibility?",
  ];
  if(code.includes("N")) prompts.push("What pattern or future possibility are you currently excited about?");
  else prompts.push("What practical detail would improve your next project immediately?");

  if(code.includes("F")) prompts.push("Who do you want to support this week, and how? ");
  else prompts.push("What system or rule would make your work smoother?");

  return prompts;
}

function renderQuestion(){
  const q = QUESTIONS[state.index];
  if(!q){
    showResult();
    return;
  }

  const p = progress();
  $("counter").textContent = `Answered ${p.answered}/${p.total}`;
  $("progressBar").style.width = `${Math.max(2, p.pct)}%`;

  $("dimensionBadge").textContent = q.dim;
  $("dimensionHint").textContent = q.hint;
  $("questionText").textContent = q.text;

  $("choiceA").textContent = `A) ${q.A}`;
  $("choiceB").textContent = `B) ${q.B}`;

  $("backBtn").disabled = state.index === 0;
}

function answer(key){
  const q = QUESTIONS[state.index];
  state.answers[state.index] = key;
  saveState();
  state.index += 1;
  saveState();
  if(state.index >= QUESTIONS.length){
    showResult();
  }else{
    renderQuestion();
  }
}

function back(){
  if(state.index <= 0) return;
  state.index -= 1;
  saveState();
  renderQuestion();
}

function restart(){
  state.index = 0;
  state.answers = new Array(QUESTIONS.length).fill(null);
  clearState();
  $("progressBar").style.width = "0%";
  showQuiz();
}

function copyShareLink(){
  const code = $("typeCode").textContent.trim();
  const url = `${location.origin}${location.pathname}#type=${code}`;
  navigator.clipboard.writeText(url).then(() => {
    const btn = $("copyLinkBtn");
    const prev = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => (btn.textContent = prev), 900);
  }).catch(() => {
    alert("Copy failed. You can manually copy the URL from the address bar.");
  });
}

function populateTypeSelect(){
  const sel = $("typeSelect");
  sel.innerHTML = "";
  const codes = Object.keys(TYPES).sort();
  for(const c of codes){
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = `${c} — ${TYPES[c].name}`;
    sel.appendChild(opt);
  }
}

function setLibraryType(code){
  const info = TYPES[code];
  if(!info) return;
  $("libTypeCode").textContent = code;
  $("libTypeName").textContent = info.name;
  $("libTypeSummary").textContent = info.summary;

  const sList = $("libStrengths");
  const gList = $("libGrowth");
  sList.innerHTML = "";
  gList.innerHTML = "";
  info.strengths.forEach(x => { const li=document.createElement("li"); li.textContent=x; sList.appendChild(li); });
  info.growth.forEach(x => { const li=document.createElement("li"); li.textContent=x; gList.appendChild(li); });

  const sel = $("typeSelect");
  if(sel && sel.value !== code) sel.value = code;
}

function openTypeFromSelect(){
  const code = $("typeSelect").value;
  setLibraryType(code);
  document.getElementById("typeCard").scrollIntoView({ behavior: "smooth", block: "start" });
}

function tryLoadTypeFromHash(){
  const m = location.hash.match(/type=([A-Z]{4})/);
  if(!m) return false;
  const code = m[1];
  if(!TYPES[code]) return false;
  setLibraryType(code);

  // If quiz is incomplete, still allow direct viewing.
  // If quiz is complete, show result screen.
  recomputeScores();
  $("typeCode").textContent = code;
  $("typeName").textContent = TYPES[code].name;
  $("typeSummary").textContent = TYPES[code].summary;
  return true;
}

function init(){
  $("year").textContent = new Date().getFullYear();
  populateTypeSelect();
  setLibraryType("INTJ");

  // Buttons
  $("startBtn").addEventListener("click", () => {
    loadState();
    showQuiz();
    document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
  });

  $("resumeBtn").addEventListener("click", () => {
    const ok = loadState();
    if(!ok){
      alert("No saved result yet. Start the quiz first!");
      return;
    }
    recomputeScores();
    const allAnswered = state.answers.every(Boolean);
    if(allAnswered) showResult();
    else showQuiz();
    document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
  });

  $("restartBtn").addEventListener("click", restart);
  $("retakeBtn").addEventListener("click", restart);
  $("backBtn").addEventListener("click", back);

  $("choiceA").addEventListener("click", () => answer(QUESTIONS[state.index].AKey));
  $("choiceB").addEventListener("click", () => answer(QUESTIONS[state.index].BKey));

  $("copyLinkBtn").addEventListener("click", copyShareLink);
  $("openTypeBtn").addEventListener("click", openTypeFromSelect);
  $("typeSelect").addEventListener("change", openTypeFromSelect);

  // If hash has type, show in library
  tryLoadTypeFromHash();

  // If saved state exists, enable resume
  const ok = loadState();
  if(!ok){
    $("resumeBtn").disabled = true;
    $("resumeBtn").textContent = "View Last Result (none yet)";
  } else {
    // If fully answered, let resume show result
    recomputeScores();
    const allAnswered = state.answers.every(Boolean);
    if(allAnswered){
      $("resumeBtn").textContent = "View Last Result";
    } else {
      $("resumeBtn").textContent = "Resume Quiz";
    }
  }

  // Show quiz card after start
  quizCard.hidden = true;
  resultCard.hidden = true;
}

init();
