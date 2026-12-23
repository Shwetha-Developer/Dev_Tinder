const mongoose = require('mongoose');
const validator = require('validator');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 50,
    },
    lastName: {
        type: String,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        validate(value) {            // ✅ single brace
            if (!validator.isEmail(value)) {
                throw new Error('Invalid email address: ' + value);
            }
        },
    },
    password: {
        type: String,
        required: true,
        validate(value) {
            if (!validator.isStrongPassword(value)) {
                throw new Error('Password is not strong enough');
            }
        },
    },
    age: {
        type: Number,
        min: 18,
    },
    gender: {
        type: String,
        lowercase: true,             // "Male" → "male" before validation
        enum: {
            values: ['male', 'female', 'other'],
            message: '{VALUE} is not a valid gender',
        },
    },
    photoUrl: {
        type: String,
        default: 'https://example.com/default-photo.jpg',
        validate(value) {
            if (!validator.isURL(value)) {
                throw new Error('Invalid photo URL: ' + value);
            }
        },
    },
    about: {
        type: String,
        default: 'This is a default about of the User!',
        maxLength: 500,
    },
    skills: {
        type: [String],
        validate(value) {
            if (value.length > 10) {
                throw new Error('Skills cannot be more than 10');
            }
        },
    },
}, {
    timestamps: true,
});

userSchema.methods.getJwt=function(){
    let user=this;
    const token=jwt.sign({_id:user._id}, "DEV@Tinder$790",{ expiresIn: "1d" });
    return token;
}

userSchema.methods.passwordCompare=function(userEnterPassword){
    let user=this;
    const hashPassword=user.password;
    return bcrypt.compare(userEnterPassword, hashPassword);
}

const User = mongoose.model('User', userSchema);
module.exports = { User };