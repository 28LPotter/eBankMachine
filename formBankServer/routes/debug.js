const express = require("express");
const router = express.Router()

router.get("/debug", (req, res) =>  {
    res.end("debug")
})

module.exports = router;