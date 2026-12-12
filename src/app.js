const express=require('express');

const app=express();
const {User}=require("./models/user");
const { connectDB } = require("./config/database");
 //create api
 app.post("/signup",async(req,res)=>{
    try{
        const userObject={
            firstName:"ramu",
            lastName:"kumar",
            email:"ramu@example.com",
            password:"password823",
            age:25,
            gender:"male",
        }
        //create a new user instance with the userObject
        const user=new User(userObject);
        const savedUser=await user.save();
        res.status(201).send("User created successfully");
    }
    catch(err){
        res.status(500).send("Error creating user"+err.message);
    }

 })
connectDB().then(()=>{
    console.log("Database connected successfully");
    app.listen(7777,()=>{
    console.log("server connected successfully on port number is 7777...")
})
}).catch((err)=>{
    console.error("Database connection failed", err);
})


