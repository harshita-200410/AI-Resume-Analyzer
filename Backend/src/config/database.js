const mongoose = require("mongoose");

async function connectToDB() {

    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connected to Database")
    }
    catch(err){
        console.log("Database connection failed:", err);
        throw err;
    }
}

module.exports = connectToDB;