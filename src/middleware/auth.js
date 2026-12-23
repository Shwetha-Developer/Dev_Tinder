const jwt = require("jsonwebtoken");
const { User } = require("../models/user");// adjust to your path

const userAuth=async (req, res, next) => {
  try{
const {token}=req.cookies;
if(!token){
  return res.status(401).json({ message: "Please log in" });
}
const isTokenValid=jwt.verify(token,"DEV@Tinder$790");
if(!isTokenValid){
  return res.status(401).json({ message: "Invalid or expired token" });
}
const {_id}=isTokenValid;
const user=await User.findById(_id);
if(!user){
  return res.status(401).json({ message: "User not found" });
}
req.user=user;
next();
  }
catch (err) {
  res.status(500).json({ message: "Internal server error" });
}
}

module.exports = { userAuth };