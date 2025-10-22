const express = require("express");
const app = express();

// make the api accept json
app.use(express.json());

// All the routes
const artistsRouter = require('./routes/artists');
const goatsRouter = require('./routes/goats');
const rankingsRouter = require('./routes/rankings');
const songsRouter = require('./routes/songs');
const votingsRouter = require('./routes/votings');


app.use('/artists', artistsRouter);
app.use('/goats', goatsRouter);
app.use('/rankings', rankingsRouter);
app.use('/songs', songsRouter);
app.use('/votings', votingsRouter);


console.log("...SERVER IS RUNNING...");

app.listen(3000);