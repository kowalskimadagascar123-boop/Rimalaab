// === HEADER COMPONENT ===
function initHeader() {
  const navbar = $('#navbar');
  navbar.innerHTML = `
    <div class="nav-logo"><div class="logo-icon">🎤</div>Rima<span>Lab</span></div>
    <div class="nav-links">
      <a href="#how">Como Funciona</a>
      <a href="#styles">Estilos</a>
      <a href="#features">Recursos</a>
      <a href="#developers">Devs</a>
      <a href="#faq">FAQ</a>
      <a href="#" class="nav-cta" onclick="startFlow()">Começar Grátis</a>
    </div>
  `;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}
