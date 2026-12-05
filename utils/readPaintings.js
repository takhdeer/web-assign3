const { readFileSync } = require('node:fs');
const { join } = require('node:path')

const jsonPath = join(__dirname, '../data/paintings-nested.json');
const paintings = JSON.parse(readFileSync(jsonPath, 'utf-8'));

module.exports = paintings;