const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    console.log("JWT SECRET:", process.env.JWT_SECRET);
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "No token ❌" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; 

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token ❌" });
  }
};

module.exports = authMiddleware;