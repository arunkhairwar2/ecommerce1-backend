import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).lean();
    if (!user)
      return res
        .status(401)
        .json({ success: false, message: "User not found" });
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid password" });
    }
    const payload = {
      userId: user._id,
      email: user.email,
    };
    const token = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
    });

    return res.header("x-auth-token", token).json({
      success: true,
      message: "Login Succefull",
      data: user,
    });
  } catch (error) {
    console.log("login Error: ", error);
    return res
      .status(500)
      .json({ success: false, message: "Login Fail", data: error.message });
  }
};
