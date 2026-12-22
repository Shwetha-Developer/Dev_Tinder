const express = require("express");
const bcrypt = require('bcrypt');
const app = express();
const { User } = require("./models/user");
const { connectDB } = require("./config/database");
const {validateSignUpData} = require('./utils/validation');
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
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
      const token=jwt.sign({_id:user._id}, "DEV@Tinder$790");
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

app.get("/profile", async (req, res) => {
  try {
    const token = req.cookies.token;
    //validate my tokens
    const isTokenValid = jwt.verify(token, "DEV@Tinder$790");
    const user = await User.findById(isTokenValid._id);
    if (!token) {
      return res.status(401).send("Unauthorized");
    }
    console.log("Token:", token);
    // Here you would typically verify the token and fetch the user profile
    res.send(user);
  } catch (err) {
    res.status(500).send("Error:" + err.message);
  }
});

app.get("/user", async (req, res) => {
  let email = req.body.email;
  console.log(email);
  try {
    let user = await User.find({ email: email });
    if (user.length) {
      res.send(user);
    } else {
      res.status(404).send("user not found");
    }
  } catch (err) {
    res.status(500).send("something went wrong");
  }
});

app.get("/feed", async (req, res) => {
  try {
    let user = await User.find({});
    res.send(user);
  } catch (err) {
    res.status(500).send("something went wrong");
  }
});

//FIND USER BY ID
app.use("/userId", async (req, res) => {
  let id = req.body._id;
  try {
    let user = await User.findById(id);
    res.send(user);
  } catch (err) {
    res.status(500).send("soething went wrong");
  }
});

//delete user
app.delete("/user", async (req, res) => {
  let id = req.body.id;
  try {
    await User.findByIdAndDelete(id);
    res.send("user deleted successfully");
  } catch (err) {
    res.status(500).send("soething went wrong");
  }
});

// update user
app.patch("/user/:userId", async (req, res) => {
  let userId = req.params.userId;
  let data = req.body;
  
  try {
    const ALLOWED_UPDATES=["password","age","gender","photoUrl","about","skills"];
  const isUpdatedAllowed=Object.keys(data).every(key => ALLOWED_UPDATES.includes(key));
  console.log(isUpdatedAllowed);
  if(!isUpdatedAllowed){
   res.status(400).send("update not possible");
  }
  if(data?.skills.length>10){
    return res.status(400).send("Skills cannot exceed 10 items");
  }
    let user = await User.findByIdAndUpdate({ _id: userId }, data, {
      returnDocument: "after",
      runValidators: true,
    });
    console.log(user);
    res.send("user updated successfully");
  } catch (err) {
    res.status(500).send("soething went wrong");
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
