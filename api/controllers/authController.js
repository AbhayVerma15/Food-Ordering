const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { publisher } = require("../../shared");

const JWT_SECRET = 'supersecretkey'; 

module.exports.register = async function(req, res){
    const { username, password } = req.body;
    if(!username || !password) return res.json({ msg: 'Enter username and password' });

    try {
        const existingUser = await User.findOne({ username });
        if(existingUser) return res.json({ msg: 'Username already exists' });

        const user = new User({ username, password }); 
        await user.save();

        console.log(`USER_REGISTERED: ${user.username} at ${new Date().toLocaleTimeString()}`);

        await publisher.publish("user_updates", JSON.stringify({
            type: "USER_REGISTERED",
            userId: user._id,
            username: user.username,
            time: new Date()
        }));

        const token = jwt.sign({ id: user._id }, JWT_SECRET);
        res.json({ token, user: { id: user._id, username: user.username } });

    } catch(err){
        console.error(err);
        res.json({ msg: 'Server error' });
    }
};

module.exports.login = async function(req, res){
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username, password });
        if(!user) return res.json({ msg: 'Invalid credentials' });

        const token = jwt.sign({ id: user._id }, JWT_SECRET);

        console.log(`USER_LOGIN: ${user.username} at ${new Date().toLocaleTimeString()}`);

        await publisher.publish("user_updates", JSON.stringify({
            type: "USER_LOGIN",
            userId: user._id,
            username: user.username,
            time: new Date()
        }));

        res.json({ 
            token, 
            user: {
                id: user._id,
                username: user.username 
            } 
        });

    } catch(err){
        console.error(err);
        res.json({ msg: 'Server error' });
    }
};
