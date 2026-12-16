/**
 * SAURABH WAFFLES — Menu Categories Data
 * Maps directly to the 6 category pages inside pages/menu/
 * All prices strictly in Indian Rupees (₹).
 */
(function (global) {
  'use strict';

  const SW = (global.SaurabhWaffles = global.SaurabhWaffles || {});
  SW.data = SW.data || {};

  SW.data.categories = [
    {
      id: 'classic-waffles',
      name: 'Classic Waffles',
      shortTitle: 'Classic',
      tagline: 'Golden, crisp edges with cloud-soft Belgian batter inside.',
      startingPrice: 129,
      itemCount: 6,
      badge: 'Timeless',
      pagePath: 'pages/menu/classic-waffles.html',
      image: 'assets/images/products/saurabh-special.jpg',
      accent: 'caramel'
    },
    {
      id: 'chocolate-waffles',
      name: 'Chocolate Waffles',
      shortTitle: 'Chocolate',
      tagline: 'Velvety Belgian dark, milk, and hazelnut chocolate pours.',
      startingPrice: 169,
      itemCount: 8,
      badge: 'Most Ordered',
      pagePath: 'pages/menu/chocolate-waffles.html',
      image: 'assets/images/products/nutella-crunch.jpg',
      accent: 'cocoa'
    },
    {
      id: 'signature-waffles',
      name: 'Signature Waffles',
      shortTitle: 'Signature',
      tagline: 'House creations crafted by Saurabh with praline & gelato.',
      startingPrice: 199,
      itemCount: 5,
      badge: 'Chef Crafted',
      pagePath: 'pages/menu/signature-waffles.html',
      image: 'assets/images/hero/hero-waffle.jpg',
      accent: 'gold'
    },
    {
      id: 'brownie-waffles',
      name: 'Brownie Waffles',
      shortTitle: 'Brownie',
      tagline: 'Warm fudge brownie chunks melted onto cocoa waffle pockets.',
      startingPrice: 189,
      itemCount: 4,
      badge: 'Rich Indulgence',
      pagePath: 'pages/menu/brownie-waffles.html',
      image: 'assets/images/products/brownie-blast.jpg',
      accent: 'cocoa'
    },
    {
      id: 'fruit-waffles',
      name: 'Fruit Waffles',
      shortTitle: 'Fruit & Cream',
      tagline: 'Fresh berries, whipped mascarpone, and ruby compote.',
      startingPrice: 179,
      itemCount: 5,
      badge: 'Fresh Pick',
      pagePath: 'pages/menu/fruit-waffles.html',
      image: 'assets/images/products/berry-bliss.jpg',
      accent: 'berry'
    },
    {
      id: 'waffle-combos',
      name: 'Waffle Combos',
      shortTitle: 'Combos',
      tagline: 'Sharing boxes, cold coffee pairings, and celebration packs.',
      startingPrice: 299,
      itemCount: 4,
      badge: 'Best Value',
      pagePath: 'pages/menu/waffle-combos.html',
      image: 'assets/images/hero/hero-waffle.jpg',
      accent: 'caramel'
    }
  ];
})(window);
