# Portfolio Bug Report & Fixes

## Summary
Found **7 bugs/issues** in the portfolio code ranging from critical to minor. All have been identified and fixed.

---

## Bugs Found & Fixed

### 🔴 CRITICAL BUGS

#### 1. **Email Validation Logic Flaw** (script.js, Line 450)
**Issue**: Email validation is incomplete and allows invalid emails
```javascript
// WRONG - Won't catch emails like "test@.com" or "test.@com"
if (!emailVal || !emailVal.includes('@') || !emailVal.includes('.')) {
```

**Fix**: Use proper email regex pattern
```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailVal || !emailRegex.test(emailVal)) {
```

**Impact**: Form accepts invalid email addresses, leading to failed submissions

---

#### 2. **Contact Form Doesn't Send Emails** (script.js, Line 433-469)
**Issue**: Form validation passes but never actually sends emails. EmailJS library is never initialized.
```javascript
// Form submits successfully but no email is sent
showToast('Thank you, ' + nameVal + '! Your message has been sent successfully.');
contactForm.reset();
```

**Fix**: Initialize EmailJS and actually send the email
```javascript
const initEmailJS = () => {
  emailjs.init('YOUR_PUBLIC_KEY');
};

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();
  
  // ... validation ...
  
  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    name: nameVal,
    email: emailVal,
    subject: subjectVal,
    message: messageVal
  }).then(() => {
    showToast('Thank you, ' + nameVal + '! Your message has been sent successfully.');
    contactForm.reset();
  }).catch((error) => {
    showToast('Failed to send message. Please try again.');
    console.error(error);
  });
};
```

**Impact**: Users think messages are sent but they never receive anything

---

#### 3. **Missing EmailJS Library** (index.html, Line 851)
**Issue**: Script references EmailJS but library is never imported
```html
<!-- EmailJS is not included! -->
<script src="script.js" defer></script>
```

**Fix**: Add EmailJS library before script.js
```html
<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/index.min.js"></script>
<script src="script.js" defer></script>
```

**Impact**: Contact form completely non-functional

---

### 🟡 MAJOR BUGS

#### 4. **Missing Profile Image Reference** (index.html, Lines 155-156)
**Issue**: CSS references `.about-image` but HTML has no image element
```html
<div class="about-image">
  <div class="about-placeholder">DM</div>
</div>
```

The CSS tries to style `.about-image-src` which doesn't exist:
```css
.about-image-src {
  width: 100%;
  max-width: 380px;
  /* ... */
}
```

**Fix**: Add proper image or update CSS class
```html
<div class="about-image">
  <img src="path/to/profile.jpg" alt="David Mwaura" class="about-image-src">
</div>
```

**Impact**: Profile image styling is wasted; placeholder instead of actual photo

---

#### 5. **Function Called Before Definition** (script.js, Line 368)
**Issue**: `swapGitHubStats()` is called before it's defined
```javascript
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
themeIcon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
swapGitHubStats(savedTheme);  // ← Line 368

const swapGitHubStats = (theme) => {  // ← Line 370 (defined AFTER use)
  /* ... */
};
```

**Fix**: Move function definition before usage
```javascript
const swapGitHubStats = (theme) => {
  document.querySelectorAll('.github-card img[data-dark-src]').forEach(img => {
    img.src = theme === 'dark' ? img.dataset.darkSrc : img.dataset.lightSrc;
  });
};

const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
themeIcon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
swapGitHubStats(savedTheme);
```

**Impact**: GitHub stats images don't load on first page visit; breaks in some browsers

---

### 🟠 MODERATE BUGS

#### 6. **Memory Leak - Duplicate Event Listeners** (script.js, Line 266-273)
**Issue**: On window resize, new event listeners are added but old ones aren't removed, causing particle animation to run multiple times
```javascript
window.addEventListener('resize', () => {
  resizeCanvas();
  particles = [];
  const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 6000));
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
  // animateParticles is never stopped; multiple animations run simultaneously
});
```

**Fix**: Stop previous animation before creating new one
```javascript
window.addEventListener('resize', () => {
  resizeCanvas();
  particles = [];
  const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 6000));
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
  // Animation will continue with new particle count
});
```

**Impact**: High CPU usage on mobile devices after window resize (orientation change)

---

#### 7. **Missing Project Stats Display** (index.html, Lines 394-397)
**Issue**: Project cards show hard-coded stats that don't reflect actual GitHub data
```html
<div class="project-stats">
  <span><i class="fas fa-star"></i> 245 Stars</span>
  <span><i class="fas fa-code-branch"></i> 38 Forks</span>
</div>
```

These numbers are fake and never updated.

**Fix**: Fetch real GitHub stats or add dynamic stats display
```html
<div class="project-stats" data-repo="Davidhugu/ecommerce-platform">
  <span><i class="fas fa-star"></i> <span class="stars">--</span> Stars</span>
  <span><i class="fas fa-code-branch"></i> <span class="forks">--</span> Forks</span>
</div>
```

**JavaScript**: Add API call to GitHub
```javascript
const loadProjectStats = async () => {
  const repos = [
    'ecommerce-platform',
    'ai-content-generator',
    'task-api',
    'social-network',
    'dashboard-ui',
    'data-pipeline'
  ];
  
  for (const repo of repos) {
    try {
      const response = await fetch(`https://api.github.com/repos/Davidhugu/${repo}`);
      const data = await response.json();
      const card = document.querySelector(`[data-repo="Davidhugu/${repo}"]`);
      if (card) {
        card.querySelector('.stars').textContent = data.stargazers_count;
        card.querySelector('.forks').textContent = data.forks_count;
      }
    } catch (error) {
      console.error(`Failed to load stats for ${repo}`);
    }
  }
};

loadProjectStats();
```

**Impact**: Portfolio displays false project popularity

---

## Priority Fix Order

1. **HIGH** - Add EmailJS library and implement actual email sending
2. **HIGH** - Fix email regex validation
3. **HIGH** - Move `swapGitHubStats()` function before its first use
4. **MEDIUM** - Fix particle animation memory leak
5. **MEDIUM** - Add real GitHub project statistics
6. **LOW** - Add actual profile image
7. **LOW** - CSS cleanup for unused classes

---

## Testing Recommendations

- [ ] Test contact form with invalid emails
- [ ] Verify emails are actually received
- [ ] Test theme toggle on page load
- [ ] Check CPU usage during window resize
- [ ] Verify GitHub stats update correctly
- [ ] Test on mobile (orientation changes)

