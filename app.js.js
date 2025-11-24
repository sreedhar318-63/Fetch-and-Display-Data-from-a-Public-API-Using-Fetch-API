const API_URL = 'https://jsonplaceholder.typicode.com/users';
const usersEl = document.getElementById('users');
const statusEl = document.getElementById('status');
const reloadBtn = document.getElementById('reloadBtn');

async function fetchUsers() {
  // update UI
  usersEl.innerHTML = '';
  statusEl.textContent = 'Loading users…';
  statusEl.classList.remove('error');

  try {
    // Make the request
    const response = await fetch(API_URL, { cache: 'no-store' });

    // Handle HTTP errors
    if (!response.ok) {
      throw new Error(`Server error: ${response.status} ${response.statusText}`);
    }

    // Parse JSON
    const users = await response.json();

    // If structure is unexpected:
    if (!Array.isArray(users)) {
      throw new Error('Unexpected response format (expected an array).');
    }

    // Render users
    renderUsers(users);
    statusEl.textContent = `Loaded ${users.length} users.`;
  } catch (err) {
    // Network errors or parse errors land here
    console.error('Fetch error:', err);
    statusEl.textContent = `Error: ${err.message}`;
    statusEl.classList.add('error');
    usersEl.innerHTML = `<div class="card error">Unable to load users. Try reloading or check your network.</div>`;
  }
}

function renderUsers(users) {
  usersEl.innerHTML = users.map(userCardMarkup).join('');
}

function userCardMarkup(u) {
  const name = escapeHtml(u.name || '—');
  const email = escapeHtml(u.email || '—');
  const street = escapeHtml(u.address?.street ?? '');
  const suite = escapeHtml(u.address?.suite ?? '');
  const city = escapeHtml(u.address?.city ?? '');
  const zipcode = escapeHtml(u.address?.zipcode ?? '');

  const address = [street, suite, city, zipcode].filter(Boolean).join(', ') || '—';

  return `
    <article class="card" aria-label="User ${name}">
      <h3>${name}</h3>
      <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      <p><strong>Address:</strong> ${address}</p>
    </article>
  `;
}

// Very small helper to avoid injecting raw HTML (basic).
function escapeHtml(unsafe) {
  return String(unsafe)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

// Wire up reload button
reloadBtn.addEventListener('click', fetchUsers);

// Auto-fetch when page loads
document.addEventListener('DOMContentLoaded', fetchUsers);
