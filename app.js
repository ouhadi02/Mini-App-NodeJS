const express = require('express');
const mongoose = require('mongoose');
const path = require("path");
const authroutes = require('./routes/authroutes');
const cookieParser = require('cookie-parser');
const { requireAuth, checkUser } = require('./middlware/authMidelware');


const app = express();

// middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


// database connection
const dbURI = 'mongodb+srv://titima:test1234@cluster0.mdoomzs.mongodb.net/nodejs';


mongoose.connect(dbURI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

// routes

app.use((req, res, next) => {
    res.locals.user = req.user || null;
    next();
  });

 

app.get(checkUser);

app.get('/', (req, res) => {
    res.render('home')}
);
app.get('/smoothies', requireAuth, (req, res) => res.render('smoothies'));

app.listen(3000, () => {
    console.log(`Server running on http://localhost:${3000}`);

});

app.use(authroutes);




// cookies




