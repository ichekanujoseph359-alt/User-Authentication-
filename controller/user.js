const userModel = require('../model/userModel')
const cloudinary = require('../config/cloudinary')
const sendEmail = require('../utils/email')
const bcrypt = require('bcrypt')
const otp_generator = require('otp-generator')
const jwt = require('jsonwebtoken')
const {signupTemplate} = require('../utils/emailTemplates')
const fs = require('fs')

exports.register = async (req,res)=> {
    try {
        const {fullName,email,password,confirmPassword} = req.body
        

        const user = await userModel.findOne(email)

        if(user){
            return res.status(400).json({
                message: `User with email:${email} already exists`
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashPass = await bcrypt.hash(password, salt)

        if(hashPass !== confirmPassword){
            return res.status(400).json({
                message: 'Password is not the same as confirmPassword'
            })
        }

        const otp = otp_generator.generate(6, {lowerCaseAlphabets: false, upperCaseAlphabets:false, specialChars:false})

        const otpExpires = new Date(Date.now() + 5 * 60 * 1000)

        const newUser = await userModel.create({fullName, email, password:hashPass, confirmPassword,otp,otpExpires})

        const content = {
            name:newUser.fullName,
            email:newUser.email,
            subject:'Welcome to DMC collections',
            htmlContent:signupTemplate(newUser.fullName, otp, otpExpires.toLocaleString())
        }

        await sendEmail(content)

        res.status(201).json({
            message:'User created successfully',
            data:newUser
        })
    } catch (err) {
        return res.status(500).json({
            message:err.message
        })
    }
}

exports.emailVerification = async (req,res)=> {
    try{
    const {email,otp} = req.body

    const user = await userModel.findOne(email)

    if(user){
        return res.status(400).json({
            message:`User with email: ${email} balready exists`
        })
    }

    if(user.otp !== otp || user.otpExpires < new Date()){
     return res.status(400).json({
        message:'Invalid or Expired otp'
     })
    }

    user.isVerified = true
    user.status = Active
    user.otp = null
    user.otpExpires = null

    await user.save()

    res.status(200).json({
        message: 'Verification request accepted: User verified!',
        data:user
    })
    }catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

exports.Login = async (req,res)=> {
   try{
   const {email,password} = req.body

   const user = await userModel.findOne(email)

   if(!user){
    return res.status(404).json({
        message:'Incorrect Login credentials'
    })
   }

   const correctPass = await bcrypt.compare(password, user.password)

   if(!correctPass){
    return res.status(400).json({
        message:'Incorrecy password'
    })
   }

   const token = jwt.sign(
    {id: user.id, email: user.email},
    process.env.JWT_SECRET,
    { Expiresin: '1d' }
   )

   res.status(200).json({
    message:'Login successful',
    data:user,
    token
   })
   }catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

exports.forgotPassword = async (req,res)=> {
  try{
  const {email} = req.body
  const user = await userModel.findOne(email)

  if(!user){
    return res.status(404).json({
        message:'User Not Found'
    })
  }

  const otp = otp_generator.generate(6, {lowerCaseAlphabets:false,upperCaseAlphabets:false,specialChars:false})

  const otpExpires = new Date(Date.now() + 5 * 60 * 1000)

        const content = {
            name:user.fullName,
            email:user.email,
            subject:'Welcome to DMC collections',
            htmlContent:`<html><head></head><body><p>Hello, ${user.fullName}</p>we have initialised your request and below is your One-Time-Password<br>
            ${otp}</body></html>`
        }
    
    user.otp = otp
    user.otpExpires = otpExpires
    await sendEmail(content)
    await user.save()

    res.status(200).json({
        message: 'Check your email for your One-Time-Password'
    })
  }catch(err){
    return res.status(500).json({
        message:err.message
    })
  }
}

exports.resetPassword = async (req,res)=> {
    try{
    const {email,otp,newPassword,confirmPassword} = req.body
    const user = await userModel.findOne(email)

    if(!user){
        return res.status(404).json({
            message:'User Not Found'
        })
    }

    if(newPassword !== confirmPassword){
        return res.status(400).json({
            message:'confirmPassword is not same as newPassword'
        })
    }

    if(user.otp !== otp || user.otpExpires < new Date()){
    return res.status(400).json({
        message:'Invalid or expired otp'
    })
    }

    const salt = await bcrypt.genSalt(10)
     user.password = await bcrypt.hash(newPassword, salt)

    user.otp = null
    user.otpExpires = null
    await user.save()

    res.status(200).json({
        message:'Password reset completed'
    })
    }catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

exports.changePassword = async (req,res)=> {
    try{
    const {id} = req.user
    const {oldPassword,newPassword,confirmPassword} = req.body
    const user = await userModel.findById(id)
    if(!user){
        return res.status(404).json({
            message:'User Not Found'
        })
    }

    if(newPassword !== confirmPassword){
        return res.status(400).json({
            message:'Password does not match'
        })
    }

    const verifyPass = await bcrypt.compare(oldPassword,user.password)
    if(verifyPass == false){
        return res.status(400).json({
        message:'Old password is not correct'
        })
    }

    const salt = await bcrypt.genSalt(10)
    const hashPass = await bcrypt.hash(newPassword, salt)

    user.password = hashPass
    await user.save()

    res.status(200).json({
        message:'Password change is successful'
    })
    }catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

exports.getAuthenticatedUser = async (req,res)=> {
    try {
        const {id} = req.user
        const user = await userModel.findById(id);

        if(!user){
            return res.status(404).json({
                message:'User Not Found'
            })
        }

        res.status(200).json({
            message:'Authenticated user found',
            data:user
        })
    } catch (err) {
      return res.status(500).json({
        message:err.message
      })  
    }
}

exports.addProfilePicture = async (req,res)=> {
  try{
  const {id} = req.user
  const user = await userModel.findById(id)
  const file = req.file

  if (!file) {
    return res.status(400).json({ message: 'No image uploaded. Use field name "image".' })
}

  if(!user){
    return res.status(404).json({
        message:'User Not Found'
    })
  }

   let oldImageId = null
    if (user.profilePicture && user.profilePicture.imageId) {
      oldImageId = user.profilePicture.imageId
    }

  const result = await cloudinary.uploader.upload(file.path)

    user.profilePicture = {
        imagePath: result.secure_url,
        imageId: result.public_id
    }

   await user.save()

    if (oldImageId) {
      await cloudinary.uploader.destroy(oldImageId).catch((e) =>
        console.error('Failed to delete old image:', e.message)
      )
    }

   res.status(200).json({
    message:'Profile picture added',
    profilePicture:user.profilePicture
   })
  }catch(err){
    return res.status(500).json({
        message:err.message
  })
  }finally {
    if (req.file && req.file.path) fs.unlink(req.file.path, () => {})
  }
}

exports.updateUserProfile = async (req,res)=> {
    try{
        const {id} = req.user
        const {fullName} = req.body

       const user = await userModel.findByIdAndUpdate(id,{fullName},{new:true}).select('-password -confirmPassword -otp -otpExpires')

        if(!user){
            return res.status(404).json({
                message:'User Not Found'
            })
        }

        res.status(200).json({
            message:'User profile updated',
            data:user
        })
    }catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}