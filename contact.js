'use strict';

/*
 * North Star Bakery — inquiry and pre-order form.
 * Data structures:
 *   VALIDATION_RULES — object mapping each field id to a check and a custom message.
 *   BAKERY_PRODUCTS  — array of objects, shared with products.js, used to build the
 *                      pre-order summary from saved favorites.
 * The favorites list and a draft of the form persist in localStorage.
 */

const BAKERY_PRODUCTS = [
  { id: 'country-sourdough',       name: 'Country Sourdough',            price: '$8–$10',  category: 'Artisan Breads' },
  { id: 'multigrain-loaf',         name: 'Seeded Multigrain Loaf',       price: '$9–$11',  category: 'Artisan Breads' },
  { id: 'rustic-baguette',         name: 'Rustic Baguette',              price: '$4–$5',   category: 'Artisan Breads' },
  { id: 'butter-croissant',        name: 'Classic Butter Croissant',     price: '$4–$5',   category: 'Pastries and Cookies' },
  { id: 'bakery-case-cookies',     name: 'Bakery Case Cookies',          price: '$3–$4',   category: 'Pastries and Cookies' },
  { id: 'fruit-danish',            name: 'Seasonal Fruit Danish',        price: '$5–$6',   category: 'Pastries and Cookies' },
  { id: 'vanilla-berry-cake',      name: 'Vanilla Bean Berry Cake',      price: '$45–$75', category: 'Celebration Cakes' },
  { id: 'chocolate-espresso-cake', name: 'Dark Chocolate Espresso Cake', price: '$50–$85', category: 'Celebration Cakes' },
  { id: 'ganache-cupcakes',        name: 'Chocolate Ganache Cupcakes',   price: '$24–$44', category: 'Celebration Cakes' },
];

const FAVORITES_KEY = 'nsb-favorites';

const VALIDATION_RULES = {
  'customer-name': {
    check: (value) => value.trim().length >= 2,
    message: 'Please enter your full name (at least 2 characters).',
  },
  'customer-email': {
    check: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    message: 'Please enter a valid email address, like name@example.com.',
  },
  'request-type': {
    check: (value) => value !== '',
    message: 'Please choose a request type.',
  },
  'pickup-date': {
    check: (value) => {
      if (value === '') return false;
      const today = new Date(); today.setHours(0, 0, 0, 0);
      return new Date(value + 'T00:00') >= today;
    },
    message: 'Please choose a pickup date that is today or later.',
  },
  'item-details': {
    check: (value) => value.trim().length >= 10,
    message: 'Please tell us a little more — at least 10 characters.',
  },
};

const FIELDS = Object.keys(VALIDATION_RULES);
let hasShownValidation = false;

const requestForm = document.getElementById('request-form');
const checkButton = document.getElementById('check-request');
const formStatus = document.getElementById('form-status');

/** Read the saved favorites array; empty array on any error. */
function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Look up a product object by id. */
function findProduct(productId) {
  return BAKERY_PRODUCTS.find((p) => p.id === productId) || null;
}

/** Pre-fill the Item Details field from the saved favorites list. */
function prefillFromFavorites() {
  const detailsField = document.getElementById('item-details');
  if (!detailsField || detailsField.value.trim() !== '') return;

  const favorites = loadFavorites();
  if (favorites.length === 0) return;

  const names = favorites
    .map((id) => (findProduct(id) ? findProduct(id).name : null))
    .filter(Boolean);
  if (names.length === 0) return;

  detailsField.value = `Pre-order request: ${names.join(', ')}. Please confirm availability for my preferred pickup date.`;
}

/** Find or create the error message element under a field. */
function getErrorElement(fieldId) {
  const input = document.getElementById(fieldId);
  if (!input) return null;
  let errorEl = input.parentElement.querySelector('.field-error');
  if (!errorEl) {
    errorEl = document.createElement('p');
    errorEl.className = 'field-error';
    errorEl.id = `${fieldId}-error`;
    errorEl.setAttribute('role', 'alert');
    input.insertAdjacentElement('afterend', errorEl);
  }
  return errorEl;
}

/** Show a validation message under a field and mark the field as invalid. */
function showFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = getErrorElement(fieldId);
  if (!input || !errorEl) return;
  errorEl.textContent = message;
  input.classList.add('invalid');
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', errorEl.id);
}

/** Clear the validation state for a field. */
function clearFieldError(fieldId) {
  const input = document.getElementById(fieldId);
  const errorEl = getErrorElement(fieldId);
  if (input) {
    input.classList.remove('invalid');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }
  if (errorEl) errorEl.textContent = '';
}

/** Run the check for one field; returns true when valid. */
function validateField(fieldId) {
  const input = document.getElementById(fieldId);
  const rule = VALIDATION_RULES[fieldId];
  if (!input || !rule) return true;

  if (rule.check(input.value)) {
    clearFieldError(fieldId);
    return true;
  }
  showFieldError(fieldId, rule.message);
  return false;
}

/** Validate every field; focus the first invalid one. Returns true when all pass. */
function validateAllFields() {
  let firstInvalid = null;
  const results = FIELDS.map((fieldId) => {
    const valid = validateField(fieldId);
    if (!valid && !firstInvalid) firstInvalid = document.getElementById(fieldId);
    return valid;
  });
  if (firstInvalid) firstInvalid.focus();
  return results.every(Boolean);
}

/** Handle submit: block when invalid, report success when valid. */
function handleFormSubmit(event) {
  event.preventDefault();
  hasShownValidation = true;

  if (!validateAllFields()) {
    formStatus.textContent = 'Please fix the highlighted fields before submitting.';
    formStatus.classList.remove('success');
    formStatus.classList.add('error');
    return;
  }

  formStatus.textContent = 'Your details passed every check. This is a demonstration form — no request has been sent or stored on a server.';
  formStatus.classList.remove('error');
  formStatus.classList.add('success');
}

/** While the visitor types, re-check just that field once errors are visible. */
function handleFieldInput(event) {
  const fieldId = event.target.id;
  if (!VALIDATION_RULES[fieldId]) return;
  if (hasShownValidation || document.getElementById(fieldId).classList.contains('invalid')) {
    validateField(fieldId);
  }
  formStatus.textContent = '';
  formStatus.classList.remove('error', 'success');
}

requestForm.setAttribute('novalidate', '');
requestForm.addEventListener('submit', handleFormSubmit);
requestForm.addEventListener('input', handleFieldInput);
requestForm.addEventListener('change', handleFieldInput);
checkButton.disabled = false;

prefillFromFavorites();
