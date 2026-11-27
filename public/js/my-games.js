function actionButton(label, cls, handler) {
  const btn = document.createElement('button');
  btn.textContent = label;
  if (cls) btn.className = cls;
  btn.style.marginRight = '0.4rem';
  btn.addEventListener('click', handler);
  return btn;
}

async function run(url, method) {
  try {
    const res = await api(url, { method });
    showMessage(res.message);
    loadCheckouts();
  } catch (err) {
    showMessage(err.message);
  }
}

async function loadCheckouts() {
  const rows = await api('/api/checkouts');
  const tbody = document.getElementById('checkouts');
  tbody.innerHTML = '';
  if (rows.length === 0) showMessage('No games checked out yet.');

  rows.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.title}</td>
      <td>${c.platform}</td>
      <td>${c.checkout_date}</td>
      <td>${c.due_date}</td>
      <td>${c.status}</td>
      <td></td>`;
    const cell = tr.lastElementChild;
    if (c.status === 'active') {
      cell.appendChild(actionButton('Extend 7 days', 'secondary', () => run(`/api/checkouts/${c.id}/extend`, 'PUT')));
      cell.appendChild(actionButton('Return', '', () => run(`/api/checkouts/${c.id}/return`, 'PUT')));
    }
    cell.appendChild(actionButton('Delete', 'danger', () => run(`/api/checkouts/${c.id}`, 'DELETE')));
    tbody.appendChild(tr);
  });
}

renderNav().then(me => {
  if (!me || !me.loggedIn) {
    location.href = '/login.html';
    return;
  }
  loadCheckouts();
});
