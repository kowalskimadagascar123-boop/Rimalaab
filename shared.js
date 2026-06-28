// === SHARED APP LOGIC ===

// Utility function
function $(selector) {
  return document.querySelector(selector);
}

const APP = {
  user: { name: '', style: 'boom-bap', level: 'iniciante', goal: 'flow' },
  perms: { camera: false, mic: false },
  stream: null,
  recognition: null,
  recording: false,
  transcript: '',
  history: [],
  completed: new Set(),
  currentBeat: 'boom-bap',
  audioCtx: null,
  beatInterval: null,
  beatPlaying: false,
  currentPrompt: 0
};

// Load saved state
function loadState() {
  try {
    const saved = localStorage.getItem('rimalab-state');
    if (saved) {
      const data = JSON.parse(saved);
      Object.assign(APP.user, data.user || {});
      APP.history = data.history || [];
      APP.completed = new Set(data.completed || []);
      APP.currentPrompt = data.currentPrompt || 0;
    }
  } catch(e) {}
}

function saveState() {
  try {
    localStorage.setItem('rimalab-state', JSON.stringify({
      user: APP.user,
      history: APP.history,
      completed: Array.from(APP.completed),
      currentPrompt: APP.currentPrompt
    }));
  } catch(e) {}
}

// === SISTEMA DE PERFIL ===
function getProfile() {
  const saved = localStorage.getItem('rimalab-profile');
  if (saved) {
    return JSON.parse(saved);
  }
  
  // Criar perfil padrão
  const profile = {
    id: APP.user.name || 'rapper-' + Date.now(),
    name: APP.user.name || 'Rapper',
    avatar: '🎤',
    tagline: 'Rapper em evolução',
    bio: '',
    style: APP.user.style || 'boom-bap',
    xp: 0,
    stats: {
      rimas: 0,
      sessoes: 0,
      licoes: 0,
      tempo: 0
    },
    history: [],
    privacy: {
      public: true,
      showHistory: true,
      showStats: true
    },
    createdAt: Date.now()
  };
  
  saveProfile(profile);
  return profile;
}

function saveProfile(profile) {
  localStorage.setItem('rimalab-profile', JSON.stringify(profile));
  
  // Salvar também na lista de perfis públicos
  if (profile.privacy.public) {
    const profiles = JSON.parse(localStorage.getItem('rimalab-profiles') || '{}');
    profiles[profile.id] = profile;
    localStorage.setItem('rimalab-profiles', JSON.stringify(profiles));
  }
}

function addXP(amount) {
  const profile = getProfile();
  profile.xp = (profile.xp || 0) + amount;
  saveProfile(profile);
  return profile.xp;
}

function addStat(stat, value = 1) {
  const profile = getProfile();
  if (!profile.stats) profile.stats = {};
  profile.stats[stat] = (profile.stats[stat] || 0) + value;
  saveProfile(profile);
}

function addHistoryItem(item) {
  const profile = getProfile();
  if (!profile.history) profile.history = [];
  
  const historyItem = {
    icon: item.icon || '📝',
    title: item.title || 'Atividade',
    description: item.description || '',
    score: item.score || null,
    date: Date.now()
  };
  
  profile.history.unshift(historyItem);
  
  // Manter apenas as últimas 50 atividades
  if (profile.history.length > 50) {
    profile.history = profile.history.slice(0, 50);
  }
  
  saveProfile(profile);
}

// === TOAST ===
function showToast(type, icon, title, msg) {
  const existing = document.getElementById('toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <div class="toast-text">
      <h4>${title}</h4>
      <p>${msg}</p>
    </div>
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4500);
}

// === NAVIGATION ===
function goTo(page) {
  window.location.href = page;
}

function checkAuth() {
  const onboarded = localStorage.getItem('rimalab-onboarded');
  if (!onboarded && !window.location.pathname.includes('onboarding')) {
    goTo('onboarding.html');
    return false;
  }
  return !!onboarded;
}

// === BEAT ENGINE ===
function getAudioCtx() {
  if (!APP.audioCtx) APP.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return APP.audioCtx;
}

// Kick drum mais realista com sub-bass
function playKick(ctx, time, velocity = 1) {
  // Sub-bass oscillator
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(150, time);
  osc1.frequency.exponentialRampToValueAtTime(40, time + 0.1);
  gain1.gain.setValueAtTime(velocity * 0.8, time);
  gain1.gain.exponentialRampToValueAtTime(0.01, time + 0.3);
  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.start(time);
  osc1.stop(time + 0.3);
  
  // Click transient
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = 'square';
  osc2.frequency.setValueAtTime(1000, time);
  gain2.gain.setValueAtTime(velocity * 0.3, time);
  gain2.gain.exponentialRampToValueAtTime(0.01, time + 0.02);
  osc2.connect(gain2);
  gain2.connect(ctx.destination);
  osc2.start(time);
  osc2.stop(time + 0.02);
}

// Snare mais elaborado com noise e tone
function playSnare(ctx, time, velocity = 1) {
  // Noise component
  const bufferSize = ctx.sampleRate * 0.2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.value = 3000;
  noiseFilter.Q.value = 1;
  
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(velocity * 0.6, time);
  noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.2);
  
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(time);
  
  // Tone component
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(200, time);
  osc.frequency.exponentialRampToValueAtTime(100, time + 0.1);
  oscGain.gain.setValueAtTime(velocity * 0.4, time);
  oscGain.gain.exponentialRampToValueAtTime(0.01, time + 0.1);
  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 0.1);
}

// Hi-hat com variações (aberto/fechado)
function playHihat(ctx, time, type = 'closed', velocity = 1) {
  const bufferSize = ctx.sampleRate * (type === 'open' ? 0.15 : 0.05);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    const decay = type === 'open' ? 4 : 8;
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, decay);
  }
  
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  
  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 7000;
  
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(velocity * (type === 'open' ? 0.3 : 0.2), time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + (type === 'open' ? 0.15 : 0.05));
  
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(time);
}

// Bass line para dar mais corpo ao beat
function playBass(ctx, time, note, duration = 0.2, velocity = 1) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  
  osc.type = 'sawtooth';
  osc.frequency.value = note;
  
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(800, time);
  filter.frequency.exponentialRampToValueAtTime(200, time + duration);
  filter.Q.value = 5;
  
  gain.gain.setValueAtTime(velocity * 0.4, time);
  gain.gain.setValueAtTime(velocity * 0.4, time + duration - 0.05);
  gain.gain.exponentialRampToValueAtTime(0.01, time + duration);
  
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start(time);
  osc.stop(time + duration);
}

// Synth pad para atmosfera
function playSynth(ctx, time, note, duration = 0.5, velocity = 0.5) {
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  
  osc1.type = 'sine';
  osc1.frequency.value = note;
  osc2.type = 'sine';
  osc2.frequency.value = note * 1.005; // Slight detune
  
  filter.type = 'lowpass';
  filter.frequency.value = 2000;
  
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(velocity * 0.2, time + 0.1);
  gain.gain.setValueAtTime(velocity * 0.2, time + duration - 0.1);
  gain.gain.linearRampToValueAtTime(0, time + duration);
  
  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  
  osc1.start(time);
  osc2.start(time);
  osc1.stop(time + duration);
  osc2.stop(time + duration);
}

const BEATS = {
  'boom-bap': { 
    name:'Boom Bap', 
    bpm:90, 
    emoji:'🥁',
    kick:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
    snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],
    hihat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],
    bass:[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0],
    bassNotes:[55, 0, 0, 0, 0, 0, 65, 0, 0, 0, 73, 0, 0, 0, 0, 0],
    swing: 0.1
  },
  'trap': { 
    name:'Trap', 
    bpm:140, 
    emoji:'💜',
    kick:[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0],
    snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],
    hihat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    hihatType:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0], // 0=closed, 1=open
    bass:[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0],
    bassNotes:[40, 0, 0, 0, 0, 0, 45, 0, 0, 0, 50, 0, 0, 0, 0, 0],
    swing: 0
  },
  'drill': { 
    name:'Drill', 
    bpm:145, 
    emoji:'🔥',
    kick:[1,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0],
    snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],
    hihat:[1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1],
    bass:[1,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0],
    bassNotes:[50, 0, 0, 55, 0, 0, 60, 0, 0, 0, 65, 0, 0, 70, 0, 0],
    swing: 0.05
  },
  'lofi': { 
    name:'Lo-Fi', 
    bpm:75, 
    emoji:'🌊',
    kick:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
    snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],
    hihat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0],
    bass:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
    bassNotes:[60, 0, 0, 0, 0, 0, 0, 0, 65, 0, 0, 0, 0, 0, 0, 0],
    synth:[1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0],
    synthNotes:[220, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 247, 0, 0, 0],
    swing: 0.15
  },
  'oldschool': { 
    name:'Old School', 
    bpm:95, 
    emoji:'🎵',
    kick:[1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0],
    snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],
    hihat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],
    bass:[1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0],
    bassNotes:[55, 0, 0, 0, 0, 0, 0, 0, 65, 0, 73, 0, 0, 0, 0, 0],
    swing: 0.1
  }
};

function startBeat(style) {
  stopBeat();
  const beat = BEATS[style] || BEATS['boom-bap'];
  APP.currentBeat = style;
  const ctx = getAudioCtx();
  if (ctx.state === 'suspended') ctx.resume();
  
  const stepTime = 60 / beat.bpm / 4;
  let step = 0;
  
  function scheduleStep() {
    const now = ctx.currentTime;
    const swingOffset = (step % 2 === 1 && beat.swing) ? stepTime * beat.swing : 0;
    const scheduledTime = now + swingOffset;
    
    if (beat.kick[step % 16]) playKick(ctx, scheduledTime);
    if (beat.snare[step % 16]) playSnare(ctx, scheduledTime);
    if (beat.hihat[step % 16]) {
      const hihatType = beat.hihatType ? (beat.hihatType[step % 16] ? 'open' : 'closed') : 'closed';
      playHihat(ctx, scheduledTime, hihatType);
    }
    if (beat.bass && beat.bass[step % 16] && beat.bassNotes[step % 16]) {
      playBass(ctx, scheduledTime, beat.bassNotes[step % 16], stepTime * 0.8);
    }
    if (beat.synth && beat.synth[step % 16] && beat.synthNotes[step % 16]) {
      playSynth(ctx, scheduledTime, beat.synthNotes[step % 16], stepTime * 2, 0.3);
    }
    
    step++;
  }
  
  APP.beatInterval = setInterval(scheduleStep, stepTime * 1000);
  APP.beatPlaying = true;
  updateBeatUI();
}

function stopBeat() {
  if (APP.beatInterval) { clearInterval(APP.beatInterval); APP.beatInterval = null; }
  APP.beatPlaying = false;
  updateBeatUI();
}

function toggleBeat() {
  if (APP.beatPlaying) stopBeat();
  else startBeat(APP.currentBeat);
}

function updateBeatUI() {
  const btn = document.getElementById('beat-play-btn');
  const eq = document.getElementById('beat-eq');
  if (btn) {
    btn.classList.toggle('playing', APP.beatPlaying);
    btn.textContent = APP.beatPlaying ? '⏸' : '▶';
  }
  if (eq) eq.classList.toggle('playing', APP.beatPlaying);
  document.querySelectorAll('.beat-select button').forEach(b => {
    b.classList.toggle('active', b.dataset.style === APP.currentBeat);
  });
}

function switchBeat(style) {
  APP.currentBeat = style;
  if (APP.beatPlaying) startBeat(style);
  updateBeatUI();
}

// === SPEECH RECOGNITION ===
function initSpeechRec() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    console.warn('Reconhecimento de voz não suportado neste navegador');
    return;
  }
  
  try {
    APP.recognition = new SR();
    APP.recognition.lang = 'pt-BR';
    APP.recognition.continuous = true;
    APP.recognition.interimResults = true;
    
    APP.recognition.onresult = e => {
      let final = '', interim = '';
      for (let i = 0; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript + ' ';
        else interim += e.results[i][0].transcript;
      }
      APP.transcript = final + interim;
      const tt = document.getElementById('transcript-text');
      if (tt) tt.textContent = APP.transcript.trim() || '';
    };
    
    APP.recognition.onerror = e => {
      console.error('Erro no reconhecimento de voz:', e.error);
      if (e.error === 'not-allowed') {
        showToast('error', '❌', 'Microfone bloqueado', 'Permita o acesso ao microfone nas configurações do navegador.');
      } else if (e.error === 'no-speech') {
        // Não mostrar erro para silêncio, apenas continuar
        console.log('Nenhuma fala detectada, continuando...');
      } else if (e.error === 'network') {
        showToast('warn', '🌐', 'Erro de rede', 'Verifique sua conexão com a internet.');
      }
    };
    
    APP.recognition.onend = () => { 
      if (APP.recording) {
        try { 
          APP.recognition.start(); 
        } catch(e) {
          console.error('Erro ao reiniciar reconhecimento:', e);
        }
      }
    };
    
    console.log('Reconhecimento de voz inicializado com sucesso');
  } catch(e) {
    console.error('Erro ao inicializar reconhecimento de voz:', e);
  }
}

function startRec() {
  if (!APP.recognition) { 
    showToast('warn','⚠️','Não suportado','Use o Chrome para reconhecimento de voz.'); 
    return; 
  }
  
  // Verificar se já está gravando
  if (APP.recording) {
    console.log('Já está gravando');
    return;
  }
  
  APP.recording = true; 
  APP.transcript = '';
  
  try { 
    APP.recognition.start();
    console.log('Reconhecimento de voz iniciado');
    
    const btn = document.getElementById('btn-rec');
    if (btn) { 
      btn.classList.add('recording'); 
      btn.innerHTML = '⏹ Parar'; 
    }
    
    const badge = document.getElementById('rec-badge');
    if (badge) badge.classList.remove('hidden');
    
    const tt = document.getElementById('transcript-text');
    if (tt) tt.innerHTML = '<span style="color:var(--text3);font-style:italic">Ouvindo... comece a rimar!</span>';
    
    showToast('success', '🎤', 'Gravação iniciada', 'Comece a rimar!');
  } catch(e) {
    console.error('Erro ao iniciar gravação:', e);
    APP.recording = false;
    
    if (e.name === 'InvalidStateError') {
      // Já está em estado de gravação, tentar parar e reiniciar
      try {
        APP.recognition.stop();
        setTimeout(() => {
          try {
            APP.recognition.start();
            APP.recording = true;
            console.log('Reconhecimento reiniciado após InvalidStateError');
          } catch(e2) {
            console.error('Erro ao reiniciar:', e2);
            showToast('error', '❌', 'Erro', 'Não foi possível iniciar a gravação. Recarregue a página.');
          }
        }, 500);
      } catch(e2) {
        showToast('error', '❌', 'Erro', 'Não foi possível iniciar a gravação. Recarregue a página.');
      }
    } else {
      showToast('error', '❌', 'Erro', 'Não foi possível iniciar a gravação. Verifique as permissões do microfone.');
    }
  }
}

function stopRec() {
  if (!APP.recording) return;
  
  APP.recording = false;
  
  if (APP.recognition) {
    try { 
      APP.recognition.stop();
      console.log('Reconhecimento de voz parado');
    } catch(e) {
      console.error('Erro ao parar reconhecimento:', e);
    }
  }
  
  const btn = document.getElementById('btn-rec');
  if (btn) { 
    btn.classList.remove('recording'); 
    btn.innerHTML = '🎤 Gravar Rima'; 
  }
  
  const badge = document.getElementById('rec-badge');
  if (badge) badge.classList.add('hidden');
  
  // Log do transcript para debug
  console.log('Transcript final:', APP.transcript);
  console.log('Tamanho do transcript:', APP.transcript.length);
  
  // Aguardar um pouco antes de analisar para garantir que todo o texto foi capturado
  setTimeout(() => {
    if (APP.transcript.trim().length > 0) {
      console.log('Iniciando análise de rima...');
      analyzeRhyme();
    } else {
      console.warn('Transcript vazio, não é possível analisar');
      showToast('warn', '⚠️', 'Nada gravado', 'Não consegui capturar sua voz. Tente novamente falando mais perto do microfone.');
    }
  }, 1000);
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
  const text = APP.transcript.trim();
  console.log('Analisando rima:', text);
  
  if (!text || text.length < 5) { 
    console.warn('Texto muito curto para análise');
    showToast('warn','🤷','Muito curto','Grave pelo menos algumas palavras pra eu analisar.'); 
    return; 
  }

  const words = text.split(/\s+/).filter(w => w.length > 1);
  console.log('Palavras encontradas:', words);
  
  const endings = words.map(w => ({ word:w, sound:getRhymeSound(w) }));
  console.log('Terminações:', endings);
  
  const pairs = [];
  const rmap = {};
  endings.forEach((e,i) => { 
    if (!rmap[e.sound]) rmap[e.sound]=[]; 
    rmap[e.sound].push(i); 
  });
  
  console.log('Mapa de rimas:', rmap);
  
  for (const [sound, idx] of Object.entries(rmap)) {
    if (idx.length >= 2) {
      for (let a=0; a<idx.length-1; a++) {
        pairs.push({w1:words[idx[a]], w2:words[idx[a+1]], sound});
      }
    }
  }
  
  console.log('Pares de rima encontrados:', pairs);

  const total = words.length;
  const unique = new Set(endings.map(e=>e.sound)).size;
  const avgLen = total > 0 ? words.reduce((s,w)=>s+w.length,0)/total : 0;

  // Score calculation - mais equilibrado
  let score = 0;
  score += Math.min(35, pairs.length * 8); // Rimas (max 35)
  score += Math.min(25, unique * 6); // Variedade (max 25)
  score += Math.min(20, total * 1.2); // Volume (max 20)
  score += Math.min(20, avgLen * 3.5); // Vocabulário (max 20)
  score = Math.min(100, Math.round(score));
  
  console.log('Score calculado:', score);
  console.log('Detalhes - Pares:', pairs.length, 'Únicos:', unique, 'Total:', total, 'Média:', avgLen);

  // Feedback construtivo e equilibrado
  const improvements=[], goods=[], suggestions=[];
  
  // Análise de rimas
  if (pairs.length === 0) {
    improvements.push('Não detectei rimas dessa vez. Tente terminar suas frases com palavras que tenham sons parecidos. Por exemplo: "amor" rima com "dor", "cantar" com "lutar". Não desanima, é só prática!');
  } else if (pairs.length === 1) {
    goods.push(`Boa! Você conseguiu uma rima. Isso mostra que você tá no caminho certo.`);
    improvements.push(`Tenta colocar mais rimas nos próximos versos. O ideal é rimar a cada 2 ou 4 frases pra dar mais ritmo.`);
  } else if (pairs.length <= 3) {
    goods.push(`${pairs.length} rimas detectadas! Você tá começando a pegar o jeito.`);
    suggestions.push(`Que tal tentar rimar com mais frequência? Tenta colocar uma rima a cada 2 frases.`);
  } else {
    goods.push(`Muito bem! ${pairs.length} rimas encontradas. Boa densidade, você tá mandando bem!`);
  }

  // Análise de variedade
  if (unique === 1 && pairs.length > 0) {
    improvements.push(`Você usou sempre o mesmo som nas rimas. Tenta variar as terminações pra ficar mais interessante. Ex: se rimou com "-ar", tenta depois com "-er" ou "-ção".`);
  } else if (unique === 2) {
    suggestions.push(`Você usou 2 sons diferentes. Que tal tentar 3 ou 4 na próxima? Variedade dá mais riqueza pra rima.`);
  } else if (unique >= 3 && unique < 5) {
    goods.push(`Boa variedade: ${unique} terminações diferentes. Isso mostra que você tem vocabulário!`);
  } else if (unique >= 5) {
    goods.push(`Excelente! ${unique} sons diferentes. Você tá usando um vocabulário rico, continua assim!`);
  }

  // Análise de volume
  if (total < 5) {
    improvements.push(`Sua rima ficou bem curta. Tenta desenvolver mais, pelo menos 4 linhas completas. Quanto mais você pratica, melhor fica!`);
  } else if (total < 10) {
    suggestions.push(`Você falou ${total} palavras. Que tal tentar dobrar isso na próxima? Mais palavras = mais oportunidade de rimar.`);
  } else if (total < 20) {
    goods.push(`Bom volume: ${total} palavras. Você conseguiu manter um fluxo legal.`);
  } else {
    goods.push(`Impressionante! ${total} palavras. Você tá com um flow constante, muito bom!`);
  }

  // Análise de vocabulário
  if (avgLen < 3.5) {
    suggestions.push(`Tenta usar palavras um pouco mais longas. Palavras maiores geralmente dão mais opções de rima. Ex: em vez de "mão", tenta "coração" ou "imaginação".`);
  } else if (avgLen < 4.5) {
    goods.push(`Bom uso de vocabulário com palavras de tamanho variado.`);
  } else {
    goods.push(`Excelente vocabulário! Você tá usando palavras elaboradas, isso dá mais peso pras rimas.`);
  }

  // Mostrar rimas encontradas
  if (pairs.length > 0) {
    const sample = pairs.slice(0,3).map(p=>`"${p.w1}" ↔ "${p.w2}"`).join(', ');
    goods.push(`Rimas que encontrei: ${sample}${pairs.length > 3 ? ` e mais ${pairs.length - 3} outras` : ''}.`);
  }

  // Dicas construtivas
  if (pairs.length > 0 && unique >= 2) {
    suggestions.push(`Agora que você tá rimando bem, tenta rimas internas — rime no meio da frase, não só no final. Isso dá um flow diferenciado!`);
  }
  
  if (total >= 10 && pairs.length >= 2) {
    suggestions.push(`Você tá indo muito bem! Que tal tentar rimas multissilábicas? Rima mais de uma sílaba de uma vez. Ex: "FREquenTE" com "diferenTE".`);
  }

  // Mensagem motivacional baseada no score
  if (score < 30) {
    suggestions.push(`Não desanima! Todo mundo começa de algum lugar. O importante é continuar praticando. Tenta de novo e vê se consegue rimar pelo menos uma vez!`);
  } else if (score < 50) {
    suggestions.push(`Você tá evoluindo! Continua praticando que logo vai tá rimando como um profissional.`);
  } else if (score < 70) {
    suggestions.push(`Muito bom! Você já tem uma base sólida. Agora é refinar e experimentar coisas novas.`);
  } else if (score < 85) {
    suggestions.push(`Impressionante! Você tá mandando muito bem. Que tal desafiar-se com rimas mais complexas?`);
  } else {
    suggestions.push(`UAU! Nota altíssima! Você tá no nível elite. Continua assim e logo vai tá dominando qualquer beat!`);
  }

  const session = { 
    date:new Date().toLocaleString('pt-BR'), 
    text, 
    score, 
    rhymePairs:pairs.length, 
    totalWords:total, 
    uniqueEndings:unique, 
    improvements, 
    goods, 
    suggestions 
  };
  
  console.log('Sessão salva:', session);
  
  APP.history.unshift(session);
  saveState();
  
  console.log('Redirecionando para feedback.html');
  goTo('feedback.html');
}

// === LESSONS DATA ===
const LESSONS = [
  { module:'Fundamentos', title:'O que é Rima?', duration:'3 min', level:'iniciante', description:'Entenda o básico: o que faz duas palavras rimarem.', html:'<h2>A Essência da Rima</h2><p>Rima é a <strong>repetição de sons parecidos</strong> no final de palavras.</p><div class="example-box"><span class="label">Exemplo</span>"Eu vim de longe pra <span class="rh">cantar</span>"<br>"Com minha voz vou <span class="rh">lutar</span>"<br>→ cantar / lutar = som <strong>"ar"</strong></div><h2>Tipos de Rima</h2><h3>1. Rima Consoante (Perfeita)</h3><p>Todos os sons finais são iguais.</p><div class="example-box">ca<span class="rh">ntar</span> / lu<span class="rh">tar</span> / a<span class="rh">çar</span></div><h3>2. Rima Toante (Imperfeita)</h3><p>Só as vogais finais combinam.</p><div class="example-box">pe<span class="rh">nsar</span> / so<span class="rh">nhar</span></div><h3>3. Rima Interna</h3><p>A rima acontece no meio do verso.</p><div class="example-box">"Eu <span class="rh">penso</span> e <span class="rh">venço</span> o mundo"</div><div class="tip-box"><strong>Dica:</strong> Comece com rimas consoantes no final. Depois parta pra toantes e internas.</div>' },
  { module:'Fundamentos', title:'Sons que Rimam', duration:'4 min', level:'iniciante', description:'Aprenda os grupos de sons mais comuns.', html:'<h2>Grupos de Sons</h2><p>Certos sons aparecem MUITO em rimas.</p><h3>Terminações Verbais</h3><div class="example-box"><span class="label">-AR</span>cant<strong>ar</strong> / lut<strong>ar</strong> / am<strong>ar</strong><br><br><span class="label">-ER</span>venc<strong>er</strong> / corr<strong>er</strong> / viv<strong>er</strong><br><br><span class="label">-IR</span>part<strong>ir</strong> / sent<strong>ir</strong> / dorm<strong>ir</strong></div><h3>Sons Nasais</h3><div class="example-box">coraç<strong>ão</strong> / mã<strong>o</strong> / ch<strong>ão</strong> / ir<strong>mão</strong></div><div class="tip-box"><strong>Exercício:</strong> Pegue uma palavra e liste 5 rimas em 30 segundos.</div>' },
  { module:'Técnica', title:'Métrica e Fluxo', duration:'5 min', level:'intermediário', description:'Rima sem ritmo não funciona.', html:'<h2>O Ritmo da Rima</h2><p>O segredo é rimar <strong>no tempo certo</strong>.</p><h3>Contando Sílabas</h3><div class="example-box">"Mi|nha|voz|vai|e|cho|<span class="rh">ar</span>" (7)<br>"Sem|pre|ten|são|de|a|gra|<span class="rh">dar</span>" (7)</div><h3>Acentuação Forte</h3><p>Rimas em <strong>oxítonas</strong> soam mais impactantes:</p><div class="example-box">ver<span class="rh">DADE</span> / liber<span class="rh">DADE</span> / von<span class="rh">TADE</span></div><div class="tip-box"><strong>Prática:</strong> Escreva 4 versos de 7 sílabas, rimando ABAB.</div>' },
  { module:'Técnica', title:'Esquemas de Rima', duration:'4 min', level:'intermediário', description:'AABB, ABAB, ABCB — padrões que organizam.', html:'<h2>Padrões</h2><h3>AABB (Pareado)</h3><div class="example-box">Eu acordo cedo pra <span class="rh">estudar</span> (A)<br>Com vontade de <span class="rh">mudar</span> (A)<br>O futuro é quem <span class="rh">decide</span> (B)<br>Mas eu sigo quem me <span class="rh">guide</span> (B)</div><h3>ABAB (Cruzado)</h3><div class="example-box">No escuro encontro minha <span class="rh">luz</span> (A)<br>Caminho sem saber <span class="rh">aonde</span> (B)<br>Carrego a força que me <span class="rh">conduz</span> (A)<br>Mesmo quando ninguém me <span class="rh">responde</span> (B)</div><div class="tip-box"><strong>Comece com AABB</strong>. Depois migre pra ABAB.</div>' },
  { module:'Avançado', title:'Rimas Multissilábicas', duration:'5 min', level:'avançado', description:'Rimar mais de uma sílaba de uma vez.', html:'<h2>Rimas de Várias Sílabas</h2><p>Quando <strong>2 ou mais sílabas</strong> rimam.</p><div class="example-box">"Minha <span class="rh">mente é FREquenTE</span>"<br>"Meu verso é <span class="rh">diferenTE</span>"</div><h3>Como Construir</h3><p>1. Escolha uma palavra longa</p><p>2. Identifique as últimas 2-3 sílabas</p><p>3. Busque palavras com o mesmo final</p><p>4. Encaixe num verso que faça sentido</p><div class="tip-box"><strong>Atenção:</strong> Não force a frase. Significado vem primeiro.</div>' },
  { module:'Avançado', title:'Flow e Delivery', duration:'5 min', level:'avançado', description:'A entrega importa tanto quanto a rima.', html:'<h2>A Entrega Importa</h2><p>As melhores rimas, entregues sem confiança, não funcionam.</p><h3>Os 3 Pilares</h3><h3>1. Confiança</h3><p>Fale como se cada palavra fosse a mais importante.</p><h3>2. Ritmo Interno</h3><p>Seu verso precisa de um pulso.</p><h3>3. Ênfase</h3><p>Destaque as palavras de rima.</p><div class="example-box">Fraco: "eu gosto de cantar e dançar"<br>Forte: "Eu nasci pra CANtar / O mundo é meu pra DANçar"</div><div class="tip-box"><strong>Grave-se:</strong> Use a câmera pra se assistir.</div>' }
];

const PROMPTS = [
  {title:'Rima Simples',instruction:'Faça 2 frases que rimem.',word:'AMOR'},
  {title:'Rima Verbal',instruction:'Use verbos no infinitivo.',word:'CANTAR'},
  {title:'Rima Nasal',instruction:'Encontre rimas com som nasal.',word:'CORAZÃO'},
  {title:'Rima de Ação',instruction:'Rime com algo que você faz.',word:'LUTAR'},
  {title:'Rima Emocional',instruction:'Expresse um sentimento.',word:'DOR'},
  {title:'Rima de Lugar',instruction:'Rime falando de um lugar.',word:'CHÃO'},
  {title:'Desafio Livre',instruction:'Mande 4 linhas rimadas.',word:'LIBERDADE'},
  {title:'Rima Rápida',instruction:'Mande o máximo de rimas!',word:'VOZ'},
  {title:'Rima com História',instruction:'Conte uma mini-história.',word:'CAMINHO'},
  {title:'Rima Oposta',instruction:'Rime falando de dois lados.',word:'VERDADE'},
  {title:'Rima de Futuro',instruction:'Rime sobre seus sonhos.',word:'SONHAR'},
  {title:'Rima de Rua',instruction:'4 barras com atitude.',word:'FORÇA'},
  {title:'Rima Romântica',instruction:'Faça uma rima de carinho.',word:'LUZ'},
  {title:'Rima Motivacional',instruction:'Rime encorajando alguém.',word:'VENCER'},
  {title:'Rima Engraçada',instruction:'Faça rir!',word:'CABEÇA'}
];

// Init on page load
document.addEventListener('DOMContentLoaded', () => {
  loadState();
});
