'use strict';

/*
 * North Star Bakery — product favorites tracker.
 * Data structures:
 *   BAKERY_PRODUCTS — array of objects describing every product shown on the page.
 *   savedFavorites  — array of product ids the visitor has saved.
 * The list persists in localStorage so favorites survive page reloads and return visits.
 */

const BAKERY_PRODUCTS = [
  { id: 'country-sourdough',      name: 'Country Sourdough',            price: '$8–$10',  category: 'Artisan Breads' },
  { id: 'multigrain-loaf',        name: 'Seeded Multigrain Loaf',       price: '$9–$11',  category: 'Artisan Breads' },
  { id: 'rustic-baguette',        name: 'Rustic Baguette',              price: '$4–$5',   category: 'Artisan Breads' },
  { id: 'butter-croissant',       name: 'Classic Butter Croissant',     price: '$4–$5',   category: 'Pastries and Cookies' },
  { id: 'bakery-case-cookies',    name: 'Bakery Case Cookies',          price: '$3–$4',   category: 'Pastries and Cookies' },
  { id: 'fruit-danish',           name: 'Seasonal Fruit Danish',        price: '$5–$6',   category: 'Pastries and Cookies' },
  { id: 'vanilla-berry-cake',     name: 'Vanilla Bean Berry Cake',      price: '$45–$75', category: 'Celebration Cakes' },
  { id: 'chocolate-espresso-cake',name: 'Dark Chocolate Espresso Cake', price: '$50–$85', category: 'Celebration Cakes' },
  { id: 'ganache-cupcakes',       name: 'Chocolate Ganache Cupcakes',   price: '$24–$44', category: 'Celebration Cakes' },
];

const STORAGE_KEY = 'nsb-favorites';
let savedFavorites = [];

/** Read favorites from localStorage; keep an empty array on any error. */
function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    savedFavorites = Array.isArray(parsed) ? parsed : [];
  } catch {
    savedFavorites = [];
  }
}

/** Write the current favorites array back to localStorage. */
function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedFavorites));
  } catch {
    /* storage may be unavailable (private mode); the page still works without it */
  }
}

/** True when the given product id is in the favorites array. */
function isFavorited(productId) {
  return savedFavorites.includes(productId);
}

/** Add or remove a product from favorites, persist, and refresh the UI. */
function toggleFavorite(productId) {
  if (isFavorited(productId)) {
    savedFavorites = savedFavorites.filter((id) => id !== productId);
  } else {
    savedFavorites.push(productId);
  }
  saveFavorites();
  updateFavoriteButtons();
  renderFavorites();
}

/** Look up the product object for an id from the BAKERY_PRODUCTS array. */
function findProduct(productId) {
  return BAKERY_PRODUCTS.find((product) => product.id === productId) || null;
}

/** Sync every .favorite-btn on the page with the current favorites state. */
function updateFavoriteButtons() {
  document.querySelectorAll('.favorite-btn').forEach((button) => {
    const active = isFavorited(button.dataset.productId);
    button.setAttribute('aria-pressed', String(active));
    button.querySelector('.btn-label').textContent = active ? 'Saved' : 'Save';
  });
}

/** Rebuild the visible favorites list and toggle the empty state. */
function renderFavorites() {
  const section = document.getElementById('favorites-section');
  const list = document.getElementById('favorites-list');
  if (!section || !list) return;

  list.textContent = '';
  savedFavorites.forEach((productId) => {
    const product = findProduct(productId);
    if (!product) return;
    const item = document.createElement('li');
    item.className = 'favorite-item';
    item.dataset.productId = product.id;

    const info = document.createElement('span');
    info.className = 'favorite-info';
    info.textContent = `${product.name} · ${product.price}`;
    item.appendChild(info);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'favorite-remove';
    removeBtn.textContent = 'Remove';
    removeBtn.setAttribute('aria-label', `Remove ${product.name} from favorites`);
    removeBtn.addEventListener('click', () => toggleFavorite(product.id));
    item.appendChild(removeBtn);

    list.appendChild(item);
  });

  section.hidden = savedFavorites.length === 0;
}

/** Wire up the favorite buttons after the DOM is ready. */
function initFavoriteButtons() {
  document.querySelectorAll('.favorite-btn').forEach((button) => {
    button.addEventListener('click', () => toggleFavorite(button.dataset.productId));
  });
}

loadFavorites();
updateFavoriteButtons();
renderFavorites();
initFavoriteButtons();
