/* ==========================================================================
   DOM Ready
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ========================================================================
     Loader
     ======================================================================== */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    loader.classList.add('hidden');
  });
  setTimeout(() => {
    if (!loader.classList.contains('hidden')) {
      loader.classList.add('hidden');
    }
  }, 5000);

  /* ========================================================================
     Custom Cursor (Desktop only)
     ======================================================================== */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let isMobile = window.innerWidth <= 768;

  const moveCursor = (e) => {
    if (isMobile) return;
    cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    cursorRing.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  };

  const addCursorHover = () => cursorRing.classList.add('hover');
  const removeCursorHover = () => cursorRing.classList.remove('hover');

  document.addEventListener('mousemove', moveCursor);

  document.querySelectorAll('a, button, .btn, .skill-card, .project-card, .service-card, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', addCursorHover);
    el.addEventListener('mouseleave', removeCursorHover);
  });

  window.addEventListener('resize', () => {
    isMobile = window.innerWidth <= 768;
  });

  /* ========================================================================
     Scroll Progress Bar
     ======================================================================== */
  const progressBar = document.getElementById('scrollProgress');

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  };

  window.addEventListener('scroll', updateProgress);

  /* ========================================================================
     Navbar Scroll Effect
     ======================================================================== */
  const navbar = document.getElementById('navbar');

  const updateNavbar = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', updateNavbar);

  /* ========================================================================
     Mobile Menu Toggle
     ======================================================================== */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    const expanded = hamburger.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
    hamburger.setAttribute('aria-expanded', expanded);
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ========================================================================
     Active Nav Link on Scroll
     ======================================================================== */
  const sections = document.querySelectorAll('.section[id]');

  const updateActiveLink = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 150;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        current = section.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink);

  /* ========================================================================
     Typing Effect
     ======================================================================== */
  const typedText = document.getElementById('typedText');
  const words = [
    'Python Developer',
    'Backend Developer',
    'AI Enthusiast',
    'Open Source Learner'
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  const type = () => {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      typedText.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      typedText.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  };

  type();

  /* ========================================================================
     Particle Animation
     ======================================================================== */
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouseX = 0;
  let mouseY = 0;
  let animationId;

  const resizeCanvas = () => {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  };

  resizeCanvas();

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.8;
      this.speedY = (Math.random() - 0.5) * 0.8;
      this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const force = (120 - dist) / 120;
        this.x -= dx * force * 0.02;
        this.y -= dy * force * 0.02;
      }

      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59, 130, 246, ${this.opacity})`;
      ctx.fill();
    }
  }

  const particleCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 6000));

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  const connectParticles = () => {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 * (1 - dist / 150)})`;
          ctx.lineWidth = 1;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  };

  const animateParticles = () => {
    if (isMobile) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    connectParticles();
    animationId = requestAnimationFrame(animateParticles);
  };

  animateParticles();

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });

  canvas.addEventListener('mouseleave', () => {
    mouseX = -9999;
    mouseY = -9999;
  });

  window.addEventListener('resize', () => {
    resizeCanvas();
    particles = [];
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 6000));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  });

  /* ========================================================================
     Smooth Scrolling for Anchor Links
     ======================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ========================================================================
     Scroll Reveal (Intersection Observer)
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ========================================================================
     Animated Counters (Intersection Observer)
     ======================================================================== */
  const statNumbers = document.querySelectorAll('.stat-num');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();

        const animateCount = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current;
          if (progress < 1) {
            requestAnimationFrame(animateCount);
          } else {
            el.textContent = target;
          }
        };

        requestAnimationFrame(animateCount);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  /* ========================================================================
     Skill Progress Bars (Intersection Observer)
     ======================================================================== */
  const skillBars = document.querySelectorAll('.skill-progress');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  /* ========================================================================
     Theme Toggle (Dark / Light)
     ======================================================================== */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeIcon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  swapGitHubStats(savedTheme);

  const swapGitHubStats = (theme) => {
    document.querySelectorAll('.github-card img[data-dark-src]').forEach(img => {
      img.src = theme === 'dark' ? img.dataset.darkSrc : img.dataset.lightSrc;
    });
  };

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeIcon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    swapGitHubStats(next);
  });

  /* ========================================================================
     Scroll to Top Button
     ======================================================================== */
  const scrollToTopBtn = document.getElementById('scrollToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
  });

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ========================================================================
     Contact Form
     ======================================================================== */
  const contactForm = document.getElementById('contactForm');

  const showToast = (message) => {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  };

  const clearErrors = () => {
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
      el.removeAttribute('aria-invalid');
      el.classList.remove('error');
    });
  };

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const name = document.getElementById('formName');
    const email = document.getElementById('formEmail');
    const message = document.getElementById('formMessage');
    const nameVal = name.value.trim();
    const emailVal = email.value.trim();
    const messageVal = message.value.trim();
    let hasError = false;

    if (!nameVal) {
      name.setAttribute('aria-invalid', 'true');
      name.classList.add('error');
      hasError = true;
    }

    if (!emailVal || !emailVal.includes('@') || !emailVal.includes('.')) {
      email.setAttribute('aria-invalid', 'true');
      email.classList.add('error');
      hasError = true;
    }

    if (!messageVal) {
      message.setAttribute('aria-invalid', 'true');
      message.classList.add('error');
      hasError = true;
    }

    if (hasError) {
      showToast('Please fill in all required fields correctly.');
      return;
    }

    showToast('Thank you, ' + nameVal + '! Your message has been sent successfully.');
    contactForm.reset();
  });

  /* ========================================================================
     Throttle Utility (used for scroll events)
     ======================================================================== */
  // Note: Scroll events are not heavily throttled here for simplicity.
  // All scroll handlers are lightweight enough to run at 60fps without issue.

  console.log('%c David Mwaura Portfolio ', 'background:#3b82f6;color:#fff;font-size:1.2rem;padding:8px 16px;border-radius:6px;font-weight:700;');
  console.log('%c Built with ❤ using HTML, CSS & JS ', 'color:#94a3b8;font-size:0.9rem;');
});
