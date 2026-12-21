const express = require('express');
const app = express();
const PORT = 3000;

app.use(require('./middleware/logger'));
app.use(express.json());
app.use('/api/profiles', require('./routes/profileRoutes'));

app.use((req, res) => res.status(404).json({ error: 'Route not found'}));

app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Invalid JSON '});
    }
    const status = err.status || 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ error: status >= 500 ? 'Internal Server Error' : err.message });
});
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));