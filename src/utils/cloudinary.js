import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.Ecommerce1,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;
    //
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });

    console.log("file is uploaded on cloudinary", response.url, response);
    return response;
  } catch (error) {
    console.log("Failed to upload File on cloudinary\n", error);
    fs.unlinkSync(localFilePath); // remove the locally saved temprary file as the upload operation got failed
  }
};

export { uploadOnCloudinary };
