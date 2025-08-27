import Complaint from "../models/Complaint.js";

// Dashboard cards data
export const getDashboardStats = async (req, res) => {
  try {
    const total = await Complaint.countDocuments();
    const newIssues = await Complaint.countDocuments({ status: "New" });
    const inReview = await Complaint.countDocuments({ status: "In Review" });
    const resolved = await Complaint.countDocuments({ status: "Resolved" });

    res.json({ total, newIssues, inReview, resolved });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// List of issues
export const getIssuesList = async (req, res) => {
  try {
    const { status, category } = req.query; // optional filters

    let query = {};
    if (status) query.status = status;
    if (category) query.category = category;

    const issues = await Complaint.find(query).sort({ createdAt: -1 });

    res.json(issues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Map view data (with location)
export const getMapView = async (req, res) => {
  try {
    const { status, category } = req.query;

    let query = {};
    if (status) query.status = status;
    if (category) query.category = category;

    const issues = await Complaint.find(query, "id category status location");

    // location me lat/lng hona chahiye, Complaint model me string store ho rhi hogi ("lat, lng")
    const mapData = issues.map((issue) => {
      const [lat, lng] = issue.location.split(",").map(Number);
      return {
        id: issue._id,
        category: issue.category,
        status: issue.status,
        lat,
        lng,
      };
    });

    res.json(mapData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
