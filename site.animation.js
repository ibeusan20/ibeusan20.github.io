function createBackgroundAnimation(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
  const isMobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
  const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, radius: isMobile ? 70 : 135 };
  let width = window.innerWidth;
  let height = window.innerHeight;
  let particles = [];
  let animationFrameId = null;
  let enabled = false;
  let visible = true;

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.baseX = this.x;
      this.baseY = this.y;
      this.size = Math.random() * 4 + 1.5;
      this.speedX = (Math.random() - 0.5) * 0.45;
      this.speedY = (Math.random() - 0.5) * 0.45;
      this.alpha = Math.random() * 0.45 + 0.18;
      this.color = Math.random() > 0.3
        ? `rgba(125,211,252,${this.alpha})`
        : `rgba(232,173,103,${this.alpha * 0.65})`;
    }

    draw() {
      ctx.beginPath();
      ctx.fillStyle = this.color;
      ctx.shadowBlur = isMobile ? 0 : 18;
      ctx.shadowColor = this.color;
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }

    update() {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < mouse.radius) {
        const force = (mouse.radius - distance) / mouse.radius;
        const angle = Math.atan2(dy, dx);
        const pushStrength = isMobile ? 1.4 : 3.6;
        this.x -= Math.cos(angle) * force * pushStrength;
        this.y -= Math.sin(angle) * force * pushStrength;
      } else {
        this.x += this.speedX;
        this.y += this.speedY;
        this.x += (this.baseX - this.x) * 0.006;
        this.y += (this.baseY - this.y) * 0.006;
      }

      if (this.x < -50 || this.x > width + 50 || this.y < -50 || this.y > height + 50) {
        this.reset();
      }

      this.draw();
    }
  }

  function initParticles() {
    const count = isMobile
      ? config.mobileParticleCount
      : Math.min(
        Math.floor((width * height) / config.desktopParticleArea),
        config.maxDesktopParticles
      );
    particles = Array.from({ length: count }, () => new Particle());
  }

  function drawConnections() {
    for (let first = 0; first < particles.length; first++) {
      for (let second = first + 1; second < particles.length; second++) {
        const dx = particles[first].x - particles[second].x;
        const dy = particles[first].y - particles[second].y;
        const distanceSquared = dx * dx + dy * dy;

        if (distanceSquared < 14500) {
          const opacity = 1 - distanceSquared / 14500;
          ctx.strokeStyle = `rgba(255,255,255,${opacity * 0.08})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[first].x, particles[first].y);
          ctx.lineTo(particles[second].x, particles[second].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    if (!visible || !enabled) {
      animationFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);
    particles.forEach(particle => particle.update());

    if (!isMobile) {
      drawConnections();
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  function start() {
    if (enabled && visible && animationFrameId === null) {
      if (particles.length === 0) {
        initParticles();
      }
      animationFrameId = requestAnimationFrame(animate);
    }
  }

  function stop() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    ctx.clearRect(0, 0, width, height);
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const pixelRatio = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, config.desktopPixelRatio);

    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    if (enabled) {
      initParticles();
    } else {
      particles = [];
    }
  }

  resize();

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", event => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  });
  window.addEventListener("touchmove", event => {
    if (event.touches.length > 0) {
      mouse.x = event.touches[0].clientX;
      mouse.y = event.touches[0].clientY;
    }
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    visible = !document.hidden;
    if (visible) start();
    else stop();
  });

  return {
    isMobile,
    setEnabled(nextEnabled) {
      enabled = nextEnabled;
      if (enabled) start();
      else stop();
    },
    start,
    stop
  };
}