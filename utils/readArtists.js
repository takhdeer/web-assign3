const { readFileSync } = require('node:fs');
const { join } = require('node:path')

const jsonPath = join(__dirname, '../data/artists.json');
const artists = JSON.parse(readFileSync(jsonPath, 'utf-8'));

module.exports = artists;