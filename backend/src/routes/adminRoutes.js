import express from "express";
import { getDashboardStats, getIssuesList, getMapView } from "../controllers/adminController.js";

const router = express.Router();

// Dashboard summary API
router.get("/dashboard-stats", getDashboardStats);

// List view API
router.get("/issue", getIssuesList);

// Map view API (lat/lng + filter wise)
router.get("/map-view", getMapView);

export default router;
