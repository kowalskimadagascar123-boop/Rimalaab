// === FEATURES COMPONENT ===
function initFeatures() {
  const section = $('#features');
  const features = [
    { icon: '🎤', bg: 'var(--accent-glow)', title: 'Reconhecimento de Voz', desc: 'Ouve suas rimas em tempo real usando o microfone.' },
    { icon: '📷', bg: 'rgba(168,85,247,.12)', title: 'Câmera Integrada', desc: 'Se veja enquanto rima. Melhore sua presença de palco.' },
    { icon: '🎧', bg: 'rgba(59,130,246,.12)', title: 'Beats Gerados na Hora', desc: 'Beats em 5 estilos diferentes com BPM ajustável.' },
    { icon: '📊', bg: 'rgba(34,197,94,.12)', title: 'Análise Sincera', desc: 'Nota de 0 a 100 com breakdown completo.' },
    { icon: '📚', bg: 'rgba(234,179,8,.12)', title: 'Lições Progressivas', desc: 'Do básico ao avançado: tipos de rima, métrica, flow.' },
    { icon: '🔥', bg: 'rgba(239,68,68,.12)', title: 'Desafios Diários', desc: 'Palavras e temas diferentes toda sessão.' }
  ];
  section.innerHTML = `
    <div style="text-align:center">
      <div class="section-label">Recursos</div>
      <h2 class="section-title">Tudo Que Você Precisa<br>Pra Evoluir</h2>
    </div>
    <div class="features-grid">
      ${features.map(f => `
        <div class="feature-card">
          <div class="feature-icon" style="background:${f.bg}">${f.icon}</div>
          <h3>${f.title}</h3>
          <p>${f.desc}</p>
        </div>
      `).join('')}
    </div>
  `;
}
