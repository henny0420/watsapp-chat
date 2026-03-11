const express = require('express')

const controller = require('../controllers')
const verifyToken = require('../middleware/auth')
const mongoose = require('mongoose')

const route = express.Router()

route.get('/users', verifyToken, controller.USER.getAllUsers)
route.get('/search', verifyToken, controller.USER.searchUser)
route.get('/conversations', verifyToken, controller.USER.getConversations)
route.get('/messages/:id', verifyToken, controller.USER.getMessages)

module.exports = route