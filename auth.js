import jwt from 'jsonwebtoken';

const secretKey = '!ankit@123';

export const generateToken = (user) => {
    return jwt.sign({
        id : user._id,
        name: user.name,
        email: user.email
    }, secretKey)
}

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Format: Bearer <token>
    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, secretKey);

    req.user = decoded; // attach user data to request

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }

}