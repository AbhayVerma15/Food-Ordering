const jwt = require('jsonwebtoken');

const JWT_SECRET = 'supersecretkey'; 

const verifyToken = (req, res, next) => {
    const token = req.headers.authorization;
    if (!token || token === '' || token === 'undefined') return res.json({ msg: 'No token provided' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.json({ msg: 'Invalid token' });
    }
};

module.exports = { verifyToken };
