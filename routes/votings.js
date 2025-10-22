const express = require('express');
const router = express.Router();

// I need to import prisma logic to use prisma in votings
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();


//---------------
//GET votes
//---------------

router.get('/', async (req, res) => { 
    let votes = await prisma.votes.findMany();
    res.json(votes);
});

//---------------
//POST votings
//---------------
router.post('/', async(req, res) => {
    // add new votes
    //info : song_id and the points
    // post
    //prisma function create

    const songId = req.body.song_id; //const or let, here doesn't matter
    const points = req.body.points; // const = it doesn't change. let = it CAN change

    const newVotes = await prisma.votes.create({
        data: {
            points: points,
            song_id: songId
        }
    });

    res.json(newVotes);
})



module.exports = router;