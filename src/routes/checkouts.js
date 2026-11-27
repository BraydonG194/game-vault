const express = require('express');
const { body, param } = require('express-validator');
const requireLogin = require('../middleware/requireLogin');
const checkouts = require('../controllers/checkoutsController');

const router = express.Router();
router.use(requireLogin);

router.get('/', checkouts.mine);                                          // READ (JOIN)
router.post('/', body('gameId').isInt({ min: 1 }), checkouts.create);     // CREATE
router.put('/:id/extend', param('id').isInt({ min: 1 }), checkouts.extend); // UPDATE
router.put('/:id/return', param('id').isInt({ min: 1 }), checkouts.returnGame); // UPDATE
router.delete('/:id', param('id').isInt({ min: 1 }), checkouts.remove);   // DELETE

module.exports = router;
