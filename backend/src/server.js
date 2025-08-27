// const express = require("express");
// const cors = require("cors");
// const bodyParser = require("body-parser");

// const issueRoutes = require("./routes/issues");

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // Routes
// app.use("/api/issues", issueRoutes);

// // Server start
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Backend running on port ${PORT}`);
// });





import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
// import issueRoutes from "./routes/issues.js";
import complaintsRouter from "./routes/complaints.routes.js";


const app = express();
app.use(cors());
app.use(bodyParser.json());


// Routes
// app.use("/api/issues", issueRoutes);
app.use("/api/complaints", complaintsRouter);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
