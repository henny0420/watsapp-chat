const jwt = require('jsonwebtoken')
const secret = process.env.SECRET_KEY

const verifyToken = (req, res, next) => {
    try{
        const token = req.headers.token
        if(!token) return res.status(403).json({message : "no token provided", success : false})

        const verify = jwt.verify(token, process.env.SECRET_KEY)
        req.user = verify
        next()
    }
    catch(error){
        return res.status(500).json({message : error.message, success : false})
    
    }

}

module.exports = verifyToken