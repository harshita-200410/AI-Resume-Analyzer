const mongoose = require("mongoose");

//blacklist token schema : because we are storing the token in the database to check if it is blacklisted or not

const blacklistTokenSchema = new mongoose.Schema({
    token:{
        type: String,
        required: [true, "Token is required to be added to the blacklist"]

    }
}, {
    timestamps: true
})

// with the help of this model we can do CRUD operations 

const tokenBlacklistModel = mongoose.model("blacklistToken", blacklistTokenSchema)

module.exports = tokenBlacklistModel