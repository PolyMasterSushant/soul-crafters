/* ==========================================================================
   ARTISTIC SENTIMENT — THE SOUL CRAFTERS
   Motion Engine: Particles, 3D Tilt, Glare, Preloader, Parallax,
   Magnetic Buttons, Sliding Filter Pill, Lightbox Crossfade & Count-Up
   ========================================================================== */

(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initPreloader();
    if (!prefersReduced) {
      initAmbientParticles();
      initHeroParallax();
      initTiltCards();
      initKineticBrushUnderlines();
      initCountUp();
      initHeroAutoDeck();
      if (!isTouch) {
        initMagneticButtons();
      }
    }
    initSlidingFilterPill();
    initLightboxCrossfade();
  });

  /* ---- 1. Scroll Progress Brush Bar ---- */
  function initScrollProgress() {
    let bar = document.querySelector('.scroll-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);
    }

    const update = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      bar.style.transform = `scaleX(${ratio})`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
  }

  /* ---- 2. Atelier Opening Preloader (once per session, crisp & fast) ---- */
  function initPreloader() {
    const preloader = document.querySelector('.atelier-preloader');
    if (!preloader) return;

    if (prefersReduced || sessionStorage.getItem('sc_intro_seen') === '1') {
      preloader.remove();
      return;
    }

    sessionStorage.setItem('sc_intro_seen', '1');
    setTimeout(() => {
      preloader.classList.add('is-done');
      setTimeout(() => preloader.remove(), 800);
    }, 1150);
  }

  /* ---- 3. Ambient Lavender & Gold Dust + Sparkle Canvas ---- */
  function initAmbientParticles() {
    let canvas = document.getElementById('ambient-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'ambient-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const mouse = { x: -9999, y: -9999 };
    if (!isTouch) {
      window.addEventListener(
        'mousemove',
        (e) => {
          mouse.x = e.clientX;
          mouse.y = e.clientY;
        },
        { passive: true }
      );
    }

    const palette = [
      'rgba(173, 130, 217, 0.42)',
      'rgba(204, 174, 235, 0.48)',
      'rgba(209, 178, 109, 0.38)',
      'rgba(142, 94, 193, 0.28)',
    ];

    const count = width < 700 ? 22 : 42;
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 2.8,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.12 - Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      sparkle: i % 5 === 0,
      color: palette[i % palette.length],
    }));

    const drawStar = (x, y, size, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(angle) * size * 1.9, Math.sin(angle) * size * 1.9);
        ctx.lineTo(Math.cos(angle + Math.PI / 4) * size * 0.45, Math.sin(angle + Math.PI / 4) * size * 0.45);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let rafId = null;
    const tick = (now) => {
      ctx.clearRect(0, 0, width, height);
      const t = now * 0.0012;

      for (const p of particles) {
        // Gentle mouse repulsion for tactile delight
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 1) {
          const push = ((130 - dist) / 130) * 0.45;
          p.x += (dx / dist) * push;
          p.y += (dy / dist) * push;
        }

        p.x += p.vx + Math.sin(t + p.phase) * 0.14;
        p.y += p.vy;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        const twinkle = 0.45 + 0.55 * Math.sin(t * 2.2 + p.phase);
        if (p.sparkle) {
          drawStar(p.x, p.y, p.r, p.color, twinkle);
        } else {
          ctx.beginPath();
          ctx.globalAlpha = twinkle;
          ctx.fillStyle = p.color;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    });
  }

  /* ---- 4. Scroll-Linked Hero Parallax & Rotating Logo Seal ---- */
  function initHeroParallax() {
    const poster = document.querySelector('.hero-poster-card');
    const floatSample = document.querySelector('.hero-float-sample');
    const seal = document.querySelector('.hero-float-seal');
    const sealImg = seal?.querySelector('img');
    const artistBadge = document.querySelector('.artist-logo-badge img');

    let ticking = false;
    const apply = () => {
      const y = window.scrollY;
      if (y < 980) {
        if (poster) poster.style.setProperty('--parallax-y', `${y * -0.045}px`);
        if (floatSample) {
          floatSample.style.transform = `translate3d(0, ${y * -0.11}px, 0) rotate(${-5 + y * 0.012}deg)`;
        }
        if (sealImg) {
          sealImg.style.transform = `rotate(${y * 0.09}deg)`;
        }
      }
      if (artistBadge) {
        artistBadge.style.transform = `rotate(${y * -0.06}deg)`;
      }
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(apply);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ---- 5. 3D Perspective Tilt + Specular Gallery Glare ---- */
  function initTiltCards() {
    if (isTouch) return;

    const selector = [
      '.hero-poster-card',
      '.vision-art-card',
      '.why-visual',
      '.creation-card',
      '.sample-tile',
      '.art-card',
      '.portrait-tile',
      '.gallery-tile',
      '.priced-card',
      '.gallery-hero-accent',
    ].join(',');

    const attach = (card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      card.classList.add('tilt-card');

      const glare = document.createElement('div');
      glare.className = 'tilt-glare';
      card.appendChild(glare);

      const maxTilt = card.matches('.hero-poster-card, .why-visual, .vision-art-card') ? 6 : 8;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * maxTilt;
        const ry = (px - 0.5) * maxTilt;

        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px) scale(1.015)`;
        glare.style.setProperty('--gx', `${px * 100}%`);
        glare.style.setProperty('--gy', `${py * 100}%`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    };

    document.querySelectorAll(selector).forEach(attach);

    // Watch for dynamically rendered gallery cards (gallery.html)
    const mo = new MutationObserver(() => {
      document.querySelectorAll(selector).forEach(attach);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* ---- 6. Magnetic Pull on Primary Buttons ---- */
  function initMagneticButtons() {
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.classList.add('is-magnetic');
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ---- 8. Kinetic Hand-Drawn SVG Brush Underlines ---- */
  function initKineticBrushUnderlines() {
    const svgTemplate = `
      <svg class="brush-underline-svg" viewBox="0 0 240 20" preserveAspectRatio="none" aria-hidden="true">
        <path d="M4 13 Q 65 4, 125 11 T 236 8" />
      </svg>
    `;

    document.querySelectorAll('.section-head .display-title em').forEach((em) => {
      em.classList.add('brush-underline');
      em.insertAdjacentHTML('beforeend', svgTemplate);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-drawn');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );

    document.querySelectorAll('.brush-underline').forEach((el) => io.observe(el));
  }

  /* ---- 9. Sliding Active Pill Indicator on Gallery Filter Bar ---- */
  function initSlidingFilterPill() {
    const bar = document.querySelector('.filter-pills');
    if (!bar) return;

    const pills = bar.querySelectorAll('.filter-pill');
    if (!pills.length) return;

    const indicator = document.createElement('div');
    indicator.className = 'filter-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    bar.prepend(indicator);
    bar.classList.add('has-indicator');

    const moveToActive = () => {
      const active = bar.querySelector('.filter-pill.active') || pills[0];
      const barRect = bar.getBoundingClientRect();
      const rect = active.getBoundingClientRect();
      indicator.style.width = `${rect.width}px`;
      indicator.style.transform = `translateX(${rect.left - barRect.left}px)`;
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        requestAnimationFrame(() => {
          moveToActive();
          // Stagger pop visible gallery cards
          const cards = document.querySelectorAll('.art-card, .portrait-tile');
          cards.forEach((card, i) => {
            card.classList.remove('gallery-pop');
            void card.offsetWidth;
            card.style.animationDelay = `${Math.min(i * 42, 420)}ms`;
            card.classList.add('gallery-pop');
          });
        });
      });
    });

    window.addEventListener('resize', moveToActive, { passive: true });
    setTimeout(moveToActive, 80);
  }

  /* ---- 10. Animated Count-Up for Gallery Stats ---- */
  function initCountUp() {
    const nums = document.querySelectorAll('.gallery-stat strong');
    if (!nums.length) return;

    nums.forEach((el) => {
      const raw = el.textContent.trim();
      const target = parseInt(raw, 10);
      if (isNaN(target)) return;
      const pad = raw.length >= 2 && raw.startsWith('0');
      const duration = 900;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(eased * target);
        el.textContent = pad && val < 10 ? `0${val}` : String(val);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---- 11. Smooth Crossfade on Lightbox Image Switch ---- */
  function initLightboxCrossfade() {
    const img = document.getElementById('lightbox-img');
    if (!img) return;

    const mo = new MutationObserver(() => {
      img.classList.add('is-swapping');
      const reveal = () => img.classList.remove('is-swapping');
      if (img.complete) {
        setTimeout(reveal, 60);
      } else {
        img.addEventListener('load', reveal, { once: true });
        setTimeout(reveal, 260);
      }
    });

    mo.observe(img, { attributes: true, attributeFilter: ['src'] });
  }

  /* ---- 12. Hero Floating Auto-Slide Polaroid Deck ---- */
  function initHeroAutoDeck() {
    const deck = document.getElementById('hero-auto-deck');
    if (!deck || typeof GALLERY_ITEMS === 'undefined') return;

    const stage = deck.querySelector('.hero-slide-stage');
    const caption = deck.querySelector('.hero-slide-caption');
    const progress = deck.querySelector('.hero-slide-progress');
    if (!stage || !caption) return;

    // Showcase titled artworks starting with Bal Ganesha (index 1)
    const slides = GALLERY_ITEMS.map((item, idx) => ({ ...item, idx }))
      .filter((item) => Boolean(item.title));
    if (slides.length < 2) return;

    const startAt = Math.max(0, slides.findIndex((s) => s.title === 'Bal Ganesha'));
    let current = startAt;
    let activeImg = stage.querySelector('.hero-slide-img.is-active');
    let timerId = null;
    let paused = false;
    const INTERVAL = 3400;

    // Preload slide images for silky-smooth zero-flash transitions
    slides.forEach((s) => {
      const preload = new Image();
      preload.src = encodeURI(s.src);
    });

    const restartProgress = () => {
      if (!progress) return;
      progress.classList.remove('is-running');
      void progress.offsetWidth;
      progress.classList.add('is-running');
    };

    const showNext = () => {
      if (paused || document.hidden) return;
      current = (current + 1) % slides.length;
      const next = slides[current];

      // Create incoming slide layer
      const incoming = document.createElement('img');
      incoming.className = 'hero-slide-img';
      incoming.src = encodeURI(next.src);
      incoming.alt = next.title;
      stage.insertBefore(incoming, progress || null);

      // Update lightbox target so clicking always opens the displayed artwork
      deck.dataset.lightboxGallery = String(next.idx);
      deck.setAttribute('aria-label', `View ${next.title} drawing`);

      // Trigger smooth slide transition on next frame
      requestAnimationFrame(() => {
        if (activeImg) {
          activeImg.classList.remove('is-active');
          activeImg.classList.add('is-exit');
          const old = activeImg;
          setTimeout(() => old.remove(), 900);
        }
        incoming.classList.add('is-active');
        activeImg = incoming;
      });

      // Softly swap caption text
      caption.classList.add('is-swapping');
      setTimeout(() => {
        caption.textContent = next.title;
        caption.classList.remove('is-swapping');
      }, 220);

      restartProgress();
    };

    const startLoop = () => {
      if (timerId) clearInterval(timerId);
      restartProgress();
      timerId = setInterval(showNext, INTERVAL);
    };

    deck.addEventListener('mouseenter', () => {
      paused = true;
    });
    deck.addEventListener('mouseleave', () => {
      paused = false;
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !paused) restartProgress();
    });

    startLoop();
  }
})();
