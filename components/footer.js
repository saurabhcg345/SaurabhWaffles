/**
 * SAURABH WAFFLES — Shared Footer Component
 * Renders consistent café branding, 4-column sitemap across all 31 pages,
 * Pune store details, Indian Rupee (₹) notice, and legal links.
 */
(function (global) {
  'use strict';

  const SW = (global.SaurabhWaffles = global.SaurabhWaffles || {});
  SW.components = SW.components || {};

  function p(root, rel) {
    const cleanRoot = (root || '.').replace(/\/+$/, '');
    const cleanRel = rel.replace(/^\/+/, '');
    return cleanRoot === '.' ? './' + cleanRel : cleanRoot + '/' + cleanRel;
  }

  SW.components.renderFooter = function renderFooter(options) {
    const opts = options || {};
    const root = opts.root || '.';
    const target = document.getElementById('site-footer');
    if (!target) return;

    const year = new Date().getFullYear();

    target.innerHTML =
      '<div class="footer-top-accent" aria-hidden="true"></div>' +
      '<div class="container footer-main">' +
        '<div class="footer-brand">' +
          '<a class="brand-lockup brand-lockup--inverse" href="' + p(root, 'index.html') + '">' +
            '<img class="brand-lockup__mark" src="' + p(root, 'assets/icons/logo-mark.svg') + '" alt="" width="46" height="46">' +
            '<span class="brand-lockup__text">' +
              '<span class="brand-lockup__name">SAURABH WAFFLES</span>' +
              '<span class="brand-lockup__tag">Happiness, served warm.</span>' +
            '</span>' +
          '</a>' +
          '<p class="footer-brand__desc">' +
            'Handcrafted 100% vegetarian Belgian waffles baked to crisp golden perfection and finished with velvety Belgian chocolate, house salted caramel, and fresh seasonal fruit.' +
          '</p>' +
          '<div class="footer-contact-card">' +
            '<p class="footer-contact-card__row">' +
              '<strong>Visit Café:</strong> Sai Vista Society, Ravet, Pune' +
            '</p>' +
            '<p class="footer-contact-card__row">' +
              '<strong>Phone:</strong> <a href="tel:+919730318279">+91 97303 18279</a>' +
            '</p>' +
            '<p class="footer-contact-card__row">' +
              '<strong>Email:</strong> <a href="mailto:saurabh.c.ganorkar@gmail.com">saurabh.c.ganorkar@gmail.com</a>' +
            '</p>' +
            '<p class="footer-contact-card__row">' +
              '<strong>Hours &amp; Delivery:</strong> Open 24/7 · Cash on Delivery Only · 3 km radius (Free ₹200+, ₹30 below ₹200)' +
            '</p>' +
          '</div>' +
        '</div>' +

        '<div class="footer-columns">' +
          '<div class="footer-col">' +
            '<h2 class="footer-col__title">Waffle Menu</h2>' +
            '<ul class="footer-links">' +
              '<li><a href="' + p(root, 'pages/menu.html') + '">All Waffles Menu</a></li>' +
              '<li><a href="' + p(root, 'pages/menu/classic-waffles.html') + '">Classic Waffles</a></li>' +
              '<li><a href="' + p(root, 'pages/menu/chocolate-waffles.html') + '">Chocolate Waffles</a></li>' +
              '<li><a href="' + p(root, 'pages/menu/signature-waffles.html') + '">Signature Waffles</a></li>' +
              '<li><a href="' + p(root, 'pages/menu/brownie-waffles.html') + '">Brownie Waffles</a></li>' +
              '<li><a href="' + p(root, 'pages/menu/fruit-waffles.html') + '">Fruit Waffles</a></li>' +
              '<li><a href="' + p(root, 'pages/menu/waffle-combos.html') + '">Waffle Combos</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="footer-col">' +
            '<h2 class="footer-col__title">Signatures &amp; Craft</h2>' +
            '<ul class="footer-links">' +
              '<li><a href="' + p(root, 'pages/products/saurabh-special.html') + '">Saurabh Special</a></li>' +
              '<li><a href="' + p(root, 'pages/products/nutella-crunch.html') + '">Nutella Crunch</a></li>' +
              '<li><a href="' + p(root, 'pages/products/brownie-blast.html') + '">Brownie Blast</a></li>' +
              '<li><a href="' + p(root, 'pages/products/berry-bliss.html') + '">Berry Bliss</a></li>' +
              '<li><a href="' + p(root, 'pages/our-story.html') + '">Our Story</a></li>' +
              '<li><a href="' + p(root, 'pages/our-ingredients.html') + '">Our Ingredients</a></li>' +
              '<li><a href="' + p(root, 'pages/gallery.html') + '">Café Gallery</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="footer-col">' +
            '<h2 class="footer-col__title">Customer &amp; Café</h2>' +
            '<ul class="footer-links">' +
              '<li><a href="' + p(root, 'pages/customer/order-online.html') + '">Order Online</a></li>' +
              '<li><a href="' + p(root, 'pages/customer/build-your-own-waffle.html') + '">Build Your Own Waffle</a></li>' +
              '<li><a href="' + p(root, 'pages/customer/offers.html') + '">Seasonal Offers</a></li>' +
              '<li><a href="' + p(root, 'pages/customer/find-store.html') + '">Find Store (Ravet)</a></li>' +
              '<li><a href="' + p(root, 'pages/customer/reviews.html') + '">Guest Reviews</a></li>' +
              '<li><a href="' + p(root, 'pages/customer/faq.html') + '">FAQs</a></li>' +
              '<li><a href="' + p(root, 'pages/customer/franchise-enquiry.html') + '">Franchise Enquiry</a></li>' +
              '<li><a href="' + p(root, 'pages/contact.html') + '">Contact Us</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="footer-bottom">' +
        '<div class="container footer-bottom__inner">' +
          '<p class="footer-bottom__copy">' +
            '&copy; ' + year + ' SAURABH WAFFLES · Saurabh Ganorkar, Ravet, Pune. All prices listed in INR (&#8377;).' +
          '</p>' +
          '<div class="footer-bottom__legal">' +
            '<a href="' + p(root, 'pages/legal/privacy-policy.html') + '">Privacy Policy</a>' +
            '<span aria-hidden="true">·</span>' +
            '<a href="' + p(root, 'pages/legal/terms-and-conditions.html') + '">Terms &amp; Conditions</a>' +
          '</div>' +
        '</div>' +
      '</div>';
  };
})(window);
