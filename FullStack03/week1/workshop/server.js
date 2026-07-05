const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const professionalsRoutes = require('./routes/professionalsRoutes');

app.use('/api/professionals', professionalsRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});