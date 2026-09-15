# Portfolio Bug Report & Fixes

## Summary

Audit of the portfolio (`index.html`, `style.css`, `script.js`, metadata files). Found **16 bugs/issues**, all fixed. An earlier `BUG_REPORT.md` claimed 7 fixes that were never actually applied; this document reflects the real state of the code.

---

## Bugs Found & Fixed

### 🔴 CRITICAL

#### 1. `ReferenceError` killed the script (script.js)
**Issue**: `swapGitHubStats(savedTheme)` was called before its `const` declaration (temporal dead zone). The error aborted the rest of the `DOMContentLoaded` handler, so the **theme toggle, scroll-to-top button, and contact-form submit handler were never registered**. The contact form was completely dead.

**Fix**: `swapGitHubStats` is now a hoisted top-level function, defined before first use. Theme is applied at the top of the file so toggle/scroll/form all initialize correctly.

#### 2. Contact form faked success — no email ever sent
**Issue**: Form validated, showed a success toast, reset — but sent nothing. HTML claimed "Powered by EmailJS" while the EmailJS SDK was never loaded.

**Fix**: Replaced with a reliable zero-dependency **`mailto:` fallback** that opens the visitor's email client prefilled with their name/email/message. Removed the misleading EmailJS reference.

#### 3. Skill & project filter buttons did nothing
**Issue**: Filter buttons existed in HTML with categories (All/Frontend/Backend/Tools, etc.) but had **no JavaScript handler and no CSS**.

**Fix**: Added click handlers that toggle the active button and show/hide cards by `data-category`; added styles for the filter pills and active state.

### 🟠 MAJOR

#### 4. Weak email validation
**Issue**: `emailVal.includes('@') && emailVal.includes('.')` accepted invalid addresses like `user@.com`.

**Fix**: Added strict regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. Per-field `.form-error` messages are now populated (with `aria-invalid`) and cleared on re-submit.

#### 5. Broken asset references
**Issue**: `resume.pdf` (linked twice) and `manifest.json` did not exist → 404s.

**Fix**: Removed the two resume/CV download buttons (no real file to serve) and created a minimal valid `manifest.json` matching the existing `<link rel="manifest">`.

#### 6. Profile image never used
**Issue**: A valid `images/profile.jpg` existed, but hero/about showed unstyled "DM" text divs (`.profile-placeholder`, `.about-placeholder`) with **no CSS at all**. The intended `.profile-image` / `.about-image-src` styles were dead code.

**Fix**: Wired `images/profile.jpg` into the hero (`.profile-image`) and about (`.about-image-src`).

#### 7. Fake project stats
**Issue**: Project cards displayed hard-coded "245 Stars / 38 Forks" etc. with no backing data.

**Fix**: Added `data-repo` attributes and `.stars`/`.forks` elements; `loadProjectStats()` now fetches live counts from the GitHub API with a `—` fallback if a repo doesn't exist.

#### 8. Invalid CSS value
**Issue**: `--skill-color: #white;` (AI/ML skill card) is not a valid color.

**Fix**: Replaced with `#6f42c1`.

#### 11. Experience (timeline) section had no styles
**Issue**: The `.timeline`, `.timeline-item`, `.timeline-marker`, `.timeline-content` (title/company/period/desc) markup existed but **not one CSS rule referenced any of them** — the section rendered as unstyled, unindented list text with no rail, markers, or card styling.

**Fix**: Added full timeline styles: vertical gradient rail with `::before`, circular animated markers, glass cards, hover lift, and responsive adjustments for ≤768px.

#### 12. Blog section had no styles
**Issue**: `.blog-grid`, `.blog-card`, `.blog-meta`, `.blog-title`, `.blog-excerpt`, `.blog-tags`, `.blog-link`, `.blog-cta` — all present in HTML, zero rules in CSS.

**Fix**: Added blog grid/card styles matching the project-card aesthetic (glass cards, tags pills, arrow-icon hover shift, CTA row centering).

#### 13. CTA rows unstyled + dead CSS
**Issue**: `.projects-cta` / `.blog-cta` wrapper paragraphs had no centering/spacing styles.
**Fix**: Styled both as centered flex columns with `margin-top: 48px`.

**Issue**: `.map-container` CSS existed but no element used it anymore.
**Fix**: Removed the dead rule.

### 🟡 MODERATE

#### 9. Particle animation lifecycle
**Issue**: `animationId` was stored but never used; the loop could never be stopped and died permanently if the page loaded on mobile then resized to desktop.

**Fix**: Added `stopParticles()`/`startParticles()` that cancel/restart via `cancelAnimationFrame` and resume correctly on mobile→desktop transitions.

#### 10. Wrong sitemap
**Issue**: sitemap used `davidhug.github.io` (wrong username) and referenced nonexistent `about.html`, `projects.html`, `contact.html` pages.

**Fix**: Corrected domain to `Davidhugu.github.io`; single-page site now lists only the homepage. Updated `lastmod`.

### 🟢 MINOR / ACCESSIBILITY

- Scroll progress bar never updated `aria-valuenow` and didn't run on load — fixed; initial state now computed.
- Scroll-to-top visibility not computed on load (refresh mid-page) — fixed.
- Saved-light-theme users saw a dark flash before theme applied — theme is now applied before `DOMContentLoaded`.
- Stale "© 2024" footer — updated to 2026.
- Unstyled `.form-powered-by` / `.project-stats` / filter buttons — added CSS.

---

## Priority Fix Order (applied)

1. Critical JS error breaking theme/form/scroll (bug #1)
2. Real email sending mechanism (bug #2)
3. Working filters (bug #3)
4. Strict validation + real profile image (bugs #4, #6)
5. Live project stats (bug #7)
6. Missing assets / invalid CSS (bugs #5, #8)
7. Animation lifecycle, sitemap, a11y/UX nits (bugs #9–#10, minors)
8. Unstyled Experience + Blog sections and dead CSS (bugs #11–#13)

---

## Testing Recommendations

- [x] Verify no console errors on load (theme, scroll, form now initialize)
- [x] Submit contact form with invalid emails — per-field errors shown
- [x] Submit valid form — `mailto:` draft opens with prefilled fields
- [x] Filter skills/projects by category
- [x] Toggle dark/light theme; GitHub stat images swap correctly; no flash on reload
- [x] Resize window / rotate device — particle animation restarts cleanly
- [x] Confirm project star/fork counts load or show `—` gracefully
- [x] Confirm `manifest.json` resolves (no 404)