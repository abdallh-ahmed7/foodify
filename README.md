# Foodify — v2.1 (static frontend)

Rebuild of the Foodify restaurant site from the last version sent: same content,
same data, every agreed feature kept, and a lot more JavaScript interaction on
every page.

## Run

Open `index.html` directly in a browser (works from `file://`), or serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

No build step, no CDN, no web fonts, no backend. Cart, favourites, orders,
bookings, reviews and messages are saved in `localStorage` on the visitor's
device only.

## Files

- `index.html` — home: hero, offers, best sellers, categories, surprise picker,
  counters, testimonials, "order again"
- `menu.html` — merged menu: live search with highlighted matches, category and
  badge filters, sorting, favourites-only, quick view modal
- `checkout.html` — 3-step checkout, saved addresses, delivery areas, promo,
  order confirmation with number and live status timeline, order history
- `booking.html` — centred booking form: day chips, half-hour slots (booked ones
  disabled), party stepper, live summary, confirmation with booking number
- `reviews.html` — rating summary with distribution bars, filters, sorting,
  interactive star input, helpful votes
- `contact.html` — contact cards (copy number), subject chips, validated form,
  FAQ accordion
- `style.css` — all styles; light terracotta and true-black dark theme
- `data.js` — `window.FOODIFY_DATA`: 5 categories, 48 items, 3 offers, delivery
  zones, promo codes (unchanged data shape)
- `app.js` — shell (header, footer, drawer, modal, toasts), cart, i18n (AR/EN),
  theme, page modules
- `assets/` — item and offer photos

## Interactions

Page transitions, scroll progress, sticky header, ripple on press, magnetic
primary buttons, fly-to-cart dot, cart bump, scroll reveal + counters, drag/scroll
rails with arrows and dots, offer marquee, auto-rotating hero and testimonials,
random "surprise me" picker, FLIP animation when the menu re-sorts, live search
highlighting, item modal with quantity and related items, drawer cart with
free-delivery progress and upsell, sticky mobile cart bar, per-step form
validation, promo shake on a wrong code, live delivery-fee and ETA updates, saved
addresses, order status that advances with time, booking slot availability,
review star hover, helpful votes, FAQ accordion, copy-to-clipboard, toast stack
with undo, full AR/EN switch including direction, light/dark theme.

## Delivery rules

Cairo: 30 / 45 / 60 EGP by area. Giza: 35 / 45 / 65 EGP. Minimum order 150 EGP.
Free delivery over 800 EGP after promo. Promo `FOODIFY10` = 10% off.
Cash on delivery. WhatsApp `201286995052` (floating button + order/booking links).

## v2.1 additions

- Palette search on every page: press `/` or Ctrl+K (or the header search button); live Arabic-aware matching, arrow keys, Enter for details, quick add.
- In-card stepper: after the first add, the card shows - qty + and stays in sync with the drawer, mobile bar and checkout.
- Menu grid / list view switch, remembered.
- Heart burst on favourite, paper burst on order confirmation, light haptics on phones.
- Booking: "Earliest free slot" picks the first open time for the chosen day.
- Phone fields turn green as soon as the number is valid.
- Shortcuts: `/` search, `C` cart, `D` dark, `L` language, `?` help.
- Fixes: images no longer zoom on hover or in the hero (cards lift only); star glyphs replaced with SVG stars.
- All motion respects `prefers-reduced-motion`.
