const express = require('express');
const session = require('express-session');
const path = require('path')

const app = express();

app.use(express.static("public"))

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/pages'));

app.use(
    express.urlencoded({
        extended: true,
        inflate: true,
        limit: "1mb",
        parameterLimit: 5000,
        type: "application/x-www-form-urlencoded",
    })
);

app.get('/login', (req, res) => {

    res.render('login')

})




app.listen(3000, () => {
    console.log('Server started!')
})