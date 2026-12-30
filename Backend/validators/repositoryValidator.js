const ApiError = require("../utils/ApiError");

const {
    MAX_UPLOAD_SIZE
} = require("../utils/constants");

const validateRepositoryUpload = (file) => {
    if (!file) {
        throw new ApiError(
            400,
            "Please upload a repository ZIP file"
        );
    }

    if (!file.originalname.toLowerCase().endsWith(".zip")) {
        throw new ApiError(
            400,
            "Only ZIP files are supported"
        );
    }

    if (file.size > MAX_UPLOAD_SIZE) {
        throw new ApiError(
            413,
            "ZIP file must not exceed 10 MB"
        );
    }

    return true;
};

module.exports = {
    validateRepositoryUpload
};