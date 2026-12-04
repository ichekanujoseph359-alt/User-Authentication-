const router = require('express').Router()
const {register,emailVerification,Login,forgotPassword,resetPassword,changePassword,getAuthenticatedUser,addProfilePicture,updateUserProfile} = require('../controller/user')
const {userValidation,verifyValidation,loginValidation,forgotPassValidation,resetPassValidation,changePassValidation,updateValidation} = require('../middleware/userValidation')
const {authentication} = require('../middleware/authorization')
const {upload} = require('../middleware/multer')

router.post('/auth/signUp',userValidation, register)
router.post('/auth/verify-email',verifyValidation, emailVerification)
router.post('/auth/Login',loginValidation, Login)
router.post('/auth/forgot-password',forgotPassValidation, forgotPassword)
router.post('/auth/reset-password',resetPassValidation, resetPassword)
router.post('/auth/change-password',changePassValidation, changePassword)
router.get('/user/profile',authentication, getAuthenticatedUser)
router.patch('/user/profile-picture',authentication,upload.single('profilePicture'), addProfilePicture)
router.patch('/user/update-profile',authentication,updateValidation, updateUserProfile)


module.exports = router