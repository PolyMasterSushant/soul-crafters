/* ==========================================================================
   ARTISTIC SENTIMENT — THE SOUL CRAFTERS
   Custom Order Configurator, Live INR Pricing & Priced Portraits Grid
   ========================================================================== */

(() => {
  const PACKAGES = {
    graphite: { name: 'Classic Graphite & Charcoal', basePrice: 499, eta: '3–5 Business Days', defaultFrame: false },
    colour: { name: 'Luminous Colour Portrait', basePrice: 999, eta: '5–7 Business Days', defaultFrame: false },
    framed: { name: 'Heirloom Framed Edition', basePrice: 1499, eta: '7–10 Business Days', defaultFrame: true },
  };

  const SIZES = {
    A4: { label: 'A4 (8×12")', add: 0 },
    A3: { label: 'A3 (12×16")', add: 300 },
    '16x20': { label: '16×20"', add: 600 },
  };

  const SUBJECTS = {
    1: { label: '1 Subject', add: 0 },
    2: { label: '2 Subjects', add: 250 },
    3: { label: '3 Subjects', add: 500 },
    4: { label: '4+ Subjects', add: 750 },
  };

  const FRAME_ADDON_PRICE = 350;

  const state = {
    pkg: 'colour',
    size: 'A4',
    subjects: 1,
    frameFinish: 'Teak Wood',
    addFrame: false,
    referenceFileName: '',
    inspiration: null, // { title, src, price }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('custom-order-form');
    if (!form) return;

    initSelectors();
    initUpload();
    renderPricedPortraits();
    updateSummary();
    initSubmit(form);
    initConfirmModal();
  });

  function formatINR(num) {
    return `₹${num.toLocaleString('en-IN')}`;
  }

  function initSelectors() {
    // Package cards
    document.querySelectorAll('.pkg-option').forEach((card) => {
      card.addEventListener('click', () => {
        state.pkg = card.dataset.pkg;
        document.querySelectorAll('.pkg-option').forEach((c) => {
          const active = c.dataset.pkg === state.pkg;
          c.classList.toggle('active', active);
          c.setAttribute('aria-pressed', String(active));
        });
        syncFrameVisibility();
        updateSummary();
      });
    });

    // Size pills
    document.querySelectorAll('[data-size]').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.size = pill.dataset.size;
        document.querySelectorAll('[data-size]').forEach((p) => p.classList.toggle('active', p.dataset.size === state.size));
        updateSummary();
      });
    });

    // Subject pills
    document.querySelectorAll('[data-subjects]').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.subjects = Number(pill.dataset.subjects);
        document.querySelectorAll('[data-subjects]').forEach((p) => p.classList.toggle('active', Number(p.dataset.subjects) === state.subjects));
        updateSummary();
      });
    });

    // Frame finish pills
    document.querySelectorAll('[data-frame]').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.frameFinish = pill.dataset.frame;
        document.querySelectorAll('[data-frame]').forEach((p) => p.classList.toggle('active', p.dataset.frame === state.frameFinish));
        updateSummary();
      });
    });

    // Optional frame checkbox (for Graphite / Colour packages)
    const frameCheck = document.getElementById('addon-frame-check');
    frameCheck?.addEventListener('change', () => {
      state.addFrame = frameCheck.checked;
      syncFrameVisibility();
      updateSummary();
    });

    // Clear inspiration chip
    document.getElementById('clear-inspiration')?.addEventListener('click', () => {
      state.inspiration = null;
      document.getElementById('inspiration-chip')?.classList.remove('show');
      updateSummary();
    });

    syncFrameVisibility();
  }

  function syncFrameVisibility() {
    const isFramedPkg = PACKAGES[state.pkg].defaultFrame;
    const addonWrap = document.getElementById('frame-addon-wrap');
    const finishWrap = document.getElementById('frame-finish-wrap');

    if (addonWrap) addonWrap.style.display = isFramedPkg ? 'none' : 'flex';
    if (finishWrap) finishWrap.style.display = isFramedPkg || state.addFrame ? 'block' : 'none';
  }

  function initUpload() {
    const dropzone = document.getElementById('photo-dropzone');
    const input = document.getElementById('photo-input');
    const preview = document.getElementById('upload-preview');
    const previewImg = document.getElementById('upload-preview-img');
    const previewName = document.getElementById('upload-preview-name');
    const previewSize = document.getElementById('upload-preview-size');
    const removeBtn = document.getElementById('remove-photo-btn');

    if (!dropzone || !input) return;

    const handleFile = (file) => {
      if (!file || !file.type.startsWith('image/')) return;
      state.referenceFileName = file.name;
      const reader = new FileReader();
      reader.onload = (e) => {
        previewImg.src = e.target.result;
        previewName.textContent = file.name;
        previewSize.textContent = `${Math.max(1, Math.round(file.size / 1024))} KB · Attached`;
        preview.classList.add('show');
        updateSummary();
      };
      reader.readAsDataURL(file);
    };

    dropzone.addEventListener('click', () => input.click());
    dropzone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        input.click();
      }
    });
    input.addEventListener('change', () => {
      if (input.files && input.files[0]) handleFile(input.files[0]);
    });

    ['dragenter', 'dragover'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
      });
    });
    dropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleFile(file);
    });

    removeBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      input.value = '';
      state.referenceFileName = '';
      previewImg.src = '';
      preview.classList.remove('show');
      updateSummary();
    });
  }

  function calculateTotal() {
    const pkgObj = PACKAGES[state.pkg];
    const sizeObj = SIZES[state.size];
    const subjObj = SUBJECTS[state.subjects];
    const frameCost = !pkgObj.defaultFrame && state.addFrame ? FRAME_ADDON_PRICE : 0;
    return pkgObj.basePrice + sizeObj.add + subjObj.add + frameCost;
  }

  function updateSummary() {
    const pkgObj = PACKAGES[state.pkg];
    const sizeObj = SIZES[state.size];
    const subjObj = SUBJECTS[state.subjects];
    const hasFrame = pkgObj.defaultFrame || state.addFrame;
    const total = calculateTotal();

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('sum-pkg', pkgObj.name);
    setText('sum-size', sizeObj.label);
    setText('sum-subjects', subjObj.label);
    setText('sum-frame', hasFrame ? `${state.frameFinish}${pkgObj.defaultFrame ? ' (Included)' : ` (+${formatINR(FRAME_ADDON_PRICE)})`}` : 'Unframed');
    setText('sum-photo', state.referenceFileName || 'Not uploaded yet');
    setText('sum-inspiration', state.inspiration ? (state.inspiration.title || 'Selected Artwork') : 'None');
    setText('sum-total', formatINR(total));
    setText('sum-eta', `Estimated dispatch: ${pkgObj.eta}`);
  }

  /* ---- Render ALL 25 Portraits with Prices Below Configurator ---- */
  function renderPricedPortraits() {
    const grid = document.getElementById('priced-portraits-grid');
    if (!grid || typeof GALLERY_ITEMS === 'undefined') return;

    grid.innerHTML = GALLERY_ITEMS.map((item, idx) => {
      const hasTitle = Boolean(item.title);
      const label = hasTitle ? item.title : 'Artwork';
      const priceStr = formatINR(item.price || 499);
      return `
        <article class="priced-card reveal">
          <div class="priced-card-img" data-lightbox-gallery="${idx}" role="button" tabindex="0" aria-label="View ${label}">
            <img src="${encodeURI(item.src)}" alt="${label}" loading="${idx < 8 ? 'eager' : 'lazy'}">
            <span class="price-badge">${priceStr}</span>
          </div>
          <div class="priced-card-body">
            <div class="priced-card-top">
              ${hasTitle ? `<h3>${item.title}</h3>` : `<h3></h3>`}
              <span class="priced-card-price">${priceStr}</span>
            </div>
            <button type="button" class="priced-order-btn" data-select-portrait="${idx}">
              Order Similar
            </button>
          </div>
        </article>
      `;
    }).join('');

    // Re-observe reveal elements
    if (typeof initScrollReveal === 'function') initScrollReveal();

    // Clicking "Order Similar" pre-fills the custom order configurator
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-portrait]');
      if (!btn) return;
      const idx = Number(btn.dataset.selectPortrait);
      const item = GALLERY_ITEMS[idx];
      if (!item) return;

      // Pick matching package
      const pkgKey = item.pkg && PACKAGES[item.pkg] ? item.pkg : 'graphite';
      const pkgCard = document.querySelector(`.pkg-option[data-pkg="${pkgKey}"]`);
      pkgCard?.click();

      // Attach inspiration chip
      state.inspiration = { title: item.title, src: item.src, price: item.price };
      const chip = document.getElementById('inspiration-chip');
      const chipImg = document.getElementById('inspiration-chip-img');
      const chipTitle = document.getElementById('inspiration-chip-title');
      if (chip && chipImg && chipTitle) {
        chipImg.src = encodeURI(item.src);
        chipTitle.textContent = item.title ? `Inspired by "${item.title}" (${formatINR(item.price)})` : `Inspired by selected artwork (${formatINR(item.price)})`;
        chip.classList.add('show');
      }

      // Gently pre-fill note if empty
      const reqEl = document.getElementById('customer-requirements');
      if (reqEl && !reqEl.value.trim()) {
        reqEl.value = item.title ? `I'd love a portrait in a similar style to "${item.title}".` : 'I\'d love a custom piece inspired by the selected artwork.';
      }

      updateSummary();
      document.getElementById('order-configurator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---- Order Submission & WhatsApp Pre-fill ---- */
  function initSubmit(form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('customer-name').value.trim();
      const phone = document.getElementById('customer-phone').value.trim();
      const email = document.getElementById('customer-email').value.trim();
      const occasion = document.getElementById('customer-occasion').value;
      const requirements = document.getElementById('customer-requirements').value.trim();
      const giftNote = document.getElementById('customer-giftnote').value.trim();

      if (!name || !phone) {
        alert('Please enter your name and phone/WhatsApp number so we can confirm your order.');
        return;
      }

      const code = `SC-${Math.floor(1000 + Math.random() * 9000)}`;
      const pkgObj = PACKAGES[state.pkg];
      const sizeObj = SIZES[state.size];
      const subjObj = SUBJECTS[state.subjects];
      const hasFrame = pkgObj.defaultFrame || state.addFrame;
      const total = calculateTotal();

      const lines = [
        `New Order Request (${code}) — Artistic Sentiment`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        `Medium: ${pkgObj.name}`,
        `Size: ${sizeObj.label} | ${subjObj.label}`,
        `Frame: ${hasFrame ? state.frameFinish : 'Unframed'}`,
        `Occasion: ${occasion}`,
        state.inspiration ? `Inspiration: ${state.inspiration.title || 'Gallery Artwork'} (${formatINR(state.inspiration.price)})` : null,
        state.referenceFileName ? `Ref Photo Attached: ${state.referenceFileName} (will share on chat)` : null,
        requirements ? `Requirements: ${requirements}` : null,
        giftNote ? `Gift Note: ${giftNote}` : null,
        `Estimated Total: ${formatINR(total)}`,
      ].filter(Boolean);

      document.getElementById('confirm-code').textContent = code;
      document.getElementById('confirm-summary-box').innerHTML = lines
        .slice(1)
        .map((line) => `<div>${escapeHtml(line)}</div>`)
        .join('');

      const waUrl = `https://wa.me/919910284902?text=${encodeURIComponent(lines.join('\n'))}`;
      document.getElementById('confirm-wa-link').href = waUrl;

      const modal = document.getElementById('confirm-modal');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  }

  function initConfirmModal() {
    const modal = document.getElementById('confirm-modal');
    if (!modal) return;
    const close = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    modal.querySelector('.confirm-backdrop')?.addEventListener('click', close);
    modal.querySelector('#confirm-close-btn')?.addEventListener('click', close);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
})();
