const jwt = require("jsonwebtoken");

exports.authenticate = (req, res, next) => {
    try {
        const authHeader = req.header("Authorization");
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Chưa được phép truy cập, vui lòng cung cấp token hợp lệ" });
        }
        const token = authHeader.split(" ")[1];
        
        jwt.verify(token, "FptPolyTechnic", (err, decoded) => {
            if (err) {
                return res.status(401).json({ message: "Token không hợp lệ hoặc đã hết hạn" });
            }
            req.user = decoded;
            next();
        });
    } catch (error) {
        return res.status(500).json({ message: "Lỗi server", error });
    }
};
