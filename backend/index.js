const dotenv = require('dotenv')
const express = require('express')
const {createServer} = require('http')
const {Server} = require('socket.io')
const cors = require('cors')
const connectDB = require('./db/dbConnection')
const ROUTE = require('./routes')
const mongoose = require('mongoose')
const socketLogic = require('./socket/socket')
dotenv.config()


const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

const httpServer = createServer(app)
const io = new Server(httpServer)
socketLogic(io)


connectDB()
.then(() =>{
  httpServer.listen(port , () => {
    console.log(`Example app listening on port ${port}`)
  })
})
.catch((err) => console.log(err))


app.use('/', ROUTE.AUTH)
app.use('/', ROUTE.USER)
