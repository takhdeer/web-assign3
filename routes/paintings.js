const express = require('express')
const router = express.Router();
const { readFileSync } = require('node:fs');
const { join } = require('node:path')

const jsonPath = join(__dirname, '../data/paintings-nested.json');
const paintings = JSON.parse(readFileSync(jsonPath, 'utf-8'));

// Returns JSON for all paintings
router.get('/', (req, res) => {
    res.json(paintings);
});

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