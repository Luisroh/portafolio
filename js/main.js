document.addEventListener("DOMContentLoaded", function() {
  // Buscamos tanto .reveal como las que tienen retraso
  const reveals = document.querySelectorAll(".reveal, .reveal-delay-1, .reveal-delay-2, .reveal-delay-3");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    reveals.forEach((reveal) => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
});

/* =========================================
   PARTÍCULAS FLOTANTES DE FONDO (con parallax)
   ========================================= */
document.addEventListener("DOMContentLoaded", function() {
  const canvas = document.getElementById("particles-bg");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  const PARTICLE_COUNT = 60;
  let scrollOffset = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  window.addEventListener("scroll", () => {
    scrollOffset = window.scrollY;
  });

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + Math.random() * 100;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedY = Math.random() * 0.5 + 0.2;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.2;
      this.hue = Math.random() > 0.5 ? 270 : 285;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      if (this.y < -10) {
        this.reset();
      }
    }
    draw() {
      // Aplicamos el parallax: las partículas se desplazan ligeramente según el scroll
      const parallaxY = scrollOffset * 0.15;
      
      ctx.beginPath();
      ctx.arc(this.x, this.y + parallaxY, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 70%, ${this.opacity})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = `hsla(${this.hue}, 80%, 60%, 0.8)`;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
});

/* =========================================
   PARALLAX EN SCROLL
   ========================================= */
document.addEventListener("DOMContentLoaded", function() {
  const aurora = document.querySelector("body::after");
  // No podemos seleccionar pseudo-elementos directamente, así que aplicamos
  // el parallax a las variables CSS globales para que las capas lo usen.
  
  let scrollY = 0;
  let ticking = false;

  function updateParallax() {
    scrollY = window.scrollY;
    // Movemos las capas a distintas velocidades usando variables CSS
    document.documentElement.style.setProperty('--scroll-y', scrollY + 'px');
    ticking = false;
  }

  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  });
});

/* =========================================
   EFECTO TILT 3D EN TARJETAS Y AVATAR
   ========================================= */
document.addEventListener("DOMContentLoaded", function() {
  const tiltElements = document.querySelectorAll('.project, .about-card, .timeline-item, .skill, .lang-card, .avatar');

  tiltElements.forEach(el => {
    el.addEventListener('mousemove', function(e) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculamos el ángulo de inclinación (máximo 10 grados)
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      
      el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    el.addEventListener('mouseleave', function() {
      el.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    });
  });
});

document.addEventListener("DOMContentLoaded", function() {
  // Solo activamos en dispositivos con ratón
  if (window.matchMedia("(pointer: fine)").matches) {
    const cursor = document.createElement("div");
    cursor.classList.add("custom-cursor");
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener("mousemove", e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }
});

document.addEventListener("DOMContentLoaded", function() {
  const progress = document.createElement("div");
  progress.classList.add("scroll-progress");
  document.body.appendChild(progress);

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progressWidth = (scrollTop / docHeight) * 100;
    progress.style.width = progressWidth + "%";
  });
});