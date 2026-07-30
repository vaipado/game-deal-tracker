const express = require('express');
const router = express.Router();
const dealsController = require('../controllers/dealsController.js');

router.get('/', dealsController.getDeals);

module.exports = router;