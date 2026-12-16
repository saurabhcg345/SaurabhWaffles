/**
 * SAURABH WAFFLES — Product & Category UI Renderers
 * Formats Indian Rupee (₹) prices and generates reusable category & waffle cards.
 */
(function (global) {
  'use strict';

  const SW = (global.SaurabhWaffles = global.SaurabhWaffles || {});

  function formatINR(amount) {
    const num = Number(amount) || 0;
    return '₹' + num.toLocaleString('en-IN');
  }

  function renderCategoryCards(containerId) {
    const container = document.getElementById(containerId);
    const categories = (SW.data && SW.data.categories) || [];
    if (!container || !categories.length) return;

    container.innerHTML = categories
      .map(function (cat) {
        const href = SW.resolvePath(cat.pagePath);
        const imgSrc = SW.resolvePath(cat.image);
        return (
          '<article class="category-card" data-reveal>' +
            '<a class="category-card__media" href="' + href + '">' +
              '<img class="category-card__img" src="' + imgSrc + '" alt="' + cat.name + ' at SAURABH WAFFLES" loading="lazy">' +
              '<span class="badge badge--gold category-card__badge">' + cat.badge + '</span>' +
            '</a>' +
            '<div class="category-card__body">' +
              '<h3 class="category-card__title">' +
                '<a href="' + href + '">' + cat.name + '</a>' +
              '</h3>' +
              '<p class="category-card__desc">' + cat.tagline + '</p>' +
              '<div class="category-card__foot">' +
                '<span class="category-card__price">From ' + formatINR(cat.startingPrice) + '</span>' +
                '<a class="category-card__arrow" href="' + href + '" aria-label="Explore ' + cat.name + '">' +
                  'Explore ' +
                  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>' +
                '</a>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function buildProductCard(product) {
    const href = SW.resolvePath(product.pagePath);
    const imgSrc = SW.resolvePath(product.image);
    const toppingsHtml = (product.toppings || [])
      .slice(0, 3)
      .map(function (t) {
        return '<span class="topping-chip">' + t + '</span>';
      })
      .join('');

    const oldPriceHtml = product.originalPrice
      ? '<span class="price-tag__old">' + formatINR(product.originalPrice) + '</span>'
      : '';

    return (
      '<article class="product-card" data-category="' + product.category + '" data-reveal>' +
        '<div class="product-card__media">' +
          '<a href="' + href + '">' +
            '<img class="product-card__img" src="' + imgSrc + '" alt="' + product.name + ' waffle" loading="lazy">' +
          '</a>' +
          '<div class="product-card__top-tags">' +
            '<span class="badge badge--gold">' + product.badge + '</span>' +
            '<span class="product-card__rating" aria-label="Rated ' + product.rating + ' out of 5">' +
              '★ ' + product.rating.toFixed(1) +
            '</span>' +
          '</div>' +
        '</div>' +
        '<div class="product-card__body">' +
          '<div class="product-card__meta">' +
            '<span class="veg-badge"><span class="veg-mark" aria-hidden="true"></span> Pure Veg</span>' +
            '<span>Fresh in ' + product.prepTime + '</span>' +
          '</div>' +
          '<h3 class="product-card__title">' +
            '<a href="' + href + '">' + product.name + '</a>' +
          '</h3>' +
          '<p class="product-card__desc">' + product.shortDesc + '</p>' +
          '<div class="product-card__chips">' + toppingsHtml + '</div>' +
          '<div class="product-card__footer">' +
            '<div class="price-tag">' +
              '<span class="price-tag__current">' + formatINR(product.price) + '</span>' +
              oldPriceHtml +
            '</div>' +
            '<button type="button" class="btn btn--primary btn--sm" data-add-tray="' + product.id + '">' +
              '+ Add to Tray' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderProductGrid(containerId, options) {
    const container = document.getElementById(containerId);
    const allProducts = (SW.data && SW.data.products) || [];
    if (!container || !allProducts.length) return;

    const opts = options || {};
    let list = allProducts.slice();

    if (opts.category && opts.category !== 'all') {
      list = list.filter(function (p) {
        return p.category === opts.category;
      });
    } else if (opts.featuredOnly) {
      list = list.filter(function (p) {
        return p.featured;
      });
    }

    if (opts.limit && list.length > opts.limit) {
      list = list.slice(0, opts.limit);
    }

    container.innerHTML = list.map(buildProductCard).join('');

    // Ensure freshly rendered cards become visible immediately
    if (SW.observeReveals) {
      SW.observeReveals(container);
    }

    container.querySelectorAll('[data-add-tray]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const productId = btn.getAttribute('data-add-tray');
        const product = allProducts.find(function (item) {
          return item.id === productId;
        });
        if (product && SW.tray) {
          SW.tray.add(product);
        }
      });
    });
  }

  function initFilterBar(filterContainerId, gridContainerId, options) {
    const bar = document.getElementById(filterContainerId);
    if (!bar) return;

    const buttons = bar.querySelectorAll('[data-filter]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filterVal = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        renderProductGrid(gridContainerId, {
          category: filterVal,
          featuredOnly: filterVal === 'all' ? Boolean(options && options.featuredOnly) : false,
          limit: options && options.limit ? options.limit : 4
        });
      });
    });
  }

  function initMenuCatalog() {
    const grid = document.getElementById('menu-catalog-grid');
    const filterBar = document.getElementById('menu-catalog-filter');
    const searchInput = document.getElementById('menu-search-input');
    const allProducts = (SW.data && SW.data.products) || [];
    if (!grid || !allProducts.length) return;

    let activeCategory = 'all';
    let query = '';

    function applyFilters() {
      let list = allProducts.slice();
      if (activeCategory !== 'all') {
        list = list.filter(function (p) {
          return p.category === activeCategory;
        });
      }
      if (query) {
        const q = query.toLowerCase();
        list = list.filter(function (p) {
          return (
            p.name.toLowerCase().indexOf(q) !== -1 ||
            p.shortDesc.toLowerCase().indexOf(q) !== -1 ||
            (p.toppings || []).join(' ').toLowerCase().indexOf(q) !== -1
          );
        });
      }

      if (!list.length) {
        grid.innerHTML =
          '<div class="empty-state" style="grid-column: 1 / -1;">' +
            '<p><strong>No waffles matched your filter.</strong> Try clearing your search or choosing another category.</p>' +
          '</div>';
        return;
      }

      grid.innerHTML = list.map(buildProductCard).join('');
      if (SW.observeReveals) SW.observeReveals(grid);

      grid.querySelectorAll('[data-add-tray]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const pid = btn.getAttribute('data-add-tray');
          const product = allProducts.find(function (item) {
            return item.id === pid;
          });
          if (product && SW.tray) SW.tray.add(product);
        });
      });
    }

    if (filterBar) {
      const buttons = filterBar.querySelectorAll('[data-filter]');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCategory = btn.getAttribute('data-filter');
          buttons.forEach(function (b) {
            b.classList.remove('is-active');
            b.setAttribute('aria-pressed', 'false');
          });
          btn.classList.add('is-active');
          btn.setAttribute('aria-pressed', 'true');
          applyFilters();
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        query = searchInput.value.trim();
        applyFilters();
      });
    }

    applyFilters();
  }

  function renderCombosGrid(containerId) {
    const container = document.getElementById(containerId);
    const combos = (SW.data && SW.data.combos) || [];
    if (!container || !combos.length) return;

    container.innerHTML = combos
      .map(function (combo) {
        const imgSrc = SW.resolvePath(combo.image);
        const chips = combo.includes
          .map(function (item) {
            return '<span class="topping-chip">' + item + '</span>';
          })
          .join('');
        const orderHref = SW.resolvePath('pages/customer/order-online.html');

        return (
          '<article class="product-card" data-reveal>' +
            '<div class="product-card__media">' +
              '<img class="product-card__img" src="' + imgSrc + '" alt="' + combo.name + '" loading="lazy">' +
              '<div class="product-card__top-tags">' +
                '<span class="badge badge--gold">' + combo.badge + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="product-card__body">' +
              '<div class="product-card__meta">' +
                '<span class="veg-badge"><span class="veg-mark" aria-hidden="true"></span> Pure Veg Box</span>' +
                '<span>Combo Pack</span>' +
              '</div>' +
              '<h3 class="product-card__title">' + combo.name + '</h3>' +
              '<p class="product-card__desc">' + combo.description + '</p>' +
              '<div class="product-card__chips">' + chips + '</div>' +
              '<div class="product-card__footer">' +
                '<div class="price-tag">' +
                  '<span class="price-tag__current">' + formatINR(combo.price) + '</span>' +
                  '<span class="price-tag__old">' + formatINR(combo.originalPrice) + '</span>' +
                '</div>' +
                '<div style="display:flex;gap:0.45rem;">' +
                  '<button type="button" class="btn btn--primary btn--sm" data-add-combo="' + combo.id + '">+ Add to Tray</button>' +
                  '<a class="btn btn--outline btn--sm" href="' + orderHref + '">Checkout</a>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    if (SW.observeReveals) SW.observeReveals(container);

    container.querySelectorAll('[data-add-combo]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cid = btn.getAttribute('data-add-combo');
        const combo = combos.find(function (c) {
          return c.id === cid;
        });
        if (combo && SW.tray) {
          SW.tray.add({ id: combo.id, name: combo.name, price: combo.price });
        }
      });
    });
  }

  function initProductDetailActions() {
    const allProducts = (SW.data && SW.data.products) || [];
    document.querySelectorAll('[data-add-product-detail]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pid = btn.getAttribute('data-add-product-detail');
        const product = allProducts.find(function (p) {
          return p.id === pid;
        });
        if (product && SW.tray) {
          SW.tray.add(product);
        }
      });
    });

    const relatedContainer = document.getElementById('related-products-grid');
    if (relatedContainer && relatedContainer.dataset.excludeId) {
      const excludeId = relatedContainer.dataset.excludeId;
      const related = allProducts
        .filter(function (p) {
          return p.id !== excludeId;
        })
        .slice(0, 4);
      relatedContainer.innerHTML = related.map(buildProductCard).join('');
      if (SW.observeReveals) SW.observeReveals(relatedContainer);
      relatedContainer.querySelectorAll('[data-add-tray]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const pid = btn.getAttribute('data-add-tray');
          const prod = allProducts.find(function (item) {
            return item.id === pid;
          });
          if (prod && SW.tray) SW.tray.add(prod);
        });
      });
    }
  }

  function initWaffleBuilder() {
    const studio = document.getElementById('waffle-builder-studio');
    if (!studio) return;

    const totalEl = document.getElementById('builder-total-price');
    const summaryListEl = document.getElementById('builder-summary-list');
    const addBtn = document.getElementById('builder-add-tray');

    function updateBuilder() {
      const options = studio.querySelectorAll('.builder-option');
      let total = 0;
      const chosen = [];

      options.forEach(function (label) {
        const input = label.querySelector('input');
        const isChecked = Boolean(input && input.checked);
        label.classList.toggle('is-selected', isChecked);
        if (isChecked) {
          const price = Number(input.dataset.price || 0);
          const name = input.dataset.name || input.value;
          total += price;
          chosen.push({ name: name, price: price });
        }
      });

      if (totalEl) totalEl.textContent = formatINR(total);
      if (summaryListEl) {
        summaryListEl.innerHTML = chosen
          .map(function (c) {
            return '<li>' + c.name + ' (+' + formatINR(c.price) + ')</li>';
          })
          .join('');
      }

      return { total: total, chosen: chosen };
    }

    studio.addEventListener('change', updateBuilder);

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        const state = updateBuilder();
        const label =
          'Custom Waffle (' +
          state.chosen
            .slice(0, 2)
            .map(function (c) {
              return c.name;
            })
            .join(' + ') +
          ')';
        if (SW.tray) {
          SW.tray.add({
            id: 'custom-' + Date.now(),
            name: label,
            price: state.total
          });
        }
      });
    }

    updateBuilder();
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initOrderOnlinePage() {
    const trayContainer = document.getElementById('order-tray-items');
    const subtotalEl = document.getElementById('order-subtotal');
    const deliveryEl = document.getElementById('order-delivery-charge');
    const grandTotalEl = document.getElementById('order-grand-total');
    const itemCountEl = document.getElementById('order-item-count');
    const clearBtn = document.getElementById('order-clear-tray');
    const form = document.getElementById('order-cod-form');
    const quickGrid = document.getElementById('order-quick-add-grid');
    const confirmSection = document.getElementById('order-confirmation-screen');
    const confirmDetailsEl = document.getElementById('order-confirmation-details');
    const editOrderBtn = document.getElementById('order-edit-btn');
    const printOrderBtn = document.getElementById('order-print-btn');
    const resetOrderBtn = document.getElementById('order-reset-btn');
    if (!trayContainer || !SW.tray) return;

    function renderTray() {
      const items = SW.tray.getItems();
      let subtotal = 0;
      let totalQty = 0;

      if (!items.length) {
        trayContainer.innerHTML =
          '<div class="empty-state">' +
            '<p><strong>Your waffle tray is currently empty.</strong></p>' +
            '<p style="margin-top:0.4rem;">Add warm waffles below or explore our full menu to start your Cash on Delivery (COD) order.</p>' +
          '</div>';
      } else {
        trayContainer.innerHTML = items
          .map(function (item) {
            const qty = Number(item.qty) || 1;
            const lineTotal = (Number(item.price) || 0) * qty;
            subtotal += lineTotal;
            totalQty += qty;
            return (
              '<div class="tray-item">' +
                '<div>' +
                  '<strong style="font-family:var(--font-display);font-size:1.1rem;color:var(--color-cocoa-900);">' + escapeHtml(item.name) + '</strong>' +
                  '<div style="font-size:0.85rem;color:var(--text-muted);">' + formatINR(item.price) + ' each · Subtotal: <strong>' + formatINR(lineTotal) + '</strong></div>' +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:0.75rem;">' +
                  '<div class="tray-qty">' +
                    '<button type="button" data-qty-dec="' + escapeHtml(item.id) + '" aria-label="Decrease quantity of ' + escapeHtml(item.name) + '">-</button>' +
                    '<span>' + qty + '</span>' +
                    '<button type="button" data-qty-inc="' + escapeHtml(item.id) + '" aria-label="Increase quantity of ' + escapeHtml(item.name) + '">+</button>' +
                  '</div>' +
                  '<button type="button" class="btn btn--ghost btn--sm" data-qty-remove="' + escapeHtml(item.id) + '">Remove</button>' +
                '</div>' +
              '</div>'
            );
          })
          .join('');
      }

      const deliveryCharge = subtotal === 0 || subtotal >= 200 ? 0 : 30;
      const grandTotal = subtotal + deliveryCharge;
      if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
      if (deliveryEl) deliveryEl.textContent = deliveryCharge === 0 ? 'FREE' : formatINR(deliveryCharge);
      if (grandTotalEl) grandTotalEl.textContent = formatINR(grandTotal);
      if (itemCountEl) itemCountEl.textContent = totalQty + (totalQty === 1 ? ' item' : ' items');

      trayContainer.querySelectorAll('[data-qty-inc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-qty-inc');
          const list = SW.tray.getItems();
          const target = list.find(function (i) { return i.id === id; });
          if (target) {
            target.qty += 1;
            SW.tray.saveItems(list);
            renderTray();
          }
        });
      });

      trayContainer.querySelectorAll('[data-qty-dec]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-qty-dec');
          let list = SW.tray.getItems();
          const target = list.find(function (i) { return i.id === id; });
          if (target) {
            target.qty -= 1;
            if (target.qty <= 0) {
              list = list.filter(function (i) { return i.id !== id; });
            }
            SW.tray.saveItems(list);
            renderTray();
          }
        });
      });

      trayContainer.querySelectorAll('[data-qty-remove]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-qty-remove');
          const list = SW.tray.getItems().filter(function (i) { return i.id !== id; });
          SW.tray.saveItems(list);
          renderTray();
        });
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        SW.tray.saveItems([]);
        if (confirmSection) confirmSection.hidden = true;
        renderTray();
        SW.toast('Waffle tray cleared');
      });
    }

    if (quickGrid) {
      renderProductGrid('order-quick-add-grid', { featuredOnly: true, limit: 4 });
      quickGrid.addEventListener('click', function (e) {
        if (e.target && e.target.closest('[data-add-tray]')) {
          setTimeout(renderTray, 20);
        }
      });
    }

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        const items = SW.tray.getItems();
        if (!items.length) {
          SW.toast('Please add at least one waffle to your tray before reviewing your order.');
          return;
        }

        const name = ((form.querySelector('#order-name') || {}).value || '').trim();
        const phone = ((form.querySelector('#order-phone') || {}).value || '').trim();
        const address = ((form.querySelector('#order-address') || {}).value || '').trim();
        const notes = ((form.querySelector('#order-notes') || {}).value || '').trim();

        if (!name || !phone || !address) {
          SW.toast('Please complete your name, phone number, and delivery address.');
          return;
        }

        let subtotal = 0;
        const rowsHtml = items
          .map(function (item) {
            const qty = Number(item.qty) || 1;
            const lineTotal = (Number(item.price) || 0) * qty;
            subtotal += lineTotal;
            return (
              '<tr>' +
                '<td><strong>' + escapeHtml(item.name) + '</strong></td>' +
                '<td>' + qty + '</td>' +
                '<td>' + formatINR(item.price) + '</td>' +
                '<td style="text-align:right;"><strong>' + formatINR(lineTotal) + '</strong></td>' +
              '</tr>'
            );
          })
          .join('');

        const deliveryCharge = subtotal >= 200 ? 0 : 30;
        const total = subtotal + deliveryCharge;
        const refCode = 'SW-PREVIEW-' + String(Date.now()).slice(-6);
        const nowStr = new Date().toLocaleString('en-IN');

        if (confirmDetailsEl) {
          confirmDetailsEl.innerHTML =
            '<div class="order-preview-meta">' +
              '<div><span>Preview Reference</span><strong>' + refCode + '</strong></div>' +
              '<div><span>Created Locally</span><strong>' + escapeHtml(nowStr) + '</strong></div>' +
              '<div><span>Payment Method</span><strong>Cash on Delivery (COD)</strong></div>' +
              '<div><span>Service Hours</span><strong>Open 24/7</strong></div>' +
            '</div>' +
            '<div class="order-preview-customer">' +
              '<p><strong>Customer Name:</strong> ' + escapeHtml(name) + '</p>' +
              '<p><strong>Phone Number:</strong> ' + escapeHtml(phone) + '</p>' +
              '<p><strong>Delivery Address:</strong> ' + escapeHtml(address) + '</p>' +
              '<p><strong>Order Notes:</strong> ' + (notes ? escapeHtml(notes) : 'None') + '</p>' +
            '</div>' +
            '<div class="order-table-wrap">' +
              '<table class="order-summary-table">' +
                '<thead>' +
                  '<tr><th>Item</th><th>Qty</th><th>Unit Price</th><th style="text-align:right;">Total</th></tr>' +
                '</thead>' +
                '<tbody>' + rowsHtml + '</tbody>' +
                '<tfoot>' +
                  '<tr><td colspan="3"><strong>Subtotal</strong></td><td style="text-align:right;">' + formatINR(subtotal) + '</td></tr>' +
                  '<tr><td colspan="3"><strong>Delivery Charge</strong></td><td style="text-align:right;">' + (deliveryCharge === 0 ? 'FREE' : formatINR(deliveryCharge)) + '</td></tr>' +
                  '<tr><td colspan="3"><strong>Total Payable on Delivery (COD)</strong></td><td style="text-align:right;"><strong class="order-grand-total">' + formatINR(total) + '</strong></td></tr>' +
                '</tfoot>' +
              '</table>' +
            '</div>';
        }

        if (confirmSection) {
          confirmSection.hidden = false;
          confirmSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        SW.toast('Local order preview ready — please review the summary below.');
      });
    }

    if (editOrderBtn && form) {
      editOrderBtn.addEventListener('click', function () {
        if (confirmSection) confirmSection.hidden = true;
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    if (printOrderBtn) {
      printOrderBtn.addEventListener('click', function () {
        global.print();
      });
    }

    if (resetOrderBtn && form) {
      resetOrderBtn.addEventListener('click', function () {
        SW.tray.saveItems([]);
        form.reset();
        if (confirmSection) confirmSection.hidden = true;
        renderTray();
        SW.toast('Order preview cleared and tray reset.');
      });
    }

    renderTray();
  }

  SW.products = {
    formatINR: formatINR,
    renderCategoryCards: renderCategoryCards,
    renderProductGrid: renderProductGrid,
    initFilterBar: initFilterBar,
    initMenuCatalog: initMenuCatalog,
    renderCombosGrid: renderCombosGrid,
    initProductDetailActions: initProductDetailActions,
    initWaffleBuilder: initWaffleBuilder,
    initOrderOnlinePage: initOrderOnlinePage
  };
})(window);
