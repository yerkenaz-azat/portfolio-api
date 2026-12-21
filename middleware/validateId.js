module.exports = (req, res, next, id) => {
    if (!/^\d+$/.test(id)) {
        return res.status(400).json({ error: 'ID must be a positive integer'});
    }
    next();
};