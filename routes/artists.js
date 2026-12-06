const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings')

router.get('/', (req, res) => {
    const artists = paintings.map(p => p.artist);
    res.json(artists);
});

// sort by country
router.get('/:country', (req, res) => {
    const country = req.params.country;
    const artists = paintings
        .filter(p => p.gallery.country === country)
        .map(p => p.artist)
    res.json(artists);
});

module.exports = router