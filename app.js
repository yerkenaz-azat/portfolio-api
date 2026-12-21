const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api/profiles', require('./routes/profileRoutes'));
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));