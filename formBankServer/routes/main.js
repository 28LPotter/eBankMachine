const express = require("express");
const router = express.Router()
require('dotenv').config();
const FORMBAR_API_URL = process.env.FORMBAR_API_URL;
const API_KEY = process.env.API_KEY;

/*userSession = {
    loggedin: false,
    id: undefined,
    pin: undefined,
    balance: undefined
} */


data = {
    loggedin: false,
    debugAccess: true,
    managementAccess: true,

    username: "USER",
    userdata: {
        id: undefined,
        pin: undefined,
        digipogs: undefined,
    },

    buttons: [
        ["Transactions", "/transactions"], ["Checks", "/checks"]
    ]
}

router.get("/home", (req, res) => {

    if (!data.loggedin) {
        return res.redirect("/login");
    }

    res.render("home.ejs", data);
});

router.get("/login", (req, res) => {

    res.render("login.ejs")

})


router.post("/login", async (req, res) => {

    try {
        const success = await verifypin(
            req.body.userid,
            req.body.userpin
        );

        if (success) {
            await refreshSession(req.body.userid, req.body.userpin);
            return res.redirect("/home");
        }

        res.redirect("/login");

    } catch (error) {
        console.error(error);
        res.redirect("/login");
    }

})


async function verifypin(id, pin) {

    const response = await fetch(
        FORMBAR_API_URL + "/api/v1/user/" + id + "/pin/verify",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "API": API_KEY
            },
            body: JSON.stringify({ pin: pin })
        }
    );

    const data = await response.json();

    return data.success;
}

async function findUserInfo(id) {

    const response = await fetch(FORMBAR_API_URL + "/api/v1/user/" + id + "", {
        method: "GET",
        headers: { "Content-Type": "application/json", "API": API_KEY },
    })

    const data = await response.json();

    console.log(data);

    return {
        balance: data.data.digipogs,
        username: data.data.displayName
    };

}


async function refreshSession(id, pin) {

    infoBuffer = await findUserInfo(id)

    data = {
        loggedin: true,
        debugAccess: true,
        managementAccess: true,

        username: infoBuffer.username,
        userdata: {
            id,
            pin,
            digipogs: infoBuffer.balance,
        },

        buttons: [
            ["Transactions", "/transactions"], ["Checks", "/checks"]
        ]
    }

    console.log(data)


}


module.exports = router;