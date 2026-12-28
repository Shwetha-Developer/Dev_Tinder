const mongoose=require("mongoose");
const connectionRequestSchema=mongoose.Schema({
    fromId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User", // reference to the user collection
        required:true,
    },toId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },status:{
        type:String,
        required:true,
        enum:{values:["ignored","interested","accepted","rejected"],message:"Status must be either ignore, intrested, accepted, or rejected"}
    }
},{timestamps:true});

connectionRequestSchema.pre("save",function(){
const connection = this;
if(connection.fromId.equals(connection.toId)){
    throw new Error("Cannot send a connection request to yourself");
}
})

const ConnectionRequestModel=mongoose.model("ConnectionRequest", connectionRequestSchema);
module.exports = ConnectionRequestModel;