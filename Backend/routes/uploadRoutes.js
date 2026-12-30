
const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  uploadRepository,
  getUserRepositories,
  deleteRepository
} = require("../controllers/uploadController");

const { protect } = require("../middleware/authMiddleware");

// Configure Multer
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10 MB
  },
  fileFilter: (req, file, cb) => {
    if (file.originalname.toLowerCase().endsWith(".zip")) {
      cb(null, true);
    } else {
      cb(new Error("Only ZIP files are allowed."));
    }
  }
});

// All repository routes require authentication
router.use(protect);

// Upload repository ZIP
router.post(
  "/upload",
  upload.single("repository"),
  uploadRepository
);

// Get all user repositories
router.get("/", getUserRepositories);

// Delete repository
router.delete("/:id", deleteRepository);

module.exports = router;
