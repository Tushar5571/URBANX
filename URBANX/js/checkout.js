/* =====================================================
   checkout.js – order summary + form checks for checkout.html

   "Place Order" only CHECKS the form. It can't create an order yet,
   because orders need a backend and database (Phase 3).
   ===================================================== */

(function () {
  const s = Cart.summary();
  const wrap = document.getElementById('checkout-wrap');
  const emptyEl = document.getElementById('checkout-empty');

  if (s.lines.length === 0) {
    wrap.hidden = true;
    emptyEl.hidden = false;
    return;
  }

  /* ---- order summary ---- */
  document.getElementById('mini-items').innerHTML = s.lines.map(function (l) {
    return '<div class="mini-item"><span>' + esc(l.product.name) + ' (' +
      (l.size !== 'One Size' ? esc(l.size) + ', ' : '') + esc(l.color) + ') × ' + l.qty + '</span><span>' + formatPrice(l.lineTotal) + '</span></div>';
  }).join('');
  document.getElementById('sum-subtotal').textContent = formatPrice(s.subtotal);
  document.getElementById('sum-shipping').textContent = s.shipping === 0 ? 'Free' : formatPrice(s.shipping);
  document.getElementById('sum-total').textContent = formatPrice(s.total);
  const discRow = document.getElementById('sum-discount-row');
  discRow.hidden = s.discount === 0;
  document.getElementById('sum-discount-label').textContent = 'Coupon (' + s.couponCode + ')';
  document.getElementById('sum-discount').textContent = '− ' + formatPrice(s.discount);

  /* ---- show the new-address form only when "Add a new address" is chosen ---- */
  const newAddr = document.getElementById('new-address');
  const addrRadios = document.querySelectorAll('input[name="address"]');
  function toggleNewAddress() {
    const val = document.querySelector('input[name="address"]:checked').value;
    newAddr.hidden = val !== 'new';
  }
  addrRadios.forEach(function (r) { r.addEventListener('change', toggleNewAddress); });
  toggleNewAddress();

  /* ---- form checks ---- */
  const rules = [
    { id: 'name',  test: function (v) { return v.trim().length >= 2; },          msg: 'Enter your full name.' },
    { id: 'phone', test: function (v) { return /^[6-9]\d{9}$/.test(v.trim()); }, msg: 'Enter a valid 10-digit mobile number.' },
    { id: 'addr1', test: function (v) { return v.trim().length >= 5; },          msg: 'Enter your address.' },
    { id: 'city',  test: function (v) { return v.trim().length >= 2; },          msg: 'Enter your city.' },
    { id: 'pin',   test: function (v) { return /^\d{6}$/.test(v.trim()); },      msg: 'Enter a valid 6-digit PIN code.' },
    { id: 'state', test: function (v) { return v !== ''; },                      msg: 'Select your state.' }
  ];

  function setError(input, message) {
    let err = document.getElementById('err-' + input.id);
    if (!err) {
      err = document.createElement('p');
      err.id = 'err-' + input.id;
      err.className = 'field-error';
      input.insertAdjacentElement('afterend', err);
    }
    err.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    input.setAttribute('aria-describedby', err.id);
  }

  function validateNewAddress() {
    let firstBad = null;
    rules.forEach(function (r) {
      const input = document.getElementById(r.id);
      const ok = r.test(input.value);
      setError(input, ok ? '' : r.msg);
      if (!ok && !firstBad) firstBad = input;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  const msg = document.getElementById('order-msg');
  document.getElementById('place-order').addEventListener('click', function () {
    msg.className = 'form-hint';
    msg.textContent = '';
    const useNew = document.querySelector('input[name="address"]:checked').value === 'new';
    if (useNew && !validateNewAddress()) {
      msg.className = 'form-hint msg-error';
      msg.textContent = 'Please fix the highlighted fields.';
      return;
    }
    msg.className = 'form-hint msg-ok';
    msg.textContent = 'Your details look good. Orders cannot be placed yet: that needs the backend (Phase 3). Nothing was saved or charged.';
  });
})();
