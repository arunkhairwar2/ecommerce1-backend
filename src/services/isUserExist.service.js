import { User } from "../models/user.model.js";

export const isUserExist = async (email) => {
  try {
    const foundUser = await User.findOne({ email });
    return !!foundUser; // return value in boolen - if null convert the false.
  } catch (error) {
    console.log("Error while checking existing user data: ", error);
    return `${error}`;
  }
};
