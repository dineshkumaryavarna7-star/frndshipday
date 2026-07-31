/* ==========================================
   HAPPY FRIENDSHIP DAY FOR TEJA - JAVASCRIPT
   Interactions, Particles & Animations
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. BACKGROUND CANVAS PARTICLES (Hearts & Petals)
     ========================================== */
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Particle Class
  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = height + 20 + Math.random() * 50;
      this.size = Math.random() * 14 + 10;
      this.speedY = Math.random() * 1.2 + 0.5;
      this.speedX = Math.sin(Math.random() * Math.PI) * 0.6;
      this.rotation = Math.random() * 360;
      this.rotSpeed = (Math.random() - 0.5) * 2;
      this.opacity = Math.random() * 0.5 + 0.3;
      // Colors: Pink, Lavender, Cream, Gold
      const colors = ['#ff85a1', '#f7aef8', '#ffcad4', '#b5838d', '#f7b267'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.type = Math.random() > 0.4 ? 'heart' : 'petal';
    }

    update() {
      this.y -= this.speedY;
      this.x += Math.sin(this.y * 0.01) * 0.8 + this.speedX;
      this.rotation += this.rotSpeed;

      if (this.y < -30) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;

      if (this.type === 'heart') {
        // Draw Heart Path
        ctx.beginPath();
        const topCurveHeight = this.size * 0.3;
        ctx.moveTo(0, topCurveHeight);
        ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, this.size, 0, this.size);
        ctx.bezierCurveTo(0, this.size, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
        ctx.closePath();
        ctx.fill();
      } else {
        // Draw Petal
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size / 2, this.size / 3, 0, 0, 2 * Math.PI);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  // Initialize Particles
  const particles = Array.from({ length: 35 }, () => new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateParticles);
  }

  animateParticles();

  /* ==========================================
     2. SECTION 1: ENVELOPE OPENING ANIMATION
     ========================================== */
  const envelope = document.getElementById('envelope');
  const contentFlow = document.getElementById('contentFlow');
  const proceedBtn = document.getElementById('proceedBtn');

  function openEnvelope() {
    if (!envelope.classList.contains('open')) {
      envelope.classList.add('open');
      createConfettiBurst(window.innerWidth / 2, window.innerHeight / 2 - 50);

      // Reveal rest of page flow smoothly
      setTimeout(() => {
        contentFlow.classList.remove('hidden');
      }, 600);
    }
  }

  envelope.addEventListener('click', openEnvelope);
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      openEnvelope();
    }
  });

  proceedBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const targetSection = document.getElementById('memories');
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });

  /* ==========================================
     3. SECTION 2: MEMORY CARDS FLIP FOR TOUCH/MOBILE
     ========================================== */
  const memoryCards = document.querySelectorAll('.memory-card');

  memoryCards.forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        card.classList.toggle('flipped');
      }
    });
  });

  /* ==========================================
     4. SECTION 3: BEST FRIEND METER LOGIC
     ========================================== */
  const nameInput = document.getElementById('friendNameInput');
  const checkBtn = document.getElementById('checkMeterBtn');
  const circleProgress = document.getElementById('circleProgress');
  const meterPercent = document.getElementById('meterPercent');
  const meterResult = document.getElementById('meterResult');
  const meterBadge = document.getElementById('meterBadge');
  const meterMessage = document.getElementById('meterMessage');

  const CIRCLE_CIRCUMFERENCE = 440; // 2 * PI * 70

  function calculateAndAnimateMeter() {
    const rawName = nameInput.value.trim();
    const cleanName = rawName.toLowerCase();

    if (!cleanName) {
      nameInput.focus();
      nameInput.style.borderColor = '#ff4d6d';
      setTimeout(() => (nameInput.style.borderColor = '#ffd1dc'), 1200);
      return;
    }

    let targetPercent = 82;
    let badgeText = 'Pretty Great Friend! 😊';
    let resultMsg = `${rawName} is a wonderful friend! 💖`;
    let isLegendary = false;

    // Check if name is or contains "dinesh"
    if (cleanName.includes('dinesh')) {
      targetPercent = 101;
      badgeText = 'Off the charts! Best Friend Level: LEGENDARY 🏆';
      resultMsg = 'Unstoppable bestie energy! Score passed 100%! 🎉';
      isLegendary = true;
    } else {
      // Small pseudo-random score between 75 and 93 for other names
      targetPercent = Math.floor(Math.random() * (93 - 75 + 1)) + 75;
      badgeText = 'Super Bestie! ✨';
      resultMsg = `${rawName} scored an awesome ${targetPercent}%!`;
    }

    // Animate Progress Ring
    let offset = CIRCLE_CIRCUMFERENCE - (CIRCLE_CIRCUMFERENCE * Math.min(targetPercent, 100)) / 100;
    if (isLegendary) {
      offset = 0; // Fully filled ring
    }

    circleProgress.style.strokeDashoffset = offset;

    // Count-up animation for percentage text
    let currentVal = 0;
    const duration = 1600; // ms
    const stepTime = Math.abs(Math.floor(duration / targetPercent));

    const counterInterval = setInterval(() => {
      currentVal++;
      meterPercent.textContent = `${currentVal}%`;

      if (currentVal >= targetPercent) {
        clearInterval(counterInterval);
        meterPercent.textContent = `${targetPercent}%`;

        // Display Result Badge
        meterBadge.textContent = badgeText;
        meterMessage.textContent = resultMsg;
        meterResult.classList.remove('hidden');

        if (isLegendary) {
          const rect = checkBtn.getBoundingClientRect();
          createConfettiBurst(rect.left + rect.width / 2, rect.top);
        }
      }
    }, stepTime);
  }

  checkBtn.addEventListener('click', calculateAndAnimateMeter);
  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      calculateAndAnimateMeter();
    }
  });

  /* ==========================================
     5. LIGHTWEIGHT CELEBRATION CONFETTI BURST
     ========================================== */
  function createConfettiBurst(originX, originY) {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100%';
    confettiContainer.style.height = '100%';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '999';
    document.body.appendChild(confettiContainer);

    const colors = ['#ff85a1', '#f7aef8', '#ffcad4', '#ffd166', '#06d6a0', '#118ab2'];

    for (let i = 0; i < 60; i++) {
      const conf = document.createElement('div');
      conf.style.position = 'absolute';
      conf.style.left = `${originX}px`;
      conf.style.top = `${originY}px`;
      conf.style.width = `${Math.random() * 8 + 6}px`;
      conf.style.height = `${Math.random() * 12 + 6}px`;
      conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      conf.style.transform = `rotate(${Math.random() * 360}deg)`;

      const vx = (Math.random() - 0.5) * 12;
      const vy = (Math.random() - 0.8) * 14;

      confettiContainer.appendChild(conf);

      let x = originX;
      let y = originY;
      let opacity = 1;
      let grav = 0.4;

      function updateConf() {
        x += vx;
        y += vy + grav;
        opacity -= 0.015;

        conf.style.left = `${x}px`;
        conf.style.top = `${y}px`;
        conf.style.opacity = opacity;

        if (opacity > 0) {
          requestAnimationFrame(updateConf);
        } else {
          conf.remove();
        }
      }

      requestAnimationFrame(updateConf);
    }

    setTimeout(() => confettiContainer.remove(), 2500);
  }

});
