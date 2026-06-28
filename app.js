/* ============================================================
   RimaLab — Main Application Logic
   ============================================================ */

// === STATE ===
const S = {
  user: { name:'', style:'boom-bap', level:'iniciante', goal:'flow' },
  perms: { camera:false, mic:false },
  stream: null,
  recognition: null,
  recording: false,
  transcript: '',
  history: [],
  completed: new Set(),
  currentLesson: -1,
  currentBeat: 'boom-bap',
  audioCtx: null,
  beatInterval: null,
  beatPlaying: false,
  currentPrompt: 0,
};

// === LANDING PAGE INIT ===
document.addEventListener('DOMContentLoaded', () => {
  initHeroEQ();
  initMarquee();
  initNavScroll();
  initCounters();
});

function initHeroEQ() {
  const eq = document.getElementById('hero-eq');
  if (!eq) return;
  for (let i = 0; i < 20; i++) {
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.setProperty('--h', (8 + Math.random() * 40) + 'px');
    bar.style.animationDelay = (Math.random() * 0.8) + 's';
    eq.appendChild(bar);
  }
}

function initMarquee() {
  const track = document.getElementById('marquee-track');
  if (!track) return;
  const items = ['BOOM BAP','TRAP','DRILL','LO-FI','OLD SCHOOL','FLOW','RIMA','BEAT','VERSE','BARRA','MIC','STAGE'];
  let html = '';
  for (let r = 0; r < 2; r++) {
    items.forEach(t => { html += `<div class="marquee-item"><span class="sep">◆</span> ${t}</div>`; });
  }
  track.innerHTML = html;
}

function initNavScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
  });
}

function initCounters() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const min = parseInt(el.dataset.min) || 1000;
        const max = parseInt(el.dataset.max) || 100000;
        const target = Math.floor(Math.random() * (max - min + 1)) + min;
        animateCount(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
}

function animateCount(el, target) {
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current.toLocaleString('pt-BR');
  }, 25);
}

function toggleFaq(el) {
  const item = el.parentElement;
  item.classList.toggle('open');
}

// === TOAST ===
function showToast(type, icon, title, msg) {
  const t = document.getElementById('toast');
  t.className = `toast ${type}`;
  document.getElementById('toast-icon').textContent = icon;
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-msg').textContent = msg;
  setTimeout(() => t.classList.add('hidden'), 4500);
}

// === FLOW: Landing → Terms → Onboarding → App ===
function startFlow() {
  document.getElementById('terms-modal').classList.remove('hidden');
}

function closeTerms() {
  document.getElementById('terms-modal').classList.add('hidden');
  document.getElementById('terms-cb').checked = false;
  document.getElementById('btn-accept').disabled = true;
}

function acceptTerms() {
  document.getElementById('terms-modal').classList.add('hidden');
  showToast('success','✅','Termos aceitos!','Agora vamos configurar seu perfil.');
  setTimeout(() => startOnboarding(), 800);
}

// === ONBOARDING ===
const OB_STEPS = [
  {
    num: 'Passo 1 de 4',
    title: 'Como podemos te chamar?',
    desc: 'Esse nome vai aparecer no seu perfil e nas sessões.',
    type: 'input',
    field: 'name',
    placeholder: 'Seu nome artístico ou real...',
    validate: v => v.trim().length >= 2
  },
  {
    num: 'Passo 2 de 4',
    title: 'Qual seu nível de experiência?',
    desc: 'Vamos adaptar as lições e desafios pro seu momento.',
    type: 'options',
    field: 'level',
    options: [
      { value:'iniciante', icon:'🌱', title:'Iniciante', desc:'Nunca rimei ou comecei agora' },
      { value:'intermediario', icon:'🔥', title:'Intermediário', desc:'Já rimo mas quero melhorar' },
      { value:'avancado', icon:'⚡', title:'Avançado', desc:'Rimo bem, quero ficar elite' },
      { value:'profissional', icon:'👑', title:'Profissional', desc:'Vivo de rima, quero refinar' }
    ]
  },
  {
    num: 'Passo 3 de 4',
    title: 'Qual estilo você mais curte?',
    desc: 'Vamos gerar beats nesse estilo pra você treinar em cima.',
    type: 'options',
    field: 'style',
    options: [
      { value:'boom-bap', icon:'🥁', title:'Boom Bap', desc:'Clássico 90s, batida seca' },
      { value:'trap', icon:'💜', title:'Trap', desc:'Hi-hats rápidos, 808 pesado' },
      { value:'drill', icon:'🔥', title:'Drill', desc:'Agressivo, slide 808' },
      { value:'lofi', icon:'🌊', title:'Lo-Fi', desc:'Relaxado, samples suaves' },
      { value:'oldschool', icon:'🎵', title:'Old School', desc:'A raiz do hip-hop' },
      { value:'todos', icon:'🎶', title:'Todos', desc:'Quero variar os estilos' }
    ]
  },
  {
    num: 'Passo 4 de 4',
    title: 'O que você quer melhorar?',
    desc: 'Vamos focar suas sessões nisso.',
    type: 'options',
    field: 'goal',
    options: [
      { value:'flow', icon:'🎤', title:'Flow', desc:'Cadência e ritmo na entrega' },
      { value:'rimas', icon:'✍️', title:'Rimas', desc:'Variedade e criatividade' },
      { value:'letras', icon:'📝', title:'Letras', desc:'Conteúdo e mensagem' },
      { value:'stage', icon:'🎭', title:'Presença', desc:'Performance e confiança' }
    ]
  }
];

let obStep = 0;
let obSelection = {};

function startOnboarding() {
  obStep = 0;
  obSelection = {};
  document.getElementById('onboarding').classList.remove('hidden');
  renderOBStep();
}

function renderOBStep() {
  const step = OB_STEPS[obStep];
  const prog = document.getElementById('ob-progress');
  prog.innerHTML = OB_STEPS.map((_, i) => `<div class="dot ${i <= obStep ? 'active' : ''}"></div>`).join('');

  const c = document.getElementById('ob-content');
  let html = `<div class="ob-step-num">${step.num}</div><h2>${step.title}</h2><p class="ob-desc">${step.desc}</p>`;

  if (step.type === 'input') {
    html += `<input class="ob-input" id="ob-input" type="text" placeholder="${step.placeholder}" value="${obSelection[step.field]||''}" autofocus>`;
  } else {
    html += '<div class="ob-options">';
    step.options.forEach(o => {
      const sel = obSelection[step.field] === o.value ? 'selected' : '';
      html += `<div class="ob-option ${sel}" onclick="selectOBOption('${step.field}','${o.value}',this)"><div class="ob-opt-icon">${o.icon}</div><h4>${o.title}</h4><p>${o.desc}</p></div>`;
    });
    html += '</div>';
  }

  html += '<div class="ob-actions">';
  if (obStep > 0) html += `<button class="btn btn-ghost btn-sm" onclick="obPrev()">← Voltar</button>`;
  else html += '<div></div>';
  const isLast = obStep === OB_STEPS.length - 1;
  html += `<button class="btn btn-primary btn-sm" id="ob-next" onclick="obNext()">${isLast ? 'Conceder Permissões →' : 'Próximo →'}</button>`;
  html += '</div>';

  c.innerHTML = html;

  if (step.type === 'input') {
    const inp = document.getElementById('ob-input');
    inp.focus();
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') obNext(); });
  }
}

function selectOBOption(field, value, el) {
  obSelection[field] = value;
  el.parentElement.querySelectorAll('.ob-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
}

function obPrev() { if (obStep > 0) { obStep--; renderOBStep(); } }

async function obNext() {
  const step = OB_STEPS[obStep];
  if (step.type === 'input') {
    const val = document.getElementById('ob-input').value;
    if (!step.validate(val)) { showToast('warn','⚠️','Ops','Preencha o campo antes de continuar.'); return; }
    obSelection[step.field] = val.trim();
  } else {
    if (!obSelection[step.field]) { showToast('warn','⚠️','Ops','Selecione uma opção antes de continuar.'); return; }
  }

  obStep++;
  if (obStep < OB_STEPS.length) {
    renderOBStep();
  } else {
    // Save selections
    Object.assign(S.user, obSelection);
    document.getElementById('onboarding').classList.add('hidden');
    // Request permissions
    await requestPerms();
  }
}

async function requestPerms() {
  showToast('info','🔐','Permissões','O navegador vai pedir acesso à câmera e microfone.');
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video:true, audio:true });
    S.stream = stream; S.perms.camera = true; S.perms.mic = true;
  } catch(e) {
    try { const vs = await navigator.mediaDevices.getUserMedia({video:true}); S.stream=vs; S.perms.camera=true; } catch(e2) {}
    try { const as = await navigator.mediaDevices.getUserMedia({audio:true}); if(!S.stream)S.stream=as; else as.getTracks().forEach(t=>S.stream.addTrack(t)); S.perms.mic=true; } catch(e2) {}
  }

  if (S.perms.camera && S.perms.mic) {
    showToast('success','🎉','Tudo pronto!','Câmera e microfone conectados.');
  } else {
    showToast('warn','⚠️','Permissão parcial','Algumas permissões foram negadas. O app ainda funciona, mas com limitações.');
  }

  setTimeout(() => enterApp(), 1000);
}

function enterApp() {
  document.getElementById('app').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  // Set user info
  document.getElementById('user-name').textContent = S.user.name || 'Rapper';
  document.getElementById('user-avatar').textContent = (S.user.name || 'R')[0].toUpperCase();
  initSpeechRec();
  appTab('practice');
  showToast('info','🚀',`Bem-vindo, ${S.user.name}!`,`Estilo: ${BEAT_STYLES[S.user.style]?.name || 'Todos'}. Bora rimar!`);
}

// === APP TABS ===
function appTab(tab) {
  document.querySelectorAll('.app-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  const main = document.getElementById('app-main');
  if (tab === 'practice') renderPractice(main);
  else if (tab === 'lessons') renderLessons(main);
  else if (tab === 'feedback') renderFeedback(main);
  else if (tab === 'stats') renderStats(main);
}

// === BEAT PLAYER (Web Audio API) ===
function getAudioCtx() {
  if (!S.audioCtx) S.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return S.audioCtx;
}

function playKick(ctx, time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain); gain.connect(ctx.destination);
  osc.frequency.setValueAtTime(150, time);
  osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.3);
  gain.gain.setValueAtTime(0.8, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.3);
  osc.start(time); osc.stop(time + 0.3);
}

function playSnare(ctx, time) {
  const bufferSize = ctx.sampleRate * 0.15;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass'; filter.frequency.value = 1000;
  src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
  gain.gain.setValueAtTime(0.5, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);
  src.start(time);
}

function playHihat(ctx, time) {
  const bufferSize = ctx.sampleRate * 0.05;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 8);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass'; filter.frequency.value = 5000;
  src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
  gain.gain.setValueAtTime(0.2, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.05);
  src.start(time);
}

function startBeat(style) {
  stopBeat();
  const beat = BEAT_STYLES[style] || BEAT_STYLES['boom-bap'];
  S.currentBeat = style;
  const ctx = getAudioCtx();
  if (ctx.state === 'suspended') ctx.resume();
  const stepTime = 60 / beat.bpm / 4; // 16th notes
  let step = 0;

  function scheduleStep() {
    const now = ctx.currentTime;
    if (beat.kick[step % 16]) playKick(ctx, now);
    if (beat.snare[step % 16]) playSnare(ctx, now);
    if (beat.hihat[step % 16]) playHihat(ctx, now);
    step++;
  }

  S.beatInterval = setInterval(scheduleStep, stepTime * 1000);
  S.beatPlaying = true;
  updateBeatUI();
}

function stopBeat() {
  if (S.beatInterval) { clearInterval(S.beatInterval); S.beatInterval = null; }
  S.beatPlaying = false;
  updateBeatUI();
}

function toggleBeat() {
  if (S.beatPlaying) stopBeat();
  else startBeat(S.currentBeat);
}

function updateBeatUI() {
  const btn = document.getElementById('beat-play-btn');
  const eq = document.getElementById('beat-eq');
  if (btn) {
    btn.classList.toggle('playing', S.beatPlaying);
    btn.textContent = S.beatPlaying ? '⏸' : '▶';
  }
  if (eq) eq.classList.toggle('playing', S.beatPlaying);
  document.querySelectorAll('.beat-select button').forEach(b => {
    b.classList.toggle('active', b.dataset.style === S.currentBeat);
  });
}

// === SPEECH RECOGNITION ===
function initSpeechRec() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  S.recognition = new SR();
  S.recognition.lang = 'pt-BR';
  S.recognition.continuous = true;
  S.recognition.interimResults = true;
  S.recognition.onresult = e => {
    let final = '', interim = '';
    for (let i = 0; i < e.results.length; i++) {
      if (e.results[i].isFinal) final += e.results[i][0].transcript + ' ';
      else interim += e.results[i][0].transcript;
    }
    S.transcript = final + interim;
    const tt = document.getElementById('transcript-text');
    if (tt) tt.textContent = S.transcript.trim() || '';
  };
  S.recognition.onend = () => { if (S.recording) try { S.recognition.start(); } catch(e) {} };
}

function startRec() {
  if (!S.recognition) { showToast('warn','⚠️','Não suportado','Use o Chrome para reconhecimento de voz.'); return; }
  S.recording = true; S.transcript = '';
  try { S.recognition.start(); } catch(e) {}
  const btn = document.getElementById('btn-rec');
  if (btn) { btn.classList.add('recording'); btn.innerHTML = '⏹ Parar'; }
  const badge = document.getElementById('rec-badge');
  if (badge) badge.classList.remove('hidden');
  const tt = document.getElementById('transcript-text');
  if (tt) tt.innerHTML = '<span style="color:var(--text3);font-style:italic">Ouvindo... comece a rimar!</span>';
}

function stopRec() {
  S.recording = false;
  if (S.recognition) try { S.recognition.stop(); } catch(e) {}
  const btn = document.getElementById('btn-rec');
  if (btn) { btn.classList.remove('recording'); btn.innerHTML = '🎤 Gravar Rima'; }
  const badge = document.getElementById('rec-badge');
  if (badge) badge.classList.add('hidden');
  analyzeRhyme();
}

// === RHYME ANALYSIS ===
function getRhymeSound(w) {
  w = w.toLowerCase().replace(/[^a-záàâãéêíóôõúüç]/g,'');
  if (w.length < 2) return '';
  const map = {'ção':'ão','são':'ão','ar':'ar','ear':'ar','er':'er','ir':'ir','or':'or','ade':'ade','ente':'ente','mente':'ente','agem':'agem','ando':'ando','endo':'endo','indo':'indo','eiro':'eiro','eira':'eira','inho':'inho','inha':'inha','oso':'oso','osa':'osa','ável':'avel','ível':'ivel','al':'al','el':'el','il':'il','ol':'ol','ul':'ul'};
  for (const [end,sound] of Object.entries(map)) { if (w.endsWith(end)) return sound; }
  return w.slice(-2);
}

function analyzeRhyme() {
  const text = S.transcript.trim();
  if (!text || text.length < 5) { showToast('warn','🤷','Muito curto','Grave pelo menos algumas palavras.'); return; }

  const words = text.split(/\s+/).filter(w => w.length > 1);
  const endings = words.map(w => ({ word:w, sound:getRhymeSound(w) }));
  const pairs = [];
  const rmap = {};
  endings.forEach((e,i) => { if (!rmap[e.sound]) rmap[e.sound]=[]; rmap[e.sound].push(i); });
  for (const [sound, idx] of Object.entries(rmap)) {
    if (idx.length >= 2) for (let a=0; a<idx.length-1; a++) pairs.push({w1:words[idx[a]], w2:words[idx[a+1]], sound});
  }

  const total = words.length;
  const unique = new Set(endings.map(e=>e.sound)).size;
  const avgLen = total > 0 ? words.reduce((s,w)=>s+w.length,0)/total : 0;

  let score = 0;
  score += Math.min(40, pairs.length * 10);
  score += Math.min(20, unique * 5);
  score += Math.min(20, total * 1.5);
  score += Math.min(20, avgLen * 3);
  score = Math.min(100, Math.round(score));

  const improvements=[], goods=[], suggestions=[];
  if (pairs.length === 0) improvements.push('Nenhuma rima detectada. Tente terminar frases com sons parecidos. Ex: "amor/dor", "cantar/lutar".');
  else if (pairs.length < 3) improvements.push(`Apenas ${pairs.length} rima(s). Tente rimar pelo menos a cada 2 frases.`);
  else goods.push(`${pairs.length} rimas detectadas! Boa densidade.`);

  if (unique <= 2) improvements.push('Poucos sons diferentes. Varie as terminações.');
  else if (unique >= 5) goods.push(`Boa variedade: ${unique} terminações diferentes.`);

  if (total < 8) improvements.push('Rima muito curta. Desenvolva mais — pelo menos 4 linhas.');
  else if (total >= 20) goods.push(`Bom volume: ${total} palavras. Fluxo constante.`);

  if (avgLen < 4) suggestions.push('Use palavras mais longas. Palavras curtas limitam opções de rima.');
  else goods.push('Vocabulário variado em tamanho.');

  if (pairs.length > 0) {
    const sample = pairs.slice(0,3).map(p=>`"${p.w1}" ↔ "${p.w2}"`).join(', ');
    goods.push(`Rimas encontradas: ${sample}.`);
  }
  suggestions.push('Pratique rimas consoantes (som total igual) antes de rimas toantes.');
  suggestions.push('Tente rimas internas — rime no meio da frase, não só no final.');

  const session = { date:new Date().toLocaleString('pt-BR'), text, score, rhymePairs:pairs.length, totalWords:total, uniqueEndings:unique, improvements, goods, suggestions };
  S.history.unshift(session);
  appTab('feedback');
}

// === RENDER: PRACTICE ===
function renderPractice(main) {
  const prompt = PROMPTS[S.currentPrompt % PROMPTS.length];
  const beat = BEAT_STYLES[S.currentBeat] || BEAT_STYLES['boom-bap'];
  const beatBtns = Object.entries(BEAT_STYLES).map(([k,v])=>`<button data-style="${k}" onclick="switchBeat('${k}')" ${k===S.currentBeat?'class="active"':''}>${v.emoji} ${v.name}</button>`).join('');

  main.innerHTML = `<div style="max-width:1000px;margin:0 auto;animation:fadeUp .5s ease">
    <div style="margin-bottom:1.5rem">
      <div style="font-family:var(--font-m);font-size:.7rem;color:var(--accent);text-transform:uppercase;letter-spacing:.1em;margin-bottom:.5rem">Sessão de Treino</div>
      <h1 style="font-family:var(--font-d);font-size:1.8rem;font-weight:800">Hora de Rimar</h1>
    </div>
    <div class="beat-player">
      <div class="beat-top">
        <div class="beat-info">
          <span class="beat-genre">${beat.emoji} ${beat.name}</span>
          <span class="beat-bpm">${beat.bpm} BPM</span>
        </div>
        <div class="beat-controls">
          <button class="beat-btn" id="beat-play-btn" onclick="toggleBeat()">${S.beatPlaying?'⏸':'▶'}</button>
        </div>
      </div>
      <div class="beat-eq ${S.beatPlaying?'playing':''}" id="beat-eq">${Array.from({length:32},(_,i)=>`<div class="bar" style="--h:${4+Math.random()*24}px;animation-delay:${Math.random()*0.8}s"></div>`).join('')}</div>
      <div class="beat-select">${beatBtns}</div>
    </div>
    <div class="practice-grid">
      <div class="camera-box" id="cam-box">
        <video id="cam-video" autoplay playsinline muted></video>
        <div class="camera-placeholder" id="cam-placeholder"><span>📷</span><p>Câmera ${S.perms.camera?'pronta':'não disponível'}</p></div>
        <div class="rec-badge hidden" id="rec-badge"><div class="dot"></div>GRAVANDO</div>
      </div>
      <div class="practice-right">
        <div class="challenge-card">
          <span class="label">Desafio</span>
          <h3>${prompt.title}</h3>
          <p>${prompt.instruction}</p>
          <div class="challenge-word">${prompt.word}</div>
        </div>
        <div class="transcript-box">
          <span class="label">Sua Rima</span>
          <div class="transcript-text" id="transcript-text"><span style="color:var(--text3);font-style:italic">Aperte gravar e comece a rimar...</span></div>
        </div>
        <div class="practice-controls">
          <button class="btn btn-ghost btn-rec" id="btn-rec" onclick="toggleRec()">🎤 Gravar Rima</button>
          <button class="btn btn-ghost btn-sm" onclick="nextPrompt()">🔄 Novo Desafio</button>
        </div>
      </div>
    </div>
  </div>`;

  // Start camera
  if (S.stream) {
    const v = document.getElementById('cam-video');
    if (v) v.srcObject = S.stream;
    const ph = document.getElementById('cam-placeholder');
    if (ph) ph.classList.add('hidden');
  }
  updateBeatUI();
}

function toggleRec() { if (S.recording) stopRec(); else startRec(); }
function nextPrompt() { S.currentPrompt++; renderPractice(document.getElementById('app-main')); }
function switchBeat(style) { S.currentBeat = style; if (S.beatPlaying) startBeat(style); updateBeatUI(); }

// === RENDER: LESSONS ===
function renderLessons(main) {
  if (S.currentLesson >= 0) { renderLessonDetail(main); return; }
  const modules = {};
  LESSONS.forEach((l,i) => { if (!modules[l.module]) modules[l.module]=[]; modules[l.module].push({...l,idx:i}); });

  let html = `<div style="max-width:900px;margin:0 auto;animation:fadeUp .5s ease">
    <div style="margin-bottom:1.5rem">
      <div style="font-family:var(--font-m);font-size:.7rem;color:var(--accent);text-transform:uppercase;letter-spacing:.1em;margin-bottom:.5rem">Curso Completo</div>
      <h1 style="font-family:var(--font-d);font-size:1.8rem;font-weight:800">Lições</h1>
      <p style="color:var(--text2)">Do básico ao avançado. Complete uma pra desbloquear a próxima.</p>
    </div>
    <div class="lessons-grid">`;

  LESSONS.forEach((l,i) => {
    const done = S.completed.has(i);
    const locked = i > 0 && !S.completed.has(i-1) && !done;
    const cls = done ? 'completed' : locked ? 'locked' : '';
    const status = done ? '✅ Concluída' : locked ? '🔒 Bloqueada' : '○ Disponível';
    html += `<div class="lesson-card ${cls}" onclick="${locked?'':`openLesson(${i})`}">
      <div class="lc-num">${l.module} · Lição ${i+1}</div>
      <h3>${l.title}</h3>
      <p>${l.description}</p>
      <div class="lc-status">${status}</div>
    </div>`;
  });

  html += '</div></div>';
  main.innerHTML = html;
}

function openLesson(i) { S.currentLesson = i; renderLessons(document.getElementById('app-main')); }

function renderLessonDetail(main) {
  const l = LESSONS[S.currentLesson];
  const done = S.completed.has(S.currentLesson);
  main.innerHTML = `<div class="lesson-detail" style="animation:fadeUp .5s ease">
    <button class="btn btn-ghost btn-sm" onclick="S.currentLesson=-1;renderLessons(document.getElementById('app-main'))" style="margin-bottom:1.5rem">← Voltar</button>
    <span class="ld-tag">${l.module} · Lição ${S.currentLesson+1} · ${l.duration}</span>
    <h1>${l.title}</h1>
    <p style="color:var(--text2)">${l.description}</p>
    <div class="ld-body">${l.html}</div>
    <div style="margin-top:2rem;display:flex;gap:1rem;flex-wrap:wrap">
      <button class="btn btn-primary btn-sm" onclick="completeLesson(${S.currentLesson})">${done?'Revisar Próxima →':'Concluir Lição ✓'}</button>
      <button class="btn btn-ghost btn-sm" onclick="appTab('practice')">Praticar Agora</button>
    </div>
  </div>`;
}

function completeLesson(i) {
  S.completed.add(i);
  S.currentLesson = -1;
  showToast('success','✅','Lição concluída!',`${LESSONS[i].title} — ${S.completed.size}/${LESSONS.length} completas.`);
  renderLessons(document.getElementById('app-main'));
}

// === RENDER: FEEDBACK ===
function renderFeedback(main) {
  if (S.history.length === 0) {
    main.innerHTML = `<div style="text-align:center;padding:4rem 0;animation:fadeUp .5s ease">
      <div style="font-size:3rem;margin-bottom:1rem">📝</div>
      <h2 style="font-family:var(--font-d);margin-bottom:.5rem">Nenhuma análise ainda</h2>
      <p style="color:var(--text2);margin-bottom:2rem">Grave uma rima na prática e receba feedback sincero.</p>
      <button class="btn btn-primary" onclick="appTab('practice')">Ir pra Prática</button>
    </div>`;
    return;
  }
  renderFeedbackSession(main, S.history[0]);
}

function renderFeedbackSession(main, s) {
  const sc = s.score >= 70 ? 'good' : s.score >= 40 ? 'ok' : 'bad';
  const sco = s.score >= 70 ? 'var(--green)' : s.score >= 40 ? 'var(--yellow)' : 'var(--red)';

  let fb = '';
  if (s.goods?.length) { fb += `<div class="fb-section"><h3>✅ O que mandou bem</h3><ul class="fb-list">${s.goods.map(g=>`<li class="fb-item good-pt"><span>👍</span><p>${g}</p></li>`).join('')}</ul></div>`; }
  if (s.improvements?.length) { fb += `<div class="fb-section"><h3>⚠️ Precisa melhorar</h3><ul class="fb-list">${s.improvements.map(g=>`<li class="fb-item improve-pt"><span>🔧</span><p>${g}</p></li>`).join('')}</ul></div>`; }
  if (s.suggestions?.length) { fb += `<div class="fb-section"><h3>💡 Dicas pra treinar</h3><ul class="fb-list">${s.suggestions.map(g=>`<li class="fb-item tip-pt"><span>💡</span><p>${g}</p></li>`).join('')}</ul></div>`; }

  main.innerHTML = `<div class="feedback-wrap" style="animation:fadeUp .5s ease">
    <div style="margin-bottom:1.5rem">
      <div style="font-family:var(--font-m);font-size:.7rem;color:var(--accent);text-transform:uppercase;letter-spacing:.1em;margin-bottom:.5rem">Análise da Rima</div>
      <h1 style="font-family:var(--font-d);font-size:1.8rem;font-weight:800">Feedback Sincero</h1>
    </div>
    <div class="score-card">
      <div class="score-ring" style="--s:${s.score}"><span class="num" style="color:${sco}">${s.score}</span><span class="lbl">Nota</span></div>
      <div class="score-details">
        <div class="score-row"><span>Rimas encontradas</span><span class="val ${s.rhymePairs>=3?'good':s.rhymePairs>=1?'ok':'bad'}">${s.rhymePairs}</span></div>
        <div class="score-row"><span>Total de palavras</span><span class="val">${s.totalWords}</span></div>
        <div class="score-row"><span>Sons diferentes</span><span class="val ${s.uniqueEndings>=4?'good':'ok'}">${s.uniqueEndings}</span></div>
        <div class="score-row"><span>Data</span><span class="val" style="color:var(--text3)">${s.date}</span></div>
      </div>
    </div>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r);padding:1.25rem;margin-bottom:1.5rem">
      <span style="font-family:var(--font-m);font-size:.68rem;color:var(--text3);text-transform:uppercase;letter-spacing:.08em;display:block;margin-bottom:.5rem">O que você disse</span>
      <p style="color:var(--text2);font-style:italic;line-height:1.7">"${s.text}"</p>
    </div>
    ${fb}
    <div style="margin-top:2rem;display:flex;gap:1rem">
      <button class="btn btn-primary btn-sm" onclick="appTab('practice')">Praticar de Novo</button>
      ${S.history.length>1?'<button class="btn btn-ghost btn-sm" onclick="appTab(\'stats\')">Ver Histórico</button>':''}
    </div>
  </div>`;
}

// === RENDER: STATS ===
function renderStats(main) {
  const h = S.history;
  const avg = h.length ? Math.round(h.reduce((s,x)=>s+x.score,0)/h.length) : 0;
  const best = h.length ? Math.max(...h.map(s=>s.score)) : 0;
  const totalR = h.reduce((s,x)=>s+x.rhymePairs,0);
  const totalW = h.reduce((s,x)=>s+x.totalWords,0);

  let histHTML = '';
  if (h.length) {
    histHTML = `<h3 style="font-family:var(--font-d);margin:2rem 0 1rem">Histórico</h3><div style="display:flex;flex-direction:column;gap:.6rem">`;
    h.forEach(s => {
      const c = s.score>=70?'var(--green)':s.score>=40?'var(--yellow)':'var(--red)';
      histHTML += `<div style="display:flex;align-items:center;gap:1rem;padding:1rem;background:var(--surface);border:1px solid var(--border);border-radius:var(--r)">
        <span style="font-family:var(--font-d);font-size:1.3rem;font-weight:700;color:${c};min-width:45px">${s.score}</span>
        <div style="flex:1"><div style="font-size:.85rem">${s.rhymePairs} rimas · ${s.totalWords} palavras</div><div style="font-size:.72rem;color:var(--text3)">${s.date}</div></div>
      </div>`;
    });
    histHTML += '</div>';
  }

  main.innerHTML = `<div style="max-width:800px;margin:0 auto;animation:fadeUp .5s ease">
    <div style="margin-bottom:1.5rem">
      <div style="font-family:var(--font-m);font-size:.7rem;color:var(--accent);text-transform:uppercase;letter-spacing:.1em;margin-bottom:.5rem">Seu Progresso</div>
      <h1 style="font-family:var(--font-d);font-size:1.8rem;font-weight:800">Estatísticas</h1>
    </div>
    <div class="stats-grid">
      <div class="stat-card"><div class="sv">${h.length}</div><div class="sl">Sessões</div></div>
      <div class="stat-card"><div class="sv">${avg}</div><div class="sl">Nota Média</div></div>
      <div class="stat-card"><div class="sv">${best}</div><div class="sl">Melhor Nota</div></div>
      <div class="stat-card"><div class="sv">${totalR}</div><div class="sl">Rimas Total</div></div>
      <div class="stat-card"><div class="sv">${totalW}</div><div class="sl">Palavras</div></div>
      <div class="stat-card"><div class="sv">${S.completed.size}/${LESSONS.length}</div><div class="sl">Lições</div></div>
    </div>
    ${histHTML}
  </div>`;
}
