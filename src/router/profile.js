const express=require("express");
const { userAuth } = require("../middleware/auth");
const { validateEditProfileData,validatePassword } = require("../utils/validation");
const profileRouter=express.Router();
const bcrypt = require("bcrypt");

profileRouter.get("/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (err) {
    res.status(500).send("Error:" + err.message);
  }
});

profileRouter.patch("/profile/edit",userAuth,async(req,res)=>{
  try{
    if(!validateEditProfileData(req)){
      return res.status(400).send("Invalid fields in request");
    }
    const loggedUser = req.user;
    Object.keys(req.body).forEach((key)=>(loggedUser[key]=req.body[key]));
    await loggedUser.save();
    res.json({message:`${loggedUser.firstName}, your profile updated successfully`,data:loggedUser});
  } catch (err) {
    res.status(500).send("Error:" + err.message);
  }
});

profileRouter.patch("/profile/change-password",userAuth,async(req,res)=>{
try{
  validatePassword(req);
  const { currentPassword, newPassword } = req.body;
  const loggedUser=req.user;
  const isCurrentPasswordcorrect=await loggedUser.passwordCompare(currentPassword);
  if(!isCurrentPasswordcorrect){
    return res.status(400).send("Current Password is incorrect");
  }
   const hashedPassword=await bcrypt.hash(newPassword, 10);
  loggedUser.password = hashedPassword;
  await loggedUser.save();
  res.json({message:`${loggedUser.firstName}, your password updated successfully`});

}catch(err){
  res.status(500).send("Error:" + err.message);
}
});

module.exports = profileRouter;