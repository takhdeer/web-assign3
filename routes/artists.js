const express = require('express')
const router = express.Router();
const artists = require('../utils/readArtists.js')

router.get('/', (req, res) => {
    res.json(artists);
});

router.get('/:country', (req, res) => {
    const country = req.params.country;
    const searchCountry = country.toLowerCase();
    const matchingArtists = artists.filter(artist => artist.Nationality?.toLowerCase() === searchCountry);
    if (matchingArtists.length === 0) {
        return res.json({error: `No artists found from country: ${country}`});
    }
    res.json(matchingArtists);
});

module.exports = router
