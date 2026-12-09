const express=require('express');

const app=express();
// app.use("/user",(req,res)=>{
//     res.send("sdjfhdjsfgdhj");
// })
//this will only handle GET call to /user
app.get("/user/:userId",(req,res)=>{
    console.log(req.params);
    res.send({firstname:"shwetha",lastname:"gowda"});
})
// app.post("/user",(req,res)=>{
//     res.send("data saved successfully");
// })
// app.delete("/user",(req,res)=>{
//     res.send("data deleted successfully");
// })
// app.put("/user",(req,res)=>{
//     res.send("data updated successfully");
// })
// // this will match all the http method API calls to /test
// app.use("/test",(req,res)=>{
//     res.send("hello world from test");
// })


app.listen(7777,()=>{
    console.log("server connected successfully on port number is 7777...")
})

