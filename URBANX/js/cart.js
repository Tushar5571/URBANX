/* =====================================================
   cart.js – the shopping cart, saved in the browser (localStorage)

   IMPORTANT: this is a front-end only cart. Anyone can edit browser
   storage, so prices, coupons and stock are NOT secure here. We always
   look prices up from products.js instead of trusting saved prices, but
   the real checks must happen on a server (Phase 3).
   ===================================================== */

const Cart = (function () {
  const CART_KEY = 'urbanx_cart';
  const COUPON_KEY = 'urbanx_coupon';
  const FREE_SHIPPING_ABOVE = 1999;   // rupees
  const SHIPPING_FEE = 99;            // rupees

  // Coupons for the demo. (A real store keeps these on the server.)
  const COUPONS = {
    URBANX10: { type: 'percent', value: 10, min: 0, label: '10% off' },
    FLAT200:  { type: 'flat', value: 200, min: 1999, label: '₹200 off orders of ₹1,999 or more' }
  };

  /* ---- storage helpers: use localStorage, but keep working if it is blocked ---- */
  const memory = {};
  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return key in memory ? memory[key] : fallback;
    }
  }
  function write(key, value) {
    memory[key] = value;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked */ }
  }

  /* ---- basic cart actions ---- */
  function items() {
    const list = read(CART_KEY, []);
    return Array.isArray(list) ? list : [];
  }
  function save(list) {
    write(CART_KEY, list);
    updateBadge();
  }
  function keyOf(item) { return item.id + '|' + item.size + '|' + item.color; }

  function count() {
    return items().reduce(function (n, it) { return n + it.qty; }, 0);
  }

  // Updates the "Cart (n)" link in the header on every page.
  function updateBadge() {
    const link = document.querySelector('a[href="cart.html"][aria-label="Cart"]');
    if (link) link.textContent = 'Cart (' + count() + ')';
  }

  // Add a product. Returns { ok: true/false, message: '...' }
  function add(id, size, color, qty) {
    const p = typeof getProduct === 'function' ? getProduct(id) : null;
    if (!p) return { ok: false, message: 'Product not found.' };
    const stock = p.sizes[size];
    if (!stock) return { ok: false, message: 'That size is out of stock.' };
    if (p.colors.indexOf(color) === -1) return { ok: false, message: 'Please choose a colour.' };

    const list = items();
    const key = id + '|' + size + '|' + color;
    const existing = list.find(function (it) { return keyOf(it) === key; });
    const wanted = (existing ? existing.qty : 0) + qty;
    const finalQty = Math.min(wanted, stock);

    if (existing) existing.qty = finalQty;
    else list.push({ id: id, size: size, color: color, qty: finalQty });
    save(list);

    if (wanted > stock) {
      return { ok: true, message: 'Added. Only ' + stock + ' available in this size, so your cart is set to ' + stock + '.' };
    }
    return { ok: true, message: 'Added to your cart.' };
  }

  // Set the quantity of one cart line (never more than the stock, never below 1).
  function setQty(key, qty) {
    const list = items();
    const it = list.find(function (x) { return keyOf(x) === key; });
    if (!it) return;
    const p = getProduct(it.id);
    const max = p ? p.sizes[it.size] || 0 : 1;
    it.qty = Math.max(1, Math.min(Math.floor(qty) || 1, max));
    save(list);
  }

  function remove(key) {
    save(items().filter(function (it) { return keyOf(it) !== key; }));
  }

  function clear() { save([]); }

  /* ---- coupons ---- */
  function couponCode() { return read(COUPON_KEY, ''); }

  function applyCoupon(code) {
    const clean = String(code || '').trim().toUpperCase();
    if (!clean) return { ok: false, message: 'Please enter a coupon code.' };
    const c = COUPONS[clean];
    if (!c) return { ok: false, message: 'That coupon code is not valid.' };
    write(COUPON_KEY, clean);
    return { ok: true, message: 'Coupon ' + clean + ' applied: ' + c.label + '.' };
  }

  function removeCoupon() { write(COUPON_KEY, ''); }

  /* ---- totals: always priced from products.js ---- */
  function summary() {
    const lines = [];
    items().forEach(function (it) {
      const p = getProduct(it.id);
      if (!p) return;                                  // product no longer exists: skip it
      const max = p.sizes[it.size] || 0;
      const qty = Math.min(it.qty, max);
      if (qty < 1) return;                             // sold out since it was added
      lines.push({ key: keyOf(it), product: p, size: it.size, color: it.color, qty: qty, max: max,
                   unit: p.price, mrp: p.mrp, lineTotal: p.price * qty });
    });

    const subtotal = lines.reduce(function (s, l) { return s + l.lineTotal; }, 0);

    let discount = 0, couponNote = '';
    const code = couponCode();
    const c = COUPONS[code];
    if (c && subtotal > 0) {
      if (subtotal >= c.min) {
        discount = c.type === 'percent' ? Math.round(subtotal * c.value / 100) : c.value;
        discount = Math.min(discount, subtotal);
      } else {
        couponNote = 'Coupon ' + code + ' needs a cart of ₹' + c.min.toLocaleString('en-IN') + ' or more.';
      }
    }

    const afterDiscount = subtotal - discount;
    const shipping = subtotal === 0 ? 0 : (afterDiscount >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE);
    return {
      lines: lines, subtotal: subtotal, discount: discount, shipping: shipping,
      total: afterDiscount + shipping, couponCode: discount > 0 ? code : '', couponNote: couponNote,
      freeShippingAbove: FREE_SHIPPING_ABOVE
    };
  }

  // Keep the header count right if the cart is changed in another tab.
  window.addEventListener('storage', updateBadge);

  return {
    items: items, count: count, add: add, setQty: setQty, remove: remove, clear: clear,
    applyCoupon: applyCoupon, removeCoupon: removeCoupon, couponCode: couponCode,
    summary: summary, updateBadge: updateBadge
  };
})();
