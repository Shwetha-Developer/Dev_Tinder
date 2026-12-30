const express = require("express");
const bcrypt = require('bcrypt');
const app = express();
const { User } = require("./models/user");
const { connectDB } = require("./config/database");
const cors = require("cors");

const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

app.use(cors({
  origin:"http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
//create api


const authRouter = require("./router/auth");
const profileRouter = require("./router/profile");
const requestRouter = require("./router/request");
const userRouter = require("./router/user");

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);




connectDB()
  .then(() => {
    console.log("Database connected successfully");
    app.listen(7777, () => {
      console.log("server connected successfully on port number is 7777...");
    });
  })
  .catch((err) => {
    console.error("Database connection failed", err);
  });
