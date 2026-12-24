# Try a group order

The optional local server lets two browsers share a group, place a combined test order and see which lucky beads have sold. It runs with Node.js 22 and needs no package installation.

1. Unzip the site and open a terminal in the folder containing `server.cjs`.
2. Run `node server.cjs`.
3. Open [the local shop](http://127.0.0.1:3000/) in a browser. Create a group, then paste its invite link into a private window to try the experience as a friend.
4. Add different charms in the two windows. Review the group before checkout. Four or more pieces receive 10% off, rounded to the nearest Egyptian pound.
5. Check out with fictional delivery details. The order includes a list of every bead in strand order, the clasp and any gift notes. A successful group checkout closes the group and takes its one-of-a-kind beads out of stock.
6. Press **Ctrl+C** in the terminal when done. Restarting preserves test orders and sold beads.

## Where orders go

The terminal prints the path to the private store file, normally `../oddly-data/store.json` beside the website folder. The server creates it when you first save a group or an order. This plain-text file includes names, phone numbers and delivery addresses. Keep it out of website uploads and shared archives. To start a fresh test without overwriting earlier orders, stop the server and rename the data folder.

## Trying another device

The default address works on this computer only. For a test with a phone on trusted Wi-Fi, set `HOST` to the computer’s local network address before starting Node. Open the printed address on both devices and create the invite there. Use sample details because local HTTP traffic is unencrypted. Anyone with the invite link can view the group’s names and designs, change its selection or complete its checkout. The group never includes the checkout address or phone number.

The optional `PORT` setting changes port 3000. The optional `ODDLY_DATA_DIR` setting points to a different private folder. Use one server process per data folder.

## Before selling

This is a local demo. Orders stay on disk. It sends no messages, charges no cards, calculates no delivery fees and makes no shipping bookings. A public shop needs managed hosting with HTTPS, protected order storage, access controls for group edits, confirmed stock and pricing, plus your chosen payment and delivery arrangements.

