// === HERO COMPONENT ===
function initHero() {
  const hero = $('#hero');
  hero.innerHTML = `
    <div class="hero-badge"><div class="dot"></div> Treino de Rima com IA em Tempo Real</div>
    <h1>Domine a Arte<br>de <span class="gradient">Rimar de Verdade</span></h1>
    <p class="hero-sub">O único app que ouve sua rima, analisa cada palavra e te dá feedback sincero. Escolha seu estilo, ligue o beat e mostre o que tem.</p>
    <div class="hero-actions">
      <button class="btn btn-primary" onclick="startFlow()">Começar Agora — É Grátis →</button>
      <a href="#how" class="btn btn-ghost">Ver Como Funciona</a>
    </div>
    <div class="hero-visual">
      <div class="hero-mockup">
        <div class="mockup-bar"><div class="mockup-dot"></div><div class="mockup-dot"></div><div class="mockup-dot"></div></div>
        <div class="mockup-body">
          <div class="mockup-left">
            <div class="mockup-eq" id="hero-eq"></div>
            <div class="mockup-label">Boom Bap · 90 BPM</div>
            <div class="mockup-title">🔥 Flow Session #3</div>
            <div class="mockup-wave"></div>
          </div>
          <div class="mockup-right">
            <div class="mockup-line"></div>
            <div class="mockup-line"></div>
            <div class="mockup-line"></div>
            <div class="mockup-line"></div>
            <div class="mockup-line"></div>
            <div class="mockup-score">
              <div class="mockup-score-num">87</div>
              <div class="mockup-score-text">Nota da última rima<br><strong style="color:var(--green)">↑ 12 pts vs anterior</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  // Animate EQ bars
  const eq = $('#hero-eq');
  if (eq) {
    for (let i = 0; i < 20; i++) {
      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.style.setProperty('--h', (8 + Math.random() * 40) + 'px');
      bar.style.animationDelay = (Math.random() * 0.8) + 's';
      eq.appendChild(bar);
    }
  }
}
