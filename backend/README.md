# MinIO Express Backend (Node.js + Express + PostgreSQL)

Uploads **images** and **voice recordings** to **MinIO** (S3-compatible) and stores their URLs in **PostgreSQL**.

## Features
- `POST /api/complaints` — Create a complaint with optional image and audio files (multipart/form-data).
- `GET /api/complaints` — List complaints.
- `GET /api/complaints/:id` — Get single complaint by id.
- Uses `multer` (memoryStorage) to accept files, uploads to MinIO via `@aws-sdk/client-s3`, then saves URL in Postgres.
- Clean project structure and env-driven config.

## Quick Start

1. **Copy env and update values**
```bash
cp .env.example .env
# Update DB creds, MinIO endpoint, bucket, and PUBLIC_BASE_URL
```

2. **Install**
```bash
npm install
```

3. **Create DB + table**
```bash
# Ensure the database exists, then run migration
npm run db:migrate
```

4. **Start server**
```bash
npm run dev
# or
npm start
```

Server defaults to `http://localhost:4000`.

## API

### Create complaint
`POST /api/complaints`
Content-Type: `multipart/form-data`

Fields:
- `title` (string, required)
- `description` (string, optional)
- `image` (file, optional)
- `audio` (file, optional)

Response:
```json
{
  "id": 1,
  "title": "Pothole on street",
  "description": "Near sector 21",
  "image_url": "http://127.0.0.1:9000/uploads/complaints/1/1724312345-photo.jpg",
  "audio_url": null,
  "created_at": "2025-08-22T07:00:00.000Z"
}
```

### List complaints
`GET /api/complaints`

### Get by id
`GET /api/complaints/:id`

## Notes
- Set `SIGN_URLS=true` in `.env` if your bucket is private. Signed URLs will be returned instead of plain public URLs.
- To make MinIO bucket public, configure bucket policy accordingly.
- If you're not using MinIO but AWS S3, just set the real AWS endpoint/region and remove `forcePathStyle` in `s3.js` if desired.