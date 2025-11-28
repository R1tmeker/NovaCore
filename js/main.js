/**
 * Main JavaScript for NovaCore Corporate Site
 */

// Partials loading configuration
const partialTargets = [
  { selector: '[data-partial="header"]', url: 'partials/header.html' },
  { selector: '[data-partial="footer"]', url: 'partials/footer.html' }
];

const initCallbacks = [];

/**
 * Load a partial HTML file into a target element
 */
function loadPartial(target, url) {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load partial: ${url}`);
      }
      return response.text();
    })
    .then((markup) => {
      target.innerHTML = markup;
      if (url.includes('header.html')) {
        initHeader();
      }
    });
}

/**
 * Load all partials
 */
function loadPartials() {
  const tasks = partialTargets.map(({ selector, url }) => {
    const node = document.querySelector(selector);
    if (!node) {
      return Promise.resolve();
    }
    return loadPartial(node, url);
  });
  return Promise.all(tasks);
}

/**
 * Register callback to run after partials are loaded
 */
function onPartialsReady(callback) {
  initCallbacks.push(callback);
}

/**
 * Run all registered initializers
 */
function runInitializers() {
  initCallbacks.forEach((callback) => {
    try {
      callback();
    } catch (error) {
      console.error('Initializer failed', error);
    }
  });
  
  // Initialize reveal animations
  initRevealAnimations();
}

/**
 * Initialize header interactions
 */
function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  
  const toggle = header.querySelector('.site-header__toggle');
  const nav = header.querySelector('#site-navigation');
  const overlay = header.querySelector('[data-header-overlay]');
  const cta = header.querySelector('.site-header__cta');

  const open = () => {
    toggle?.setAttribute('aria-expanded', 'true');
    header.classList.add('is-open');
    if (overlay) overlay.hidden = false;
    document.body.classList.add('no-scroll');
  };
  
  const close = () => {
    toggle?.setAttribute('aria-expanded', 'false');
    header.classList.remove('is-open');
    if (overlay) overlay.hidden = true;
    document.body.classList.remove('no-scroll');
  };

  toggle?.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    expanded ? close() : open();
  });
  
  overlay?.addEventListener('click', close);
  
  nav?.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLElement && target.closest('a')) {
      close();
    }
  });

  // Highlight current nav item
  const path = location.pathname.split('/').pop() || 'index.html';
  header.querySelectorAll('.site-header__link').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href) return;
    if ((path === '' && href.endsWith('index.html')) || href.endsWith(path)) {
      a.classList.add('is-active');
    }
  });

  // Keyboard escape to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/**
 * Initialize reveal animations using IntersectionObserver
 */
function initRevealAnimations() {
  const elements = document.querySelectorAll('[data-animate="reveal"]');
  
  if (!elements.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  });
  
  elements.forEach((el) => observer.observe(el));
}

/**
 * Smooth scroll to anchor links
 */
function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    
    const target = document.querySelector(targetId);
    if (!target) return;
    
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  loadPartials().then(runInitializers);
  initSmoothScroll();
});

// Expose registration helpers for page-specific scripts
window.CorporateSite = {
  onReady: onPartialsReady
};
