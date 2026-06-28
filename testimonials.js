// === TESTIMONIALS COMPONENT ===
function initTestimonials() {
  const section = $('#testimonials');
  const testimonials = [
    { stars: '★★★★★', quote: 'Mano, eu achava que rimava bem até o app me dar nota 34. Doeu, mas melhorei muito em 2 semanas.', name: 'DK Santos', role: 'Rapper · São Paulo', initial: 'D' },
    { stars: '★★★★★', quote: 'O feedback sincero é o diferencial. Outros apps só falam "ótimo!" mesmo quando tá ruim. Aqui não.', name: 'MC Lírica', role: 'Artista Independente · RJ', initial: 'M' },
    { stars: '★★★★★', quote: 'Os beats de boom bap são muito bons. Consigo treinar flow por horas. Minha rima interna melhorou demais.', name: 'Poeta Z', role: 'Slam Poet · BH', initial: 'P' }
  ];
  section.innerHTML = `
    <div class="section-label">Quem Usa Aprova</div>
    <h2 class="section-title">O Que Dizem os Rappers</h2>
    <div class="testimonials-grid">
      ${testimonials.map(t => `
        <div class="testimonial-card">
          <div class="testimonial-stars">${t.stars}</div>
          <blockquote>"${t.quote}"</blockquote>
          <div class="testimonial-author">
            <div class="testimonial-avatar">${t.initial}</div>
            <div class="testimonial-info">
              <h4>${t.name}</h4>
              <p>${t.role}</p>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
