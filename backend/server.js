const express = require('express')
const cors = require('cors')

const {createServer} = require('http')
const {Server} = require('socket.io')

const app = express()
const PORT = 3000


//Express cors
// app.use(cors({
//     origin:"http://localhost:5173",
// }))
    
//HTTP Server
const expServer = createServer(app) 

// Socket.IO server
const io = new Server(expServer, {
  cors: {
  origin: '*'
}
})




// const io = new Server(expServer)

io.on('connection' , (socket)=> {
    console.log("user connected", socket.id)

    socket.on('typing', ()=> {
  socket.broadcast.emit('typing')
})

socket.on('stop_typing', ()=> {
  socket.broadcast.emit('stop_typing')
})

    socket.on('chat', (msg)=> {
        console.log('reseive', msg)

        io.emit('chat',msg)
    })

    socket.on('disconnect', () => {
    console.log("user disconnected:", socket.id)
  })
})




expServer.listen(PORT, ()=> {
    console.log('server is running on port',PORT)
})





















































// const express = require('express')
// const cors = require('cors')

// const {createServer} = require('http')
// const {Server} = require('socket.io')

// const app = express()
// const PORT = 3000


// //Express cors
// app.use(cors({
//     origin:"http://localhost:5173",
// }))

// //HTTP Server
// const expServer = createServer(app) 

// // Socket.IO server
// const io = new Server(expServer, {
//   cors: {
//     origin: "http://localhost:5173",
//     methods: ["GET", "POST"]
//   }
// })




// // const io = new Server(expServer)

// io.on('connection' , (socket)=> {
//     console.log("user connected", socket.id)

//     socket.on('chat', (msg)=> {
//         console.log('reseive', msg)

//         io.emit('chat',msg)
//     })

//     socket.on('disconnect', () => {
//     console.log("user disconnected:", socket.id)
//   })
// })
// expServer.listen(PORT, ()=> {
//     console.log('server is running on port',PORT)
// })