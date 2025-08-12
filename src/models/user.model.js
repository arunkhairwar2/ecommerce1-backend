import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: [true, "fullname is required"],
      index: true,
    },
    email: {
      type: String,
      required: [true, "email is required"],
      lowercase: true,
      trim: true,
      unique: true,
    },
    password: {
      type: String,
      required: [true, "password is required"],
    },
    address: {
      type: String,
      required: [true, "address is required"],
    },
    pinCode: {
      type: Number,
      required: [true, "Pin Code is required"],
      min: [100000, "Pin code must be 6 digits"],
      max: [999999, "Pin code must be 6 digits"],
    },
    mobileNumber: {
      type: Number,
      required: [true, "mobile number is required"],
      min: [1000000000, "Mobile number must be 10 digits"],
      max: [9999999999, "Mobile number must be 10 digits"],
    },
    avatar: {
      type: String,
      require: [true, "Avatar is required"],
    },
    coverImage: {
      type: String,
      required: [true, "CoverImage is required"],
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
