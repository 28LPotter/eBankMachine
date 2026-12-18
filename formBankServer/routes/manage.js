const express = require("express");
const router = express.Router()

router.get("/manage", (req, res) =>  {
    res.end("management")
})

module.exports = router;