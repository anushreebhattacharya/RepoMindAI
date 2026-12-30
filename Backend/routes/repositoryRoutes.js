const express = require("express");

const upload = require("../middleware/uploadMiddleware");
const { protect } = require("../middleware/authMiddleware");

const {
    uploadRepository
} = require("../controllers/repositoryController");

const router = express.Router();

router.post(
    "/upload",
    protect,
    upload.single("repository"),
    uploadRepository
);

module.exports = router;