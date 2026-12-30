
const errorMiddleware = (err, req, res, next) => {

    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    let message = err.message || "Internal Server Error";

    // Send error response
    res.status(statusCode).json({
        success: false,
        message: message,
        stack: process.env.NODE_ENV === "production"
            ? null
            : err.stack
    });
};

module.exports = errorMiddleware;
