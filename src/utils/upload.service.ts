import { cloudinary } from '../config/cloudinary.js';

export async function uploadFileToCloudinary(filePath: string, folderName: string) {
  const result = await cloudinary.uploader.upload(filePath, {
    folder: `nosde-record/${folderName}`,
    resource_type: "auto",
  });
  return result.secure_url;
}