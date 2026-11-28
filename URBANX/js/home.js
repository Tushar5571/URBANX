/* =====================================================
   home.js – fills the product sections on index.html
   from the same product list the shop uses (js/products.js)
   ===================================================== */

(function () {
  // New Arrivals: the 4 newest products
  const newest = PRODUCTS.slice().sort(function (a, b) { return b.added.localeCompare(a.added); }).slice(0, 4);

  // Trending Sneakers: the 4 most popular sneakers
  const sneakers = PRODUCTS.filter(function (p) { return p.group === 'Sneakers'; })
    .sort(function (a, b) { return b.popularity - a.popularity; }).slice(0, 4);

  // Best Sellers: products marked "Best Seller" in products.js
  const best = PRODUCTS.filter(function (p) { return p.badge === 'Best Seller'; }).slice(0, 4);

  function fill(id, list) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = list.map(productCard).join('');
  }
  fill('grid-new', newest);
  fill('grid-sneakers', sneakers);
  fill('grid-best', best);
  syncWishButtons();
})();
