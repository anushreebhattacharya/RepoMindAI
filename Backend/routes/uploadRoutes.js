const express = require("express");

const {
    uploadRepository,
    getUserRepositories,
    getRepositoryById,
    deleteRepository
} = require("../controllers/uploadController");

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// Protect all routes
router.use(protect);

// Upload repository ZIP
router.post(
    "/upload",
    upload.single("repository"),
    uploadRepository
);

// Get all repositories
router.get("/", getUserRepositories);

// Get a specific repository
router.get("/:id", getRepositoryById);

// Delete repository
router.delete("/:id", deleteRepository);

module.exports = router;