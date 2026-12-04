const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true
    },
    confirmPassword:{
        type:String,
        required:true
    },
    profilePicture:{
        imagePath:{type:String},
        imageId:{type:String}
    },
    status:{
        type:String,
        enum:['Active','inActive','Suspended'],
        default:'inActive'
    },
    isVerified:{
        type:String,
        default: false
    },
    otp:{
        type:String,
        required:true
    },
    otpExpires:{
        type:String
    }
})

const userModel = mongoose.model('User', userSchema)
module.exports = userModel