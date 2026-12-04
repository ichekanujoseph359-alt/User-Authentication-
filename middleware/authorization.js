const jwt = require('jsonwebtoken')

exports.authentication = async (req,res)=>{
try{
const header = req.headers.authorization

if(!header){
    return res.status(401).json({
        message:'Denial of access: No token provided'
    })
}

const token = header.split(' ')[1]

const verify = jwt.verify(token, process.env.JWT_SECRET)

req.user = verify
next();
}catch(err){
    if(err instanceof jwt.JsonWebTokenError || err instanceof jwt.TokenExpiredError){
    return res.status(401).json({
        message:'Session Expired please Login to continue'
    })
    }
    return res.status(500).json({
        message:err.message
    })
}
}