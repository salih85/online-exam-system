require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const flash = require('connect-flash');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use(cookieParser());

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'exam_secret_key',
    resave: false,
    saveUninitialized: false,
  })
);

app.use(flash());


app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});

app.set('view engine', 'ejs');
app.use(express.static('static'));

app.use('/', require('./routes/authRoutes'));
app.use('/admin', require('./routes/adminRoutes'));
app.use('/student', require('./routes/studentRoutes'));



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    connectDB();
  console.log(`✅ Server running on port ${PORT}`);
});
