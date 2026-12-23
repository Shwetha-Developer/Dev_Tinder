const express = require("express");
const bcrypt = require('bcrypt');
const app = express();
const { User } = require("./models/user");
const { connectDB } = require("./config/database");
const {validateSignUpData} = require('./utils/validation');
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { userAuth } = require("./middleware/auth");
app.use(express.json());
app.use(cookieParser());
//create api
app.post("/signup", async (req, res) => {
  try {
    validateSignUpData(req);
    const { firstName, lastName, email, password } = req.body;
    const hashedPassword=await bcrypt.hash(password, 10);
    //create a new user instance with the userObject
    const user = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });
    const savedUser = await user.save();
    res.status(201).send("User created successfully");
  } catch (err) {
    res.status(500).send("Error:" + err.message);
  }
});

app.post("/login", async (req, res) => {
  try{
    const { email, password } = req.body;
    const user=await User.findOne({ email });
    if(!user){
      return res.status(404).send("User not found");
    }
    const isPasswordValid=await user.passwordCompare(password);
    if(isPasswordValid){
      const token=user.getJwt();
      res.cookie("token", token,{expires: new Date(Date.now() + 24 * 60 * 60 * 1000)});
      res.send("Login successful");
    }else{
      return res.status(401).send("Invalid password");
    }
  } catch (err) {
    res.status(500).send("Error:" + err.message);
  }
});

app.get("/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (err) {
    res.status(500).send("Error:" + err.message);
  }
});

app.post("/sendRequestUser",userAuth,async (req, res) => {
  try {
    const user=req.user;
    // Implement the logic to send a request from fromUserId to toUserId
    res.send(user.firstName + " sent a request successfully");
  } catch (err) {
    res.status(500).send("Error:" + err.message);
  }
});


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
