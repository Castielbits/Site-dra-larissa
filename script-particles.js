// Partículas douradas animadas para fundo sofisticado
const NUM_PARTICLES = 18;
const colors = ['#d4af37', '#a86b49', '#eac8b5'];
const particles = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createParticle() {
  const particle = document.createElement('div');
  particle.className = 'gold-particle';
  particle.style.left = `${random(0, 100)}vw`;
  particle.style.top = `${random(0, 100)}vh`;
  particle.style.width = `${random(8, 18)}px`;
  particle.style.height = particle.style.width;
  particle.style.background = colors[Math.floor(random(0, colors.length))];
  particle.style.opacity = random(0.18, 0.32);
  particle.style.animationDuration = `${random(8, 18)}s`;
  document.body.appendChild(particle);
  particles.push(particle);
}

for (let i = 0; i < NUM_PARTICLES; i++) {
  createParticle();
}
