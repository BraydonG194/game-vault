const pool = require('../db');

// READ: list games with their platform (JOIN) and pagination (scalability)
exports.list = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 50);
    const offset = (page - 1) * limit;

    const [rows] = await pool.query(
      `SELECT g.id, g.title, g.genre, g.release_year, p.name AS platform,
              g.copies - COUNT(c.id) AS available
       FROM games g
       JOIN platforms p ON g.platform_id = p.id
       LEFT JOIN checkouts c ON c.game_id = g.id AND c.status = 'active'
       GROUP BY g.id, p.name
       ORDER BY g.title
       LIMIT ? OFFSET ?`,
      [limit, offset]
    );
    const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM games');

    res.json({ games: rows, page, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

exports.platforms = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT id, name FROM platforms ORDER BY name');
    res.json(rows);
  } catch (err) {
    next(err);
  }
};
