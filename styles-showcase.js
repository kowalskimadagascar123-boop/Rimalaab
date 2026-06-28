// === STYLES SHOWCASE COMPONENT ===
function initStylesShowcase() {
  const section = $('#styles');
  const styles = [
    { key: 'boom-bap', emoji: '🥁', name: 'Boom Bap', desc: 'O clássico dos anos 90. Batida seca, sample pesado.', bpm: '85-95 BPM', color: '#f97316' },
    { key: 'trap', emoji: '💜', name: 'Trap', desc: 'Hi-hats rápidos, 808 pesado, flow tripleto.', bpm: '130-150 BPM', color: '#a855f7' },
    { key: 'drill', emoji: '🔥', name: 'Drill', desc: 'Batida agressiva, slide 808, flow intenso.', bpm: '140-150 BPM', color: '#ef4444' },
    { key: 'lofi', emoji: '🌊', name: 'Lo-Fi', desc: 'Beat relaxado, samples suaves, flow tranquilo.', bpm: '70-85 BPM', color: '#3b82f6' },
    { key: 'oldschool', emoji: '🎵', name: 'Old School', desc: 'A raiz do hip-hop. Funk samples, breakbeats.', bpm: '80-100 BPM', color: '#22c55e' }
  ];
  section.innerHTML = `
    <div class="section-label">Estilos Disponíveis</div>
    <h2 class="section-title">Qual é o Seu Flow?</h2>
    <p class="section-desc">Cada estilo tem seu próprio beat, BPM e vibe. Escolha o que mais combina com você.</p>
    <div class="styles-grid">
      ${styles.map(s => `
        <div class="style-card" style="--card-color:${s.color}">
          <div class="style-bpm">${s.bpm}</div>
          <div class="style-emoji">${s.emoji}</div>
          <h3>${s.name}</h3>
          <p>${s.desc}</p>
        </div>
      `).join('')}
    </div>
  `;
}
