const express = require("express");
const { userAuth } = require("../middleware/auth");
const requestRouter = express.Router();
const ConnectionRequestModel=require("../models/connectionRequest");
const {User}=require("../models/user");


requestRouter.post("/request/send/:status/:userId", userAuth, async (req, res) => {
  try {
    const fromId = req.user;
    const toId=req.params.userId;
    const status=req.params.status;
const isStatusValid=["ignored","interested"];
if(!isStatusValid.includes(status)){
  return res.status(400).json({ message: "Invalid status" });
}
const isUserValid = await User.findById(toId);
if(!isUserValid){
  return res.status(400).json({ message: "Invalid user" });
}
const existingRequest=await ConnectionRequestModel.findOne({$or:[{fromId,toId},{fromId:toId,toId:fromId}]});
if(existingRequest){
  return res.status(400).json({ message: "Request already exists" });
}

    const connection =new ConnectionRequestModel({
      fromId,
      toId,
      status
    });
   const data= await connection.save();
    res.status(201).json({ message: "Request sent successfully", data });

    // Implement the logic to send a request from fromUserId to toUserId
   
  } catch (err) {
    res.status(500).send("Error:" + err.message);
  }
});

requestRouter.post("/request/review/:status/:requestId",userAuth,async(req,res)=>{
  try{
    const loggedInUser=req.user;
    const {status, requestId} = req.params;
    const isStatusValid=["accepted","rejected"];
    if(!isStatusValid.includes(status)){
      return res.status(400).json({ message: "Invalid status" });
    }
  
    const isConnectionValid=await ConnectionRequestModel.findOne({_id:requestId, toId:loggedInUser,status:"interested"});
    if(!isConnectionValid){
      return res.status(400).json({ message: "Invalid connection request" });
    }
    isConnectionValid.status=status;
    await isConnectionValid.save();
    res.status(200).json({ message: "Request reviewed successfully", data: isConnectionValid });
  } catch (err) {
    res.status(500).send("Error:" + err.message);
  }
});

module.exports = requestRouter;