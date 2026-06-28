// === HOW IT WORKS COMPONENT ===
function initHowItWorks() {
  const section = $('#how');
  section.innerHTML = `
    <div class="section-label">Como Funciona</div>
    <h2 class="section-title">3 Passos Pra Melhorar<br>Suas Rimas</h2>
    <p class="section-desc">Sem teoria chata. Você aprende fazendo, ouvindo e recebendo feedback real.</p>
    <div class="steps-grid">
      <div class="step-card">
        <div class="step-num">01</div>
        <div class="step-icon">🎧</div>
        <h3>Escolha Seu Estilo</h3>
        <p>Boom Bap, Trap, Drill, Lo-Fi ou Old School. O app gera o beat perfeito pro seu estilo.</p>
      </div>
      <div class="step-card">
        <div class="step-num">02</div>
        <div class="step-icon">🎤</div>
        <h3>Rime no Beat</h3>
        <p>Ligue a câmera, aperte gravar e mande sua rima. O app ouve cada palavra em tempo real.</p>
      </div>
      <div class="step-card">
        <div class="step-num">03</div>
        <div class="step-icon">📊</div>
        <h3>Receba Feedback</h3>
        <p>Nota de 0 a 100 com breakdown completo. Sem elogio vazio — só verdade.</p>
      </div>
    </div>
  `;
}
