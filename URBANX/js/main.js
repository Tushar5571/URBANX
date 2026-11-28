/* =====================================================
   main.js – small helpers used on every page
   (price format, stars, pop-up messages, wishlist, product card)
   Load order on each page: products.js (if needed) → cart.js → main.js → page script
   ===================================================== */

/* 1299 -> "₹1,299" */
function formatPrice(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

/* 4.4 -> "★★★★☆" */
function stars(rating) {
  const full = Math.max(0, Math.min(5, Math.round(rating)));
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

/* Percentage off, or 0 if there is no discount. */
function discountPercent(p) {
  return p.mrp > p.price ? Math.round((p.mrp - p.price) / p.mrp * 100) : 0;
}

/* Makes text safe to place inside HTML. */
function esc(text) {
  return String(text).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

/* ---------- Pop-up message ("toast") ---------- */
function showToast(message) {
  let region = document.getElementById('toast-region');
  if (!region) {
    region = document.createElement('div');
    region.id = 'toast-region';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    document.body.appendChild(region);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  region.appendChild(toast);
  setTimeout(function () { toast.remove(); }, 3500);
}

/* ---------- Wishlist (saved in the browser) ---------- */
const Wishlist = (function () {
  const KEY = 'urbanx_wishlist';
  let memory = [];
  function ids() {
    try {
      const list = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(list) ? list : memory;
    } catch (e) { return memory; }
  }
  function save(list) {
    memory = list;
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* storage blocked */ }
  }
  function has(id) { return ids().indexOf(id) !== -1; }
  function toggle(id) {
    const list = ids().slice();
    const i = list.indexOf(id);
    if (i === -1) list.push(id); else list.splice(i, 1);
    save(list);
    return i === -1;   // true if it was just added
  }
  return { ids: ids, has: has, toggle: toggle };
})();

/* Update every heart / wishlist button on the page to match the saved list. */
function syncWishButtons() {
  document.querySelectorAll('[data-wish]').forEach(function (btn) {
    const on = Wishlist.has(btn.getAttribute('data-wish'));
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.classList.toggle('active', on);
    if (btn.hasAttribute('data-wish-text')) {
      btn.textContent = on ? '♥ In Wishlist' : '♡ Add to Wishlist';
    } else {
      btn.textContent = on ? '♥' : '♡';
      btn.setAttribute('aria-label', on ? 'Remove from wishlist' : 'Add to wishlist');
    }
  });
}

/* One click listener for the whole page (works for buttons added later too). */
document.addEventListener('click', function (e) {
  const wish = e.target.closest('[data-wish]');
  if (wish) {
    const added = Wishlist.toggle(wish.getAttribute('data-wish'));
    syncWishButtons();
    showToast(added ? 'Saved to your wishlist.' : 'Removed from your wishlist.');
    document.dispatchEvent(new CustomEvent('wishlist:change'));
    return;
  }
  // Buttons that need the backend (Phase 3)
  const needsBackend = e.target.closest('button[data-needs-backend]');
  if (needsBackend) {
    showToast('This needs the backend, which comes in Phase 3. Nothing was saved.');
  }
});

/* Forms that need the backend: stop the page reloading and explain why. */
document.addEventListener('submit', function (e) {
  if (e.target.hasAttribute('data-needs-backend')) {
    e.preventDefault();
    showToast('This needs the backend, which comes in Phase 3. Nothing was sent.');
  }
});

/* ---------- Product card (used by shop, product page and account) ---------- */
/* The photo for a card. If p.images is 0, or the file is missing,
   nothing is drawn and the coloured placeholder block shows instead. */
function photoHTML(p, n, alt) {
  if (!p.images) return '';
  return '<img src="' + productImageUrl(p, n || 1) + '" alt="' + esc(alt || '') + '" loading="lazy" onerror="this.remove()">';
}

function productCard(p) {
  const off = discountPercent(p);
  const soldOut = totalStock(p) === 0;
  const badge = soldOut ? '<span class="badge badge-dark">Sold out</span>'
              : p.badge ? '<span class="badge' + (p.badge === 'Best Seller' ? ' badge-dark' : '') + '">' + esc(p.badge) + '</span>'
              : '';
  const price = formatPrice(p.price) + (off ? ' <s>' + formatPrice(p.mrp) + '</s> <em>' + off + '% off</em>' : '');
  return '' +
    '<article class="product-card">' +
      '<button class="wish" type="button" data-wish="' + p.id + '" aria-pressed="false" aria-label="Add to wishlist">♡</button>' +
      '<a href="product.html?id=' + encodeURIComponent(p.id) + '" class="product-link">' +
        '<div class="product-img ' + p.img + '">' + photoHTML(p, 1, '') + badge + '</div>' +
        '<p class="product-brand">' + esc(p.brand) + '</p>' +
        '<h3 class="product-name">' + esc(p.name) + '</h3>' +
        '<p class="rating">' + stars(p.rating) + ' <span>(' + p.reviews + ')</span></p>' +
        '<p class="product-price">' + price + '</p>' +
      '</a>' +
    '</article>';
}

/* ---------- Run on every page ---------- */
Cart.updateBadge();
syncWishButtons();
