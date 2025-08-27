import multer from 'multer';

// Use memory storage so we can stream to S3/MinIO without writing to disk
const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB per file
  }
});



