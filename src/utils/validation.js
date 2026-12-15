const validator = require('validator');
const validateSignUpData=(req)=>{
    const { firstName, lastName, email,password } = req.body;
    if(!firstName || !lastName){
        throw new Error("Name is not valid")
    }else if(firstName.length<4 || lastName.length<3){
        throw new Error("Name is too short")
    }else if(!validator.isEmail(email)){
        throw new Error("Email is not valid");
    }else if(!validator.isStrongPassword(password)){
        throw new Error("Password is not strong enough");
    }
}
module.exports = {
    validateSignUpData
}