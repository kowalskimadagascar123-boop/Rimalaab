// === STATS COMPONENT ===
function initStats() {
  const section = $('#stats');
  const stats = [
    { min: 5000, max: 50000, label: 'Rimas Analisadas' },
    { min: 1000, max: 25000, label: 'Usuários Ativos' },
    { min: 500, max: 8000, label: 'Sessões Hoje' },
    { min: 85, max: 99, label: '% Satisfação' }
  ];
  section.innerHTML = `
    <div class="section-label">Números</div>
    <h2 class="section-title">A Comunidade Tá Crescendo</h2>
    <div class="stats-row">
      ${stats.map(s => `
        <div class="stat-item">
          <div class="stat-num" data-min="${s.min}" data-max="${s.max}">0</div>
          <div class="stat-label">${s.label}</div>
        </div>
      `).join('')}
    </div>
  `;
  // Animate counters
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const min = parseInt(el.dataset.min);
        const max = parseInt(el.dataset.max);
        const target = randomInt(min, max);
        animateCount(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  section.querySelectorAll('[data-min]').forEach(el => observer.observe(el));
}

function animateCount(el, target) {
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = formatNumber(current);
  }, 25);
}
