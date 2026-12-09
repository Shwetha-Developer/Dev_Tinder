const express=require('express');

const app=express();
// app.use("route",rH,[rH2,rH3,rH4]);
app.get("/user",[(req,res,next)=>{
    //route handler
    console.log("handling the route user");
     next();
},(req,res,next)=>{
    console.log("handling the second middleware for user route");
    //  res.send("2nd response successfully");
     next();
},(req,res,next)=>{
    console.log("handling the third middleware for user route");
    //  res.send("3nd response successfully");
     next();
},(req,res,next)=>{
    console.log("handling the fourth middleware for user route");
     res.send("4th response successfully");
     next();
}])



app.listen(7777,()=>{
    console.log("server connected successfully on port number is 7777...")
})

