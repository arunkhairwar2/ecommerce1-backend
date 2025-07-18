import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Token must be in format: Bearer <token>
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach payload to req.user
    next(); // allow request to continue
  } catch (error) {
    if(error.name === "TokenExpiredError"){
        return res.status(401).json({success:false, message:"Token has expired"});
    }
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};
