const express = require('express');
const userRouter = express.Router();
const {userAuth} = require('../middleware/auth');
const connectionRequestModel = require('../models/connectionRequest');
const {User} = require('../models/user');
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

userRouter.get("/feed", userAuth, async (req, res) => {
    try{
        // user see all users card except
        //0. his own card
        //1.his connection
        //2.ignored users
        //3.already sent connection requests
        //4.already received connection requests

        const loggedUser = req.user;
        const page = parseInt(req.query.page) || 1;
        let limit=parseInt(req.query.limit)||10;
        limit=limit > 50 ? 50:limit;

        const skip=(page-1)*limit;
        //find all the connection requests (sent + received)

        const connections=await connectionRequestModel.find({
            $or:[
                {fromId: loggedUser._id},
                {toId: loggedUser._id}
            ]
        }).select("fromId toId");
        const hideUserFromFeed=new Set();
        connections.forEach(con=>{
            hideUserFromFeed.add(con.fromId.toString());
            hideUserFromFeed.add(con.toId.toString());
        });
        const usersToShow=await User.find({
            $and:[
                {_id:{$nin:Array.from(hideUserFromFeed)}},
                {_id:{$ne: loggedUser._id}}
            ]
        }).select(USER_SAFE_DATA).skip(skip).limit(limit);
        res.json({users: usersToShow});

    }catch(err){
        res.status(500).json({error: "Internal server error",err: err.message});
    }
});
module.exports = userRouter;