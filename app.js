/* ==========================================================================
   ARTISTIC SENTIMENT — THE SOUL CRAFTERS
   Shared Data, Gallery Renderer, Lightbox & Motion Controllers
   ========================================================================== */

// Complete catalog of all 25 drawings in assets/gallery/
// Titled pieces keep their file-name titles; untitled pieces stay cleanly unlabeled.
// Prices (INR ₹) and packageKey are used ONLY on order.html — gallery.html stays completely price-free.
const GALLERY_ITEMS = [
  { src: 'assets/gallery/Radha ji.jpeg', title: 'Radha Ji', price: 699, pkg: 'graphite' },
  { src: 'assets/gallery/Bal Ganesha.jpg', title: 'Bal Ganesha', price: 899, pkg: 'colour' },
  { src: 'assets/gallery/Radha Krishna.jpg', title: 'Radha Krishna', price: 999, pkg: 'colour' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.37.12 PM.jpeg', title: '', price: 649, pkg: 'graphite' },
  { src: 'assets/gallery/Chatrapati Shivaji.jpeg', title: 'Chatrapati Shivaji', price: 649, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.17 PM (1).jpeg', title: '', price: 699, pkg: 'graphite' },
  { src: 'assets/gallery/warli art.jpg', title: 'Warli Art', price: 799, pkg: 'colour' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.17 PM.jpeg', title: '', price: 899, pkg: 'colour' },
  { src: 'assets/gallery/Panchmukhi Hanuman.jpeg', title: 'Panchmukhi Hanuman', price: 699, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.19 PM.jpeg', title: '', price: 649, pkg: 'graphite' },
  { src: 'assets/gallery/Shiv.jpeg', title: 'Shiv', price: 599, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.20 PM.jpeg', title: '', price: 499, pkg: 'graphite' },
  { src: 'assets/gallery/Shaheed Bhagat SIngh.jpeg', title: 'Shaheed Bhagat Singh', price: 549, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.32.43 PM.jpeg', title: '', price: 749, pkg: 'colour' },
  { src: 'assets/gallery/NoTitle.jpeg', title: '', price: 399, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.19 PM (1).jpeg', title: '', price: 499, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.19 PM (2).jpeg', title: '', price: 499, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.18 PM (1).jpeg', title: '', price: 499, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.18 PM (2).jpeg', title: '', price: 499, pkg: 'graphite' },
  // 6 Newly Added Drawings
  { src: 'assets/gallery/WhatsApp Image 2026-12-25 at 2.00.06 PM.jpeg', title: '', price: 549, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-25 at 2.00.07 PM.jpeg', title: '', price: 549, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-25 at 2.00.07 PM (1).jpeg', title: '', price: 599, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-25 at 2.00.07 PM (2).jpeg', title: '', price: 499, pkg: 'graphite' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-25 at 2.00.08 PM.jpeg', title: '', price: 649, pkg: 'colour' },
  { src: 'assets/gallery/WhatsApp Image 2026-12-25 at 2.00.08 PM (1).jpeg', title: '', price: 549, pkg: 'graphite' },
];

const ZOOM_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
  </svg>
`;

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileDrawer();
  initScrollReveal();
  initGalleryPage();
  initLightbox();
});

/* ---- Sticky Header glass transition ---- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const update = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---- Mobile Drawer ---- */
function initMobileDrawer() {
  const toggle = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (!toggle || !drawer) return;

  const closeBtn = drawer.querySelector('.drawer-close');
  const backdrop = drawer.querySelector('.mobile-backdrop');
  const links = drawer.querySelectorAll('a');

  const open = () => {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  backdrop?.addEventListener('click', close);
  links.forEach((a) => a.addEventListener('click', close));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) close();
  });
}

/* ---- IntersectionObserver Scroll Reveals ---- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => io.observe(el));
}

/* ---- Unified Exhibition Gallery Renderer (gallery.html) ---- */
function initGalleryPage() {
  const container = document.getElementById('unified-gallery-grid');
  if (!container) return;

  container.innerHTML = GALLERY_ITEMS.map((item, idx) => {
    const hasTitle = Boolean(item.title);
    const label = hasTitle ? item.title : 'Artwork';
    return `
      <article class="gallery-tile reveal" data-lightbox-gallery="${idx}" tabindex="0" role="button" aria-label="View ${label}">
        <div class="gallery-tile-img">
          <img src="${encodeURI(item.src)}" alt="${label}" loading="${idx < 6 ? 'eager' : 'lazy'}">
          <div class="art-hover-chip">${ZOOM_ICON_SVG}</div>
        </div>
        ${hasTitle ? `<div class="gallery-tile-caption"><h3>${item.title}</h3></div>` : ''}
      </article>
    `;
  }).join('');

  initScrollReveal();
}

/* ---- Universal Museum Lightbox ---- */
function initLightbox() {
  const modal = document.getElementById('lightbox');
  if (!modal) return;

  const imgEl = modal.querySelector('#lightbox-img');
  const titleEl = modal.querySelector('#lightbox-title');
  const subEl = modal.querySelector('#lightbox-sub');
  const closeBtn = modal.querySelector('.lightbox-close');
  const prevBtn = modal.querySelector('.lightbox-prev');
  const nextBtn = modal.querySelector('.lightbox-next');
  const backdrop = modal.querySelector('.lightbox-backdrop');

  let activeList = [];
  let activeIndex = 0;

  const renderSlide = () => {
    const item = activeList[activeIndex];
    if (!item) return;
    imgEl.src = item.src;
    imgEl.alt = item.title || 'Artwork';
    titleEl.textContent = item.title || '';
    titleEl.style.display = item.title ? 'block' : 'none';
    if (item.sub) {
      subEl.textContent = item.sub;
      subEl.style.display = 'inline-block';
    } else if (activeList.length > 1) {
      subEl.textContent = `${activeIndex + 1} / ${activeList.length}`;
      subEl.style.display = 'inline-block';
    } else {
      subEl.style.display = 'none';
    }

    const single = activeList.length <= 1;
    prevBtn.classList.toggle('hidden', single);
    nextBtn.classList.toggle('hidden', single);
  };

  const open = (list, startIndex = 0) => {
    activeList = list;
    activeIndex = startIndex;
    renderSlide();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const step = (dir) => {
    if (activeList.length <= 1) return;
    activeIndex = (activeIndex + dir + activeList.length) % activeList.length;
    renderSlide();
  };

  // Delegate clicks across gallery items and standalone zoomables
  document.addEventListener('click', (e) => {
    const galleryTrigger = e.target.closest('[data-lightbox-gallery]');
    if (galleryTrigger) {
      const idx = Number(galleryTrigger.dataset.lightboxGallery);
      const list = GALLERY_ITEMS.map((item) => ({
        src: encodeURI(item.src),
        title: item.title,
        sub: '',
      }));
      open(list, idx);
      return;
    }

    const singleTrigger = e.target.closest('[data-lightbox-single]');
    if (singleTrigger) {
      open(
        [
          {
            src: singleTrigger.dataset.lightboxSrc,
            title: singleTrigger.dataset.lightboxTitle || '',
            sub: singleTrigger.dataset.lightboxSub || '',
          },
        ],
        0
      );
    }
  });

  // Keyboard support for accessible triggers
  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('open')) {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      const trigger = e.target.closest('[data-lightbox-gallery], [data-lightbox-single]');
      if (trigger) {
        e.preventDefault();
        trigger.click();
      }
    }
  });

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));

  // Basic swipe navigation for mobile touchscreens
  let touchStartX = 0;
  modal.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  modal.addEventListener(
    'touchend',
    (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 50) step(diff < 0 ? 1 : -1);
    },
    { passive: true }
  );
}
