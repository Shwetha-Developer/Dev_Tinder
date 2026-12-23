const express = require("express");
const authRouter=express.Router();
const {validateSignUpData} = require("../utils/validation");
const { User } = require("../models/user");
const bcrypt = require("bcrypt");

authRouter.post("/signup", async (req, res) => {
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

authRouter.post("/login", async (req, res) => {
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

authRouter.post("/logout", async(req,res)=>{
res.cookie("token",null,{expires:new Date(Date.now())});
res.send("Logout successful");
});
module.exports = authRouter;