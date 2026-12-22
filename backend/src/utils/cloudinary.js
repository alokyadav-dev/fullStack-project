import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs' //file system import 

// Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

//use to store file on cloudinary
const uploadOnCloudinary = async (localFilePath) => {  //localfilepath----Server par temporarily saved file ka path.
  try {
    if (!localFilePath) return null //when localFilePath server me hi n mile to 
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: 'auto'
    })

    console.log("file uploaded successfully on cloudinary", response.url);
    return response
  } catch (error) {
    fs.unlinkSync(localFilePath)   //server ke local storage se uploaded file delete karna --Sync yani ye jb tk n complete ho hold rkho
    return null
  }
}


export {uploadOnCloudinary};