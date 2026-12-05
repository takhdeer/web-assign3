const express = require('express')
const router = express.Router();
const paintings = require('../utils/readPaintings')

router.get(['/', '/:min'], (req, res) => {
    res.json({error: 'Minimum and maximum years are required'});
});

router.get('/:min/:max', (req, res) => {
    const min = Number(req.params.min);
    const max = Number(req.params.max);

    if (!Number.isInteger(min) || !Number.isInteger(max)) {
        return res.json({error: 'Minimum and maximum years must be integers'});
    }
    if (min > max) {
        return res.json({error: 'Minimum year cannot be greater than maximum year'});
    }

    const paintingsByYear = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max);
    if (paintingsByYear.length === 0) {
        return res.json({error: `No paintings found between ${min} and ${max}`});
    }
    res.json(paintingsByYear);
});

module.exports = router
