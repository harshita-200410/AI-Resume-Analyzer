const jwt = require("jsonwebtoken")
const tokenblacklistModel = require("../models/blacklist.model")


async function authUser(req, res, next){



    const token = req.cookies.token

    if(!token) {
        return res.status(401).json({message:"Token not provided."})
    }

    const isTokenBlacklisted = await tokenblacklistModel.findOne({token})

    if(isTokenBlacklisted){
        return res.status(401).json({
            message: "Token is invalid."
        })
    }

    /* to verify the token and decode it, we use jwt.verify , if token is expired it will throw an error */

    try{
        const decoded =jwt.verify(token, process.env.JWT_SECRET)

        // req.user (user is a new property) is used to store the decoded info from the token, which can be used in the next middleware. we have set it to request

        req.user = decoded

        //now forward the req to the next middleware/controller
        next()

    }catch(err){
        return res.status(401).json({message:"Invalid token."})
    }

    
}

module.exports = { authUser }

