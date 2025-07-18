import { User } from "../models/user.model.js"
import bcrypt from "bcrypt"


export const createUser = async(userData)=>{
    const hashedPassword = await bcrypt.hash(userData.password, 10);
  userData.password = hashedPassword;

const user = new User(userData);
return await user.save();
}