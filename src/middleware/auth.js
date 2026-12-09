const adminAuth=(req,res,next)=>{
    console.log("Admin route accessed");
    let token="admin";
    const isAdmin = token === "admin";
    if(!isAdmin){
        return res.status(403).send("Access denied");
    }else{
       next();
    }
};
const userAuth=(req,res,next)=>{
    console.log("User route accessed");
    let token="ushger";
    const isUser = token === "user";
    if(!isUser){
        return res.status(403).send("Access denied");
    }else{
       next();
    }
};
module.exports = { adminAuth, userAuth };