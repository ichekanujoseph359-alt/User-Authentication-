require('node:dns').setServers(['8.8.8.8', '1.1.1.1']);
const express = require('express')
require('dotenv').config()
const PORT = process.env.PORT
 require('./database/database')
 const userRouter = require('./Routes/userRouter')
 const multer = require('multer')
const app = express()
app.use(express.json())
app.use(userRouter)


app.use((err, req, res, next) => {

    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ message: 'File too large. Max size is 2MB.' })
        }
        if (err.code === 'LIMIT_UNEXPECTED_FILE') {
            return res.status(400).json({ message: 'Unexpected file field. Use the field name "image".' })
        }
        return res.status(400).json({ message: err.message })
    }

    if (err.status === 400) {
        return res.status(400).json({ message: err.message })
    }

    console.error(err)
    return res.status(500).json({ message: 'Something went wrong' })
})

app.listen(PORT, ()=> {
    console.log(`Server is running on PORT: ${PORT}`)
})