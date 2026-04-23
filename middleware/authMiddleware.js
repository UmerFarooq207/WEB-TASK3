function authMiddleware(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    }

    res.send("Please login first");
}

module.exports = authMiddleware;
