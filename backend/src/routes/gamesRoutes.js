const express = require('express');
const router = express.Router();
const gamesController = require('../controllers/gamesController');

router.get('/', gamesController.searchGames);
router.get('/:id', gamesController.getGameById);

module.exports = router;