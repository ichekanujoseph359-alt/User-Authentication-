// const mongoose = require ('mongoose')
// const URI = process.env.MONGODB_URI
// const connect = mongoose.connect(URI)
// .then(()=>{
//     console.log('database connected')
// }).catch((err)=>{
//   console.log('Failed connecting', err.message)
// })

// module.exports = connect

const mongoose = require('mongoose')
const URI = process.env.MONGODB_URI
// console.log(URI)
const connect = mongoose.connect(URI)
.then(()=> {
    console.log('database connected successfully')
}).catch((err)=> {
    console.log(err.message)
})

module.exports = connect