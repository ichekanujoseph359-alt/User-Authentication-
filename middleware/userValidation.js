const Joi = require('joi')

const userValidation = (req, res, next) => {
const schema = Joi.object({
fullName: Joi.string().trim().max(100).min(3).required().messages({
      "any.required": "FullName is required.",
      "string.empty": "FullName cannot be empty",
      "string.max": "FullName must not exceed 100 characters",
      "string.min": "FullName must be at least 3 character"
    }),
    email: Joi.string().email().trim().required().messages({
      "any.required": "Email is required",
      "string.empty": "Email cannot be empty",
      "string.email": "Email must be a valid email format"
    }),
    password: Joi.string().max(8).min(8).required().messages({
        "any.required":"Password is required",
        "any.empty":"Password cannot be empty",
        "string.max":"Password must be at least 8 characters",
        "string.min":"Password must be 8 character long"
    }),
    confirmPassword: Joi.string().valid(Joi.ref('password')).required().messages({
    "any.required":"Confirm password is required",
    "string.empty":"Confirm password cannot be empty",
    "any.only":"Password is not same as confirmPassword"
    })
})

const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next()
};

const verifyValidation = (req,res,next)=> {
    const schema = Joi.object({
    email:Joi.string().email().trim().required().messages({
    "any.required": "Email is required",
    "string.empty": "Email cannot be empty",
    "string.email": "Email must be a valid email format"
    }),
    otp:Joi.string().trim().length(6).required().messages({
        "any.required": "OTP is required",
        "any.empty": "OTP cannot be empty",
        "string.length":"OTP must be 6 characters"
    })
    })

    const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next();
};  

const loginValidation = (req,res,next)=>{
    const schema = Joi.object({
    email:Joi.string().email().trim().required().messages({
    "any.required": "Email is required",
    "string.empty": "Email cannot be empty",
    "string.email": "Email must be a valid email format"
    }), 
    password: Joi.string().max(8).min(8).required().messages({
    "any.required":"Password is required",
    "any.empty":"Password cannot be empty",
    "string.max":"Password must be at least 8 characters",
     "string.min":"Password must be 8 character long"
    }) 
    })

  const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next();
};

const forgotPassValidation = (req,res,next)=>{
    const schema = Joi.object({
    email:Joi.string().email().trim().required().messages({
    "any.required": "Email is required",
    "string.empty": "Email cannot be empty",
    "string.email": "Email must be a valid email format"
    }), 
    otp:Joi.string().trim().length(6).required().messages({
    "any.required": "OTP is required",
    "any.empty": "OTP cannot be empty",
    "string.length":"OTP must be 6 characters"
    })
    })

  const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next();
};

const resetPassValidation = (req,res,next)=>{
    const schema = Joi.object({
    email:Joi.string().email().trim().required().messages({
    "any.required": "Email is required",
    "string.empty": "Email cannot be empty",
    "string.email": "Email must be a valid email format"
    }),
    otp:Joi.string().trim().length(6).required().messages({
    "any.required": "OTP is required",
    "string.empty": "OTP cannot be empty",
    "string.length":"OTP must be 6 characters"
    }),
    newPassword: Joi.string().min(8).required().messages({
    "any.required":"New password is required",
    "string.empty":"New password cannot be empty",
    "string.min":"New password must be at least 8 characters"
    }),
    confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required().messages({
    "any.required":"Confirm password is required",
    "string.empty":"Confirm password cannot be empty",
    "any.only":"Password is not same as confirmPassword"
    })
    
    })
    const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next();
};

const changePassValidation = async (req,res)=> {
  const Schema = Joi.object({
    oldPassword:Joi.string().trim().max(8).min(8).required().messages({
     "any.required":"Old password is required",
    "string.empty":"Old password cannot be empty",
    "string.min":"Old password must be at least 8 characters"
    }),
    newPassword:Joi.string().min(8).required().messages({
    "any.required":"New password is required",
    "string.empty":"New password cannot be empty",
    "string.min":"New password must be at least 8 characters"
    }),    
    confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required().messages({
    "any.required":"Confirm password is required",
    "string.empty":"Confirm password cannot be empty",
    "any.only":"Password is not same as confirmPassword"
    })
    
  })

  const {error} = Schema.validate(req.body)

  if(error){
  return res.stauts(400).json({
    message:error.details[0].message
  })
  }
  next();
}

const updateValidation = (req, res, next) => {
const schema = Joi.object({
fullName: Joi.string().trim().max(100).min(3).required().messages({
      "any.required": "FullName is required.",
      "string.empty": "FullName cannot be empty",
      "string.max": "FullName must not exceed 100 characters",
      "string.min": "FullName must be at least 3 character"
    })
})

const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next()
};

module.exports={
    userValidation,
    verifyValidation,
    loginValidation,
    forgotPassValidation,
    resetPassValidation,
    changePassValidation,
    updateValidation
}