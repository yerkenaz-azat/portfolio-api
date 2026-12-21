module.exports = (req, res, next) => {
    const body = req.body || {};
    const invalid = ['name', 'email', 'title', 'bio'].filter(
        (field) => typeof body[field] !== 'string' || body[field].trim() === ''
    );

    if (invalid.length) {
        return res.status(400).json({ error: 'Missing or invalid fields', fields: invalid });
    }
    if (!/^\S+@\S+\.\S+$/.test(body.email)) {
        return res.status(400).json({ error: 'Invalid email format' });
    }
    next();
};