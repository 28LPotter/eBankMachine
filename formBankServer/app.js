const express = require('express');
const session = require('express-session');

const main = require("./routes/main.js")
const debug = require("./routes/debug.js")
const transactions = require("./routes/transactions.js")
const checks = require("./routes/checks.js")
const manage = require("./routes/manage.js")

const path = require('path')

const app = express();

app.use(express.static("public"))
app.use(
    express.urlencoded({
        extended: true,
        inflate: true,
        limit: "1mb",
        parameterLimit: 5000,
        type: "application/x-www-form-urlencoded",
    })
);

// EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/views'));

// ROUTES
app.use(main);
app.use(transactions);
app.use(checks);
app.use(debug);
app.use(manage);

app.get("/", (req, res) => {
    res.redirect("/login")
})

app.listen(3000, () => {
    console.log('Server started!')
})