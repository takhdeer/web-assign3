const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings.js')

// Returns JSON for all paintings
router.get('/', (req, res) => {
    res.json(paintings);
});

module.exports = router;