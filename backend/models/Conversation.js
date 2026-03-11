const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const conversationSchema = new Schema({
    participants: [
        { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'users' }
    ],
    lastMessage: {
        text: String,
        sender: { type: mongoose.Schema.Types.ObjectId, 
                  ref: 'users' },
    },
}, { timestamps: true });

const Conversation = mongoose.model('conversations', conversationSchema)
module.exports = Conversation;