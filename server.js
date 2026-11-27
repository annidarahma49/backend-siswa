const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/siswa', require('./routes/siswaRoutes'));
app.listen(3001, () => console.log('Backend jalan di port 3001'));