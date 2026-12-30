const ApiError = require("../../utils/ApiError");

const importGithubRepository = async () => {
    throw new ApiError(
        501,
        "GitHub repository import is not implemented. Please upload a ZIP file."
    );
};

module.exports = {
    importGithubRepository
};