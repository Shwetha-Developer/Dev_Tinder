const mongoose=require('mongoose');
const connectDB=async()=>{
    await mongoose.connect("mongodb+srv://shwethahn999_db_user:SJJaEUM5vISR0CmJ@cluster0.lhwnoaz.mongodb.net/devTinder");}

module.exports={connectDB};