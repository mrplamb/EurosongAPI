const express = require('express');
const router = express.Router();

const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

//---------------
//GET ranking
//---------------

router.get('/', async(req, res) => {
 
    const ranking = await prisma.$queryRaw`
    SELECT 
        S.song_id, S.name AS songname, A.name AS artistname, SUM(Points) AS totalpoint
    FROM
        Votes AS V
            INNER JOIN songs AS S USING(song_id)
            INNER JOIN artists AS A USING(artist_id)
    GROUP BY
        S.song_id
    ORDER BY
        SUM(Points) DESC;
    `
    res.json(ranking);
});



module.exports = router;