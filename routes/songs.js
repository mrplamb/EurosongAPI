const express = require('express');
const router = express.Router();

// we will use the prisma client to connect with the database
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

//---------------
//GET song
//---------------

router.get('/', async (req, res) => {
    const songs = await prisma.songs.findMany({
        include: {
            arists: true
        }
    });
    res.json(songs);
})


//---------------
//POST song
//---------------
router.post('/', async (req, res) => {
    let artistId = req.body.artist_id;
    let songName = req.body.name;

    const newSong = await prisma.songs.create({
        data: {
            name: songName,
            artist_id: artistId
        }
    });

    res.json(newSong);
})

//---------------
//DELETE song
//---------------
router.post('/', (req, res) => {
    // @todo: link to database
    res.send("[DELETE] add new song");
})



module.exports = router;