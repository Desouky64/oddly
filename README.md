# Oddly · Build it, bead by bead

Open **looks.html** for three working designs, or **index.html** for Cherry Club. All fonts and photography are included. The unzipped folder works offline.

## Try the shop

- Open **Build a charm**. Click or tap beads to add them. On touchscreens, press and hold before dragging. Select a bead on the strand to move or remove it. Choose a clasp and mix up to four strands of ten beads each. The editor saves a draft in this browser.
- Use **Ready strands** for a head start. **Friends** in the bead box includes a tiny padel racket, a cooking pot, an armchair and a clock.
- Try the seven-question quiz or **Surprise me**. Open any product to see its card, download it or change the design.
- Add a charm to your bag. **Move to group order** lets each person attach their name. Four or more pieces earn 10% off. Follow **SERVER.md** to test shared orders across browsers. Opening the HTML directly limits group data to the current browser.
- Use fictional information for checkout. Download a test receipt to see the strand order and clasps. Buying a Lucky Oddly removes its one-off bead from stock in that test shop.

## Design choices

The main design follows the identity board. Cherry Club uses Fraunces, DM Sans and Caveat. Soda Pop uses Bricolage Grotesque with lilac checks and cobalt lettering. Studio Social combines Bodoni Moda and a warm photo backdrop. The shop footer links back to all three. Theme links accept `?look=cherry`, `?look=soda` and `?look=studio`.

## Preparing to open

All products, bead availability, prices, the 10% offer and strand limits are editable examples. Confirm these before taking orders. The Valentine’s collection is a preview. Swap the sample products and gathering reference for photos you can publish. **IMAGES.md** lists the assets and prompts.

The static version stores a bag, designs and stock per browser. The optional test server saves orders and shared groups to a local JSON file. Neither version sends orders to a business or charges a payment method. Before public use, select a hosted store or production backend, restrict access to order records, add your contact information, payment and delivery services, and publish your shop policies. Remove the design comparison link for the public storefront.

## Files for your developer

- `shop.js` contains the storefront, quiz, cards, bag and checkout. `styles.css` includes the three design options.
- `builder.js` contains the bead list, prices, ready-made recipes, clasp choices and SVG drawings. `builder.css` controls the editor layout. The optional Node server uses the same pricing functions.
- `media/` contains the web images and the nine downloadable cards. The two collage assets are displayed one cell at a time in CSS.
- `fonts/` includes the font licenses. There are no external scripts or required online font services.

