const jwt = require('jsonwebtoken');
const DB = require('../models');

const socketLogic = (io) => {
    io.use((socket,next) => {
        const token = socket.handshake.query.token

        if(!token) return next(new Error('authentication error'))

        try {
            const decode = jwt.verify(token, process.env.SECRET_KEY)
            socket.userId = decode.id
            next()
        } catch (error) {
            return next(new Error('authentication error'))
        }
    })

    io.on("connection" ,(socket) => {
        console.log('a new user is connected ' + socket.id);
      
        const userId = socket.userId
        
        socket.join(userId)
        console.log(`User ${userId} automatically joined their private room.`)

        socket.on('sendMessage',async(data) => {
            const {receiverId,message} = data
            const senderId = socket.userId

            try {
                let chat = await DB.CONVERSATION.findOne({
                    participants : {$all : [senderId,receiverId]}
                })

                if(!chat){
                    console.log("Starting a new conversation for the first time...");
                    chat = await DB.CONVERSATION.create({
                        participants : [senderId,receiverId]
                    })
                }

                const newMessage = await DB.MESSAGE.create({
                    text : message,
                    conversationId : chat._id,
                    sender : senderId
                })

                chat.lastMessage = {
                    text : message,
                    sender : senderId
                }
                await chat.save()

                socket.to(receiverId).emit('messageReceived',newMessage)
            } catch (error) {
                console.error("Error handling message:", error);
            }
        })

    })
}

module.exports = socketLogic