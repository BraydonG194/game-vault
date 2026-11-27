const express = require('express');
const games = require('../controllers/gamesController');

const router = express.Router();

router.get('/', games.list);              // ?page=1&limit=10
router.get('/platforms', games.platforms);

module.exports = router;
