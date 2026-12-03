import rateLimit from "express-rate-limit";

const aiLimiter = rateLimit({
    // Time period: 1 minute
    windowMs: 1 * 60 * 1000,

    // Maximum 5 requests
    limit: 5,

    // Response when limit is exceeded
    message: {
        message: "Too many AI requests. Please try again after one minute."
    },

    standardHeaders: true,
    legacyHeaders: false
});

export default aiLimiter;