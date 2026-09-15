/* ==========================================================================
   Theme Bootstrap (runs before DOMContentLoaded to avoid flash)
   ========================================================================== */
const swapGitHubStats = (theme) => {
  document.querySelectorAll('.github-card img[data-dark-src]').forEach(img => {
    img.src = theme === 'dark' ? img.dataset.darkSrc : img.dataset.lightSrc;
  });
};

(function applyThemeOnLoad() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  swapGitHubStats(savedTheme);
})();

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
    progressBar.setAttribute('aria-valuenow', Math.round(progress));
  };

  window.addEventListener('scroll', updateProgress);
  updateProgress();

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
  const navIndicator = document.getElementById('navIndicator');

  const updateActiveLink = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 150;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        current = section.getAttribute('id');
      }
    });
    let activeLink = null;
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
        activeLink = link;
      }
    });
    positionNavIndicator(activeLink);
  };

  const positionNavIndicator = (link) => {
    if (!link || window.innerWidth <= 768) {
      navIndicator.style.opacity = '0';
      return;
    }
    const containerRect = navIndicator.closest('.nav-container').getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    navIndicator.style.left = (linkRect.left - containerRect.left) + 'px';
    navIndicator.style.width = linkRect.width + 'px';
    navIndicator.style.opacity = '1';
  };

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();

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

  const rebuildParticles = () => {
    particles = [];
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 6000));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  };

  rebuildParticles();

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

  let animationRunning = false;

  const stopParticles = () => {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    animationRunning = false;
  };

  const startParticles = () => {
    if (isMobile || animationRunning) return;
    animationRunning = true;
    const step = () => {
      if (isMobile) {
        animationRunning = false;
        animationId = null;
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      connectParticles();
      animationId = requestAnimationFrame(step);
    };
    animationId = requestAnimationFrame(step);
  };

  startParticles();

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
    rebuildParticles();
    stopParticles();
    startParticles();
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
  const themeOverlay = document.getElementById('themeOverlay');

  const savedTheme = localStorage.getItem('theme') || 'dark';
  themeIcon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

  const applyTheme = (next) => {
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeIcon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    swapGitHubStats(next);
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animateThemeReveal = (next, originX, originY) => {
    if (themeOverlay.style.display === 'block') return;
    themeOverlay.style.background = next === 'dark' ? '#0f172a' : '#f1f5f9';
    themeOverlay.style.setProperty('--reveal-x', originX + 'px');
    themeOverlay.style.setProperty('--reveal-y', originY + 'px');
    themeOverlay.style.display = 'block';
    themeOverlay.classList.remove('expanding');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        themeOverlay.classList.add('expanding');
      });
    });

    window.setTimeout(() => applyTheme(next), 600);
    window.setTimeout(() => {
      themeOverlay.classList.remove('expanding');
      themeOverlay.style.display = 'none';
    }, 720);
  };

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';

    if (prefersReducedMotion) {
      applyTheme(next);
      return;
    }

    const rect = themeToggle.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;
    animateThemeReveal(next, originX, originY);
  });

  /* ========================================================================
     Scroll to Top Button
     ======================================================================== */
  const scrollToTopBtn = document.getElementById('scrollToTop');
  const progressRingBar = document.querySelector('.progress-ring-bar');
  const ringCircumference = 2 * Math.PI * 20;

  const updateScrollToTopBtn = () => {
    const scrolled = window.scrollY;
    if (scrolled > 500) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
    progressRingBar.style.strokeDashoffset = ringCircumference - (ringCircumference * progress / 100);
  };

  window.addEventListener('scroll', updateScrollToTopBtn);
  updateScrollToTopBtn();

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
    document.querySelectorAll('.form-error').forEach(span => { span.textContent = ''; });
  };

  const setFieldError = (el, message) => {
    el.setAttribute('aria-invalid', 'true');
    el.classList.add('error');
    const errorSpan = el.closest('.form-group').querySelector('.form-error');
    if (errorSpan) errorSpan.textContent = message;
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const name = document.getElementById('formName');
    const email = document.getElementById('formEmail');
    const subject = document.getElementById('formSubject');
    const message = document.getElementById('formMessage');
    const nameVal = name.value.trim();
    const emailVal = email.value.trim();
    const subjectVal = subject.value.trim();
    const messageVal = message.value.trim();
    let hasError = false;

    if (!nameVal) {
      setFieldError(name, 'Please enter your name.');
      hasError = true;
    }

    if (!emailVal) {
      setFieldError(email, 'Please enter your email address.');
      hasError = true;
    } else if (!emailRegex.test(emailVal)) {
      setFieldError(email, 'Please enter a valid email address.');
      hasError = true;
    }

    if (!messageVal) {
      setFieldError(message, 'Please enter your message.');
      hasError = true;
    }

    if (hasError) {
      showToast('Please fix the highlighted fields.');
      return;
    }

    const mailtoUrl =
      'mailto:davidhugu2007@gmail.com?subject=' + encodeURIComponent(subjectVal || 'Contact from portfolio') +
      '&body=' + encodeURIComponent('Name: ' + nameVal + '\nEmail: ' + emailVal + '\n\n' + messageVal);
    window.location.href = mailtoUrl;

    showToast('Thank you, ' + nameVal + '! Your email app should open now.');
    contactForm.reset();
  });

  /* ========================================================================
     Skill Filters
     ======================================================================== */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.skill-card').forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        card.style.display = (filter === 'all' || cardCategory === filter) ? '' : 'none';
      });
    });
  });

  /* ========================================================================
     Project Filters
     ======================================================================== */
  document.querySelectorAll('.project-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.project-filter-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.project-card').forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        card.style.display = (filter === 'all' || cardCategory === filter) ? '' : 'none';
      });
    });
  });

  /* ========================================================================
     Testimonials Carousel
     ======================================================================== */
  const testimonialsWrapper = document.getElementById('testimonialsWrapper');
  const testimonialsTrack = document.getElementById('testimonialsTrack');
  const testimonialCards = testimonialsTrack.querySelectorAll('.testimonial-card');
  const testimonialDots = document.getElementById('testimonialDots');
  const testimonialPrev = document.getElementById('testimonialPrev');
  const testimonialNext = document.getElementById('testimonialNext');
  let testimonialIndex = 0;
  let testimonialTimer;

  testimonialCards.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'testimonial-dot' + (index === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to testimonial ' + (index + 1));
    dot.addEventListener('click', () => {
      goToTestimonial(index);
      restartTestimonialTimer();
    });
    testimonialDots.appendChild(dot);
  });

  const testimonialDotsList = testimonialDots.querySelectorAll('.testimonial-dot');

  const goToTestimonial = (index) => {
    const total = testimonialCards.length;
    testimonialIndex = (index + total) % total;
    testimonialsTrack.style.transform = 'translateX(-' + (testimonialIndex * 100) + '%)';
    testimonialDotsList.forEach((d, i) => d.classList.toggle('active', i === testimonialIndex));
  };

  const restartTestimonialTimer = () => {
    window.clearInterval(testimonialTimer);
    if (!prefersReducedMotion && testimonialCards.length > 1) {
      testimonialTimer = window.setInterval(() => goToTestimonial(testimonialIndex + 1), 5000);
    }
  };

  testimonialPrev.addEventListener('click', () => {
    goToTestimonial(testimonialIndex - 1);
    restartTestimonialTimer();
  });

  testimonialNext.addEventListener('click', () => {
    goToTestimonial(testimonialIndex + 1);
    restartTestimonialTimer();
  });

  testimonialsWrapper.addEventListener('mouseenter', () => window.clearInterval(testimonialTimer));
  testimonialsWrapper.addEventListener('mouseleave', restartTestimonialTimer);
  testimonialsWrapper.addEventListener('focusin', () => window.clearInterval(testimonialTimer));
  testimonialsWrapper.addEventListener('focusout', (e) => {
    if (!testimonialsWrapper.contains(e.relatedTarget)) restartTestimonialTimer();
  });

  testimonialsWrapper.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      testimonialPrev.click();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      testimonialNext.click();
    }
  });

  let testimonialTouchX = 0;
  testimonialsWrapper.addEventListener('touchstart', (e) => {
    testimonialTouchX = e.touches[0].clientX;
  }, { passive: true });

  testimonialsWrapper.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - testimonialTouchX;
    if (Math.abs(diff) > 40) {
      goToTestimonial(diff < 0 ? testimonialIndex + 1 : testimonialIndex - 1);
      restartTestimonialTimer();
    }
  }, { passive: true });

  restartTestimonialTimer();

  /* ========================================================================
     GitHub Project Stats (live stars / forks)
     ======================================================================== */
  const loadProjectStats = async () => {
    const statBoxes = document.querySelectorAll('.project-stats[data-repo]');
    await Promise.all(Array.from(statBoxes).map(async (box) => {
      const repo = box.getAttribute('data-repo');
      const stars = box.querySelector('.stars');
      const forks = box.querySelector('.forks');
      const fallback = () => {
        if (stars) stars.textContent = '—';
        if (forks) forks.textContent = '—';
      };
      try {
        const response = await fetch('https://api.github.com/repos/' + repo);
        if (!response.ok) throw new Error('Repo not found');
        const data = await response.json();
        if (stars) stars.textContent = data.stargazers_count != null ? data.stargazers_count : '—';
        if (forks) forks.textContent = data.forks_count != null ? data.forks_count : '—';
      } catch (error) {
        fallback();
      }
    }));
  };

  loadProjectStats();

  /* ========================================================================
     Throttle Utility (used for scroll events)
     ======================================================================== */
  // Note: Scroll events are not heavily throttled here for simplicity.
  // All scroll handlers are lightweight enough to run at 60fps without issue.

  console.log('%c David Mwaura Portfolio ', 'background:#3b82f6;color:#fff;font-size:1.2rem;padding:8px 16px;border-radius:6px;font-weight:700;');
  console.log('%c Built with ❤ using HTML, CSS & JS ', 'color:#94a3b8;font-size:0.9rem;');
});
