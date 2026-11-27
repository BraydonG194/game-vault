renderNav();

document.getElementById('loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = new FormData(e.target);
  try {
    await api('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username: form.get('username'), password: form.get('password') })
    });
    location.href = '/my-games.html';
  } catch (err) {
    showMessage(err.message);
  }
});
