const { authKey } = require('./middleware/authkey');

const authMiddleware = (req, res, next) => {
  const providedKey = req.headers.apiauthkey;
  
  if (!providedKey) {
    return res.status(401).json({ message: "Access denied, apiauthkey is missing" });
  }
  
  if (providedKey !== authKey) {
    return res.status(401).json({ message: "Failed to authenticate apiauthkey" });
  }
  
  next();
};

module.exports = authMiddleware;
