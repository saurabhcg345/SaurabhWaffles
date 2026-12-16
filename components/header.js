/**
 * SAURABH WAFFLES — Shared Header & Responsive Navigation Template
 * Works across root (index.html), depth-1 (pages/[page].html), and depth-2 (pages/[group]/[page].html)
 * without a backend or ES module CORS issues on file://.
 */
(function (global) {
  'use strict';

  const SW = (global.SaurabhWaffles = global.SaurabhWaffles || {});
  SW.components = SW.components || {};

  /**
   * Returns a path resolved relative to the current page's data-root.
   */
  function p(root, rel) {
    const cleanRoot = (root || '.').replace(/\/+$/, '');
    const cleanRel = rel.replace(/^\/+/, '');
    return cleanRoot === '.' ? './' + cleanRel : cleanRoot + '/' + cleanRel;
  }

  /**
   * Single source of truth for primary & nested navigation links.
   */
  SW.components.navConfig = [
    {
      id: 'home',
      label: 'Home',
      href: 'index.html'
    },
    {
      id: 'menu',
      label: 'Menu',
      href: 'pages/menu.html',
      children: [
        { label: 'Full Waffle Menu', href: 'pages/menu.html', desc: 'Explore all 30+ artisanal creations' },
        { label: 'Classic Waffles', href: 'pages/menu/classic-waffles.html', desc: 'Crisp Belgian & caramel classics' },
        { label: 'Chocolate Waffles', href: 'pages/menu/chocolate-waffles.html', desc: 'Belgian dark, milk & Nutella pours' },
        { label: 'Signature Waffles', href: 'pages/menu/signature-waffles.html', desc: 'Saurabh Special & sizzling platters' },
        { label: 'Brownie Waffles', href: 'pages/menu/brownie-waffles.html', desc: 'Warm fudge brownie indulgence' },
        { label: 'Fruit Waffles', href: 'pages/menu/fruit-waffles.html', desc: 'Fresh berries & mascarpone whip' },
        { label: 'Waffle Combos', href: 'pages/menu/waffle-combos.html', desc: 'Sharing boxes & cold coffee sets' },
        { label: 'Build Your Own Waffle', href: 'pages/customer/build-your-own-waffle.html', desc: 'Custom base, pour & crunch', highlight: true }
      ]
    },
    {
      id: 'story',
      label: 'Our Craft',
      href: 'pages/our-story.html',
      children: [
        { label: 'Our Story', href: 'pages/our-story.html', desc: 'From Ravet kitchen to Pune favourite' },
        { label: 'Our Ingredients', href: 'pages/our-ingredients.html', desc: 'Belgian cocoa, butter & fresh berries' },
        { label: 'Gallery', href: 'pages/gallery.html', desc: 'Inside our warm dessert café' },
        { label: 'Customer Reviews', href: 'pages/customer/reviews.html', desc: 'View sample layout and share your experience' }
      ]
    },
    {
      id: 'offers',
      label: 'Offers',
      href: 'pages/customer/offers.html'
    },
    {
      id: 'visit',
      label: 'Visit & Connect',
      href: 'pages/customer/find-store.html',
      children: [
        { label: 'Find Store — Ravet, Pune', href: 'pages/customer/find-store.html', desc: 'Sai Vista Society · Open 24/7 · 3 km delivery' },
        { label: 'Contact Us', href: 'pages/contact.html', desc: 'Call 9730318279 or email Saurabh Ganorkar' },
        { label: 'FAQs', href: 'pages/customer/faq.html', desc: 'Allergens, delivery & party orders' },
        { label: 'Franchise Enquiry', href: 'pages/customer/franchise-enquiry.html', desc: 'Partner with SAURABH WAFFLES' }
      ]
    }
  ];

  /**
   * Renders the shared header and mobile drawer into #site-header.
   */
  SW.components.renderHeader = function renderHeader(options) {
    const opts = options || {};
    const root = opts.root || '.';
    const activeSection = opts.section || 'home';
    const currentPage = opts.page || 'home';
    const target = document.getElementById('site-header');
    if (!target) return;

    const desktopItems = SW.components.navConfig
      .map(function (item) {
        const isActive = activeSection === item.id;
        const itemHref = p(root, item.href);

        if (!item.children || !item.children.length) {
          return (
            '<li class="nav-item">' +
              '<a class="nav-link' + (isActive ? ' is-active' : '') + '" href="' + itemHref + '"' +
              (isActive ? ' aria-current="page"' : '') + '>' + item.label + '</a>' +
            '</li>'
          );
        }

        const childLinks = item.children
          .map(function (child) {
            const childHref = p(root, child.href);
            return (
              '<a class="nav-dropdown__link' + (child.highlight ? ' is-highlight' : '') + '" href="' + childHref + '">' +
                '<span class="nav-dropdown__title">' + child.label + '</span>' +
                '<span class="nav-dropdown__desc">' + child.desc + '</span>' +
              '</a>'
            );
          })
          .join('');

        return (
          '<li class="nav-item has-dropdown" data-dropdown="' + item.id + '">' +
            '<div class="nav-link-group">' +
              '<a class="nav-link' + (isActive ? ' is-active' : '') + '" href="' + itemHref + '">' + item.label + '</a>' +
              '<button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-label="Toggle ' + item.label + ' submenu">' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
              '</button>' +
            '</div>' +
            '<div class="nav-dropdown" role="menu" aria-label="' + item.label + ' submenu">' +
              '<div class="nav-dropdown__grid">' + childLinks + '</div>' +
            '</div>' +
          '</li>'
        );
      })
      .join('');

    const mobileItems = SW.components.navConfig
      .map(function (item) {
        const itemHref = p(root, item.href);
        if (!item.children || !item.children.length) {
          return (
            '<li class="mobile-nav__item">' +
              '<a class="mobile-nav__link' + (activeSection === item.id ? ' is-active' : '') + '" href="' + itemHref + '">' + item.label + '</a>' +
            '</li>'
          );
        }

        const subLinks = item.children
          .map(function (child) {
            return (
              '<li><a class="mobile-nav__sublink' + (child.highlight ? ' is-highlight' : '') + '" href="' + p(root, child.href) + '">' + child.label + '</a></li>'
            );
          })
          .join('');

        return (
          '<li class="mobile-nav__item mobile-nav__item--group">' +
            '<button type="button" class="mobile-nav__accordion" aria-expanded="false">' +
              '<span>' + item.label + '</span>' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
            '</button>' +
            '<ul class="mobile-nav__sublist" hidden>' + subLinks + '</ul>' +
          '</li>'
        );
      })
      .join('');

    target.innerHTML =
      '<div class="header-promo" role="region" aria-label="Café highlights">' +
        '<div class="container header-promo__inner">' +
          '<p class="header-promo__text">' +
            '<span class="veg-dot" aria-hidden="true"></span>' +
            '100% Vegetarian Artisanal Waffles · Freshly Baked at <strong>Sai Vista Society, Ravet, Pune</strong>' +
          '</p>' +
          '<div class="header-promo__meta">' +
            '<span>Open 24/7</span>' +
            '<span aria-hidden="true">·</span>' +
            '<span>Free Delivery ₹200+ (3 km)</span>' +
            '<span aria-hidden="true">·</span>' +
            '<a href="tel:+919730318279" class="header-promo__link">Call: +91 97303 18279</a>' +
            '<span aria-hidden="true">·</span>' +
            '<a href="mailto:saurabh.c.ganorkar@gmail.com" class="header-promo__link">saurabh.c.ganorkar@gmail.com</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="header-main">' +
        '<div class="container header-main__inner">' +
          '<a class="brand-lockup" href="' + p(root, 'index.html') + '" aria-label="SAURABH WAFFLES — Home">' +
            '<img class="brand-lockup__mark" src="' + p(root, 'assets/icons/logo-mark.svg') + '" alt="" width="44" height="44">' +
            '<span class="brand-lockup__text">' +
              '<span class="brand-lockup__name">SAURABH WAFFLES</span>' +
              '<span class="brand-lockup__tag">Happiness, served warm.</span>' +
            '</span>' +
          '</a>' +
          '<nav class="primary-nav" aria-label="Primary navigation">' +
            '<ul class="nav-list">' + desktopItems + '</ul>' +
          '</nav>' +
          '<div class="header-actions">' +
            '<a class="tray-pill" href="' + p(root, 'pages/customer/order-online.html') + '" aria-label="View your waffle tray">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>' +
              '<span class="tray-pill__label">Tray</span>' +
              '<span class="tray-pill__count" id="header-tray-count">0</span>' +
            '</a>' +
            '<a class="btn btn--primary btn--sm header-order-btn" href="' + p(root, 'pages/customer/order-online.html') + '">' +
              'Order Online' +
            '</a>' +
            '<button type="button" class="nav-hamburger" id="mobile-nav-toggle" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav-drawer">' +
              '<span class="nav-hamburger__bar"></span>' +
              '<span class="nav-hamburger__bar"></span>' +
              '<span class="nav-hamburger__bar"></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="mobile-nav-backdrop" id="mobile-nav-backdrop" hidden></div>' +
      '<aside class="mobile-nav-drawer" id="mobile-nav-drawer" aria-label="Mobile navigation" aria-hidden="true" hidden>' +
        '<div class="mobile-nav-drawer__head">' +
          '<a class="brand-lockup brand-lockup--compact" href="' + p(root, 'index.html') + '">' +
            '<img class="brand-lockup__mark" src="' + p(root, 'assets/icons/logo-mark.svg') + '" alt="" width="36" height="36">' +
            '<span class="brand-lockup__text">' +
              '<span class="brand-lockup__name">SAURABH WAFFLES</span>' +
              '<span class="brand-lockup__tag">Ravet, Pune</span>' +
            '</span>' +
          '</a>' +
          '<button type="button" class="mobile-nav-close" id="mobile-nav-close" aria-label="Close navigation menu">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
          '</button>' +
        '</div>' +
        '<nav class="mobile-nav__body" aria-label="Mobile menu">' +
          '<ul class="mobile-nav__list">' + mobileItems + '</ul>' +
        '</nav>' +
        '<div class="mobile-nav-drawer__foot">' +
          '<a class="btn btn--primary btn--block" href="' + p(root, 'pages/customer/order-online.html') + '">Order Warm Waffles</a>' +
          '<a class="btn btn--outline btn--block" href="' + p(root, 'pages/customer/build-your-own-waffle.html') + '">Build Your Own Waffle</a>' +
          '<p class="mobile-nav-drawer__info">Open 24/7 · Sai Vista Society, Ravet, Pune · <a href="tel:+919730318279">9730318279</a> · <a href="mailto:saurabh.c.ganorkar@gmail.com">Email</a></p>' +
        '</div>' +
      '</aside>';

    target.dataset.renderedPage = currentPage;
  };
})(window);
