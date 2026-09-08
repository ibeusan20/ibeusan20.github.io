function createBackgroundAnimation(canvas, config) {
  const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
  const isMobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
  const baseFrameDuration = 1000 / 60;
  const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, radius: isMobile ? 70 : 135 };
  let width = window.innerWidth;
  let height = window.innerHeight;
  let particles = [];
  let animationFrameId = null;
  let resizeFrameId = null;
  let lastFrameTime = 0;
  let enabled = false;
  let visible = true;
  let glowEnabled = false;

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
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }

    update(frameScale) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 0 && distance < mouse.radius) {
        const force = ((mouse.radius - distance) / mouse.radius)
          * (isMobile ? 1.4 : 3.6)
          * frameScale
          / distance;
        this.x -= dx * force;
        this.y -= dy * force;
      } else {
        const returnStrength = 1 - Math.pow(0.994, frameScale);
        this.x += this.speedX * frameScale;
        this.y += this.speedY * frameScale;
        this.x += (this.baseX - this.x) * returnStrength;
        this.y += (this.baseY - this.y) * returnStrength;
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
    ctx.beginPath();
    for (let first = 0; first < particles.length; first++) {
      for (let second = first + 1; second < particles.length; second++) {
        const dx = particles[first].x - particles[second].x;
        const dy = particles[first].y - particles[second].y;
        const distanceSquared = dx * dx + dy * dy;

        if (distanceSquared < 14500) {
          ctx.moveTo(particles[first].x, particles[first].y);
          ctx.lineTo(particles[second].x, particles[second].y);
        }
      }
    }
    ctx.strokeStyle = "rgba(255,255,255,0.045)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function animate(timestamp) {
    if (!visible || !enabled) {
      animationFrameId = null;
      lastFrameTime = 0;
      return;
    }

    const elapsed = lastFrameTime === 0
      ? baseFrameDuration
      : Math.min(timestamp - lastFrameTime, 50);
    const frameScale = Math.max(elapsed, 0.1) / baseFrameDuration;
    lastFrameTime = timestamp;

    ctx.clearRect(0, 0, width, height);
    ctx.shadowBlur = glowEnabled ? config.particleGlowBlur : 0;
    ctx.shadowColor = "rgba(125,211,252,0.28)";
    particles.forEach(particle => particle.update(frameScale));
    ctx.shadowBlur = 0;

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
    lastFrameTime = 0;
    ctx.clearRect(0, 0, width, height);
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const desiredPixelRatio = isMobile
      ? 1
      : Math.min(window.devicePixelRatio || 1, config.desktopPixelRatio);
    const pixelBudgetRatio = Math.sqrt(config.maxCanvasPixels / Math.max(width * height, 1));
    const pixelRatio = Math.min(desiredPixelRatio, pixelBudgetRatio);
    glowEnabled = !isMobile && width * height <= config.maxGlowArea;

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

  function scheduleResize() {
    if (resizeFrameId !== null) return;
    resizeFrameId = requestAnimationFrame(() => {
      resizeFrameId = null;
      resize();
    });
  }

  resize();

  window.addEventListener("resize", scheduleResize, { passive: true });
  if (!isMobile) {
    window.addEventListener("pointermove", event => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    }, { passive: true });
  }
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
