/**
 * VERDANT — Animaciones Orgánicas, Partículas Canvas y Parallax 3D
 */

window.VERDANT_ANIMATIONS = (function () {
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initHeroParallax() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hero = document.querySelector('.hero-section');
    const stage = document.getElementById('verdantOrbStage');
    if (!hero || !stage || prefersReduced) return;

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      stage.style.transform = `translate3d(${x * 16}px, ${y * 14}px, 0) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });

    hero.addEventListener('mouseleave', () => {
      stage.style.transform = 'translate3d(0, 0, 0) rotateX(0) rotateY(0)';
    });
  }

  function initVerdantCanvas() {
    const canvas = document.getElementById('verdantCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 380;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const particles = Array.from({ length: 22 }, (_, i) => {
      const angle = (i / 22) * Math.PI * 2;
      const radius = 95 + (i % 4) * 22;
      return {
        angle,
        radius,
        speed: (i % 2 === 0 ? 1 : -1) * (0.0022 + (i % 5) * 0.0005),
        size: 1.8 + (i % 3) * 0.9,
        isLime: i % 4 === 0
      };
    });

    function renderFrame() {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;

      const coords = particles.map((p) => {
        if (!prefersReduced) {
          p.angle += p.speed;
        }
        return {
          x: cx + Math.cos(p.angle) * p.radius,
          y: cy + Math.sin(p.angle) * p.radius,
          p
        };
      });

      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          const dx = coords[i].x - coords[j].x;
          const dy = coords[i].y - coords[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(coords[i].x, coords[i].y);
            ctx.lineTo(coords[j].x, coords[j].y);
            ctx.strokeStyle = `rgba(167,139,250, ${(1 - dist / 90) * 0.25})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      coords.forEach(({ x, y, p }) => {
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.isLime ? 'rgba(201,209,224, 0.85)' : 'rgba(167,139,250, 0.8)';
        ctx.fill();
      });

      if (!prefersReduced) {
        requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();
  }

  return {
    initScrollReveal,
    initHeroParallax,
    initVerdantCanvas
  };
})();
