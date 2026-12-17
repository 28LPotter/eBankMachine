const express = require("express");
const router = express.Router()

router.get("/checks", (req, res) => {
    res.end("checks")
})

module.exports = router;