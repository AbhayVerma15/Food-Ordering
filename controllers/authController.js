const User = require('../models/User');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'supersecretkey'; 

// Register
module.exports.register = async function(req, res){
    const { username, password } = req.body;
    if(!username || !password) return res.status(400).json({ msg: 'Enter username and password' });

    try {
        const existingUser = await User.findOne({ username });
        if(existingUser) return res.status(400).json({ msg: 'Username already exists' });

        const user = new User({ username, password }); 
        await user.save();

        const token = jwt.sign({ id: user._id }, JWT_SECRET);
        res.json({ token, user: { id: user._id, username: user.username } });
    } catch(err){
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
};

// Login
module.exports.login = async function(req, res){
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username, password });
        if(!user) return res.status(400).json({ msg: 'Invalid credentials' });

        const token = jwt.sign({ 
            id: user._id 
        }, JWT_SECRET);
        res.json({ token, user: {
             id: user._id,
             username: user.username 
            } });
    } catch(err){
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
};
