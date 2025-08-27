import { S3Client } from "@aws-sdk/client-s3";

const s3Client = new S3Client({
    region: "us-east-1",
    credentials: {
        accessKeyId: process.env.MINIO_ACCESS_KEY,
        secretAccessKey: process.env.MINIO_SECRET_KEY,
    },
    endpoint: `${process.env.MINIO_HOST}:${process.env.MINIO_API_PORT}`, // 1101
    forcePathStyle: true, // required for MinIO
});

console.log("S3 Client initialized with endpoint:", `${process.env.MINIO_HOST}:${process.env.MINIO_API_PORT}`);

export default s3Client;
