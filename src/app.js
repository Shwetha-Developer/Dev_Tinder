const express=require('express');

const app=express();
app.use("/test",(req,res)=>{
    res.send("hello world from test");
})
app.use("/",(req,res)=>{
    res.send("namaste world");
})
app.listen(7777,()=>{
    console.log("server connected successfully on port number is 7777...")
})

