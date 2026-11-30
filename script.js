// ==================== 1. GLOWING STARS & CONSTELLATION CANVAS ====================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const mouse = { x: null, y: null, radius: 140 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

class StarParticle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.8;
    this.vx = (Math.random() - 0.5) * 0.45;
    this.vy = (Math.random() - 0.5) * 0.45;
    this.isOrange = Math.random() > 0.45;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.isOrange
      ? 'rgba(249, 115, 22, 0.85)'
      : 'rgba(255, 255, 255, 0.65)';
    ctx.shadowBlur = this.isOrange ? 10 : 4;
    ctx.shadowColor = this.isOrange ? '#f97316' : '#ffffff';
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

function initParticles() {
  particles = [];
  const count = Math.min(Math.floor((canvas.width * canvas.height) / 14000), 95);
  for (let i = 0; i < count; i++) {
    particles.push(new StarParticle());
  }
}

function connectParticles() {
  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      const dx = particles[a].x - particles[b].x;
      const dy = particles[a].y - particles[b].y;
      const dist = Math.hypot(dx, dy);

      if (dist < 130) {
        const opacity = (1 - dist / 130) * 0.22;
        ctx.strokeStyle = `rgba(249, 115, 22, ${opacity})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }

    if (mouse.x !== null) {
      const mdx = particles[a].x - mouse.x;
      const mdy = particles[a].y - mouse.y;
      const mdist = Math.hypot(mdx, mdy);
      if (mdist < mouse.radius) {
        const opacity = (1 - mdist / mouse.radius) * 0.45;
        ctx.strokeStyle = `rgba(255, 140, 50, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  connectParticles();
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// ==================== 2. INTERACTIVE 3D HANGING ID CARD ====================
const idCard = document.getElementById('id-card');
const idGlare = document.getElementById('id-glare');

if (idCard) {
  idCard.addEventListener('mousemove', (e) => {
    const rect = idCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -14;
    const rotateY = ((x - centerX) / centerX) * 14;

    idCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;
    idGlare.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(255,255,255,0.42), rgba(249,115,22,0.22) 45%, transparent 72%)`;
  });

  idCard.addEventListener('mouseleave', () => {
    idCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });
}

// ==================== 3. SCROLL REVEAL & ACTIVE NAV ====================
const revealElements = document.querySelectorAll('.reveal');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((sec) => {
    const top = sec.offsetTop - 160;
    if (window.scrollY >= top) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ==================== 4. MOBILE MENU, DIRECT SILENT EMAIL MAILER & CERTIFICATE MODAL ====================
const mobileBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-links');

mobileBtn.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

/**
 * DIRECT SILENT MAILER CONFIGURATION
 * Sends email directly in the background without opening Chrome, Gmail, or any mail app.
 *
 * Option A (Primary - Works immediately once activated via 1 test email on your live Vercel/GitHub URL):
 *   Uses FormSubmit AJAX API -> delivers straight to dohinogsherwin@sac.edu.ph
 *
 * Option B (Optional EmailJS keys - if you create a free EmailJS account at emailjs.com):
 *   Paste your Public Key, Service ID, and Template ID below to send via EmailJS directly.
 */
const EMAIL_CONFIG = {
  recipientEmail: 'dohinogsherwin@sac.edu.ph',
  emailjsPublicKey: '',   // Optional: e.g. 'user_xxxxxxxxxxxxx'
  emailjsServiceId: '',   // Optional: e.g. 'service_xxxxxxx'
  emailjsTemplateId: ''   // Optional: e.g. 'template_xxxxxxx'
};

if (window.emailjs && EMAIL_CONFIG.emailjsPublicKey) {
  emailjs.init({ publicKey: EMAIL_CONFIG.emailjsPublicKey });
}

const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');
const submitBtn = document.getElementById('submit-btn');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const senderName = document.getElementById('name').value.trim();
  const senderEmail = document.getElementById('email').value.trim();
  const subjectText = document.getElementById('subject').value.trim();
  const messageText = document.getElementById('message').value.trim();

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending Email...';
  formFeedback.className = 'form-feedback sending';
  formFeedback.textContent = 'Delivering your message directly to Sherwin...';

  try {
    // 1. If EmailJS keys are filled in, send silently via EmailJS
    if (
      window.emailjs &&
      EMAIL_CONFIG.emailjsPublicKey &&
      EMAIL_CONFIG.emailjsServiceId &&
      EMAIL_CONFIG.emailjsTemplateId
    ) {
      await emailjs.send(EMAIL_CONFIG.emailjsServiceId, EMAIL_CONFIG.emailjsTemplateId, {
        from_name: senderName,
        reply_to: senderEmail,
        subject: subjectText,
        message: messageText,
        to_email: EMAIL_CONFIG.recipientEmail
      });

      formFeedback.className = 'form-feedback';
      formFeedback.textContent = `Sent! Your email was delivered directly to ${EMAIL_CONFIG.recipientEmail}.`;
      contactForm.reset();
      return;
    }

    // 2. Otherwise, send silently via FormSubmit AJAX API (zero browser redirect, zero mail app)
    const response = await fetch(`https://formsubmit.co/ajax/${EMAIL_CONFIG.recipientEmail}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: senderName,
        email: senderEmail,
        _replyto: senderEmail,
        subject: subjectText,
        message: messageText,
        _subject: `[Portfolio Message] ${subjectText} — from ${senderName}`,
        _template: 'table',
        _captcha: 'false'
      })
    });

    const result = await response.json();

    if (response.ok && (result.success === 'true' || result.success === true)) {
      formFeedback.className = 'form-feedback';
      formFeedback.textContent = `Sent! Your message was delivered directly to ${EMAIL_CONFIG.recipientEmail}.`;
      contactForm.reset();
    } else {
      throw new Error(result.message || 'Unable to send right now.');
    }
  } catch (err) {
    // Stay inside the portfolio page and show a clear inline message (NEVER opens Chrome or mail app)
    formFeedback.className = 'form-feedback error';
    if (window.location.protocol === 'file:') {
      formFeedback.textContent =
        'Note: Direct background email requires opening this site via a live web URL (Vercel / GitHub Pages / Live Server), not file://.';
    } else {
      formFeedback.textContent =
        'Could not deliver right now. Please check your internet connection or activate your inbox confirmation link.';
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
  }
});

function openCertModal(imgSrc, caption) {
  const modal = document.getElementById('cert-modal');
  document.getElementById('cert-modal-img').src = imgSrc;
  document.getElementById('cert-modal-caption').textContent = caption;
  modal.classList.add('open');
}

function closeCertModal() {
  document.getElementById('cert-modal').classList.remove('open');
}
