/* =============================================
   JEGATHEESH PORTFOLIO — script.js
   Handles: Loader, Typing Effect, Navbar,
            Mobile Menu, Scroll Reveal,
            Skill Bar Animations
   ============================================= */

// ============================================
// 1. LOADER
//    Hides the loading screen after content loads
// ============================================
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');

  // Wait a moment so the fill animation can complete (1.8s)
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 2000);
});

// Add 'loading' class to body immediately to prevent scroll
document.body.classList.add('loading');


// ============================================
// 2. TYPING EFFECT
//    Cycles through role titles in the hero
// ============================================
const typedEl = document.getElementById('typedText');

// The list of phrases to type out
const phrases = [
  'Student',
  'Future Tech Entrepreneur',
  'Arduino Builder',
  'Problem Solver',
  'Web Developer'
];

let phraseIndex = 0;   // Which phrase we're on
let charIndex    = 0;  // Which character within the phrase
let isDeleting   = false;
let typingSpeed  = 90; // Milliseconds per character

function type() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    // Remove one character
    typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50; // Faster when deleting
  } else {
    // Add one character
    typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 90;
  }

  // When finished typing the full phrase — pause, then start deleting
  if (!isDeleting && charIndex === currentPhrase.length) {
    typingSpeed = 1800; // Pause at end
    isDeleting = true;
  }

  // When fully deleted — move to next phrase
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 400; // Brief pause before next phrase
  }

  setTimeout(type, typingSpeed);
}

// Start typing after a short delay (let animations settle)
setTimeout(type, 2200);


// ============================================
// 3. STICKY NAVBAR
//    Adds 'scrolled' class when page is scrolled
// ============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ============================================
// 4. MOBILE MENU (HAMBURGER)
//    Toggles mobile nav overlay
// ============================================
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobLinks   = document.querySelectorAll('.mob-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  // Prevent page scroll while menu is open
  document.body.style.overflow =
    mobileMenu.classList.contains('open') ? 'hidden' : '';
});

// Close menu when a link is clicked
mobLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// ============================================
// 5. SMOOTH SCROLL
//    Intercepts all anchor clicks and scrolls
//    smoothly, accounting for navbar height
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();

    const navHeight = navbar.offsetHeight;
    const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});


// ============================================
// 6. SCROLL REVEAL
//    Adds 'reveal' class to elements and
//    triggers 'visible' when they enter viewport
// ============================================

// Which elements to animate in on scroll
const revealTargets = [
  '.skill-card',
  '.project-card',
  '.contact-card',
  '.about-layout',
  '.section-title',
  '.section-label',
  '.contact-subtitle'
];

// Add .reveal class to all targets
revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger cards within the same grid
    if (
      el.classList.contains('skill-card')   ||
      el.classList.contains('project-card') ||
      el.classList.contains('contact-card')
    ) {
      el.style.transitionDelay = `${i * 0.08}s`;
    }
  });
});

// Intersection Observer watches when elements scroll into view
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // Animate only once
      }
    });
  },
  {
    threshold: 0.12,  // Trigger when 12% of element is visible
    rootMargin: '0px 0px -40px 0px'
  }
);

// Observe all .reveal elements
document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});


// ============================================
// 7. SKILL BAR ANIMATION
//    Animates the skill percentage bars when
//    they scroll into view
// ============================================
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Find the fill bar inside this card
        const fill = entry.target.querySelector('.skill-fill');
        if (fill) {
          const targetWidth = fill.getAttribute('data-width');
          fill.style.width = targetWidth + '%';
        }
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll('.skill-card').forEach(card => {
  skillObserver.observe(card);
});


// ============================================
// 8. ACTIVE NAV LINK HIGHLIGHTING
//    Highlights the correct nav link based on
//    which section is currently in view
// ============================================
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Remove active style from all links
        navAnchors.forEach(a => a.style.color = '');
        // Add active style to matching link
        const activeLink = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );
        if (activeLink) activeLink.style.color = 'var(--accent)';
      }
    });
  },
  {
    rootMargin: '-40% 0px -55% 0px'
  }
);

sections.forEach(sec => activeObserver.observe(sec));


// ============================================
// 9. CURSOR GLOW EFFECT (Desktop only)
//    A soft glow that follows the mouse cursor
// ============================================

// Only on devices that support hover (non-touch)
if (window.matchMedia('(hover: hover)').matches) {

  // Create glow element
  const cursorGlow = document.createElement('div');
  cursorGlow.style.cssText = `
    position: fixed;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 229, 176, 0.04) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(cursorGlow);

  // Update position on mouse move
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top  = e.clientY + 'px';
  });
}


// ============================================
// END OF script.js
// ============================================
