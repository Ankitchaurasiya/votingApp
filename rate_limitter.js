import rate_limit from 'express-rate-limit';

export const limiter = rate_limit({
    windowMs: 10 * 60 * 1000,  // 10 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: "Too many requests from this IP, please try again after 10 minutes",
    standardHeaders: true, // return rate limit info in headers
    legacyHeaders: false,

    handler: (req, res, next) => {
    return res.status(429).json({
      success: false,
      message: "Too many requests. Please try again later.",
      retryAfter: Math.ceil(req.rateLimit.resetTime /1000)
    });
  }
});