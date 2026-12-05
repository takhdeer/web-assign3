const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings.js')

//Returns JSON for the single painting whose id matches the provided id
router.get('/:id', (req, res) => {
    const id = req.params.id
    const painting = paintings.find(p => p.paintingID === Number(id))
    if (!painting) { res.json({error: `No painting found with id ${id}`})}
    else {
        res.json(painting);
    }
});

module.exports = router;