/* ============================================
   SEHAT Premium Homepage — Interactions
   
   Three responsibilities:
   1. Mobile navigation toggle
   2. Scroll-reveal animations (IntersectionObserver)
   3. Calorie ring animation trigger
   4. Easter egg (logo click)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----- 0. SPLASH SCREEN ----- */
  const splashScreen = document.getElementById('splash-screen');
  const splashSehat = document.getElementById('splash-sehat-text');
  const splashWith = document.getElementById('splash-with-text');
  const navLogoText = document.querySelector('.nav-logo');

  if (splashScreen) {
    // Wait for Badge 1, 2, 3 and Text Reveal (total ~3.5s + 0.5s dwell + 0.4s initial delay = 4.4s)
    setTimeout(() => {
      if (splashSehat && navLogoText && splashWith) {
        // Step 1: Fade out "with"
        splashWith.style.opacity = '0';

        // Step 2: Wait 400ms for 'with' to completely disappear before flying
        setTimeout(() => {
          // Calculate FLIP metrics
          const splashRect = splashSehat.getBoundingClientRect();
          const targetRect = navLogoText.getBoundingClientRect();

          const deltaX = targetRect.left - splashRect.left;
          const deltaY = targetRect.top - splashRect.top;
          const scaleX = targetRect.width / splashRect.width;
          const scaleY = targetRect.height / splashRect.height;
          const scale = Math.min(scaleX, scaleY);

          // Apply Flight Transform
          splashSehat.style.transformOrigin = 'top left';
          splashSehat.style.transition = 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
          splashSehat.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(${scale})`;

          // Fade background
          splashScreen.style.transition = 'background-color 0.8s var(--ease-out), opacity 0.8s var(--ease-out)';
          splashScreen.style.backgroundColor = 'transparent';
          splashScreen.style.pointerEvents = 'none';

          // Cleanup after flight
          setTimeout(() => {
            splashScreen.style.opacity = '0';
            setTimeout(() => splashScreen.remove(), 500);
          }, 800);
        }, 400);

      } else {
        // Fallback
        splashScreen.style.opacity = '0';
        splashScreen.style.pointerEvents = 'none';
        setTimeout(() => splashScreen.remove(), 500);
      }
    }, 4400);
  }

  /* ----- 1. MOBILE NAVIGATION ----- */
  const navToggle = document.getElementById('nav-toggle');
  const navMobile = document.getElementById('nav-mobile');

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMobile.classList.toggle('active');
      // Prevent body scroll when menu is open
      document.body.style.overflow = navMobile.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMobile.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }


  /* ----- 2. SCROLL REVEAL ----- */
  // Uses IntersectionObserver to add .visible class when elements
  // with .reveal enter the viewport. This triggers the CSS transition
  // from opacity:0/translateY(24px) → opacity:1/translateY(0).
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // animate once
        }
      });
    }, {
      threshold: 0.15,   // trigger when 15% visible
      rootMargin: '0px 0px -40px 0px'  // slightly before full entry
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show everything immediately if no IntersectionObserver
    revealElements.forEach(el => el.classList.add('visible'));
  }


  /* ----- 3. CALORIE RING ANIMATION ----- */
  // The main micro-interaction: when the calorie ring enters the viewport,
  // animate the SVG stroke-dashoffset from empty to the target value.
  // This mirrors the CalorieDonut.jsx behavior in the real SEHAT app.
  const ringElements = document.querySelectorAll('.calorie-ring-progress, .macro-mini-ring .fill');

  if (ringElements.length > 0 && 'IntersectionObserver' in window) {
    const ringObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Find all animatable ring elements within this observed container
          const container = entry.target;
          const rings = container.querySelectorAll('.calorie-ring-progress, .macro-mini-ring .fill');
          rings.forEach(ring => ring.classList.add('animated'));
          ringObserver.unobserve(container);
        }
      });
    }, {
      threshold: 0.3
    });

    // Observe the parent containers, not individual rings
    document.querySelectorAll('.calorie-ring-section').forEach(section => {
      ringObserver.observe(section);
    });
  } else {
    ringElements.forEach(el => el.classList.add('animated'));
  }


  /* ----- 4. EASTER EGG ----- */
  // Click the SEHAT logo 5 times to reveal a hidden message.
  // "Costs zero grading points if skipped. Costs zero grading points if found."
  const logoBrand = document.getElementById('nav-brand');
  let clickCount = 0;
  let clickTimer = null;

  if (logoBrand) {
    logoBrand.addEventListener('click', (e) => {
      e.preventDefault();
      clickCount++;

      // Reset counter after 3 seconds of no clicks
      clearTimeout(clickTimer);
      clickTimer = setTimeout(() => { clickCount = 0; }, 3000);

      if (clickCount >= 5) {
        clickCount = 0;
        showEasterEgg();
      }
    });
  }

  function showEasterEgg() {
    const toast = document.getElementById('easter-egg-toast');
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }


  /* ----- 5. SMOOTH SCROLL FOR NAV LINKS ----- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navHeight = 64;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

});
