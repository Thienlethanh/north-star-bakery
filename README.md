# North Star Bakery

Multi-page website for North Star Bakery, a neighborhood bakery in the North Star District. The site introduces the bakery, lists breads, pastries, and celebration cakes with price ranges, shares the story and team, and provides an inquiry and pre-order request form.

## Pages

- `index.html` — welcome, what the bakery is known for, featured items, audio welcome, hours and location
- `products.html` — signature loaf, artisan breads, pastries and cookies, celebration cakes
- `about.html` — bakery story, behind-the-scenes video, sourcing philosophy, team
- `contact.html` — inquiry and pre-order form, location and hours

## Built with

- HTML5 (semantic structure, `<picture>`, `<figure>`, `<audio>`, `<video>`)
- One external stylesheet, `styles.css`
- Flexbox layout with a mobile-first approach and a media query at 768px
- JavaScript interactivity with browser storage:
  - `products.js` — product favorites tracker with `localStorage`
  - `contact.js` — form validation with feedback near each field, plus pre-fill from saved favorites

## Design

- Colors: cream `#FFF8F0`, brown `#6B3E26`, peach `#D88C5A`, charcoal `#2F2A26`
- Fonts: Georgia for headings, Arial for body text

## Interactive features

- **Product favorites**: save items on the Products page; the list persists in `localStorage` across reloads and can be sent to the pre-order form
- **Form validation**: JavaScript checks required fields, email format, minimum length, and pickup date; errors appear near each field and clear as the user types
- **Pre-fill from storage**: the Item Details field on the Contact page is automatically filled with saved favorites

## Notes

The contact form is a front-end demonstration. It checks required fields and email format in the browser, then reports that the request was not sent or stored. No server or backend is included.

## Run locally

Open `index.html` in a browser. No build step or dependencies are required.