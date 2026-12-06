const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings')

router.get('/', (req, res) => {
    const galleries = paintings.map(p => p.gallery);
    res.json(galleries);
});

// sort by country
router.get('/:country', (req, res) => {
    const country = req.params.country;
    const galleries = paintings
        .filter(p => p.gallery.country === country)
        .map(p => p.gallery)
    res.json(galleries);
});

module.exports = router