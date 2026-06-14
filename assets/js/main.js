// Shared front-end interactions for BovineAura Cattle Farm
// Includes: dark mode toggle, mobile menu, hero slider, product filter, and gallery lightbox.

const rootElement = document.documentElement;
const themeToggleBtn = document.getElementById('themeToggle');
const mobileToggleBtn = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const themeIconSun = document.getElementById('themeIconSun');
const themeIconMoon = document.getElementById('themeIconMoon');

const setTheme = (mode) => {
  rootElement.classList.toggle('dark', mode === 'dark');
  localStorage.setItem('bovineAuraTheme', mode);
  if (themeIconSun && themeIconMoon) {
    themeIconSun.classList.toggle('hidden', mode !== 'light');
    themeIconMoon.classList.toggle('hidden', mode !== 'dark');
  }
};

const loadTheme = () => {
  const savedTheme = localStorage.getItem('bovineAuraTheme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    setTheme('dark');
  } else {
    setTheme('light');
  }
};

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isDark = rootElement.classList.contains('dark');
    setTheme(isDark ? 'light' : 'dark');
  });
}

if (mobileToggleBtn && mobileMenu) {
  mobileToggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Hero slider on homepage
const heroSlides = document.querySelectorAll('[data-hero-slide]');
let currentHeroIndex = 0;
const updateHeroSlides = (index) => {
  heroSlides.forEach((slide, idx) => {
    slide.classList.toggle('hidden', idx !== index);
    slide.classList.toggle('opacity-0', idx !== index);
    slide.classList.toggle('opacity-100', idx === index);
  });
};

if (heroSlides.length) {
  updateHeroSlides(currentHeroIndex);
  setInterval(() => {
    currentHeroIndex = (currentHeroIndex + 1) % heroSlides.length;
    updateHeroSlides(currentHeroIndex);
  }, 6000);
}

// Products filter
const filterButtons = document.querySelectorAll('[data-filter]');
const productCards = document.querySelectorAll('[data-category]');

if (filterButtons.length && productCards.length) {
  const setActiveFilter = (filterValue) => {
    filterButtons.forEach((button) => {
      button.classList.toggle('bg-amber-500', button.dataset.filter === filterValue);
      button.classList.toggle('text-white', button.dataset.filter === filterValue);
      button.classList.toggle('bg-white', button.dataset.filter !== filterValue);
      button.classList.toggle('text-slate-900', button.dataset.filter !== filterValue);
    });

    productCards.forEach((card) => {
      const category = card.dataset.category;
      const visible = filterValue === 'all' || category === filterValue;
      card.classList.toggle('hidden', !visible);
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => setActiveFilter(button.dataset.filter));
  });
}

// Gallery lightbox with title and description
const galleryTriggers = document.querySelectorAll('.gallery-trigger');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxClose = document.getElementById('lightboxClose');

if (galleryTriggers.length && lightbox && lightboxImage && lightboxClose) {
  galleryTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const img = trigger.querySelector('img');
      const imageSrc = img.src;
      const imageTitle = img.dataset.title || 'Gallery Image';
      const imageDesc = img.dataset.desc || '';
      
      lightboxImage.src = imageSrc;
      lightboxTitle.textContent = imageTitle;
      lightboxDesc.textContent = imageDesc;
      lightbox.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.add('hidden');
    lightboxImage.src = '';
    document.body.style.overflow = 'auto';
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
  
  // Close on Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.classList.contains('hidden')) {
      closeLightbox();
    }
  });
}

loadTheme();
