const { readFileSync } = require('node:fs');
const { join } = require('node:path')

const jsonPath = join(__dirname, '../data/galleries.json');
const galleries = JSON.parse(readFileSync(jsonPath, 'utf-8'));

module.exports = galleries;
