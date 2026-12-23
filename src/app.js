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
    const isPasswordValid=await bcrypt.compare(password, user.password);
    if(isPasswordValid){
      //create a JWT Token
      const token=jwt.sign({_id:user._id}, "DEV@Tinder$790",{ expiresIn: "1d" });
      //Add the token to cookie and send the response back to the user
      res.cookie("token", token);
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
