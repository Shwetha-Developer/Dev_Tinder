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
const validateEditProfileData=(req)=>{
    const allowedFields = ["firstName", "lastName", "age", "gender", "about", "skills"];
    const isEditAllowed=Object.keys(req.body).every((field)=>allowedFields.includes(field));
return isEditAllowed;
}
const validatePassword=(req)=>{
    const { currentPassword, newPassword } = req.body;
    if(!currentPassword || !newPassword){
        throw new Error("Both current and new passwords are required");
    }else if(!validator.isStrongPassword(newPassword)){
        throw new Error("New password is not strong enough");
    }else if(currentPassword === newPassword){
        throw new Error("New password must be different from the current password");
    }
}
module.exports = {
    validateSignUpData,
    validateEditProfileData,
    validatePassword
}