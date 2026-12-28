const express = require('express');
const userRouter = express.Router();
const {userAuth} = require('../middleware/auth');
const connectionRequestModel = require('../models/connectionRequest');

const USER_SAFE_DATA=["firstName","lastName","age","gender"];

userRouter.get("/user/requests/received",userAuth,async (req, res) => {
    try{
const loggedUser=req.user;
// Get all the pending connection request for the logged-in user
const connectionRequests=await connectionRequestModel.find({
        toId:loggedUser._id,
        status:"accepted"
}).populate("fromId", USER_SAFE_DATA)
res.json({connectionRequests});
    }catch(err){
        res.status(500).json({error: "Internal server error",err: err.message});
    }
});

userRouter.get("/user/connections",userAuth,async (req, res) => {
    try{
        const loggedUser=req.user;
        const connections=await connectionRequestModel.find({
            $or:[
                {fromId: loggedUser._id, status: "accepted"},
                {toId: loggedUser._id, status: "accepted"}
            ]
        }).populate("fromId", USER_SAFE_DATA).populate("toId", USER_SAFE_DATA);
        const data = connections.map(connection => {
            if(connection.fromId._id.equals(loggedUser._id)){
                return {
                    toId: connection.toId
                };
            }else{
                return {
                    fromId: connection.fromId
                };  
            }
        });
        res.json({connections: data});
    }catch(err){
        res.status(500).json({error: "Internal server error",err: err.message});
    }
});
module.exports = userRouter;