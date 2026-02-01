// server.js
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const axios = require('axios');              
const { createClient } = require('redis');   

const authRoutes = require('./routes/authRoutes');
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const redisPublisher = createClient();
redisPublisher.connect()
    .then(() => console.log("Redis Publisher connected"))
    .catch(err => console.log("Redis Publisher error:", err));

app.locals.redisPublisher = redisPublisher;

app.locals.microservices = {
    location: "http://localhost:6003",
    payment: "http://localhost:6002",
    websocket: "http://localhost:6001"
};

app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);

app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect('mongodb://127.0.0.1:27017/foodOrderDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

const PORT = 9887;
app.listen(PORT, () => {
    console.log(`Main Server running on http://localhost:${PORT}`);
});
