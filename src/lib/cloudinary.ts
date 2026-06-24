import { v2 as cloudinary } from "cloudinary";

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

function getCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  return cloudinary;
}

/** Upload an image buffer to Cloudinary. Returns the public HTTPS URL. */
export async function uploadToCloudinary(
  buffer: Buffer,
  originalName: string
): Promise<string> {
  const safeName = originalName.replace(/[^a-zA-Z0-9.\-_]/g, "_");
  const publicId = `${Date.now()}-${safeName.replace(/\.[^.]+$/, "")}`;

  const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
    getCloudinary().uploader
      .upload_stream(
        {
          folder: "manoj-medical-store",
          public_id: publicId,
          resource_type: "image",
        },
        (error, uploadResult) => {
          if (error || !uploadResult?.secure_url) {
            reject(error ?? new Error("Cloudinary upload failed."));
            return;
          }
          resolve({ secure_url: uploadResult.secure_url });
        }
      )
      .end(buffer);
  });

  return result.secure_url;
}
