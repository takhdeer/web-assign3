const express = require('express')
const router = express.Router();
const galleries = require('../utils/readGalleries.js')

router.get('/', (req, res) => {
    res.json(galleries);
});

router.get('/:country', (req, res) => {
    const country = req.params.country;
    const searchCountry = country.toLowerCase();
    const matchingGalleries = galleries
    .filter(gallery => gallery.GalleryCountry?.toLowerCase() === searchCountry);
    if (matchingGalleries.length === 0) {
        return res.json({error: `No galleries found in country: ${country}`});
    }
    res.json(matchingGalleries);
});

module.exports = router
