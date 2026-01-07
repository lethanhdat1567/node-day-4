function createRateLimiter({ windowMs, maxRequests, message }) {
    const ipStore = new Map();

    return function rateLimiterMiddleware(req, res, next) {
        const ip = req.ip || req.connection.remoteAddress;
        const now = Date.now();

        const record = ipStore.get(ip);

        if (!record) {
            // Lần request đầu tiên của IP
            ipStore.set(ip, {
                count: 1,
                startTime: now,
            });
            return next();
        }

        const elapsedTime = now - record.startTime;

        if (elapsedTime > windowMs) {
            // Hết cửa sổ thời gian => reset counter
            ipStore.set(ip, {
                count: 1,
                startTime: now,
            });
            return next();
        }

        // Vẫn trong cửa sổ thời gian
        record.count += 1;

        if (record.count > maxRequests) {
            return res.error(429, message);
        }

        next();
    };
}

export const apiRateLimiter = createRateLimiter({
    windowMs: 60000,
    maxRequests: 100,
    message: "Too many requests",
});
