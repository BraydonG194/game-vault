const { validationResult } = require('express-validator');
const pool = require('../db');

function invalid(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return true;
  }
  return false;
}

// READ + JOIN: the logged-in user's checkouts with game and platform names
exports.mine = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.id, g.title, p.name AS platform, c.checkout_date, c.due_date, c.status
       FROM checkouts c
       JOIN games g ON c.game_id = g.id
       JOIN platforms p ON g.platform_id = p.id
       WHERE c.user_id = ?
       ORDER BY c.status, c.due_date`,
      [req.session.userId]
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

// CREATE: check out a game for 14 days if a copy is available
exports.create = async (req, res, next) => {
  try {
    if (invalid(req, res)) return;
    const gameId = req.body.gameId;

    const [[game]] = await pool.query(
      `SELECT g.copies - COUNT(c.id) AS available
       FROM games g
       LEFT JOIN checkouts c ON c.game_id = g.id AND c.status = 'active'
       WHERE g.id = ?
       GROUP BY g.id`,
      [gameId]
    );
    if (!game) return res.status(404).json({ error: 'Game not found' });
    if (game.available < 1) return res.status(409).json({ error: 'No copies available' });

    await pool.query(
      `INSERT INTO checkouts (user_id, game_id, checkout_date, due_date)
       VALUES (?, ?, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 14 DAY))`,
      [req.session.userId, gameId]
    );
    res.status(201).json({ message: 'Game checked out' });
  } catch (err) {
    next(err);
  }
};

// UPDATE: extend the due date by 7 days
exports.extend = async (req, res, next) => {
  try {
    if (invalid(req, res)) return;
    const [result] = await pool.query(
      `UPDATE checkouts SET due_date = DATE_ADD(due_date, INTERVAL 7 DAY)
       WHERE id = ? AND user_id = ? AND status = 'active'`,
      [req.params.id, req.session.userId]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Checkout not found' });
    res.json({ message: 'Due date extended' });
  } catch (err) {
    next(err);
  }
};

// UPDATE: mark returned
exports.returnGame = async (req, res, next) => {
  try {
    if (invalid(req, res)) return;
    const [result] = await pool.query(
      `UPDATE checkouts SET status = 'returned'
       WHERE id = ? AND user_id = ? AND status = 'active'`,
      [req.params.id, req.session.userId]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Checkout not found' });
    res.json({ message: 'Game returned' });
  } catch (err) {
    next(err);
  }
};

// DELETE: remove a checkout (only your own)
exports.remove = async (req, res, next) => {
  try {
    if (invalid(req, res)) return;
    const [result] = await pool.query(
      'DELETE FROM checkouts WHERE id = ? AND user_id = ?',
      [req.params.id, req.session.userId]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Checkout not found' });
    res.json({ message: 'Checkout deleted' });
  } catch (err) {
    next(err);
  }
};
