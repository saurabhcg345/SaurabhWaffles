/**
 * SAURABH WAFFLES — Signature Products & Combos Catalogue
 * Maps directly to the 10 product detail pages inside pages/products/
 * Currency: Indian Rupees (₹) ONLY.
 */
(function (global) {
  'use strict';

  const SW = (global.SaurabhWaffles = global.SaurabhWaffles || {});
  SW.data = SW.data || {};

  SW.data.products = [
    {
      id: 'saurabh-special',
      name: 'Saurabh Special',
      category: 'signature-waffles',
      categoryLabel: 'Signature Waffles',
      price: 229,
      originalPrice: 259,
      rating: 4.9,
      reviewsCount: 312,
      prepTime: '8 mins',
      isVeg: true,
      featured: true,
      badge: 'House Signature',
      shortDesc:
        'Crisp golden Belgian waffle crowned with vanilla bean gelato, warm Belgian milk chocolate, caramel gold drizzle, and roasted almond praline.',
      longDesc:
        'Crafted by Saurabh Ganorkar as our signature café centrepiece, this warm double-pocket Belgian waffle balances crisp caramelized edges with velvety Belgian milk chocolate, house salted caramel gold, a scoop of creamy vanilla bean gelato, and hand-crushed roasted almond praline.',
      toppings: ['Vanilla Gelato', 'Milk Chocolate', 'Caramel Gold', 'Almond Praline'],
      ingredients: [
        '12-hour rested 100% vegetarian Belgian waffle batter',
        'Cultured dairy butter & pearl sugar',
        'Tempered Belgian milk chocolate couverture',
        'House-simmered salted caramel gold',
        'Madagascar vanilla bean gelato scoop',
        'Roasted almond & hazelnut praline crunch'
      ],
      allergens: 'Contains dairy, wheat (gluten), soy lecithin, and tree nuts (almonds, hazelnuts).',
      image: 'assets/images/products/saurabh-special.jpg',
      pagePath: 'pages/products/saurabh-special.html'
    },
    {
      id: 'nutella-crunch',
      name: 'Nutella Crunch',
      category: 'chocolate-waffles',
      categoryLabel: 'Chocolate Waffles',
      price: 199,
      originalPrice: null,
      rating: 4.9,
      reviewsCount: 284,
      prepTime: '6 mins',
      isVeg: true,
      featured: true,
      badge: 'Bestseller',
      shortDesc:
        'Generously coated in warm hazelnut Nutella spread, toasted Piedmont hazelnuts, crispy feuilletine wafer flakes, and cocoa nibs.',
      longDesc:
        'Our most-ordered chocolate indulgence across Ravet. Baked crisp on cast iron and finished immediately with warmed hazelnut-cocoa Nutella spread, roasted chopped hazelnuts, delicate feuilletine wafer crunch, and dark chocolate curls.',
      toppings: ['Nutella Spread', 'Roasted Hazelnuts', 'Wafer Crunch'],
      ingredients: [
        'Golden 100% vegetarian Belgian batter',
        'Warm Nutella hazelnut cocoa spread',
        'Toasted crushed hazelnuts',
        'Crispy feuilletine wafer flakes',
        'Fine dark chocolate shavings'
      ],
      allergens: 'Contains dairy, wheat (gluten), soy, and tree nuts (hazelnuts).',
      image: 'assets/images/products/nutella-crunch.jpg',
      pagePath: 'pages/products/nutella-crunch.html'
    },
    {
      id: 'brownie-blast',
      name: 'Brownie Blast',
      category: 'brownie-waffles',
      categoryLabel: 'Brownie Waffles',
      price: 219,
      originalPrice: 249,
      rating: 4.8,
      reviewsCount: 196,
      prepTime: '8 mins',
      isVeg: true,
      featured: true,
      badge: 'Double Cocoa',
      shortDesc:
        'Dark cocoa waffle layered with warm house-baked fudge brownie cubes, 54% Belgian dark ganache, and salted caramel ribbons.',
      longDesc:
        'Built for serious chocolate lovers: a rich Dutch-process cocoa waffle base layered with warm eggless fudge brownie chunks, glossy 54% Belgian dark chocolate ganache, and delicate salted caramel gold ribbons.',
      toppings: ['Fudge Brownie', 'Dark Ganache', 'Salted Caramel'],
      ingredients: [
        'Dutch-process dark cocoa waffle batter',
        'Warm eggless fudge brownie cubes',
        '54% Belgian dark chocolate ganache',
        'House salted caramel gold drizzle',
        'Dark cocoa nib garnish'
      ],
      allergens: 'Contains dairy, wheat (gluten), and soy lecithin. Prepared in a kitchen handling tree nuts.',
      image: 'assets/images/products/brownie-blast.jpg',
      pagePath: 'pages/products/brownie-blast.html'
    },
    {
      id: 'berry-bliss',
      name: 'Berry Bliss',
      category: 'fruit-waffles',
      categoryLabel: 'Fruit Waffles',
      price: 189,
      originalPrice: null,
      rating: 4.8,
      reviewsCount: 148,
      prepTime: '7 mins',
      isVeg: true,
      featured: true,
      badge: 'Fresh Seasonal',
      shortDesc:
        'Light buttermilk waffle topped with whipped vanilla mascarpone cream, Mahabaleshwar strawberries, blueberries, and slow-simmered berry compote.',
      longDesc:
        'Bright, balanced, and refreshing. A crisp vanilla-butter waffle crowned with airy whipped mascarpone cream, fresh sliced strawberries, plump blueberries, and our slow-simmered ruby berry compote.',
      toppings: ['Mascarpone Cream', 'Fresh Strawberries', 'Blueberry Compote'],
      ingredients: [
        'Light vanilla buttermilk waffle batter',
        'Whipped vanilla mascarpone cream',
        'Fresh sliced strawberries & blueberries',
        'House ruby mixed-berry compote',
        'Fine icing sugar dusting'
      ],
      allergens: 'Contains dairy and wheat (gluten).',
      image: 'assets/images/products/berry-bliss.jpg',
      pagePath: 'pages/products/berry-bliss.html'
    },
    {
      id: 'belgian-classic',
      name: 'Belgian Classic',
      category: 'classic-waffles',
      categoryLabel: 'Classic Waffles',
      price: 139,
      originalPrice: null,
      rating: 4.7,
      reviewsCount: 220,
      prepTime: '5 mins',
      isVeg: true,
      featured: false,
      badge: 'Pure Classic',
      shortDesc:
        'Authentic pearl-sugar golden waffle served warm with cultured butter and pure amber maple-caramel drizzle.',
      longDesc:
        'Where pure craft shines without disguise. Crisp caramelized pockets baked from rested vanilla-butter batter, brushed with warm cultured butter and served with golden amber syrup.',
      toppings: ['Cultured Butter', 'Warm Amber Syrup', 'Icing Dust'],
      ingredients: [
        '12-hour rested Belgian batter with pearl sugar',
        'Cultured unsalted butter',
        'Pure amber maple-caramel syrup',
        'Madagascar vanilla bean infusion',
        'Light icing sugar finish'
      ],
      allergens: 'Contains dairy and wheat (gluten).',
      image: 'assets/images/hero/hero-waffle.jpg',
      pagePath: 'pages/products/belgian-classic.html'
    },
    {
      id: 'caramel-crunch',
      name: 'Caramel Crunch',
      category: 'classic-waffles',
      categoryLabel: 'Classic Waffles',
      price: 169,
      originalPrice: null,
      rating: 4.8,
      reviewsCount: 175,
      prepTime: '6 mins',
      isVeg: true,
      featured: false,
      badge: 'Salted Gold',
      shortDesc:
        'House-cooked salted butter caramel poured over crisp pockets with caramelized biscuit crumbs and toasted butterscotch bits.',
      longDesc:
        'Golden comfort with a satisfying snap. Warm Belgian pockets glazed in kettle-cooked salted butter caramel, caramelized spiced biscuit crumble, and crunchy butterscotch pearls.',
      toppings: ['Salted Caramel', 'Biscoff Crumble', 'Butterscotch Pearls'],
      ingredients: [
        'Crisp golden Belgian waffle base',
        'House-cooked salted butter caramel',
        'Caramelized spiced biscuit crumble',
        'Crunchy butterscotch pearls',
        'Warm whipped cream dollop'
      ],
      allergens: 'Contains dairy, wheat (gluten), and soy.',
      image: 'assets/images/products/caramel-crunch.jpg',
      pagePath: 'pages/products/caramel-crunch.html'
    },
    {
      id: 'dark-chocolate-delight',
      name: 'Dark Chocolate Delight',
      category: 'chocolate-waffles',
      categoryLabel: 'Chocolate Waffles',
      price: 189,
      originalPrice: null,
      rating: 4.9,
      reviewsCount: 203,
      prepTime: '6 mins',
      isVeg: true,
      featured: false,
      badge: '70% Cocoa',
      shortDesc:
        'Single-origin bittersweet dark chocolate ganache melted over a crisp cocoa batter base with dark chocolate curls.',
      longDesc:
        'For purists who prefer deep roasted cocoa over heavy sweetness. A crisp chocolate waffle coated in silky 70% dark chocolate couverture ganache and finished with crisp cocoa curls.',
      toppings: ['70% Dark Ganache', 'Cocoa Dust', 'Chocolate Curls'],
      ingredients: [
        'Roasted cocoa 100% vegetarian waffle base',
        '70% dark chocolate couverture ganache',
        'Dutched dark cocoa dusting',
        'Hand-shaved dark chocolate curls'
      ],
      allergens: 'Contains dairy, wheat (gluten), and soy lecithin.',
      image: 'assets/images/products/brownie-blast.jpg',
      pagePath: 'pages/products/dark-chocolate-delight.html'
    },
    {
      id: 'oreo-overload',
      name: 'Oreo Overload',
      category: 'chocolate-waffles',
      categoryLabel: 'Chocolate Waffles',
      price: 179,
      originalPrice: null,
      rating: 4.7,
      reviewsCount: 162,
      prepTime: '6 mins',
      isVeg: true,
      featured: false,
      badge: 'Fan Favourite',
      shortDesc:
        'Crushed chocolate sandwich cookies folded over white & milk chocolate drizzles with a cloud of cookies-and-cream whip.',
      longDesc:
        'Playful crunch in every bite. Warm golden-cocoa pockets draped in smooth white and Belgian milk chocolate, generously showered with crushed chocolate cookies and light vanilla cream.',
      toppings: ['Crushed Cookies', 'White Chocolate', 'Milk Chocolate'],
      ingredients: [
        'Crisp chocolate-swirl Belgian waffle',
        'Belgian white & milk chocolate sauces',
        'Crushed chocolate sandwich cookies',
        'Cookies-and-cream vanilla whip'
      ],
      allergens: 'Contains dairy, wheat (gluten), and soy.',
      image: 'assets/images/products/nutella-crunch.jpg',
      pagePath: 'pages/products/oreo-overload.html'
    },
    {
      id: 'sizzling-chocolate',
      name: 'Sizzling Chocolate',
      category: 'signature-waffles',
      categoryLabel: 'Signature Waffles',
      price: 249,
      originalPrice: 279,
      rating: 4.9,
      reviewsCount: 241,
      prepTime: '9 mins',
      isVeg: true,
      featured: false,
      badge: 'Dine-In Showstopper',
      shortDesc:
        'Served sizzling with molten dark chocolate sauce poured tableside over warm waffle, vanilla gelato, and roasted cashews.',
      longDesc:
        'Our signature theatrical dessert platter at Sai Vista Society. A warm chocolate-brownie waffle meets chilled vanilla bean gelato, toasted cashew crunch, and sizzling molten Belgian chocolate poured fresh.',
      toppings: ['Molten Chocolate', 'Vanilla Gelato', 'Roasted Cashews'],
      ingredients: [
        'Warm chocolate Belgian waffle',
        'Molten Belgian dark & milk chocolate sauce',
        'Chilled vanilla bean gelato',
        'Toasted roasted cashew & almond slivers',
        'Fudge crumble garnish'
      ],
      allergens: 'Contains dairy, wheat (gluten), soy, and tree nuts (cashews, almonds).',
      image: 'assets/images/products/brownie-blast.jpg',
      pagePath: 'pages/products/sizzling-chocolate.html'
    },
    {
      id: 'strawberry-dream',
      name: 'Strawberry Dream',
      category: 'fruit-waffles',
      categoryLabel: 'Fruit Waffles',
      price: 185,
      originalPrice: null,
      rating: 4.8,
      reviewsCount: 134,
      prepTime: '7 mins',
      isVeg: true,
      featured: false,
      badge: 'Berry Sweet',
      shortDesc:
        'Velvety white chocolate ribbons paired with fresh sliced strawberries and light vanilla cream on a golden waffle.',
      longDesc:
        'Inspired by classic Pune strawberry-and-cream indulgence. Fresh sweet strawberries layered over a warm golden waffle with silky Belgian white chocolate ribbons and airy whipped cream.',
      toppings: ['Fresh Strawberries', 'White Chocolate', 'Whipped Cream'],
      ingredients: [
        'Warm golden vanilla Belgian waffle',
        'Fresh sliced strawberries',
        'Belgian white chocolate drizzle',
        'Light vanilla whipped cream',
        'Strawberry glaze finish'
      ],
      allergens: 'Contains dairy, wheat (gluten), and soy lecithin.',
      image: 'assets/images/products/berry-bliss.jpg',
      pagePath: 'pages/products/strawberry-dream.html'
    }
  ];

  SW.data.combos = [
    {
      id: 'combo-duo-box',
      name: 'Ravet Duo Waffle Box',
      badge: 'Best for Two',
      price: 369,
      originalPrice: 418,
      description: 'Pick any 1 Classic or Fruit Waffle + 1 Chocolate Waffle (Nutella Crunch or Dark Chocolate Delight) packed warm.',
      includes: ['1× Chocolate Waffle', '1× Classic / Fruit Waffle', 'Extra Caramel Dip'],
      image: 'assets/images/hero/hero-waffle.jpg'
    },
    {
      id: 'combo-squad-four',
      name: 'Celebration Squad Box (4 Waffles)',
      badge: 'Party Favourite',
      price: 699,
      originalPrice: 826,
      description: 'Four crowd-pleasing signature halves/fulls curated for society get-togethers: Saurabh Special, Nutella Crunch, Brownie Blast & Berry Bliss.',
      includes: ['Saurabh Special', 'Nutella Crunch', 'Brownie Blast', 'Berry Bliss'],
      image: 'assets/images/products/saurabh-special.jpg'
    },
    {
      id: 'combo-chocolate-lovers',
      name: 'Triple Cocoa Indulgence Pack',
      badge: 'Chocolate Lovers',
      price: 549,
      originalPrice: 607,
      description: 'Three rich chocolate creations featuring Brownie Blast, Dark Chocolate Delight, and Oreo Overload.',
      includes: ['Brownie Blast', 'Dark Chocolate Delight', 'Oreo Overload'],
      image: 'assets/images/products/brownie-blast.jpg'
    },
    {
      id: 'combo-caramel-date',
      name: 'Golden Caramel & Berry Pair',
      badge: 'Light & Crisp',
      price: 329,
      originalPrice: 358,
      description: 'A balanced sweet-and-tart pairing of Caramel Crunch and Berry Bliss, crafted for effortless sharing.',
      includes: ['Caramel Crunch', 'Berry Bliss', 'Whipped Cream Side'],
      image: 'assets/images/products/berry-bliss.jpg'
    }
  ];
})(window);
