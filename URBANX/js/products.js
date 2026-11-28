/* =====================================================
   products.js – the list of products (our "database" for now)

   Each product has:
     id          unique name used in the page address (product.html?id=...)
     group       Men / Women / Sneakers / Accessories
     category    the exact category name used by the shop filters
     price       selling price in rupees
     mrp         original price (if mrp is bigger than price, a discount is shown)
     sizes       size name -> how many are in stock (0 = sold out)
     img         which placeholder colour block to show (img-1 ... img-8)
     images      how many photos you added for this product (0 = none yet).
                 Photos go in images/products/<id>/1.jpg, 2.jpg, 3.jpg ...

   Later (Phase 3) this list will come from a real database.
   ===================================================== */

const PRODUCTS = [
  {
    id: 'oversized-graphic-tee', name: 'Oversized Graphic T-shirt', brand: 'URBANX',
    group: 'Men', category: 'Men – T-shirts', price: 1299, mrp: 1799,
    rating: 4.4, reviews: 48, popularity: 48, added: '2026-11-20', img: 'img-1', images: 2, badge: 'New',
    sizes: { S: 10, M: 12, L: 8, XL: 0 }, colors: ['Black', 'White', 'Beige'],
    description: 'A roomy oversized tee in soft combed cotton with a bold chest graphic. Drop shoulders and a ribbed collar that keeps its shape.'
  },
  {
    id: 'heavyweight-black-hoodie', name: 'Heavyweight Black Hoodie', brand: 'URBANX',
    group: 'Men', category: 'Men – Hoodies', price: 2499, mrp: 3299,
    rating: 4.8, reviews: 126, popularity: 126, added: '2026-11-18', img: 'img-2', images: 1, badge: 'New',
    sizes: { XS: 0, S: 4, M: 7, L: 3, XL: 2, XXL: 0 }, colors: ['Black', 'Beige', 'Grey'],
    description: 'A heavyweight 400 GSM brushed-fleece hoodie with a boxy fit, dropped shoulders and a double-layer hood. Built to keep its shape wash after wash.'
  },
  {
    id: 'relaxed-denim-jacket', name: 'Relaxed Fit Denim Jacket', brand: 'URBANX',
    group: 'Men', category: 'Men – Jackets', price: 3199, mrp: 3199,
    rating: 4.2, reviews: 37, popularity: 37, added: '2026-11-15', img: 'img-3', images: 1, badge: 'New',
    sizes: { S: 0, M: 5, L: 6, XL: 3 }, colors: ['Navy', 'Grey'],
    description: 'A classic trucker jacket in washed rigid denim, cut a little roomier for layering over hoodies.'
  },
  {
    id: 'linen-summer-dress', name: 'Linen Summer Dress', brand: 'URBANX',
    group: 'Women', category: 'Women – Dresses', price: 1899, mrp: 2399,
    rating: 4.3, reviews: 22, popularity: 22, added: '2026-11-22', img: 'img-4', images: 2, badge: 'New',
    sizes: { S: 6, M: 9, L: 4, XL: 0 }, colors: ['Beige', 'White', 'Olive'],
    description: 'A breezy midi dress in a linen-cotton blend with a relaxed waist and side pockets. Light enough for the hottest days.'
  },
  {
    id: 'street-runner-low', name: 'Street Runner Low', brand: 'URBANX Footwear',
    group: 'Sneakers', category: 'Running Shoes', price: 4499, mrp: 5999,
    rating: 4.9, reviews: 89, popularity: 89, added: '2026-10-30', img: 'img-5', images: 1, badge: '',
    sizes: { 'UK 7': 3, 'UK 8': 5, 'UK 9': 6, 'UK 10': 2 }, colors: ['White', 'Black', 'Grey'],
    description: 'A lightweight low-top runner with a cushioned midsole and a breathable knit upper. Made for daily miles and daily wear.'
  },
  {
    id: 'cloud-lifestyle-sneaker', name: 'Cloud Lifestyle Sneaker', brand: 'URBANX Footwear',
    group: 'Sneakers', category: 'Lifestyle Sneakers', price: 3999, mrp: 3999,
    rating: 4.3, reviews: 54, popularity: 54, added: '2026-11-02', img: 'img-6', images: 1, badge: '',
    sizes: { 'UK 7': 4, 'UK 8': 4, 'UK 9': 0, 'UK 10': 3 }, colors: ['Beige', 'White'],
    description: 'A soft, chunky-soled everyday sneaker with a padded collar. Comfortable from morning to night.'
  },
  {
    id: 'pro-sport-trainer', name: 'Pro Sport Trainer', brand: 'URBANX Footwear',
    group: 'Sneakers', category: 'Sports Sneakers', price: 5299, mrp: 6499,
    rating: 4.1, reviews: 61, popularity: 61, added: '2026-10-20', img: 'img-7', images: 1, badge: '',
    sizes: { 'UK 7': 0, 'UK 8': 0, 'UK 9': 0, 'UK 10': 0 }, colors: ['Black', 'Navy'],
    description: 'A stable training shoe with a wide base and a grippy outsole, built for the gym floor.'
  },
  {
    id: 'classic-court-white', name: 'Classic Court White', brand: 'URBANX Footwear',
    group: 'Sneakers', category: 'Casual Sneakers', price: 3499, mrp: 3499,
    rating: 4.9, reviews: 103, popularity: 103, added: '2026-09-25', img: 'img-8', images: 1, badge: '',
    sizes: { 'UK 7': 2, 'UK 8': 6, 'UK 9': 5, 'UK 10': 3 }, colors: ['White'],
    description: 'A clean, minimal court sneaker in smooth leather-look uppers. Goes with everything.'
  },
  {
    id: 'essential-cotton-tee-2pack', name: 'Essential Cotton Tee (Pack of 2)', brand: 'URBANX',
    group: 'Men', category: 'Men – T-shirts', price: 1599, mrp: 1999,
    rating: 4.9, reviews: 212, popularity: 212, added: '2026-08-10', img: 'img-2', images: 0, badge: 'Best Seller',
    sizes: { S: 20, M: 25, L: 18, XL: 9 }, colors: ['Black', 'White', 'Grey'],
    description: 'Two everyday crew-neck tees in 100% cotton jersey. The basics you will reach for every day.'
  },
  {
    id: 'slim-fit-stretch-jeans', name: 'Slim Fit Stretch Jeans', brand: 'URBANX',
    group: 'Men', category: 'Men – Jeans', price: 2199, mrp: 2199,
    rating: 4.2, reviews: 77, popularity: 77, added: '2026-09-05', img: 'img-3', images: 1, badge: 'Best Seller',
    sizes: { S: 8, M: 12, L: 10, XL: 4 }, colors: ['Navy', 'Black', 'Grey'],
    description: 'Slim-fit jeans in comfortable stretch denim that moves with you, with a mid-rise waist.'
  },
  {
    id: 'everyday-crossbody-bag', name: 'Everyday Crossbody Bag', brand: 'URBANX Accessories',
    group: 'Accessories', category: 'Bags', price: 1799, mrp: 2299,
    rating: 4.0, reviews: 30, popularity: 30, added: '2026-10-12', img: 'img-6', images: 1, badge: 'Best Seller',
    sizes: { 'One Size': 14 }, colors: ['Black', 'Beige', 'Olive'],
    description: 'A compact crossbody with an adjustable strap, a zipped main pocket and a quick-access front pocket.'
  },
  {
    id: 'minimal-leather-wallet', name: 'Minimal Leather Wallet', brand: 'URBANX Accessories',
    group: 'Accessories', category: 'Wallets', price: 999, mrp: 999,
    rating: 4.8, reviews: 95, popularity: 95, added: '2026-07-20', img: 'img-1', images: 1, badge: 'Best Seller',
    sizes: { 'One Size': 30 }, colors: ['Black', 'Beige'],
    description: 'A slim bifold wallet with six card slots and a note compartment.'
  }
];

/* Find one product by its id. Returns undefined if there is no such product. */
function getProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}

/* Total stock across all sizes (0 means the product is sold out). */
function totalStock(p) {
  return Object.values(p.sizes).reduce(function (sum, n) { return sum + n; }, 0);
}

/* Web address of photo number n (1, 2, 3 ...) of a product.
   Example: images/products/heavyweight-black-hoodie/1.jpg */
function productImageUrl(p, n) {
  return 'images/products/' + p.id + '/' + n + '.jpg';
}
