const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings')

router.get('/', (req, res) => {
    res.json({error: 'Text is required'});
});

router.get('/:text', (req, res) => {
    const text = req.params.text.trim();
    if (!text) {
        return res.json({error: 'Text is required'});
    }

    const searchText = text.toLowerCase();
    const matchingPaintings = paintings.filter(p => p.title.includes(searchText));
    if (matchingPaintings.length === 0) {
        return res.json(
            {error: `No title found with text: ${text}`, 
            message: 'Check Case Sensitive'} 
        );
    }
    res.json(matchingPaintings);
});

module.exports = router
