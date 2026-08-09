const express = require('express');
const http = require('node:http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server,{
    cors:{ origin: "*"}
});

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "A API está em funcionamento!"});
});


io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('message', (data) => {
        console.log('Message received:', data);
        io.emit('message', data);
    });
    io.on('disconnect', (socket) => {
        console.log('A user disconnected');
    });
});



server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
