const express = require('express')
const paintingsRouter = require('./routes/paintings.js');
const singlePaintingRouter = require('./routes/singlePainting.js')
const galleryRouter = require('./routes/gallery.js')
const artistRouter = require('./routes/singleArtist.js')
const sortByYearRouter = require('./routes/sortByYear.js')
const textRouter = require('./routes/text.js')
const colorRouter = require('./routes/color.js')
const artistsRouter = require('./routes/artists.js')
const galleriesRouter = require('./routes/galleries.js')

const app = express();
const port = process.env.port || 8081

//routes
app.use('/api/paintings', paintingsRouter);
app.use('/api/painting/gallery', galleryRouter);
app.use('/api/painting/artist', artistRouter)
app.use('/api/painting/title', textRouter);
app.use('/api/painting/year', sortByYearRouter);
app.use('/api/painting/color', colorRouter);
app.use('/api/painting', singlePaintingRouter);
app.use('/api/artists', artistsRouter);
app.use('/api/galleries', galleriesRouter);

app.listen(port, () => {
    console.log(`listening on port ${port}`)
});
