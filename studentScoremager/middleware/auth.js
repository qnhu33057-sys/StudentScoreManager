const jwt = require('jsonwebtoken');
require('dotenv').config();

function verifyToken(req, res, next) {
    const token = req.headers['authorization'];
    if(!token) return res.status(401).json({ error: "No token provided" });

    jwt.verify(token.split(' ')[1], process.env.JWT_SECRET, (err, decoded) => {
        if(err) return res.status(401).json({ error: "Unauthorized" });
        req.user = decoded;
        next();
    });
}

function permit(...roles) {
    return (req, res, next) => {
        if(roles.includes(req.user.role)) next();
        else res.status(403).json({ error: "Forbidden" });
    }
}

module.exports = { verifyToken, permit };