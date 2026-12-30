
const AdmZip = require("adm-zip");
const path = require("path");
const Repository = require("../models/Repository");
const { ingestRepository } = require("../services/ingestion/ingestionService");

const IGNORED_DIRS = [
  "node_modules",
  ".git",
  "dist",
  "build",
  "coverage",
  ".next",
  ".venv",
  "venv",
  "__pycache__"
];

const ALLOWED_EXTENSIONS = [
  ".js", ".jsx", ".ts", ".tsx",
  ".py", ".java", ".cpp", ".c",
  ".h", ".html", ".css",
  ".json", ".md", ".txt",
  ".sql", ".yml", ".yaml",
  ".xml", ".sh"
];

const uploadRepository = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a ZIP file."
      });
    }

    if (path.extname(req.file.originalname).toLowerCase() !== ".zip") {
      return res.status(400).json({
        success: false,
        message: "Only ZIP files are supported."
      });
    }

    const zip = new AdmZip(req.file.buffer);
    const entries = zip.getEntries();

    const files = [];
    let totalSize = 0;

    for (const entry of entries) {
      if (entry.isDirectory) continue;

      const normalizedPath = entry.entryName.replace(/\\/g, "/");

      // Prevent unsafe paths and directory traversal.
      if (
        normalizedPath.startsWith("/") ||
        normalizedPath.split("/").includes("..")
      ) {
        continue;
      }

      const pathParts = normalizedPath.split("/");

      // Ignore unnecessary directories.
      if (
        pathParts.some(part => IGNORED_DIRS.includes(part))
      ) {
        continue;
      }

      const extension = path.extname(normalizedPath).toLowerCase();

      if (!ALLOWED_EXTENSIONS.includes(extension)) {
        continue;
      }

      const content = entry.getData().toString("utf8");

      if (!content.trim()) continue;

      totalSize += Buffer.byteLength(content, "utf8");

      if (totalSize > 25 * 1024 * 1024) {
        return res.status(400).json({
          success: false,
          message: "Extracted repository size exceeds 25 MB."
        });
      }

      files.push({
        path: normalizedPath,
        extension,
        content
      });

      if (files.length > 500) {
        return res.status(400).json({
          success: false,
          message: "Maximum limit of 500 source files exceeded."
        });
      }
    }

    if (files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No supported source-code files found."
      });
    }

    const repositoryName = path.basename(
      req.file.originalname,
      ".zip"
    );

    // Save repository metadata in MongoDB.
    const repository = await Repository.create({
      name: repositoryName,
      owner: req.user.id,
      files: files.map(file => ({
        path: file.path,
        extension: file.extension
      })),
      ingestionStatus: "processing"
    });

    try {
      // Send source files to the RAG ingestion pipeline.
      await ingestRepository({
        repositoryId: repository._id.toString(),
        ownerId: req.user.id,
        files
      });

      repository.ingestionStatus = "completed";
      await repository.save();

      return res.status(201).json({
        success: true,
        message: "Repository uploaded and indexed successfully.",
        repository: {
          id: repository._id,
          name: repository.name,
          fileCount: files.length,
          ingestionStatus: repository.ingestionStatus
        }
      });

    } catch (ingestionError) {
      repository.ingestionStatus = "failed";
      await repository.save();
      throw ingestionError;
    }

  } catch (error) {
    console.error("Upload Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "Repository upload failed.",
      error: error.message
    });
  }
};

// Get all repositories uploaded by logged-in user.
const getUserRepositories = async (req, res) => {
  try {
    const repositories = await Repository.find({
      owner: req.user.id
    }).select("-files.content");

    return res.status(200).json({
      success: true,
      count: repositories.length,
      repositories
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch repositories."
    });
  }
};

// Delete a repository.
const deleteRepository = async (req, res) => {
  try {
    const repository = await Repository.findOne({
      _id: req.params.id,
      owner: req.user.id
    });

    if (!repository) {
      return res.status(404).json({
        success: false,
        message: "Repository not found."
      });
    }

    // Remove corresponding vectors from ChromaDB here.
    // Call your vector deletion service before deleting metadata.

    await repository.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Repository deleted successfully."
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to delete repository."
    });
  }
};

module.exports = {
  uploadRepository,
  getUserRepositories,
  deleteRepository
};
