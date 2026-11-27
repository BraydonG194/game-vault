// Shared helpers for every page

async function api(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data.error || (data.errors && data.errors[0].msg) || 'Request failed';
    throw new Error(msg);
  }
  return data;
}

function showMessage(text) {
  const el = document.getElementById('message');
  if (el) el.textContent = text;
}

// Builds the nav bar and shows Login or Logout depending on session
async function renderNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const me = await api('/api/auth/me').catch(() => ({ loggedIn: false }));
  nav.innerHTML = `
    <span class="brand">Game Vault</span>
    <a href="/index.html">Games</a>
    ${me.loggedIn
      ? `<a href="/my-games.html">My Games</a>
         <span>Hi, ${me.username}</span>
         <a href="#" id="logout">Log out</a>`
      : `<a href="/login.html">Log in</a>
         <a href="/register.html">Register</a>`}
  `;
  const logout = document.getElementById('logout');
  if (logout) {
    logout.addEventListener('click', async e => {
      e.preventDefault();
      await api('/api/auth/logout', { method: 'POST' });
      location.href = '/login.html';
    });
  }
  return me;
}
