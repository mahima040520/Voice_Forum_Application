# Report Frontend (Updated)

1. Install deps: `npm install`
2. Dev: `npm run dev`
3. Tailwind setup is included.
4. Backend proxy to http://localhost:4000 is configured in `vite.config.js`. Ensure backend runs there and exposes POST /api/reports.
5. The UI has image upload, voice recording, location detect, description, and submits to the backend as multipart/form-data:
   - fields: image (file), audio (file), latitude, longitude, name, description
