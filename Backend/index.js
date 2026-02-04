const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

const multer = require('multer');
const cors = require('cors');
const passport = require('passport');
const session = require('express-session');
const authRoutes = require('./routes/auth');
const mongoose = require('mongoose');
const leaderRoutes = require('./routes/leaderBoard');
const feedbackRoutes = require('./routes/feedback');
const userCreateRoutes = require('./routes/user');
const communityRoutes = require('./routes/Comm');
let projectRoutes = require('./routes/project');
const bodyParser = require('body-parser');
const User = require('./models/User');
const createCommunities = require('./seed');
const { MongoClient, ServerApiVersion } = require('mongodb');
const MongoStore = require('connect-mongo'); // 1. Import MongoStore

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => {
    console.error("MongoDB connection failed ❌");
    console.error(err.message);
    process.exit(1);
  });

//  createCommunities();
const GoogleStrategy = require("passport-google-oauth20").Strategy;

//
// --- 2. CONFIGURE SESSION AND MONGOSTORE ---
// This MUST come BEFORE passport.initialize() and passport.session()
//
app.use(session({
    // Use a real secret from your .env file
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    // Tell session to use connect-mongo to store sessions in your DB
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI,
        ttl: 14 * 24 * 60 * 60 // = 14 days. Sessions will auto-delete after 2 weeks
    })
}));
// --- END SESSION CONFIG ---
//

const backendUrl = process.env.BACKEND_URL || 'http://localhost:5000';
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
console.log("BACKEND_URL =", process.env.BACKEND_URL);

const backendUrl =
  (process.env.BACKEND_URL || "http://localhost:5000").replace(/\/$/, "");

console.log("Normalized BACKEND_URL =", backendUrl);


const backendUrl =
  (process.env.BACKEND_URL || "http://localhost:5000").replace(/\/$/, "");

console.log("Normalized BACKEND_URL =", backendUrl);

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${backendUrl}/auth/google/callback`,
      scope: ["profile", "email"],
    },
    function (accessToken, refreshToken, profile, done) {
      done(null, profile);
    }
  )
);



//
// --- 3. INITIALIZE PASSPORT (IN THE CORRECT ORDER) ---
//
app.use(passport.initialize());
app.use(passport.session()); // This links Passport to your session

function checkEmail(email) {
  // Your logic here
}

passport.serializeUser((user, done) => {
  // console.log(user)
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

//
// --- 4. CONFIGURE CORS AND ROUTES ---
//
app.use(
    cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true })
);

app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

app.use(authRoutes);
app.use(feedbackRoutes);
app.use(userCreateRoutes);
app.use(leaderRoutes);
app.use(projectRoutes);
app.use(communityRoutes);
// createCommunities();

app.get('/', (req, res) => {
    res.send("Welcome to CollabSphere Backend");
});

//
// --- 5. SERVER LISTEN (FOR LOCAL DEV) AND EXPORT (FOR VERCEL) ---
//
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server listening on port ${PORT}`);
});


module.exports = app;