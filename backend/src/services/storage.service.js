import { PutObjectCommand } from "@aws-sdk/client-s3";
import s3Client from "./s3Client.js";

export async function uploadFileToMinIO({ buffer, key, contentType }) {
  const uploadParams = {
    Bucket: process.env.MINIO_BUCKET,
    Key: key,
    Body: buffer, //  use buffer, not fs stream
    ContentType: contentType,
  };

  try {
    await s3Client.send(new PutObjectCommand(uploadParams));

    // return public URL
    return `${process.env.MINIO_ENDPOINT}:${process.env.MINIO_API_PORT}/${process.env.MINIO_BUCKET}/${key}`;
  } catch (err) {
    console.error(" Upload error:", err);
    throw err;
  }
}
