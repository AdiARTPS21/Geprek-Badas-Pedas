/* ================================================
   GEPREKBADAS — script.js
   Handles: Cursor, Navbar, Embers, Scroll Reveal,
            Hamburger Menu, Back to Top
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {


  // ============================================
  // 2. FLOATING EMBERS
  // ============================================
  const embersContainer = document.getElementById('embers');
  const EMBER_COUNT = 20;

  function createEmber() {
    const ember = document.createElement('div');
    ember.classList.add('ember');

    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 8 + 6;
    const delay = Math.random() * 5;

    ember.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}vw;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
    `;

    // Random color between red and gold
    const colors = ['#FF2B2B', '#FF6B00', '#FFB800', '#FFE03A'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    ember.style.background = randomColor;
    ember.style.boxShadow = `0 0 6px ${randomColor}, 0 0 12px ${randomColor}`;

    return ember;
  }

  if (embersContainer) {
    for (let i = 0; i < EMBER_COUNT; i++) {
      embersContainer.appendChild(createEmber());
    }
  }

  // ============================================
  // 3. NAVBAR SCROLL EFFECT
  // ============================================
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ============================================
  // 4. HAMBURGER MENU
  // ============================================
  const hamburger = document.getElementById('hamburger');
  const navMobile = document.getElementById('navMobile');
  let menuOpen = false;

  if (hamburger && navMobile) {
    hamburger.addEventListener('click', () => {
      menuOpen = !menuOpen;
      navMobile.classList.toggle('open', menuOpen);

      // Animate hamburger bars
      const bars = hamburger.querySelectorAll('span');
      if (menuOpen) {
        bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        bars[0].style.transform = '';
        bars[1].style.opacity = '';
        bars[2].style.transform = '';
      }
    });

    // Close menu when clicking a link
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuOpen = false;
        navMobile.classList.remove('open');
        const bars = hamburger.querySelectorAll('span');
        bars[0].style.transform = '';
        bars[1].style.opacity = '';
        bars[2].style.transform = '';
      });
    });
  }

  // ============================================
  // 5. SCROLL REVEAL (Intersection Observer)
  // ============================================
  const revealElements = document.querySelectorAll(
    '.menu-card, .level-card, .keung-card, .testi-card, .info-item, .section-title, .section-sub, .section-label, .lokasi-map'
  );

  // Add reveal class to all target elements
  revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger delay for grid items
    const delay = (i % 4) * 80;
    el.style.transitionDelay = delay + 'ms';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // fire once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  // ============================================
  // 6. BACK TO TOP BUTTON
  // ============================================
  const backTop = document.getElementById('backTop');

  function handleBackTop() {
    if (!backTop) return;
    if (window.scrollY > 400) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackTop, { passive: true });
  handleBackTop();

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // 7. SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============================================
  // 8. HEAT LEVEL CARDS — hover fire effect
  // ============================================
  const levelCards = document.querySelectorAll('.level-card.extreme, .level-card.hot');

  levelCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 16px 60px rgba(255, 43, 43, 0.3)';
      card.style.borderColor = 'rgba(255, 43, 43, 0.4)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
      card.style.borderColor = '';
    });
  });

  // ============================================
  // 9. PARALLAX HERO BG TEXT (subtle)
  // ============================================
  const heroBgText = document.querySelector('.hero-bg-text');

  window.addEventListener('scroll', () => {
    if (!heroBgText) return;
    const scrolled = window.scrollY;
    heroBgText.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.3}px))`;
  }, { passive: true });

  // ============================================
  // 10. ACTIVE NAV LINK ON SCROLL
  // ============================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links li a:not(.btn-nav)');

  function setActiveNavLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--fire-orange)';
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNavLink, { passive: true });
  setActiveNavLink();

  // ============================================
  // 11. PAGE LOAD COMPLETE — show everything
  // ============================================
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';

  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });

  // Fallback in case load event already fired
  if (document.readyState === 'complete') {
    document.body.style.opacity = '1';
  }

  console.log('%c🔥 GEPREKBADAS — Siap Membakar Lidahmu!', 'color: #FF6B00; font-size: 18px; font-weight: bold; font-family: monospace;');

}); // END DOMContentLoaded
