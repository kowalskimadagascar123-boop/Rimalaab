// === DEVELOPERS COMPONENT ===
function initDevelopers() {
  const section = $('#developers');
  const devs = CONFIG.developers;
  section.innerHTML = `
    <div class="section-label">Quem Criou</div>
    <h2 class="section-title">Os Desenvolvedores</h2>
    <p class="section-desc">A equipe por trás do RimaLab. Três mentes criativas unidas pela paixão por rimas e tecnologia.</p>
    <div class="developers-grid">
      ${devs.map(d => `
        <div class="developer-card">
          <div class="developer-avatar">${d.emoji}</div>
          <h3>${d.name}</h3>
          <div class="role">${d.role}</div>
          <p>${d.bio}</p>
          <div class="developer-social">
            <a href="#" title="GitHub">⚡</a>
            <a href="#" title="LinkedIn">💼</a>
            <a href="#" title="Instagram">📷</a>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
