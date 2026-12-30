const errorMiddleware = (err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    let statusCode = err.statusCode ||
        err.status ||
        (res.statusCode >= 400 ? res.statusCode : 500);

    let message = err.message || "Internal server error";

    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    if (err.name === "ValidationError") {
        statusCode = 400;
    }

    if (err.code === 11000) {
        statusCode = 409;
        message = "Resource already exists";
    }

    if (err.code === "LIMIT_FILE_SIZE") {
        statusCode = 413;
        message = "File must not exceed 10 MB";
    }

    if (
        err.name === "MulterError" &&
        err.code !== "LIMIT_FILE_SIZE"
    ) {
        statusCode = 400;
    }

    if (statusCode >= 500) {
        console.error(err);
        message = "Internal server error";
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorMiddleware;