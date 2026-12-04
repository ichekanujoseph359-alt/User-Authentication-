const multer = require('multer')

const storage = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null, './uploads')
    },
    filename: (req,file,cb)=>{
    const date = Date.now()
    const randomNumbers = Math.floor(Math.random()*1E8)
    const extension = file.originalname.split('.').pop()
    const fileName = `IMG_${date}_${randomNumbers}.${extension}`
    cb(null, fileName)
    }
})

const Ext = ['image/jpeg', 'image/png', 'image/webp']

const fileFilter = (req,file,cb)=>{
    if(Ext.includes(file.mimetype)){
    cb(null, true)
    }else{
    const err = new Error('Only JPEG, PNG and WebP images are allowed')
    err.status = 400
    cb(err)
}
}

const limits = {
fileSize: 1024 * 1024 * 2
}

exports.upload = multer({
    storage,
    fileFilter,
    limits
})