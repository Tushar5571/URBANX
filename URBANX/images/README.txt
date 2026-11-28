URBANX – HOW TO ADD YOUR PHOTOS
================================

Every photo slot is optional. If a photo is missing, the site shows the
coloured block instead, so nothing breaks while you collect photos.

FOLDER LAYOUT (inside your urbanx folder)
-----------------------------------------
images/
  hero/         hero.jpg                      big banner on the home page
  categories/   men.jpg  women.jpg  sneakers.jpg  accessories.jpg
  collections/  men.jpg  women.jpg            the two large Men's / Women's panels
  products/
    <product-id>/1.jpg  2.jpg  3.jpg  4.jpg   one folder per product

RECOMMENDED SIZES (all .jpg, keep each file under about 300 KB)
---------------------------------------------------------------
  Product photos   portrait 4:5     1200 x 1500 px
  Hero             wide             1920 x 1000 px  (put the person/product on the right,
                                                    the text sits on the left)
  Categories       portrait 3:4      900 x 1200 px
  Collections      about square     1000 x 1000 px
Use the same shape for all photos of one kind so the grid looks neat.
Tip: squoosh.app compresses and resizes photos in your browser for free.

ADDING PRODUCT PHOTOS, STEP BY STEP
-----------------------------------
1. Make a folder named exactly like the product id. For example:
       images/products/heavyweight-black-hoodie/
2. Put your photos inside, named 1.jpg, 2.jpg, 3.jpg ... (no gaps).
   1.jpg is the main photo shown in the shop and cart.
3. Open js/products.js, find that product, and change
       images: 0
   to the number of photos you added, for example
       images: 3
4. Save and refresh the page. Done.

PRODUCT FOLDER NAMES (main photo path)
--------------------------------------
    images/products/oversized-graphic-tee/1.jpg   (Oversized Graphic T-shirt)
    images/products/heavyweight-black-hoodie/1.jpg   (Heavyweight Black Hoodie)
    images/products/relaxed-denim-jacket/1.jpg   (Relaxed Fit Denim Jacket)
    images/products/linen-summer-dress/1.jpg   (Linen Summer Dress)
    images/products/street-runner-low/1.jpg   (Street Runner Low)
    images/products/cloud-lifestyle-sneaker/1.jpg   (Cloud Lifestyle Sneaker)
    images/products/pro-sport-trainer/1.jpg   (Pro Sport Trainer)
    images/products/classic-court-white/1.jpg   (Classic Court White)
    images/products/essential-cotton-tee-2pack/1.jpg   (Essential Cotton Tee (Pack of 2))
    images/products/slim-fit-stretch-jeans/1.jpg   (Slim Fit Stretch Jeans)
    images/products/everyday-crossbody-bag/1.jpg   (Everyday Crossbody Bag)
    images/products/minimal-leather-wallet/1.jpg   (Minimal Leather Wallet)

Names are case-sensitive and use lowercase letters. Use .jpg (not .jpeg or .png),
or tell me and I'll switch the site to another format.

PHOTO RIGHTS
------------
Only use photos you took yourself, photos you bought or were given permission
to use, or photos from a site whose licence allows commercial use
(for example Unsplash or Pexels; check the licence of each photo).
Don't copy photos from other shops or brands.
