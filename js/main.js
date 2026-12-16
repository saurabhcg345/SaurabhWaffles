/**
 * SAURABH WAFFLES — Core Application Bootstrap
 * Coordinates relative path resolution, shared component mounting,
 * localStorage tray state, toast feedback, and scroll reveal animations.
 */
(function (global) {
  'use strict';

  const SW = (global.SaurabhWaffles = global.SaurabhWaffles || {});
  const TRAY_STORAGE_KEY = 'saurabh_waffles_tray_v1';

  /**
   * Resolves a project-root-relative path using <body data-root="...">
   * Works across index.html ("."), pages/[page].html (".."), and pages/[group]/[page].html ("../..").
   */
  SW.resolvePath = function resolvePath(relPath) {
    const root = (document.body && document.body.dataset.root) || '.';
    const cleanRoot = root.replace(/\/+$/, '');
    const cleanRel = String(relPath || '').replace(/^\/+/, '');
    if (!cleanRel) return cleanRoot;
    return cleanRoot === '.' ? './' + cleanRel : cleanRoot + '/' + cleanRel;
  };

  /**
   * Lightweight toast notification helper.
   */
  SW.toast = function toast(message) {
    let region = document.getElementById('sw-toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'sw-toast-region';
      region.className = 'sw-toast-region';
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-atomic', 'true');
      document.body.appendChild(region);
    }

    const item = document.createElement('div');
    item.className = 'sw-toast';
    item.textContent = message;
    region.appendChild(item);

    setTimeout(function () {
      item.style.opacity = '0';
      item.style.transform = 'translateY(8px)';
      item.style.transition = 'opacity 220ms ease, transform 220ms ease';
      setTimeout(function () {
        if (item.parentNode) item.parentNode.removeChild(item);
      }, 240);
    }, 2600);
  };

  /**
   * LocalStorage-backed waffle tray for zero-backend ordering preview.
   */
  SW.tray = {
    getItems: function () {
      try {
        const raw = global.localStorage.getItem(TRAY_STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },
    saveItems: function (items) {
      try {
        global.localStorage.setItem(TRAY_STORAGE_KEY, JSON.stringify(items));
      } catch (e) {
        // Ignore storage quota errors in restricted browsing modes
      }
      this.syncBadge();
    },
    add: function (product) {
      const items = this.getItems();
      const existing = items.find(function (i) {
        return i.id === product.id;
      });
      if (existing) {
        existing.qty += 1;
      } else {
        items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1
        });
      }
      this.saveItems(items);
      SW.toast(product.name + ' (₹' + product.price + ') added to your waffle tray');
    },
    getTotalCount: function () {
      return this.getItems().reduce(function (sum, item) {
        return sum + (Number(item.qty) || 0);
      }, 0);
    },
    syncBadge: function () {
      const badge = document.getElementById('header-tray-count');
      if (badge) {
        badge.textContent = String(this.getTotalCount());
      }
    }
  };

  /**
   * IntersectionObserver for subtle entrance animations.
   */
  SW.observeReveals = function observeReveals(scope) {
    const rootEl = scope || document;
    const targets = rootEl.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (!('IntersectionObserver' in global)) {
      targets.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  };

  document.addEventListener('DOMContentLoaded', function () {
    const body = document.body;
    const root = (body && body.dataset.root) || '.';
    const page = (body && body.dataset.page) || 'home';
    const section = (body && body.dataset.section) || 'home';

    // 1. Mount Shared Header & Footer Components
    if (SW.components && typeof SW.components.renderHeader === 'function') {
      SW.components.renderHeader({ root: root, page: page, section: section });
    }
    if (SW.components && typeof SW.components.renderFooter === 'function') {
      SW.components.renderFooter({ root: root, page: page });
    }

    // 2. Initialize Responsive Navigation & Tray Count
    if (SW.navigation && typeof SW.navigation.init === 'function') {
      SW.navigation.init();
    }
    SW.tray.syncBadge();

    // 3. Render Homepage & Inner-Page Dynamic Modules (when present)
    if (SW.products) {
      if (document.getElementById('home-categories-grid')) {
        SW.products.renderCategoryCards('home-categories-grid');
      }
      if (document.getElementById('home-products-grid')) {
        SW.products.renderProductGrid('home-products-grid', {
          featuredOnly: true,
          limit: 4
        });
        SW.products.initFilterBar('home-products-filter', 'home-products-grid', {
          featuredOnly: true,
          limit: 4
        });
      }
      if (document.getElementById('menu-catalog-grid')) {
        SW.products.initMenuCatalog();
      }
      const catGrid = document.getElementById('category-products-grid');
      if (catGrid && catGrid.dataset.category) {
        SW.products.renderProductGrid('category-products-grid', {
          category: catGrid.dataset.category,
          limit: 12
        });
      }
      if (document.getElementById('combos-grid')) {
        SW.products.renderCombosGrid('combos-grid');
      }
      SW.products.initProductDetailActions();
      SW.products.initWaffleBuilder();
      SW.products.initOrderOnlinePage();
    }

    // 4. Interactive FAQ Accordions
    document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : trigger.nextElementSibling;
        trigger.setAttribute('aria-expanded', String(!expanded));
        if (panel) {
          panel.hidden = expanded;
        }
      });
    });

    // 5. Gallery Filter & Lightbox
    const galleryFilter = document.getElementById('gallery-filter');
    const galleryGrid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('gallery-lightbox');
    if (galleryGrid) {
      const cards = Array.from(galleryGrid.querySelectorAll('.gallery-card'));
      if (galleryFilter) {
        const filterBtns = galleryFilter.querySelectorAll('[data-gallery-filter]');
        filterBtns.forEach(function (btn) {
          btn.addEventListener('click', function () {
            const targetCat = btn.getAttribute('data-gallery-filter');
            filterBtns.forEach(function (b) {
              b.classList.remove('is-active');
              b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('is-active');
            btn.setAttribute('aria-pressed', 'true');
            cards.forEach(function (card) {
              const show = targetCat === 'all' || card.dataset.galleryCategory === targetCat;
              card.style.display = show ? '' : 'none';
            });
          });
        });
      }

      if (lightbox) {
        const lbImg = document.getElementById('lightbox-img');
        const lbTitle = document.getElementById('lightbox-title');
        const lbSub = document.getElementById('lightbox-sub');
        const lbClose = document.getElementById('lightbox-close');

        cards.forEach(function (card) {
          card.addEventListener('click', function () {
            const img = card.querySelector('img');
            if (lbImg && img) {
              lbImg.src = img.src;
              lbImg.alt = img.alt;
            }
            if (lbTitle) lbTitle.textContent = card.dataset.title || '';
            if (lbSub) lbSub.textContent = card.dataset.subtitle || '';
            lightbox.hidden = false;
            if (lbClose) lbClose.focus();
          });
        });

        const closeLightbox = function () {
          lightbox.hidden = true;
        };
        if (lbClose) lbClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function (e) {
          if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
        });
      }
    }

    // 6. Client-Side Static Enquiry / Review Form Composers (Zero Backend)
    document.querySelectorAll('[data-enquiry-form]').forEach(function (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        const formType = form.getAttribute('data-enquiry-form') || 'Enquiry';
        const formData = new FormData(form);
        const lines = ['SAURABH WAFFLES — ' + formType];
        formData.forEach(function (val, key) {
          const cleanVal = String(val || '').trim();
          if (cleanVal) {
            lines.push(key + ': ' + cleanVal);
          }
        });

        const previewBox = form.querySelector('[data-form-status]');
        if (previewBox) {
          previewBox.hidden = false;
          const mailLink = previewBox.querySelector('[data-mailto-draft]');
          if (mailLink) {
            mailLink.href =
              'mailto:saurabh.c.ganorkar@gmail.com?subject=' +
              encodeURIComponent('SAURABH WAFFLES — ' + formType) +
              '&body=' +
              encodeURIComponent(lines.join('\n'));
          }
        }

        if (formType === 'Guest Review') {
          const reviewFeed = document.getElementById('reviews-live-list');
          const reviewer = String(formData.get('Name') || 'Guest').trim();
          const quote = String(formData.get('Review') || '').trim();
          const item = String(formData.get('Favourite Waffle') || 'Belgian Waffle').trim();
          if (reviewFeed && quote) {
            const card = document.createElement('article');
            card.className = 'review-card';
            card.innerHTML =
              '<div>' +
                '<div class="review-card__stars" aria-label="5 out of 5 stars">★★★★★</div>' +
                '<p class="review-card__quote"></p>' +
              '</div>' +
              '<div class="review-card__author">' +
                '<span class="review-card__name"></span>' +
                '<span class="review-card__tag"></span>' +
              '</div>';
            card.querySelector('.review-card__quote').textContent = '“' + quote + '”';
            card.querySelector('.review-card__name').textContent = reviewer;
            card.querySelector('.review-card__tag').textContent = item + ' · Local Preview';
            reviewFeed.prepend(card);
            SW.toast('Local review preview added! No backend connected.');
            return;
          }
        }

        SW.toast('Local enquiry preview ready. Email or call +91 97303 18279 directly.');
      });
    });

    // 7. Offer Copy-Code Buttons
    document.querySelectorAll('[data-copy-code]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const code = btn.getAttribute('data-copy-code');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(function () {});
        }
        SW.toast('Offer code "' + code + '" copied — use it with your Cash on Delivery order!');
      });
    });

    // 8. Reveal Animations
    SW.observeReveals(document);
  });
})(window);
