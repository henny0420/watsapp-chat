const mongoose = require('mongoose')
const DB = require('../models')

const getAllUsers = async (req,res) => {
    try{
        const users = await DB.USER.find({
            _id : {$ne : req.user.id}
        })
        return res.status(200).json({users, success : true})
    }
    catch(error){
        return res.status(500).json({message : error.message, success : false})
    
    }

}

const searchUser = async (req,res) => {
    try {
        const {username} = req.query
        if(!username) return res.status(400).json({message : "username is required", success : false})

        const user = await DB.USER.findOne({
                                            username : {$regex : username, $options : "i"},
                                            _id : {$ne : req.user.id}
                                        }).select("username")
        if(!user) return res.status(404).json({message : "user not found", success : false})

        return res.status(200).json({user, success : true})
    } catch (error) {
        
    }
}

const getConversations = async function(req,res) {
    try {
        const loggedUser = req.user.id
        const conversations = await DB.CONVERSATION.find({
            participants : {$in : [loggedUser]}
        })
        .populate("participants", "username")
        .sort({updatedAt : -1})
        return res.status(200).json({conversations, success : true})
    } catch (error) {
        return res.status(500).json({message : error.message, success : false})
    
    }
}

const getMessages = async function(req,res) {
    try {
        const receiverId = req.params.id
        const senderId = req.user.id

        const conversation = await DB.CONVERSATION.findOne({
            participants : {$all : [senderId,receiverId]}
        })
        if(!conversation) return res.status(404).json({message : "conversation not found", success : false})
            
            const messages = await DB.MESSAGE.find({
                conversationId : conversation._id
            })
            .populate("sender", "username")
            .sort({createdAt : 1})
            console.log("Conversation Found:", messages);
       return res.status(200).json({messages, success : true})

    } catch (error) {
        return res.status(500).json({message : error.message, success : false})
    
    }
}
module.exports = {getAllUsers , searchUser , getConversations , getMessages}