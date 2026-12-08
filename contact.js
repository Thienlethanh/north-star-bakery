const requestForm = document.getElementById('request-form');
const checkButton = document.getElementById('check-request');
const formStatus = document.getElementById('form-status');

requestForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = 'Your details passed the form checks. This is a demonstration only; no request has been sent or stored.';
});

requestForm.addEventListener('input', () => {
  formStatus.textContent = '';
});

checkButton.disabled = false;
