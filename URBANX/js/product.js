/* =====================================================
   product.js – fills in product.html from the product id in the address
   e.g. product.html?id=heavyweight-black-hoodie
   ===================================================== */

(function () {
  const root = document.getElementById('product-root');
  const id = new URLSearchParams(location.search).get('id');
  const p = getProduct(id);

  if (!p) {
    root.innerHTML = '<div class="empty-state"><h2>Product not found</h2>' +
      '<p>We could not find that product. It may have been removed.</p>' +
      '<a href="shop.html" class="btn btn-dark">Back to shop</a></div>';
    return;
  }

  document.title = p.name + ' – URBANX';

  const sizeNames = Object.keys(p.sizes);
  let size = sizeNames.find(function (s) { return p.sizes[s] > 0; }) || '';   // first size that is in stock
  let color = p.colors[0];
  let qty = 1;

  const off = discountPercent(p);
  const hasSizes = !(sizeNames.length === 1 && sizeNames[0] === 'One Size');

  /* ---- photo thumbnails (plain blocks if there are no photos yet) ---- */
  let thumbsHTML = '';
  if (p.images > 1) {
    for (let i = 1; i <= p.images; i++) {
      thumbsHTML += '<button type="button" class="thumb' + (i === 1 ? ' active' : '') + '" data-n="' + i + '" aria-label="Show photo ' + i + ' of ' + p.images + '">' +
        '<img src="' + productImageUrl(p, i) + '" alt="" loading="lazy" onerror="this.remove()"></button>';
    }
  } else if (!p.images) {
    thumbsHTML = '<div></div><div></div><div></div><div></div>';
  }

  /* ---- build the page ---- */
  const sizeHTML = sizeNames.map(function (s) {
    const out = p.sizes[s] === 0;
    return '<label class="size-pick"><input type="radio" name="size" value="' + esc(s) + '"' +
      (out ? ' disabled' : '') + (s === size ? ' checked' : '') + '><span>' + esc(s) + '</span></label>';
  }).join('');

  const colorHTML = p.colors.map(function (c, i) {
    return '<label class="swatch"><input type="radio" name="color" value="' + c + '" aria-label="' + c + '"' +
      (i === 0 ? ' checked' : '') + '><span class="c-' + c.toLowerCase() + '"></span></label>';
  }).join('');

  root.innerHTML =
    '<p class="breadcrumb" style="margin-top:24px"><a href="index.html">Home</a> / ' +
      '<a href="shop.html?group=' + p.group + '">' + p.group + '</a> / ' + esc(p.category) + '</p>' +
    '<div class="pdp">' +
      '<div>' +
        '<div class="gallery-main ' + p.img + '" id="gallery-main"' + (p.images ? '' : ' role="img" aria-label="' + esc(p.name) + ' image"') + '>' +
          (p.images ? photoHTML(p, 1, p.name) : '') + '</div>' +
        '<div class="gallery-thumbs">' + thumbsHTML + '</div>' +
      '</div>' +
      '<div>' +
        '<p class="product-brand">' + esc(p.brand) + '</p>' +
        '<h1 class="pdp-title">' + esc(p.name) + '</h1>' +
        '<p class="rating">' + stars(p.rating) + ' <span>' + p.rating.toFixed(1) + ' (' + p.reviews + ' reviews)</span></p>' +
        '<p class="pdp-price">' + formatPrice(p.price) + (off ? ' <s>' + formatPrice(p.mrp) + '</s> <em>' + off + '% off</em>' : '') + '</p>' +
        '<p class="form-hint">Inclusive of all taxes.</p>' +
        '<div class="pdp-block">' +
          '<h3>' + (hasSizes ? 'Select Size' : 'Size') + '</h3>' +
          '<div class="size-options" role="radiogroup" aria-label="Size">' + sizeHTML + '</div>' +
          (sizeNames.some(function (s) { return p.sizes[s] === 0; }) ? '<p class="form-hint">Crossed-out sizes are out of stock.</p>' : '') +
        '</div>' +
        '<div class="pdp-block"><h3>Select Color</h3><div class="color-options" role="radiogroup" aria-label="Color">' + colorHTML + '</div>' +
          '<p class="form-hint" id="color-name">' + color + '</p></div>' +
        '<div class="pdp-block"><p id="stock-msg" class="stock-ok"></p></div>' +
        '<div class="pdp-block"><h3>Quantity</h3>' +
          '<div class="qty">' +
            '<button type="button" id="qty-dec" aria-label="Decrease quantity">−</button>' +
            '<input type="number" id="qty-input" value="1" min="1" aria-label="Quantity">' +
            '<button type="button" id="qty-inc" aria-label="Increase quantity">+</button>' +
          '</div></div>' +
        '<div class="pdp-actions">' +
          '<button type="button" class="btn btn-dark" id="add-btn">Add to Cart</button>' +
          '<button type="button" class="btn btn-outline" data-wish="' + p.id + '" data-wish-text aria-pressed="false">♡ Add to Wishlist</button>' +
        '</div>' +
        '<p class="form-hint" id="pdp-msg" role="status" style="margin-top:12px"></p>' +
        '<div class="pdp-block"><h3>Description</h3><p>' + esc(p.description) + '</p></div>' +
        '<ul class="pdp-info-list">' +
          '<li>Free shipping above ₹1,999 · Cash on Delivery available</li>' +
          '<li>Easy 7-day returns</li>' +
        '</ul>' +
      '</div>' +
    '</div>' +
    '<section class="reviews" aria-labelledby="reviews-title">' +
      '<h2 id="reviews-title" style="font-size:1.5rem;text-transform:uppercase;margin-bottom:8px">Customer Reviews</h2>' +
      '<p class="rating">' + stars(p.rating) + ' <span>' + p.rating.toFixed(1) + ' out of 5 · ' + p.reviews + ' reviews</span></p>' +
      '<div class="review"><div class="review-head"><strong>Sample Reviewer A</strong><span class="rating">★★★★★</span></div>' +
        '<p>Great quality and the fit is exactly as shown. Sample review text.</p><p class="review-meta">Sample review · real reviews will come with the backend</p></div>' +
      '<div class="review"><div class="review-head"><strong>Sample Reviewer B</strong><span class="rating">★★★★☆</span></div>' +
        '<p>Well made and comfortable. Sample review text.</p><p class="review-meta">Sample review · real reviews will come with the backend</p></div>' +
    '</section>';

  const $ = function (x) { return document.getElementById(x); };

  /* ---- keep the stock text, quantity box and button up to date ---- */
  function update() {
    const stock = size ? p.sizes[size] : 0;
    const msg = $('stock-msg');
    if (stock === 0) {
      msg.textContent = 'Out of stock';
      msg.className = 'stock-out';
    } else {
      msg.textContent = stock <= 5 ? 'In stock – only ' + stock + ' left' : 'In stock';
      msg.className = 'stock-ok';
    }
    qty = stock === 0 ? 1 : Math.max(1, Math.min(qty, stock));
    $('qty-input').value = qty;
    $('qty-input').max = stock || 1;
    $('qty-input').disabled = $('qty-dec').disabled = $('qty-inc').disabled = stock === 0;
    $('add-btn').disabled = stock === 0;
    $('add-btn').textContent = stock === 0 ? 'Out of Stock' : 'Add to Cart';
    $('color-name').textContent = color;
  }

  root.addEventListener('change', function (e) {
    if (e.target.name === 'size') size = e.target.value;
    if (e.target.name === 'color') color = e.target.value;
    $('pdp-msg').textContent = '';
    update();
  });
  $('qty-dec').addEventListener('click', function () { qty = Math.max(1, qty - 1); update(); });
  $('qty-inc').addEventListener('click', function () { qty += 1; update(); });
  $('qty-input').addEventListener('change', function () { qty = parseInt(this.value, 10) || 1; update(); });

  $('add-btn').addEventListener('click', function () {
    const result = Cart.add(p.id, size, color, qty);
    $('pdp-msg').innerHTML = esc(result.message) + (result.ok ? ' <a href="cart.html" style="text-decoration:underline">View cart</a>' : '');
    showToast(result.message);
  });

  // Clicking a thumbnail swaps the big photo
  root.addEventListener('click', function (e) {
    const thumb = e.target.closest('.thumb');
    if (!thumb) return;
    const main = $('gallery-main');
    main.innerHTML = photoHTML(p, thumb.getAttribute('data-n'), p.name);
    root.querySelectorAll('.thumb').forEach(function (t) { t.classList.toggle('active', t === thumb); });
  });

  update();
  syncWishButtons();

  /* ---- related products: same group first, then others ---- */
  const others = PRODUCTS.filter(function (x) { return x.id !== p.id; });
  const related = others.filter(function (x) { return x.group === p.group; })
    .concat(others.filter(function (x) { return x.group !== p.group; })).slice(0, 4);
  $('related-grid').innerHTML = related.map(productCard).join('');
  syncWishButtons();
})();
