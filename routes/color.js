const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings')

router.get('/:name', (req, res) => {
    const name = req.params.name.trim();
    if (!name) {
        return res.json({error: 'Name is required'});
    }

    const searchColor = name.toLowerCase();
    const matchingPaintings = paintings.filter(
        p => p.details.annotation.dominantColors.some(
            c => c.name.toLowerCase().includes(searchColor)));
    if (matchingPaintings.length === 0) {
        return res.json(
            {error: `No painting found with color: ${name}`, 
            message: 'Check Case Sensitive'} 
        );
    }
    res.json(matchingPaintings);
});

module.exports = router
