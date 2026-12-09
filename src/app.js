const express=require('express');

const app=express();

app.get("/user",(req,res)=>{
    // try{
throw new Error("User route error");
    res.send("This will not be reached due to the error");
//     }catch(err){
// res.status(500).send("some error contact support team");
//     }
    
})
app.use("/",(err,req,res,next)=>{
    console.error(err.stack);
    res.status(500).send("Something went wrong!");
});
app.listen(7777,()=>{
    console.log("server connected successfully on port number is 7777...")
})

