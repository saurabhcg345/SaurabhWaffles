/**
 * SAURABH WAFFLES — Responsive Navigation Controller
 * Handles sticky header state, accessible desktop dropdowns,
 * and mobile slide-out drawer with keyboard & ARIA support.
 */
(function (global) {
  'use strict';

  const SW = (global.SaurabhWaffles = global.SaurabhWaffles || {});

  function initHeaderScroll(header) {
    if (!header) return;
    const onScroll = function () {
      header.classList.toggle('is-scrolled', global.scrollY > 18);
    };
    onScroll();
    global.addEventListener('scroll', onScroll, { passive: true });
  }

  function initDesktopDropdowns(header) {
    if (!header) return;
    const dropdownItems = Array.from(header.querySelectorAll('.nav-item.has-dropdown'));

    function closeAll(exceptItem) {
      dropdownItems.forEach(function (item) {
        if (item !== exceptItem) {
          item.classList.remove('is-open');
          const btn = item.querySelector('.nav-dropdown-toggle');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    dropdownItems.forEach(function (item) {
      const toggleBtn = item.querySelector('.nav-dropdown-toggle');
      let closeTimer = null;

      item.addEventListener('mouseenter', function () {
        if (closeTimer) clearTimeout(closeTimer);
        closeAll(item);
        item.classList.add('is-open');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
      });

      item.addEventListener('mouseleave', function () {
        closeTimer = setTimeout(function () {
          item.classList.remove('is-open');
          if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
        }, 120);
      });

      if (toggleBtn) {
        toggleBtn.addEventListener('click', function (event) {
          event.stopPropagation();
          const willOpen = !item.classList.contains('is-open');
          closeAll(willOpen ? item : null);
          item.classList.toggle('is-open', willOpen);
          toggleBtn.setAttribute('aria-expanded', String(willOpen));
        });
      }
    });

    document.addEventListener('click', function (event) {
      if (!header.contains(event.target)) {
        closeAll(null);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeAll(null);
      }
    });
  }

  function initMobileDrawer(header) {
    if (!header) return;
    const toggleBtn = header.querySelector('#mobile-nav-toggle');
    const closeBtn = header.querySelector('#mobile-nav-close');
    const drawer = header.querySelector('#mobile-nav-drawer');
    const backdrop = header.querySelector('#mobile-nav-backdrop');

    if (!toggleBtn || !drawer || !backdrop) return;

    function openDrawer() {
      backdrop.hidden = false;
      drawer.hidden = false;
      // Allow browser to apply display before transitioning transform
      global.requestAnimationFrame(function () {
        drawer.classList.add('is-open');
      });
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-drawer-open');
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-drawer-open');
      backdrop.hidden = true;
      setTimeout(function () {
        if (!drawer.classList.contains('is-open')) {
          drawer.hidden = true;
        }
      }, 280);
      toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    // Mobile submenu accordions
    const accordions = header.querySelectorAll('.mobile-nav__accordion');
    accordions.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sublist = btn.nextElementSibling;
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        if (sublist) {
          sublist.hidden = expanded;
        }
      });
    });
  }

  SW.navigation = {
    init: function () {
      const header = document.getElementById('site-header');
      initHeaderScroll(header);
      initDesktopDropdowns(header);
      initMobileDrawer(header);
    }
  };
})(window);
