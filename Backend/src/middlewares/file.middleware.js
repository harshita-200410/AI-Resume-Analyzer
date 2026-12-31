// multer is nodejs/express middelware library which helps backend to access the files received from frontend 

// Multer file ka text extract nahi karta. Woh bas file receive karta hai. Text extract karne ke liye tum alag PDF parser use karte ho.

const multer = require("multer")


const upload = multer({

    // temporary file store in RAM 
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 3*1024*1024 // 3MB
    }
})

module.exports = upload