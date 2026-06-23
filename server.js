const express = require("express");
const app = express();
const session = require("express-session");
const MongoDBStore = require("connect-mongodb-session")(session);
const router = express.Router();
const morgan = require("morgan");
const mongoose = require("mongoose");
const path = require("path");
const helmet = require("helmet");
const cors = require("cors");
const winston = require("winston"); // [Assignment Week 3] Winston Import kiya

// Constants
const {
  HOST,
  PORT,
  SESS_SECRET,
  NODE_ENV,
  IS_PROD,
  COOKIE_NAME,
} = require("./config/config");
const { MongoURI } = require("./config/database");
const MAX_AGE = 1000 * 60 * 60 * 3; // Three hours

// [Assignment Week 3] Winston Logger Setup[cite: 1]
const logger = winston.createLogger({
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'security.log' }) // Yeh security.log file banaye ga[cite: 1]
  ]
});

// Connecting to Database
mongoose
  .connect(MongoURI, {
    useNewUrlParser: true,
    useCreateIndex: true,
  })
  .then(() => {
    console.log("MongoDB connected...");
    logger.info("MongoDB database connected successfully"); // Log entry
  })
  .catch((err) => {
    console.log(err);
    logger.error(`Database connection error: ${err.message}`); // Error log
  });

// setting up connect-mongodb-session store
const mongoDBstore = new MongoDBStore({
  uri: MongoURI,
  collection: "mySessions",
});

// Express Bodyparser
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

//Morgan setup
app.use(morgan("dev"));

// Express-Session
app.use(
  session({
    name: COOKIE_NAME, 
    secret: SESS_SECRET,
    resave: true,
    saveUninitialized: false,
    store: mongoDBstore,
    cookie: {
      maxAge: MAX_AGE,
      sameSite: false,
      secure: IS_PROD,
    },
  })
);

// [Assignment Week 2] Secure HTTP Headers using Helmet[cite: 1]
app.use(helmet());[cite: 1]

// Middleware to log every security/web request
app.use((req, res, next) => {
  logger.info(`Incoming Request: ${req.method} ${req.url} from ${req.ip}`);
  next();
});

// Below corsOptions are for Local development
const corsOptions = {
  origin: "http://localhost:3000",
  credentials: true,
  optionsSuccessStatus: 200, 
};

app.use(cors(corsOptions));

router.get("/", (req, res) => res.send("HELLO FRIEND"));

// API / Routes;
IS_PROD
  ? app.use("/sessions-auth-app/api/users", require("./routes/users"))
  : app.use("/api/users", require("./routes/users"));

app.listen(PORT, () => {
  console.log(`Server started on http://${HOST}:${PORT}`);
  logger.info(`Application started on http://${HOST}:${PORT}`); // [Assignment Week 3 Requirement][cite: 1]
});