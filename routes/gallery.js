const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings')

router.get('/:id', (req, res) => {
    const id = req.params.id;

    if (!id) {res.json({error: `Gallery ID is required`})}

    const gallery = paintings.find(p => p.gallery.galleryID === Number(id));
    if (!gallery) {res.json({error: `No gallery found with id:${id}`})}
    else {res.json(gallery)};
});

module.exports = router