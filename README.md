# URBANX – Wear Your Identity

A premium fashion and sneaker online store for India (prices in ₹), built with plain **HTML, CSS and JavaScript**. No frameworks, no build step, no installs.
live link:https://silver-torte-44d691.netlify.app

> **Project status:** Frontend demo. Browsing, search, filters, cart and wishlist work in the browser. Accounts, real orders and online payment need a backend and are **not built yet** (see [Roadmap](#roadmap)).

## Features

- Home page with hero, categories, collections, New Arrivals, Trending Sneakers and Best Sellers
- Shop page with search, filters (category, brand, size, colour, price), sorting and pagination
- Product page with photo gallery, size and colour picker, stock check and related products
- Shopping cart with quantity changes, coupons and shipping calculation
- Wishlist (heart button) shown in the account page
- Checkout form with validation (phone, PIN code, address)
- Responsive layout for mobile, tablet and desktop, with a CSS-only mobile menu
- Product photos with automatic colour-block fallback if an image is missing

## What works and what doesn't

| Works now (in your browser) | Not built yet (needs a backend) |
|---|---|
| Search, filter, sort | Login / sign up / forgot password |
| Cart and wishlist (saved in `localStorage`) | Saving real orders |
| Coupons `URBANX10` (10% off) and `FLAT200` (₹200 off above ₹1,999) | Online payment (Razorpay) |
| Free shipping above ₹1,999, otherwise ₹99 | Admin dashboard, real reviews |
| Checkout form validation | Real stock updates |

The cart and coupons run in the browser only, so they are **not secure** and can be changed by anyone. A real store must re-check prices and coupons on a server.

## Run it

1. Download or clone this repository.
2. Open the folder in **VS Code**.
3. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

You can also double-click `index.html`. Live Server is recommended.

To check that no files are missing, open `check.html`. Everything should show green.

## Project structure

```
urbanx/
├── index.html            Home page
├── shop.html             All products, search and filters
├── product.html          Single product page (product.html?id=...)
├── cart.html             Shopping cart
├── checkout.html         Checkout form
├── login.html            Login (needs backend)
├── signup.html           Sign up (needs backend)
├── forgot-password.html  Password reset (needs backend)
├── account.html          Account page and wishlist
├── check.html            Setup check page
├── style.css             All styles
├── js/
│   ├── products.js       Product list (our "database" for now)
│   ├── cart.js           Cart, coupons, shipping
│   ├── main.js           Shared helpers, wishlist, product cards
│   ├── home.js           Fills the home page product sections
│   ├── shop.js           Search, filters, sorting, pagination
│   ├── product.js        Product page
│   ├── cart-page.js      Cart page
│   ├── checkout.js       Checkout validation
│   └── account.js        Wishlist display
└── images/
    ├── hero/hero.jpg
    ├── categories/       men, women, sneakers, accessories (.jpg)
    ├── collections/      men, women (.jpg)
    └── products/<product-id>/1.jpg, 2.jpg, 3.jpg ...
```

## Adding or changing a product

1. Open `js/products.js` and copy an existing product block.
2. Change its `id`, `name`, `price`, `mrp`, `sizes` (size → stock), `colors` and `description`.
3. Put its photos in `images/products/<id>/` named `1.jpg`, `2.jpg`, `3.jpg`.
4. Set `images:` to the number of photos you added.

If `images` is `0`, a colour block is shown instead of a photo.

**Photo sizes:** product photos 4:5 (about 1200×1500), category photos 3:4 (900×1200), collection photos 4:3. Keep each JPG under about 300 KB.

## Photos

The product photos were created with an AI image tool and may show third-party brand logos on some shoes. Replace them with your own real product photos before selling anything. Use only images you have the right to use.

## Roadmap

- [x] Phase 1: HTML and CSS pages
- [x] Phase 2: JavaScript (search, filters, cart, wishlist)


## Built with

HTML5, CSS3 (custom properties, grid, flexbox), vanilla JavaScript, `localStorage`.
