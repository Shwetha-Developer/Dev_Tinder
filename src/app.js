const express=require('express');

const app=express();
const { adminAuth,userAuth } = require('./middleware/auth');

// Apply admin authentication middleware to all /admin routes/
app.use("/admin", adminAuth);
app.use("/user", userAuth);

app.get("/user/getAllData",(req,res,next)=>{
   res.send("All user data")
})
app.get("/admin/getAllData",(req,res,next)=>{
   res.send("All user data")
   
})
app.get("/admin/deleteData",(req,res,next)=>{
   res.send("User data deleted")
})

app.listen(7777,()=>{
    console.log("server connected successfully on port number is 7777...")
})

