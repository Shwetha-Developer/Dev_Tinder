const mongoose=require('mongoose');

const userSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },age:{
        type:Number,
        min:18,
    },gender:{
        type:String,
        validate(value){
if(!['male','female','other'].includes(value)){
    throw new Error('Gender must be either male, female, or other');
}
        }
    },photoUrl:{
        type:String,
        default:"https://example.com/default-photo.jpg"
    },about:{
        type:String,
        default:"This is a default about of the User!"
    },skills:{
        type:[String],
    }
},{
    timestamps:true,
})
const User=mongoose.model('User',userSchema);
module.exports={User};