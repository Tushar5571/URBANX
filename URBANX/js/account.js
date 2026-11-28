/* =====================================================
   account.js – shows the saved wishlist on account.html
   (The rest of the account page is sample content until Phase 3.)
   ===================================================== */

(function () {
  const grid = document.getElementById('wishlist-grid');
  const empty = document.getElementById('wishlist-empty');

  function render() {
    const saved = Wishlist.ids().map(getProduct).filter(Boolean);
    grid.innerHTML = saved.map(productCard).join('');
    grid.hidden = saved.length === 0;
    empty.hidden = saved.length !== 0;
    syncWishButtons();
  }

  document.addEventListener('wishlist:change', render);
  render();
})();
