
const express = require('express')
const route = express.Router()
const controller = require('../controllers')

route.post('/signup', controller.AUTH.signup)
route.post('/signin', controller.AUTH.signin)

module.exports = route