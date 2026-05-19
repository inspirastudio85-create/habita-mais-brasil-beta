const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initLogoFallbacks() {
  document.querySelectorAll('img[data-fallback]').forEach(img => {
    img.addEventListener('error', () => {
      const fallback = document.getElementById(img.dataset.fallback);
      img.hidden = true;
      if (fallback) fallback.hidden = false;
    });
  });
}

function initHeader() {
  const header = document.getElementById('header');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  hamburger?.addEventListener('click', () => {
    const open = hamburger.classList.toggle('active');
    mobileMenu?.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      mobileMenu.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
    });
  });
}

function initAnimationDirections() {
  const sequence = ['left', 'right', 'scale'];
  document.querySelectorAll('.reveal').forEach((el, index) => {
    if (!el.dataset.anim) el.dataset.anim = sequence[index % sequence.length];
  });
}

function initReveals() {
  const revealEls = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

function initHeroParallax() {
  if (prefersReducedMotion) return;

  const hero = document.querySelector('.hero-simple');
  const card = document.querySelector('.hero-card');
  const content = document.querySelector('.hero-content');
  if (!hero || !card || !content) return;

  hero.addEventListener('mousemove', event => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.setProperty('--mx', `${x * 10}px`);
    card.style.setProperty('--my', `${y * 10}px`);
    card.style.transform = `translate3d(${x * 10}px, ${y * 10}px, 0)`;
    content.style.transform = `translate3d(${x * -5}px, ${y * -5}px, 0)`;
  });

  hero.addEventListener('mouseleave', () => {
    card.style.transform = '';
    content.style.transform = '';
  });
}

function showToast(message) {
  const toast = document.getElementById('search-toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toast.hideTimer);
  toast.hideTimer = window.setTimeout(() => toast.classList.remove('visible'), 3200);
}

function scrollToOpportunities(message = 'Busca demonstrativa. Área de oportunidades exibida abaixo.') {
  document.getElementById('opportunities-section')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  showToast(message);
}

function initCategoryFilter() {
  const categoryButtons = document.querySelectorAll('.category-card');
  const cards = document.querySelectorAll('.opp-card');

  categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
      if (button.dataset.comingSoon === 'true') {
        showToast('Essa categoria ainda está em breve. Mostrando oportunidades disponíveis.');
        return;
      }

      categoryButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const selected = button.dataset.category;
      cards.forEach(card => {
        const categories = card.dataset.cardCategory || '';
        const shouldShow = !selected || categories.includes(selected);
        card.style.display = shouldShow ? '' : 'none';
      });
    });
  });
}

function initSearchForms() {
  const mainForm = document.getElementById('search-form');
  const miniForm = document.getElementById('hero-mini-search');

  mainForm?.addEventListener('submit', event => {
    event.preventDefault();
    scrollToOpportunities();
  });

  miniForm?.addEventListener('submit', event => {
    event.preventDefault();
    scrollToOpportunities('Busca inteligente demonstrativa. Oportunidades exibidas abaixo.');
  });
}

function initMagneticButtons() {
  if (prefersReducedMotion) return;

  document.querySelectorAll('.magnetic-link').forEach(el => {
    el.addEventListener('mousemove', event => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.08}px, ${y * 0.14}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

function init() {
  initLogoFallbacks();
  initHeader();
  initAnimationDirections();
  initReveals();
  initHeroParallax();
  initCategoryFilter();
  initSearchForms();
  initMagneticButtons();
}

document.addEventListener('DOMContentLoaded', init);
