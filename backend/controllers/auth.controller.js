const mongoose = require('mongoose')
const DB = require('../models')
// const message = require('../models/Message')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const secret = process.env.SECRET_KEY



const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body

        if (!username || !email || !password) return res.json({ message: "fill all the fieldetails", success: false })

        const checkUser = await DB.USER.findOne({ email })
        if (checkUser) return res.json({ message: "user already exists", success: false })

        const newPassword = await bcrypt.hash(password, 10)
        const newUser = await DB.USER.create({ username, email, password: newPassword })

        return res.status(200).json({ message: "user created successfully", success: true })
    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }
}

const signin = async (req, res) => {
    try {
        const { email, password } = req.body
        
        if (!email || !password) return res.json({ message : "fill all the fields", success : false})
            
            const findUser = await DB.USER.findOne({ email })
            if (!findUser) return res.json({ message: "user not found" })
                
                const passwordMatch = await bcrypt.compare(password, findUser.password)
              
        if (!passwordMatch) return res.status(400).json({ message: "invalid credentials" })

        const token = jwt.sign({
            id: findUser._id,
            username: findUser.username
        }, process.env.SECRET_KEY)
        
        findUser.token = token
        await findUser.save()


        return res.status(200).json({
            token,
            message: "user logged in successfully",
            success: true
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        })
    }
}

module.exports = { signup, signin }