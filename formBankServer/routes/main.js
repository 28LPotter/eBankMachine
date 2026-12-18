const express = require("express");
const router = express.Router()

data = {
    debugAccess: true,
    managementAccess: true,

    username: "USER",
    userdata: {
        digipogs: 0,
        debt: 474
    },

    buttons: [
        ["Transactions","/transactions"],["Checks","/checks"]
    ]
}

router.get("/home", (req, res) => {
    res.render("home.ejs", data)
})

router.get("/login", (req, res) => {
    res.render("login.ejs")
})

module.exports = router;