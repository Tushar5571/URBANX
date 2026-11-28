/* =====================================================
   cart-page.js – shows the cart on cart.html
   ===================================================== */

(function () {
  const itemsEl = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const summaryEl = document.getElementById('cart-summary');
  const couponForm = document.getElementById('coupon-form');
  const couponInput = document.getElementById('coupon');
  const couponMsg = document.getElementById('coupon-msg');
  const note = document.getElementById('shipping-note');

  function render() {
    const s = Cart.summary();
    const empty = s.lines.length === 0;

    emptyEl.hidden = !empty;
    itemsEl.hidden = empty;
    summaryEl.hidden = empty;
    if (empty) return;

    itemsEl.innerHTML = s.lines.map(function (l) {
      const p = l.product;
      const off = l.mrp > l.unit;
      return '' +
        '<div class="cart-item" data-key="' + esc(l.key) + '">' +
          '<a href="product.html?id=' + encodeURIComponent(p.id) + '"><div class="product-img ' + p.img + '">' + photoHTML(p, 1, p.name) + '</div></a>' +
          '<div>' +
            '<h3><a href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a></h3>' +
            '<p class="meta">' + (l.size !== 'One Size' ? 'Size: ' + esc(l.size) + ' · ' : '') + 'Color: ' + esc(l.color) + '</p>' +
            '<div class="qty">' +
              '<button type="button" data-act="dec" aria-label="Decrease quantity of ' + esc(p.name) + '">−</button>' +
              '<input type="number" min="1" max="' + l.max + '" value="' + l.qty + '" aria-label="Quantity of ' + esc(p.name) + '">' +
              '<button type="button" data-act="inc" aria-label="Increase quantity of ' + esc(p.name) + '"' + (l.qty >= l.max ? ' disabled' : '') + '>+</button>' +
            '</div>' +
            (l.qty >= l.max ? '<p class="form-hint">Maximum available: ' + l.max + '</p>' : '') +
            '<p style="margin-top:12px"><button type="button" class="link-button" data-act="remove">Remove</button></p>' +
          '</div>' +
          '<p class="line-price">' + formatPrice(l.lineTotal) +
            (off ? '<small><s>' + formatPrice(l.mrp * l.qty) + '</s></small>' : '') + '</p>' +
        '</div>';
    }).join('');

    // Summary numbers
    document.getElementById('sum-subtotal').textContent = formatPrice(s.subtotal);
    document.getElementById('sum-shipping').textContent = s.shipping === 0 ? 'Free' : formatPrice(s.shipping);
    document.getElementById('sum-total').textContent = formatPrice(s.total);

    const discRow = document.getElementById('sum-discount-row');
    discRow.hidden = s.discount === 0;
    document.getElementById('sum-discount-label').textContent = 'Coupon (' + s.couponCode + ')';
    document.getElementById('sum-discount').textContent = '− ' + formatPrice(s.discount);
    document.getElementById('remove-coupon').hidden = s.discount === 0;

    if (s.couponNote) couponMsg.textContent = s.couponNote;

    // Tell the shopper how close they are to free shipping
    const gap = s.freeShippingAbove - (s.subtotal - s.discount);
    note.textContent = s.shipping === 0 ? 'You get free shipping on this order.'
      : 'Add ' + formatPrice(gap) + ' more for free shipping.';
  }

  /* ---- quantity buttons and remove (one listener for all lines) ---- */
  itemsEl.addEventListener('click', function (e) {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const row = btn.closest('.cart-item');
    const key = row.getAttribute('data-key');
    const input = row.querySelector('input');
    const current = parseInt(input.value, 10) || 1;
    if (btn.dataset.act === 'remove') { Cart.remove(key); showToast('Item removed from your cart.'); }
    if (btn.dataset.act === 'inc') Cart.setQty(key, current + 1);
    if (btn.dataset.act === 'dec') Cart.setQty(key, current - 1);
    render();
  });
  itemsEl.addEventListener('change', function (e) {
    if (e.target.tagName !== 'INPUT') return;
    Cart.setQty(e.target.closest('.cart-item').getAttribute('data-key'), parseInt(e.target.value, 10) || 1);
    render();
  });

  /* ---- coupon ---- */
  couponForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const result = Cart.applyCoupon(couponInput.value);
    couponMsg.textContent = result.message;
    couponMsg.className = 'form-hint ' + (result.ok ? 'msg-ok' : 'msg-error');
    if (result.ok) couponInput.value = '';
    render();
    if (result.ok) {
      // If the cart is too small for this coupon, render() shows why
      const s = Cart.summary();
      if (s.couponNote) { couponMsg.textContent = s.couponNote; couponMsg.className = 'form-hint msg-error'; }
    }
  });
  document.getElementById('remove-coupon').addEventListener('click', function () {
    Cart.removeCoupon();
    couponMsg.textContent = 'Coupon removed.';
    couponMsg.className = 'form-hint';
    render();
  });

  render();
})();
