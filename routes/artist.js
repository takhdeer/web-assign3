const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings')

router.get('/:id', (req, res) => {
    const id = req.params.id;

    if (!id) {res.json({error: `Artist ID is required`})}

    const artist = paintings.find(p => p.artist.artistID === Number(id));
    if (!artist) {res.json({error: `No artist found with id:${id}`})}
    else {res.json(artist)};
});

module.exports = router