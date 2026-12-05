import express from 'express';
import paintingsRouter from './routes/paintings.js';

const app = express();
const port = process.env.port || 8081

//routes
app.use('/api/paintings', paintingsRouter);


app.listen(port, () => {
    console.log(`listening on port ${port}`)
});
