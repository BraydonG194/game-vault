let page = 1;
let loggedIn = false;

async function loadGames() {
  const data = await api(`/api/games?page=${page}&limit=8`);
  const tbody = document.getElementById('games');
  tbody.innerHTML = '';

  data.games.forEach(g => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${g.title}</td>
      <td>${g.genre || ''}</td>
      <td>${g.platform}</td>
      <td>${g.release_year || ''}</td>
      <td>${g.available}</td>
      <td></td>`;
    const btn = document.createElement('button');
    btn.textContent = 'Check out';
    btn.disabled = !loggedIn || g.available < 1;
    btn.addEventListener('click', () => checkout(g.id));
    tr.lastElementChild.appendChild(btn);
    tbody.appendChild(tr);
  });

  document.getElementById('pageInfo').textContent = `Page ${data.page} of ${data.totalPages}`;
  document.getElementById('prev').disabled = data.page <= 1;
  document.getElementById('next').disabled = data.page >= data.totalPages;
}

async function checkout(gameId) {
  try {
    const res = await api('/api/checkouts', { method: 'POST', body: JSON.stringify({ gameId }) });
    showMessage(res.message);
    loadGames();
  } catch (err) {
    showMessage(err.message);
  }
}

document.getElementById('prev').addEventListener('click', () => { page--; loadGames(); });
document.getElementById('next').addEventListener('click', () => { page++; loadGames(); });

renderNav().then(me => {
  loggedIn = me && me.loggedIn;
  if (!loggedIn) showMessage('Log in to check out games.');
  loadGames();
});
