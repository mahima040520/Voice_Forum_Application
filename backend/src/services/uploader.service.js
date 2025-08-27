// services/uploader.service.js
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import path from "path";
import mime from "mime-types";
import { v4 as uuid } from "uuid";

export const UPLOAD_STRATEGY = {
    AWS: "AWS",
    MINIO: "MINIO",
};

export class UploaderService {
    constructor() {
        const strategy = process.env.UPLOAD_STRATEGY || UPLOAD_STRATEGY.MINIO;
        this.strategy = strategy;

        if (this.strategy === UPLOAD_STRATEGY.AWS) {
            if (
                !process.env.AWS_REGION ||
                !process.env.AWS_ACCESS_KEY_ID ||
                !process.env.AWS_SECRET_ACCESS_KEY ||
                !process.env.AWS_S3_BUCKET
            ) {
                throw new Error("Missing AWS S3 configuration in .env");
            }

            this.bucket = process.env.AWS_S3_BUCKET;

            this.s3Client = new S3Client({
                region: process.env.AWS_REGION,
                credentials: {
                    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
                    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
                },
            });
        } else {
            if (
                !process.env.MINIO_ENDPOINT ||
                !process.env.MINIO_ACCESS_KEY ||
                !process.env.MINIO_SECRET_KEY ||
                !process.env.MINIO_BUCKET
            ) {
                throw new Error(" Missing MinIO configuration in .env");
            }

            this.bucket = process.env.MINIO_BUCKET;

            this.s3Client = new S3Client({
                region: "us-east-1", // dummy region for MinIO
                endpoint: process.env.MINIO_ENDPOINT, // e.g. http://localhost:9000
                forcePathStyle: true,
                credentials: {
                    accessKeyId: process.env.MINIO_ACCESS_KEY,
                    secretAccessKey: process.env.MINIO_SECRET_KEY,
                },
            });
        }
    }

    async uploadFile(buffer, originalName, folder = "uploads") {
        const fileExtension = path.extname(originalName);
        const fileName = `${uuid()}${fileExtension}`;
        const key = `${folder}/${fileName}`;

        const contentType =
            mime.lookup(originalName) || "application/octet-stream";

        const command = new PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: buffer,
            ContentType: contentType,
            ACL: "public-read",
        });

        await this.s3Client.send(command);

        if (this.strategy === UPLOAD_STRATEGY.AWS) {
            return `https://${this.bucket}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
        } else {
            return `${process.env.MINIO_ENDPOINT}/${this.bucket}/${key}`;
        }
    }
}
