const jwt = require("jsonwebtoken");

exports.authenticate = (req, res, next) => {
    const token = req.header('token');
    if (!token) return res.status(401).json({ message: "Chưa được phép truy cập, cho cung cấp token" });
    jwt.verify(token, "FptPolyTechnic")
        .then(decoded => {
            req.user = decoded;
            next();
    })
};