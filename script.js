// ============================================================
// CONFIG: Change this to your actual anniversary date
// ============================================================
const ANNIVERSARY = new Date('2026-03-12T00:00:00');
// ============================================================

function updateCounter() {
  const now = new Date();
  const diff = now - ANNIVERSARY;

  if (diff < 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = days.toLocaleString();
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;

  const months = Math.floor(days / 30.44);
  const monthEl = document.getElementById('month-count');
  if (monthEl) monthEl.textContent = months;
}

updateCounter();
setInterval(updateCounter, 1000);

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Easter egg: click the hero title 5 times for falling hearts
let clicks = 0;
const heroTitle = document.querySelector('.hero-title');

if (heroTitle) {
  heroTitle.addEventListener('click', () => {
    clicks++;
    if (clicks === 5) {
      const hearts = ['♡', '♥', '❤'];
      for (let i = 0; i < 40; i++) {
        const h = document.createElement('div');
        h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        h.style.cssText = `
          position: fixed;
          left: ${Math.random() * 100}vw;
          top: -30px;
          font-size: ${1 + Math.random() * 1.5}rem;
          color: var(--rose);
          z-index: 9999;
          pointer-events: none;
          animation: fall ${2 + Math.random() * 2}s linear forwards;
        `;
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 4500);
      }
      clicks = 0;
    }
  });
}
