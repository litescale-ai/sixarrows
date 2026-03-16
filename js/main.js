/* ================================================
   SIX ARROWS — Main JavaScript
   ================================================ */

// --- Nav scroll effect ---
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// --- Mobile menu ---
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileClose = document.querySelector('.mobile-menu-close');
const mobileLinks = document.querySelectorAll('.mobile-menu .nav-link');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}

if (mobileClose) {
  mobileClose.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
}

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// --- Scroll reveal animations ---
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-scale');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// --- Journal filter ---
const filterPills = document.querySelectorAll('.filter-pill');
const journalCards = document.querySelectorAll('.journal-card');

filterPills.forEach(pill => {
  pill.addEventListener('click', () => {
    filterPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');

    const tag = pill.dataset.tag;

    journalCards.forEach(card => {
      if (tag === 'all' || card.dataset.tag === tag) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// --- Active nav link based on current page ---
const currentPath = window.location.pathname;
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPath ||
      (currentPath.endsWith('/') && href === '/index.html') ||
      currentPath.endsWith(href)) {
    link.classList.add('active');
  }
});

// --- Contact form handling ---
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.btn');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.style.opacity = '0.7';

    // Simulate send (replace with actual form service)
    setTimeout(() => {
      btn.textContent = 'Sent!';
      btn.style.opacity = '1';
      btn.style.background = 'var(--accent-sage)';
      contactForm.reset();

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
      }, 2000);
    }, 1000);
  });
}

// --- Icon cluster hover (framework page) ---
const clusterIcons = document.querySelectorAll('.icon-cluster .cluster-icon');
const clusterLabels = document.querySelectorAll('.icon-cluster .cluster-label');

clusterIcons.forEach((icon, i) => {
  icon.addEventListener('mouseenter', () => {
    clusterIcons.forEach((ic, j) => {
      if (j !== i) ic.style.opacity = '0.4';
    });
    icon.style.transform = 'scale(1.15)';
    if (clusterLabels[i]) clusterLabels[i].style.opacity = '1';
  });

  icon.addEventListener('mouseleave', () => {
    clusterIcons.forEach(ic => {
      ic.style.opacity = '1';
      ic.style.transform = 'scale(1)';
    });
    clusterLabels.forEach(l => l.style.opacity = '0');
  });
});
