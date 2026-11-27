renderNav();

document.getElementById('registerForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = new FormData(e.target);
  try {
    await api('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        username: form.get('username'),
        email: form.get('email'),
        password: form.get('password')
      })
    });
    showMessage('Account created! Redirecting to log in...');
    setTimeout(() => (location.href = '/login.html'), 1000);
  } catch (err) {
    showMessage(err.message);
  }
});
