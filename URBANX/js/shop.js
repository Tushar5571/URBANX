/* =====================================================
   shop.js – search, filters, sorting and pages for shop.html
   ===================================================== */

(function () {
  const PAGE_SIZE = 6;                       // products per page

  const grid = document.getElementById('product-grid');
  const countEl = document.getElementById('result-count');
  const pagination = document.getElementById('pagination');
  const form = document.getElementById('filter-form');
  const search = document.getElementById('shop-search');
  const sort = document.getElementById('sort');
  const titleEl = document.getElementById('shop-title');
  const crumb = document.getElementById('crumb');

  // Options from the address, e.g. shop.html?group=Men  or  shop.html?sale=1
  const params = new URLSearchParams(location.search);
  const group = ['Men', 'Women', 'Sneakers', 'Accessories'].indexOf(params.get('group')) !== -1 ? params.get('group') : '';
  const saleOnly = params.get('sale') === '1';
  const startSort = params.get('sort');
  if (startSort && sort.querySelector('option[value="' + startSort + '"]')) sort.value = startSort;

  // Page heading
  const heading = group || (saleOnly ? 'Sale' : (startSort === 'newest' && params.has('sort') ? 'New Arrivals' : 'Shop All'));
  titleEl.textContent = heading;
  crumb.textContent = heading;
  document.title = heading + ' – URBANX';

  let page = 1;

  // Values of all ticked boxes with this name, e.g. checked('size') -> ['M', 'L']
  function checked(name) {
    return Array.from(form.querySelectorAll('input[name="' + name + '"]:checked')).map(function (i) { return i.value; });
  }

  // Which products match the search + filters?
  function matching() {
    const q = search.value.trim().toLowerCase();
    const cats = checked('category'), brands = checked('brand'), sizes = checked('size'), colors = checked('color');
    const min = parseFloat(document.getElementById('price-min').value);
    const max = parseFloat(document.getElementById('price-max').value);

    return PRODUCTS.filter(function (p) {
      if (group && p.group !== group) return false;
      if (saleOnly && p.mrp <= p.price) return false;
      if (q && (p.name + ' ' + p.brand + ' ' + p.category).toLowerCase().indexOf(q) === -1) return false;
      if (cats.length && cats.indexOf(p.category) === -1) return false;
      if (brands.length && brands.indexOf(p.brand) === -1) return false;
      if (sizes.length && !sizes.some(function (s) { return p.sizes[s] > 0; })) return false;
      if (colors.length && !colors.some(function (c) { return p.colors.indexOf(c) !== -1; })) return false;
      if (!isNaN(min) && p.price < min) return false;
      if (!isNaN(max) && p.price > max) return false;
      return true;
    });
  }

  function sorted(list) {
    const copy = list.slice();
    switch (sort.value) {
      case 'price-asc':  copy.sort(function (a, b) { return a.price - b.price; }); break;
      case 'price-desc': copy.sort(function (a, b) { return b.price - a.price; }); break;
      case 'popularity': copy.sort(function (a, b) { return b.popularity - a.popularity; }); break;
      default:           copy.sort(function (a, b) { return b.added.localeCompare(a.added); }); // newest
    }
    return copy;
  }

  function render() {
    const all = sorted(matching());
    const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
    if (page > pages) page = pages;
    const start = (page - 1) * PAGE_SIZE;
    const slice = all.slice(start, start + PAGE_SIZE);

    if (all.length === 0) {
      grid.innerHTML = '';
      countEl.textContent = 'No products found';
      pagination.innerHTML = '';
      grid.innerHTML = '<div class="no-results"><h2>No products match</h2><p>Try a different search or remove some filters.</p>' +
        '<button type="button" class="btn btn-dark" id="clear-all">Clear search and filters</button></div>';
      return;
    }

    grid.innerHTML = slice.map(productCard).join('');
    countEl.textContent = 'Showing ' + (start + 1) + '–' + (start + slice.length) + ' of ' + all.length + ' products';
    syncWishButtons();

    // Page buttons
    if (pages > 1) {
      let html = '<button type="button" data-page="' + (page - 1) + '" aria-label="Previous page"' + (page === 1 ? ' disabled' : '') + '>&larr;</button>';
      for (let i = 1; i <= pages; i++) {
        html += '<button type="button" data-page="' + i + '"' + (i === page ? ' class="current" aria-current="page"' : '') + '>' + i + '</button>';
      }
      html += '<button type="button" data-page="' + (page + 1) + '" aria-label="Next page"' + (page === pages ? ' disabled' : '') + '>&rarr;</button>';
      pagination.innerHTML = html;
    } else {
      pagination.innerHTML = '';
    }
  }

  function clearAll() {
    form.reset();
    search.value = '';
    page = 1;
    render();
  }

  /* ---- events ---- */
  form.addEventListener('input', function () { page = 1; render(); });      // tick a box / type a price
  form.addEventListener('submit', function (e) { e.preventDefault(); page = 1; render(); });
  form.addEventListener('reset', function () { setTimeout(function () { page = 1; render(); }, 0); });
  search.addEventListener('input', function () { page = 1; render(); });
  sort.addEventListener('change', function () { page = 1; render(); });

  pagination.addEventListener('click', function (e) {
    const btn = e.target.closest('button[data-page]');
    if (!btn || btn.disabled) return;
    page = parseInt(btn.getAttribute('data-page'), 10);
    render();
    document.querySelector('.shop-toolbar').scrollIntoView({ behavior: 'smooth' });
  });

  grid.addEventListener('click', function (e) {
    if (e.target.id === 'clear-all') clearAll();
  });

  // On phones start with the filters folded away
  if (window.innerWidth < 992) document.getElementById('filters').open = false;
  // Coming from the header "Search" link: jump into the search box
  if (location.hash === '#shop-search') search.focus();

  render();
})();
