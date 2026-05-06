const isAuthenticated = (req, res, next) => {
    if (req.session && (req.session.userId || req.session.user)) {
        next();
    } else {
        res.status(401).json({ message: 'Unauthorized. Please login first.' });
    }
};

module.exports = { isAuthenticated };