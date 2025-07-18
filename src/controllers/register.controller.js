import { createUser } from "../services/createUser.service.js";
import { isUserExist } from "../services/isUserExist.service.js";

export const register = async (req, res, next) => {
  try {
    const { fullname, mobileNumber, address, email, password, pinCode } =
      req.body;
    

    const userExists = await isUserExist(email);

    console.log("UserFound", typeof userExists);

    if (typeof userExists === "string") {
      console.error("User existence check failed:", userExists);
      return res
        .status(500)
        .json({
          success: false,
          message: "Internal server error while checking user!",
        });
    }
    if (userExists) {
       return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const newUser = await createUser({
      fullname,
      mobileNumber,
      address,
      email,
      password,
      pinCode,
    });

    return res.json({
      success: true,
      message: "REGISTER",
      data: newUser,
    });

  } catch (error) {
     console.error("Registration failed:", error);
     return res.status(500).json({
      success: false,
      message: "Registration failed",
      error: error.message,
    });
  }
};









// export const users = async (req, res, next) => {
//   try {
//     const usersList = await User.find();
//     res.json({ success: true, message: "GET USERS LIST", data: usersList });
//   } catch (error) {
//     res.json({ success: false, message: "FAILED TO GET USERS", data: error });
//   }
// };
