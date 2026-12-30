const express = require("express");

const upload = require("../middleware/uploadMiddleware");

const {
    protect
} = require("../middleware/authMiddleware");

const {
    uploadRepository,
    getUserRepositories,
    getRepositoryById,
    deleteRepository
} = require("../controllers/repositoryController");

const router = express.Router();

router.use(protect);

router.post(
    "/upload",
    upload.single("repository"),
    uploadRepository
);

router.get("/", getUserRepositories);

router.get("/:id", getRepositoryById);

router.delete("/:id", deleteRepository);

module.exports = router;