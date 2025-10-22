const express = require('express');
const router = express.Router();

// we will use the prisma client to connect with the database
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

//---------------
//GET artist
//---------------

router.get('/', async (req, res) => { // async says, wait till you get reponse from db, then, go to the next thing
    let artists = await prisma.artists.findMany() //prisma.{tablename}.cmd
    // @todo: link to database
    res.json(artists);
})


//---------------
// [POST]  Add artist
// Accept JSON { "name" : "dj name"}
// return success
//---------------
router.post('/', async (req, res) => {
    //Check if artist with a name is already in the database
    //similar as SELECT * FROM Artists WHERE name LIKE 'dj ghost'
    const checkArtists = await prisma.artists.create({
        where: {
            name: req.body.name
        }
    });
    console.log(req.body.name);
    res.send("[POST] add new artists");

    //If multiple artists, it means it is already existing and I don't want to create a new one
    if (checkArtist.length > 0) {
    res.json(
        {
            "status": "Artist name already existing"
        }
    )
    } else {
    const newArtists = await prisma.artists.create({
        data: {
            name: req.body.name
        }
    });
    res.json(newArtist);
}
})



//---------------
//DELETE artist
//---------------
router.delete('/', async (req, res) => {
    // link to database
    const deleteArtists = await prisma.artists.delete({
        where: {
            artist_id: parseInt(deletedArtistId)
        }
    });
    res.json(deleteArtists);
})


//---------------
//PUT artist
//---------------
router.put('/', async(req, res) => {
    const updatedArtistId = req.params.id;
    const updatedName = req.body.name;

    const updatedArtist = await prisma.artists.update({
        where: {
            artist_id: parseInt(updatedArtistId)
        },
        data: {
            name: updatedName
        }
    });
    res.json(updatedArtist);

})


module.exports = router;