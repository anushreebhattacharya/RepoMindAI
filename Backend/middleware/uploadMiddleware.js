const multer = require("multer");
const ApiError = require("../utils/ApiError");

const {
    MAX_UPLOAD_SIZE
} = require("../utils/constants");

const upload = multer({

    storage: multer.memoryStorage(),

    limits: {
        fileSize: MAX_UPLOAD_SIZE,
        files: 1
    },

    fileFilter: (req, file, cb) => {

        if (!file.originalname.toLowerCase().endsWith(".zip")) {

            return cb(
                new ApiError(400, "Only ZIP files are allowed")
            );
        }

        cb(null, true);
    }
});

module.exports = upload;