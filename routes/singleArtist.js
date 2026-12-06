const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings')

router.get('/:id', (req, res) => {
    const id = req.params.id;

    const matchingPaintings = paintings.filter(p => p.artist.artistID === Number(id));
    if (matchingPaintings.length === 0) {
        return res.json({error: `No paintings found for artist ID: ${id}`});
    }
    res.json(matchingPaintings);
});

module.exports = router
