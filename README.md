# Ember & Olive — Restaurant Website

A responsive, zero-dependency restaurant business website built with **HTML5, CSS3, and Vanilla JavaScript**. Open `index.html` directly in any browser—no build tools or frameworks required.

## Included Sections & Features
- **Full-Bleed Hero & Live Open Status** — Automatic open/closed badge computed from your restaurant's weekly opening hours, with smooth scroll parallax.
- **About & Chef Story** — Interactive tabs (`Our Story`, `Ingredients`, `Private Dining`), founder signature, and key highlights.
- **Interactive Menu** — Filter by category (`Starters`, `Wood-Fired`, `Mains`, `Desserts`, `Drinks`), dietary chips (`Chef's Pick`, `Vegetarian`, `Gluten-Free`), live ingredient search, and switch between **Photo Grid** and **Printed List** views.
- **Dish Quick-View Modal** — Full ingredients, allergens, pairing notes, quantity stepper, and add-to-order button.
- **Pickup Order Bag Drawer** — Slide-over cart saved in `localStorage` with quantity controls, tax calculation, pickup window selector, and demo confirmation.
- **Photo Gallery & Fullscreen Lightbox** — Filterable masonry photo gallery with keyboard arrows, Escape key, and mobile swipe support.
- **Chef's Tasting & Guest Reviews** — Nightly 5-course tasting preview, verified-style guest reviews, and press mentions.
- **Visit Us, Hours & Table Reservations** — Custom neighborhood street map card, copy-address button, today-highlighted weekly hours, plus both an inline and modal reservation form with validation and browser-saved booking confirmation.
- **Print Stylesheet** — Clean print view for customers who print the menu.

## How to Customize for Your Restaurant
1. **Business Details & Hours**: Edit `RESTAURANT_CONFIG` at the top of `script.js` (name, subtitle, phone, email, address, tax rate, and daily opening hours).
2. **Menu Dishes & Prices**: Edit the `MENU_ITEMS` array in `script.js`.
3. **Photos**: Replace any image inside `assets/` with your own photos (keeping the same filename) or update paths in `index.html` and `script.js`.
4. **Colors & Fonts**: Adjust CSS variables in `:root` at the top of `styles.css`.
5. **Real Payments / Reservations**: The order checkout and booking confirmation currently run as browser-side demos (`localStorage`). Connect those submit handlers in `script.js` to your backend, email service, or booking platform (OpenTable, Resy, Stripe, Square) when launching live.
