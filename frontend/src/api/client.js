import { apiUrl } from '../config.js';

// The backend is optional. With no address set, the site runs on its built-in cars.
const apiEnabled = Boolean(apiUrl);

async function fetchCars(signal) {
  const response = await fetch(`${apiUrl}/api/cars/`, { signal });
  if (!response.ok) throw new Error(`Cars request failed (${response.status})`);
  return response.json();
}

async function fetchFaqs(signal) {
  const response = await fetch(`${apiUrl}/api/faqs/`, { signal });
  if (!response.ok) throw new Error(`FAQ request failed (${response.status})`);
  return response.json();
}

// Saves an inspection booking or an enquiry in the backend so the team can track it.
// It never blocks the visitor: WhatsApp opens first, and a failure here is ignored.
function saveRecord(path, payload) {
  if (!apiEnabled) return Promise.resolve(false);
  return fetch(`${apiUrl}/api/${path}/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true,
  })
    .then((response) => response.ok)
    .catch(() => false);
}

export { apiEnabled, fetchCars, fetchFaqs, saveRecord };
