// import { Router } from 'express';
// import { upload } from '../middleware/upload.js';
// import {
//   createComplaint,
//   listComplaints,
//   getComplaintById
// } from '../controllers/complaints.controller.js';

// const router = Router();

// router.get('/', listComplaints);
// router.get('/:id', getComplaintById);

// // Expect multipart/form-data with optional 'image' and 'audio' files
// router.post('/',
//   upload.fields([
//     { name: 'image', maxCount: 1 },
//     { name: 'audio', maxCount: 1 }
//   ]),
//   createComplaint
// );

// export default router;





// // import express from "express";
// // import { upload } from "../middlewares/upload.js";
// // import {
// //   createComplaint,
// //   listComplaints,
// //   getComplaintById,
// // } from "../controllers/complaint.controller.js";

// // const router = express.Router();

// // // List complaints
// // router.get("/complaints", listComplaints);

// // // Get single complaint by ID
// // router.get("/complaints/:id", getComplaintById);

// // // Create complaint with optional image/audio (multipart/form-data)
// // router.post("/complaints", upload, createComplaint);

// // export default router;









import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import {
  createComplaint,
  listComplaints,
  getComplaintById,
} from '../controllers/complaints.controller.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = Router();

router.get('/', listComplaints);
router.get('/:id', getComplaintById);

//  PUT: Update complaint status
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedComplaint = await prisma.complaint.update({
      where: { id: Number(id) },
      data: { status },
    });

    res.json(updatedComplaint);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update complaint status' });
  }
});

// Expect multipart/form-data with optional 'image' and 'audio' files
router.post(
  '/',
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'audio', maxCount: 1 },
  ]),
  createComplaint
);

export default router;

