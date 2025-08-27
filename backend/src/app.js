// import express from 'express';
// import cors from 'cors';
// import complaintsRouter from './routes/complaints.routes.js';

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.get('/', (_req, res) => {
//   res.json({ status: 'ok', service: 'minio-express-backend' });
// });

// app.use('/api/complaints', complaintsRouter);

// export default app;




import express from "express";
import cors from "cors";

// Routes
import complaintsRouter from "./routes/complaints.routes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Default test route
app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "voice-forum-backend" });
});

// Complaints APIs
app.use("/api/complaints", complaintsRouter);

// User APIs
app.use("/api/users", userRoutes);

// Admin APIs
app.use("/api/admin", adminRoutes);

export default app;
