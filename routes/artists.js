const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings')

router.get('/', (req, res) => {
    const artists = paintings.map(p => p.artist);
    res.json(artists);
});

module.exports = router