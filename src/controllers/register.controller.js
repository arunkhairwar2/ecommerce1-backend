import { createUser } from "../services/createUser.service.js";
import { isUserExist } from "../services/isUserExist.service.js";
import { getFilePath } from "../utils/getFilePath.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

export const register = async (req, res, next) => {
  try {
    const { fullname, mobileNumber, address, email, password, pinCode } =
      req.body;

    const userExists = await isUserExist(email);

    if (typeof userExists === "string") {
      console.error("User existence check failed:", userExists);
      return res.status(500).json({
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

    if (!password) {
      return res.status(400).json({
        success: false,
        message: "password is required",
      });
    }

    const coverImageLocalPath = await getFilePath({
      fileObject: req.files,
      fileNameString: "coverImage",
    });

    const avatarLocalPath = await getFilePath({
      fileObject: req.files,
      fileNameString: "avatar",
    });

    if (!coverImageLocalPath) {
      return res.status(500).json({
        success: false,
        message: "Registration failed",
        error: "coverImage is required",
      });
    }
    if (!avatarLocalPath) {
      return res.status(401).json({
        success: false,
        message: "Registration failed",
        error: "avatar is required",
      });
    }

    const avatar = await uploadOnCloudinary(avatarLocalPath);
    const coverImage = await uploadOnCloudinary(coverImageLocalPath);

    const newUser = await createUser({
      fullname,
      mobileNumber,
      address,
      email,
      password,
      pinCode,
      avatar: avatar?.url,
      coverImage: coverImage?.url || "",
    });

    return res.status(201).json({
      success: true,
      message: "REGISTER",
      data: newUser,
    });
  } catch (error) {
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
