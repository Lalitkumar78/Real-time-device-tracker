const express = require('express');
const app = express();
const path = require('path');

const http = require('http');
const socketio = require('socket.io');

const server = http.createServer(app);
const io = socketio(server);

app.set('view engine', 'ejs');
app.set(express.static(path.join(__dirname,'public')));

io.on('connection', (socket) => {
    console.log('a user connected');
    socket.on('disconnect', () => {
        console.log('user disconnected');
    });
    socket.on('location', (data) => {
        console.log('location: ' + data);
        io.emit('location', data);
    });
}); 

app.get('/', (req, res) => {
    res.render("index");
});

server.listen(3000);