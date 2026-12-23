/* ==========================================================================
   ARTISTIC SENTIMENT — THE SOUL CRAFTERS
   Shared Data, Gallery Renderer, Lightbox & Motion Controllers
   ========================================================================== */

// Complete catalog of all 19 drawings in assets/gallery/
// Titles strictly match the user-provided file names.
// Unnamed files are strictly labeled "Portrait".
const GALLERY_ITEMS = [
  // --- NAMED WORKS (8) ---
  {
    src: 'assets/gallery/Radha ji.jpeg',
    title: 'Radha Ji',
    named: true,
    orientation: 'portrait',
    objectPosition: 'center top',
  },
  {
    src: 'assets/gallery/Bal Ganesha.jpg',
    title: 'Bal Ganesha',
    named: true,
    orientation: 'portrait',
    objectPosition: 'center top',
  },
  {
    src: 'assets/gallery/Radha Krishna.jpg',
    title: 'Radha Krishna',
    named: true,
    orientation: 'landscape',
    objectPosition: 'center center',
  },
  {
    src: 'assets/gallery/Chatrapati Shivaji.jpeg',
    title: 'Chatrapati Shivaji',
    named: true,
    orientation: 'portrait',
    objectPosition: 'center top',
  },
  {
    src: 'assets/gallery/Panchmukhi Hanuman.jpeg',
    title: 'Panchmukhi Hanuman',
    named: true,
    orientation: 'portrait',
    objectPosition: 'center top',
  },
  {
    src: 'assets/gallery/warli art.jpg',
    title: 'Warli Art',
    named: true,
    orientation: 'landscape',
    objectPosition: 'center center',
  },
  {
    src: 'assets/gallery/Shiv.jpeg',
    title: 'Shiv',
    named: true,
    orientation: 'portrait',
    objectPosition: 'center top',
  },
  {
    src: 'assets/gallery/Shaheed Bhagat SIngh.jpeg',
    title: 'Shaheed Bhagat Singh',
    named: true,
    orientation: 'portrait',
    objectPosition: 'center top',
  },

  // --- PORTRAITS (11 unnamed works — strictly labeled "Portrait") ---
  {
    src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.37.12 PM.jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
  {
    src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.17 PM (1).jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
  {
    src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.17 PM.jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
  {
    src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.19 PM.jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
  {
    src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.20 PM.jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
  {
    src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.32.43 PM.jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
  {
    src: 'assets/gallery/NoTitle.jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
  {
    src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.19 PM (1).jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
  {
    src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.19 PM (2).jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
  {
    src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.18 PM (1).jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
  {
    src: 'assets/gallery/WhatsApp Image 2026-12-23 at 9.31.18 PM (2).jpeg',
    title: 'Portrait',
    named: false,
    orientation: 'portrait',
  },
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

/* ---- Dedicated Exhibition Gallery Renderer (gallery.html) ---- */
function initGalleryPage() {
  const namedContainer = document.getElementById('named-gallery-grid');
  const portraitContainer = document.getElementById('portraits-gallery-grid');
  const namedSection = document.getElementById('named-section');
  const portraitSection = document.getElementById('portraits-section');
  const countEl = document.getElementById('filter-result-count');
  const pills = document.querySelectorAll('.filter-pill');

  if (!namedContainer || !portraitContainer) return;

  const namedItems = GALLERY_ITEMS.filter((item) => item.named);
  const portraitItems = GALLERY_ITEMS.filter((item) => !item.named);

  // Render Named Works
  namedContainer.innerHTML = namedItems
    .map((item, idx) => {
      const globalIdx = GALLERY_ITEMS.indexOf(item);
      const cls = item.orientation === 'landscape' ? 'art-card art-card--landscape reveal' : 'art-card reveal';
      return `
        <article class="${cls}" data-lightbox-gallery="${globalIdx}" tabindex="0" role="button" aria-label="View ${item.title}">
          <div class="art-card-frame">
            <img src="${encodeURI(item.src)}" alt="${item.title}" loading="${idx < 4 ? 'eager' : 'lazy'}" style="object-position: ${item.objectPosition || 'center'};">
            <div class="art-hover-chip">${ZOOM_ICON_SVG}</div>
          </div>
          <div class="art-card-body">
            <h3>${item.title}</h3>
            <span class="art-card-label">Artwork</span>
          </div>
        </article>
      `;
    })
    .join('');

  // Render Unnamed Portraits — strictly just the drawing and "Portrait"
  portraitContainer.innerHTML = portraitItems
    .map((item) => {
      const globalIdx = GALLERY_ITEMS.indexOf(item);
      return `
        <article class="portrait-tile reveal" data-lightbox-gallery="${globalIdx}" tabindex="0" role="button" aria-label="View Portrait">
          <div class="portrait-tile-img">
            <img src="${encodeURI(item.src)}" alt="Portrait" loading="lazy">
            <div class="art-hover-chip">${ZOOM_ICON_SVG}</div>
          </div>
          <div class="portrait-tile-caption">Portrait</div>
        </article>
      `;
    })
    .join('');

  // Re-observe newly created elements
  initScrollReveal();

  // Filter logic
  const applyFilter = (filter) => {
    pills.forEach((p) => {
      const isActive = p.dataset.filter === filter;
      p.classList.toggle('active', isActive);
      p.setAttribute('aria-pressed', String(isActive));
    });

    if (filter === 'all') {
      namedSection.hidden = false;
      portraitSection.hidden = false;
      if (countEl) countEl.textContent = `Showing all ${GALLERY_ITEMS.length} works`;
    } else if (filter === 'named') {
      namedSection.hidden = false;
      portraitSection.hidden = true;
      if (countEl) countEl.textContent = `Showing ${namedItems.length} named works`;
    } else if (filter === 'portraits') {
      namedSection.hidden = true;
      portraitSection.hidden = false;
      if (countEl) countEl.textContent = `Showing ${portraitItems.length} portraits`;
    }

    // Ensure freshly shown items are visible
    document.querySelectorAll('.reveal').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) el.classList.add('visible');
    });
  };

  pills.forEach((pill) => {
    pill.addEventListener('click', () => applyFilter(pill.dataset.filter));
  });

  // Check URL hash or query param (e.g. gallery.html#portraits)
  const hash = window.location.hash.replace('#', '');
  if (hash === 'named' || hash === 'portraits') {
    applyFilter(hash);
  } else {
    applyFilter('all');
  }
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
