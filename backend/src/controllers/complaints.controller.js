import { PrismaClient } from "@prisma/client";
import { UploaderService } from "../services/uploader.service.js";

const prisma = new PrismaClient();
const uploader = new UploaderService();

function safeFilename(originalName = "") {
  const base = originalName
    .normalize("NFKD")
    .replace(/[\s]+/g, "-")
    .replace(/[^\w\.-]+/g, "");
  return base || "file";
}

export async function createComplaint(req, res) {
  const { title, description, category, contactNumber, latitude, longitude } = req.body || {};

  // Validations
  if (!title || typeof title !== "string") {
    return res.status(400).json({ error: "title is required" });
  }
  if (!description || typeof description !== "string") {
    return res.status(400).json({ error: "description is required" });
  }
  if (!category || typeof category !== "string") {
    return res.status(400).json({ error: "category is required" });
  }
  if (contactNumber && typeof contactNumber !== "string") {
    return res.status(400).json({ error: "contactNumber must be a string" });
  }

  try {
    const imageFile = req.files?.image?.[0];
    const audioFile = req.files?.audio?.[0];

    let imageUrl = null;
    let audioUrl = null;

    if (imageFile) {
      imageUrl = await uploader.uploadFile(
        imageFile.buffer,
        safeFilename(imageFile.originalname),
        "complaints"
      );
    }

    if (audioFile) {
      audioUrl = await uploader.uploadFile(
        audioFile.buffer,
        safeFilename(audioFile.originalname),
        "complaints"
      );
    }

    // Save all fields to DB
    const complaint = await prisma.complaint.create({
      data: {
        title,
        description,
        category,
        contactNumber: contactNumber || null,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        imageUrl,
        audioUrl,
      },
    });

    return res.status(201).json(complaint);
  } catch (err) {
    console.error("createComplaint error:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

export async function listComplaints(_req, res) {
  try {
    const complaints = await prisma.complaint.findMany({
      orderBy: { createdAt: "desc" },
    });
    return res.json(complaints);
  } catch (err) {
    console.error("listComplaints error:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

export async function getComplaintById(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "invalid id" });
  }

  try {
    const complaint = await prisma.complaint.findUnique({
      where: { id },
    });

    if (!complaint) return res.status(404).json({ error: "Not found" });

    return res.json(complaint);
  } catch (err) {
    console.error("getComplaintById error:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}
